// Writes a CycloneDX 1.5 software bill of materials for the shipped web app to release/sbom.cdx.json.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { productionPackages } from './deps.mjs';
import { ROOT } from './lib.mjs';

const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const epoch = process.env.SOURCE_DATE_EPOCH;
const purl = (name, version) => `pkg:npm/${name.startsWith('@') ? `%40${name.slice(1)}` : name}@${version}`;
const components = productionPackages().map((p) => ({
  type: 'library',
  'bom-ref': purl(p.name, p.version),
  name: p.name,
  version: p.version,
  purl: purl(p.name, p.version),
  licenses: p.license === 'UNKNOWN' ? [] : [{ expression: p.license }],
}));

const bom = {
  bomFormat: 'CycloneDX',
  specVersion: '1.5',
  version: 1,
  metadata: {
    ...(epoch ? { timestamp: new Date(Number(epoch) * 1000).toISOString() } : {}),
    component: { type: 'application', name: 'arthashala', version: pkg.version, licenses: [{ expression: 'Apache-2.0' }], description: 'Arthashala - A school of Wealth' },
  },
  components,
};

mkdirSync(join(ROOT, 'release'), { recursive: true });
writeFileSync(join(ROOT, 'release/sbom.cdx.json'), `${JSON.stringify(bom, null, 2)}\n`);
console.log(`SBOM: ${components.length} components written to release/sbom.cdx.json`);
