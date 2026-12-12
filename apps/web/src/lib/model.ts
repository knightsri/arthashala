import type { FilingStatus } from '@arthashala/engine';
import type { RuleOverride, RulePack } from '@arthashala/rules';

/** Labels only, never legal names, SSNs, account numbers or addresses. */
export interface Person {
  id: string;
  label: string;
  birthYear: number;
  birthMonth?: number;
  employment: 'employee' | 'self_employed' | 'gig' | 'retired' | 'not_working' | 'student';
  earnedIncome: number;
  coveredByPlan: boolean;
}

export interface Dependent {
  id: string;
  label: string;
  birthYear: number;
  student: boolean;
  disability: boolean;
}

export type AccountType =
  | 'checking' | 'savings' | 'cd' | 'brokerage' | '401k' | '403b' | '457' | 'ira' | 'roth_ira' | 'hsa' | '529' | 'able' | 'trump_account' | 'crypto' | 'other';

export interface Account {
  id: string;
  type: AccountType;
  label: string;
  owner: string;
  balance: number;
  costBasis?: number;
  contributionRate?: number;
}

export interface Asset {
  id: string;
  type: 'home' | 'vehicle' | 'rental' | 'business' | 'collectible' | 'other';
  label: string;
  value: number;
  basis?: number;
}

export type DebtType = 'mortgage' | 'heloc' | 'auto' | 'student_federal' | 'student_private' | 'credit_card' | 'bnpl' | 'personal' | 'other';

export interface Debt {
  id: string;
  type: DebtType;
  label: string;
  balance: number;
  rate: number;
  payment: number;
  termMonths?: number;
  promoRate?: number;
  promoMonths?: number;
}

export type Frequency = 'weekly' | 'biweekly' | 'semimonthly' | 'monthly' | 'quarterly' | 'yearly';

export interface IncomeStream {
  id: string;
  source: string;
  amount: number;
  frequency: Frequency;
  /** gross or take-home */
  basis: 'gross' | 'net';
  growth?: number;
}

export interface Expense {
  id: string;
  category: string;
  amount: number;
  frequency: Frequency;
  kind: 'fixed' | 'variable';
  essential: boolean;
}

export interface InsurancePolicy {
  id: string;
  type: string;
  coverage: number;
  premium: number;
  deductible?: number;
  term?: number;
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  date: string;
  priority: number;
  importance?: number;
  urgency?: number;
}

export interface Assumptions {
  inflation: number;
  returnPre: number;
  returnPost: number;
  lifeExpectancy: number;
  wageGrowth: number;
}

export interface Snapshot {
  id: string;
  date: string;
  netWorth: number;
  totalAssets: number;
  totalLiabilities: number;
  ratios: Record<string, number | null>;
  notes?: string;
}

export interface Profile {
  id: string;
  name: string;
  kind: 'household' | 'scenario' | 'case';
  baseId?: string;
  filingStatus: FilingStatus;
  stateCode: string;
  /** Generic state effective rate, percent */
  stateRate: number;
  stateTaxesSocialSecurity: boolean;
  stateTaxesRetirement: boolean;
  persons: Person[];
  dependents: Dependent[];
  accounts: Account[];
  assets: Asset[];
  debts: Debt[];
  income: IncomeStream[];
  expenses: Expense[];
  insurance: InsurancePolicy[];
  goals: Goal[];
  assumptions: Assumptions;
  snapshots: Snapshot[];
  notes?: string;
  updatedAt: string;
}

export interface ReportItem {
  id: string;
  calculatorId: string;
  title: string;
  addedAt: string;
  year: number;
  inputs: Record<string, unknown>;
  headline: { label: string; value: string; unit: string };
  meaning: string;
  outputs: { label: string; value: string; unit: string }[];
  assumptions: string[];
  rules: { key: string; label: string; value: string; status: string; source: string; overridden: boolean }[];
  note?: string;
}

export interface SavedScenario {
  id: string;
  calculatorId: string;
  name: string;
  values: Record<string, unknown>;
  savedAt: string;
}

export interface BankTemplate {
  id: string;
  name: string;
  headerSignature: string;
  map: { date: number; description: number; amount: number; debit: number; credit: number; invert: boolean; hasHeader: boolean };
}

export interface Settings {
  theme: 'system' | 'light' | 'dark';
  language: 'en';
  taxYear: number | null;
  aiMode: 'off';
  backupReminderDays: number;
  lastBackupAt: string | null;
  changesSinceBackup: number;
  persistentStorage: 'unknown' | 'granted' | 'denied' | 'unsupported';
  dismissedSafariNotice: boolean;
  statePackId: string | null;
  reducedMotion: 'system' | 'reduce';
}

export interface Progress {
  completedLessons: Record<string, string>;
  quizResults: Record<string, { correct: number; total: number; at: string }>;
}

export interface AppData {
  schemaVersion: number;
  activeProfileId: string | null;
  profiles: Profile[];
  settings: Settings;
  progress: Progress;
  overrides: RuleOverride[];
  customPacks: RulePack[];
  report: { items: ReportItem[]; title: string; notes: string; lastExportedAt: string | null; lastSnapshotId: string | null };
  scenarios: SavedScenario[];
  bankTemplates: BankTemplate[];
}

export const SCHEMA_VERSION = 1;

export function emptyData(): AppData {
  return {
    schemaVersion: SCHEMA_VERSION,
    activeProfileId: null,
    profiles: [],
    settings: {
      theme: 'system',
      language: 'en',
      taxYear: null,
      aiMode: 'off',
      backupReminderDays: 30,
      lastBackupAt: null,
      changesSinceBackup: 0,
      persistentStorage: 'unknown',
      dismissedSafariNotice: false,
      statePackId: null,
      reducedMotion: 'system',
    },
    progress: { completedLessons: {}, quizResults: {} },
    overrides: [],
    customPacks: [],
    report: { items: [], title: 'My financial plan', notes: '', lastExportedAt: null, lastSnapshotId: null },
    scenarios: [],
    bankTemplates: [],
  };
}

export const uid = (): string => {
  const b = new Uint8Array(9);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => x.toString(36).padStart(2, '0')).join('').slice(0, 12);
};

export function blankProfile(name = 'My household'): Profile {
  return {
    id: uid(),
    name,
    kind: 'household',
    filingStatus: 'single',
    stateCode: '',
    stateRate: 0,
    stateTaxesSocialSecurity: false,
    stateTaxesRetirement: true,
    persons: [{ id: uid(), label: 'Me', birthYear: 1990, employment: 'employee', earnedIncome: 0, coveredByPlan: true }],
    dependents: [],
    accounts: [],
    assets: [],
    debts: [],
    income: [],
    expenses: [],
    insurance: [],
    goals: [],
    assumptions: { inflation: 3, returnPre: 6, returnPost: 4.5, lifeExpectancy: 95, wageGrowth: 3 },
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}
