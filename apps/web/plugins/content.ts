import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { compileAll } from './lessons.ts';

const IDS = {
  index: 'virtual:arthashala/lessons',
  lesson: 'virtual:arthashala/lesson/',
  glossary: 'virtual:arthashala/glossary',
  cases: 'virtual:arthashala/cases',
} as const;

/**
 * Serves lessons, glossary and teaching cases as virtual modules.
 * The lesson index carries metadata only; each lesson body is its own lazy chunk.
 */
export function contentPlugin(contentDir: string): Plugin {
  const dir = resolve(contentDir);
  const load = () => compileAll(dir);
  return {
    name: 'arthashala-content',
    resolveId(id) {
      if (id === IDS.index || id === IDS.glossary || id === IDS.cases || id.startsWith(IDS.lesson)) return `\0${id}`;
      return null;
    },
    load(id) {
      if (!id.startsWith('\0virtual:arthashala/')) return null;
      const real = id.slice(1);
      if (real === IDS.index) {
        const lessons = load();
        for (const l of lessons) this.addWatchFile(join(dir, l.file));
        const meta = lessons.map(({ html: _html, file: _file, ...rest }) => rest);
        const loaders = lessons
          .map((l) => `${JSON.stringify(l.id)}: () => import(${JSON.stringify(IDS.lesson + l.id)})`)
          .join(',\n');
        return `export const lessons = ${JSON.stringify(meta)};\nexport const loaders = {\n${loaders}\n};\n`;
      }
      if (real.startsWith(IDS.lesson)) {
        const lid = real.slice(IDS.lesson.length);
        const lesson = load().find((l) => l.id === lid);
        if (!lesson) throw new Error(`Unknown lesson ${lid}`);
        this.addWatchFile(join(dir, lesson.file));
        return `export default ${JSON.stringify({ id: lesson.id, html: lesson.html })};`;
      }
      if (real === IDS.glossary) {
        const file = join(dir, 'glossary', 'glossary.json');
        this.addWatchFile(file);
        const g = JSON.parse(readFileSync(file, 'utf8')) as { terms: unknown[] };
        return `export default ${JSON.stringify(g.terms)};`;
      }
      if (real === IDS.cases) {
        const cdir = join(dir, 'cases');
        const cases = readdirSync(cdir)
          .filter((f) => f.endsWith('.json'))
          .sort()
          .map((f) => {
            this.addWatchFile(join(cdir, f));
            return JSON.parse(readFileSync(join(cdir, f), 'utf8')) as unknown;
          });
        return `export default ${JSON.stringify(cases)};`;
      }
      return null;
    },
  };
}

interface Tokens {
  font: Record<string, string>;
  radius: Record<string, string>;
  motion: Record<string, string>;
  modes: Record<'light' | 'dark', Record<string, string | string[]>>;
}

const kebab = (k: string): string => k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

/** Turns theme tokens into CSS custom properties for light, dark and system modes. */
export function themeCss(tokens: Tokens): string {
  const vars = (mode: Record<string, string | string[]>): string =>
    Object.entries(mode)
      .flatMap(([k, v]) => (Array.isArray(v) ? v.map((c, i) => `--c-chart-${i + 1}: ${c};`) : [`--c-${kebab(k)}: ${v};`]))
      .join(' ');
  const shared = [
    ...Object.entries(tokens.font).map(([k, v]) => `--font-${k}: ${v};`),
    ...Object.entries(tokens.radius).map(([k, v]) => `--r-${k}: ${v};`),
    ...Object.entries(tokens.motion).map(([k, v]) => `--m-${k}: ${v};`),
  ].join(' ');
  return [
    `:root { ${shared} ${vars(tokens.modes.light)} color-scheme: light; }`,
    `@media (prefers-color-scheme: dark) { :root:not([data-theme='light']) { ${vars(tokens.modes.dark)} color-scheme: dark; } }`,
    `:root[data-theme='dark'] { ${vars(tokens.modes.dark)} color-scheme: dark; }`,
  ].join('\n');
}

export function themePlugin(tokensFile: string): Plugin {
  const id = 'virtual:arthashala/theme.css';
  return {
    name: 'arthashala-theme',
    resolveId(x) {
      return x === id ? `\0${id}` : null;
    },
    load(x) {
      if (x !== `\0${id}`) return null;
      this.addWatchFile(tokensFile);
      return themeCss(JSON.parse(readFileSync(tokensFile, 'utf8')) as Tokens);
    },
  };
}
