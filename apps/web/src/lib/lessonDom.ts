import { type Resolver, formatRuleValue, registryMap, STATUS_LABELS } from '@arthashala/rules';
import { type GlossaryTerm, glossaryById } from './content.ts';
import { money } from './format.ts';

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text?: string, cls?: string): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (cls) e.className = cls;
  return e;
};

function table(head: string[], rows: string[][]): HTMLTableElement {
  const t = el('table');
  const thead = el('thead');
  const tr = el('tr');
  for (const h of head) {
    const th = el('th', h);
    th.scope = 'col';
    tr.append(th);
  }
  thead.append(tr);
  const tbody = el('tbody');
  for (const r of rows) {
    const row = el('tr');
    for (const c of r) row.append(el('td', c));
    tbody.append(row);
  }
  t.append(thead, tbody);
  return t;
}

type BracketRow = { from: number; rate: number };
const isBrackets = (v: unknown): v is BracketRow[] => Array.isArray(v) && v.length > 0 && typeof v[0] === 'object' && v[0] !== null && 'rate' in v[0] && 'from' in v[0];

function bracketRows(b: BracketRow[]): string[][] {
  return b.map((x, i) => {
    const next = b[i + 1];
    return [`${x.rate}%`, money(x.from), next ? money(next.from) : 'and up'];
  });
}

function ruleTable(key: string, q: string | undefined, resolver: Resolver): HTMLElement {
  const r = resolver.lookup(key);
  const entry = registryMap.get(key);
  if (!r || !entry) {
    const p = el('p', `This table is not in the rule pack for ${resolver.taxYear} yet.`, 'hint');
    return p;
  }
  const v = r.value as unknown;
  const wrap = el('div', undefined, 'overflow-x-auto');
  const pick = q && typeof v === 'object' && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>)[q] : v;
  if (isBrackets(pick)) {
    wrap.append(table(['Rate', 'Taxable income over', 'Up to'], bracketRows(pick)));
  } else if (Array.isArray(pick)) {
    const rows = pick as Record<string, unknown>[];
    const cols = Object.keys(rows[0] ?? {});
    wrap.append(table(cols.map((c) => c.replaceAll('_', ' ')), rows.map((row) => cols.map((c) => String(row[c] ?? '—')))));
  } else if (typeof pick === 'object' && pick !== null) {
    wrap.append(
      table(
        ['Filing status', entry.label],
        Object.entries(pick as Record<string, unknown>).map(([k, val]) => [STATUS_LABELS[k] ?? k, isBrackets(val) ? `${val.length} brackets` : formatRuleValue(val, entry)]),
      ),
    );
  } else {
    wrap.append(el('p', formatRuleValue(pick, entry)));
  }
  const cap = el('p', `${entry.label}, tax year ${r.packYear ?? resolver.taxYear}${r.overridden ? ' (your override)' : ''}.`, 'hint mt-1');
  wrap.append(cap);
  return wrap;
}

/** Fill rule tokens and tables in rendered lesson HTML from the active rule pack. */
export function fillRules(root: HTMLElement, resolver: Resolver): void {
  for (const node of root.querySelectorAll<HTMLElement>('[data-rule]')) {
    const key = node.dataset.rule!;
    const q = node.dataset.q;
    if (key === 'tax_year') {
      node.textContent = String(resolver.taxYear);
      continue;
    }
    const r = resolver.lookup(key);
    const entry = registryMap.get(key);
    if (!r || !entry) {
      node.textContent = '[value not in rule pack]';
      node.setAttribute('data-missing', '');
      node.title = `No ${resolver.taxYear} value for this rule in the bundled packs.`;
      continue;
    }
    node.textContent = formatRuleValue(r.value, entry, q);
    node.removeAttribute('data-missing');
    const src = r.source ? `${r.source.title}, ${r.source.section}` : r.overridden ? 'your override' : 'rule pack';
    node.title = `${entry.label}${q ? ` (${STATUS_LABELS[q.split('.')[0]!] ?? q})` : ''} — tax year ${r.packYear ?? resolver.taxYear}. Source: ${src}.`;
    node.tabIndex = 0;
  }
  for (const node of root.querySelectorAll<HTMLElement>('[data-rule-table]')) {
    node.replaceChildren(ruleTable(node.dataset.ruleTable!, node.dataset.q, resolver));
  }
}

/** Wrap the first mention of each listed glossary term with a button that shows its definition. */
export function linkGlossary(root: HTMLElement, ids: string[], onTerm: (t: GlossaryTerm, anchor: HTMLElement) => void): void {
  const terms = ids.map((id) => glossaryById.get(id)).filter((x): x is GlossaryTerm => !!x);
  const done = new Set<string>();
  for (const term of terms) {
    const names = [term.term, ...(term.aliases ?? [])].filter((n) => n.length > 2).sort((a, b) => b.length - a.length);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => {
        const p = n.parentElement;
        if (!p || p.closest('h1,h2,h3,a,button,.formula,.rule-token,code,table,.gloss')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let found = false;
    for (let n = walker.nextNode(); n && !found; n = walker.nextNode()) {
      const text = n.nodeValue ?? '';
      for (const name of names) {
        const re = new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
        const m = re.exec(text);
        if (!m) continue;
        const before = text.slice(0, m.index);
        const after = text.slice(m.index + m[0].length);
        const btn = el('button', m[0], 'gloss');
        btn.type = 'button';
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.addEventListener('click', () => onTerm(term, btn));
        const parent = n.parentNode!;
        parent.insertBefore(document.createTextNode(before), n);
        parent.insertBefore(btn, n);
        n.nodeValue = after;
        found = true;
        done.add(term.id);
        break;
      }
    }
  }
}
