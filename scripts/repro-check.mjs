// Builds the app twice from a clean output folder and fails unless both builds have the same
// content hash. Set SOURCE_DATE_EPOCH to pin timestamps (CI uses the last commit time).
import { execSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { DIST, ROOT, contentHash } from './lib.mjs';

const env = { ...process.env, SOURCE_DATE_EPOCH: process.env.SOURCE_DATE_EPOCH || '1767225600' };
const build = () => {
  rmSync(DIST, { recursive: true, force: true });
  execSync('pnpm build', { cwd: ROOT, env, stdio: 'inherit' });
  return contentHash().hash;
};

const first = build();
const second = build();
console.log(`First build:  ${first}\nSecond build: ${second}`);
if (first !== second) {
  console.error('The two builds differ. The build is not reproducible.');
  process.exit(1);
}
console.log('Reproducible: both builds are identical.');
