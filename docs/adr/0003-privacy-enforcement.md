# ADR 0003: Privacy enforcement

- Status: Accepted
- Date: 2026-12-11

## Context

The core promise is that no user data leaves the device and the app makes no network requests. A promise in a policy is not enough: a dependency update, a careless import or a well-meant feature could add a request. The guarantee has to be enforced at build time, at run time, and in CI, and the CI check itself has to be proven to work.

## Decision

Three independent layers, each of which would catch a planted request on its own.

### 1. Content Security Policy in every build

The build injects a CSP `<meta http-equiv="Content-Security-Policy">` into `index.html`:

```
default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:;
font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self';
form-action 'none'; worker-src 'self'; manifest-src 'self'
```

A meta tag is used because GitHub Pages cannot set headers. The Docker image also sends the same policy as an HTTP header, adding `frame-ancestors 'none'` (which only works as a header), plus `Referrer-Policy: no-referrer`, `X-Content-Type-Options: nosniff`, a restrictive `Permissions-Policy` and `Cross-Origin-Opener-Policy: same-origin`. No `unsafe-eval` and no `unsafe-inline`; inline scripts and styles are not allowed.

`connect-src 'none'` blocks `fetch`, XHR, WebSocket, EventSource and beacons at the browser level, even from a compromised dependency. The service worker only serves files from its own origin and base path.

### 2. Lint rule

ESLint bans, outside the storage module:

- `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `navigator.sendBeacon`;
- `document.cookie`, `localStorage`, `sessionStorage`.

The storage module is the only code that persists data and it uses IndexedDB only. The service worker is the single allowed same-origin `fetch` user and is scoped by its own rule.

### 3. Network-silence end-to-end test

A Playwright test (`tests/e2e/network.spec.ts`) loads every route, runs every calculator with sample data, exports and imports, and records every request the page and service worker make. Any request that is not for the app's own static files fails the test.

### Proving the test works: the canary build

Setting `ARTHASHALA_CANARY=1` at build time produces a build that deliberately makes an outbound request. CI builds the canary and runs the network-silence test against it; that job passes **only if the test fails**. If someone weakens the test so it no longer notices requests, the canary job turns red. The canary flag is never set for release or Pages builds.

## Consequences

- Features that would need the network (live prices, sync, hosted AI) cannot live in the core app. Any future optional component, such as a local AI tutor bridge, must run on a separate origin and never weaken this CSP or test.
- Third-party fonts, images and scripts must be bundled.
- Contributors get a clear lint error before CI, and CI gives a clear browser-level failure.
