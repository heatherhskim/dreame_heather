/* What her agents may change, and whether their pages can be filled in. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import { app, plain, root } from './load.mjs';

const { START, KINDS, LOOKS, ACTS } = app;
const pages = createRequire(import.meta.url)(path.join(root, 'tools/build-claude.cjs')).agents();
const look = { name: '우유빛 가디건', parts: ['가디건'], top: { k: 'tank', c: '#ffffff' }, shoes: { k: 'jane', c: '#111111' } };

test('a taste becomes a chip, an outfit and something to do, and can be taken out again', () => {
  const t = app.cleanTaste(
    {
      kind: 'style',
      name: '발레코어',
      look,
      things: [
        { text: '스트레칭하기', act: 'dance' },
        { text: '날기', act: 'fly' },
      ],
    },
    '발레코어',
  );
  assert.equal(t.things.length, 1, 'something she cannot act out is dropped');
  const cfg = app.addTaste(START, t);
  assert.ok(cfg.style.endsWith(', 발레코어'));
  assert.deepEqual(plain(cfg.closet.map(l => l.name)), ['우유빛 가디건']);
  assert.deepEqual(plain(app.addTaste(cfg, t).closet.length), 1, 'throwing it twice changes nothing');
  const back = app.dropTaste(cfg, 'style', '발레코어');
  assert.deepEqual(plain([back.style, back.closet, back.things]), plain([START.style, [], []]));
  assert.equal(START.closet.length, 0, 'the lists from heather.js stay as they were');
});

test('moving a taste to another list leaves it in one place', () => {
  const cfg = app.addTaste(START, { kind: 'like', name: '발레', things: [] });
  const moved = app.addTaste(cfg, { kind: 'dream', name: '발레', things: [] });
  assert.ok(!moved.like.includes('발레') && moved.dream.includes('발레'));
});

test('without Claude a taste still lands somewhere sensible', () => {
  assert.equal(app.sortTaste('브랜디멜빌').kind, 'style');
  assert.ok(app.sortTaste('브랜디멜빌').found, 'and there is something to wear');
  assert.equal(app.sortTaste('내 스튜디오 차리기').kind, 'goal');
  assert.equal(app.sortTaste('도예').kind, 'like');
  assert.ok(!app.sortTaste('a, b').name.includes(','), 'a comma would split it in two');
});

test('new clothes and plans show up in days made without Claude', () => {
  const cfg = {
    ...START,
    style: '발레코어',
    closet: [{ ...look, tags: '발레코어', from: '발레코어' }],
    things: [{ text: '스트레칭하기', act: 'dance', from: '발레코어' }],
  };
  const days = Array.from({ length: 28 }, (_, i) => app.localDay(cfg, `2027-02-${String(i + 1).padStart(2, '0')}`));
  assert.ok(days.filter(d => d.look.name === '우유빛 가디건').length > 15);
  const doing = days.flatMap(d => d.blocks).filter(b => b.text === '스트레칭하기');
  assert.ok(doing.length && doing.every(b => b.act === 'dance'));
});

test('an answer can only do things that exist', () => {
  const a = app.cleanTalk(
    { say: '  좋아  ', do: [{ wear: '투명 망토' }, { wear: LOOKS[0].name }, { act: 'dance' }, { remember: 'x' }] },
    START,
    600,
  );
  assert.equal(a.say, '좋아');
  assert.deepEqual(plain(a.do.map(d => d.wear?.name ?? d.act)), [LOOKS[0].name, 'dance'], 'at most three are read, bad ones go');
  assert.equal(app.cleanTalk({ do: [] }, START, 0), null, 'saying nothing is not an answer');
  const p = app.cleanTalk(
    {
      say: 'x',
      do: [
        {
          plan: [
            { t: '09:00', act: 'film' },
            { t: '21:00', act: 'film' },
          ],
        },
      ],
    },
    START,
    600,
  );
  assert.deepEqual(plain(p.do[0].plan.map(b => b.m)), [1260], 'the past cannot be changed');
});

test('a new plan takes the hour it needs and leaves the rest of the day', () => {
  const day = [0, 600, 1265, 1310, 1400].map(m => ({ m, act: 'read' }));
  assert.deepEqual(plain(app.replan(day, [{ m: 1260, act: 'film' }]).map(b => b.m)), [0, 600, 1260, 1400]);
});

test('words can be shown while the answer is still being written', () => {
  const raw = '{"say":"그거 \\"진짜\\" 좋은데?","do":[]}';
  for (let i = 0; i <= raw.length; i++) assert.ok(!/[{\\]/.test(app.partSay(raw.slice(0, i))));
  assert.equal(app.partSay(raw), '그거 "진짜" 좋은데?');
  assert.equal(app.partSay('{"sa'), '');
});

test('every agent’s page can be filled in', () => {
  const past = [{ key: '2027-01-01', diary: '일기', look: '옷' }];
  const now = { m: 850, room: '부엌', text: '요리하기', look: '옷', rest: [{ m: 900, text: '자기' }], hers: '오전 2:10' };
  const asked = {
    day: app.ask.day(pages.day, START, '2027-01-02', past, ['메모']),
    talk: app.ask.talk(
      pages.talk,
      START,
      now,
      past,
      [],
      [
        { me: 1, t: '안녕' },
        { did: 1, t: '갈아입었어' },
      ],
    ),
    taste: app.ask.taste(pages.taste, START, '발레코어', true),
    house: app.ask.house(pages.house, '파리 다락방'),
  };
  for (const [name, text] of Object.entries(asked)) {
    assert.ok(text.length > 200 && !text.includes('{{') && !text.includes('undefined'), name);
    assert.ok(!text.includes('클로드가 실제로 읽는 글'), `${name}: the notes for people stay out`);
  }
  assert.ok(asked.day.includes('2027-01-02 토요일'));
  assert.ok(asked.talk.includes('Heather: 안녕') && asked.talk.includes('(네가 한 일. 갈아입었어)'));
  for (const act of Object.keys(ACTS)) assert.ok(asked.day.includes(act + '('), act);
  for (const kind of Object.keys(KINDS)) assert.ok(asked.taste.includes(kind + '('), kind);
  assert.throws(() => app.fill('{{nobody}}', {}), /nobody/);
});

test('dates count back across a year', () => {
  assert.equal(app.dayBefore('2027-01-01'), '2026-12-31');
  assert.equal(app.dayBefore('2027-03-01', 2), '2027-02-27');
});
