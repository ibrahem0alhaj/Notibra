# Quality 1 Related complaints

2026-12-31 · `codex/quality-01-one-episode` from `ed23cf8` after [#52](https://github.com/ibrahem0alhaj/Notibra/pull/52) merged. Verified remote HEAD, final [PR CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50728957897) and [main CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/52893525985) separately. Version 0.28.0 and template v41.

[Engine checks](../tests/combined.test.ts) compare both orders of all 20 families. Initial episode-specific question counts exclude shared history and later branches. For one explicitly confirmed episode versus separate entries, joint pain, swelling and morning stiffness went from 73 to 25, nausea and vomiting from 80 to 40, dysuria, frequency and urgency from 112 to 46, and fever, cough and breathlessness from 50 to 38. The counts describe available prompts, not time saved. A temporary comparison of each pre-existing path and fallback against the base matched 595 of 595 sampled scenarios. Compared blank, positive, negative, unknown, declined, unsure and inapplicable responses to initially eligible questions. Compared ranks, gaps, conflicts, queue, warnings, coverage, evidence and bilingual output including teaching, ignoring version numbers. This does not enumerate all clinical combinations.

- Corrected an assertion to use the authored joint pain phrase. `npm run check` passed with 641 tests before adding the last two regression cases. Type checking, lint and 26 focused tests including all 11 grouping cases then passed.
- [Six production browser cases](../tests/combined.spec.ts) passed on desktop and 360 px, with English and Arabic grouped episodes offline. Checked undo, keyboard focus, positive and negative corrections, warning reversal, source navigation, separate histories, unknown responses, storage and clearing. Eighteen targeted browser regressions also passed in the isolated first increment.
- `npm audit --audit-level=high` passed with two moderate development dependency findings. No dependencies added. GitHub Actions runs two isolated browser workers to leave room within the existing eight-minute job. Same cases and assertions, no retries. Use final PR CI for full results.
- The first broad run exposed a focus regression when returning to the first question of an episode. Four bilingual desktop and mobile cases expected the previously viewed answer. Saving the current card on departure restored it. All 14 relevant production browser cases passed on the corrected build, including those four. The earlier CI run is superseded by the corrected head.
- [Clinical limits and review needs](CLINICAL_CONTENT.md#quality-1-related-complaints) remain open.

# M03-04 Tremor and gait disturbance

2026-12-21 · M03-04g/h. Verified clean Cloud checkout on `codex/m03-09-vaccination-animal-food-water` at `5ddee56`, HTTPS origin, public `ibrahem0alhaj/Notibra`, default branch and remote HEAD. Fetched current main. [M03-04e/f #51](https://github.com/ibrahem0alhaj/Notibra/pull/51) merged at `52181481cd6a6fcf391738dd2ed43a7233a5644a`. Verified ancestry and separately confirmed success of [final PR CI on 7d02ee6](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50723633764) and [latest main CI on 5218148](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50724695962). Created `codex/m03-04-tremor-gait` at that main commit.

## Focused movement checks

- M03-04g · Resolved a duplicate `movementHistory` name. `node_modules/.bin/vitest run tests/{tremor,neurologicalWeakness,numbness,deficitPresentation,muscle,dizziness,swallowing,seizure,lossOfConsciousness,presentations,timeline,engine,expectoration,rigors,chills,encounter}.test.ts --maxWorkers=2` passed 193 tests in 16 files. [Tremor cases](../tests/tremor.test.ts) cover distinct search results, rest, posture, action, associations, direct warnings, conflicting accounts and corrections.
- M03-04h · Removed an unused import. `node_modules/.bin/vitest run tests/{gait,tremor,engine,presentations}.test.ts --maxWorkers=2` passed 113 tests. [Gait cases](../tests/gait.test.ts) cover baseline, help, steps, balance, falls, recall, injury, acute changes and reversal. The [branch fixture](../tests/engine.test.ts) now exercises the explicit unknown or unsure status required for recall.
- `node_modules/.bin/vitest run tests/{tremor,gait,movementPresentation,neurologicalWeakness,numbness,deficitPresentation,muscle,dizziness,swallowing,seizure,lossOfConsciousness,presentations,timeline,engine,expectoration,rigors,chills,encounter,back,anatomy,arabic,bowelHabit,heartburn,haematemesis,sleepHistory,editing,neuroEventPresentation}.test.ts --maxWorkers=2` passed 246 tests in 27 files. Reviewed [eight bilingual snapshots](../tests/__snapshots__/movementPresentation.test.ts.snap), clarified Arabic step wording and the near-fall phrasing, then ran `node_modules/.bin/vitest run tests/movementPresentation.test.ts -u` (five updates). All 246 passed again. [Format assertions](../tests/movementPresentation.test.ts) check shared and episode sources, uncertain timing, exclusions, gaps, edits and removal of dependent evidence.

Supplemental Node checks used a temporary archive of `5218148` (`git archive HEAD src package.json` before commit). Across 82 existing histories and the fallback, all 581 comparisons matched for blank, positive, negative, unknown, unsure, declined and not applicable scenarios. Compared applicable definitions and references, counts, ranks, queue, gaps, conflicts, warnings with trigger IDs and all four outputs in both languages. Ignored version fields and applicability lists after filtering each history. The input sweep skipped body maps and observer-only questions. This sample cannot cover every combination.

A second sweep opened branches and checked 393 tremor and 479 gait answer states, including three relevant shared questions. Checked gaps and long report IDs for answered, unasked and unavailable values in both languages. Changing activating answers in 150 tremor and 133 gait cases removed dependent answer IDs from active evidence, warnings, teaching and all three factual outputs in both languages. Restoring the parent left the old child inactive.

## Offline production checks

`npm run test:e2e -- --workers=2 -g 'offline tremor' --max-failures=1` passed 4 cases. `npm run test:e2e -- --workers=2 -g 'offline tremor|offline neurological weakness|offline seizure|offline dizziness and vertigo|offline back and muscle'` passed 20 cases including regressions for weakness, numbness, seizure, loss of consciousness, dizziness, vertigo, back and muscle histories.

[Chromium cases](../tests/workspace.spec.ts) ran in English and Arabic at 1280 × 720 and emulated 360 × 800. Used keyboard search, answer controls and evidence links. Checked RTL, approximate last usual function, first observation, unknown onset in safety review, movement contexts, walking baseline and change, two falls and head impact. The second episode retained the shared history and its own onset. Acknowledgement left three warnings visible. Correcting sudden shaking, head impact and fall count removed them in order. The acknowledgement log remained until clearing. The four formats kept appropriate evidence and excluded stale activity and fall details.

Four supplemental Playwright runs paired English controls with Arabic questions and reports and vice versa at 1280 × 800 and 360 × 800. Checked withdrawal of a glucose reading after refusal, zero falls conflicting with head impact, separate recall after changing the count to unsure, and evidence links across a tremor and two gait episodes. Inspected desktop and mobile captures. No horizontal overflow observed. Long cards scroll vertically and the compact picker can shorten labels. The focused card shows the full question.

Only local GET requests without bodies on load. No interaction requests, console or page errors offline. URL unchanged. Cookies, local and session storage, IndexedDB, Cache Storage and worker registrations were empty. Clearing removed the fictional markers and history. A fresh reload offline with a new fictional entry failed with `ERR_INTERNET_DISCONNECTED` after only a local GET without a body. Reconnecting opened an empty encounter. Offline use requires an already loaded workspace. No installed restart, physical device or native screen reader verification.

## Local gates and limits

Node 24.22.3, npm 11.19.1, Chromium 156.0.8078.79. `npm ls --depth=0` passed. Reused installed dependencies. Only version metadata changed in the lockfile. `npm run typecheck`, `npm run lint`, `npm run validate:content` and `npm run build` passed. A 508.39 kB reference chunk initially triggered a Vite warning. Preloading teaching separately reduced it to 442.13 kB with 66.38 kB of teaching. Rebuild passed without that warning. `npm audit --audit-level=high` reported zero vulnerabilities.

Under master §0A, full `npm run check` and `npm run test:e2e` remain for [PR CI](../.github/workflows/check.yml) on the final head. Verify main CI separately after owner merge. [Source access limits and clinical review](CLINICAL_CONTENT.md#m03-04-tremor-and-gait-disturbance) remain open.

# M03-04 Neurological weakness and numbness

2026-12-21 · M03-04e/f. Clean Cloud checkout on `work` at `c6887d9`. Verified public `ibrahem0alhaj/Notibra`, HTTPS origin, default branch and matching remote HEAD and main. Created `codex/m03-04-neurological-weakness-numbness` from `dc6b1b8` after these checks.

- [#49](https://github.com/ibrahem0alhaj/Notibra/pull/49) merged at `ed96fed`. [Main passed](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50718601904) on the same tree as `c7fd7ba`. The [original PR job](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50718244862/job/156504258479) was cancelled. Retried that job and stopped while queued. On resumption verified [the successful PR retry on c7fd7ba](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50718244862/job/156512761086), satisfying the separate prerequisite.
- [§0A update #50](https://github.com/ibrahem0alhaj/Notibra/pull/50) merged at `dc6b1b8`. The verify job passed on [PR head 63d775d](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50719793749) and [main dc6b1b8](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50719928269).

## Local history checks

- M03-04e · 78 tests passed across ten files including [neurological weakness](../tests/neurologicalWeakness.test.ts), muscle, back, dizziness, swallowing, seizure, loss of consciousness, presentations, timeline and encounter. Corrected a readonly array type error in the reused facial and speech prompts.
- M03-04f · [Numbness](../tests/numbness.test.ts), expectoration and engine brought the focused run to 99 passing tests with one worker. The existing all-branches case exceeded five seconds under two workers and again on later single-worker and isolated runs. Split [the same assertions](../tests/engine.test.ts) into 83 cases grouped by history or shared scope. All 1,109 gated questions remain covered with the default timeout. The test count reflects this split.
- Final focused command `node_modules/.bin/vitest run tests/{neurologicalWeakness,numbness,deficitPresentation,muscle,back,dizziness,swallowing,seizure,lossOfConsciousness,presentations,timeline,encounter,expectoration,engine,anatomy,neuroEventPresentation,arabic,bowelHabit,heartburn,haematemesis,sleepHistory}.test.ts --maxWorkers=2` passed 218 tests. [Eight bilingual snapshots](../tests/__snapshots__/deficitPresentation.test.ts.snap) exercise the three factual formats and separate teaching. Reviewed uncertainty, source links, edits, warnings, Arabic side and course wording and the [exclusion of inactive details](../tests/deficitPresentation.test.ts). Initial unit and browser exclusions matched the word “stroke” in the documented shared prior-history question. The revised checks distinguish that history from unsupported episode claims.
- A supplemental Node exercise activated each question’s prerequisites and checked 405 weakness and 389 numbness answer states, including the three targeted shared questions. Verified status, gaps and inclusion or exclusion by answer ID in English and Arabic long reports.
- Compared the previous 80 histories and fallback with `git archive dc6b1b8 src package.json`. All 567 comparisons matched across blank, positive, negative, unknown, unsure, declined and not applicable scenarios. Checked visible prompts, priority, references, gaps, queue, conflicts, safety, warning evidence and all four outputs in both languages. These samples do not exhaust combinations.

## Desktop and 360 px

After `npm run build`, `npm run test:e2e -- --workers=2 -g 'offline neurological weakness|offline back and muscle|offline seizure'` passed 12 tests covering both new histories and the back, muscle, seizure and loss of consciousness regressions.

The [production Chromium cases](../tests/workspace.spec.ts) passed in English and Arabic at 1280 × 720 and 360 × 800. They exercise keyboard selection and focus, RTL, onset uncertainty, approximate last usual function, first observation, distribution, independent episodes, shared history, warning acknowledgement and reversal, safety gaps and all four formats. They also check navigation from warning, factual and teaching evidence. Checked horizontal fit and stale answer exclusion after corrections. The page loaded locally before going offline. There were no external requests, requests while offline, browser console events or page errors. Local and session storage, IndexedDB, Cache Storage, service workers and cookies were empty before and after clearing. The URL stayed unchanged.

Four supplemental offline Playwright runs at 1280 × 800 and 360 × 800 paired Arabic controls with English prompts and presentations and vice versa. Checked ambiguous weakness choices, presentation direction and width, and inspected desktop and mobile captures. Installed offline reload, physical devices, native screen reader output and a private owner preview were not verified.

## Verification boundary

Node 24.22.3 and npm 11.19.1. `npm ls --depth=0` passed. Reused installed dependencies, with only version metadata changed in the lockfile. Local type checking, lint, content validation and production build passed. `npm audit --audit-level=high` reported zero vulnerabilities. Per §0A the full `npm run check` and `npm run test:e2e` require passing PR CI on the final head. Verify main CI separately after owner merge. [Clinical and language review](CLINICAL_CONTENT.md#m03-04-neurological-weakness-and-numbness) remains open.

# M03-04 Seizure and loss of consciousness

2026-12-21 · M03-04c/d. Verified a clean Cloud checkout on `work` at `c6887d9`, public `ibrahem0alhaj/Notibra`, HTTPS origin and default branch. [M03-10l #48](https://github.com/ibrahem0alhaj/Notibra/pull/48) merged at `2263c59611caf0dca29984c2a58e63cdbdd6854f` with head `ea6e40224176280f3f5bcd34db169a5793331ea5` in the ancestry. [PR CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50714838554) and [main CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50715791613) passed. Remote HEAD and latest main matched that merge. Branched `codex/m03-04-seizure-loss-of-consciousness` there.

## Two adult event histories

- M03-04c · `node_modules/.bin/vitest run tests/{seizure,cardiac,sleepHistory,engine,presentations}.test.ts --maxWorkers=1` passed 42 tests. [Seizure cases](../tests/seizure.test.ts) check sensory changes, recall, medicines, seizure concern without loss, permission, observed movements, recovery discrepancies, direct warning evidence, acknowledgement and correction.
- M03-04d · `node_modules/.bin/vitest run tests/{lossOfConsciousness,seizure,cardiac,dizziness,sleepHistory,engine,encounter,presentations}.test.ts --maxWorkers=1` initially passed 65 of 66. An invalid shared history fixture now failed earlier in the new reasoning comparison. Removing only the palpitations route restored the intended validation check. All 66 passed on rerun. [Loss of consciousness cases](../tests/lossOfConsciousness.test.ts) cover overlapping search terms, distinct intervals, disputed falls, bleeding, recurrence, age boundary, shared risk, separate episodes, splitting and merging.
- Reviewed [eight snapshots](../tests/__snapshots__/neuroEventPresentation.test.ts.snap) and refined Arabic recovery wording. [Presentation cases](../tests/neuroEventPresentation.test.ts) check inclusion, exclusions and revisions with both new complaints and syncope. With shared neurological history and these examples, `node_modules/.bin/vitest run tests/{lossOfConsciousness,seizure,neuroEventPresentation,cardiac,dizziness,sleepHistory,engine,encounter,presentations}.test.ts --maxWorkers=1` passed 68 tests.
- Supplemental Node checks covered 501 and 505 answer states respectively, including ten targeted shared questions per history. Activated prerequisites and checked gaps and both languages’ long report evidence for typed values, unknown, unsure, declined, unasked and not applicable. Declining and restoring active direct parents gave 66 and 72 checks. Stale answers stayed out of warnings, the three factual reports and teaching evidence.
- Compared the previous 78 histories and fallback against `git archive 2263c59 src` in blank, positive, negative, unknown, unsure, declined and not applicable scenarios. A duplicate responsiveness definition failed validation. Reusing the original prompt and restoring its original position fixed a snoring order discrepancy. All 553 scenarios then matched, including syncope. Compared active questions, wording, types, report mappings, gates, priorities, references, answers, queue, gaps, safety, conflicts, warnings, timeline and all four formats in both languages. Excluded versions and pathway membership lists from equality checks.

## Event histories on desktop and at 360 px

`npm run test:e2e -- --workers=2 -g 'offline seizure'` passed all four new [Chromium cases](../tests/workspace.spec.ts) at 1280 × 720 and 360 × 800. Checked English, Arabic, RTL, keyboard focus, source help, separate accounts before, during and after each event, shared history, declined safety gaps and evidence links from the report, teaching and warnings. Acknowledgement preserved three warnings. Withdrawing and restoring permission, correcting ongoing convulsions and revising recovery removed each in turn. Corrected loss removed the unconscious interval while leaving the witness response interval intact.

Supplemental Playwright checks used the production preview at 1280 × 800 and 360 × 800 with English controls and Arabic prompts and reports, then the reverse. Inspected focus, direction, scrolling and the warning strip. Each fresh context made 13 same-origin GET requests with no bodies on load. After disconnecting, entered both histories, checked all four formats, cleared and started again with no old recall. No further requests, sockets, console messages, page errors or URL changes during the exercise. Cookies, local and session storage, IndexedDB, Cache Storage and service worker registrations were empty. A deliberate reload offline attempted only the root GET and failed with `ERR_INTERNET_DISCONNECTED`. Reconnecting and loading started empty.

## Event history checkpoint

Node 24.22.3 and npm 11.19.1. Reused valid dependencies after `npm ls --depth=0`. Only package version metadata changed in the lockfile. `npm run check` passed type checks, lint, validation (2,149 bilingual questions, 1,092 conditional, 316 warnings), 525 tests in 74 files and the production build. Splitting out the eagerly loaded neurology module addressed a build size warning. The full `npm run test:e2e -- --workers=2` run passed 176 of 176 tests against that production build in Chromium 156, including the final checks for ongoing convulsions across the factual formats. `sha256sum -c` confirmed unchanged build files. `npm audit --audit-level=high` found no vulnerabilities.

Verified the private preview server from the VM with the configured host and tested the built app locally. A proxied non-loopback request returned HTTP 403. Owner sign-in was not exercised. Chromium emulation leaves physical devices, other engines, assistive technology and human review open. See [original passages, blocked hosts and clinical limits](CLINICAL_CONTENT.md#m03-04-seizure-and-loss-of-consciousness). Fictional software checks only. Independent clinical, language, usability, security and privacy approval remains outstanding.

# M03-10 Functional impairment

2026-12-21 · M03-10l. Verified the clean Cloud checkout on `work` at `bbe1578`, the public repository, HTTPS origin and default branch. [M03-10j/k #47](https://github.com/ibrahem0alhaj/Notibra/pull/47) merged at `c6887d9a85288344d7d3c3757adde19b658de254` with head `5ae71f5f36f76990553c304caaad653c40949dda` in the ancestry. [PR CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50710469844) and [main CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50710556422) passed. Remote HEAD and latest main matched the merge. Branched `codex/m03-10-functional-impairment` there.

## Fictional adult functional history

- Ran `node_modules/.bin/vitest run tests/{functionalImpairment,anxiety,exertional,behaviourChange,presentations}.test.ts --maxWorkers=1` with 70 passing tests. The [history cases](../tests/functionalImpairment.test.ts) distinguish a lost task from greater difficulty, full attendance from easier work, support now from gaps during an episode and first-hand observations from the person’s own account. Checked disputed evidence, withholding dependent details and each new warning trigger and reversal.
- Reviewed [eight snapshots](../tests/__snapshots__/functionPresentation.test.ts.snap) with [evidence checks](../tests/functionPresentation.test.ts). Consolidated repeated timing words for grouped findings and reviewed the six revised snapshots. Ran `node_modules/.bin/vitest run tests/{functionalImpairment,functionPresentation,exertional,selfHarm,suicide,safetyPresentation,substanceUse,behaviourChange,mania,sleepDisturbance,anxiety,mood,perceptions,beliefs,panic,useBehaviourPresentation,experiencePresentation,moodSleepPresentation,mentalPresentation,presentations,engine,encounter,sleepHistory,bleeding}.test.ts --maxWorkers=1`. All 232 tests passed.
- Supplemental Node checks covered 494 answer states for 53 episode and 22 targeted shared questions. Set each prerequisite, checked visibility, gaps and long report evidence in English and Arabic for explicit values, unknown, unsure, declined, unasked and not applicable. Declining and then restoring each direct parent gave 66 checks. Stale evidence stayed out of warnings, teaching and the three factual reports.
- Compared the 77 existing histories and generic fallback against `git archive c6887d9 src` in blank, positive, negative, declined, unknown, unsure and not applicable scenarios. All 546 matched. Checked active questions, wording, report mappings, types, gates, priorities, references, answers, queue, gaps, conflicts, warnings, timing issues and four formats in both languages. Excluded release and template version labels.

## Desktop, 360 px and offline use

`npm run build` and `npm run test:e2e -- --workers=2 -g 'offline functional'` passed all four new [browser cases](../tests/workspace.spec.ts). Chromium 156 at 1280 × 720 and 360 × 800 covered English, Arabic and RTL, private prompts, keyboard selection, source help, self-care, work, zero days missed, relationships, shared support, declined safety gaps, witness evidence and two episodes. Followed report, teaching and warning links. Checked acknowledgement, three active warnings and reversal after corrections, stale details, retained unrelated evidence and clearing.

Four further Playwright runs at 1280 × 800 and 360 × 800 paired English controls with Arabic questions and reports, then reversed the languages. Inspected the layout and checked text direction and width through the interview, warning review and all four formats. Each load used 12 same-origin GET requests without bodies. With connectivity disabled after load, entry, review, clearing and re-entry produced no requests, sockets, console output, page errors or URL changes. Local and session storage, IndexedDB, Cache Storage, cookies and service worker registrations were empty. A deliberate offline reload attempted only the root GET and failed with `ERR_INTERNET_DISCONNECTED`. Reconnecting and opening the workspace started empty.

## M03-10l local checkpoint

Node 24.22.3 and npm 11.19.1. `npm ls --depth=0` passed. Reused the installed dependencies. Only release metadata changed in the lockfile. `npm run check` passed type checking, lint, content validation (2,084 questions, 1,056 conditional prompts, 308 rules), 512 tests in 71 files and production build. `npm run test:e2e -- --workers=2` passed 172/172. Production asset checksums matched after the run. `npm audit --audit-level=high` reported zero vulnerabilities.

See [original passages, blocked NICE requests and outstanding reviews](CLINICAL_CONTENT.md#m03-10-functional-impairment). No real-device, assistive technology, cross-browser, installed offline startup or export verification for this change. These checks confer no clinical approval.

# M03-10 Self-harm and suicide

2026-12-21 · Clean Cloud checkout on `work` at `bbe1578`. Verified the public repository, HTTPS origin and default branch. [M03-10h/i #46](https://github.com/ibrahem0alhaj/Notibra/pull/46) merged at `80e5809f20613a1a628e449e67bc60efeaaa63d3` with head `2bf644e9ae758b29bde37b996ee47cf5555597c1` in the ancestry. [PR CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50701513270) passed. Waited for [main CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50708130144) to pass, confirmed remote HEAD and main still matched the merge and branched `codex/m03-10-self-harm-suicide` there.

## Fictional adult histories

- M03-10j · Content validation found that the proposed urge pattern ID already belonged to a urinary question. Assigned `harmUrgePattern` to the new field. [Self-harm tests](../tests/selfHarm.test.ts) check reported acts, urges, expectations, timing, intent then and now, physical safety, earlier events, independent observations and corrections. Ran `node_modules/.bin/vitest run tests/{selfHarm,substanceUse,behaviourChange,mania,sleepDisturbance,anxiety,mood,perceptions,beliefs,panic,useBehaviourPresentation,experiencePresentation,moodSleepPresentation,mentalPresentation,presentations,engine,encounter,sleepHistory,bleeding}.test.ts --maxWorkers=1`. All 183 tests passed.
- M03-10k · [Suicide tests](../tests/suicide.test.ts) cover thoughts, plans, intent, preparations, interrupted actions, support, disputed accounts and corrections. A first run passed 203/204. A test rejected even the neutral heading for a selected but unanswered self-harm history. Corrected the repeated wording of the headings and checked for an unsupported positive report separately. Added [combined presentation tests](../tests/safetyPresentation.test.ts) and reviewed [eight snapshots](../tests/__snapshots__/safetyPresentation.test.ts.snap) for English and Arabic, including links to active source IDs and separate reasoning. Reran the focused command with `suicide` and `safetyPresentation` added. All 205 tests passed.
- Supplemental Node checks covered every episode and targeted shared question in each pathway. Checked 481 answer states for 73 self-harm questions and 496 states for 75 suicide questions. Checked availability, gaps, explicit answers and exclusions in both long reports. With all parents positive, changed each parent of each conditional question to declined and then restored it. Across 74 and 62 dependency checks, stale answers stayed out of the two reports, teaching and warning evidence.
- Compared all 75 existing histories and the generic fallback with an archive of `80e5809`. All 532 cases matched across blank, positive, negative, declined, unknown, unsure and not applicable scenarios. Compared active prompts, mappings, fields, priorities, references, answers, gaps, conflicts, queue, warnings, timeline issues, all three factual formats and teaching in both languages, excluding release and template versions.

## Browser and privacy evidence

`npm run build` and `npm run test:e2e -- --workers=2 -g 'offline self-harm'` exposed an incorrect navigation expectation in all four new cases. A shared warning opens in the active episode. The test expected the first episode. Corrected the assertion and verified focus and the answer in the active episode. All four passed on rerun.

[Playwright](../tests/workspace.spec.ts) used Chromium 156 at 1280 × 720 and 360 × 800 in English and Arabic. Checked private prompts, keyboard selection, RTL, source help, a declined safety gap, earlier intent versus intent during the act, direct witness evidence, all four formats, acknowledgement and reversal of five warnings. Report, teaching and episode warning links returned to their own questions. Restoring witness permission required fresh answers.

Four additional Chromium runs at 1280 × 800 and 360 × 800 paired English controls with Arabic questions and reports, then reversed the languages. Inspected focus, prompts, safety review and presentation screenshots. No horizontal page overflow. The mobile warning wraps and the question selector can shorten long labels. The full question remains visible on its card.

Each run loaded 12 same-origin GET requests without bodies. No requests, URL changes, console messages or page errors during offline entry, presentation, clearing and re-entry. Local and session storage, cookies, IndexedDB, Cache Storage and service worker registrations stayed empty. Reloading a populated session offline made one local root GET attempt and failed with `ERR_INTERNET_DISCONNECTED`. Reconnecting opened an empty session. A second Vite preview was prevented by the existing preview lock, so supplementary checks used the running production test server.

## M03-10j/k checkpoint

Reused installed dependencies on Node 24.22.3 LTS and npm 11.19.1 after `npm ls --depth=0`. Only the release version changed in the lockfile. `npm audit --audit-level=high` found zero vulnerabilities. Changed TypeScript and TSX files passed Prettier checks.

`npm run check` passed type checks, lint, content validation, 492 tests across 69 files and the production build. Validation reported 2,058 distinct questions, 1,042 conditional prompts and 305 warning rules. `npm run test:e2e -- --workers=2` passed 168/168 in 4.3 minutes on the production build. Added explicit assertions for earlier self-harm alone and an unstructured family concern. The focused and full unit suites passed again. All 12 output files matched the production build hashes used by the browser suite.

Checked original OpenStax and Vanderbilt passages and repository dates. NICE and NIMH requests returned HTTP 403 on retry and the network permission request did not complete. See [source coverage and limits](CLINICAL_CONTENT.md#m03-10-self-harm-and-suicide). No independent clinical, Arabic, cultural, privacy or local safeguarding approval. Physical devices, assistive technologies, exports and installed offline restart were outside this checkpoint.

# M03-10 Substance use and behaviour change

2026-12-21 · Verified the clean Cloud checkout on `work` at `bbe1578`, public repository, HTTPS origin and default branch. Confirmed [M03-10f/g #45](https://github.com/ibrahem0alhaj/Notibra/pull/45) merged with head `50c522ff3c4720ad772865fdd23edfa339ffab19` in the ancestry. Waited for [PR CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50698432776) and [main CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50698512791) to pass. Rechecked remote HEAD and main, then branched `codex/m03-10-substance-use-behaviour-change` from `aa46b8fb0a938a917bfa9e59576b68c55b412bc1`.

## Fictional histories and evidence

- M03-10h · Content validation caught incomplete routing of `dizzyConfusion` during registration. Added the missing pathway. [Substance use tests](../tests/substanceUse.test.ts) check privacy, last use versus prior pattern and earlier complications, combinations, recent reductions, injection, emergencies and disputed witness evidence. `node_modules/.bin/vitest run tests/{substanceUse,mania,sleepDisturbance,anxiety,mood,perceptions,beliefs,experiencePresentation,moodSleepPresentation,presentations,engine,encounter,sleepHistory}.test.ts --maxWorkers=1` passed 135/135.
- M03-10i · Added [behaviourChange](../tests/behaviourChange.test.ts) and [useBehaviourPresentation](../tests/useBehaviourPresentation.test.ts) to the focused run. Tested the usual pattern, last usual behaviour, fluctuation, physical changes, function, disagreement and independent safety triggers. The existing test for every conditional branch exceeded its five-second limit while Chromium was running. All other 158 cases passed. Generalised the mental health test helper for nested prerequisites. Reran the 15 files after Chromium finished. All 159 passed with the timeout unchanged.
- [Eight bilingual snapshots](../tests/__snapshots__/useBehaviourPresentation.test.ts.snap) exercise brief, standard, long and reasoning formats. Checked shared and episode source IDs, independent accounts, disputed and missing answers, warning evidence, exclusions after edits and separation of teaching from documented facts.
- Supplemental local Node checks covered 80 relevant definitions for substance use and 85 for behaviour change, including targeted shared questions. Checked 786 and 840 states across yes, no, text, unknown, unsure, unasked, declined and not applicable. Checked gaps, long reports in both languages and removal of inactive evidence from reasoning and warnings. Across 290 and 170 changes to parent answers, restoring the parent kept the dependent details stale.
- Compared all 73 existing histories and the generic fallback with the verified base in a separate local archive. All 296 cases matched for blank, positive, negative and declined histories with numeric and choice endpoints and fictional text. Compared visible prompts, labels, fields, references, priorities, evidence IDs, gaps, queue, conflicts, safety, warning fingerprints, reports and reasoning in both languages, excluding versions.

## Browser and privacy checks

`npm run build` and `npm run test:e2e -- -g 'offline substance' --workers=2` passed 4/4. Refined wording and included newly fluctuating responses as an independent trigger for supervision. Rebuilt and ran `npm run test:e2e -- --workers=2` on the production build. All 164 passed in 8.0 minutes. Playwright flagged the desktop and mobile files as slow.

The [Chromium cases](../tests/workspace.spec.ts) at 1280 × 720 and 360 × 800 exercised English and Arabic with RTL, the private reminder, keyboard input, sources, shared danger, declined intent, baseline and use timing, a separate witness, warning acknowledgement and five reversals. Evidence navigation returned focus to the correct question and episode. Restoring permission kept withdrawn observations empty. Corrections removed stale information and retained the independent baseline.

Four further Chromium 156 runs at 1280 × 800 and 360 × 800 paired English controls with Arabic prompts and output and vice versa. Inspected question cards, keyboard focus, warnings and presentations. No horizontal page overflow. The warning strip can span several lines on mobile. Use the full prompt when compact navigation text is shortened.

Each mixed-language run made 12 local GET requests without bodies at startup. During offline entry, reports and clearing there were no requests, URL changes, console messages or page errors. Cookies, local and session storage, IndexedDB, Cache Storage and service worker registrations stayed empty. Reloading a populated session offline attempted one local root GET and failed with `ERR_INTERNET_DISCONNECTED`. Reconnecting opened an empty workspace.

## M03-10h/i checkpoint

Node 24.22.3 LTS and npm 11.19.1. Reused installed dependencies after `npm ls --depth=0`. Only the package version changed in the lockfile. `npm audit --audit-level=high` found zero vulnerabilities.

`npm run check` passed type checks, lint, content validation (2,019 questions, 1,018 conditional prompts and 298 draft rules), 457/457 tests in 66 files and the production build. All 12 rebuilt files matched the hashes from the browser run.

Prettier found one line wrap in the new browser assertion. Corrected the wrap. The emitted JavaScript differed in whitespace. The parsed nodes and literals matched. Formatting passed for changed TypeScript and TSX files, ESLint passed for the browser file and the four affected browser cases passed again.

During source lookup a Saudi Ministry of Health mental health addiction URL and two CDC overdose response and polysubstance URLs returned 404. They were excluded. Verified the original Saudi Ministry pages and WHO opioid guidance directly. See [checked passages and review gaps](CLINICAL_CONTENT.md#m03-10-substance-use-and-behaviour-change).

No independent clinical, safeguarding, bilingual, cultural, privacy or local protocol approval. Physical devices, assistive technologies, export and installed offline restart remain untested here.

# M03-10 Mania and sleep disturbance

2026-12-20–21 · Started in the clean Cloud checkout on `work` at `fb549fe`. Verified the public repository, HTTPS origin and main as the default branch. [M03-10c–e #44](https://github.com/ibrahem0alhaj/Notibra/pull/44) merged with head `2c01388dd6c4c9c3d30f81c74213f65c4e4a0d98` in the ancestry. Confirmed [PR checks](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50668109153) and waited for [main checks](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50668647944) to pass. Rechecked remote HEAD and main and branched `codex/m03-10-mania-sleep` from `bbe1578e7ba64356546ec462a5cd2f501aad825a`.

## Fictional histories and evidence

- M03-10f · Fixed two definition name collisions during validation. Two [mania tests](../tests/mania.test.ts) identified missing safety gaps for spending and disinhibition. Prioritised these questions for review. `node_modules/.bin/vitest run tests/{mania,mood,anxiety,perceptions,beliefs,mentalPresentation,experiencePresentation,presentations,engine,encounter,sleepHistory}.test.ts --maxWorkers=1` passed 103/103. Checked disagreement, urgent direct observations, withdrawn permission and corrections to episode and lifetime answers.
- M03-10g · Added [sleep disturbance](../tests/sleepDisturbance.test.ts), [combined reports](../tests/moodSleepPresentation.test.ts) and breathingSymptoms to the focused run above. The full-bank branch test exceeded five seconds at reduced CPU priority alongside Chromium. At normal priority all 126 passed with the same timeout. Verified zero hours, limited opportunity, wanting sleep, feeling rested, longer sleep, interruptions, early waking, sleepiness, separate fatigue and direct safety questions. Checked the independence of mental health and respiratory witnesses, shared sleep study evidence and clearance of stale details.
- [Eight English and Arabic snapshots](../tests/__snapshots__/moodSleepPresentation.test.ts.snap) cover brief, standard, long and reasoning outputs. Six warnings reversed. Verified active source IDs, agreement across languages, inclusion of warning evidence, exclusion of unsupported statements, stale edits and separate educational evidence and gaps.
- Supplemental local Node checks over 75 applicable mania definitions and 102 sleep definitions, including relevant shared items, covered 501 and 675 answer states. Checked binary values, numeric limits, text, unknown, unsure, declined, unasked and not applicable, active evidence and gaps in both languages. In 370 and 430 changes to unavailable parent answers, dependent evidence stayed inactive after restoration.
- Compared all 71 previous histories against the verified base in a separate local archive. All 284 comparisons matched across blank, positive, negative and declined cases with numeric and choice endpoints and fictional text. Compared visible prompts, source keys, priority, active answer IDs, gaps, queue, conflicts, safety, warning fingerprints, factual outputs and reasoning in both languages, excluding versions.

## Browser and privacy checks

`npm run test:e2e -- -g 'offline mania' --workers=2` initially found a diagnostic term in the complaint heading in all four cases. Changed both labels to describe mood or activity while retaining the search aliases. Rebuilt and passed 4/4. The [browser cases](../tests/workspace.spec.ts) at 1280 × 720 and 360 × 800 exercised private prompts, keyboard selection, Arabic RTL, evidence links, a declined safety gap, direct witness attribution, acknowledgement and four independent warning reversals. A witness answer remained empty after permission was restored. Corrections removed the affected details and preserved unrelated facts.

Four additional Chromium 156 runs at 1280 × 800 and 360 × 800 combined English controls with Arabic questions and output and vice versa. Inspected focus, warnings, evidence, question cards and presentation layout. No horizontal page overflow. The warning strip can occupy several lines and compact labels can shorten. Full prompts were readable.

Each mixed-language run made 12 local GET requests without bodies at startup. No requests, console messages, page errors or URL changes during offline entry, presentation or clearing. Local and session storage, cookies, IndexedDB, Cache Storage and service worker registrations stayed empty. Reloading a populated session offline attempted one local root GET and failed with `ERR_INTERNET_DISCONNECTED`. Reconnecting started empty.

## M03-10f/g checkpoint

Node 24.22.3 LTS and npm 11.19.1. Reused the installed dependencies after checking `npm ls --depth=0` and confirming that only the package version changed in the lockfile. `npm audit --audit-level=high` found zero vulnerabilities.

`npm run build` and `npm run test:e2e -- --workers=2` passed 160/160 cases in 7.4 minutes without retries. Playwright flagged both workspace projects as slow. Prettier flagged one wrap in the new browser case. Corrected it and checked that the parsed TypeScript tree, including literals, was identical. Plain text and emitted whitespace differed. Formatting passed for changed TypeScript and TSX files.

The first `npm run check` stopped at a test reading a value before checking the answer status. Updated the assertion to check status, value and collateral source together. The completed run passed type checks, lint, content validation (1,963 questions, 985 conditional prompts and 288 warning rules), 415/415 tests in 63 files and the production build. The rebuilt HTML and all JavaScript hashes matched the browser run.

No independent clinical, bilingual, safeguarding, privacy or local protocol approval. Physical devices, assistive technologies, export and installed offline restart remain outside these checks. See [sources and gaps](CLINICAL_CONTENT.md#m03-10-mania-and-sleep-disturbance).

# M03-10 Panic attacks, hallucinations and delusions

2026-12-20 · Verified a clean Cloud checkout on `work` at `fb549fe`, HTTPS origin, public `ibrahem0alhaj/Notibra`, default branch, remote HEAD and latest main. Fetched main and verified that [M03-10a/b #43](https://github.com/ibrahem0alhaj/Notibra/pull/43) merged with head `d800f3196791af8923a91dd5d86572996d15cb8d` in its ancestry. Confirmed the [PR checks](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50664605965) passed and waited for the [main checks](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50665346890) to pass. Rechecked the remote refs and branched `codex/m03-10-panic-hallucinations-delusions` from `67c67d03df4fc09a50f2e3981c4127393c5ffa4e`.

## Fictional cases and checks

- M03-10c · `node_modules/.bin/vitest run tests/{panic,anxiety,mood,mentalPresentation,engine,presentations,encounter,breathingSymptoms}.test.ts` passed 56/56. [Panic attacks](../tests/panic.test.ts) separates fear of dying from wishing to die. Checked current and episode symptoms, chest pain and breathing overlap, blackout, recovery, palpitations, repeated episodes and consent for a direct witness.
- M03-10d · Added [perceptions](../tests/perceptions.test.ts) and dizziness to the focused tests. Five failures showed that unanswered sensory questions beyond voices were missing from safety review. Included these questions and passed 87/87. Direct commands and acute observed confusion retained urgent warnings when a related answer contradicted them. Disputed claims stayed out of reports.
- M03-10e · Added [beliefs](../tests/beliefs.test.ts) and passed 93/93. Checked context, uncertainty, possible real threats, distress and immediate protective actions. Broader questions could be declined without suppressing safety prompts. Independent corrections withdrew only the affected warnings.
- Extended [conditional checks](../tests/anxiety.test.ts) across all five mental health histories. Two failures came from earlier test denials conflicting with independent cases. Isolated each setup. The final `node_modules/.bin/vitest run tests/{experiencePresentation,beliefs,perceptions,dizziness,panic,anxiety,mood,mentalPresentation,engine,presentations,encounter,breathingSymptoms}.test.ts --maxWorkers=1` passed 97/97. [Eight bilingual snapshots](../tests/__snapshots__/experiencePresentation.test.ts.snap) include brief, standard and long reports and the separate Clinical Reasoning Summary. Eight initial warnings reversed after corrections. Checked unique supporting IDs, shared versus episode evidence, declined intent and withdrawn details.
- Supplemental local Node checks exercised 453, 506 and 496 states across 68, 76 and 75 definitions respectively, including 22 applicable shared mental health questions per history. Used both binary values, every choice, fictional text, unknown, declined, unsure, unasked and not applicable. Checked gaps, warning inputs, long report coverage and active evidence in all four outputs in both languages. In 255, 630 and 650 changes to an unavailable parent, dependent answers became stale and stayed inactive when the parent was restored.
- Compared the working code with an archive of the verified main commit. The original VM snapshot lacked anxiety and was unsuitable as a baseline. All 272 comparisons matched across 68 previous pathways with blank, positive, negative and declined answers, numeric and choice endpoints and sample text. Compared items, ranks, active IDs, queue, gaps, conflicts, safety, warning fingerprints, bilingual reports and reasoning, excluding version numbers.

## Production browser verification

`npm run test:e2e -- -g 'offline panic' --workers=2` passed 4/4 in English and Arabic at 1280 × 720 and 360 × 800. [Browser cases](../tests/workspace.spec.ts) checked private prompts, keyboard selection, source hints, witness attribution, shared current danger, a declined plan appearing as a gap, six independent warnings and all four outputs. Keyboard navigation returned to the supporting answers. Acknowledgement kept the warning visible. Withdrawing and restoring witness permission left the previous observation empty. Corrections removed all six warnings, retained the seen log and preserved unrelated evidence until clear.

Four additional Chromium runs at 1280 × 800 and 360 × 800 paired Arabic controls with English questions and reports and vice versa. Inspected RTL, focus, warning text and bilingual output. Compact index labels can shorten at 360 px. Full prompts remained readable on the cards. No horizontal page overflow observed.

Each mixed-language run made 12 local GET requests without bodies during loading. No requests, console messages, page errors or URL changes during offline interaction or clearing. Cookies, local and session storage, IndexedDB, Cache Storage and service worker registrations stayed empty. Reloading a populated offline session attempted only a local root GET and failed with `ERR_INTERNET_DISCONNECTED`. Reconnecting started empty. No installed offline restart.

## M03-10c–e checkpoint

Node 24.22.3 LTS, npm 11.19.1 and Chromium 156. Verified installed dependencies with `npm ls --depth=0`. The lockfile changed only for the release version. `npm run check` passed type checks, lint, content validation (1,912 questions, 965 conditional prompts and 281 rules), 383/383 tests across 60 files and the production build. `npm audit --audit-level=high` found zero vulnerabilities.

`npm run build` and `npm run test:e2e -- --workers=2` passed 156/156 browser cases in 6.5 minutes with no retries. Playwright flagged both workspace files as slow. The asset filenames and sizes matched the subsequent check build. Prettier flagged one line wrap in the new browser case. Formatted it, checked all changed TypeScript and TSX files and reran the four focused browser cases on the check build. All four passed.

[Source review and limitations](CLINICAL_CONTENT.md#m03-10-panic-attacks-hallucinations-and-delusions) include two incorrect or unavailable links and the adapted clinical settings. These checks use fictional adult histories. Independent clinical, safeguarding, Arabic and local review, assistive technology checks and testing on physical phones remain open.

# M03-10 Depressive symptoms and anxiety

2026-12-20 · The existing Cloud checkout was clean on `work` at `fb549fe`. Verified the HTTPS origin, public `ibrahem0alhaj/Notibra`, default branch and remote HEAD. [M03-09f–h #42](https://github.com/ibrahem0alhaj/Notibra/pull/42) merged to main with head `5ddee5680bf00024b8e8a42bdd6177e698d56264`. Verified ancestry and the successful [PR checks](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50660920803). Waited for the separate [main checks](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50661642730) to pass. Rechecked remote HEAD and main and created `codex/m03-10-depressive-symptoms-anxiety` from `4f7a6d35e4f5ea182b8037aa5ad5506f0ab9bc99`.

## Fictional histories and evidence

- M03-10a · `node_modules/.bin/vitest run tests/{mood,engine,pathways,presentations,timeline,encounter,editing,fatigue,prevention}.test.ts` passed 61/61. [Case 8](../tests/mood.test.ts) recorded six weeks of low mood, loss of interest, less appetite, early waking and missed classes. A wish to die during that period prompted review despite denial of suicidal thoughts now. A declined answer about self-harm remained a gap. Correcting mood left interest and the safety concern independent. Tests covered 12 direct mental health warning inputs, five unavailable states, conflicting sources, acknowledgement, reordering and reversal.
- M03-10b · Added [anxiety](../tests/anxiety.test.ts) and `breathingSymptoms` to that run. Passed 73/73. Correcting frequent worry removed dependent control and coping details. Independent avoidance remained. Current chest pain and breathing warnings worked within and across episodes. Every conditional branch in both histories, including shared mental health details, was exercised.
- Added [combined format cases](../tests/mentalPresentation.test.ts) to the focused command. Passed 74/74 after refining safety statement order and question priorities. Reviewed [eight snapshots](../tests/__snapshots__/mentalPresentation.test.ts.snap) with source IDs for the brief, standard and long histories and separate Clinical Reasoning Summary. All three factual formats retained confirmed warning inputs. Declined intent, withdrawn details, risk grades and diagnoses stayed out.
- Supplemental local Node checks exercised 379 states across 36 episode and 21 shared definitions for depressive symptoms, and 438 states across 45 episode and the same 21 shared definitions for anxiety. Tested both binary values, all choices, sample text, unknown, unasked, declined, unsure and not applicable. Checked coverage and both languages for statement and warning evidence. In 250 changes to an unavailable parent, stale children stayed out of reports, teaching and warnings. Restoring the parent did not reactivate the child.
- A separate comparison against the base used four synthetic examples per existing pathway, with no answers, positive, negative and declined responses. Numeric and choice examples used the endpoints, with fictional text and no map entries. All 264 matched for items and ranks, active answer IDs, gaps, queue, safety, conflicts, warnings, bilingual factual outputs and teaching, excluding version numbers and applicability to other pathways.

## Production browser verification

[Offline case 8 and anxiety](../tests/workspace.spec.ts) passed 4/4 with `npm run test:e2e -- -g 'offline mental health' --workers=2 --max-failures=1` in English and Arabic at 1280 × 720 and 360 × 800. Checked private prompts, the direct safety question, source hints, declined intent, shared current thoughts, separate earlier concerns, functional limits and all four formats. The current alert appeared once and stayed visible after acknowledgement. Keyboard evidence links returned to the correct history. Corrections removed daily task and avoidance details. Correcting each safety answer reduced three alerts to zero. The seen log remained until clear.

Four additional Chromium runs on the final build paired Arabic controls with English questions and reports and vice versa at 1280 × 800 and 360 × 800. Inspected RTL, focus, repeated mood episodes, a disputed collateral account, plan and intent corrections, persistent supervision prompts, four outputs and evidence navigation. The guide now offers current safety questions before earlier thoughts. Long cards require scrolling on mobile. Some compact index entries shorten at 360 px. The focused card displays the full prompt. No horizontal page overflow observed.

Each mixed-language run loaded 12 local GET requests without bodies. No requests, console messages or page errors during offline interaction. Cookies, local and session storage, IndexedDB, Cache Storage and service worker registrations were empty before and after clear. URLs stayed at the local root. Reloading a populated offline session attempted only a local root GET and failed with `ERR_INTERNET_DISCONNECTED`. Reconnecting opened an empty session. Installed offline restart is deferred.

## M03-10a/b checkpoint

Node 24.22.3 LTS, npm 11.19.1 and Chromium 156. Verified installed dependencies with `npm ls --depth=0`. Only the release version changed in the lockfile. `npm run check` passed type checks, lint, content validation, 349/349 tests across 56 files and the production build. `npm audit --audit-level=high` found zero vulnerabilities.

The final production build passed 152/152 Playwright cases with `npm run test:e2e -- --workers=2` in 8.9 minutes, including all four new cases. No retries. Playwright flagged the duration of the desktop and mobile workspace files. Prettier passed for all changed TypeScript and TSX files.

An authoring script name conflicted with a Python module, leaving the first rule registration incomplete. Validation and type checks passed after registration. An early build flagged the history bundle size. The mental health content now loads in its own local bundle. A misordered snapshot update command ran Vitest against Playwright specs, found old template expectations and timed out on the full branch exercise under concurrent load. Updated the four version assertions, scoped the snapshot run to its file and ran the project commands with their normal limits. No existing snapshots changed. An overlapping local Vite preview was locked. Reused the active preview or waited for it to close. A supplemental check initially expected a native selector change to focus the card. The selector retains focus. Checked the selected card and verified focus on complaint and evidence jumps instead.

See [original sources, unavailable hosts and limits](CLINICAL_CONTENT.md#m03-10-depressive-symptoms-and-anxiety). No physical device, assistive technology or cross-browser certification. Clinical, bilingual, safeguarding, Saudi protocol and privacy reviews remain open. These checks cover fictional adult practice only.

# M03-09 Vaccination, animal and food and water histories

2026-12-20 · The Cloud checkout was clean on `work` at `fb549fe`. Verified the HTTPS origin, public `ibrahem0alhaj/Notibra`, default main and remote HEAD. [M03-09c–e #41](https://github.com/ibrahem0alhaj/Notibra/pull/41) merged with head `76fb1558f62d5a730497a3980918c028083bfce7`. Verified inclusion in main and the successful [PR workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50653873307). Waited for the separate [main workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50658820356) to pass, rechecked the tip and branched `codex/m03-09-vaccination-animal-food-water` from `2ea22141ff31fc15e6fa36874ec694b1c81d8be1`.

## History checks

- M03-09f · `node_modules/.bin/vitest run tests/{vaccination,contacts,exposure,travel,chills,rigors,pathways,engine,presentations,timeline,recurrentInfections}.test.ts` passed 67/67 after correcting a teaching registry order mismatch in the first run. [Vaccination cases](../tests/vaccination.test.ts) covered an available record without a dose, zero earlier doses, stale dates and symptom details, prior severe reaction and disputed current swelling.
- M03-09g · Added `animals`, `encounter` and `editing` to that command. Passed 85/85. [Animal cases](../tests/animals.test.ts) covered all four safety routes, a conflicting general denial, correction of one of several routes, assessment history and work contact.
- M03-09h · Added `foodWater`, `prevention`, `diarrhoea`, `emesis`, `swallowing`, `waterBalance` and `mucocutaneous`. Passed 129/129, including a repeat after clarifying earlier vaccine reactions, refining citations and adding fluid retention timing and prior care. [Food and water cases](../tests/foodWater.test.ts) separated personal symptoms from illness in others and corrected one of several sources. [Combined cases](../tests/prevention.test.ts) checked source IDs and exclusions after corrections. Reviewed [eight English and Arabic outputs](../tests/__snapshots__/prevention.test.ts.snap).
- A supplemental Node comparison against the base covered 125 fever, 340 chills, 354 rigors, 233 travel, 273 exposure and 261 contact examples. It set parent answers to open each branch and varied episode and applicable immune answers, including unavailable states. All 1,586 matched for applicable definitions and references, visible questions, gaps, queue, stale items, conflicts, warnings and trigger IDs, teaching and bilingual factual text and evidence. Release numbers and applicability to other histories were excluded from comparison.
- The same exercise visited 240 vaccination, 253 animal and 341 food and water states, including unknown, unasked, unsure, declined and not applicable. Each example value appeared once by answer ID in each language’s long case. In 450 changes of an activating parent to one of those five states, the child left active evidence, warnings, teaching and all six bilingual factual outputs. Restoring the parent still required reconfirmation.

## Production browser checks

[Playwright](../tests/workspace.spec.ts) used Chromium 156 on desktop 1280 × 720 and emulated mobile 360 × 800 in English and Arabic. `npm run test:e2e -- -g 'offline vaccination' --workers=2 --max-failures=1` passed 4/4 on the initial build. The full suite below includes these cases on the final build.

After local assets loaded, each offline encounter covered all three histories. The immune background was shared and its timing stayed separate. Rapid worsening remained a safety gap. The brief, standard and long formats included the dose date, symptoms, animal, wound, meal and both water activities. The Clinical Reasoning Summary showed three comparisons and the WHO reference. Keyboard navigation followed evidence back to the source question. Corrections removed the symptoms and drinking water source. Acknowledging a scratch kept its warning visible. Correcting the scratch, immune timing, current swelling and fluid losses took the warning count from four to zero. The log remained until clear. The animal, meal, swim, dose date and immune background survived.

Four additional offline runs paired English controls with Arabic prompts and reports and vice versa at 1280 × 800 and 360 × 800. Checked direction, keyboard focus, rationales, contradictory animal contact, two animal episodes, all four formats and evidence navigation. A declined past reaction removed its warning. Restoring record availability required reconfirmation. A corrected water treatment answer withdrew the method. No horizontal page overflow. Long cards require vertical scrolling. The compact selector shortens some labels at 360 px while the focused card shows the complete prompt.

Only local GET requests without bodies were observed on load. No requests during offline interaction, app console output or page errors. The URL stayed at the local root. Cookies, local and session storage, IndexedDB, Cache Storage and service worker registrations were empty before and after clear. A populated session on offline reload failed with `ERR_INTERNET_DISCONNECTED` in all four mixed-language runs. The only request was a local root GET without a body. Reconnecting opened an empty session. Installed offline restart remains deferred.

## M03-09f–h checkpoint

Node 24.22.3 and npm 11.19.1. Verified installed dependencies with `npm ls --depth=0`. Only the package version changed in the lockfile. `npm run check` passed type checks, lint, content validation, 330/330 tests in 53 files and the production build. `npm audit --audit-level=high` found zero vulnerabilities.

The full production browser suite passed 148/148 in 5.4 minutes with `npm run test:e2e -- --workers=2`, including all four new cases and existing infection histories. No retries. Prettier passed for the changed TypeScript and TSX files.

See [original sources, blocked pages and review gaps](CLINICAL_CONTENT.md#m03-09-vaccination-animal-and-food-and-water-histories). All examples are fictional. Physical devices, other browsers, assistive technology, clinical accuracy, translation suitability and local protocols remain unverified.

# M03-09 Travel, exposure and contact histories

2026-12-20 · The Cloud checkout was clean on `work` at `02cf2b4`. Verified the HTTPS origin, public `ibrahem0alhaj/Notibra`, default main and remote HEAD. [M03-09a/b #40](https://github.com/ibrahem0alhaj/Notibra/pull/40) merged with head `b74106d3694f46bc23fa561fe300ac47bbabddb4`. Confirmed its inclusion in main and the successful [PR workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50646884155). Waited for the separate [main workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50651516213) to pass, rechecked the main tip and branched `codex/m03-09-travel-exposure-contact` from `fb549fe1e6997830f09a16de276660ac5252313c`.

## History checks

- M03-09c · `node_modules/.bin/vitest run tests/{travel,chills,rigors,pathways,engine,presentations,timeline,recurrentInfections}.test.ts` passed 49/49. [Travel cases](../tests/travel.test.ts) covered uncertain journeys, zero nights, return status, independent trips and fever warning evidence.
- M03-09d · Added `exposure` and `encounter` to that command. Passed 64/64. [Exposure cases](../tests/exposure.test.ts) included independent routes, a private decline, conflicting accounts, acknowledgement, withdrawal and reconfirmation.
- M03-09e · Added `contacts`, `editing`, `emesis`, `swallowing`, `waterBalance` and `mucocutaneous`. Passed 102/102, including a repeat after adding the conflict check for current feverishness and denial of fever since departure. [Contact and combined cases](../tests/contacts.test.ts) covered illness in another person, distinct settings, notifications, shared immunity, episode timing, all five rules on each pathway and corrections. Reviewed [eight snapshots](../tests/__snapshots__/contacts.test.ts.snap) for the four English and Arabic formats.
- A supplemental Node comparison with the base covered 126 fever, 328 chills and 342 rigors states. For each episode question it exercised the necessary parent answers, unavailable states, example values and withdrawal. Applicable definitions and references, episode warnings, visible and inactive questions, queue, safety gaps, triggers, bilingual factual text and evidence and teaching comparisons matched. Comparison ignored release numbers and changes in applicability outside those histories.
- A supplemental Node check exercised all 34 travel, 40 exposure and 38 contact episode questions and the two conditional shared immune questions on each path. Across 178 examples each answer appeared exactly once in each language’s long case (356 checks). In 445 changes of a parent to unknown, unasked, unsure, declined or not applicable, the old detail left active evidence, warnings, teaching and all 2,670 factual outputs. Restoring the parent did not silently restore its child.

## Production browser checks

[Playwright cases](../tests/workspace.spec.ts) used Chromium 156 in English and Arabic on desktop 1280 × 720 and mobile 360 × 800. `npm run test:e2e -- -g 'offline travel' --max-failures=1` passed 4/4 on the first build. Each run went offline after local assets loaded. Keyboard navigation selected the history, marked an active warning seen and followed factual, teaching and safety evidence to the correct question and episode.

The three histories reused the immune background but kept separate answers about when it applied. The rapid deterioration question remained a visible gap. The three factual formats retained the itinerary, exposure timing, injury and contact dates. The Clinical Reasoning Summary showed three comparisons and the travel reference. Correcting return status removed the return date. Correcting the used sharp injury, immune timing, travel fever and TB contact reduced four warnings to zero one at a time. The warning log remained until clear. The route, contact dates and shared immune details survived those edits.

Four additional offline runs covered 12 separately cleared sessions across both widths and both languages. At zero nights, accommodation left the report. A second trip had its own route. Changing a private exposure answer to declined withdrew its warning and elapsed time. Changing repeated exposure to a single event removed the weekly pattern. Switching a contact from home to work and back required reconfirmation of the previous household detail. Each session passed network, storage and clearing checks.

With the final bundle, four further runs paired Arabic controls with English questions and reports and vice versa. Inspected direction, layout, keyboard focus, source explanations, stale details, contradictory contact history, all four formats and the warning panel at both widths. No horizontal page overflow. Long cards need vertical scrolling and the compact question selector truncates some labels. The focused card shows the complete wording.

No external requests, requests during offline interaction, console output from the app or page errors were observed. Cookies, local and session storage, IndexedDB, Cache Storage and service worker registrations were empty before and after clear. The URL stayed at the local root. A separate offline reload with a populated session failed with `ERR_INTERNET_DISCONNECTED` in all four mixed-language runs. The only request was a local root GET without a body. Reconnecting opened an empty session. Installed offline restart is still deferred.

## M03-09c–e checkpoint

Node 24.22.3 with npm 11.19.1. Verified the installed dependencies with `npm ls --depth=0`. Only the package version changed in the lockfile. `npm run check` passed type checks, lint, content validation, 309/309 tests across 49 files and the production build. The first build warned about a 521.46 kB history file. Grouping the new interviews in a preloaded local asset reduced it to 490.79 kB. The repeated check passed without that warning. `npm audit --audit-level=high` found zero vulnerabilities.

The full production browser suite passed 144/144 in 7.2 minutes with `npm run test:e2e -- --workers=2`. This included all four new cases and the existing fever, chills and rigors flows. Playwright flagged `tests/workspace.spec.ts` as slow on desktop (6.1 minutes) and mobile (6.3 minutes). No retries.

See [original passages, blocked hosts and review limits](CLINICAL_CONTENT.md#m03-09-travel-exposure-and-contact-histories). All examples are fictional. Physical devices, other browsers, assistive technology, clinical performance, bilingual suitability and local protocols remain unverified.

# M03-09 Chills and rigors

2026-12-20 · Verified the clean Cloud checkout on `work` at `02cf2b4`, HTTPS origin, public `ibrahem0alhaj/Notibra`, default main and remote HEAD. [M03-08g/h #39](https://github.com/ibrahem0alhaj/Notibra/pull/39) merged with head `4d07ed7721ba81b4a7ee66dbbf06c886755dac98`. Confirmed its inclusion in main and verified the successful [PR workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50643815982). Waited for the separate [main workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50643989050) to pass and confirmed latest main still pointed to `4e5dfd7c5d23530ac73eb4a00d458f72f068b5b7` before branching `codex/m03-09-chills-rigors` there.

## Chills and rigors checks

- M03-09a · `node_modules/.bin/vitest run tests/{chills,pathways,recurrentInfections,nightSweats,lymphadenopathy,mucocutaneous,waterBalance,emesis,swallowing,engine,presentations,timeline}.test.ts` passed 78/78. [Chills cases](../tests/chills.test.ts) cover uncertain accounts, cold sensation without shaking, recurrence, zero affected days, repeated episodes, temperature, exposure, shared immunity and local timing. The original fever interview retained its question order, teeth-chattering answer, travel, contacts and three episode warnings.
- M03-09b · `node_modules/.bin/vitest run tests/{rigors,chills,pathways,recurrentInfections,nightSweats,lymphadenopathy,mucocutaneous,waterBalance,emesis,swallowing,engine,presentations,timeline,encounter,sleepHistory,editing}.test.ts` passed 105/105. [Rigors cases](../tests/rigors.test.ts) cover explicit overlap, order, distribution, recovery, direct witness evidence, conflicts, gaps and corrections. Tested all nine warnings on each path using 14 combinations per path, including independent positive reports and removal of required inputs. Reviewed [eight bilingual snapshots](../tests/__snapshots__/rigors.test.ts.snap) of factual and reasoning output before and after corrections.
- First focused runs caught a missing example for a new teaching comparison, an old template version expectation and a five-second timeout in the test of every conditional question. Added examples, updated version expectations and reused one assessment for repeated assertions on the same unchanged encounter. Kept the assertions and timeout.
- Compared the existing 58 catalog entries with `4e5dfd7` in Node. Question content, references and pathway warnings matched after excluding version changes and the two new applications of reused definitions. Compared 121 fictional fever states, including missing answers, gated answers and corrections. Visible questions, priority queue, safety gaps, warning triggers, evidence links and all four English and Arabic outputs matched the base.
- A supplemental Node check exercised all 50 chills and 52 rigors episode questions and both shared immune questions on each path. For 80 and 84 example values respectively, the answer ID appeared once in the long case in each language (328 checks). Across 340 changes to unasked, unknown, unsure, declined or not applicable, the dependent ID left warning triggers, teaching evidence and all 2,040 bilingual factual outputs. Restoring the parent required reconfirmation of old details.

## Chills and rigors browser checks

`npm run test:e2e -- -g 'offline chills' --max-failures=1` passed 4/4. The first attempt expected the fever confusion question to receive initial focus. Corrected the browser test to match the original onset question. [Production flows](../tests/workspace.spec.ts) used Chromium in English and Arabic, reduced motion, keyboard navigation, desktop 1280 × 720 and mobile 360 × 800. The browser went offline after loading local assets.

The second episode reused the immune history and started with its own symptoms and timing blank. Denying overlap hid the sequence question. The rapid deterioration gap remained visible. The independent fever episode retained its reading. Brief, standard and long presentations included the reported durations, denial of overlap and witness report. The Clinical Reasoning Summary showed two comparisons and the local HPO citation. Statement, teaching and warning links focused the intended question and episode.

Marking severe shaking seen kept its warning active. Correcting witness responsiveness, immune timing and severe shaking reduced three warnings to two, one and zero. The log remained. Corrections withdrew the old interval, shaking duration and residual symptoms. The cold duration, temperature, direct witness description and shared medical history remained until clear.

No horizontal overflow, external requests, requests during offline interaction, console messages or page errors were observed. The URL stayed at the local root. Cookies, local and session storage, IndexedDB, Cache Storage and service worker registrations were empty before and after clear. Clear removed the session and warning log.

Eight additional offline cases (two pathways, two interface languages and both widths) checked unknown chills and uncertain severe shaking. Description questions appeared while duration and overlap stayed hidden. Persistent cold, transfusion timing, current severe shaking and loss of response each triggered a warning and reversed independently. Correcting feverishness withdrew its timing detail. Reconfirming feverishness left the old detail inactive. Storage, network and clear checks passed.

Four supplemental Playwright runs paired Arabic controls with English questions and reports and vice versa at both widths. Inspected reading direction, keyboard focus, overlap, safety review, evidence and reasoning. Long cards required vertical scrolling. Offline reload of a populated case failed with `ERR_INTERNET_DISCONNECTED` in each run. The only attempt was a local root GET with no body. Reconnecting and reopening showed an empty session. Installed offline restart remains deferred.

## M03-09a/b checkpoint

Node 24.22.3 and npm 11.19.1 with the installed lockfile dependencies. `npm run check` passed type checks, lint, validation, 292/292 tests across 46 files and the production build. Repeated `npm run typecheck` and `npm run lint` successfully after the browser test correction. `npm audit --audit-level=high` found zero vulnerabilities. `npm run test:e2e` passed 140/140 in 13.5 minutes, 70 per viewport. Playwright flagged the two workspace runs as slow.

See [original passages, HTTP 403 limits and clinical review gaps](CLINICAL_CONTENT.md#m03-09-chills-and-rigors). Only fictional adult examples. Physical devices, other browsers, assistive technology, independent clinical and bilingual review and Saudi protocols remain unverified.

# M03-08 Unintentional weight loss and recurrent infections

2026-12-20 · Verified the clean Cloud checkout on `work` at `f8c4cb7`, HTTPS origin, public `ibrahem0alhaj/Notibra`, default main and remote HEAD. Waited for [M03-08e/f #38](https://github.com/ibrahem0alhaj/Notibra/pull/38) to merge. Verified head `cd3b23d48e7f6f99db8fb12019f9004efe324501` in latest main `02cf2b4851e1a491290bf83ed8f3fee69a570fee` and successful [PR](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50565095038) and [main](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50565347692) workflows separately before branching `codex/m03-08-weight-loss-recurrent-infections` from that merge.

## Weight loss and infection checks

- M03-08g · `node_modules/.bin/vitest run tests/{oncology,weight,waterBalance,lymphadenopathy,nightSweats,distension,back,engine,presentations,timeline}.test.ts` passed 61/61. [Weight loss cases](../tests/oncology.test.ts) cover intent, prior assessment and outcomes, associated symptoms with uncertain intent, shared family history, evidence conflicts, gaps, corrections and independent danger signals.
- M03-08h · `node_modules/.bin/vitest run tests/{recurrentInfections,oncology,weight,waterBalance,nightSweats,lymphadenopathy,distension,back,bleeding,bruising,fatigue,pallor,engine,presentations,timeline,mucocutaneous}.test.ts` passed 93/93. [Infection cases](../tests/recurrentInfections.test.ts) cover uncertainty, persistence, recurrence, reported unusual infection, zero and seven affected days, invalid counts, recovery, care, current danger, shared immunity, separate timing, disputed accounts and reconfirmation.
- Initial type checks caught a missing section icon, an unused import and unsafe access to a test answer. A supplemental rendering check caught the missing infection section in factual output. Registered the section, fixed the type errors and corrected a test that assumed every source was an answer. The opening also links to the complaint. Reviewed [eight bilingual snapshots](../tests/__snapshots__/recurrentInfections.test.ts.snap) and refined repeated wording. Correcting shared and local reports changed both factual and teaching originals.
- A supplemental Node check covered 59 weight loss and 63 infection questions including relevant shared history. All seven weight loss rules and six infection rules fired across 35 trigger combinations. For 197 example values each answer ID appeared once in the long case in both languages (394 checks). Changing a parent to unasked, unknown, unsure, declined or not applicable withdrew dependent evidence in 335 examples. No old ID remained in warning triggers, teaching evidence or 2,010 factual outputs across both languages. Restoring the parent kept old details inactive.

## Weight loss and infection browser checks

`npm run test:e2e -- -g 'offline oncology' --max-failures=1` passed 4/4. The [production flows](../tests/workspace.spec.ts) used English and Arabic with reduced motion in Chromium at 1280 × 720 and 360 × 800. After local assets and fonts loaded, the browser went offline. Keyboard selection focused the first safety prompt. The previous cancer history carried across episodes. Timing and repeated infections started blank in the second episode. The missing rapid deterioration question remained visible. Marking the immediate warning seen kept it active.

Brief, standard and long presentations included the actual loss, the extra amount, infection sites and explicit denial of overlap. The separate Clinical Reasoning Summary showed two comparisons and a locally available citation identifying the source passage. Statement, teaching and warning links restored the correct episode and focus. Corrections to intent, recovery and shared cancer history withdrew dependent details. Reversing recent immunosuppressants, recurrent infections and unintended loss reduced three warnings to two, one and zero. The acknowledgement log and total loss remained.

No horizontal overflow, external request, request during offline interaction, browser console message or page error was observed. The URL stayed at the local root. Cookies, local and session storage, IndexedDB, Cache Storage and service worker registrations were empty before and after clearing. Clear removed the case, warning log and fictional values.

A second local server could not start alongside the suite. Reused the production server for eight supplemental Playwright checks. Four visual runs and four populated offline reload checks passed. Reviewed both layouts, RTL order, focus, safety review, citations and corrections. Longer content needed vertical scrolling and native selectors could shorten long previews. Offline reload failed as expected with `ERR_INTERNET_DISCONNECTED`. Only a local root GET without a body was attempted. Reconnecting and opening the app showed an empty case. Installed offline restart remains deferred.

## M03-08g/h checkpoint

Node 24.22.3 and npm 11.19.1 with existing lockfile dependencies. `npm run check` passed type checks, lint, content validation, 281/281 tests across 44 files and the production build. `npm audit --audit-level=high` found zero vulnerabilities. `npm run test:e2e` passed 136/136 in 7.7 minutes, 68 per viewport. Recovered completed logs after the Cloud interruption and reused them for unchanged code. Repeated the supplemental question checks successfully.

See [original sources, blocked hosts and clinical limits](CLINICAL_CONTENT.md#m03-08-unintentional-weight-loss-and-recurrent-infections). No real patient data. Physical devices, other browsers, assistive technology, independent clinical and bilingual review and local Saudi protocols remain unverified.

# M03-08 Lymphadenopathy and night sweats

2026-12-20 · Verified the clean Cloud checkout on `work` at `43c36ca`, HTTPS origin, public `ibrahem0alhaj/Notibra`, default main and remote HEAD. [M03-08c/d #37](https://github.com/ibrahem0alhaj/Notibra/pull/37) merged with head `070d8b9f489b84136484846f760211611197ba6d`. Verified successful [PR](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50561931126) and [main](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50562517045) workflows before branching `codex/m03-08-lymphadenopathy-night-sweats` from latest main `f9a431f8b222e71b110ca2a2d9230bd958261c32`.

## Swollen gland and night sweat checks

- M03-08e · `node_modules/.bin/vitest run tests/{lymphadenopathy,fatigue,pallor,weight,engine,presentations,timeline,mucocutaneous}.test.ts` passed 46/46. [Swollen gland cases](../tests/lymphadenopathy.test.ts) cover uncertain sites, independent airway and progression warnings, a denial conflicting with direct danger evidence, systemic features, reduced immunity across episodes, informants and withdrawn details.
- Initial failures exposed an omitted entry in the presentation test registry and two incorrect fixture assumptions. A phrase containing the Arabic word for glands can suggest a symptom. Only explicit selection creates an episode. Tested standalone lymphoma terms in both languages. Correcting a collateral account requires the same informant. Kept disagreement and correction as separate cases.
- M03-08f · `node_modules/.bin/vitest run tests/{nightSweats,lymphadenopathy,fatigue,pallor,weight,engine,presentations,timeline,mucocutaneous,sleepHistory,bruising,bleeding,jaundice}.test.ts` passed 77/77 on the final code. [Night sweat cases](../tests/nightSweats.test.ts) cover unavailable answers, zero and seven nights, invalid counts, conditions during sleep, separate overnight glucose, associated and sleep warnings, shared contact, episode timing, unresolved conflict, gaps, stale branches and correction of presentation evidence.
- Reviewed [eight bilingual snapshots](../tests/__snapshots__/nightSweats.test.ts.snap). Refined Arabic site attribution and kept an explicit denial of overlap in all three factual formats. Each active warning trigger links to recorded evidence. The separate teaching summary tracks support, differences, context and gaps. Corrected shared and local answers changed both factual and teaching originals.
- A supplemental Node sweep covered 123 pathway and question combinations including four relevant shared questions per pathway. All five applicable swollen gland warnings and all eight night sweat warnings were reachable. In 392 English and Arabic long case checks covering binary values, choices, text and numeric bounds, each active answer linked once. Clearing a parent in 71 examples removed the dependent evidence from warnings, teaching and all 426 factual format checks. Repeated each change with no, unknown, unsure, declined and not applicable. All 355 changes withdrew the evidence across 2,130 further factual checks. Restoring the parent did not reactivate the old answer or its warning evidence.

## Swollen gland and night sweat offline checks

`npm run test:e2e -- -g 'offline lymphadenopathy' --max-failures=1` passed 4/4 on the initial build. The [production flows](../tests/workspace.spec.ts) used English and Arabic on desktop and at 360 × 800 with reduced motion. After loading the local assets and fonts, the browser went offline. Keyboard selection focused the first safety question. A possible TB contact carried over. Its timing, swelling and sweating started blank for the second episode. Swapping the prompt and presentation languages independently preserved interface direction and quoted evidence.

The safety review showed the missing current breathlessness question. Acknowledgement left the warning visible. Brief, standard and long presentations preserved the site, soaking and explicit overlap. The separate teaching summary showed two comparisons and a locally available AAFP citation. Following statement, teaching and warning links restored the right episode and keyboard focus. Correcting tenderness, soaking and contact withdrew dependent details. Correcting waking, sweating in the first episode and severe swallowing difficulty reduced the three warnings to two, one and zero. The acknowledgement log and unrelated site remained.

Reviewed screenshots of both interviews, safety, all formats and evidence focus in both languages at 1280 × 900 and 360 × 800 on the revised build. No horizontal overflow. Long sections scroll vertically below the fixed controls. No external or offline requests, console messages or page errors. Local and session storage, IndexedDB, cache storage, service worker registrations and cookies stayed empty before and after clearing. The URL stayed unchanged. Clearing removed the case, warnings, log and presentations.

In four additional Playwright runs, reloading with the two fictional histories open while offline failed with `ERR_INTERNET_DISCONNECTED`, as expected for a static application without an installed offline copy. Only local GET requests without case data were attempted during reload. Reconnecting and opening the app showed an empty interview and empty stores in both languages and sizes.

## M03-08e/f checkpoint

Node 24.22.3, npm 11.19.1 and Chromium 156.0.8078.79. Reused installed dependencies after `npm ls --depth=0`. The lockfile changed only for the project version. `npm run check` passed type check, lint, bilingual validation (1,540 questions, 740 conditional prompts and 244 warnings), 273/273 tests in 42 files and the production build. `npm audit --audit-level=high` reported zero vulnerabilities. Stopped an earlier browser run for the brief timing change and restarted the complete suite on the rebuilt application. `npm run test:e2e` passed 132/132 in 8.2 minutes locally, 66 on desktop and 66 at 360 px. The runner emitted a colour environment warning. The tested pages produced no console output in the new flows.

The [source record](CLINICAL_CONTENT.md#m03-08-lymphadenopathy-and-night-sweats) identifies public excerpts, overdue NHS reviews and outstanding independent review. An MSD lymphadenopathy URL and an older NHS sepsis symptoms URL returned HTTP 404. Used the current NHS Sepsis page and the cited original lymphadenopathy sources. No physical device, screen reader, cold offline launch, install, export, clinical validation or deployment tested.

# M03-08 Fatigue and pallor

2026-12-20 · Verified the clean Cloud checkout on `work` at `f8c4cb7`, HTTPS origin, public `ibrahem0alhaj/Notibra`, default branch main and remote HEAD. [M03-08a/b #36](https://github.com/ibrahem0alhaj/Notibra/pull/36) merged with head `600ad5b5f8c1a130b109b6a75a52a7c6503ffdd4`. Its [PR workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50559363852) passed. Waited for the [main workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50559952721) to pass and confirmed the latest remote main before creating `codex/m03-08-fatigue-pallor` at `1344d709d9821378eef6e997dae0027c72d11b3c`.

## Fatigue and pallor checks and corrections

- M03-08c · Content validation caught a missing warning registration. Added the fatigue rules to the global list and rechecked the pathway lists. `node_modules/.bin/vitest run tests/{fatigue,bruising,bleeding,sleepHistory,exertional,muscle,presentations,timeline}.test.ts` passed 64/64. [Fatigue cases](../tests/fatigue.test.ts) distinguish sleepiness, weakness, effort and recovery, preserve zero sleep hours and verify warning activation, gaps, denials, corrections, shared details and evidence attribution.
- M03-08d · Validation caught a question ID already used by the yellowing history. Changed the new ID to `pallorCourse`. `node_modules/.bin/vitest run tests/{fatigue,pallor,bruising,bleeding,sleepHistory,exertional,muscle,presentations,timeline,cyanosis,jaundice,weight,waterBalance}.test.ts` passed 94/94, including a rerun after wording changes. [Pallor cases](../tests/pallor.test.ts) cover reported appearance, uncertainty, site, observer, repeated episodes, separate collateral accounts, concurrence, local and widespread changes, independent warning reversal and stale evidence.
- Reviewed [eight snapshots](../tests/__snapshots__/pallor.test.ts.snap) across both languages and four formats. Refined wording for a single spell, sleep estimates, Arabic attribution and timing in repeated English openings. Checked that unsupported explanations stay out of factual statements. Correcting shared or episode answers invalidated the dependent evidence and marked affected edits for review.
- A separate Node sweep covered 123 pathway and question combinations, including relevant shared questions, alternative conditions, both binary values, choices and numeric boundaries. In 458 English and Arabic long case checks, each active answer linked once. Clearing a controlling answer in 91 examples withdrew the dependent evidence from teaching and all 546 factual format checks.

## Fatigue and pallor offline checks

`npm run test:e2e -- -g 'offline fatigue' --max-failures=1` passed 4/4. The [production cases](../tests/workspace.spec.ts) switched to offline mode after local assets and fonts loaded. In English and Arabic, keyboard selection opened the correct episode. Prior anaemia and medicine use carried over. The second medicine timing started blank. The long case showed both timings. All three factual reports included the functional change, sites and explicit overlap. The teaching summary showed two separate comparisons with gaps and a local Anemia citation.

Followed statement and teaching evidence to the recovery and site questions. Correcting the effort, recurrence and medicine answers withdrew the recovery, intervals and both timings. Prior history and unrelated details stayed visible. The unanswered breathing question remained available in safety review. Marking a warning seen left the banner in place. Following the fever, concurrence and sudden pallor evidence links and correcting each answer reduced three warnings to two, one and zero.

The four cases recorded no external requests, requests while offline, page errors or console activity. The URL stayed unchanged. Cookies, local and session storage, IndexedDB, caches and service worker registrations were empty before and after clearing. Clearing removed episode text, reports, warnings and history from the screen.

Repeated the four cases with extra Playwright captures on the rebuilt app. All 32 views at 1280 × 900 and 360 × 800 matched the intended direction and fit the page width. Inspected the recovery and recurrence prompts, RTL layout, keyboard focus, warning banner, report text, evidence navigation and expanded teaching reference. The narrow question selector can shorten long labels. The focused card displays its prompt separately.

Four additional offline runs switched interview, interface and report languages independently at both sizes. Each prompt changed while the interface direction stayed fixed. Warning text followed the interface language. All four formats followed the report language. The three factual formats preserved sites and activities in their original language. Evidence links, corrections and clearing still worked after switching back.

## M03-08c/d local gates

Node 24.22.3, npm 11.19.1 and Chromium 156.0.8078.79. `npm ls --depth=0` confirmed the installed dependencies. Only the project version changed in the lockfile.

- `npm run check` passed type checking, lint, content validation (1,492 bilingual questions, 703 branches, 238 warning rules), 263/263 tests in 40 files and the production build. Early builds warned about the history asset exceeding 500 kB. It was still 509.41 kB after naming the citations explicitly. Preloading the haematology interviews separately reduced history to 466.58 kB with a 42.91 kB haematology file. Confirmed four local module preloads in the rebuilt HTML.
- Stopped an earlier browser run after 16 passes for the bundle change and repeated the full checks on the new build. `npm run test:e2e` passed 128/128 in 7.2 minutes, 64 desktop and 64 at 360 × 800. Desktop navigation to load measured 176 ms.
- `npm audit --audit-level=high` reported zero vulnerabilities. Prettier passed on changed TypeScript. Verified all 46 local links in the Markdown changes, including heading targets. `git diff --cached --check` passed.

Verified nine VUMC chapter paths and revision dates, 11 HPO definitions and the Eyes rows of two OpenStax tables. An initial text search matched a cross-reference before the table. XML lookup by table ID confirmed both rows. MSD, MedlinePlus, NICE and AAFP returned HTTP 403 on retry. See [original passages and limits](CLINICAL_CONTENT.md#m03-08-fatigue-and-pallor). Current guidance, Saudi protocols and independent clinical and language review remain open. No physical device, spoken screen reader, installed offline reload or export checks for these histories.

# M03-08 Bruising and bleeding

2026-12-20 · Verified the clean Cloud checkout on `work` at `43c36ca`, public `ibrahem0alhaj/Notibra`, HTTPS origin, default branch main and remote HEAD. [M03-07e–g #35](https://github.com/ibrahem0alhaj/Notibra/pull/35) merged with head `f445573090f89d1bff05fc6877936cbe15d213bd`. The [PR workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50556816462) passed. Waited for the [main workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50557582350) to pass on `f8c4cb7b7b97fd9c7871a4b2bc746eb0c89615c2` and branched `codex/m03-08-bruising-bleeding` from that commit.

## Bruising and bleeding checks and corrections

- M03-08a · Corrected the placement of the options for the reused unexplained bruising question after content validation failed. `node_modules/.bin/vitest run tests/{bruising,mucocutaneous,haematemesis,presentations,timeline}.test.ts` passed 31/31. [Bruising cases](../tests/bruising.test.ts) cover bilingual search, uncertainty, zero new bruises, separate collateral evidence, sensitive history, unassessed danger, corrections and reconfirming stale answers.
- M03-08b · The first combined run passed 71/73. Removed repeated timing wording from the opening of a repeated bleeding history. Corrected the fixture to record the controlling answers before their details and retained a regression requiring reconfirmation after an edit. `node_modules/.bin/vitest run tests/{bruising,bleeding,mucocutaneous,haematemesis,stoolBleeding,expectoration,urinary,emesis,jaundice,presentations,timeline}.test.ts` passed 73/73, including the final checks for cold, clammy or pale skin. [Bleeding cases](../tests/bleeding.test.ts) cover uncertain origin, denied current bleeding, recurrence, procedure timing, independent site warnings, shared risk, explicit overlap, repeated histories, disagreement between sources, revision links and editing.
- Reviewed [eight snapshots](../tests/__snapshots__/bleeding.test.ts.snap) for the three factual formats and separate teaching comparisons in English and Arabic. Refined wording for the knock, unexplained marks, sites, estimated amount and duration. The Arabic change to unexplained bruising also applies to the existing yellowing history. Checked gaps, omissions, attributed estimates and absence of unsupported diagnoses.
- A final regression reproduced a misleading reference to blood loss when the person was unsure what they saw. Changed both languages to describe only the estimated amount seen. Verified the wording in all three factual formats, reviewed the six updated snapshots and repeated the 73 focused checks and the Node sweep.
- An additional Node sweep exercised 125 pathway and question combinations, including relevant shared history, both binary answers, each choice, numeric limits, text and alternative branch conditions. Each tested answer linked once in 486 bilingual long case checks. In 128 examples, clearing a controlling answer withdrew the original evidence from the teaching comparisons and all 768 factual format checks across both languages.

## Bruising and bleeding offline checks

`node_modules/.bin/playwright test -g 'offline bruising' --max-failures=1` passed 4/4 on the production build. [Browser cases](../tests/workspace.spec.ts) completed both histories together in English and Arabic, including RTL, keyboard selection, focus, width, a visible safety banner and the unanswered breathing question. Antithrombotic use carried over. The timing field was blank for the second episode and both timings appeared separately in the long case. Both sites appeared in all three factual reports.

Followed a factual statement to the bruise injury and a teaching link to the bleeding site. Expanded the local citation for the handbook chapter. Correcting injury and recurrence removed their dependent details. Acknowledgement left the warning visible. Following warning links to correct the shared medicine, recent procedure and unexplained bruise answers reduced the count from three to two, one and zero. Both medication timings left the report. The unrelated bleeding site remained.

No external requests, requests while offline, console activity or page errors in these four cases. Local and session storage, IndexedDB, caches, service worker registrations and cookies were empty before and after clearing. The URL stayed unchanged. Captured 28 additional offline views at 1280 × 900 and 360 × 800. All matched the intended width and direction. Inspected the injury and recurrence questions, warning links, keyboard focus on the safety heading, factual report wrapping and Arabic teaching layout.

## M03-08a/b local gates

Node 24.22.3, npm 11.19.1 and Chromium 156.0.8078.79. `npm ls --depth=0` confirmed the installed dependencies. Only the project version changed in the lockfile.

- `npm run check` passed type checking, lint, content validation (1,450 bilingual questions, 675 branches, 232 warning rules), 253/253 tests in 38 files and the production build.
- `npm run test:e2e` passed all 124 production cases in 4.3 minutes, 62 desktop and 62 at 360 × 800, including all four new cases with the final skin question. Desktop navigation to load measured 129 ms. After the estimate wording change, repeated `npm run check` and ran `npm run test:e2e -- -g 'offline bruising'` on the rebuilt app. All four affected cases passed in 11.9 seconds with added checks for the estimated amount in all three factual reports and after clearing.
- `npm audit --audit-level=high` reported zero vulnerabilities. Prettier passed for all changed TypeScript. Verified local links and headings in the new Markdown and ran `git diff --cached --check`.

Matched the six VUMC chapter paths and dates against archive history and all 14 HPO terms against the pinned release. The MSD Manual, AAFP and NHS requests remained blocked on retry (HTTP 403). See [passages and limitations](CLINICAL_CONTENT.md#m03-08-bruising-and-bleeding). Current guidance, Saudi protocols and independent clinical and language review are outstanding. Offline checks start after initial load. No installed offline reload, physical device, spoken screen reader or export checks for these histories.

# M03-07e to g

2026-12-19 · Verified the clean Cloud checkout on `work` at `43c36ca`, HTTPS origin, public `ibrahem0alhaj/Notibra`, default branch main and remote HEAD. [M03-07c/d #34](https://github.com/ibrahem0alhaj/Notibra/pull/34) merged with head `2df8bb1`. The [PR workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50553146219) passed. Waited for the [main workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50554823414) to pass on `a9395099cc3bdf04007127ea2b93c88ea84312f7` before branching `codex/m03-07-movement-skin-oral` from that commit.

## Focused checks and corrections

- M03-07e · The first run exposed a missing teaching fixture. Added it and reran `node_modules/.bin/vitest run tests/{movement,joints,morningStiffness,presentations,timeline}.test.ts`, 25/25. [Restricted movement](../tests/movement.test.ts) covers prior assistance, locking, function, separate pain evidence and danger signs despite conflicting answers.
- M03-07f · Added `mucocutaneous` and `swallowing` to the focused run, 36/36. [Skin and oral cases](../tests/mucocutaneous.test.ts) cover independent and combined triggers, explicit overlap, recent medicine changes, shared immune history, episode-specific timing, healing, recurrence, declined private history and reconfirmation.
- M03-07g · Added [rheumatology](../tests/rheumatology.test.ts), 41/41. Reviewed [eight snapshots](../tests/__snapshots__/rheumatology.test.ts.snap) and refined the English and Arabic wording. Compared revision IDs, direct denials, approximate timing, informants, omitted details and edited sections. The separate Clinical Reasoning Summary cites its sources and distinguishes gaps from evidence.
- The first full run found that “blue fingers” also returned Raynaud. Preserved the existing cyanosis search and used cold-related aliases in both languages. All 48 focused tests including cyanosis then passed. A new regression reproduced an unflagged conflict between complete loss of movement due to pain and a report of partial movement at worst or denial of a pain limit. Restricted that check to a confirmed single joint. The direct warning stays visible while both accounts need clarification. Added a further check for the five descriptions of associated symptoms, course and circumstances after edits. Final `node_modules/.bin/vitest run tests/{cyanosis,rheumatology,mucocutaneous,swallowing,movement,joints,morningStiffness,presentations,timeline}.test.ts` passed 50/50.
- An additional Node sweep covered 209 pathway and question combinations including relevant shared history. Tried both binary values, all choices, representative numeric or text values and alternative ways to open a branch. Verified 692 individual answer links appeared once in English and Arabic long cases. Clearing a controlling answer in 167 examples excluded the previous detail in 1,002 checks across three factual formats and both languages. A separate Node check used partial dates, an approximate date and Western and Arabic-Indic digits across four episodes. The two conflicting onsets left all three factual formats. Corrected dates restored both with no stale revision.

## Offline production checks

`node_modules/.bin/playwright test -g 'offline movement' --max-failures=1` passed 4/4. The [combined browser cases](../tests/workspace.spec.ts) opened all four histories together in English and Arabic on desktop and 360 × 800. Checked keyboard selection and focus, question language, RTL, page width, visible warning and acknowledgement history, and the unassessed vision question. The shared diagnosis stayed available across episodes. Skin peeling in the rash history left the oral history unanswered.

Compared brief, standard and long cases. Followed a statement to the skin episode and a teaching link to the digital episode. Correcting sun and cold exposure removed the dependent details. Following warning links and correcting shared history, the persistent sore, peeling and post-injury answers reduced four alerts to three, two, one and none. No external requests, console activity or page errors. No requests after going offline. Local and session storage, IndexedDB, caches, service worker registrations and cookies were empty before and after clearing. The URL stayed free of case data.

Inspected fictional screenshots at 1280 × 900 and 360 × 800, including the locking, sun exposure, cold recovery and ulcer duration prompts. The Arabic warning links wrapped within the screen and keyboard focus was visible on the review heading and expanded citation.

## M03-07e to g local gates

Node 24.22.3, npm 11.19.1 and Chromium 156.0.8078.79. Reused installed dependencies after `npm ls --depth=0`. Only the root version changed in the lockfile.

- `npm run check` passed type checking, lint, content validation, tests and production build after fixing the search overlap. It passed again with 241/241 tests in 36 files after the single-joint correction and additional regressions. The production HTML preloads all three local content modules.
- `npm run test:e2e` passed 120/120 in 4.2 minutes, 60 desktop and 60 at 360 × 800. Desktop navigation to load measured 118 ms. This full run used the build before the single-joint correction. After rebuilding, `npm run test:e2e -- -g 'offline movement|offline joint'` passed all 8 affected cases in 28.8 seconds.
- `npm audit --audit-level=high` reported zero vulnerabilities. Prettier flagged one long line in the skin and oral content. Rewrapped it and rechecked all changed TypeScript files successfully. Verified added local Markdown links and headings and ran `git diff --cached --check`.

Checked [original passages and adaptations](CLINICAL_CONTENT.md#m03-07e-to-g). Matched eight VUMC paths and chapter dates against archive history, both ACRRM files and twelve ontology IDs against their source texts. The NHS Raynaud’s page was blocked (403) even on retry. Later handbook editions, Saudi protocols and independent clinical and language review remain outstanding. Offline checks start after initial load. No installed offline reload, physical device, spoken screen reader or export checks for these histories.

# Back and muscle histories

M03-07c/d · 2026-12-19 · Verified clean Cloud branch `work` at `43c36ca`, public `ibrahem0alhaj/Notibra`, HTTPS origin and default branch main. Verified [UI-02 #33](https://github.com/ibrahem0alhaj/Notibra/pull/33) merged with head `306bcae`. Its [PR workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50550291910) passed. Waited for the [main workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50550978973) to pass and rechecked main at `835fcf2e82292bb24778f766e1da0fb8273d5863` before branching `codex/m03-07-back-muscle`.

## Focused evidence

- M03-07c · Added a missing teaching fixture after the first run. `node_modules/.bin/vitest run tests/{back,presentations,joints,morningStiffness}.test.ts` then passed 23/23. [Back cases](../tests/back.test.ts) exercise individual danger signs, gaps, reversals, cancer history across episodes, stale details, disputes and score conflicts.
- M03-07d · `node_modules/.bin/vitest run tests/{muscle,back,presentations,joints,morningStiffness}.test.ts` passed 39/39. Reviewed the [eight bilingual snapshots](../tests/__snapshots__/muscle.test.ts.snap). Removed repeated radiation wording when both answers came from one informant. Updated six factual snapshots, added a separate-informant regression and reran the group, 40/40. [Muscle cases](../tests/muscle.test.ts) cover both histories, direct and combined warnings, shared medication corrections, timing, functional branches, conflicting reports and changed evidence for edited sections.
- An additional Node check used a fresh fictional episode for each binary value, choice and representative text or numeric answer across all three pathways, including applicable cancer and statin questions. It checked 594 English and Arabic long-case links for single inclusion. After clearing a parent, 756 checks across the three factual formats excluded the old dependent revision. A second Node check entered dates with Western and Arabic-Indic digits. The two episodes out of order had timing conflicts and withheld onsets. After correction all three onsets returned in both languages and all factual formats with no stale revision.
- `node_modules/.bin/playwright test -g 'offline back and muscle' --max-failures=1` passed 4/4. In the [production browser cases](../tests/workspace.spec.ts), opened three episodes together in English and Arabic on desktop and at 360 × 800. Verified keyboard selection, first focus, prompt language, RTL, page width, the persistent warning, missing neurological timing and acknowledgement. The same statin answer supported different timing in the two muscle histories. Corrections to numbness, statin use and urine colour reduced three warnings to two, then one, then none. Restoring the shared answer required fresh episode confirmation.
- Compared brief, standard and long reports including current pain of zero. Followed a combined radiation sentence to the back episode and a Clinical Reasoning Summary link to the weakness episode. Old side and rest details disappeared after corrections. The cited comparisons stayed separate from factual reports. No external requests, console activity or page errors. No requests after going offline. Local and session storage, IndexedDB, cookies, caches and service worker registrations were empty before and after clearing. The URL retained no case data.
- Inspected fictional screenshots at 1280 × 900 and 360 × 800, including Arabic right-to-left controls, warning evidence, prompts for repeated use and exertion, and links to both radiation answers. An initial inspection waited for a conditional rest question before selecting its parent. Repeated the capture at the controlling question. The browser tests also entered the subsequent rest answer.

## Local gates and limits

Node 24.22.3, npm 11.19.1 and Chromium 156.0.8078.79. `npm ls --depth=0` passed. Reused installed dependencies. Only root version metadata changed in the lockfile. The first history asset exceeded 500 kB. Moving the MSK definitions into a preloaded local module reduced the history asset to 465.67 kB and the MSK module measured 65.37 kB. Verified all three local module preloads in the production HTML.

- `npm run check` passed type checks, lint, content validation, 227/227 tests in 33 files and production build.
- `npm run test:e2e` passed 116/116 against the production build in 6.2 minutes, 58 desktop and 58 at 360 × 800. The desktop navigation sample took 140 ms.
- `npm audit --audit-level=high` reported zero vulnerabilities.
- `npm run lint`, Prettier checks on the changed TypeScript files and `git diff --cached --check` passed. Verified the local links and headings in the added documentation and matched the eleven new citation paths, revisions and dates against the publisher repositories.

See the [original source checks and adaptations](CLINICAL_CONTENT.md#back-and-muscle-histories). NICE NG127 adult recommendations and CDC/NIOSH rhabdomyolysis pages remained unavailable after HTTP 403 responses. Independent clinical, bilingual and local escalation review remains open. Offline verification starts after initial load. No installed offline reload, physical device, spoken assistive technology or export verification for these histories.

# UI-02 Interview and body map

Verified clean Cloud branch `work` at `499d88f`, public `ibrahem0alhaj/Notibra`, HTTPS origin and default branch main. [M03-07 #32](https://github.com/ibrahem0alhaj/Notibra/pull/32) merged with head `bb3a8e5` included. Its [PR workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50536152528) passed. Waited for the [main workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50537940932) to pass and confirmed remote HEAD and main at `43c36caa83d5e01c72a89e066c5f0d7aaa424de1` before branching `codex/ui-02-interview-body-map`.

## Interview and safety review

Compared fictional chest pain interviews in English and Arabic at 1280 × 900 and 360 × 800. Before the change, the guide could repeat the current question, the safety list pushed other review controls far down the page and the sticky warning could obscure a heading on a narrow screen. Inspected the revised prompt, warning, review and map in both directions. Repeated layout checks in dark mode with 125% text, also at 768 × 900. No horizontal page overflow at the inspected steps.

- In a separate keyboard check, moved from the last initial question to the first exertional question and back, including after visiting another question in that section. Both languages at both widths preserved the step position and zero documented answers when skipping questions.
- [Browser cases](../tests/workspace.spec.ts) exercised the direct safety link, further unassessed questions, the clarification shortcut and priority filter, and section totals. The active warning stayed visible. Following its evidence reopened the triggering episode. Correcting pain radiation removed the warning and its dependent locations from the overlay and report.

## Anatomy, accessibility and evidence

- Compared the region metadata and rendered report text against `43c36ca` with a local Node script. All 48 IDs, labels, view order, side transforms and individual and combined descriptions matched in both languages. The [original drawings](../src/features/BodyFigure.tsx) distinguish the face and kneecaps from the shoulder blades, spine and heels. The patient's right is on the viewer's left at the front and on the viewer's right at the back, including RTL.
- At 125% text with an active warning, traversed every region and matching checkbox on both views in both languages at 360, 768 and 1280 px. All 576 focus checks had unobscured centers and stayed between the sticky header and step controls. Checked rendered halves, names and order. Chromium's accessibility tree exposed the view, editing mode, keyboard instructions, region names, pressed buttons, checked boxes and other-location descriptions. Tested Tab, arrows, Home, End, Space and Enter.
- Selected every origin and then every spread location with the keyboard at 360 and 1280 px in both languages. Every marker center was inside the intended SVG path, including both symbols on overlapping locations. Each checkbox row measured at least 46 CSS pixels high.
- In two chest pain episodes, switched between touch or pointer and keyboard edits, including overlapping origin and spread. A circle identified the origin and stripes with a diamond identified spread. Both markers remained visible for a shared location. Three distinct fictional notes linked back to the expected answer, detail and episode. Clearing one origin left the other episode and the first episode's spread intact. No requests after going offline, page errors or console activity in these cases. Storage, cookies, caches and service worker registrations were empty after clearing.
- Separately exercised headache on English desktop and Arabic mobile while offline. A disputed origin disappeared from the spread overlay and factual presentation. The independent spread evidence reopened the recorded front and back locations. No further requests, page errors or console activity.

## UI-02 local gates

Node 24.22.3, npm 11.19.1 and Chromium 156.0.8078.79. `npm ls --depth=0` passed. Reused the installed dependencies. `npx vitest run tests/{anatomy,engine,encounter,presentations}.test.ts` passed 27/27. Restored a missing icon import caught during type checking. The first focused browser launch encountered a Vite lock held by the local inspection server. Stopped that server and reran `npx playwright test -g 'body map|Not applicable|one-handed|keyboard entry|independent languages|switching episodes' --max-failures=2` successfully, 18/18.

`npm run check` passed type checking, lint, content validation (1,204 questions, 519 branches and 201 warnings), 205 tests in 31 files and the production build. `npm audit --audit-level=high` found zero vulnerabilities. `npm run test:e2e` passed all 112 production browser tests in 6.5 minutes, 56 on desktop and 56 at 360 × 800. The desktop run measured 301 ms from navigation to load.

The UI keeps the M06-02 answer model and clinical rules. Small regions may still be hard to tap. The checkbox list provides an equivalent target. Checks covered an already loaded app in Chromium. Spoken screen-reader output, physical devices, other browser engines, an installed offline reload and a formal accessibility audit remain unverified. Independent anatomical, clinical, Saudi and bilingual review is still needed.

# M03-07 Joint histories

The clean Cloud checkout was on `work` at `499d88f`. Verified public `ibrahem0alhaj/Notibra`, HTTPS origin and default branch main. [AR-01 #31](https://github.com/ibrahem0alhaj/Notibra/pull/31) merged. Confirmed inclusion of its head `da579ad`, the [passing PR workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50532529277) and [passing main workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50533249848) before branching `codex/m03-07-joint-history` from matching remote HEAD and main at `21866be0b8418f27e0591da63edfebe408122d51`.

## Two related batches

- M03-07a · `npx vitest run tests/{joints,engine,presentations,timeline,encounter}.test.ts` passed 35/35. [Pain and swelling tests](../tests/joints.test.ts) cover episode boundaries, conflicting sources, safety review despite contradictory answers, inactive follow-ups, reconfirmation, replacement history and episode-specific symptoms. Exercised each direct trigger in each applicable interview, including missing, unsure, unknown, declined and inapplicable states, activation, linked evidence and reversal.
- M03-07b · `npx vitest run tests/{joints,morningStiffness,engine,presentations,timeline,encounter,arabic,editing}.test.ts` passed 47/47 and then 48/48 with a separate-informant regression. [Morning stiffness tests](../tests/morningStiffness.test.ts) cover Arabic minutes, last-week frequency including zero, duration bounds and changes, daytime rest, repeated labels, source metadata and the combined warning. A shared episode permits review even if the sites differ. Separate episodes cannot supply that combination. The [branch suite](../tests/engine.test.ts) covers activation, stale answers and reconfirmation across the bank.
- Cloud returned HTTP 403 for NHS Joint pain and the AAFP polyarticular joint pain article. Broader network access was unavailable. Neither page supplied evidence. Inspected [eight passages](CLINICAL_CONTENT.md#m03-07-joint-histories) and the joint pain flowchart in the original Vanderbilt, OpenStax and ACRRM repositories. Checked all eight pinned file paths at their recorded revisions. The current Vanderbilt edition and Saudi protocols remain unchecked.

## Fictional case 7

Reviewed [eight snapshots](../tests/__snapshots__/morningStiffness.test.ts.snap) in English and Arabic. A fictional adult reports several painful joints including both wrists and finger joints, six weeks of symptoms, morning stiffness easing after about 55 minutes and swelling. An informant describes left knee swelling in a second episode with reported heat. The third episode has stiffness under a minute and an explicit denial of swelling.

The brief presentation initially lost the separately reported swelling location. Prioritizing the site kept it in all three factual formats. The brief now links 20 answers, the standard 26 including symmetry and overlap, and the long case 27 including occupation. Both languages preserve the same ordered evidence, the original quoted text, the approximate month and the informant. Uncertain fatigue, declined family history and possible diagnoses stay out of the narrative. The separate reasoning summary has five cited comparisons across three episodes with supporting facts, differences and gaps.

Correcting morning stiffness removed its minute estimate and combined warning without changing the hot knee warning. The first episode's generated section and teaching evidence changed. The other teaching sections stayed current. Restoring the answer requires reconfirming dependent details.

## M03-07 local gates

Node 24.22.3 and npm 11.19.1. `npm ls --depth=0` passed with installed dependencies. Only version metadata changed in the lockfile. `npm run check` passed type checking, lint, content validation (1,204 questions, 519 conditional prompts, 201 warnings), 205 tests in 31 files and the production build. The history asset initially exceeded Vite's 500 kB warning threshold. Grouping teaching and format definitions with the preloaded references reduced it from 529.12 to 494.29 kB. The production HTML still preloads both local modules. `npm audit --audit-level=high` found zero vulnerabilities.

`npx playwright test -g 'offline joint' --max-failures=1` passed 4/4. `npm run test:e2e` passed 108/108 in 4.4 minutes, 54 on desktop and 54 at 360 × 800 in Chromium 156.0.8078.79. The [joint scenarios](../tests/workspace.spec.ts) cover search, keyboard selection and focus, independent episodes, shared history, RTL, all four formats, warning acknowledgement and reversal, evidence jumps and clearing. Both languages retained a current pain rating of zero, both locations and the two different stiffness durations. No horizontal overflow at the checked steps, external traffic, requests after going offline, console messages or page errors. Browser storage, cookies, caches and service worker registrations were empty before and after clearing. The URL stayed at the root.

A separate screenshot pass initially reached port 4173 before startup. Retried when the server was ready. Inspected production views in both directions at 1280 × 900 and 360 × 800. The warning strip stayed visible while the selected prompt, numeric entry and report evidence remained reachable. On mobile, earlier content can scroll behind the sticky header. These checks cover an already loaded app. Physical devices, other engines, hardware screen readers, installed offline reload and exports were outside this group. Independent clinical and Saudi bilingual review remains open.

# AR-01 Arabic quality

Branched `codex/ar-01-arabic-quality` from clean Cloud branch `work` at `499d88fccdb326119ab1fcd30b48115373cfd093`. Public `ibrahem0alhaj/Notibra`, HTTPS origin, default branch, remote HEAD and main matched. [M03-06 #30](https://github.com/ibrahem0alhaj/Notibra/pull/30) merged. Verified inclusion of `5321461` and success of its [PR workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50461063944) and the [main workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50461522175) before branching.

## Wording and evidence

- Compared Arabic prompts, labels, alerts and report phrases against their English meaning and [selected original passages](CLINICAL_CONTENT.md#ar-01-arabic-quality). Revised 34 patient prompts, five labels, 13 question report phrases, 12 warning explanations and four teaching passages. The 1,138 question definitions and 196 warning rules matched the base after excluding Arabic strings and version metadata. This includes answer keys, options, numeric bounds, conditions, warning priorities and references.
- A one-off local sweep activated question prerequisites, then exercised both binary values, every coded option, numeric endpoints and fictional free text. The first attempt omitted required wording for the unclassified complaint. With fictional wording supplied, 1,857 cases produced matching ordered factual sources, teaching references, evidence and gap IDs in English and Arabic. All 1,138 keys appeared in the long case across fixtures. Five conflicting cases were counted separately when checking inclusion. No unresolved template slots.
- [Arabic regression cases](../tests/arabic.test.ts) cover two episodes, opposite patient sides, current pain versus a past episode, an approximate month, an unsure answer, swallowing inability, possible blood, zero pain at last void and separately attributed minutes and metres. Correcting spread removed its evidence and left the duration warning active. No unanswered state supplied a denial.
- Reviewed the brief, standard, long and teaching snapshots for [chest pain and headache](../tests/__snapshots__/presentations.test.ts.snap), [urinary symptoms](../tests/__snapshots__/urinary.test.ts.snap) and [thirst and volume](../tests/__snapshots__/waterBalance.test.ts.snap). Only Arabic prose changed. Denials retain their scope, all three factual reports exclude teaching hypotheses, and the reasoning summary distinguishes frequency from volume and diet from fluid loss.

## Browser verification

In Chromium 156.0.8078.79 at 360 and 1280 px, a Latin unit appeared before its number beside an Arabic map label. Inspected screenshots and measured rendered positions before and after isolating the note. The report now shows “3.6 cm” in order beside the patient's left upper arm. Stored text and region IDs stayed unchanged.

The first focused Playwright launch found the local inspection server still using port 4173. Stopped that server and reran `npx playwright test tests/workspace.spec.ts -g "switch independently offline"` successfully on both projects. The [test](../tests/workspace.spec.ts) covers keyboard operation, nested direction changes, warning acknowledgement, evidence navigation, correction, empty browser stores and clearing.

A separate local production check exercised all eight interface, question and report language combinations in each of the four formats at 360 × 800, 1280 × 900 and 768 × 1024 with 125% text at the tablet width. All 96 checks preserved the selected prompt language, report direction, explicit answers and two active warnings. No horizontal page overflow, requests after going offline, console messages or page errors in that sweep.

Additional Arabic checks at 360 and 1280 px covered inability to swallow liquids, sudden headache reaching its peak within five minutes, possible blood in vomit and the number of loose stools in 24 hours. Unsure answers triggered none of these warnings. In each positive case the warning linked back to the focused question and reversed on correction. The stool count warning was absent at five, present at six and absent again at five.

## AR-01 local gates

Node 24.22.3, npm 11.19.1 and the installed lockfile dependencies passed `npm ls --depth=0`. Only the package version changed in the lockfile. The initial focused Vitest run passed 83 tests, followed by 36 across Arabic and the snapshot suites. `npm run check` passed type checking, lint, content validation (1,138 questions, 478 conditional prompts, 196 warnings), 196 tests in 29 files and the production build. `npm audit --audit-level=high` found zero vulnerabilities.

`npm run test:e2e` passed all 104 production browser tests in 8.8 minutes, 52 on desktop and 52 at 360 px. Prettier passed for changed source and test files. Checked the added internal documentation links and staged diff.

This was a targeted language review with fictional adult cases. Independent Saudi bilingual, clinical and local escalation review remain open. No physical device, hardware screen reader, other browser engine or export validation in this milestone.

# M03-06 Endocrine histories

Verified a clean Cloud checkout on `work` at `980a577`, public `ibrahem0alhaj/Notibra`, HTTPS origin and default branch main. [SUM-01 #29](https://github.com/ibrahem0alhaj/Notibra/pull/29) was initially open. Confirmed merge and inclusion of its head in main, the [passing PR workflow at 3055ee0](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50457644520) and the [passing push workflow at 9343dd0](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50458417619) before branching `codex/m03-06-endocrine` from matching remote HEAD and main at `9343dd012d212af74a93e97f7a94201b94d7ea30`.

## Focused checks

- M03-06a · `npx vitest run tests/{weight,engine,presentations,fluidHistory,diarrhoea,timeline}.test.ts` passed 39/39. The [weight cases](../tests/weight.test.ts) exercise intended and unintended change, measurements and other observations, repeated episodes, private answers, conflicting gain evidence, current symptoms, reversals and attribution. Type checking caught a missing icon for the new section. Added the mapping.
- M03-06b · `npx vitest run tests/{weight,waterBalance,urinary,engine,presentations,fluidHistory,diarrhoea,timeline,encounter}.test.ts` passed 68/68, then 69/69 with an additional case for lower and variable output. Higher void counts, large voids and a free-text estimate did not override the student’s daily comparison or resolve an unanswered frequency question. Two initial failures identified a binary-only opening fixture and an equality check on freshly constructed views. The tests now exercise the actual volume choices and compare the linked section evidence. Covered shared kidney and diabetes histories, correction of head history across episodes, same-episode alert combinations, independent danger signs, conflicting sources, unknowns, stale answers and gaps.
- Checked [publisher passages and adaptations](CLINICAL_CONTENT.md#m03-06-endocrine-histories). Initial Saudi and NHS swelling links returned 404. Located and read the current publisher pages. The NHS excessive thirst page is past its review date. Prior owner-supplied urinary excerpts remain separately identified.

## Fictional case 6 across both languages

The [case fixture](../tests/waterBalance.test.ts) records increased daily volume and thirst together. A separate frequency episode has smaller voids, similar total output and a denial of increased thirst. Another episode has thirst without dry mouth. A fourth records a collateral account of unchanged daily volume. The [eight snapshots](../tests/__snapshots__/waterBalance.test.ts.snap) preserve the original estimates and list the episode and source keys. Comparing the English and Arabic pairs showed identical ordered evidence and no duplicate factual answers.

| Format | Observed evidence |
|---|---|
| Brief | 18 answers. Includes the 24-hour comparison, “3.6 L / 24 h”, about three night-time awakenings versus zero, increased drinking, vomiting and the contrasting episodes. |
| Standard | 23 answers. Adds fluid intake and timing, return of thirst, explicit fatigue and dry mouth denials and one shared kidney history. |
| Comprehensive | 24 answers including the fictional occupation. The unsure vision answer and declined pregnancy history supply no finding. |
| Clinical Reasoning | Five comparisons with matching sources, support, differences, context and gaps. The first episode supports volume, thirst and high glucose teaching with a fatigue denial as a counterpoint. Episodes two and three support frequency and thirst separately. The fourth supplies no match. No diagnosis appears in a factual report. |

Correcting the first 24-hour comparison invalidates its estimate. Increased frequency can independently support the urinary side of the warning. Denying it as well removes the combination and leaves the thirst comparison. The affected generated evidence changes for edit review. The other episodes retain their evidence.

## Local verification and limits

Node 24.22.3, npm 11.19.1 and installed locked packages verified with `npm ls --depth=0`. Only package version metadata changed. `npm audit --audit-level=high` reported zero vulnerabilities.

The initial browser check caught a heading that could imply confirmed polyuria. Neutral headings now preserve the clinical search aliases. `npx playwright test --grep "offline endocrine"` passed 4/4 after correction. A screenshot then showed the Latin unit ahead of the value in the Arabic question selector. Added direction isolation and a browser assertion for the estimate. Inspected new screenshots in Chromium 156.0.8078.79. The picker and field both displayed “3.6 L / 24 h” in the entered order at 1280 and 360 px.

`npm run check` passed type checking, lint, content validation, 190 tests in 28 files and the production build after the selector change. Validation counted 1,138 questions, 478 conditional prompts and 196 warnings. The source register has 127 records for 125 URLs. The 42 educational comparisons cover 75 topic and pathway combinations. After adding the last regression fixture, `npm run typecheck`, `npm run lint` and `npm test` passed with 191/191 tests across 28 files. Application code and build inputs were unchanged. Prettier checked the changed source and test files.

Both runs of `npm run test:e2e` passed 102/102 against the production build, including the final run with the picker assertion. The [endocrine scenarios](../tests/workspace.spec.ts) used desktop and 360 px mobile in English and Arabic, including RTL. Checked keyboard selection, warning visibility, shared kidney history, evidence links back to the correct episode, all four formats, withdrawal of the corrected estimate and preservation of the separate gain. There were no external requests, requests after going offline, console messages or page errors in these scenarios. Cookies, local and session storage, IndexedDB, Cache Storage and service worker registrations were empty before and after clearing. Clearing removed the fictional marker and the URL stayed at the root.

Independent medical, bilingual and local escalation review remain open. No hardware screen reader, physical handset, other browser engine, installed offline reload or export checks in this milestone. The full application audit and deferred features remain on the [roadmap](ROADMAP.md#deferred-scope).

# SUM-01 Bilingual summary quality

Verified the clean Cloud checkout on `work` at `aa2af9c`, public `ibrahem0alhaj/Notibra`, HTTPS origin, default branch and matching remote HEAD and main. [M03-05 #28](https://github.com/ibrahem0alhaj/Notibra/pull/28) merged. Its [PR run at 8768b4a](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50455340793) and [main run at 6ca928c](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50455773693) passed before branching `codex/sum-01-summary-quality` from `6ca928c61d15b754a3538160e0a15d600b4a07d6`.

## Eight outputs per fictional case

Each column uses one unchanged encounter in English and Arabic across all four formats. The linked snapshots list the episode and contributing question keys beside each factual statement. The separate teaching snapshots include the wording, source key, supporting facts, differences, context and gaps.

A comparison of the staged snapshots found identical ordered evidence in each language pair. Brief, standard and long used 14, 16 and 18 distinct answers in the chest pain case and 16, 17 and 17 in the urinary case. Each answer appeared once per history. Both reasoning pairs matched on references, evidence and gaps.

| Format | [Chest pain and headache](../tests/__snapshots__/presentations.test.ts.snap) | [Four urinary episodes](../tests/__snapshots__/urinary.test.ts.snap) |
|---|---|---|
| Brief | Keeps the reported duration, current chest pain denial, character, course, location, exertion, relief after 4 minutes, walking threshold, both peaks (7/10 and 3/10), light sensitivity and shared diabetes once. Cough and sound sensitivity denials fall outside the 14-answer target. | Keeps pain at the start of urination in episode 1, daytime counts of 8 versus 5 and night-time counts of 1 versus 0 in episode 2, urgency and flank pain in episode 3, and an explicit denial of painful urination with reported feverishness in episode 4. Preserves smaller amounts per void and similar 24-hour output. Core and warning evidence already exceed the soft target, so discharge is omitted. |
| Standard | Adds the cough and sound sensitivity denials. The second belongs only to the headache episode. | Adds the discharge history to episode 1. All four episodes fit. |
| Comprehensive | Adds the occupation and concern in the original words. Unknown breathlessness produces no finding in any history. | Same facts as standard here. Declined pregnancy history supplies no finding. No diagnosis inferred from urinary symptoms. |
| Clinical Reasoning | Exertion and relief support the cited comparison with exertional angina (`stable`). Light sensitivity supports the migraine comparison (`head`). The explicit sound denial appears as a difference. Missing headache details stay separate. | Episodes 1–3 cite AAFP (`dysuriaAlternatives`), NIDDK (`bladderHistory`) and OpenStax (`bladderPatterns`). Discharge is a counterpoint in episode 1. Flank pain and feverishness from different episodes cannot jointly trigger a comparison. Episode 4 contributes none. |

| Recorded evidence | English | العربية |
|---|---|---|
| Patient account of site, character and course | The patient describes intermittent, pressure-like pain in the centre of the chest. | وُصف الألم في منتصف الصدر بأنه ضاغط ومتقطع. |
| Light present, sound denied | The patient reports sensitivity to light but denies sensitivity to sound. | أُبلغ عن حساسية للضوء ونُفي وجود حساسية للصوت. |
| Separate episode with an explicit denial | The patient denies pain or burning on urination during a separate episode. | نُفي وجود ألم أو حرقة عند التبوّل خلال نوبة منفصلة. |

## Corrections and evidence

- [Presentation tests](../tests/presentations.test.ts) check all 12 direct openings, patient and informant attribution, conflicts, approximate timing, separate accounts and zero severity. A sparse brief includes the sound denial. Unasked, unknown, unsure, declined and inapplicable answers produce no denial and supply no counterevidence. Critical items and warning inputs survive the oral targets.
- [Urinary corrections](../tests/urinary.test.ts) first put feverishness and flank pain together in one episode, then reverse the relevant answers. Retired evidence and unsupported comparisons disappear. [Repeated complaint tests](../tests/editing.test.ts) correct only the second dysuria episode. Across eight outputs the first opening and comparison remain current, and the second changes. Generating histories and cited teaching leaves the encounter unchanged.
- [Production browser tests](../tests/workspace.spec.ts) follow the denial by keyboard to the fourth episode, then the paired counts to the second episode's recorded zero. They check inactive detail removal, warning changes, citation access, factual preview isolation, offline activity, browser stores and clearing. [Editing checks](../tests/editing.spec.ts) preserve the separate drafts after correction, show differences and exercise keeping and regenerating edits.
- Additional offline Chromium inspection at 1280 and 360 px used two frequency episodes, Arabic quoted onset and a separate denial. Checked all four formats in both languages, RTL and horizontal fit. A long English publisher squeezed the Arabic reference heading into fragments. After grouping the citation text, both headings wrapped at word boundaries. Changed the night count from 1 to 3 through its evidence link. The Arabic long case retained the draft and showed the old and new numbers. Clearing removed it. No requests, console messages or page errors were observed after going offline.

## Local checks and limits

Node 24.22.3, npm 11.19.1, Chromium 156.0.8078.79. Reused installed packages with the existing lockfile.

- Two initial snapshot mismatches and three older wording assertions reflected the revised report text. Reviewed the episode keys and phrasing before updating expectations. `node_modules/.bin/vitest run tests/{presentations,urinary,editing,engine,timeline,encounter}.test.ts` passed 45 of 45.
- The initial browser assertion expected a single responsive preview. Changed it to check all previews for leaked teaching. `npm run test:e2e -- -g "offline urinary|manual wording"` passed 8 of 8. Full `npm run test:e2e` passed 98 of 98 before and after the final citation and wording changes. The last run took 3.4 minutes with one worker and no retries.
- `npm run check` passed type checking, lint, content validation, 177 tests in 26 files and production build before and after citation and wording polish. `npm audit --audit-level=high` reported zero vulnerabilities.

Template v19 leaves clinical rules and references unchanged. Four [urinary sources](CLINICAL_CONTENT.md#m03-05-urinary-histories) still rely on owner-supplied excerpts pending full comparison. Oral lengths are estimates. No timed readings, physical-device trials, screen-reader assessment or independent clinical, Arabic or local escalation approval. Fictional practice only. Exports and the wider Arabic review remain separate.

# M03-05 Urinary histories

## Checkpoint and scope

Verified the clean Cloud checkout at `aa2af9c` on `work`, the public repository `ibrahem0alhaj/Notibra`, HTTPS origin, default branch and matching remote HEAD and main. [BUG-01 #27](https://github.com/ibrahem0alhaj/Notibra/pull/27) merged with head `2ac350e`. Its [PR workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50453375801) and [main workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50453452308) both completed successfully before branching `codex/m03-05-urinary-history` from `1776690d74f53aa2876ed0e3ebed86f31c504002`.

Version 0.7.0 covers only fictional adult dysuria, urinary frequency and urinary urgency. Node 24.22.3, npm 11.19.1 and local Chromium 156.0.8078.79. Reused valid installed packages with unchanged dependencies.

## Engineering checks

- M03-05a passed 31 focused Vitest cases across urinary, engine, pathways, presentations and timeline. Fixed duplicate semantic labels, the new section icon mapping and an overly broad fixture type during validation.
- M03-05b added encounter coverage. The first run passed 44 of 45. The generic branch fixture entered free text for an answered choice. It now selects a valid option. `node_modules/.bin/vitest run tests/urinary.test.ts tests/engine.test.ts tests/pathways.test.ts tests/presentations.test.ts tests/timeline.test.ts tests/encounter.test.ts` passed 45 of 45. Mapped nausea specifically to the OpenStax assessment passage and kept vomiting under NIDDK.
- `npm run check` passed type checking, lint, content validation, 172 tests in 26 files and a production build. The bank has 1,083 questions, 459 conditional prompts, 187 warning rules, 37 teaching topics and 117 references across 115 URLs. `npm audit --audit-level=high` found zero vulnerabilities.
- `npm run test:e2e -- -g "offline urinary" --max-failures=1` passed all four production cases. Full `npm run test:e2e` passed 98 of 98 both before and after the nausea citation correction. The final run took 3.5 minutes with one worker and no retries.

## English and Arabic evidence

[Urinary tests](../tests/urinary.test.ts) compare the same four fictional episodes in both languages. The [eight snapshots](../tests/__snapshots__/urinary.test.ts.snap) pair each factual statement with its episode and question keys. The reasoning snapshots show cited comparisons, supporting answers, counterpoints, context and gaps. Free text stays in its original language.

| Evidence | English | العربية |
|---|---|---|
| Long, standard and brief · episode 1, `voidPhase` | Pain was felt at the start of urination. | توقيت الألم مع بداية التبوّل. |
| Same reports · episode 2, `voidVolume` | Compared with usual, the amount per void was smaller. | كمية البول في كل مرّة مقارنة بالمعتاد كانت أقلّ. |
| Long · episode 4, `voidPain` | The patient denies pain or burning on urination during this episode. | بحسب الإفادة، لا يوجد ألم أو حرقة عند التبوّل خلال النوبة. |
| Reasoning · episode 1, `voidPain`, discharge as counterpoint, `dysuriaAlternatives` | Painful urination and possible causes | ألم التبوّل وأسبابه المحتملة |

- Separate onset, duration and recurrence evidence survives repeated symptoms. A definite out-of-order Arabic-digit month raises a timeline conflict. An approximate month remains qualified. Changing the shared procedure answer invalidates the procedure detail and both episode timing answers. Kidney, stone and procedure histories appear once. Zero, unknown, unsure, declined, not applicable, disagreement and explicit denial have distinct effects.
- All eight warning rules on each pathway were exercised, including each alternative, missing and split pairs, uncertain and negative corrections and independent triggers. A disputed safety answer returns to review. A fresh revision needs a fresh acknowledgement. Flank pain and feverishness in different episodes never support a joint comparison. Neither frequency nor a small void establishes reduced output.
- [Production browser cases](../tests/workspace.spec.ts) entered two dysuria episodes around separate frequency and urgency histories. On desktop and 360 × 800 mobile in both languages, keyboard activation followed amount per void from each factual format to frequency and the reasoning evidence to urgency. Changing urgency removed the dependent leakage statement. Warning links returned to inability to pass urine in the last episode and flank pain in the first. Correcting one preserved the other. Declined discharge supplied no factual assertion. Reversing pain removed its phase and preserved the independent onset.
- The same cases observed no external requests during startup, no requests after going offline, no console or page errors, empty local and session storage, IndexedDB, Cache Storage, service worker registrations and cookies. The fictional marker stayed out of the URL and title. Clearing removed the marker, episodes, warnings and output. This covers the tested browser paths only.
- Additional offline Playwright inspection at 1280 and 360 px checked keyboard focus, RTL, a possible-pregnancy warning with ongoing symptoms and the owner-supplied excerpt label in references and reasoning. At both widths in both languages, the references view distinguished all four supplied excerpts from the four accessed sources and displayed the eight warning explanations. No horizontal overflow. At 360 px the sticky warning partly covered the scrolled section heading, and the expanded citation heading wrapped mid-word. The focused question, warning and reference were readable. Physical devices and assistive technology remain untested.

The Cloud network denied the NHS request with HTTP 403. The network policy prevented adding the four sites. [The evidence register](CLINICAL_CONTENT.md#m03-05-urinary-histories) distinguishes the four owner-supplied passages from four original sections checked in publisher repositories. Independent full-page checks for the supplied material, clinical and Arabic review, and Saudi escalation criteria remain pending. No patient data or clinical approval.

# BUG-01 Not Applicable coverage

Verified public `ibrahem0alhaj/Notibra`, HTTPS origin, default branch and matching remote HEAD and main. The clean Cloud checkout was at `4275e1b`. M04-02 [#25](https://github.com/ibrahem0alhaj/Notibra/pull/25) merged at `a1ec619` with passing [PR CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50451620404) and [main CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50451666244). The backlog update [#26](https://github.com/ibrahem0alhaj/Notibra/pull/26) merged with passing [PR CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50452079808) and [main CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50452179937). Branched `codex/bug-01-not-applicable` from that main commit, `aa2af9ccf56e55993fe13b8f00b7203c0dc21259`.

## Reproduction and result

In the production build, add two fictional chest pain episodes. Answer **Yes** to current chest pain in Entry 1 to keep an independent warning active. Leave nausea unanswered in both. Change only Entry 2 in Review of systems. The same counts appeared in English and Arabic.

| Entry 2 nausea | Documentation | Associated symptoms across both (Entry 2 alone) | Safety review | Gaps | Nausea in clarification and unassessed safety lists |
|---|---|---|---|---|---|
| Both unasked, before and after fix | 3/100 | 0/16 (0/8) | 1/24 | 97 | Both entries |
| Not applicable, observed on main | 3/100 | 0/16 (0/8) | 1/24 | 97 | Both entries |
| Not applicable, expected and verified after fix | 4/100 | 1/16 (1/8) | 2/24 | 96 | Entry 1 only |
| No, then Not applicable again, after fix | 4/100 | 1/16 (1/8) | 2/24 | 96 | Entry 1 only |
| Cleared to Not asked, after fix | 3/100 | 0/16 (0/8) | 1/24 | 97 | Both entries |

On main, the missing list itself showed **Entry 2 · Nausea · Not applicable** / **الإدخال ٢ · الغثيان · لا ينطبق**. The correction keeps that status in Review of systems. **Entry 1 · Nausea · Not asked** / **الإدخال ١ · الغثيان · لم يُسأل** remains a gap. Only **No** / **لا** produces a denial. Switching back removes it. Marked sweating is outside Review of systems, so its Not applicable answer now links back from Documentation. The current chest pain warning persisted. A second warning appeared with an affirmative nausea answer and disappeared when its evidence changed. Warning and sentence links returned to the correct questions and episodes.

## Verification

- On Node 24.22.3 with the existing locked dependencies, `npm run check` passed type checking, lint, content validation (1,029 questions, 432 branches, 181 warnings), 161 Vitest tests across 25 files and the production build. `npm audit --audit-level=high` found zero vulnerabilities.
- Both new encounter tests failed on main's coverage calculation. After the fix, 17 existing assertions still expected Not applicable in gaps, including safety and teaching. Updated those checks to require exclusion while retaining the other status checks. Corrected the new test to recognize both existing Arabic denial phrases. The three factual formats retain the same sentences and evidence as the unanswered case when nausea is Not applicable. Shared answers count once. Disputed accounts and stale answers still need review.
- The first focused Playwright launch found the reproduction server still on port 4173. Stopped that server. All four focused runs passed. The full `npm run test:e2e` passed 94 production Chromium 156 tests in 3.6 minutes, 47 on desktop and 47 on emulated mobile.
- Inspected production Review captures in English and Arabic RTL at 1280 × 720 and 360 × 800. The loaded app worked offline with keyboard navigation, visible warnings and no horizontal page overflow. No requests, console activity or page errors occurred during the tested interactions. Clearing the session removed both episodes and the warning. Browser storage, cookies, caches and service worker registrations were empty.
- At 125% text on both widths, set current chest pain to Yes in Entry 1 and Not applicable in Entry 2. Acknowledging the first warning and switching languages in either direction preserved the warning, acknowledgement and second episode's status. The review link opened Entry 2. Clearing restored just that gap. The page and status row fit at both widths.
- A separate Node check paired two fictional episodes of each of the 34 catalog complaints. It set all initially visible questions to Not applicable (2,548 episode entries and 1,318 shared entries across the cases). Coverage reached the original total with zero gaps or warnings. All four bilingual outputs matched the initial histories. Clearing restored the original gap, queue and safety lists. This check did not traverse every conditional branch.
- No changes to clinical content, references, warning rules or report wording. No new source retrieval. Independent clinical and bilingual review, physical devices and spoken screen reader testing remain open.

# M04-02 presentation editing and timeline · 2026-12-19

Verified public `ibrahem0alhaj/Notibra`, the HTTPS origin, default branch, remote HEAD and main. M06-02 [#24](https://github.com/ibrahem0alhaj/Notibra/pull/24) merged the clean checkout's `4275e1b` into `4f162442e27e8814393602804420027c75630dda`. I initially confused the passing [PR check](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50449503996) with the running main check. I removed the empty local branch before editing, verified [main CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50449615077) passed, fetched main again and recreated `codex/m04-02-presentation-timeline` at that SHA.

- Final `npm run check` passed type checking, lint, content validation (1,029 questions, 432 conditional prompts, 181 warning rules), all 159 Vitest tests in 25 files and the production build. `npm run test:e2e` passed all 90 cases in 3.4 minutes on Linux Chromium 156.0.8078.79, 45 at desktop width and 45 on emulated 360 px mobile. `npm audit --audit-level=high` reported zero vulnerabilities.
- Used Node 24.22.3 and the installed locked dependencies. No dependency changes. Initial tests caught two missing parent answers in a terminology fixture, missing pathway reference mappings for the general onset prompt and a test that omitted bidirectional isolation marks. TypeScript caught a duplicate validation block. Fixed each and reran the checks.
- Focused Chromium runs corrected assumptions about shared history order, Arabic denial wording and explicitly selecting an account again after a correction. Removed duplicate self-labels from linked events. Four of the first 90 regression cases failed on an ambiguous selector after adding edit buttons. The clarification test now names its button and still checks destination focus.
- All four English and Arabic formats retain the original eight snapshots. Changed flows cover manual drafts, retained and regenerated edits, withdrawn sections, terminology, independent output language, evidence navigation and separate teaching. Timeline checks include partial and approximate dates, explicit unknowns, source disagreement, invalid days, contradictory order, onset after the encounter, links, reassignment and corrections. The loaded app ran offline with fictional data. The new browser tests checked clearing, browser stores, requests and console activity.
- Inspected production English and Arabic captures, including RTL dark mode. At 125% text the desktop viewport cut into the focus outline on some controls. Added scroll margins and checked 31 keyboard stops per language at 360, 768 and 1280 px with a warning visible. All tested controls fit between navigation bars and no horizontal overflow was observed. A separate offline test on two chest pain episodes (English desktop and Arabic mobile) verified that only the relevant edit became stale, survived reordering and still linked to the correct revised onset.
- No new clinical recommendations. Reused the previously checked source sections and dates recorded in [CLINICAL_CONTENT](CLINICAL_CONTENT.md). No fresh external source retrieval. Human review remains necessary for free text, relative time, estimates, terminology and medical content. No physical-device, spoken screen reader, formal accessibility or installed offline reload checks. Exports remain with M04-03.

# M06-02 accessible body map · 2026-12-19

Started `codex/m06-02-body-map` from clean public main `cbff00f8241918b0e68d02b08c47b5316b30cfa4` after [#23](https://github.com/ibrahem0alhaj/Notibra/pull/23) merged and [main CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50444645689) passed.

- Node 24.22.3 with locked dependencies. The first unit run rejected generic practice references. The map now explicitly identifies the registered pain histories as examples. No checks were relaxed. The full `npm run check` passed, including 1,029 questions, 432 gates, 181 warning rules, 152 tests and the production build. `npm audit --audit-level=high` found zero vulnerabilities.
- All 82 production browser tests passed with `npm run test:e2e` on Chromium 156 on Linux (41 desktop, 41 mobile). Automated tests cover region toggles in both directions, patient sides, optional text, keyboard selection, evidence navigation, Arabic RTL, storage, revision replacement and removal of inactive spread. A separate repeated-headache check verified all three factual formats in both languages retained the three distinct source IDs.
- Additional checks covered Arabic dark mode with 125% text at 360, 768 and 1280 px without horizontal page overflow. At 360 px keyboard traversal exposed all 24 back-view checkboxes. The Arabic accessibility tree included the named group, selected view and checked region. With the loaded app offline, the Arabic spread evidence returned to the correct region without network requests.
- Fresh retrieval of external materials from NCBI, Open RN Pressbooks and MSD returned HTTP 403. No new clinical references or assertions were introduced. Physical devices, spoken screen reader output, formal accessibility and independent bilingual and clinical review remain open.

# UI-01 navigation focus · 2026-12-19

[PR #22](https://github.com/ibrahem0alhaj/Notibra/pull/22) merged at `bf0e65f32faf73a6be62f97068c6dc834dedfcd9`. [PR CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50442308265) and [main CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50442446458) timed out waiting for the mobile warning acknowledgement button. The first PR run also missed the desktop Back action. Started `codex/ui-01-navigation-focus` from that verified main commit to fix the failures.

Switching episodes scheduled question focus for the next animation frame. Moving focus to the warning before that frame sent Enter to the question and left review closed. Controlled frame timing reproduced this on desktop and 360 px mobile in English and Arabic and reproduced the missed Back action. The new regression test failed at both widths on the original build. Moving focus to the React layout effect preserved the next keyboard action. No changes to timeouts, retries, clinical logic or privacy controls.

- All 30 focused browser runs passed across three repetitions. Offline checks in both languages at both widths verified keyboard acknowledgement, focus on the correct episode, return to review and session clearing, with no requests or console output during the checks.
- `npm run check` passed on Node 24.22.3 with the existing locked dependencies, including 151 Vitest tests and the production build. `npm audit --audit-level=high` reported zero vulnerabilities.
- `npm run test:e2e` passed all 80 production Chromium tests in 2.6 minutes, 40 at 1280 × 720 and 40 at emulated 360 × 800. Both languages covered all four formats and evidence after a correction. Physical devices and assistive technology remain untested.

# UI-01 verification · 2026-12-19

Branched `codex/ui-01-cleanup` from public `ibrahem0alhaj/Notibra` at `a94edee5b1faee5f95316da18d106a921c01ef52` after [#21](https://github.com/ibrahem0alhaj/Notibra/pull/21) merged. HTTPS origin, remote HEAD and main agreed. The clean docs branch at `069a83a` had the same tree. [PR CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50440796978) failed on mobile and the first [main run](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50440856363) failed at both widths when the fictional age was missing from the presentation. Four local repetitions passed. The unchanged main rerun passed before branching. The browser test now waits for question focus and checks the typed value before checking the presentation. The cause of the intermittent CI failure remains unconfirmed.

Before editing, Chromium showed the case code, bilingual reminders and numbered complaint and warning labels, including all four formats. Inspected both languages on desktop and emulated 360 px mobile. Checked startup, date and question help, free-text entry, RTL, warning acknowledgement and reversal, and keyboard focus. With two chest pain entries, opened each format from the first entry and followed evidence to the second before and after a correction. Clinical reasoning remained separate.

- Reused verified dependencies on Node 24.22.3, npm 11.19.1, Playwright 1.62.1 and Chromium 156.0.8078.79. Focused Vitest and browser checks passed. Corrected TypeScript errors during development and removed duplicate timing and warning text found during inspection.
- `npm run check` passed typecheck, lint, content validation (1,027 questions, 432 branches, 181 warnings), 151 tests in 22 files and the production build. `npm audit --audit-level=high` reported zero vulnerabilities.
- The first full browser launch hit the local inspection server’s Vite lock. Stopped it and ran `npm run test:e2e` against the production build. All 78 tests passed in 2.5 minutes, 39 at 1280 × 720 and 39 at emulated 360 × 800. One desktop navigation to load took 130 ms.
- Additional offline checks at both widths in both languages covered references, mixed-direction durations, reordering, search, warning links and history, enlarged text at 125% and clearing. Observed no requests or console output during those interactions. No app-owned storage remained after clearing.

Fictional cases only. Independent clinical, bilingual, local protocol and privacy review remain open, along with physical devices, assistive technology and installed offline reload. See [release gates](SAFETY_PRIVACY.md). Cloud model, effort and speed settings were unverifiable and unchanged.

# M06-01 verification · 2026-12-19

Confirmed public ibrahem0alhaj/Notibra, HTTPS origin, default main and a clean Cloud checkout on `work` at 980a577. Fetched main and matched remote HEAD and main to `9c3ae4d5e258390dec73dd81ff53ca8496072f1c`. [PR #19](https://github.com/ibrahem0alhaj/Notibra/pull/19) merged M03-04 head `0a0c4705a1fb7e71e8cd790295228139f5167f13` as the second parent with an identical tree. Verified successful [PR CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50422909339) and [main CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50423069464) before branching `codex/m06-01-focused-interview`. Earlier evidence stands. Cloud confirmed. Exact model, effort and speed were unavailable for verification. No model or billing changes.

| Gate | Result |
|---|---|
| Environment | Node 24.22.3, npm 11.19.1, Git 2.56.1, Chromium 156.0.8078.79 and Playwright 1.62.1 |
| Focused checks | 17 pathway and dizziness Vitest tests passed. Both initial home browser checks passed |
| npm ci --prefer-offline | 168 packages installed. Only release version changed in lockfile |
| npm run check | Typecheck, lint, validation, 150 tests in 22 files with eight unchanged snapshots, and production build passed |
| Inventory | 34 dedicated adult drafts and fallback. 1,027 distinct bilingual questions, 432 conditional prompts and 181 warnings including 18 current pairs. Unchanged teaching and report templates |
| npm audit --audit-level=high | Zero vulnerabilities reported |

The six shortcuts use the initial adult pathways. Search covers the full catalog. Checked English and Arabic empty states, browse and collapse, less-common synonyms, ambiguous دوار, no match, custom entry and multiple complaints. The interview tests use the section picker to reach specific cards. Exclusion checks look for absent eligible options so an off-screen question cannot pass as an inactive branch.

Fixed a lint finding in step navigation. A focused RTL check found that the warning banner partly pushed Next below the desktop viewport. Kept the step controls sticky at both widths. The desktop test then passed. Checked keyboard focus, reduced motion, skip without recording an answer, return after a correction, episode switching, a partial number and enlarged text. One-handed entry uses emulated touch and target bounds. No physical-device or assistive-technology evaluation, installed offline reload, clinical approval or accessibility certification. See [review limits](SAFETY_PRIVACY.md).

All 74 Chromium tests passed against the built app at VM port 4173 in 10.3 minutes, 37 at 1280 × 720 and 37 at emulated 360 × 800. The desktop navigation timing entry measured 787 ms in one Cloud run. Verified both languages, all four formats, evidence, stale branches, warnings, multiple complaints, offline in-session use and clearing. Existing privacy probes found no case traffic, storage entries, cookies or console output. Reviewed screenshots and checked that the answer and navigation controls remained reachable with the Arabic warning open. The Cloud runtime differs from Actions. Verify the PR job separately against its eight-minute limit.

After reviewing the search screenshots, expanded a single result to the full row and announced the no-match message in place of a zero-count confirmation. Added a punctuation-only check. Repeated typecheck, lint, production build and both affected home browser tests successfully.

# M03-04a/b verification · 2026-12-19

Confirmed public ibrahem0alhaj/Notibra, both origin URLs and default main. Preserved clean Cloud branch `work` at 980a577. Remote HEAD and main were `115c7ca8f1a19b621be3cb820351221f16e846e3`. [#18](https://github.com/ibrahem0alhaj/Notibra/pull/18) merged codex/m04-01-presentations at 87fa8c4 with matching trees. Verified [PR CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50420419949) and [main CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50420592607) before branching codex/m03-04-neurology. Used the public Actions API for the main run missing from the connector. Reused earlier checkpoint evidence below.

| Gate | Result |
|---|---|
| Cloud tools | Node 24.22.3 LTS, npm 11.19.1, Git 2.56.1, Chromium 156.0.8078.79, Playwright 1.62.1 |
| Focused Vitest | M03-04a passed 25 tests, M03-04b passed 31 across dizziness, presentations, pathways and cardiac |
| npm ci --prefer-offline | Installed 168 packages. Lockfile release version only |
| npm run check | Typecheck, lint, validation, 150/150 Vitest tests in 22 files including eight unchanged bilingual snapshots, and production build passed |
| Inventory | 34 adult drafts plus fallback, 1,027 question IDs, 432 conditional prompts, 181 warnings including 18 current pairs. 33 educational comparisons across 57 topic and pathway combinations |
| npm run test:e2e | 68/68 passed in 5.0 minutes against the production build on VM port 4173. 34 at 1280 × 720 and 34 at emulated 360 × 800 |
| npm audit --audit-level=high | Zero vulnerabilities reported at check time |

Fixed missing navigation icons during typechecking. The first full check caught four assertions pinned to template v15 and a positional question still visible on uncertain spinning. Updated the assertions for v16 and required two explicit parent answers. A focused browser check used the same text as the permanent fictional practice label for its clearing marker. Replaced that marker with a unique string.

Fictional scenarios cover isolated and combined warnings, corrections and reversal, disputed accounts, active and stale evidence, timing conflicts, uncertainty, approximate intervals, shared headache history and separate headache, blackout and repeated episodes. Confirmed in English and Arabic that worsening on movement alone cannot activate the positional comparison. Teaching stays separate from all three narratives.

Inspected the production desktop timing section and 360 px RTL trigger section in Cloud Chromium. The new offline English and Arabic cases verified all four formats, evidence navigation to both episodes, warnings after navigation, correction and clearing. No horizontal page overflow, requests after going offline, console output, page errors, cookies or app storage entries were observed. Physical devices, installed offline reload, secure memory erasure, external preview access and independent review remain untested. See [clinical sources and limits](CLINICAL_CONTENT.md). Verify the PR workflow separately and recheck main after owner merge.

# M04-01 verification · 2026-12-18 to 2026-12-19

Verified public ibrahem0alhaj/Notibra and both origin URLs. Preserved clean Cloud branch `work` at 980a577. Git ref discovery initially returned HTTP 503. Protocol v0 confirmed remote HEAD and main at `20ed4e9015ee47e67b24aacecc952b0b0a46ccdc`. [#17](https://github.com/ibrahem0alhaj/Notibra/pull/17) merged codex/notibra-four-presentations at aeff421 with matching trees. Verified [PR CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50378017563) and [main CI](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50378242244) passed before creating codex/m04-01-presentations from that main. Reused [#16](https://github.com/ibrahem0alhaj/Notibra/pull/16) evidence at 8c884d0 ([PR](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50375489575), [main](https://github.com/ibrahem0alhaj/Notibra/actions/runs/50377227708)) and earlier records.

| Gate | Result |
|---|---|
| Cloud tools | Node 24.22.3 LTS, npm 11.19.1, Git 2.56.1, Chromium 156.0.8078.79, Playwright 1.62.1 |
| Focused | 20 existing tests, five presentation tests and four browser cases passed. Corrected three incompatible field and pathway mappings during authoring. Added validation for every teaching route. |
| npm ci --prefer-offline | 168 packages. Only release version changed in lockfile |
| npm run check | Typecheck, lint, content validation, 140/140 Vitest tests in 21 files, eight bilingual snapshots and production build passed |
| Inventory | 32 adult drafts plus fallback, 974 bilingual question IDs, 412 gates and 176 warnings including 18 current pairs. 29 teaching comparisons across 51 topic and pathway combinations |
| npm run test:e2e | 64/64 passed in 3.7 minutes, 32 each at 1280 × 720 and emulated 360 × 800 |
| npm audit --audit-level=high | Zero vulnerabilities reported at check time |

Fictional cases cover source revisions and episodes, relevant positives and negatives, zero, missing states, disputes, stale descendants, corrections, acknowledged warnings, reversals and exclusions. Tested teaching activation and removal across the routes. Checked four formats in English and Arabic, RTL, episode navigation, offline interaction, network, browser storage and clearing. No horizontal page overflow observed at either width.

Verified production rendering on Cloud port 3000 and direct listener access with the portal hostname. The launcher required write access for restart state. An unauthenticated external request returned 401. Signed-in external rendering, physical devices, installed offline reload, secure erasure and actual speaking times remain unverified. See [clinical limits](CLINICAL_CONTENT.md). Check this PR's GitHub workflow separately and recheck main after user merge.

# M03-03l–n verification · 2026-12-18

Confirmed public ibrahem0alhaj/Notibra with the GitHub connection. Both origin URLs were `https://github.com/ibrahem0alhaj/Notibra.git`. The clean Cloud checkout at /workspace/Notibra was on `work` at `980a5777d7deba09ff2d09e91c771ae0a315dfa0`. Fetched origin/main from a stale 11feca3. Before branching verified the merged PR metadata, parent SHAs, main ancestry, matching head and merge trees and successful pull_request and push workflows below. Rechecked symbolic remote HEAD and main at 980a577 and created `codex/m03-gi-jaundice-upper-pain` there. No earlier work was rewritten.

| Checkpoint | PR head and successful run | Main merge and successful run |
|---|---|---|
| [#9](https://github.com/ibrahem0alhaj/Notibra/pull/9) M03-02c | [6ac2e4c361acb4217073d3ca3026dc98eaeca5ce](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49112694981) | [6735353434c3be2d018ac471c231897634dbe132](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49114572068) |
| [#10](https://github.com/ibrahem0alhaj/Notibra/pull/10) codex/notibra-master-continuity, five documentation files only | [ca7a719ebc2be0567f52e23b1dfaf83ddcd40b0a](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49116837246) | [3989b6305fa0b83fd9619a1108d0c0b26565704f](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49117100425) |
| [#11](https://github.com/ibrahem0alhaj/Notibra/pull/11) codex/m03-gi-vomiting-haematemesis | [1569fc411100d1db69153d57b315a6fa9bc1b407](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49142493573) | [f20e3b40a319c3e1c879be7123bd91c6d1b97169](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49142859588) |
| [#12](https://github.com/ibrahem0alhaj/Notibra/pull/12) codex/m03-gi-stool-bleeding-diarrhoea | [3aa8b72b35b7a16ded10d7b128431243e41b1bea](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49145272734) | [5d68eb6ee74dbea26068ce38a540e6ca70f56d8a](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49166310587) |
| [#13](https://github.com/ibrahem0alhaj/Notibra/pull/13) codex/m03-gi-bowel-habit-distension | [9dc60107bc4108d62fe91a75eeb30256c21ec2c7](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49175745939) | [a42d1ef16582ada4e445805023313e6ea02f47a2](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49176233843) |
| [#14](https://github.com/ibrahem0alhaj/Notibra/pull/14) codex/m03-gi-swallowing-heartburn | [f5506850c3c4156f540f8086da22344bf101ae94](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49319410561) | [161321543d901583820aae7dbbd3c968b87737ec](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49319992710) |
| [#15](https://github.com/ibrahem0alhaj/Notibra/pull/15) codex/notibra-alternating-plan | [598e6a1bd8b321587e81553ec7c5d8b5d80a5a99](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49323843805) | [980a5777d7deba09ff2d09e91c771ae0a315dfa0](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49324322625) |

Confirmed 0.3.7 nausea, vomiting and possible haematemesis. Rechecked #12 (0.3.8) possible melaena, rectal bleeding, diarrhoea and the §23 fictional chronic diarrhoea and weight loss case, #13 (0.3.9) constipation, change in bowel habit and abdominal distension, and #14 (0.3.10, tree 7cfe650123cacfd8cd24566b2ed78a796582a77c) dysphagia, odynophagia, heartburn and independent chest and breathing evidence. Inspected the inventories, overlaps and reversals on main. #15 changed five documentation and instruction files only. The planning revision is merged. M04-01 is a separate task after this PR is reviewed and merged by the user. Verify the new PR head and workflow separately, then recheck main after merge.

| Gate | Result |
|---|---|
| Toolchain | Cloud, Node 24.22.3 LTS, npm 11.19.1, Git 2.56.1, Chromium 156.0.8078.79, Playwright 1.62.1 |
| `npm ci --prefer-offline` | 168 packages. Only project version changed in lockfile |
| M03-03l | Validation, 946 questions, 388 gates and 172 warnings. Corrected a test expectation for binary collateral wording. 68/68 across 11 focused suites |
| M03-03m/n | Added upperPain.test.ts. The existing gate sweep lacked activation of conjunctions. Extended the fixture and reran 73/73 across 12 suites. Added an additional zero-peak regression during review |
| `npm run check` | Passed strict TypeScript, zero-warning lint, content validation, 135/135 Vitest tests in 20 files and production build. App 284.71 kB, history 406.52 kB, references 153.03 kB before gzip |
| Inventory | 32 adult drafts plus fallback. 974 distinct bilingual question IDs, 412 gates and 176 warnings including 18 current pairs. 104 citations across 102 URLs |
| `npm run test:e2e` | 60/60 passed in 3.7 minutes with one worker, 30 each at 1280 × 720 and emulated 360 × 800 |
| `npm audit --audit-level=high` | Zero vulnerabilities reported at check time |

Fictional cases check eye versus skin uncertainty, observer attribution, exposure and procedure timing, shared disputes, independent episode details, stale reversals, duration, region corrections, spread versus migration, simultaneous sites, peak and current severity, chest, breathing and possible bleeding. A zero abdominal peak must never discredit independent current chest pain. Both languages check evidence IDs, gaps, attribution and exclusions. Automated results do not validate clinical content.

The first browser checks found the word jaundice in the complaint heading. Removed the parenthetical diagnostic term in both languages and kept the search aliases. A retry encountered the occupied test port. After release the four focused flows passed. Stopped an early full run for the zero-peak correction. The next run exposed an abdominal navigation timeout. Reused nausea questions had moved ahead of Pain profile. Stopped that run, restored the expected section order, put Colour history immediately after initial assessment for yellowing and repeated the complete checks. Node emitted a terminal colour flag warning.

Reviewed 24 captures from the focused runs and four additional production preview screens. Checked English and Arabic, RTL, 1280 × 720 and 360 × 800 layouts, width, focus, evidence navigation, linked chest and breathing triggers, corrections, warning independence and offline clearing. Only same-origin files loaded. No requests after font readiness, console output, page errors or fictional markers in URL or title in the new flows. Local and session storage, IndexedDB, Cache Storage, service workers and cookies empty before and after offline clear.

The preview launcher needed permission for its private restart setting. A proxied local request returned 503. Direct HTTP on the non-loopback interface with the configured host returned 200 and matched dist/index.html byte for byte. Verified the rendered v0.3.11 interview, alert, colour follow-up, 104 localised citations and 176 rules on the private listener. The hosted portal rejected unauthenticated access with 401. No authenticated external session, physical device, other browser engine, assistive technology, installed offline reload, persistence, export, secure erasure, independent privacy audit or clinical validation verified. See CLINICAL_CONTENT.md for reference gaps.

---

# M03-03i–k verification · 2026-12-14

Confirmed public ibrahem0alhaj/Notibra, default main and both origin URLs at `https://github.com/ibrahem0alhaj/Notibra.git`. Cloud opened on clean `work` at `f20e3b40a319c3e1c879be7123bd91c6d1b97169`. Fetched the stale origin/main from 11feca3. Verified these merged PRs, main ancestry, second parents, matching head and merge trees and all ten successful GitHub Actions runs before branching.

| Checkpoint | PR head and successful run | Main merge and successful run |
|---|---|---|
| [#9](https://github.com/ibrahem0alhaj/Notibra/pull/9) M03-02c | [6ac2e4c361acb4217073d3ca3026dc98eaeca5ce](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49112694981) | [6735353434c3be2d018ac471c231897634dbe132](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49114572068) |
| [#10](https://github.com/ibrahem0alhaj/Notibra/pull/10) codex/notibra-master-continuity, five documentation files only | [ca7a719ebc2be0567f52e23b1dfaf83ddcd40b0a](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49116837246) | [3989b6305fa0b83fd9619a1108d0c0b26565704f](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49117100425) |
| [#11](https://github.com/ibrahem0alhaj/Notibra/pull/11) codex/m03-gi-vomiting-haematemesis | [1569fc411100d1db69153d57b315a6fa9bc1b407](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49142493573) | [f20e3b40a319c3e1c879be7123bd91c6d1b97169](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49142859588) |
| [#12](https://github.com/ibrahem0alhaj/Notibra/pull/12) codex/m03-gi-stool-bleeding-diarrhoea | [3aa8b72b35b7a16ded10d7b128431243e41b1bea](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49145272734) | [5d68eb6ee74dbea26068ce38a540e6ca70f56d8a](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49166310587) |
| [#13](https://github.com/ibrahem0alhaj/Notibra/pull/13) codex/m03-gi-bowel-habit-distension | [9dc60107bc4108d62fe91a75eeb30256c21ec2c7](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49175745939) | [a42d1ef16582ada4e445805023313e6ea02f47a2](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49176233843) |

The #12 head and merge shared tree `9a23516de565491ed541e28b15d3a5b9c4e9abfd`. Confirmed 0.3.8 possible melaena, rectal bleeding and diarrhoea on main, including the seven-week fictional case with a collateral report of four kilograms lost. The #13 head and merge shared tree `f1aa8754fc07d6348f597b0ddf0a727a2146cb36`. Reviewed the 30-file change including version 0.3.9, adult constipation, change in bowel habit, distension, the updated inventory, fictional overlap and corrections. Confirmed remote HEAD and main at a42d1ef before creating `codex/m03-gi-swallowing-heartburn`. This report precedes the PR. Check its head and workflow separately and verify the main push workflow after user merge.

| Gate | Observed result |
|---|---|
| Cloud toolchain | Node 24.22.3 LTS, npm 11.19.1, Git 2.56.1, Playwright 1.62.1, Chromium 156.0.8078.79 |
| `npm ci --prefer-offline` | Installed 168 packages. Lockfile changes only the project version |
| M03-03i/j | Reused the existing `chestInfections` key after a duplicate was caught in validation. First focused run had one stale v12 expectation in bowelHabit. Updated template assertions to v13. 58/58 across swallowing, distension, bowelHabit, diarrhoea, stoolBleeding, haematemesis, emesis, engine and pathways. 884 questions, 362 gates and 163 warnings |
| M03-03k | Added heartburn to the group. 63/63 across ten suites, then 64/64 with the extra uncertain swallowing pain case. Four focused browser tests passed |
| `npm run check` | TypeScript, ESLint with zero warnings, content validation, 125/125 Vitest tests across 18 files and production build passed. Initial 124/124 before the extra test. The same production asset hashes served the browser suite and the final preview. |
| Final inventory | 31 bilingual adult drafts plus fallback. 917 distinct questions, 375 gates, 168 warnings including 18 current pairs and 97 citations across 95 URLs. Added 98 questions, 41 gates, 16 warnings and 12 citations |
| Production build | A 522.64 kB content chunk triggered a size warning. Splitting the reference and domain code into a second local asset removed the warning. History 379.12 kB, references 143.43 kB, app 284.37 kB before gzip |
| `npm run test:e2e` | 56/56 in 3.6 minutes with one worker. 28 tests each at 1280 × 720 and emulated 360 × 800. Node warned about conflicting terminal colour flags |
| `npm audit --audit-level=high` | Zero vulnerabilities reported |

Fictional engine cases checked tentative search matches, separate solid, liquid and tablet accounts, timing, oral changes, intake, regurgitation, attributed weight loss and site, severity conflicts and zero at last swallow. Verified shared immune and chest infection history, local timing, source disputes, missing and stale details, independent exertional and bleeding evidence, present versus earlier symptoms and reversible warnings. Both languages retain answer IDs and source attribution and exclude unsupported findings, diagnoses and causes.

Reviewed 20 screenshots from the four EN/AR desktop and mobile runs, including RTL, saliva alerts, intermittent symptoms, pain rating, meal details and the cross-episode warning. Checked width, focus and both evidence links, reversal with independent chest heaviness, report corrections and clearing. Only same-origin assets loaded. No further requests, console output, uncaught errors or fictional markers in the URL or title during the new flows. Empty cookies, local and session storage, IndexedDB, Cache Storage and service worker registrations before and after clearing the loaded app offline.

The private Cloud listener served the built index byte for byte with the configured host. Verified v0.3.10, 97 citations with localised rationales, 168 rules, linked chest burning and breathlessness evidence and reversal in all four layouts. An unauthenticated request to the portal returned HTTP 401. No authenticated external browser, physical-device, other engine, assistive technology, installed offline reload, saving, export, secure erasure, institutional privacy or clinical validation test. Wider §§23 and 34 gates remain open.

---

# M03-03f–h verification · 2026-12-14

Confirmed public ibrahem0alhaj/Notibra, default main and both origin URLs at `https://github.com/ibrahem0alhaj/Notibra.git`. Cloud opened on clean `work` at `f20e3b40a319c3e1c879be7123bd91c6d1b97169`. Fetched the stale origin/main from 11feca3. Verified these merged PRs, main ancestry, second parents, matching head and merge trees and all eight successful GitHub Actions runs before branching.

| Checkpoint | PR head and successful run | Main merge and successful run |
|---|---|---|
| [#9](https://github.com/ibrahem0alhaj/Notibra/pull/9) M03-02c | [6ac2e4c361acb4217073d3ca3026dc98eaeca5ce](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49112694981) | [6735353434c3be2d018ac471c231897634dbe132](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49114572068) |
| [#10](https://github.com/ibrahem0alhaj/Notibra/pull/10) codex/notibra-master-continuity, five documentation files only | [ca7a719ebc2be0567f52e23b1dfaf83ddcd40b0a](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49116837246) | [3989b6305fa0b83fd9619a1108d0c0b26565704f](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49117100425) |
| [#11](https://github.com/ibrahem0alhaj/Notibra/pull/11) codex/m03-gi-vomiting-haematemesis | [1569fc411100d1db69153d57b315a6fa9bc1b407](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49142493573) | [f20e3b40a319c3e1c879be7123bd91c6d1b97169](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49142859588) |
| [#12](https://github.com/ibrahem0alhaj/Notibra/pull/12) codex/m03-gi-stool-bleeding-diarrhoea | [3aa8b72b35b7a16ded10d7b128431243e41b1bea](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49145272734) | [5d68eb6ee74dbea26068ce38a540e6ca70f56d8a](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49166310587) |

The #12 head and merge shared tree `9a23516de565491ed541e28b15d3a5b9c4e9abfd`. Checked the 32-file change on main including version 0.3.8, possible melaena, rectal bleeding, diarrhoea, bilingual prompts, warnings, reporting, sources, documentation and tests. The fictional seven-week diarrhoea case with a collateral estimate of four kilograms lost remains in README and the test suite. Rechecked symbolic remote HEAD and main at 5d68eb6 and branched `codex/m03-gi-bowel-habit-distension` there. This report precedes the milestone PR. Check its head and workflow separately and verify the resulting main workflow after user merge.

| Gate | Observed result |
|---|---|
| Cloud toolchain | Node 24.22.3 LTS, npm 11.19.1, Git 2.56.1, Playwright 1.62.1, Chromium 156.0.8078.79 |
| `npm ci --prefer-offline` | 168 packages installed. Only the project version changed in the lockfile |
| M03-03f/g | Two question keys collided with existing sleep and respiratory keys. Assigned distinct IDs. Fixed a fictional fixture that supplied a boolean to a text medication field. 47/47 focused tests in bowelHabit, diarrhoea, stoolBleeding, haematemesis, emesis, engine and pathways. 796 questions, 324 gates, 147 warnings |
| M03-03h | A test tried to record details while patient and collateral accounts of earlier visible change disagreed. Asserted the conflict, then withdrew the denial before documenting details. 52/52 with distension added. Extended coverage for disputed habit evidence and current pain before the full run. Four focused browser flows passed |
| `npm run check` | Strict typecheck, lint with zero warnings, content validation, 114/114 Vitest tests across 16 files and production build passed |
| Final inventory | 28 dedicated bilingual adult drafts plus fallback. 819 distinct questions, 334 conditional prompts, 152 warning rules including 17 current pairs and 85 citations across 83 URLs. Added 67 questions, 25 gates, 17 rules and eight citations |
| `npm run test:e2e` | 52/52 against the production build on loopback port 4173 in 2.9 minutes. One worker, zero retries |
| `npm audit --audit-level=high` | Zero known vulnerabilities reported at check time |

Checked zero, last passage, effort, alternating and uniform accounts, sensitivity of leakage questions, earlier versus current changes and independent urgency triggers. Exercised shared risks and surgery, separate episode timing, stale descendants, conflict resolution, unknowns, completeness, evidence attribution, three new current combinations, corrections and exclusion of unsupported statements in both languages. See [clinical evidence and limitations](CLINICAL_CONTENT.md).

Inspected English and Arabic on 1280 × 720 desktop and emulated Pixel 7 at 360 × 800. Checked RTL, mixed text, mobile tabs, persistent warnings, both links in a current pair, report evidence, focus return and reversal. No horizontal overflow at sampled steps. Only local assets loaded. No requests, page errors or browser console messages from font readiness through offline clearing in the four new flows. Markers stayed out of the URL and title. Local and session storage, cookies, IndexedDB, Cache Storage and service worker registrations were empty at sampled points. Temporary screenshots stayed outside Git.

Node printed a terminal colour warning during Playwright runs. The private Cloud port returned the same index as the production build with the configured host. Checked v0.3.9, 85 references with bilingual rationales, 152 rules, the sensation and recurrence history, linked evidence and reversal on that listener in all four layouts. An unauthenticated portal request returned HTTP 401. No authenticated external session, physical device, cross-engine, assistive technology, installed offline reload, export, secure erasure, privacy compliance or clinical approval verification. Wider §§23 and 34 gates remain open.

---

# M03-03c–e verification · 2026-12-13

GitHub reported public ibrahem0alhaj/Notibra, default main. Origin fetch and push both pointed to `https://github.com/ibrahem0alhaj/Notibra.git`. Cloud started clean on `work` at `3989b6305fa0b83fd9619a1108d0c0b26565704f`. Fetched the stale tracking ref from 11feca3. Verified the three merged PRs, main ancestry, second parents and matching head and merge trees. Checked the six successful Actions runs before branching, including waiting for #11 on main.

| Checkpoint | PR head and successful run | Main merge and successful run |
|---|---|---|
| [#9](https://github.com/ibrahem0alhaj/Notibra/pull/9) M03-02c | [6ac2e4c361acb4217073d3ca3026dc98eaeca5ce](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49112694981) | [6735353434c3be2d018ac471c231897634dbe132](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49114572068) |
| [#10](https://github.com/ibrahem0alhaj/Notibra/pull/10) codex/notibra-master-continuity, five documentation files only | [ca7a719ebc2be0567f52e23b1dfaf83ddcd40b0a](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49116837246) | [3989b6305fa0b83fd9619a1108d0c0b26565704f](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49117100425) |
| [#11](https://github.com/ibrahem0alhaj/Notibra/pull/11) codex/m03-gi-vomiting-haematemesis | [1569fc411100d1db69153d57b315a6fa9bc1b407](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49142493573) | [f20e3b40a319c3e1c879be7123bd91c6d1b97169](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49142859588) |

For #11 the shared tree was `2e951c01176e734b05ea36864fdc6f3414e86936`. Checked the 29-file GI change on main, including 0.3.7, nausea, vomiting, possible haematemesis, bilingual prompts and report mappings, sources, warnings, tests and documentation. Rechecked symbolic remote HEAD and main at f20e3b4 and branched `codex/m03-gi-stool-bleeding-diarrhoea` there. These local results precede the new PR. Its head and eventual main merge need separate remote verification.

| Gate | Observed result |
|---|---|
| Cloud toolchain | Node 24.22.3 LTS, npm 11.19.1, Git 2.56.1 and Chromium 156.0.8078.79 |
| `npm ci --prefer-offline` | 168 packages installed. Project version only in the lockfile |
| M03-03c/d | A duplicate procedure timing key failed validation during authoring. Scoped the bowel key separately. Validation then passed with 710 questions, 295 gates and 130 warnings. 35/35 focused tests across stoolBleeding, haematemesis, emesis, engine and pathways |
| M03-03e | 40/40 with diarrhoea added. Extended the formed-only contradiction test to cover duration under uncertainty, then 41/41. Four focused browser flows passed |
| `npm run check` | Strict typecheck, lint with zero warnings, content validation, 102/102 Vitest tests across 14 files and production build passed |
| Final inventory | 25 dedicated bilingual adult drafts plus fallback. 752 unique questions, 309 gates, 135 warnings including 14 current pairs. Added 94 questions, 39 gates, 15 warnings and seven citation records |
| `npm run test:e2e` | 48/48 against the production build on loopback port 4173 in 2.9 minutes. One worker, no retries |
| `npm audit --audit-level=high` | Zero known vulnerabilities reported at check time |

Exercised English and Arabic search, prompts, completeness, uncertainty, distinct exposures and routes, shared versus episode evidence, current and earlier accounts, conflicts, stale answers and report provenance. Checked all four new current combinations, independent warning changes and reversal. Tested zero, five, six and invalid counts, duration bands and the fictional §23 seven-week history with an attributed weight estimate. Kept unreported clinical claims out of presentations. See [clinical sources and gaps](CLINICAL_CONTENT.md).

Inspected both languages on 1280 × 720 desktop and emulated Pixel 7 at 360 × 800. Checked RTL, mixed text, mobile tabs, persistent safety wording, two linked current answers, report evidence and focus return for recurrence and weight details. No horizontal overflow at sampled steps. Only local assets loaded. After fonts were ready through offline clearing, the four new flows had no requests, page errors or browser console messages. The marker stayed out of the URL and title. Local and session storage, cookies, IndexedDB, Cache Storage and service worker registrations were empty at checked points. Temporary screenshots remained outside Git.

Node printed a terminal colour warning during Playwright runs. Vite initially declined a second preview while the suite owned its project lock. Once the suite exited, the owner-only Cloud port served the expected production build for the configured host. Verified v0.3.8, 77 citation records with English and Arabic rationales, 135 warning entries and reversal from six to five in both languages. An unauthenticated portal request returned HTTP 401. No authenticated external session test. No physical device, cross-engine, assistive technology, installed offline reload, export, secure erasure, privacy compliance or clinical approval claim. Wider §§23 and 34 gates remain open.

---

# M03-03a/b verification · 2026-12-13

GitHub confirmed public ibrahem0alhaj/Notibra with main as default. Cloud started on clean `work` at 3989b63. The fetch and push URLs both pointed to that repository. Fetched the stale tracking ref from 11feca3 to 3989b63. Verified the two PRs against main, ancestry, second parents and identical head and merge trees. The #10 diff was documentation only. Verified successful Actions results for all four commits before branching.

| Checkpoint | PR head and successful workflow | Main merge and successful workflow |
|---|---|---|
| [#9](https://github.com/ibrahem0alhaj/Notibra/pull/9) M03-02c | [6ac2e4c](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49112694981) | [6735353](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49114572068) |
| [#10](https://github.com/ibrahem0alhaj/Notibra/pull/10) continuity | [ca7a719](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49116837246) | [3989b63](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49117100425) |

Rechecked remote HEAD and main at `3989b6305fa0b83fd9619a1108d0c0b26565704f` and created `codex/m03-gi-vomiting-haematemesis` there. These are branch results from Codex Cloud. The new PR and subsequent main push require separate checks.

| Gate | Observed result |
|---|---|
| Toolchain | Node 24.22.3 LTS, npm 11.19.1, Git 2.56.1 and Chromium 156.0.8078.79 |
| `npm ci --prefer-offline` | 168 packages installed. Only the project version changed in the lockfile |
| M03-03a focused | 22/22 in emesis, engine and pathways suites. Inventory then 623 questions, 254 gates, 113 draft warnings |
| M03-03b focused | 36/36 in those suites plus haematemesis and expectoration. After adding the structured appearance test, 37/37 across the five suites |
| `npm run check` | Strict typecheck, zero-warning lint, validation, 90/90 Vitest tests across 12 files and production build passed |
| Final inventory | 22 bilingual adult drafts plus fallback, 658 questions, 270 gates, 120 draft warnings including ten current pairs. Group added 91 questions, 41 gates, 18 warnings and nine citation records |
| `npm run test:e2e` | 44/44 on built app at 127.0.0.1 port 4173 in 2.5 minutes, one worker, no retries |
| `npm audit --audit-level=high` | Zero known vulnerabilities reported at check time |

The new suites cover ambiguous bilingual search, independent symptom reports, unavailable states, shared history and medication timing, conflicting accounts, reconfirmation, changing coverage, all routed warning alternatives and reversals, provenance and exclusions. Current abdominal pain can accompany reported current possible blood in one episode or another. Earlier possible blood cannot supply that current report. Under uncertainty an explicit description of red material, coffee-ground appearance or possible clots can independently prompt review. The full branch sweep remains active. No failing test or build gate. Node printed a terminal colour environment warning during Playwright runs. See [source access limits and review gaps](CLINICAL_CONTENT.md).

Inspected fictional interviews and report evidence at 1280 × 720 and emulated Pixel 7 at 360 × 800 in English and Arabic. Verified RTL, mixed-direction quotations, mobile tabs, persistent safety text, two linked current triggers, return to the recurrence question and withdrawal of dependent details on correction. No horizontal overflow at sampled steps. Temporary captures stayed outside Git. On the final private production preview checked the workspace, 70 local references with translated rationales, 120 warning entries and reversal of the appearance warning when the route is unknown, at both sizes and languages. The listener served the expected build for the configured hostname. The unauthenticated portal request returned HTTP 401.

In the four new production flows only loopback assets loaded. After fonts were ready through offline clear there were no requests, page errors or browser console messages. The marker stayed out of the title and URL. Local and session storage, cookies, IndexedDB, Cache Storage and service worker registrations were empty at checked points. Only the already loaded app was exercised offline. No physical device, other browser engine, assistive technology, installed offline reload, export, secure erasure, clinical validity or compliance claim. Wider §§23 and 34 gates remain open.

---

# M03-02c verification · 2026-12-13

GitHub confirmed public ibrahem0alhaj/Notibra, default branch main. Cloud started on a clean `work` at 881ae48. At first remote HEAD and main were faf383c with #8 open. Preliminary source work and testing used an isolated export of 4eb8065 without branching. Rechecked [PR #8](https://github.com/ibrahem0alhaj/Notibra/pull/8) after merge, verified main and remote HEAD at 648f8c3 with second parent and matching tree at 4eb8065, then verified successful [PR checks](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49110044114) and [main checks](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49112019878) before creating `codex/m03-snoring-sleep-breathing`. Results below are for the Cloud branch. Remote PR CI is separate.

| Gate | Outcome |
|---|---|
| Toolchain | Node 24.22.3, npm 11.19.1, Git 2.56.1, Chromium 156.0.8078.79 |
| `npm ci --prefer-offline` | Clean install, 168 packages. Only the project version changed in the lockfile |
| `npm run check` | Strict typecheck, zero-warning lint, content validation, 77/77 Vitest tests across ten files and production build passed |
| Inventory | 19 bilingual adult drafts and a fallback. 567 questions, 229 gates and 102 warnings. This batch adds 56 questions, 27 gates and six warnings |
| `npm run test:e2e` | 40/40 on the production build at 127.0.0.1 port 4173 in 2.8 minutes, one worker and zero retries |
| `npm audit --audit-level=high` | Zero known vulnerabilities reported at check time |

Ten tests in tests/sleepHistory.test.ts exercise bilingual search, uncertainty, conflicting accounts, student and direct observer restrictions, inactive evidence, shared risks, separate complaints, active completeness, all routed warnings and their reversals, and report inclusions and exclusions. An initial focused run caught a recovery prompt limited to snoring. Both histories now include that witness prompt. The existing global gate sweep also runs on the new content.

Inspected English and Arabic interview and evidence views at 1280 × 720 and 360 × 800. Checked RTL, quoted mixed-direction text, direct witness attribution, links back to source questions, mobile navigation and persistent warning wording. Separately exercised the production loudness and continuity choices on both viewports in both languages. The supervisor prompt required both explicit answers and withdrew on correction to intermittent snoring. Verified all 61 reference entries, translated rationales and six new rule descriptions in the local reference panel. No horizontal overflow observed at sampled steps. Captures stayed outside Git.

The four new flows in tests/workspace.spec.ts use fictional markers. They check the transition from supervisor review to immediate escalation and back across complaints, source links, cancellation of dependent statements, network, console, URL, title, browser stores and clear with networking disabled. Initial requests were loopback-only. No requests after font readiness, page errors or browser console messages during the sampled flows. Local and session storage, IndexedDB, Cache Storage, service worker registrations and cookies were empty at the checked points. No physical device, other browser engine, assistive technology, installed offline reload, export, compliance or secure-erasure claim. See [source limitations](CLINICAL_CONTENT.md) and [remaining scope](ROADMAP.md).

---

# M03-02b verification · 2026-12-13

GitHub confirmed public ibrahem0alhaj/Notibra. Cloud started clean on `work` at 881ae48. Fetched main and matched its tip to remote HEAD at faf383c. [PR #7](https://github.com/ibrahem0alhaj/Notibra/pull/7) was merged, its head 6cb878b was the second parent and both trees matched. Verified successful [PR checks](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49071532348) and [main checks](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49108302567) before creating `codex/m03-wheeze-pleuritic-pain`. The following are Cloud results on the new branch. Its PR workflow is separate.

| Gate | Outcome |
|---|---|
| Toolchain | Node 24.22.3, npm 11.19.1, Git 2.56.1 and Chromium 156.0.8078.79 |
| `npm ci --prefer-offline` | Clean install of 168 packages. Lockfile changes limited to the project version |
| `npm run check` | Typecheck, lint with zero warnings, content validation, 67/67 Vitest tests in nine files and production build passed |
| Inventory | 17 dedicated English and Arabic histories plus the fallback. 511 questions, 202 conditional prompts and 96 warnings. The batch adds 55 questions, 21 gates and 14 draft warnings |
| `npm run test:e2e` | 36/36 against the production bundle on 127.0.0.1 port 4173 in 2.2 minutes. One worker, zero retries |
| `npm audit --audit-level=high` | Zero known vulnerabilities reported at check time |

Eight tests in tests/breathingSymptoms.test.ts cover aliases and language mappings, missing states, source and scope, history versus current timing, disclosure of uncertainty, changing coverage, every routed warning and its reversal, conflicting severity, acknowledgements and evidence exclusions. The prior peak-zero conflict check named the abdominal key for any pain pathway other than chest. It now identifies the actual positive answer. Direct ongoing pain still prompts review. The all-gate sweep and earlier regression suites remain active.

Inspected desktop 1280 × 720 and Pixel 7 emulation at 360 × 800 in both languages. Checked the previous-sound comparison, pain with breathing, mixed-direction evidence, persistent alert and link back to the underlying question. The deep-breath field remained above the fixed mobile tabs. The associated questions now follow the deep inspiration prompt in the pain profile. No horizontal overflow at sampled steps. Captures stayed outside Git.

The four new production flows in tests/workspace.spec.ts requested only loopback assets. After font readiness through correction and offline clear, no requests, browser console messages or page errors were observed. The fictional marker stayed out of the title and URL. Local and session storage, IndexedDB, Cache Storage, service worker registrations and cookies were empty at the checked points. This is a sample in Chromium, without physical devices, other engines, installed offline reload, export or assistive technology checks. No secure-erasure, compliance or clinical validity claim. See [source limitations](CLINICAL_CONTENT.md) and [remaining scope](ROADMAP.md).

---

# M03-02a verification · 2026-12-13

GitHub confirmed public ibrahem0alhaj/Notibra and default branch main. Cloud started clean on `work` at 550a5b4 with an older tracking ref. Fetched main and verified HEAD at 881ae48, the [PR #6 merge](https://github.com/ibrahem0alhaj/Notibra/pull/6). Its second parent d0a0624 matched the PR head and had the same tree as the merge. The [PR workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49069036444) and [main workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49070216764) both passed before branching. Results below are for `codex/m03-sputum-haemoptysis` in Cloud. The new PR has its own CI run.

| Gate | Result |
|---|---|
| Toolchain | Node 24.22.3, npm 11.19.1, Git 2.56.1, Chromium 156.0.8078.79 |
| `npm ci --prefer-offline` | Clean install, 168 packages. Only the project version changed in the lockfile |
| `npm run check` | Strict typecheck, zero-warning lint, content validation, 59/59 Vitest tests in eight files and production build passed |
| Coverage | 15 dedicated English and Arabic histories and one fallback. 456 definitions, 181 gates and 82 warnings. This batch adds 52 definitions, 32 gates and 11 warnings |
| `npm run test:e2e` | 32/32 against the production bundle on 127.0.0.1 port 4173 in 52.5 s. One worker and no retries |
| `npm audit --audit-level=high` | Zero known vulnerabilities reported at check time |

The validator caught a reused leg history key during authoring. A separate key now keeps the haemoptysis question distinct. Eight tests in tests/expectoration.test.ts exercise uncertainty, shared and repeated histories, baseline, recurrence, contact and medicine timing, changing completeness, evidence, contradictory statements, all warning alternatives, reversal and acknowledgement. Earlier regression suites and the all-gate sweep passed.

Inspected English and Arabic captures of the baseline field, concurrent warning and presentation evidence at desktop 1280 × 720 and emulated mobile 360 × 800. The Arabic input sat against the fixed tabs. Increased mobile scroll padding, checked both languages again and added a geometry assertion. Section counts now stay on one line. No horizontal page overflow at sampled steps. Temporary screenshots stayed outside Git. An initial Vite chunk warning prompted a separate eager local history asset. The clean build emitted 233.60 kB history and 279.71 kB application scripts before gzip.

The four new flows in tests/workspace.spec.ts loaded loopback assets only. After font readiness through fictional input, correction and offline clear they observed no requests, browser console messages or page errors. The marker stayed out of the URL and title. Local and session storage, IndexedDB, Cache Storage, cookies and service worker registrations were empty at the checked points. These checks do not establish secure erasure, formal privacy compliance or clinical accuracy. No physical devices, other browser engines, assistive technology, installed offline reload or exports tested. See [source limitations](CLINICAL_CONTENT.md). Wider §§23 and 34 remain open.

---

# M03-01d verification · 2026-12-13

The public GitHub repository ibrahem0alhaj/Notibra had remote HEAD on main. The clean Cloud branch `work` at 550a5b4 and its stale local tracking ref were behind. Fetched main at e82cbf6, verified [merged PR #5](https://github.com/ibrahem0alhaj/Notibra/pull/5), its second parent 07e733e and identical tree. The [PR check](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49066557198) passed. The [main push check](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49068034917) finished successfully before branching. The results here are for `codex/m03-cyanosis` in Cloud. Verify its PR workflow separately.

| Gate | Observed result |
|---|---|
| Toolchain | Node 24.22.3, npm 11.19.1, Git 2.56.1, Chromium 156.0.8078.79 |
| `npm ci --prefer-offline` | Clean install of 168 packages. Lockfile change limited to project version |
| `npm run check` | Strict typecheck, zero-warning lint, validation, 51/51 Vitest tests in seven files and production build passed |
| Inventory | 13 dedicated bilingual adult histories, one fallback, 404 definitions, 149 gates, 71 draft warnings. M03-01d adds 44 definitions, 18 gates and 10 alerts |
| `npm run test:e2e` | 28/28 Chromium tests passed against the built app on loopback port 4173 in 45.1 s, one worker, zero retries |
| `npm audit --audit-level=high` | Zero known vulnerabilities reported at check time |

The earlier suites and all-gate sweep passed. Seven tests in tests/cyanosis.test.ts cover bilingual search and prompts, unavailable states, disputed and collateral accounts, changes in completeness, shared history versus episode timing, concurrent and individual warning evidence, all alternatives and reversals, acknowledgements and report exclusions. See [clinical limitations](CLINICAL_CONTENT.md).

Inspected English and Arabic Chromium captures at 1280 × 720 and 360 × 800 (Pixel 7 emulation). The first mobile captures showed the fixed tabs partly covering the focused timing input. Added mobile scroll padding, rechecked both captures and added a bounding-box regression. Checked warning visibility, observer availability, report direction and clickable collateral evidence. No horizontal overflow at the measured steps. Temporary captures stayed outside Git.

The four new flows used only loopback assets. From font readiness through fictional input, review, correction and offline clear they observed no requests, console messages or page errors. The witness marker stayed out of the URL and title. Local and session storage, IndexedDB, Cache Storage, cookies and service worker registrations were empty at the checked points. No physical device, other browser engine, assistive technology, installed offline reload, export, formal privacy audit or clinical validation. Wider §§23 and 34 remain open.

---

# M03-01c verification · 2026-12-13

The Cloud checkout started clean on `work`. GitHub identified public ibrahem0alhaj/Notibra, default branch main. The local tracking ref was stale. Fetched main and verified local HEAD, remote HEAD and main at 550a5b4. Confirmed [PR #4](https://github.com/ibrahem0alhaj/Notibra/pull/4) merged, second parent 8228f23 and identical tree, [PR workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49042801269) and [main push workflow](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49043908115) successful before branching. Results below apply to `codex/m03-claudication-exercise` in Cloud. Verify remote CI separately.

| Gate | Observed result |
|---|---|
| Toolchain | Node 24.22.3, npm 11.19.1, Git 2.56.1, Chromium 156.0.8078.79 |
| `npm ci --prefer-offline` | 168 packages installed cleanly. Lockfile changes limited to project version |
| `npm run check` | Strict typecheck, zero-warning lint, validation, 44/44 Vitest tests in six files and production build passed |
| Content inventory | 12 dedicated bilingual histories, one fallback, 360 definitions, 131 gates, 61 draft warnings. The batch adds 73 definitions, 35 gates and 10 warnings |
| `npm run test:e2e` | 24/24 production Chromium tests passed with one worker and zero retries in 39.8 s. Temporary loopback preview on port 4173 |
| `npm audit --audit-level=high` | Zero known vulnerabilities reported at check time |

The initial typecheck exposed a missing icon in the section map. Added the Daily function entry. Focused Vitest and Playwright checks passed. The full run includes earlier milestones, the all-branch sweep, and tests/exertional.test.ts for episode boundaries, shared history, changing completeness, unavailable answers, zero and invalid distances, rest and recovery branches, warning alternatives and acknowledgements, conflicts and sentence provenance. A final refinement added a direct question about chest symptoms during swelling and tested both alternatives before the clean run.

Inspected production captures at 1280 × 720 and 360 × 800 (Pixel 7 emulation) in English and Arabic. Checked warning visibility, first symptoms at 120 m, stopping distances of 850 m previously and 220 m now in another episode, direction, and clickable report evidence. The bilingual flows tested corrections and navigation back to the right episode. No horizontal page overflow at measured steps. Captures stayed outside the repository.

Both languages loaded loopback assets only. After fonts were ready the new flows observed no requests, console messages or page errors during fictional entry, review, correction or offline clear. The probe stayed out of the URL and title. Local and session storage, IndexedDB, Cache Storage, cookies and service worker registrations were empty before and after clear. Existing reload and isolation tests passed. No physical device, other browser engine, assistive technology, installed offline reload, export, formal security audit or clinical validation. Wider §§23 and 34 remain open.

---

# M03-01b verification · 2026-12-13

The private checkout was clean but behind on `work` at f23e372. Remote HEAD and fetched main matched 27ccd3c. Confirmed [merged M03-01a PR #3](https://github.com/ibrahem0alhaj/Notibra/pull/3), identical tree to 956e80b, successful [PR checks](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49040652903) and [main push checks](https://github.com/ibrahem0alhaj/Notibra/actions/runs/49040886537). The following results apply to `codex/m03-orthopnoea-oedema` in Cloud. Verify the PR head workflow separately on GitHub.

| Gate | Observed result |
|---|---|
| Environment | Node 24.22.3, npm 11.19.1, Git 2.56.1, Chromium 156.0.8078.79 |
| `npm ci --prefer-offline` | Clean install of 168 packages. Only the project version changed in the lockfile |
| `npm run check` | Strict typecheck, zero-warning lint, content validation, 37/37 Vitest tests across five files and production build passed |
| `npm run validate:content` | 287 distinct bilingual definitions, 96 conditional prompts and 51 draft warnings. M03-01b adds 55 definitions, 27 conditions and 13 warnings |
| `npm run test:e2e` | 20/20 passed on a temporary loopback production preview at port 4173, desktop and Pixel 7 emulation at 360 × 800, one worker and zero retries. One desktop navigation-to-load sample was 436 ms |
| `npm audit --audit-level=high` | Zero known vulnerabilities reported at check time |

The new Vitest fixtures exercise both independent breathing branches, missing and declined inputs, zero and invalid pillow counts, changes between affected sides, asymmetry, fluctuation, stale evidence and source conflicts. They check bilingual inclusions, exclusions, completeness, shared history, each routed alert alternative, concurrent evidence and acknowledgement revisions. The earlier all-branch sweep and M01 through M03-01a cases still run.

During focused browser testing the English test tried to add a complaint while on Presentation and timed out on both widths. Returned to Interview before using Add complaint and reran both successfully. Inspected production Chromium captures in English and Arabic at 1280 × 720 and 360 × 800, including independent prompt language, positional history, swelling side and timing, warning visibility, evidence and report screens. Checked keyboard and enlarged tablet regressions in the full suite. No horizontal page overflow on the measured views.

In the Arabic swelling and orthopnoea flow only loopback assets loaded. After fonts were ready, no requests, console messages or page errors were observed through fictional entry, cross-episode navigation, reversal, report and offline clear. The probe stayed out of the URL and title. Local storage, session storage, IndexedDB, Cache Storage, cookies and service worker registrations were empty before and after clear. The existing reload and new-session checks passed. Captures and temporary source material stayed outside Git.

No physical device, other browser engine, assistive technology, installed offline reload, export, formal security audit or clinical approval was tested. The [source register](CLINICAL_CONTENT.md) describes clinical gaps. Wider §§23 and 34 gates remain open.

---

# M03-01a verification · 2026-12-13

Private main at f23e372 matched clean work HEAD and the merge of [M02 PR #2](https://github.com/ibrahem0alhaj/Notibra/pull/2). Its tree matched b739cea. The [M02 PR run](https://github.com/ibrahem0alhaj/Notibra/actions/runs/48983140617) and [main push run](https://github.com/ibrahem0alhaj/Notibra/actions/runs/48983396714) succeeded. The following results are for the M03-01a branch in Cloud. Check remote CI for its final head separately.

| Gate | Observed result |
|---|---|
| Environment | Node 24.22.3, npm 11.19.1, Git 2.56.1, Chromium 156.0.8078.79 |
| `npm ci --prefer-offline` | 168 packages, no dependency changes |
| `npm run check` | Strict typecheck, zero-warning lint, content validation, 30/30 Vitest and production build passed |
| `npm run validate:content` | 232 distinct bilingual questions, 69 conditional prompts, 38 draft alerts. M03-01a adds 62 definitions, 29 gates and 13 alerts |
| `npm run test:e2e` | 16/16 passed on the production build at 127.0.0.1 port 4173, desktop and emulated 360 × 800 Chromium, one worker, zero retries. One loopback desktop load sample was 292 ms |
| `npm audit --audit-level=high` | Zero known vulnerabilities reported at check time |

The original fixtures remain. New tests in cardiac.test.ts cover all warning alternatives, threshold and denial semantics, patient and collateral disagreements, active source IDs, confirmation after edits, separate episodes, split/merge, conditional coverage and missing answers. The branch sweep includes the new definitions. The first full run after adding age to syncope safety coverage failed one queue-order assertion. The episode queue now gives complaint questions priority over equally ranked shared questions, consistent with the combined queue. All gates subsequently passed.

Production walkthroughs exercised search, exertion, ongoing palpitations, a second possible blackout, shared family evidence, gap and report links, witness availability, recovery edits, Arabic direction and English prompts. Inspected screenshots at 1440 × 960 and 360 × 800. No horizontal page overflow on inspected screens. Combined a repeated current/persistent phrase and checked both evidence links in tests. Separately checked the age 66 denial banner and return navigation after an edit removed the witness section at both widths.

On the fictional Arabic witness path, assets loaded from loopback. After fonts were ready, no requests, console messages or page errors were observed through data entry, report, reversal and offline clear. URL and title excluded the marker. Cookies, local/session storage, IndexedDB, Cache Storage and service worker registrations were empty before and after clear. Existing reload and second-session isolation checks passed.

No real device, other browser engine, assistive technology, formal security audit, export, offline installation or clinical validation. §§23 and 34 remain open beyond tested scope. Review [clinical limits](CLINICAL_CONTENT.md) before interpreting any warning.

---

# M02 verification · 2026-12-12

Cloud VM with Node 24.22.3, npm 11.19.1, Git 2.56.1 and Chromium 156.0.8078.79. All cases are fictional. The private checkout started on clean M01 head 22b845a. The fetched main merge dda1e0a contains that head, with no tree difference. [Main Actions run](https://github.com/ibrahem0alhaj/Notibra/actions/runs/48980487507) succeeded for the base. Check the M02 PR head and its own Actions run separately.

| Gate | Result |
|---|---|
| npm ci --prefer-offline | Clean install of 168 packages. No dependency changes. |
| npm run check | Strict typecheck, ESLint with zero warnings, content validation, 21/21 Vitest and production Vite build passed. |
| npm run validate:content | 170 unique bilingual question IDs, 40 conditional prompts and 25 warning rules. Per-pathway inventory and reference IDs printed. |
| npm run test:e2e | 12/12 passed in production preview on loopback port 4173, one worker with zero retries. Desktop Chromium and Pixel 7 emulation at 360 × 800. |
| npm audit --audit-level=high | Registry returned zero known vulnerabilities at check time. |

Engine fixtures cover §23 scenarios 1–4 and 10 in part. Tests exercise all gates, all warning triggers and reversals, explicit negatives, unknown states and zero, source disagreement, stable episode order and duration text, same-source merge collisions, split transfer, stale descendants, priority, one shared smoking history, active-only report evidence in both languages and independent session memory. See tests/engine.test.ts, encounter.test.ts and pathways.test.ts.

Production browser exercises cover all six paths, editing and returning to linked evidence, current chest pain plus current breathlessness, independent alarms, acknowledgement without clearance, split and merge, source selection, conflicting answers, EN/AR direction, dark theme, keyboard navigation and tablet overflow at 125% root size. Reviewed production captures at 1440 × 960 and 360 × 800 in Cloud. One desktop loopback navigation measured 235 ms using PerformanceNavigationTiming. This is a single sample.

Privacy probes observed same-origin static loading, no requests or console messages on the tested answer/report and multi-complaint clear paths, empty cookies, local and session storage, IndexedDB and Cache Storage. The synthetic marker stayed out of the title and URL. The loaded session worked while offline. Clear and reload discarded encounter data. No installed offline reload, persistence, manual edits, export, real devices, other engines, screen reader or formal accessibility/security audit. No clinical validity is inferred.

## Corrected during M02

- Moved the reusable duration question out of chest-only content following a fallback regression. Removed an unused builder import.
- Scoped the Arabic presentation test to tab navigation to avoid matching a section name.
- Clearing the mounted case initially re-requested the local logo without data. Bundled the header graphic and retained the zero-request assertion.
- A one-question wheeze section interrupted the cough-to-sputum flow and timed out the new walkthrough. Moved wheeze into associated symptoms and reran both viewports.
- The compact selector now puts the episode number first and uses a shorter add label. See CLINICAL_CONTENT.md for unavailable sources and review boundaries.

---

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
