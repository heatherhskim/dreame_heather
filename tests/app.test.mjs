/* Checks that the app on GitHub Pages has every file it asks for. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { read, root } from './load.mjs';

const exists = f => fs.existsSync(path.join(root, f));
const html = read('index.html');
const sw = read('sw.js');
const kept = [...sw.match(/const FILES = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);

test('every file the page links to is here, inside the repo', () => {
  const links = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]);
  assert.ok(links.length > 8);
  for (const f of links) assert.ok(!/^(https?:)?\//.test(f) && exists(f), f);
  for (const [, f] of read('style.css').matchAll(/url\(['"]?([^'")]+)/g)) assert.ok(exists(f), f);
});

test('everything needed without internet is on the keep list', () => {
  for (const f of kept) assert.ok(f === './' || exists(f), `${f} is listed but missing`);
  const needed = [
    ...[...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]),
    ...[...read('style.css').matchAll(/url\(['"]?([^'")]+)/g)].map(m => m[1]),
    'style.css',
  ];
  for (const f of needed) assert.ok(kept.includes(f), `${f} is missing from sw.js`);
});

test('the install file points to real icons of the right size', () => {
  const app = JSON.parse(read('manifest.webmanifest'));
  assert.equal(app.display, 'standalone');
  for (const icon of app.icons) {
    const png = fs.readFileSync(path.join(root, icon.src));
    assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, icon.sizes, icon.src);
  }
  for (const size of ['192x192', '512x512']) assert.ok(app.icons.some(i => i.sizes === size));
});
