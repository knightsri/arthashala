import { describe, expect, it } from 'vitest';
import { guessColumns, parseCsv, toTransactions } from './csv.ts';

describe('bank CSV parsing', () => {
  it('handles quotes, commas in fields and CRLF', () => {
    const rows = parseCsv('Date,Description,Amount\r\n2026-01-02,"Joe\'s Cafe, Main St",-4.50\r\n2026-01-03,"He said ""hi""",10\r\n');
    expect(rows).toEqual([
      ['Date', 'Description', 'Amount'],
      ['2026-01-02', "Joe's Cafe, Main St", '-4.50'],
      ['2026-01-03', 'He said "hi"', '10'],
    ]);
  });
  it('maps debit and credit columns and categorizes locally', () => {
    const rows = parseCsv('Posted Date,Payee,Debit,Credit\n01/02/2026,CITY GROCERY,52.10,\n01/03/2026,PAYROLL ACME,,2000.00\n');
    const map = guessColumns(rows[0]!);
    expect(map.amount).toBe(-1);
    const tx = toTransactions(rows, map);
    expect(tx[0]).toMatchObject({ amount: -52.1, category: 'Groceries' });
    expect(tx[1]).toMatchObject({ amount: 2000, category: 'Income' });
  });
  it('supports parentheses negatives and inversion', () => {
    const rows = parseCsv('Date,Description,Amount\n2026-01-01,Coffee,(3.25)\n');
    expect(toTransactions(rows, guessColumns(rows[0]!))[0]?.amount).toBe(-3.25);
    expect(toTransactions(rows, { ...guessColumns(rows[0]!), invert: true })[0]?.amount).toBe(3.25);
  });
});
