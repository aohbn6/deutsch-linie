/**
 * Builds dist/deutsch-linie.html: one self-contained file (HTML + CSS + JS + content)
 * that works offline by double-clicking it.
 *
 * Usage: npm run build
 */
import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));

const STYLESHEETS = ['css/base.css', 'css/layout.css', 'css/components.css'];
const OUTPUT = 'dist/deutsch-linie.html';

const bundle = await build({
  entryPoints: [root('js/main.js')],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  minify: true,
  write: false,
  legalComments: 'none',
});
const script = bundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

const styles = (await Promise.all(STYLESHEETS.map((file) => readFile(root(file), 'utf8')))).join('\n');
let html = await readFile(root('index.html'), 'utf8');

const replaceOnce = (pattern, replacement) => {
  if (!pattern.test(html)) throw new Error(`Build: pattern not found in index.html: ${pattern}`);
  html = html.replace(pattern, () => replacement);
};

replaceOnce(/(\s*<link rel="stylesheet" href="css\/[^"]+">)+/, `\n  <style>\n${styles}\n  </style>`);
replaceOnce(/<script type="module" src="js\/main.js"><\/script>/, `<script>\n${script}\n</script>`);

await mkdir(root('dist'), { recursive: true });
await writeFile(root(OUTPUT), html);
console.log(`✓ ${OUTPUT} (${Math.round(html.length / 1024)} KB)`);
