/*
  Takes the same moments of two copies of the app, so a change can be judged by looking.
    node tools/show.cjs <old copy> <new copy> <folder for the pictures>
  GitHub runs it on every pull request: see .github/workflows/check.yml
  A line in the pull request adds the moment the change is about, and it comes first:
    Moment: __H.act('dance')
*/
const fs = require('fs');
const path = require('path');
const { open } = require('./look.cjs');

const MOMENTS = [
  { name: 'noon', says: 'Noon', w: 1400, h: 900, run: '__H.at(12 * 60, false)' },
  { name: 'night', says: '9 pm, up close', w: 1400, h: 900, run: '__H.at(21 * 60, true)' },
  { name: 'phone', says: 'On a phone', w: 390, h: 844, run: '__H.at(14 * 60, true)' },
];
const asked = (process.env.BODY || '').match(/^Moment:[ \t]*`?([^`\r\n]+)/m);
if (asked) MOMENTS.unshift({ name: 'change', says: 'This change', w: 1400, h: 900, run: asked[1] });

async function shoot(root, file, { w, h, run }) {
  const { tab, problems, end } = await open({ w, h, root });
  try {
    await tab.evaluate(run);
    await tab.waitForTimeout(600);
    fs.writeFileSync(file, await tab.screenshot({ type: 'jpeg', quality: 85 }));
    return problems;
  } finally {
    await end();
  }
}

(async () => {
  const [before, after, out] = process.argv.slice(2).map(p => path.resolve(p));
  fs.mkdirSync(out, { recursive: true });
  const broken = [];
  const rows = [];
  for (const m of MOMENTS) {
    /* the old copy may not know a moment yet; the new one has to */
    const old = await shoot(before, path.join(out, `before-${m.name}.jpg`), m).then(
      () => `![before](PICTURES/before-${m.name}.jpg)`,
      () => 'not there yet',
    );
    broken.push(...(await shoot(after, path.join(out, `after-${m.name}.jpg`), m)));
    rows.push(`| **${m.says}** | ${old} | ![after](PICTURES/after-${m.name}.jpg) |`);
  }
  const errors = broken.length ? `\n\n**Errors on the new page:**\n\n${broken.map(e => '- `' + e + '`').join('\n')}` : '';
  fs.writeFileSync(
    path.join(out, 'comment.md'),
    `### Before and after\n\n| | Before | After |\n| :- | :- | :- |\n${rows.join('\n')}${errors}\n`,
  );
  console.log(rows.length, 'moments', broken.length ? broken : 'no errors');
  if (broken.length) process.exitCode = 1;
})().catch(e => {
  console.error(e);
  process.exit(1);
});
