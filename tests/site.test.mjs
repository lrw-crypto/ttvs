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

// 主程式語法
const mod = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1].replace(/^import .*$/mg, '');
new Function('return async()=>{' + mod + '}');

console.log(`site ok：${checked} 個照片路徑存在，名次網址、存檔 key、轉址頁正常`);
