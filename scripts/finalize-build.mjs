// Post-build step: writes the offline service worker, records the build content hash, and
// enforces the initial JavaScript size budget.
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { DIST, ROOT, contentHash, rel, sha256, walk } from './lib.mjs';

const BUDGET_KB = Number(process.env.ARTHASHALA_JS_BUDGET_KB || 250);
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));

const git = (cmd) => {
  try {
    return execSync(cmd, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return '';
  }
};

// 1. Service worker with a precache list of every file in the build.
const assets = walk(DIST)
  .map((p) => rel(p))
  .filter((f) => f !== 'sw.js' && f !== 'build-hash.js')
  .sort();
const version = sha256(assets.map((f) => `${f}:${sha256(readFileSync(join(DIST, f)))}`).join('\n')).slice(0, 16);
const sw = `// Offline cache for Arthashala. Serves only files from this origin; never contacts other hosts.
const CACHE = 'arthashala-${version}';
const FILES = ${JSON.stringify(['./', ...assets.map((f) => `./${f}`), './build-hash.js'])};

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('arthashala-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(caches.match('./index.html').then((r) => r || fetch(req)));
    return;
  }
  event.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req)));
});
`;
writeFileSync(join(DIST, 'sw.js'), sw);

// 2. Build identity. The hash covers every file except build-hash.js itself.
const { hash, files } = contentHash();
const epoch = process.env.SOURCE_DATE_EPOCH;
const info = {
  hash,
  algorithm: 'SHA-256',
  files,
  version: pkg.version,
  commit: process.env.GIT_COMMIT || git('git rev-parse HEAD') || 'unknown',
  tag: process.env.GIT_TAG || git('git describe --tags --exact-match') || 'untagged',
  built: epoch ? new Date(Number(epoch) * 1000).toISOString() : '',
};
writeFileSync(join(DIST, 'build-hash.js'), `globalThis.__ARTHASHALA_BUILD__ = ${JSON.stringify(info)};\n`);

// 3. Size budget for JavaScript loaded before first render.
const html = readFileSync(join(DIST, 'index.html'), 'utf8');
const initial = [...html.matchAll(/(?:src|href)="[^"]*?(assets\/[^"]+\.js)"/g)].map((m) => m[1]);
let gz = 0;
for (const f of initial) gz += gzipSync(readFileSync(join(DIST, f))).length;
const kb = gz / 1024;
console.log(`Build ${pkg.version}: ${files} files, content hash ${hash}`);
console.log(`Initial JavaScript: ${initial.length} file(s), ${kb.toFixed(1)} KB gzip (budget ${BUDGET_KB} KB)`);
if (kb > BUDGET_KB) {
  console.error(`Initial JavaScript is over budget by ${(kb - BUDGET_KB).toFixed(1)} KB.`);
  process.exit(1);
}
