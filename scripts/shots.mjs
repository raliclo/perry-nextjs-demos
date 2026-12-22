// Open every page in Chromium, desktop and phone: status, title, console errors and a screenshot of each.
// 用 Chromium 逐頁開啟(電腦與手機):記錄狀態碼、標題、console 錯誤並截圖。
//   node scripts/shots.mjs <name> <base-url> <out-dir>
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const [name, base, out] = process.argv.slice(2), site = JSON.parse(readFileSync(new URL('../sites.json', import.meta.url))).find(s => s.name === name), MAX = 14;
mkdirSync(out, { recursive: true });
const browser = await chromium.launch(), rows = [], queue = [...site.paths], seen = new Set(queue);
const views = [['desktop', { viewport: { width: 1440, height: 900 } }], ['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]];
for (let i = 0; i < queue.length && i < MAX; i++) { const p = queue[i], file = p.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '') || 'home';
  for (const [view, opts] of views) { const ctx = await browser.newContext({ ...opts, reducedMotion: 'reduce' }), page = await ctx.newPage(), errors = [];
    page.on('pageerror', e => errors.push('pageerror: ' + e.message.slice(0, 200))); page.on('console', m => m.type() === 'error' && errors.push('console: ' + m.text().slice(0, 200)));
    let status = 0, title = '', text = 0; try { const r = await page.goto(base + p, { waitUntil: 'load', timeout: 30000 }); status = r?.status() ?? 0; await page.waitForTimeout(800); title = await page.title(); text = (await page.evaluate(() => document.body?.innerText ?? '')).length; await page.screenshot({ path: `${out}/${file}-${view}.png`, animations: 'disabled' });
      if (view === 'desktop') for (const h of await page.$$eval('a[href^="/"]', as => as.map(a => a.getAttribute('href')))) { const u = h.split(/[?#]/)[0].replace(/(.)\/$/, '$1'); if (u && !seen.has(u) && !/\.\w{2,5}$/.test(u)) { seen.add(u); queue.push(u); } }
    } catch (e) { errors.push('goto: ' + e.message.split('\n')[0].slice(0, 200)); }
    rows.push({ path: p, view, status, title, text, errors }); await ctx.close(); } }
await browser.close(); writeFileSync(`${out}/pages.json`, JSON.stringify(rows, null, 1));
const bad = rows.filter(r => !r.status || r.status >= 500); for (const r of rows.filter(r => r.view === 'desktop')) console.log(r.status, r.path, '|', r.title, '|', r.text, 'chars', r.errors.length ? `| ${r.errors.length} errors: ${r.errors[0]}` : '');
console.log(`${rows.length} screenshots, ${bad.length} failed`); process.exit(rows.some(r => r.path === '/' && r.status > 0 && r.status < 500) ? 0 : 1);
