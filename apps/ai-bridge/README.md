# AI bridge (placeholder)

**Not built in 0.1.0.** This folder reserves the place for a possible future, optional local AI tutor bridge. There is no code here and nothing in this folder is included in any build.

In 0.1.0 the web app's AI mode has one setting: **off**. The core app makes no network requests and that does not change.

## Intended design, if it is ever built

- **Off by default.** The user must turn it on explicitly.
- **Separate origin.** It would run on its own origin and port, isolated from the core app. The core app's CSP (`connect-src 'none'`) and its network-silence test stay exactly as they are whether the bridge is on or off.
- **Local model only.** It would only ever talk to a model the user runs on their own machine at a `localhost` address. No hosted service, no keys, no telemetry.
- **Educational output only.** No product, security, fund, insurer or provider recommendations, and no buy or sell instructions.
- **Its own tests.** A separate CI test would assert the bridge contacts only the user's local model.

The `ai-preview` service in `docker-compose.yml` (profile `ai`) is a stub that prints a notice. Any real design will be proposed in an ADR first.
