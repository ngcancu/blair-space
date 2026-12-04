// Collects every post file in posts/ into posts/index.json, newest first.
// Runs on each deploy (GitHub Actions or Cloudflare Pages build command).
import { readdir, readFile, writeFile } from 'node:fs/promises';

const dir = new URL('../posts/', import.meta.url);
const names = (await readdir(dir)).filter(n => n.endsWith('.json') && n !== 'index.json');
const posts = [];
for (const name of names) {
  try {
    const p = JSON.parse(await readFile(new URL(name, dir), 'utf8'));
    if (p && p.id && p.date && p.status === 'published') posts.push(p);
  } catch (err) {
    console.warn(`Skipping ${name}: ${err.message}`);
  }
}
posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
await writeFile(new URL('index.json', dir), JSON.stringify(posts));
console.log(`posts/index.json: ${posts.length} post(s)`);
