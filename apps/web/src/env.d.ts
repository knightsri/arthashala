/// <reference types="vite/client" />

declare const __APP_VERSION__: string;
declare const __GIT_COMMIT__: string;
declare const __GIT_TAG__: string;
declare const __BUILD_CHANNEL__: string;

interface BuildInfo {
  hash: string;
  algorithm: string;
  files: number;
  version: string;
  commit: string;
  tag: string;
  built: string;
}

interface Window {
  __ARTHASHALA_BUILD__?: BuildInfo;
}

declare module 'virtual:arthashala/lessons' {
  export const lessons: unknown[];
  export const loaders: Record<string, () => Promise<{ default: { id: string; html: string } }>>;
}

declare module 'virtual:arthashala/glossary' {
  const terms: unknown[];
  export default terms;
}

declare module 'virtual:arthashala/cases' {
  const cases: unknown[];
  export default cases;
}

declare module 'virtual:arthashala/theme.css';
