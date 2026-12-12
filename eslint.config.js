// @ts-check
import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const NETWORK = 'Arthashala makes no network requests. See docs/adr/0001-0003-privacy-enforcement.md.';
const STORAGE = 'Only apps/web/src/lib/storage.ts may touch browser storage.';

export default tseslint.config(
  { ignores: ['**/dist/**', '**/node_modules/**', 'release/**', 'playwright-report/**', 'test-results/**', 'apps/web/public/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
  {
    files: ['apps/web/src/**/*.{ts,tsx}', 'packages/**/*.ts', 'calculators/**/*.ts'],
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'no-restricted-globals': [
        'error',
        { name: 'fetch', message: NETWORK },
        { name: 'XMLHttpRequest', message: NETWORK },
        { name: 'WebSocket', message: NETWORK },
        { name: 'EventSource', message: NETWORK },
        { name: 'localStorage', message: STORAGE },
        { name: 'sessionStorage', message: STORAGE },
        { name: 'indexedDB', message: STORAGE },
      ],
      'no-restricted-properties': [
        'error',
        { object: 'navigator', property: 'sendBeacon', message: NETWORK },
        { object: 'document', property: 'cookie', message: 'Arthashala never sets cookies.' },
        { object: 'window', property: 'fetch', message: NETWORK },
        { object: 'globalThis', property: 'fetch', message: NETWORK },
        { object: 'window', property: 'localStorage', message: STORAGE },
        { object: 'window', property: 'indexedDB', message: STORAGE },
      ],
    },
  },
  {
    files: ['apps/web/src/lib/storage.ts'],
    rules: { 'no-restricted-globals': 'off', 'no-restricted-properties': 'off' },
  },
  {
    files: ['**/*.test.ts', 'tests/**/*.ts', 'scripts/**/*.mjs', 'apps/web/plugins/**/*.ts', 'apps/web/vite.config.ts'],
    rules: { 'no-restricted-globals': 'off', 'no-restricted-properties': 'off' },
  },
);
