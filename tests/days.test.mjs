/* Checks every day in days/, so a day with a mistake never reaches her. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { app, plain, read, root } from './load.mjs';

const files = fs.readdirSync(path.join(root, 'days')).filter(f => f.endsWith('.json'));

for (const file of files)
  test(`days/${file}`, () => {
    const key = file.replace('.json', '');
    assert.match(key, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(key + 'T00:00:00Z').toISOString().slice(0, 10), key, 'not a real date');

    const raw = JSON.parse(read('days/' + file));
    const day = app.cleanDay(raw, key, app.START);
    assert.ok(day, 'the app would refuse this day');
    assert.equal(raw.blocks[0].t, '00:00', 'a day starts at 00:00');
    assert.ok(raw.blocks.length >= 16, 'fewer than 16 things to do');
    assert.ok(
      raw.blocks.some(b => b.act === 'sleep'),
      'she has to sleep',
    );
    assert.ok(
      raw.blocks.some(b => b.act === 'write'),
      'the diary opens when she writes it',
    );

    /* nothing may be dropped, cut short or moved when the app reads it */
    assert.deepEqual(
      plain(day.blocks.map(b => [b.act, b.text, b.say])),
      raw.blocks.map(b => [b.act, b.text, b.say]),
    );
    assert.equal(day.why, raw.why);
    assert.equal(day.diary, raw.diary);
    assert.equal(day.note, raw.note || '');

    const same = (kept, asked, at) => {
      for (const [k, v] of Object.entries(asked)) {
        if (v && typeof v === 'object' && !Array.isArray(v)) same(kept?.[k] ?? {}, v, `${at}.${k}`);
        else assert.deepEqual(plain(kept?.[k] ?? null), v, `${at}.${k} is not something the doll can wear`);
      }
    };
    same(day.look, raw.look, 'look');
  });
