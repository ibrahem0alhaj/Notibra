# Product roadmap

Section 0A of the root specification governs sequencing. All §§1–35 remain in scope. The original inventories, including every item in §§4–6 and 9, are the minimum accepted scope. Targets of 20–30 substantive early pathways, then 100+ pathways and 2,000+ useful questions are aspirations. No deadline, quota or implied approval.

| Milestone and sections | Engineering status | Required work |
|---|---|---|
| M01 · §§0–4, 6, 8, 12–13, 16, 18, 20–22, 26–34 | Tested vertical slice | One complaint in UI, adult chest-pain interview, live gaps, warnings, provenance, independent EN/AR settings, RTL, theme, memory clear, Cloud scripts. All medical content draft. |
| M02 · §§1–4, 6, 8–12, 27–30 | Implemented initial scope, clinical review pending | Shared context, sources, manual order and reported timing, split/merge, disagreement review, joint queue, coverage, warning history and five additional adult pathways. Broader chronology and histories continue below. |
| M03 · §§4–8, 21–22, 29–30 | In progress. Four adult cardiovascular batches, three respiratory expansions, ten GI batches and the first two neurology batches implemented | Complete expanded SOCRATES/OPQRST, multi-select and custom descriptors, prior tests/therapy and all symptom-specific histories. Build the complete inventory below with evidence and differential teaching. |
| M04 · §§11, 13, 28, 32 | Partial | M04-01 implements four bilingual formats with evidence links and selected sourced teaching. Broader differential coverage and clinical review remain open. M04-02 adds editing, approximate timeline, validation, stale edit diffs, controlled terminology, paragraph/list, selection, privacy-confirmed copy, print, PDF and DOCX including RTL. |
| M05 · §§2, 9–10, 15, 29–30 | Partial | Expand PMH, surgery, procedures, medicines including adherence, allergy vs intolerance, family tree, social and occupational risks, ICE, full deduplicated ROS and specific bulk negatives. Add chronic disease modules, conditional reproductive, development, immunization, psychiatric, cognitive and functional histories. Referenced BMI, pack-years, alcohol, obstetric notation, gestation, functional classes and only eligible validated scores. |
| M06 · §§7, 14, 16–21, 28–32 | Partial. Compact complaint search and one-question entry implemented | Guided, fast, comprehensive, scripted OSCE and confirmation-only free documentation, explanations, differentials with competing evidence and consultant rehearsal. Bilingual medical/simple/Saudi and paired wording, body map with list alternative, full mobile and accessibility polish, PWA offline assets and safe updates. |
| M06 continued · §§19–20, 31–32 | Mostly not started | Undo/redo, ask later, shortcuts, global search, pins, favourites, time, zoom, focus, units, abbreviations, ordering, user templates/pathways, multiple and duplicate cases, lock/privacy screen, encrypted opt-in saving/autosave, import/export and clear-all. No silent persistence. |
| M07 · §§22–26, 29–35 | Not started | Integrated audit across all ten §23 cases and expanded §34 gates, including calculations, OSCE, accessibility, exports, privacy and speed. Remediate blockers, document coverage, prepare fictional-only candidate. Continue unfinished batches after M07. Clinical release blocked pending independent reviews. |

## Alternating delivery order

Follow §0A in the master plan. PR #16 completed initial GI topic coverage. PR #18 added the four presentations. PR #19 added dizziness and vertigo. M06-01 implements focused interview and mobile navigation. After its merge and passing CI, continue with M03-05 renal and genitourinary histories. Track unfinished work even when the next task belongs to another milestone. The question targets do not gate feature work.

1. M03-03l–n · Initial adult GI coverage implemented, independent review pending
2. M04-01 · Brief Case Presentation, Standard Consultant Presentation, Comprehensive Long Case and a separate educational Clinical Reasoning Summary
3. M03-04 · Neurology, beginning with dizziness and vertigo while protecting headache and blackout histories
4. M06-01 · Focused interview and mobile design
5. M03-05 · Renal and genitourinary histories
6. M06-02 · Interactive anatomical map
7. M03-06 · Endocrine histories
8. M04-02 · Editing, timeline and local exports
9. M03-07 onward · Further specialty histories
10. M06-03 · OSCE and consultant preparation

Continue alternating the remaining histories with M04, M05 and M06 work. Complete the integrated M07 audits and retain all outstanding scope after them.

## Required inventory beyond the slice

