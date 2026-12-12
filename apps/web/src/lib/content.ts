import rawCases from 'virtual:arthashala/cases';
import rawGlossary from 'virtual:arthashala/glossary';
import { lessons as rawLessons, loaders } from 'virtual:arthashala/lessons';
import type { Profile } from './model.ts';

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
  tokens: string[];
  calcLinks: { id: string; params: string[] }[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  aliases?: string[];
  definition: string;
  related?: string[];
}

export interface TeachingCase extends Profile {
  meta: { title: string; summary: string; lifeStage: string };
}

export interface ModuleInfo {
  code: string;
  track: string;
  title: string;
  blurb: string;
  motif: 'circle' | 'spiral' | 'square' | 'triangle' | 'petal';
}

export const MODULES: ModuleInfo[] = [
  { code: 'A1', track: 'A', title: 'The planning process and goals', blurb: 'How a plan is built, and how to turn wishes into goals you can fund.', motif: 'circle' },
  { code: 'A3', track: 'A', title: 'Time value of money', blurb: 'Why a dollar today and a dollar later are different, and how to compare them.', motif: 'spiral' },
  { code: 'B1', track: 'B', title: 'Financial statements and ratios', blurb: 'Your balance sheet, your cash flow, and the ratios that read them.', motif: 'square' },
  { code: 'B2', track: 'B', title: 'Budgeting and reserves', blurb: 'Budget methods, irregular income, sinking funds and the emergency fund.', motif: 'petal' },
  { code: 'C2', track: 'C', title: 'Managing debt', blurb: 'Amortization, payoff order, refinancing, consolidation and your rights.', motif: 'triangle' },
  { code: 'H1', track: 'H', title: 'Federal income tax', blurb: 'Filing status, brackets, deductions, credits, capital gains and withholding.', motif: 'square' },
  { code: 'J1', track: 'J', title: 'Retirement needs', blurb: 'How much retirement costs and how far your savings stretch.', motif: 'circle' },
  { code: 'J2', track: 'J', title: 'Retirement accounts', blurb: 'Workplace plans, IRAs, Roth versus traditional, and required distributions.', motif: 'spiral' },
  { code: 'M1', track: 'M', title: 'Putting it together', blurb: 'One integrated plan, reviewed on a schedule.', motif: 'petal' },
];

export const TRACKS: Record<string, string> = {
  A: 'Foundations',
  B: 'Your financial picture',
  C: 'Debt',
  H: 'Taxes',
  J: 'Retirement',
  M: 'Integration',
};

const lessons = rawLessons as LessonMeta[];
const glossary = rawGlossary as GlossaryTerm[];
const cases = rawCases as TeachingCase[];

export const allLessons: LessonMeta[] = lessons;
export const lessonById = new Map(lessons.map((l) => [l.id, l]));
export const lessonsByModule = (code: string): LessonMeta[] =>
  lessons.filter((l) => l.module === code).sort((a, b) => a.order - b.order);

export async function loadLessonHtml(id: string): Promise<string> {
  const load = loaders[id];
  if (!load) throw new Error(`Unknown lesson ${id}`);
  return (await load()).default.html;
}

export const glossaryTerms: GlossaryTerm[] = [...glossary].sort((a, b) => a.term.localeCompare(b.term));
export const glossaryById = new Map(glossary.map((g) => [g.id, g]));

export const teachingCases: TeachingCase[] = cases;
export const caseById = new Map(cases.map((c) => [c.id, c]));
