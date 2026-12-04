/**
 * Local development server (no dependencies): serves the site and the same
 * sync API as the Cloudflare Worker, with an in-memory store, so progress
 * sync can be tried locally across browsers. ES modules do not load from
 * file:// URLs, so the site needs a server.
 *
 * Usage: npm start            → http://localhost:8080
 *        PORT=3000 npm start
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createMemoryStore, handleApi } from '../worker/api.js';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

/** Passes a Node request to the shared API handler and writes its Response back. */
async function serveApi(request, response, store) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  const body = ['GET', 'HEAD'].includes(request.method) ? undefined : Buffer.concat(chunks);
  const apiResponse = await handleApi(
    new Request(new URL(request.url, 'http://localhost'), { method: request.method, headers: request.headers, body }),
    store,
  );
  response.writeHead(apiResponse.status, Object.fromEntries(apiResponse.headers));
  response.end(Buffer.from(await apiResponse.arrayBuffer()));
}

/**
 * @param {number} port
 * @param {object} [options]
 * @param {boolean} [options.api=true] serve the sync API (false imitates static hosting such as GitHub Pages)
 */
export function startServer(port = 8080, { api = true } = {}) {
  const store = createMemoryStore();
  const server = createServer(async (request, response) => {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (path.startsWith('/api/')) {
      if (api) await serveApi(request, response, store);
      else response.writeHead(404).end('Not found');
      return;
    }
    const filePath = normalize(join(ROOT, path.endsWith('/') ? `${path}index.html` : path));

    if (!filePath.startsWith(ROOT)) {
      response.writeHead(403).end('Forbidden');
      return;
    }
    try {
      const body = await readFile(filePath);
      response.writeHead(200, { 'Content-Type': MIME_TYPES[extname(filePath)] ?? 'application/octet-stream' });
      response.end(body);
    } catch {
      response.writeHead(404).end('Not found');
    }
  });

  return new Promise((resolveServer) => {
    server.listen(port, () => resolveServer(server));
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 8080);
  await startServer(port);
  console.log(`Deutsch Linie running at http://localhost:${port}`);
}