Thirty-four dedicated adult drafts are listed in CLINICAL_CONTENT.md. M03-04a/b adds dizziness and vertigo with shared warning questions and separate postural and positional histories. M03-01a covers palpitations and a possible blackout in the syncope pathway. A witness branch does not complete the neurological loss-of-consciousness or seizure pathways. M03-01b adds orthopnoea and peripheral oedema. M03-01c adds claudication and reduced exercise tolerance. M03-01d adds reported cyanosis. M03-02a adds sputum and haemoptysis. M03-02b adds wheeze and pleuritic pain. M03-02c adds snoring and breathing during sleep. M03-03a adds nausea and vomiting. M03-03b adds possible blood in vomit. M03-03c/d adds possible melaena and rectal bleeding. M03-03e adds diarrhoea, including a fictional §23 chronic course with weight loss. M03-03f/g adds constipation and change in bowel habit. M03-03h adds abdominal distension with separate sensation and visible change histories. M03-03i/j separates difficulty and pain with swallowing. M03-03k adds heartburn with independent chest and breathing questions. The dedicated weight-loss pathway remains outstanding. M03-03l adds a reported yellowing history. M03-03m/n deepens right upper quadrant and epigastric pain within abdominal pain. All 14 GI topics have initial adult drafts. The two location branches are counted within the existing abdominal pathway. All nine §5 cardiovascular topics and all eight respiratory topics have adult drafts. They share one dyspnoea pathway. Depth, independent review and differential teaching remain open. Dedicated fatigue and psychiatric sleep histories are still pending. Associated prompts alone do not count as dedicated pathways.

| §5 system | Dedicated adult drafts | Remaining dedicated histories or extensions |
|---|---|---|
| Cardiovascular | Chest pain, palpitations, syncope, dyspnoea, orthopnoea, peripheral oedema, claudication, reported cyanosis, reduced exercise tolerance | Expand associated histories and review warning thresholds, chronology and overlapping evidence |
| Respiratory | Cough, dyspnoea (same pathway as above), sputum, haemoptysis, wheeze, pleuritic pain, snoring, sleep-related breathing symptoms | Deeper airway, sleep and thoracic histories, risk and urgency review |
| Gastrointestinal | Abdominal pain, nausea, vomiting, possible haematemesis, possible melaena, rectal bleeding, diarrhoea, constipation, change in bowel habit, abdominal distension, dysphagia, odynophagia, heartburn, jaundice (reported yellowing only) | Deepen every other abdominal location including left upper quadrant, periumbilical, lateral, lower quadrants, suprapubic, pelvic, diffuse and migrating pain. Retain broader pain descriptors, prior care, exposure and risk histories, timing, special populations and review of all overlaps |
| Neurology | Headache, dizziness, vertigo | Deepen all three histories. Seizures, broader loss of consciousness, weakness, numbness, tremor, gait, memory, speech, visual symptoms, altered mental status |
| Renal and GU | — | Dysuria, haematuria, frequency, urgency, nocturia, retention, incontinence, flank pain, reduced output, polyuria, frothy urine |
| Endocrine | — | Weight gain and loss, heat and cold intolerance, thirst, excessive urination, increased appetite, fatigue, neck swelling, sweating, menstrual changes |
| MSK and rheumatology | — | Joint pain and swelling, morning stiffness, back pain, muscle weakness and pain, restricted movement, skin findings, Raynaud phenomenon, oral ulcers |
| Haematology and oncology | — | Bruising, bleeding, fatigue, pallor, lymphadenopathy, night sweats, unintentional weight loss, recurrent infections |
| Infection | Fever | Chills, rigors, travel, exposures, contacts, vaccination, animals, food and water |
| Psychiatry | — | Depression, anxiety, panic, hallucinations, delusions, mania, sleep, substance use, behaviour, self-harm and suicide history, functional impact |

Also retain surgery, emergency care, paediatrics, obstetrics, gynaecology, dermatology, ENT, ophthalmology, orthopaedics and geriatrics. Include rash/pruritus, wounds, hearing, nasal and visual symptoms, eye pain, neck masses, trauma, limb swelling, breast and reproductive presentations, pregnancy/postpartum, growth, feeding, falls, frailty, cognition, function and safeguarding. Include immunosuppression, cancer therapy, anticoagulation, chronic disease, perioperative and exposure modifiers. Model relevant anatomy and consent without demographic assumptions. Every module requires its own reference register, review status, branches, safety coverage, mappings and fictional regression cases.
