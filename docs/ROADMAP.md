# Product roadmap

Section 0A of the root specification governs sequencing. All §§1–35 remain in scope. The original inventories, including every item in §§4–6 and 9, are the minimum accepted scope. Targets of 20–30 substantive early pathways, then 100+ pathways and 2,000+ useful questions are aspirations. No deadline, quota or implied approval.

| Milestone and sections | Engineering status | Required work |
|---|---|---|
| M01 · §§0–4, 6, 8, 12–13, 16, 18, 20–22, 26–34 | Tested vertical slice | One complaint in UI, adult chest-pain interview, live gaps, warnings, provenance, independent EN/AR settings, RTL, theme, memory clear, Cloud scripts. All medical content draft. |
| M02 · §§1–4, 6, 8–12, 27–30 | Implemented initial scope, clinical review pending | Shared context, sources, manual order and reported timing, split/merge, disagreement review, joint queue, coverage, warning history and five additional adult pathways. Broader chronology and histories continue below. |
| M03 · §§4–8, 21–22, 29–30 | In progress. Four adult cardiovascular batches and the first dedicated respiratory expansion implemented | Complete expanded SOCRATES/OPQRST, multi-select and custom descriptors, prior tests/therapy and all symptom-specific histories. Build the complete inventory below with evidence and differential teaching. |
| M04 · §§11, 13, 28, 32 | Partial | One factual report today. Add editable approximate timeline, validation and all seven outputs (brief, standard, long, clerking, one-liner, problems, separate reasoning), stale edit diffs, controlled terminology, paragraph/list, selection, privacy-confirmed copy, print, PDF and DOCX including RTL. |
| M05 · §§2, 9–10, 15, 29–30 | Partial | Expand PMH, surgery, procedures, medicines including adherence, allergy vs intolerance, family tree, social and occupational risks, ICE, full deduplicated ROS and specific bulk negatives. Add chronic disease modules, conditional reproductive, development, immunization, psychiatric, cognitive and functional histories. Referenced BMI, pack-years, alcohol, obstetric notation, gestation, functional classes and only eligible validated scores. |
| M06 · §§7, 14, 16–21, 28–32 | Partial | Guided, fast, comprehensive, scripted OSCE and confirmation-only free documentation, explanations, differentials with competing evidence and consultant rehearsal. Bilingual medical/simple/Saudi and paired wording, body map with list alternative, full mobile and accessibility polish, PWA offline assets and safe updates. |
| M06 continued · §§19–20, 31–32 | Mostly not started | Undo/redo, ask later, shortcuts, global search, pins, favourites, time, zoom, focus, units, abbreviations, ordering, user templates/pathways, multiple and duplicate cases, lock/privacy screen, encrypted opt-in saving/autosave, import/export and clear-all. No silent persistence. |
| M07 · §§22–26, 29–35 | Not started | Integrated audit across all ten §23 cases and expanded §34 gates, including calculations, OSCE, accessibility, exports, privacy and speed. Remediate blockers, document coverage, prepare fictional-only candidate. Continue unfinished batches after M07. Clinical release blocked pending independent reviews. |

## Required inventory beyond the slice

Fifteen dedicated adult drafts are listed in CLINICAL_CONTENT.md. M03-01a covers palpitations and a possible blackout in the syncope pathway. A witness branch does not complete the neurological loss-of-consciousness or seizure pathways. M03-01b adds orthopnoea and peripheral oedema. M03-01c adds claudication and reduced exercise tolerance. M03-01d adds reported cyanosis. M03-02a adds sputum and haemoptysis. All nine §5 cardiovascular topics and four of eight respiratory topics have adult drafts. They share one dyspnoea pathway. Depth, independent review and differential teaching remain open. Dedicated fatigue and sleep-related breathing histories are still pending. Associated prompts alone do not count as dedicated pathways.

| §5 system | Dedicated adult drafts | Remaining dedicated histories or extensions |
|---|---|---|
| Cardiovascular | Chest pain, palpitations, syncope, dyspnoea, orthopnoea, peripheral oedema, claudication, reported cyanosis, reduced exercise tolerance | Expand associated histories and review warning thresholds, chronology and overlapping evidence |
| Respiratory | Cough, dyspnoea (same pathway as above), sputum, haemoptysis | M03-02b proposed next for wheeze and pleuritic pain. Then snoring and sleep-related breathing symptoms |
| Gastrointestinal | Abdominal pain | Deeper location-specific histories, nausea, vomiting, haematemesis, melaena, rectal bleeding, diarrhoea, constipation, dysphagia, odynophagia, heartburn, jaundice, distension, bowel habit changes |
| Neurology | Headache | Dizziness, vertigo, seizures, broader loss of consciousness, weakness, numbness, tremor, gait, memory, speech, visual symptoms, altered mental status |
| Renal and GU | — | Dysuria, haematuria, frequency, urgency, nocturia, retention, incontinence, flank pain, reduced output, polyuria, frothy urine |
| Endocrine | — | Weight gain and loss, heat and cold intolerance, thirst, excessive urination, increased appetite, fatigue, neck swelling, sweating, menstrual changes |
| MSK and rheumatology | — | Joint pain and swelling, morning stiffness, back pain, muscle weakness and pain, restricted movement, skin findings, Raynaud phenomenon, oral ulcers |
| Haematology and oncology | — | Bruising, bleeding, fatigue, pallor, lymphadenopathy, night sweats, unintentional weight loss, recurrent infections |
| Infection | Fever | Chills, rigors, travel, exposures, contacts, vaccination, animals, food and water |
| Psychiatry | — | Depression, anxiety, panic, hallucinations, delusions, mania, sleep, substance use, behaviour, self-harm and suicide history, functional impact |

Also retain surgery, emergency care, paediatrics, obstetrics, gynaecology, dermatology, ENT, ophthalmology, orthopaedics and geriatrics. Include rash/pruritus, wounds, hearing, nasal and visual symptoms, eye pain, neck masses, trauma, limb swelling, breast and reproductive presentations, pregnancy/postpartum, growth, feeding, falls, frailty, cognition, function and safeguarding. Include immunosuppression, cancer therapy, anticoagulation, chronic disease, perioperative and exposure modifiers. Model relevant anatomy and consent without demographic assumptions. Every module requires its own reference register, review status, branches, safety coverage, mappings and fictional regression cases.
