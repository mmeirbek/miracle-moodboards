const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const OUT = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const ids = fs.readdirSync(OUT).filter(f => /^0\d-.*\.html$/.test(f)).map(f => f.replace('.html', '')).sort();
  for (const id of ids) {
    const url = 'http://127.0.0.1:8765/' + id + '.html';
    for (const [name, vp, full] of [['phone', { width: 390, height: 844 }, false], ['desktop', { width: 1440, height: 900 }, false], ['full', { width: 1440, height: 900 }, true]]) {
      const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1 });
      const p = await ctx.newPage();
      await p.goto(url, { waitUntil: 'networkidle' });
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(600);
      await p.screenshot({ path: path.join(OUT, 'png', `${id}-${name}.png`), fullPage: full });
      await ctx.close();
    }
    console.log('shot', id);
  }
  await b.close();
})();
