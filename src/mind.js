/* ---------- her mind ---------- */
/*
  An agent here is one job for Claude: agents/day.md plans her day, talk.md answers Heather, taste.md turns a taste into
  clothes, house.md paints the house. Those files say what each one knows and may do. This file fills in the facts they ask
  for and checks what comes back, so nothing Claude says can put her in a room or a dress that doesn't exist.
*/
const KINDS = {
  goal: '되고 싶은 나',
  style: '스타일',
  like: '좋아하는 것',
  work: '하는 일',
  home: '집에서 하는 일',
  dream: '드림홈에서 할 일',
};
const short = (v, n) =>
  String(v ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, n);
const list = v => items(v).join(', ') || '아직 없음';
const closetOf = cfg => [...LOOKS, ...(cfg.closet || [])];

/* ---------- tastes: what Heather throws in ---------- */
/* Without Claude: a word the closet knows is a style, something to become is a goal, something to make is work. */
function sortTaste(text) {
  const name = short(text, 24).replace(/[,、·]/g, ' '),
    low = name.toLowerCase(),
    words = [low, ...low.split(' ')].filter(w => w.length > 1),
    look = LOOKS.find(l => words.some(w => l.tags.toLowerCase().includes(w)));
  const kind = look
    ? 'style'
    : /되기|되고 ?싶|이루|차리기|벌기|합격|취직|졸업/.test(name)
      ? 'goal'
      : /만들기|작업|프로젝트/.test(name)
        ? 'work'
        : 'like';
  return { kind, name, say: '', look: null, things: [], found: look || null };
}
function cleanTaste(o, text) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
  const name = short(o.name || text, 24).replace(/[,、·]/g, ' ');
  if (!name) return null;
  const look = cleanLook(o.look);
  return {
    kind: KINDS[o.kind] ? o.kind : sortTaste(name).kind,
    name,
    say: short(o.say, 80),
    look: look && { ...look, tags: name, from: name },
    things: (Array.isArray(o.things) ? o.things : [])
      .filter(t => ACTS[t?.act] && t.act !== 'sleep' && short(t.text, 24))
      .slice(0, 2)
      .map(t => ({ text: short(t.text, 24).replace(/[,、·]/g, ' '), act: t.act, from: name })),
  };
}
const without = (v, name) =>
  items(v)
    .filter(x => x.toLowerCase() !== name.toLowerCase())
    .join(', ');
function addTaste(cfg, t) {
  const c = { ...cfg };
  for (const k in KINDS) if (k !== t.kind) c[k] = without(c[k], t.name);
  c[t.kind] = [...items(without(c[t.kind], t.name)), t.name].join(', ');
  if (t.look) c.closet = [...(c.closet || []).filter(l => l.name !== t.look.name), t.look].slice(-40);
  if (t.things?.length)
    c.things = [...(c.things || []).filter(x => !t.things.some(y => y.text === x.text)), ...t.things].slice(-30);
  return c;
}
/* taking a taste out also takes out the clothes and plans that came with it */
function dropTaste(cfg, kind, name) {
  return {
    ...cfg,
    [kind]: without(cfg[kind], name),
    closet: (cfg.closet || []).filter(l => l.from !== name),
    things: (cfg.things || []).filter(x => x.from !== name),
  };
}

/* ---------- what an answer in the talk panel may do ---------- */
function cleanPlan(v, m) {
  return (Array.isArray(v) ? v : [])
    .map(b => {
      const t = /^(\d{1,2}):(\d{2})$/.exec(b?.t || ''),
        at = t ? +t[1] * 60 + +t[2] : NaN;
      return ACTS[b?.act] && at > m && at < 1440
        ? { m: at, act: b.act, text: short(b.text, 40) || ACTS[b.act].t, say: short(b.say, 60) }
        : null;
    })
    .filter(Boolean)
    .sort((a, b) => a.m - b.m)
    .slice(0, 6);
}
function cleanTalk(o, cfg, m) {
  const say = short(o?.say, 500);
  if (!say) return null;
  const todo = [];
  for (const d of (Array.isArray(o.do) ? o.do : []).slice(0, 3)) {
    if (!d || typeof d !== 'object') continue;
    const wear = d.wear && closetOf(cfg).find(l => l.name === short(d.wear, 40));
    const plan = d.plan && cleanPlan(d.plan, m);
    if (d.remember) todo.push({ remember: short(d.remember, 120) });
    else if (d.taste) todo.push({ taste: short(d.taste, 60) });
    else if (wear) todo.push({ wear });
    else if (ACTS[d.act]) todo.push({ act: d.act, text: short(d.text, 40) || ACTS[d.act].t });
    else if (plan?.length) todo.push({ plan });
    else if (STYLES[d.house]) todo.push({ house: d.house });
  }
  return { say, do: todo };
}
/* new plans push out whatever started in the hour after them */
function replan(blocks, plan) {
  const kept = blocks.filter(b => !plan.some(p => b.m >= p.m && b.m < p.m + 60));
  return [...kept, ...plan].sort((a, b) => a.m - b.m);
}
/* the words so far, while the answer is still being written */
function partSay(raw) {
  const m = /"say"\s*:\s*"((?:[^"\\]|\\.)*)/.exec(raw || '');
  if (!m) return '';
  try {
    return JSON.parse(`"${m[1].replace(/\n/g, ' ')}"`);
  } catch {
    return m[1].replace(/\\.?/g, '');
  }
}

