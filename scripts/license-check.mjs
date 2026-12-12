// Fails if any shipped dependency uses a license outside the allow-list.
import { productionPackages } from './deps.mjs';

const ALLOWED = new Set(['MIT', 'ISC', 'Apache-2.0', 'BSD-2-Clause', 'BSD-3-Clause', '0BSD', 'OFL-1.1', 'CC0-1.0', 'Unlicense', 'BlueOak-1.0.0', 'MPL-2.0', 'Zlib']);

const ok = (expr) => expr.replace(/[()]/g, '').split(/\s+OR\s+/).some((part) => part.split(/\s+AND\s+/).every((l) => ALLOWED.has(l.trim())));

const pkgs = productionPackages();
const bad = pkgs.filter((p) => !ok(p.license));
for (const p of pkgs) console.log(`${ok(p.license) ? 'ok ' : 'BAD'} ${p.name}@${p.version} ${p.license}`);
if (bad.length) {
  console.error(`\n${bad.length} package(s) have a license that is not allowed.`);
  process.exit(1);
}
console.log(`\nAll ${pkgs.length} shipped packages use allowed licenses.`);
