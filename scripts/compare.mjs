// The same requests to the Node server and the Perry server: status, content type, location and body must match.
// 對 Node 與 Perry 伺服器送相同請求:狀態碼、類型、轉址與內容要相同。
//   node scripts/compare.mjs <pages.json> <node-url> <perry-url> <out.json>
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const [pages, A, B, out] = process.argv.slice(2), paths = [...new Set(JSON.parse(readFileSync(pages)).map(r => r.path)), '/zz-no-such-page', '/favicon.ico'];
const norm = (s, base) => s.replaceAll(base, 'HOST').replaceAll(new URL(base).host, 'HOST').replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, 'ISO').replace(/\b1[0-9]{12}\b/g, 'TS');
// Bodies are compared as bytes for files and as normalised text for pages. / 檔案比位元組,頁面比整理過的文字。
const get = async (base, p, init) => { try { const r = await fetch(base + p, { redirect: 'manual', signal: AbortSignal.timeout(30000), ...init }), type = r.headers.get('content-type') ?? '', buf = Buffer.from(await r.arrayBuffer()), text = /html|json|text\/plain|x-component/.test(type);
    return { status: r.status, type, location: norm(r.headers.get('location') ?? '', base), encoding: r.headers.get('content-encoding') ?? '', body: text ? norm(buf.toString(), base) : createHash('sha256').update(buf).digest('hex') }; } catch (e) { return { status: 0, type: '', location: '', encoding: '', body: String(e.cause?.code ?? e.name) }; } };
const KEYS = ['status', 'type', 'location', 'encoding', 'body'], plain = { 'accept-encoding': 'identity' }, jobs = [];
for (const p of paths) jobs.push(['GET', p, { headers: plain }], ['HEAD', p, { method: 'HEAD', headers: plain }], ['RSC', p, { headers: { ...plain, rsc: '1' } }]);
// Compressed pages, a trailing slash, script and style files, and bodies sent to the server. / 壓縮、結尾斜線、靜態檔、送出內容。
for (const p of paths.slice(0, 3)) jobs.push(['GZIP', p, { headers: { 'accept-encoding': 'gzip' } }]);
for (const p of paths.filter(p => p !== '/').slice(0, 3)) jobs.push(['SLASH', p + '/', { headers: plain }]);
const home = await fetch(A + '/').then(r => r.text()), assets = [...new Set([...home.matchAll(/(?:src|href)="(\/[^"?]+\.(?:js|css|woff2?|svg|png|ico|jpe?g|webp))[^"]*"/g)].map(m => m[1]))].slice(0, 12); for (const p of assets) jobs.push(['FILE', p, { headers: plain }]);
for (const p of ['/', ...paths.filter(p => p.startsWith('/api/')).slice(0, 3)]) jobs.push(['POST', p, { method: 'POST', headers: { ...plain, 'content-type': 'application/json' }, body: JSON.stringify({ probe: 'x'.repeat(2000) }) }]);
const rows = []; for (const [method, p, init] of jobs) { const a = await get(A, p, init), b = await get(B, p, init), diff = KEYS.filter(k => a[k] !== b[k]); rows.push({ method, path: p, node: a.status, perry: b.status, diff, ...(diff.includes('body') ? { node_body: a.body.slice(0, 120), perry_body: b.body.slice(0, 120) } : {}) }); }
writeFileSync(out, JSON.stringify(rows, null, 1)); for (const r of rows.filter(r => r.diff.length)) console.log('DIFF', r.method, r.path, `node ${r.node} perry ${r.perry}`, r.diff.join(','));
const kinds = {}; for (const r of rows) { const k = kinds[r.method] ??= [0, 0]; k[1]++; if (!r.diff.length) k[0]++; } console.log(Object.entries(kinds).map(([k, [a, b]]) => `${k} ${a}/${b}`).join('  ')); const bad = rows.filter(r => r.diff.length).length; console.log(`${rows.length} requests, ${bad} different`); process.exit(bad ? 1 : 0);
