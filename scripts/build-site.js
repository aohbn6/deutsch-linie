/**
 * Copies the files the browser needs into dist/site, the folder the
 * Cloudflare Worker serves as static assets.
 *
 * Usage: npm run build:site
 */
import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const SITE_FILES = ['index.html', 'css', 'js', 'data'];

await rm(root('dist/site'), { recursive: true, force: true });
await mkdir(root('dist/site'), { recursive: true });
for (const entry of SITE_FILES) {
  await cp(root(entry), root(`dist/site/${entry}`), { recursive: true });
}
console.log(`✓ dist/site (${SITE_FILES.join(', ')})`);
