/*
  Packs the app into one file, dist/claude.html, for the version that lives inside Claude.
  That page may only load libraries and fonts from a CDN, and it can ask Claude and save to its own database,
  so it gets a share button and no install files.
*/
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

const THREE = 'https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.min.js';
const FONTS = [
  'https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css',
  'https://fonts.googleapis.com/css2?family=Gowun+Dodum&display=swap',
];
const SEARCH =
  'AI Heather is a doll who lives in a cut-away 3D dollhouse in real time. She cooks, makes beats, cuts collages, bathes and sleeps on her own city’s clock, and comes out in a new outfit each day. You type what she likes, what she does and which style she wears, pick or describe her house, preview her day on a timeline and talk to her. Also a virtual dollhouse, dress-up avatar, digital twin or life sim.';

/* the part of each agent's page that Claude reads: everything under the first line of dashes */
function agents() {
  const pages = {};
  for (const f of fs.readdirSync(path.join(root, 'agents')).filter(f => f.endsWith('.md') && f !== 'README.md'))
    pages[f.replace('.md', '')] = read('agents/' + f)
      .split(/^---$/m)
      .slice(1)
      .join('---')
      .trim();
  return pages;
}

function build() {
  let html = read('index.html');
  const swap = (from, to) => {
    const found = typeof from === 'string' ? html.split(from).length - 1 : (html.match(new RegExp(from, 'g')) || []).length;
    if (found !== 1) throw new Error(`expected once, found ${found}: ${from}`);
    html = html.replace(from, () => to);
  };
  const css = read('style.css').replace(/\/\* Fonts live[\s\S]*?\/\* end of fonts \*\/\s*/, '');
  swap(
    '<link rel="stylesheet" href="style.css" />',
    FONTS.map(f => `<link rel="stylesheet" href="${f}" />`).join('\n    ') + `\n    <style>\n${css}    </style>`,
  );
  swap(/<meta name="description"[^>]*>/, `<meta name="claude:search" content="${SEARCH}" />`);
  for (const tag of [
    /\s*<meta name="theme-color"[^>]*>/,
    /\s*<link rel="manifest"[^>]*>/,
    /\s*<link rel="icon"[^>]*>/,
    /\s*<link rel="apple-touch-icon"[^>]*>/,
  ])
    swap(tag, '');
  swap(/(?<=화면만<\/button>)/, '\n          <claude-share hidden><button type="button">공유</button></claude-share>');
  swap('<script src="vendor/three.min.js"></script>', `<script src="${THREE}"></script>`);
  swap(/\s*<script>\s*\/\* keeps a copy[\s\S]*?<\/script>/, '');
  html = html.replace(/<script src="((?:src\/)?[a-z]+\.js)"><\/script>/g, (_, f) => {
    const js = read(f);
    if (js.includes('</script')) throw new Error(f + ' would close its own script tag');
    return `<script>\n${js}</script>`;
  });
  const pages = JSON.stringify(agents()).replace(/</g, '\\u003c');
  swap(
    '<div id="toast" role="status"></div>',
    `<div id="toast" role="status"></div>\n    <script>\nconst AGENTS = ${pages};\n</script>`,
  );
  if (/(src|href)="(?!https:\/\/)/.test(html.replace(/<script>[\s\S]*?<\/script>/g, '')))
    throw new Error('a local file is still linked');
  return html;
}

module.exports = { agents, build };

if (require.main === module) {
  const html = build();
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'dist/claude.html'), html);
  console.log(`dist/claude.html, ${Math.round(Buffer.byteLength(html) / 1024)} KB`);
}
