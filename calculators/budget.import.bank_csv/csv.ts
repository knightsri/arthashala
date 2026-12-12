/** RFC 4180 style CSV parser: quoted fields, escaped quotes, CRLF or LF. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  const src = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i++) {
    const c = src[i]!;
    if (quoted) {
      if (c === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && src[i + 1] === '\n') i++;
      row.push(field);
      field = '';
      if (row.some((f) => f.trim() !== '')) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((f) => f.trim() !== '')) rows.push(row);
  return rows;
}

export interface ColumnMap {
  date: number;
  description: number;
  /** Single signed amount column, or -1 when using debit/credit columns */
  amount: number;
  debit: number;
  credit: number;
  /** Flip the sign when the bank shows spending as positive */
  invert: boolean;
  hasHeader: boolean;
}

export interface Txn {
  date: string;
  description: string;
  /** Negative = money out */
  amount: number;
  category: string;
}

export interface CategoryRule {
  category: string;
  keywords: string[];
}

export const DEFAULT_RULES: CategoryRule[] = [
  { category: 'Housing', keywords: ['rent', 'mortgage', 'hoa', 'property mgmt'] },
  { category: 'Groceries', keywords: ['grocery', 'market', 'supermarket', 'foods', 'produce'] },
  { category: 'Dining', keywords: ['restaurant', 'cafe', 'coffee', 'pizza', 'grill', 'taco', 'burger', 'bakery', 'diner'] },
  { category: 'Transportation', keywords: ['gas', 'fuel', 'parking', 'transit', 'toll', 'rideshare', 'auto'] },
  { category: 'Utilities', keywords: ['electric', 'water', 'utility', 'internet', 'wireless', 'phone', 'power'] },
  { category: 'Insurance', keywords: ['insurance', 'insur'] },
  { category: 'Health', keywords: ['pharmacy', 'clinic', 'medical', 'dental', 'vision', 'doctor'] },
  { category: 'Subscriptions', keywords: ['subscription', 'streaming', 'music', 'membership'] },
  { category: 'Shopping', keywords: ['store', 'shop', 'retail', 'online order'] },
  { category: 'Debt payments', keywords: ['loan payment', 'card payment', 'autopay'] },
  { category: 'Income', keywords: ['payroll', 'direct dep', 'salary', 'deposit'] },
  { category: 'Transfers', keywords: ['transfer', 'xfer'] },
];

/** Guess which columns hold the date, description and amount from a header row. */
export function guessColumns(header: string[]): ColumnMap {
  const find = (...names: string[]) => header.findIndex((h) => names.some((n) => h.toLowerCase().includes(n)));
  const debit = find('debit', 'withdrawal');
  const credit = find('credit', 'deposit');
  const amount = find('amount');
  return {
    date: Math.max(0, find('date', 'posted')),
    description: Math.max(0, find('description', 'payee', 'merchant', 'memo', 'details', 'name')),
    amount: amount >= 0 ? amount : debit >= 0 && credit >= 0 ? -1 : header.length - 1,
    debit,
    credit,
    invert: false,
    hasHeader: true,
  };
}

const money = (s: string | undefined): number => {
  if (!s) return 0;
  const neg = /^\(.*\)$/.test(s.trim()) || s.trim().startsWith('-');
  const n = Number(s.replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(n)) return 0;
  return neg ? -n : n;
};

export function categorize(description: string, amount: number, rules: readonly CategoryRule[]): string {
  const d = description.toLowerCase();
  for (const r of rules) if (r.keywords.some((k) => k && d.includes(k.toLowerCase()))) return r.category;
  return amount > 0 ? 'Income' : 'Uncategorized';
}

export function toTransactions(rows: string[][], map: ColumnMap, rules: readonly CategoryRule[] = DEFAULT_RULES): Txn[] {
  const body = map.hasHeader ? rows.slice(1) : rows;
  return body
    .map((r) => {
      let amount = map.amount >= 0 ? money(r[map.amount]) : money(r[map.credit]) - Math.abs(money(r[map.debit]));
      if (map.invert) amount = -amount;
      const description = (r[map.description] ?? '').trim();
      return { date: (r[map.date] ?? '').trim(), description, amount, category: categorize(description, amount, rules) };
    })
    .filter((t) => t.date !== '' || t.description !== '');
}
