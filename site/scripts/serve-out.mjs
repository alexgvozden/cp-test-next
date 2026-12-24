#!/usr/bin/env node
// Serves the static export in out/ under the site's base path, the same way GitHub Pages does.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('../out', import.meta.url)));
const basePath = '/cp-test-next';
const port = Number.parseInt(process.env.PORT ?? '3000', 10);

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

async function readIfFile(path) {
  try {
    const info = await stat(path);
    if (!info.isFile()) return null;
    return await readFile(path);
  } catch {
    return null;
  }
}

async function resolveRequest(pathname) {
  if (pathname !== basePath && !pathname.startsWith(`${basePath}/`)) {
    return null;
  }
  let relative;
  try {
    relative = decodeURIComponent(pathname.slice(basePath.length));
  } catch {
    return null;
  }
  if (relative.includes('\0')) return null;
  const target = resolve(join(root, relative));
  if (target !== root && !target.startsWith(root + sep)) return null;

  const candidates = relative.endsWith('/')
    ? [join(target, 'index.html')]
    : [target, join(target, 'index.html'), join(target, 'index.html')];

  for (const candidate of candidates) {
    const file = await readIfFile(candidate);
    if (file) {
      return { file, type: contentTypes[extname(candidate).toLowerCase()] ?? 'application/octet-stream' };
    }
  }
  return null;
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('Method Not Allowed');
    return;
  }

  const url = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
  const found = await resolveRequest(url.pathname);
  if (!found) {
    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('Not Found');
    return;
  }

  response.writeHead(200, {
    'content-type': found.type,
    'content-length': found.file.length,
    'cache-control': 'no-cache',
  });
  response.end(request.method === 'HEAD' ? undefined : found.file);
});

server.listen(port, () => {
  console.log(`Serving out/ at http://localhost:${port}${basePath}/`);
});
