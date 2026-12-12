import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import MarkdownIt from 'markdown-it';
import { parse as parseYaml } from 'yaml';

export interface QuizItem {
  q: string;
  choices: string[];
  answer: number;
  explain: string;
}

export interface LessonMeta {
  id: string;
  title: string;
  track: string;
  module: string;
  order: number;
  reading_time: number;
  level: 'basic' | 'intermediate';
  objectives: string[];
  calculators: string[];
  glossary: string[];
  last_reviewed: string;
  reviewer: string;
  quiz: QuizItem[];
  sources: { title: string; url: string }[];
}

export interface CompiledLesson extends LessonMeta {
  html: string;
  file: string;
  /** Rule keys used by tokens */
  tokens: string[];
  /** calc: links found, as id plus parameter names */
  calcLinks: { id: string; params: string[] }[];
}

const TOKEN = /\{\{\s*(table:)?([a-z0-9_.]+)(?:\|([a-z0-9_.]+))?\s*\}\}/g;

const md = new MarkdownIt({ html: false, linkify: false, typographer: true });

const defaultFence = md.renderer.rules.fence!;
md.renderer.rules.fence = (tokens, idx, options, env, self) => {
  const t = tokens[idx]!;
  if (t.info.trim() === 'formula') {
    return `<div class="formula" role="math" aria-label="Formula">${md.utils.escapeHtml(t.content.trim())}</div>\n`;
  }
  return defaultFence(tokens, idx, options, env, self);
};

const defaultLinkOpen =
  md.renderer.rules.link_open ?? ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const t = tokens[idx]!;
  const href = String(t.attrGet('href') ?? '');
  if (href.startsWith('calc:')) {
    const rest = href.slice(5);
    const [id, query] = rest.split('?');
    t.attrSet('href', `#/calculators/${id}${query ? `?${query}` : ''}`);
    t.attrSet('data-calc', id ?? '');
    t.attrJoin('class', 'calc-link');
  } else if (href.startsWith('app:')) {
    t.attrSet('href', `#${href.slice(4)}`);
  } else if (/^https?:/.test(href)) {
    t.attrSet('rel', 'noreferrer noopener');
    t.attrSet('target', '_blank');
    t.attrJoin('class', 'external');
  }
  return defaultLinkOpen(tokens, idx, options, env, self);
};

/** Split front matter from body. */
export function splitFrontMatter(src: string): { data: Record<string, unknown>; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(src);
  if (!m) return { data: {}, body: src };
  return { data: (parseYaml(m[1]!) as Record<string, unknown>) ?? {}, body: m[2]! };
}

/** Replace rule tokens in rendered HTML with placeholders the app fills from the active rule pack. */
export function tokensToPlaceholders(html: string): string {
  return html
    .replace(/<p>\s*\{\{\s*table:([a-z0-9_.]+)(?:\|([a-z0-9_.]+))?\s*\}\}\s*<\/p>/g, (_m, key: string, q?: string) =>
      `<div class="rule-table" data-rule-table="${key}"${q ? ` data-q="${q}"` : ''}></div>`,
    )
    .replace(TOKEN, (_m, table: string | undefined, key: string, q?: string) =>
      table
        ? `<span class="rule-table-inline" data-rule-table="${key}"${q ? ` data-q="${q}"` : ''}></span>`
        : `<span class="rule-token" data-rule="${key}"${q ? ` data-q="${q}"` : ''}>${key === 'tax_year' ? '' : '…'}</span>`,
    );
}

export function extractTokens(body: string): { key: string; qualifier?: string; table: boolean }[] {
  const out: { key: string; qualifier?: string; table: boolean }[] = [];
  for (const m of body.matchAll(TOKEN)) out.push({ key: m[2]!, ...(m[3] ? { qualifier: m[3] } : {}), table: !!m[1] });
  return out;
}

export function extractCalcLinks(body: string): { id: string; params: string[] }[] {
  const out: { id: string; params: string[] }[] = [];
  for (const m of body.matchAll(/\]\(calc:([a-z0-9_.]+)(?:\?([^)\s]*))?\)/g)) {
    const params = (m[2] ?? '')
      .split('&')
      .filter(Boolean)
      .map((p) => decodeURIComponent(p.split('=')[0]!).replace(/\[\d+\].*$/, ''));
    out.push({ id: m[1]!, params: [...new Set(params)] });
  }
  return out;
}

export function compileLesson(file: string, root: string): CompiledLesson {
  const { data, body } = splitFrontMatter(readFileSync(file, 'utf8'));
  const meta = data as unknown as LessonMeta;
  const html = tokensToPlaceholders(md.render(body));
  return {
    ...meta,
    last_reviewed: String(meta.last_reviewed ?? ''),
    objectives: meta.objectives ?? [],
    calculators: meta.calculators ?? [],
    glossary: meta.glossary ?? [],
    quiz: meta.quiz ?? [],
    sources: meta.sources ?? [],
    html,
    file: relative(root, file).replaceAll('\\', '/'),
    tokens: [...new Set(extractTokens(body).map((t) => t.key))],
    calcLinks: extractCalcLinks(body),
  };
}

export function lessonFiles(dir: string): string[] {
  const out: string[] = [];
  const walk = (d: string) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) {
        if (!/^[a-z]{2}(-[A-Z]{2})?$/.test(name)) walk(p); // locale folders hold translations
      } else if (name.endsWith('.md') && name !== 'README.md') out.push(p);
    }
  };
  walk(dir);
  return out.sort();
}

export function compileAll(contentDir: string): CompiledLesson[] {
  return lessonFiles(join(contentDir, 'lessons'))
    .map((f) => compileLesson(f, contentDir))
    .sort((a, b) => a.track.localeCompare(b.track) || a.module.localeCompare(b.module) || a.order - b.order);
}

export const SECTION_ORDER = ['Why it matters', 'Core concepts', 'Key formulas', 'Worked example', 'Common mistakes', 'Try it'];

export function sectionHeadings(body: string): string[] {
  return [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1]!.trim());
}
