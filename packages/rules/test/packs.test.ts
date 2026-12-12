import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { registry, validatePack } from '../src/index.ts';

const root = join(import.meta.dirname, '..', 'packs');
const files: string[] = [];
const walk = (dir: string) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.json')) files.push(p);
  }
};
walk(root);

describe('rule packs validate against the schema and registry', () => {
  it('finds packs', () => expect(files.length).toBeGreaterThanOrEqual(3));
  for (const f of files) {
    it(f.slice(root.length + 1), () => {
      const { issues } = validatePack(JSON.parse(readFileSync(f, 'utf8')), registry);
      expect(issues, issues.map((i) => `${i.path}: ${i.message}`).join('\n')).toEqual([]);
    });
  }
});

describe('validator catches bad packs', () => {
  const good = JSON.parse(readFileSync(join(root, 'benchmarks', 'default.json'), 'utf8'));
  it('rejects a missing source', () => {
    const bad = structuredClone(good);
    delete bad.rules[0].source;
    expect(validatePack(bad, registry).issues.length).toBeGreaterThan(0);
  });
  it('rejects missing verification', () => {
    const bad = structuredClone(good);
    delete bad.rules[0].verified_on;
    expect(validatePack(bad, registry).issues.length).toBeGreaterThan(0);
  });
  it('rejects unknown keys', () => {
    const bad = structuredClone(good);
    bad.rules[0].key = 'benchmarks.not_a_real_key';
    expect(validatePack(bad, registry).issues.some((i) => i.message.includes('registry'))).toBe(true);
  });
});
