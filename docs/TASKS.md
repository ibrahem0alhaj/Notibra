# Work register

M03-01c · Start from verified public main 550a5b4 (merged #4) on codex/m03-claudication-exercise. Check primary passages, add adult exertional leg and activity histories, test concurrent evidence, reversals and report exclusions, inspect EN/AR production flows and privacy, run clean gates and review the branch diff.

M03-01b · Start from private main 27ccd3c (merged #3) on codex/m03-orthopnoea-oedema. Inspect source passages, add the two adult histories, test overlap, warning reversals, gaps and factual reports, inspect EN/AR screens and privacy, then run clean gates and review the branch diff.

M03-01 · First batch on codex/m03-palpitations-syncope from verified private main f23e372 (merged #2). Check sources, add the two adult pathways with shared history and separate event evidence, exercise reversals and report exclusions, then run clean gates and inspect EN/AR production flows and privacy. Leave later inventory in ROADMAP.

M02 plan from verified main dda1e0a (merged #1, includes 22b845a) on codex/m02-concurrent-history. First implement source-aware episode operations and a unified review, then shared history, safety memory and gap navigation. Exercise the P0 flows before adding referenced symptom batches. Finish with production checks, documentation, diff review and a private branch PR.

M01 plan executed in §0A order. Verify private base, establish locked toolchain, build engine and content, connect the workspace and narrative, exercise production Chromium, review diff and save the checkpoint. See TEST_REPORT.md for evidence. Clinical review is independent of software status.

| ID · priority | Depends on | Specification | Acceptance | Engineering / evidence | Clinical review |
|---|---|---|---|---|---|
| M01-01 P0 | Private main | 0A, 26, 33 | Reproducible Cloud setup, checks, build and CI definition | Tested in VM, remote CI tracked separately | N/A |
| M01-02 P0 | 01 | 6, 21, 27 | Typed facts, scoped reuse, tri-state evaluation, stale reconfirmation | Tested, engine.test.ts | Pending |
| M01-03 P0 | 02 | 4, 8, 12, 22, 29–30 | Adult chest pathway, exertional children, reasons, gaps and warning reversals | Tested, validation and Vitest | Sources inspected in part, no clinician |
| M01-04 P0 | 02–03 | 13, 16, 18, 20, 28, 31–32 | Clickable factual report, phone/desktop EN/AR, clear and no transmission | Tested, workspace.spec.ts | Pending clinical and bilingual review |
| M02-01 P0 | M01 | 2–3, 6, 27 | Expose concurrent complaints. Separate severity across instances, one shared smoking history, split/merge with conflict review, preserve source and time | Implemented. encounter.test.ts and workspace.spec.ts cover duplication, manual order, transfer, merge review, source and revision | Pending |
| M02-02 P0 | M02-01 | 8–12, 27, 30 | Cross-section histories, priorities, stale facts and warning acknowledgement log. Conflicts never export as confirmed | Implemented for the six pathways. encounter.test.ts, pathways.test.ts and workspace.spec.ts cover gaps, stale branches, joint warning, log and report exclusions. Full ROS remains M05 | Pending |
| M02-03 P1 | M02-02 | 4–6, 23, 29 | Add dyspnoea and cough/fever, then abdominal pain and headache with references, branches, warning and narrative tests | Implemented five draft pathways in two batches. See CLINICAL_CONTENT.md, engine.test.ts, pathways.test.ts and workspace.spec.ts | Source passages checked, independent review pending |
| M03-01 P1 | M02 | 4–8, 22–23, 27–34 | Track and test every pathway in ROADMAP, meaningful coverage per module | In progress. First three adult cardiovascular batches implemented. Remaining inventory in ROADMAP | Source and review status per batch |
| M03-01a P1 | M02 | 4–8, 22, 27–30, 34 | Palpitations and syncope with separate episode evidence, shared risk, witness and recovery routing, bilingual warnings, completeness, exclusions | cardiac.test.ts, engine.test.ts and workspace.spec.ts. Five sources documented in CLINICAL_CONTENT | Draft, independent clinician and bilingual review pending |
| M03-01b P1 | M03-01a | 4–8, 22, 27–30, 34 | Orthopnoea and peripheral oedema with positional, nocturnal, distribution and timing branches, shared history, dyspnoea overlap, reversible warnings, gaps and report exclusions | Implemented. fluidHistory.test.ts, engine.test.ts, workspace.spec.ts and TEST_REPORT. Six new sources and two rechecks in CLINICAL_CONTENT | Draft. Clinical, Saudi protocol and bilingual review pending |
| M03-01c P1 | M03-01b | 4–8, 22–23, 27–34 | Adult claudication and reduced exercise tolerance. Separate onset and stopping distances, baseline and current ability, rest pain and recovery. Verify urgent changes, overlap, shared risk, evidence and bilingual exclusions | Implemented. exertional.test.ts, engine.test.ts, workspace.spec.ts and TEST_REPORT. Six new references in CLINICAL_CONTENT | Draft. Independent specialty, bilingual and Saudi protocol review pending |
| M03-01d P1 | M03-01c | 4–8, 22–23, 27–34 | Proposed next. Adult reported cyanosis. Check sources for sites, timing, baseline colour, observer, visibility across skin tones, exposures, urgent changes and breathing overlap. Test uncertain and conflicting accounts, warnings and report exclusions | Unstarted. Existing colour prompts only. Continue respiratory inventory in ROADMAP afterward | Pending |
| M04-01 P1 | M02 | 11, 13, 28 | Seven traceable formats, timeline and local export fixtures | Partial narrative only | Pending |
| M05-01 P1 | M02 | 9–10, 15, 30 | Full histories, specialties and referenced calculators with boundary cases | Partial history | Pending |
| M06-01 P1 | M02–05 | 7, 14, 16–21, 31–32 | Accessible bilingual modes, offline, map, privacy and productivity gates | Partial UI | Pending |
| M07-01 P0 | Prior scope | 22–26, 34–35 | Integrated audits, outstanding work and independent review dossier | Unstarted | Blocked for real use |
