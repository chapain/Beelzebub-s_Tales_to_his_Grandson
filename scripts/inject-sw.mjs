// Runs after `vite build`: tells the service worker which files to precache.
//
// Every file in dist/ except sw.js itself goes into the list, and a hash of that
// list becomes the cache name. A new build therefore gets a fresh cache and the
// old one is deleted when the new service worker activates.

import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));

async function walk(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await walk(full)));
    else found.push(full);
  }
  return found;
}

const files = (await walk(dist))
  .map((file) => relative(dist, file).split(sep).join('/'))
  .filter((file) => file !== 'sw.js' && !file.endsWith('.map'))
  .sort();

const urls = files.map((file) => `./${file}`);
const buildId = createHash('sha256').update(urls.join('\n')).digest('hex').slice(0, 12);

const swPath = join(dist, 'sw.js');
const source = await readFile(swPath, 'utf8');
const header = `self.__BUILD_ID__ = ${JSON.stringify(buildId)};\nself.__PRECACHE__ = ${JSON.stringify(urls)};\n`;
await writeFile(swPath, header + source);

console.log(`sw.js: precaching ${urls.length} files (build ${buildId})`);
