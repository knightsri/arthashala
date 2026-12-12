import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { registryMap } from '@arthashala/rules';
import { calculatorMap } from '@arthashala/calculators';
import { SECTION_ORDER, compileAll, extractTokens, lessonFiles, sectionHeadings, splitFrontMatter } from '../../apps/web/plugins/lessons.ts';

const root = join(import.meta.dirname, '..', '..', 'content');
const lessons = compileAll(root);
const glossary = JSON.parse(readFileSync(join(root, 'glossary', 'glossary.json'), 'utf8')).terms as { id: string; term: string; related: string[] }[];
const glossaryIds = new Set(glossary.map((g) => g.id));
const lint = JSON.parse(readFileSync(join(root, 'lint-terms.json'), 'utf8')) as { after: number; before: number; terms: string[] };
const STATUS = new Set(['single', 'mfj', 'mfs', 'hoh', 'qss']);

/** Dollar figures near a known rule term with no token in the window. */
export function untokenizedFigures(body: string): string[] {
  const text = body.replace(/\{\{[^}]*\}\}/g, '⟦T⟧');
  const lower = text.toLowerCase();
  const problems: string[] = [];
  for (const term of lint.terms) {
    let i = lower.indexOf(term);
    while (i >= 0) {
      const a = Math.max(0, i - lint.before);
      const b = Math.min(text.length, i + term.length + lint.after);
      const brk = /[.!?:]\s|\*\*|\n/;
      const pre = text.slice(a, i).split(brk).pop() ?? '';
      const post = text.slice(i, b).split(brk)[0] ?? '';
      const win = pre + post;
      if (/\$\s?\d[\d,]*(\.\d+)?/.test(win) && !win.includes('⟦T⟧')) problems.push(`"${term}" near: …${win.replace(/\s+/g, ' ').trim()}…`);
      i = lower.indexOf(term, i + term.length);
    }
  }
  return problems;
}

describe('lesson content contract', () => {
  it('finds all lessons', () => expect(lessons.length).toBeGreaterThanOrEqual(40));
  it('lesson ids are unique', () => expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length));

  for (const file of lessonFiles(join(root, 'lessons'))) {
    const rel = file.slice(root.length + 1).replaceAll('\\', '/');
    describe(rel, () => {
      const { data, body } = splitFrontMatter(readFileSync(file, 'utf8'));
      it('has required front matter', () => {
        for (const k of ['id', 'title', 'track', 'module', 'order', 'reading_time', 'level', 'objectives', 'last_reviewed', 'reviewer', 'quiz', 'sources']) {
          expect(data[k], k).toBeDefined();
        }
      });
      it('has the body sections in order', () => {
        const h = sectionHeadings(body).filter((x) => SECTION_ORDER.includes(x));
        expect(h).toEqual(SECTION_ORDER);
      });
      it('uses only known rule tokens with valid qualifiers', () => {
        for (const t of extractTokens(body)) {
          if (t.key === 'tax_year') continue;
          const reg = registryMap.get(t.key);
          expect(reg, `unknown token ${t.key}`).toBeDefined();
          if (!reg) continue;
          if (t.qualifier) {
            const [status, part] = t.qualifier.split('.');
            expect(reg.type.endsWith('_by_status'), `${t.key} does not take a qualifier`).toBe(true);
            expect(STATUS.has(status!), `bad status ${status}`).toBe(true);
            if (part) expect(['start', 'end']).toContain(part);
          } else if (!t.table) {
            expect(reg.type.endsWith('_by_status') || reg.type === 'table', `${t.key} needs a filing-status qualifier or table: prefix`).toBe(false);
          }
        }
      });
      it('has no untokenized law figures', () => expect(untokenizedFigures(body)).toEqual([]));
      it('links only to real calculators and inputs', () => {
        const lesson = lessons.find((l) => rel.endsWith(l.file.replace(/^.*?lessons\//, 'lessons/')))!;
        for (const link of lesson.calcLinks) {
          const calc = calculatorMap.get(link.id);
          expect(calc, `unknown calculator ${link.id}`).toBeDefined();
          const ids = new Set(calc!.manifest.inputs.map((i) => i.id));
          for (const p of link.params) expect(ids.has(p), `${link.id} has no input ${p}`).toBe(true);
        }
      });
      it('has a valid quiz', () => {
        const quiz = (data.quiz ?? []) as { q: string; choices: string[]; answer: number; explain: string }[];
        expect(quiz.length).toBeGreaterThanOrEqual(3);
        for (const q of quiz) {
          expect(q.choices.length).toBeGreaterThanOrEqual(2);
          expect(q.answer).toBeGreaterThanOrEqual(0);
          expect(q.answer).toBeLessThan(q.choices.length);
          expect(q.explain?.length).toBeGreaterThan(5);
        }
      });
      it('references glossary terms that exist', () => {
        for (const g of (data.glossary ?? []) as string[]) expect(glossaryIds.has(g), `missing glossary id ${g}`).toBe(true);
      });
      it('cites sources with full URLs', () => {
        for (const s of (data.sources ?? []) as { url: string }[]) expect(s.url).toMatch(/^https:\/\//);
      });
    });
  }
});

describe('token lint catches a planted figure', () => {
  it('flags a typed limit next to a rule term', () => {
    expect(untokenizedFigures('For 2027 the 401(k) contribution limit is $25,500.').length).toBeGreaterThan(0);
  });
  it('accepts the same sentence with a token', () => {
    expect(untokenizedFigures('For {{tax_year}} the contribution limit is {{retirement.401k.elective_deferral_limit}}.')).toEqual([]);
  });
});

describe('glossary', () => {
  it('has unique ids and resolvable related terms', () => {
    expect(glossaryIds.size).toBe(glossary.length);
    for (const g of glossary) for (const r of g.related) expect(glossaryIds.has(r), `${g.id} -> ${r}`).toBe(true);
  });
});

describe('calculators link back to real lessons', () => {
  const ids = new Set(lessons.map((l) => l.id));
  for (const c of calculatorMap.values()) {
    it(c.manifest.id, () => {
      for (const id of c.manifest.lesson_ids) expect(ids.has(id), `${c.manifest.id} -> ${id}`).toBe(true);
    });
  }
});
