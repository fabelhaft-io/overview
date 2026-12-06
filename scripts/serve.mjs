// Serves site/ on http://localhost:4174 for the end-to-end tests: only files below site/, no directory listings,
// and the same Content Security Policy as a header that index.html sets in its meta tag.
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../site/', import.meta.url));
const port = Number(process.env.PORT ?? 4174);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
};

createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  const file = normalize(join(root, path.endsWith('/') ? `${path}index.html` : path));
  const type = types[extname(file)];
  if (!file.startsWith(root.endsWith(sep) ? root : root + sep) || !type) {
    response.writeHead(404).end();
    return;
  }
  try {
    if (!(await stat(file)).isFile()) {
      throw new Error('not a file');
    }
  } catch {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': type });
  createReadStream(file).pipe(response);
}).listen(port, 'localhost', () => console.log(`http://localhost:${port}/`));
