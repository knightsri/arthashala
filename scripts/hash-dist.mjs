// Packages apps/web/dist into a byte-for-byte deterministic tar.gz and writes SHA256SUMS.
// The archive is written here rather than with the system tar so it is identical on every OS.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { DIST, ROOT, rel, sha256, walk } from './lib.mjs';

const tag = process.env.GIT_TAG || `v${JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version}`;
const mtime = Number(process.env.SOURCE_DATE_EPOCH || 0);
const prefix = `arthashala-${tag}/`;

function header(name, size) {
  const h = Buffer.alloc(512);
  const field = (value, offset, length) => h.write(value, offset, length, 'utf8');
  const octal = (n, length) => n.toString(8).padStart(length - 1, '0') + '\0';
  let path = name;
  let pre = '';
  if (Buffer.byteLength(path) > 100) {
    const cut = path.lastIndexOf('/');
    pre = path.slice(0, cut);
    path = path.slice(cut + 1);
  }
  field(path, 0, 100);
  field(octal(0o644, 8), 100, 8);
  field(octal(0, 8), 108, 8);
  field(octal(0, 8), 116, 8);
  field(octal(size, 12), 124, 12);
  field(octal(mtime, 12), 136, 12);
  field('        ', 148, 8);
  field('0', 156, 1);
  field('ustar\0', 257, 6);
  field('00', 263, 2);
  field(pre, 345, 155);
  let sum = 0;
  for (const b of h) sum += b;
  field(octal(sum, 7) + ' ', 148, 8);
  return h;
}

const parts = [];
for (const file of walk(DIST).map((p) => rel(p)).sort()) {
  const data = readFileSync(join(DIST, file));
  parts.push(header(prefix + file, data.length), data, Buffer.alloc((512 - (data.length % 512)) % 512));
}
parts.push(Buffer.alloc(1024));
const tgz = gzipSync(Buffer.concat(parts), { level: 9 });

const outDir = join(ROOT, 'release');
mkdirSync(outDir, { recursive: true });
const name = `arthashala-${tag}.tar.gz`;
writeFileSync(join(outDir, name), tgz);
const sums = `${sha256(tgz)}  ${name}\n`;
writeFileSync(join(outDir, 'SHA256SUMS'), sums);
process.stdout.write(sums);
