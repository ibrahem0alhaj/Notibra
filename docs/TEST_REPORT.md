# M01 verification · 2026-12-12

Ran in the managed Cloud VM with fictional data only. Tool versions and startup in [CLOUD.md](CLOUD.md).

| Check | Observed |
|---|---|
| Git preflight | Private ibrahem0alhaj/Notibra, main and clean work HEAD matched 11feca3ca7102762b2417e766b70d0f1cc2875d6 |
| npm ci --prefer-offline | Clean install succeeded, 168 packages added |
| npm run check | TypeScript and ESLint passed, content validated, 9/9 Vitest tests passed, production Vite build succeeded |
| npm run validate:content | 69 bilingual IDs, 15 gates and 8 warnings. Typed fields, translations, slots, citations, ordering, bounded predicates and links checked |
| npm run test:e2e | 6/6 passed against the build on port 4173, one worker, zero retries. Desktop Chromium and Pixel 7 emulation resized to 360 × 800. Additional 768 × 1024 check at 125% root size |
| npm audit --audit-level=high | Registry audit returned zero known vulnerabilities at check time. No security assurance |
| Browser inspection | Reviewed development screenshots in Cloud at 1440 × 960 and 360 × 800. Production smoke run measured one desktop navigation duration of 88 ms via PerformanceNavigationTiming on loopback. No general performance claim |

## Evidence

Vitest covers unknown negation, state comparisons, zero, denial vs unanswered, validation rejection, scope across two complaint instances, common smoking data and separate encounters, conflicts, stale descendants and reconfirmation. Exercises every authored branch and each warning with reversals. Checks EN/AR source IDs, missing findings, false assertions and unclassified complaints. These are engineering properties only.

Playwright starts a blank encounter, enters 56 and CP, confirms chest pain, explicitly denies current pain, marks breathlessness unknown, records exertion, threshold change, relief, time and distance. It checks the persistent warning, missing safety information, narrative exclusions, sentence drill-down, changed parent, stale preservation and individual confirmation. From the initial screen this route to the first report uses eight button activations and four field entries. An additional section transition is needed to reach exertional details. Other checks include keyboard answering, decline state, jump from a gap, RTL, independent languages, dark theme and horizontal page overflow.

Production privacy checks observe initial same-origin requests, then no network requests or console messages during the marker entry/report path. Local storage, session storage, IndexedDB databases, Cache Storage and cookies were empty. No marker appeared in URL or title. With the network disabled the loaded UI cleared and restarted the case. Reload after reconnect returned an empty encounter. No service worker or installed offline reload tested. No real device, assistive technology, Safari, Firefox, full accessibility or penetration audit.

## Issues and pending gates

An initial unavailable @types/react-dom patch returned ETARGET. Used compatible 19.3.0 and locked it. ESLint initially had no tests path to scan before test authoring. A warning evidence refactor briefly failed typecheck and four tests due to a missing import. Fixed and repeated the full clean run. GitHub Actions permissions lookup returned 403 for the integration. Remote workflow results must be observed separately from this report.

Only §23 scenario 1 has a dedicated workflow. The other nine scenarios, all output formats and exports, timeline, multiple-complaint UI, calculations, protected persistence, import, OSCE and PWA install/update checks are future work. No qualified review, local clinical validation, clinical approval or compliance certification.

## Repeat startup and GitHub

[GitHub Actions run 48979361225](https://github.com/ibrahem0alhaj/Notibra/actions/runs/48979361225) passed on the initial PR head a3271f3. This is separate from results for later revisions. Reopening Vite preview in Cloud after the browser suite revealed a stale process lock from the terminated server. Confirmed that the process was defunct and the port unused, moved the stale lock outside the checkout, and changed Playwright to allow graceful SIGTERM shutdown. Typecheck, lint and all six browser tests passed again. Verified the lock directory was empty and started the production preview again on 4173 for a bilingual walkthrough. Tightened the persistent warning to show both parts of the changing exertion trigger and added an assertion for that text.
