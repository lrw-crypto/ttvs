import { cp, mkdir, readFile, rm, writeFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'dist');
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
// 草商探索趣：單一 HTML 放在首頁，照片在 media/；舊網址 /explore/ 留一個轉址頁
for (const name of ['index.html', 'media', 'explore']) {
  await cp(resolve(root, name), resolve(output, name), { recursive: true });
}
// 聖誕版 /xmas/：只發布產生好的頁面，原始 xmas.css / xmas.js 已內嵌
await mkdir(resolve(output, 'xmas'), { recursive: true });
await cp(resolve(root, 'xmas/index.html'), resolve(output, 'xmas/index.html'));
await writeFile(resolve(output, '.nojekyll'), '');
await mkdir(resolve(output, '.github/workflows'), { recursive: true });
await cp(resolve(root, '.github/workflows/verify-deployment.yml'), resolve(output, '.github/workflows/verify-deployment.yml'));
await cp(resolve(root, 'scripts/verify-live.mjs'), resolve(output, '.github/verify-live.mjs'));
const sourceCommit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const files = {};
async function fingerprint(directory, prefix = '') {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const name = prefix + entry.name;
    if (entry.isDirectory()) await fingerprint(resolve(directory, entry.name), name + '/');
    else files[name] = createHash('sha256').update(await readFile(resolve(directory, entry.name))).digest('hex');
  }
}
await fingerprint(output);
await writeFile(resolve(output, 'release.json'), JSON.stringify({ schema: 1, sourceCommit, files }, null, 2) + '\n');
console.log(`靜態網站已產生於 dist/（${Object.keys(files).length} 個檔案）。首頁：/；聖誕版：/xmas/；舊網址 /explore/ 會轉到首頁。建置本身不會上傳。`);
