// Runs on every deploy (wrangler build step): lists the art and music files that actually have something in them,
// so the game knows what's there with one small request instead of checking file by file.
import { readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
for (const [dir, ext] of [['art', /\.png$/i], ['music', /\.mp3$/i]]) {
  if (!existsSync(dir)) continue;
  const files = readdirSync(dir).filter(f => ext.test(f) && statSync(`${dir}/${f}`).size > 0).sort();
  writeFileSync(`${dir}/index.json`, JSON.stringify({ files }));
  console.log(`${dir}/index.json: ${files.length} files`);
}
