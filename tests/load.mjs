/* Loads the app's scripts the way the page does, without a browser, and hands back their names. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

export const root = path.join(import.meta.dirname, '..');
export const read = f => fs.readFileSync(path.join(root, f), 'utf8');

const warn = console.warn;
console.warn = () => {}; // three.js says its script file will go away one day
const THREE = createRequire(import.meta.url)(path.join(root, 'vendor/three.min.js'));
console.warn = warn;

const names =
  'HEATHER START LISTS ACTS LINES LOOKS SPOTS ROOMS STYLES CITIES POSES actOf items localDay chooseLook blockAt cleanDay cleanLook cleanHouse clockIn sunAlt wearFor KINDS sortTaste cleanTaste addTaste dropTaste cleanTalk replan partSay ask fill dayBefore dayName';
const code = ['heather.js', 'src/util.js', 'src/doll.js', 'src/house.js', 'src/life.js', 'src/mind.js'].map(read).join('\n');
const box = vm.createContext({ THREE, console, Intl });
export const app = vm.runInContext(`${code}\n;({ ${names.split(' ').join(', ')} })`, box);

/* values made inside the box have their own Object and Array, so compare them as plain data */
export const plain = v => JSON.parse(JSON.stringify(v));
