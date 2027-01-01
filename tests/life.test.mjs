import test from 'node:test';
import assert from 'node:assert/strict';
import { app, plain } from './load.mjs';

const { HEATHER, START, LISTS, ACTS, LINES, LOOKS, SPOTS, ROOMS, STYLES, CITIES, POSES } = app;

test('every activity has a place, a pose and something to say', () => {
  for (const [name, act] of Object.entries(ACTS)) {
    assert.ok(SPOTS[act.at], `${name} has no place`);
    assert.ok(ROOMS[SPOTS[act.at].room], `${name} has no room`);
    assert.ok(POSES[act.pose], `${name} has no pose`);
    assert.ok(LINES[name]?.length, `${name} has no lines`);
  }
});

test('heather.js is filled in and names a real house and city', () => {
  for (const k of LISTS) if (k !== 'goal') assert.ok(HEATHER[k]?.trim(), `${k} is empty`);
  assert.ok(STYLES[HEATHER.house], HEATHER.house);
  assert.ok(CITIES[HEATHER.city], HEATHER.city);
});

test('what she writes turns into something the doll can do', () => {
  const pairs = {
    '비트 만들기': 'music',
    'TouchDesigner 비주얼 만들기': 'code',
    'cartooneyes 콜라주 오리기': 'collage',
    '거품 목욕': 'bath',
    'LP 듣기': 'records',
    '테크노 틀고 혼자 파티': 'dance',
    '벽 전체에 프로젝션 쏘기': 'visual',
    '거울 앞에서 착장 사진 찍기': 'photo',
    '처음 보는 말': 'window',
  };
  for (const [text, act] of Object.entries(pairs)) assert.equal(app.actOf(text), act, text);
});

test('a day made from the lists is whole, stays the same all day, and changes with the date', () => {
  const day = app.localDay(START, '2027-02-01');
  assert.equal(day.blocks[0].m, 0);
  assert.ok(day.blocks.length >= 16);
  day.blocks.forEach((b, i) => {
    assert.ok(ACTS[b.act], b.act);
    assert.ok(b.m < 1440 && (!i || b.m >= day.blocks[i - 1].m), `out of order at ${b.m}`);
  });
  assert.deepEqual(plain(app.localDay(START, '2027-02-01')), plain(day));
  assert.notDeepEqual(plain(app.localDay(START, '2027-02-02').blocks), plain(day.blocks));
});

test('empty lists still give her a day', () => {
  const none = { ...START, like: '', work: '', home: '', dream: '', style: '' };
  assert.ok(app.localDay(none, '2027-02-01').blocks.length >= 16);
});

test('her outfit follows the style she wrote, and a disliked one stays in the closet', () => {
  const only = { ...START, style: '브랜디멜빌' };
  const dates = Array.from({ length: 28 }, (_, i) => `2027-02-${String(i + 1).padStart(2, '0')}`);
  const picks = dates.map(d => app.chooseLook(only, d).look);
  assert.ok(picks.filter(l => l.tags.includes('브랜디멜빌')).length > 20);
  const hated = { ...only, disliked: ['하늘색 베이비티에 체크 미니'] };
  assert.ok(dates.every(d => app.chooseLook(hated, d).look.name !== '하늘색 베이비티에 체크 미니'));
});

test('a broken answer from Claude is refused, and a strange outfit becomes a wearable one', () => {
  assert.equal(app.cleanDay(null, '2027-02-01', START), null);
  assert.equal(app.cleanDay({ blocks: [{ t: '10:00', act: 'fly' }] }, '2027-02-01', START), null);
  const look = app.cleanLook({ top: { k: 'armour', c: 'red' }, skirt: { len: 99 }, shoes: { k: 'skates' } });
  assert.equal(look.top.k, 'blouse');
  assert.match(look.top.c, /^#[0-9a-f]{6}$/);
  assert.equal(look.skirt.len, 0.56);
  assert.equal(look.shoes.k, 'jane');
  assert.equal(app.cleanHouse({ facade: 'pink' }), null);
});

test('she lives on her own city’s clock and under its sun', () => {
  const t = new Date('2027-01-01T16:45:00Z');
  assert.deepEqual(plain(app.clockIn('Europe/Paris', t)), { key: '2027-01-01', min: 17 * 60 + 45 });
  assert.deepEqual(plain(app.clockIn('Asia/Seoul', t)), { key: '2027-01-02', min: 1 * 60 + 45 });
  assert.ok(app.sunAlt(CITIES.paris, new Date('2027-01-01T12:00:00Z')) > 15);
  assert.ok(app.sunAlt(CITIES.paris, new Date('2027-01-01T00:00:00Z')) < -50);
});

test('every outfit in the closet can be sewn', () => {
  const names = new Set();
  for (const l of LOOKS) {
    assert.ok(!names.has(l.name), `two outfits are called ${l.name}`);
    names.add(l.name);
    assert.ok(l.parts.length >= 3 && l.top && l.shoes && (l.skirt || l.pants), l.name);
  }
});
