/*
  Takes a picture of the app at any moment.
    node tools/look.cjs out.png
    node tools/look.cjs out.png 400 800 "__H.at(20*60, true)"      8 pm in her day, following her
    node tools/look.cjs out.png 1400 900 "__H.act('dance')"        one activity
    node tools/look.cjs out.png 1400 900 "__H.openTab('look')"     a panel open
  Needs Playwright with Chromium. Set PAGE=dist/claude.html to look at the Claude version.
*/
const fs = require('fs');
const path = require('path');
const { serve } = require('./serve.cjs');

function playwright() {
  for (const p of ['playwright', '/opt/npm-tools/node_modules/playwright']) {
    try {
      return require(p);
    } catch {
      /* try the next place */
    }
  }
  throw new Error('Playwright is missing: npm i -g playwright && npx playwright install chromium');
}

async function open({ w = 1400, h = 900, page = process.env.PAGE || '', root } = {}) {
  const { url, close } = await serve(0, root);
  const browser = await playwright().chromium.launch({
    channel: process.env.CI ? 'chrome' : undefined, // GitHub's machines come with Chrome
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });
  const tab = await browser.newPage({ viewport: { width: +w, height: +h } });
  const problems = [];
  tab.on('pageerror', e => problems.push(e.message));
  tab.on('console', m => m.type() === 'error' && problems.push(m.text()));
  await tab.goto(url + page, { waitUntil: 'networkidle' }); // today's file has arrived too
  await tab.waitForFunction('window.ready', { timeout: 60000 });
  const end = async () => {
    await browser.close();
    close();
  };
  return { tab, browser, url, problems, end };
}

module.exports = { open, playwright };

if (require.main === module)
  (async () => {
    const [out = 'look.png', w, h, run] = process.argv.slice(2);
    const { tab, problems, end } = await open({ w, h });
    if (run) await tab.evaluate(run);
    await tab.waitForTimeout(400);
    fs.writeFileSync(path.resolve(out), await tab.screenshot());
    console.log(out, problems.length ? problems : 'no errors');
    await end();
  })().catch(e => {
    console.error(e);
    process.exit(1);
  });
