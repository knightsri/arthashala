import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

export const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
export const DIST = join(ROOT, 'apps', 'web', 'dist');

export function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

export const rel = (p, base = DIST) => relative(base, p).split(sep).join('/');
export const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

/**
 * Content hash of a build: SHA-256 over "path NUL sha256(file) LF" for every file in sorted
 * order, excluding build-hash.js, which records the result.
 */
export function contentHash(dir = DIST) {
  const files = walk(dir)
    .map((p) => rel(p, dir))
    .filter((f) => f !== 'build-hash.js')
    .sort();
  const h = createHash('sha256');
  for (const f of files) h.update(`${f}\0${sha256(readFileSync(join(dir, f)))}\n`);
  return { hash: h.digest('hex'), files: files.length };
}