/* ---------- filling in the agents' pages ---------- */
const LOOK_RULES = `{"name":"짧은 이름","parts":["옷 이름 3~4개"],"top":{"k":"halter|tank|tee|blouse|knit|corset|dress","c":"#hex","p":"무늬","c2":"#hex"},"sleeve":{"k":"puff|short|long|bell","c":"#hex"},"skirt":{"c":"#hex","p":"무늬","c2":"#hex","len":0.22~0.56,"flare":0.17~0.32,"hem":"#hex(레이스 단, 선택)"},"pants":{"c":"#hex","w":1.2},"outer":{"c":"#hex","p":"무늬","len":-0.3~0,"fur":"#hex(선택)"},"legs":{"c":"#hex","p":"무늬","c2":"#hex","k":"sock(선택)"},"shoes":{"k":"jane|boot","c":"#hex"},"collar":"#hex(선택)","bow":"#hex(선택)","hair":{"k":"down|up","bow":"#hex(선택)","beret":"#hex(선택)"}}. 무늬: ${PT.join(', ')}. skirt와 pants는 하나만. 안 쓰는 건 빼.`;
const ACT_LIST = Object.entries(ACTS)
  .map(([k, v]) => `${k}(${v.t})`)
  .join(', ');
const WEEK = '일월화수목금토';
const dayName = key => `${key} ${WEEK[new Date(key + 'T00:00:00Z').getUTCDay()]}요일`;
const dayBefore = (key, n = 1) => new Date(Date.parse(key + 'T00:00:00Z') - n * 864e5).toISOString().slice(0, 10);
const bullets = a => (a.length ? a.map(v => '- ' + v).join('\n') : '- 아직 없음');

/* what every agent knows about her */
const about = cfg => ({
  persona: cfg.persona,
  ...Object.fromEntries(Object.keys(KINDS).map(k => [k, list(cfg[k])])),
  things: (cfg.things || []).map(x => x.text).join(', ') || '아직 없음',
  city: CITIES[cfg.city].n,
  acts: ACT_LIST,
  look_rules: LOOK_RULES,
  closet: closetOf(cfg)
    .map(l => l.name)
    .join(' / '),
});
const diaries = days => bullets(days.map(d => `${d.key}: ${d.diary} (입은 옷: ${d.look})`));
function fill(page, facts) {
  return page.replace(/{{\s*(\w+)\s*}}/g, (_, k) => {
    if (facts[k] === undefined) throw new Error(`the page asks for {{${k}}}, which nobody filled in`);
    return facts[k];
  });
}
const ask = {
  day: (page, cfg, key, past, notes) =>
    fill(page, {
      ...about(cfg),
      date: dayName(key),
      diaries: diaries(past),
      notes: bullets(notes.slice(-12)),
      liked: cfg.liked.slice(-6).join(' / ') || '없음',
      disliked: cfg.disliked.slice(-6).join(' / ') || '없음',
    }),
  /* now: { m, room, text, look, rest, hers } */
  talk: (page, cfg, now, past, notes, log) =>
    fill(page, {
      ...about(cfg),
      time: hm(now.m),
      hers: now.hers,
      room: now.room,
      doing: now.text,
      look: now.look,
      rest: bullets(now.rest.map(b => `${hm24(b.m)} ${b.text}`)),
      diaries: diaries(past),
      notes: bullets(notes.slice(-24)),
      houses: Object.entries(STYLES)
        .map(([k, s]) => `${k}(${s.name})`)
        .join(', '),
      log: log.map(l => (l.did ? `(네가 한 일. ${l.t})` : (l.me ? 'Heather: ' : 'AI Heather: ') + l.t)).join('\n'),
    }),
  taste: (page, cfg, text, photo) =>
    fill(page, { ...about(cfg), thrown: [text && `"${text}"`, photo && '같이 보낸 사진 한 장'].filter(Boolean).join('\n') }),
  house: (page, wish) => fill(page, { wish }),
};
