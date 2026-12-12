import { calculators } from '@arthashala/calculators';
import { describe, expect, it } from 'vitest';
import { buildExport, mergeData, openEnvelope, readEnvelope, toCsv } from './exporter.ts';
import { blankProfile, emptyData } from './model.ts';
import { queryFromValues, valuesFromQuery } from './prefill.ts';

const payoff = calculators.find((c) => c.manifest.id === 'debt.payoff.planner')!.manifest;

function sample() {
  const d = emptyData();
  const p = blankProfile('Test household');
  p.debts.push({ id: 'd1', type: 'credit_card', label: 'Card', balance: 4200, rate: 24, payment: 120 });
  d.profiles.push(p);
  d.activeProfileId = p.id;
  return d;
}

describe('export and import', () => {
  it('round-trips an unencrypted export', async () => {
    const data = sample();
    const env = readEnvelope(await buildExport(data, { scope: 'everything', passphrase: null, version: 'test' }));
    expect(env.encryption).toBeNull();
    expect(await openEnvelope(env, null)).toEqual(data);
  });

  it('round-trips an encrypted export and rejects a wrong passphrase', async () => {
    const data = sample();
    const text = await buildExport(data, { scope: 'everything', passphrase: 'correct horse battery', version: 'test' });
    expect(text).not.toContain('Test household');
    const env = readEnvelope(text);
    expect(env.encryption?.alg).toBe('AES-256-GCM');
    expect(await openEnvelope(env, 'correct horse battery')).toEqual(data);
    await expect(openEnvelope(env, 'wrong passphrase')).rejects.toThrow();
  }, 30_000);

  it('refuses expensive or unknown key settings', async () => {
    const env = readEnvelope(await buildExport(sample(), { scope: 'everything', passphrase: 'correct horse battery', version: 'test' }));
    await expect(openEnvelope({ ...env, encryption: { ...env.encryption!, N: 2 ** 24 } }, 'correct horse battery')).rejects.toThrow();
  }, 30_000);

  it('rejects files that are not Arthashala exports', () => {
    expect(() => readEnvelope('{"hello":1}')).toThrow();
    expect(() => readEnvelope('not json')).toThrow();
  });

  it('merges by id without duplicating', () => {
    const a = sample();
    const merged = mergeData(a, a);
    expect(merged.profiles).toHaveLength(1);
  });
});

describe('calculator links', () => {
  it('reads list inputs and ignores unknown parameters', () => {
    const v = valuesFromQuery(payoff, '?monthly_budget=900&debts[0].balance=4200&debts[0].rate=24&debts[1].balance=900&evil=1&debts[0].nope=2');
    expect(v.monthly_budget).toBe(900);
    expect(v.evil).toBeUndefined();
    const debts = v.debts as Record<string, unknown>[];
    expect(debts).toHaveLength(2);
    expect(debts[0]).toMatchObject({ balance: 4200, rate: 24 });
    expect(debts[0]).not.toHaveProperty('nope');
  });

  it('builds a link that reads back to the same values', () => {
    const v = valuesFromQuery(payoff, 'monthly_budget=650&strategy=snowball&debts[0].balance=1000&debts[0].rate=10&debts[0].min_payment=50');
    expect(valuesFromQuery(payoff, queryFromValues(payoff, v))).toEqual(v);
  });
});

describe('CSV export', () => {
  it('neutralizes spreadsheet formulas', () => {
    const csv = toCsv([{ id: 'a', label: 'A' }], [{ a: '=HYPERLINK("x")' }, { a: '+1' }, { a: 'ok, "quoted"' }]);
    expect(csv).toContain(`"'=HYPERLINK(""x"")"`);
    expect(csv).toContain(`'+1`);
    expect(csv).toContain(`"ok, ""quoted"""`);
  });
});
