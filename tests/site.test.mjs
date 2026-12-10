// 靜態檢查：首頁引用的照片都存在、名次網址與存檔 key 沒被改掉、舊 /explore/ 會轉址
import { readFile, access } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = await readFile(resolve(root, 'index.html'), 'utf8');

assert.match(html, /<title>草商探索趣<\/title>/, '首頁標題');
assert.match(html, /<meta name="caotun-rank-api" content="https:\/\/script\.google\.com\/macros\/s\/[^"]+\/exec">/, '名次 API 網址');
assert.ok(html.includes("'caotun-explore-v1'"), '存檔 key 不可改，否則玩家進度會消失');
assert.ok(html.includes('id="magic-skin"'), 'MAGIC 風格樣式');

// 照片：固定路徑＋DEPT_INTRO 的 dir 與檔名
const refs = new Set([...html.matchAll(/["'`](media\/[a-z]+\/[\w.-]+\.(?:jpg|png|webp))["'`]/g)].map(m => m[1]));
for (const m of html.matchAll(/dir:'(media\/[a-z]+\/)'/g)) refs.add(m[1]);
let checked = 0;
for (const ref of refs) {
  if (ref.endsWith('/')) await access(resolve(root, ref)); else { await access(resolve(root, ref)); checked++; }
}
for (const d of ['data', 'biz']) for (let i = 1; i <= (d === 'data' ? 10 : 12); i++) {
  const f = d === 'data' ? `media/data/award-${String(i).padStart(2, '0')}.jpg` : `media/biz/teacher-${String(i).padStart(2, '0')}.jpg`;
  await access(resolve(root, f)); checked++;
}

const redirect = await readFile(resolve(root, 'explore/index.html'), 'utf8');
assert.match(redirect, /location\.replace\('\.\.\/'/, '/explore/ 轉址到首頁');

// 開場立即顯示的角色名單必須與 AVATARS 一致
const pick = [...html.match(/const PICK=\[(.*?)\];/)[1].matchAll(/\['(\w)','([^']+)'\]/g)].map(m => m[1] + m[2]);
const avs = [...html.match(/const AVATARS=\[([\s\S]*?)\n\];/)[1].matchAll(/id:'(\w)',label:'([^']+)'/g)].map(m => m[1] + m[2]);
assert.deepEqual(pick, avs, '開場角色名單（PICK）與 AVATARS 不一致');

// modulepreload 若出現在 importmap 之前，瀏覽器會忽略 importmap，整個 3D 無法載入
assert.ok(html.indexOf('rel="modulepreload"') === -1 || html.indexOf('rel="modulepreload"') > html.indexOf('<script type="importmap">'), 'modulepreload 必須在 importmap 之後');

// 主程式語法
const mod = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1].replace(/^import .*$/mg, '');
new Function('return async()=>{' + mod + '}');

// 聖誕版：必須與首頁同步產生，照片走 ../media/，首頁本身不能帶聖誕樣式
const { makeXmas } = await import('../scripts/make-xmas.mjs');
const xmas = await readFile(resolve(root, 'xmas/index.html'), 'utf8');
assert.equal(xmas, await makeXmas(), 'xmas/index.html 與首頁不同步：請執行 npm run xmas');
assert.ok(!html.includes('xmas-skin'), '首頁不可含聖誕樣式');
assert.ok(xmas.includes("'caotun-explore-v1'"), '聖誕版共用存檔');
for (const m of xmas.matchAll(/["'](\.\.\/media\/[a-z]+\/[\w.-]+\.(?:jpg|png|webp))["']/g)) await access(resolve(root, 'xmas', m[1]));
assert.ok(!/["']media\//.test(xmas), '聖誕版不可有相對於 /xmas/ 的 media/ 路徑');

console.log(`site ok：${checked} 個照片路徑存在，名次網址、存檔 key、轉址頁、聖誕版正常`);
