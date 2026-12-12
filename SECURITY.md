# Security policy

## Reporting a vulnerability

Please report security issues **privately** through GitHub's private vulnerability reporting: open the repository's **Security** tab and choose **Report a vulnerability**. Do not open a public issue for anything that could put users' data at risk.

Include what you found, how to reproduce it, the affected version or commit, and the impact you expect. We aim to acknowledge reports within 5 working days and to agree on a disclosure date with you. Credit is given in the release notes unless you prefer otherwise.

Especially in scope:

- Any way the app can make a network request (CSP bypass, service worker fetching outside its origin, a dependency that phones home).
- Any way data is persisted outside the storage module or leaks across origins.
- Weaknesses in the app lock or export encryption.
- A build that is not reproducible or a release whose hash does not match its source.
- Cross-site scripting through lesson content, imported files or bank CSV import.

## Supported versions

Only the latest release receives fixes.

## Threat model summary

Arthashala has no server and no accounts. All data stays in the browser.

| Threat | Mitigation |
|---|---|
| Server breach | Nothing to steal: no user data exists on any server. |
| Malicious or compromised dependency trying to send data out | CSP with `connect-src 'none'` (meta tag in every build, HTTP header in the Docker image); CI network-silence test that loads every route and fails on any request outside the app's static files; a canary build that plants a request must make that test fail. Dependencies are pinned, license-checked and listed in a published SBOM. |
| Tampered deployment | Reproducible builds; each release publishes the SHA-256 of its build; the "Verify this build" page shows the running build's hash. |
| Lost or shared device | Optional app lock: data at rest is encrypted with AES-256-GCM under a key derived from the passphrase with scrypt (N = 2^16, r = 8, p = 1) and a random salt. The passphrase is never stored; a forgotten passphrase means the data cannot be recovered. |
| Export file found in Downloads or a cloud drive | Exports are encrypted by default with the same construction (scrypt N = 2^16, r = 8, p = 1, AES-256-GCM, random salt and nonce per file). Plain export requires an explicit acknowledgement. |
| Browser clears storage | Persistent-storage request, install prompt, Safari eviction warning, backup reminders. |

## Known limits

- A fork can remove all of these protections. Only builds whose hash matches an official release carry the guarantee (see [TRADEMARKS.md](TRADEMARKS.md)).
- Browser extensions the user installs can read page content. The app cannot prevent this.
- The app lock protects data at rest. While the app is unlocked, data is in memory and readable by anything that can read the page.
- Passphrase strength is the user's choice; a weak passphrase can be brute-forced from a stolen export file despite the key derivation cost.
