import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { type Plugin, defineConfig } from 'vite';
import { contentPlugin, themePlugin } from './plugins/content.ts';

const root = resolve(import.meta.dirname, '../..');

export const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "worker-src 'self'",
  "manifest-src 'self'",
].join('; ');

/** The CSP meta tag is added to production builds only, so the dev server's hot reload keeps working. */
function cspMeta(): Plugin {
  return {
    name: 'arthashala-csp',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`);
      },
    },
  };
}

/** Test-only build that plants a network beacon. The network-silence suite must fail against it. */
function canary(): Plugin {
  return {
    name: 'arthashala-canary',
    apply: 'build',
    transformIndexHtml(html) {
      if (process.env.ARTHASHALA_CANARY !== '1') return html;
      return html.replace('</body>', '<img src="https://canary.invalid/beacon.gif" alt="" width="1" height="1" />\n  </body>');
    },
  };
}

function gitInfo(): { commit: string; tag: string } {
  const run = (cmd: string): string => {
    try {
      return execSync(cmd, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    } catch {
      return '';
    }
  };
  return {
    commit: process.env.GIT_COMMIT || run('git rev-parse HEAD') || 'unknown',
    tag: process.env.GIT_TAG || run('git describe --tags --exact-match') || 'untagged',
  };
}

const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')) as { version: string };
const git = gitInfo();

export default defineConfig({
  base: process.env.APP_BASE_PATH || '/',
  plugins: [react(), tailwindcss(), contentPlugin(resolve(root, 'content')), themePlugin(resolve(root, 'themes/temple/tokens.json')), cspMeta(), canary()],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __GIT_COMMIT__: JSON.stringify(git.commit),
    __GIT_TAG__: JSON.stringify(git.tag),
    __BUILD_CHANNEL__: JSON.stringify(process.env.BUILD_CHANNEL || 'dev'),
  },
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
  build: {
    target: 'es2022',
    sourcemap: false,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 700,
    modulePreload: { polyfill: false },
  },
  worker: { format: 'es' },
});
