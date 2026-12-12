import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib.mjs';

/** Every third-party package shipped in the web app (production dependencies only), deduplicated. */
export function productionPackages() {
  const out = execSync('pnpm --filter @arthashala/web ls --prod --json --depth Infinity', { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 }).toString();
  const seen = new Map();
  const visit = (deps) => {
    for (const [name, info] of Object.entries(deps ?? {})) {
      if (info.version?.startsWith('link:') || name.startsWith('@arthashala/')) {
        visit(info.dependencies);
        continue;
      }
      const id = `${name}@${info.version}`;
      if (seen.has(id)) continue;
      let license = 'UNKNOWN';
      const pkgFile = info.path && join(info.path, 'package.json');
      if (pkgFile && existsSync(pkgFile)) {
        const pkg = JSON.parse(readFileSync(pkgFile, 'utf8'));
        license = typeof pkg.license === 'string' ? pkg.license : pkg.license?.type ?? (Array.isArray(pkg.licenses) ? pkg.licenses.map((l) => l.type).join(' OR ') : 'UNKNOWN');
      }
      seen.set(id, { name, version: info.version, license });
      visit(info.dependencies);
    }
  };
  for (const project of JSON.parse(out)) visit(project.dependencies);
  return [...seen.values()].sort((a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version));
}
