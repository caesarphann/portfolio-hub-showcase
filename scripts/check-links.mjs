// Checks that every internal link and asset in the built site points to a real file.
// Usage: node scripts/check-links.mjs dist
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const root = process.argv[2] ?? 'dist';

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

async function exists(p) {
  try { await stat(p); return true; } catch { return false; }
}

async function resolves(urlPath) {
  const clean = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
  if (clean === '' ) return true;
  const target = join(root, clean);
  if (extname(clean)) return exists(target);
  return (await exists(join(target, 'index.html'))) || (await exists(`${target}.html`));
}

let files;
try {
  files = (await walk(root)).filter((f) => f.endsWith('.html'));
} catch {
  console.error(`No build found at "${root}". Run "npm run build" first.`);
  process.exit(2);
}
if (files.length === 0) {
  console.error(`No HTML files in "${root}".`);
  process.exit(2);
}

const broken = [];
const attr = /\s(?:href|src)="([^"]+)"/g;
for (const file of files) {
  const html = await readFile(file, 'utf8');
  for (const [, url] of html.matchAll(attr)) {
    if (!url.startsWith('/') || url.startsWith('//')) continue; // external, mailto, anchors
    if (/^\/dashboards\/[a-z0-9-]+\/live\//.test(url)) continue; // served by the project's own Worker (#20)
    if (!(await resolves(url))) broken.push(`${file.slice(root.length)} -> ${url}`);
  }
}

if (broken.length) {
  console.error(`Broken internal links (${broken.length}):\n  ${broken.join('\n  ')}`);
  process.exit(1);
}
console.log(`Link check passed: ${files.length} pages, no broken internal links.`);
