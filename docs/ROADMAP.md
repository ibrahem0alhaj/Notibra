# Product roadmap

Use [master §0A](../Notibra_Master_Prompt_FINAL.txt) for standing rules, [TASKS](TASKS.md#milestones-and-evidence) for status and acceptance, and [HANDOVER](HANDOVER.md) for the next action. This roadmap sets delivery order and retains unfinished scope. Each task has its own review boundary.

## Delivery order

Initial adult GI coverage (#16), the four bilingual formats (#18) and initial dizziness and vertigo histories (#19) preceded **M06-01**, the focused interview and mobile design, now complete (#20). Independent clinical review remains open.

1. **UI-01 · UI cleanup only** under §18. The [workflow update](https://github.com/ibrahem0alhaj/Notibra/pull/21) merged and main CI passed on rerun. UI-01 merged in #22. Its [navigation focus fix](TEST_REPORT.md) merged in #23 and main CI passed.
2. **M06-02 · Accessible body map** under §§4 and 32. Front and back views, patient-side labels, symptom origin and spread, and an equivalent keyboard-accessible list. Merged in [#24](https://github.com/ibrahem0alhaj/Notibra/pull/24) and main CI passed.
3. **M04-02 · Presentation editing and timeline** under §§11, 13, 28 and 32. Merged in [#25](https://github.com/ibrahem0alhaj/Notibra/pull/25). See the [verification record](TEST_REPORT.md). Exports have their own task.
4. **[BUG-01 · Not Applicable coverage](TASKS.md#bug-01-not-applicable)** [merged in #27](https://github.com/ibrahem0alhaj/Notibra/pull/27). PR and main CI passed.
5. **[M03-05 · Adult dysuria, frequency and urgency](TEST_REPORT.md#m03-05-urinary-histories)** merged in [#28](https://github.com/ibrahem0alhaj/Notibra/pull/28). PR and main CI passed.
6. **[SUM-01 · Summary quality](TASKS.md#sum-01-summary-quality)** merged in [#29](https://github.com/ibrahem0alhaj/Notibra/pull/29). PR and main CI passed. See the [format comparisons](TEST_REPORT.md#sum-01-bilingual-summary-quality).
7. **[M03-06 · Endocrine histories](TEST_REPORT.md#m03-06-endocrine-histories)** merged in [#30](https://github.com/ibrahem0alhaj/Notibra/pull/30). PR and main CI passed. Weight loss, gain, urine volume and thirst include the fictional §23 case and checks for shared history and separate episodes.
8. **[AR-01 · Arabic quality](TASKS.md#ar-01-arabic-quality)** merged in [#31](https://github.com/ibrahem0alhaj/Notibra/pull/31). PR and main CI passed. See [wording and RTL evidence](TEST_REPORT.md#ar-01-arabic-quality) and [remaining review](CLINICAL_CONTENT.md#ar-01-arabic-quality).
9. **[M03-07 · Adult joint histories](TEST_REPORT.md#m03-07-joint-histories)** merged in [#32](https://github.com/ibrahem0alhaj/Notibra/pull/32). PR and main CI passed. Two batches cover pain, swelling and morning stiffness, including §23 case 7.
10. **[UI-02 · Interview and body map](TASKS.md#ui-02-interview-and-body-map)** merged in [#33](https://github.com/ibrahem0alhaj/Notibra/pull/33) at `835fcf2`. PR and main CI passed. See [bilingual interview, review and map checks](TEST_REPORT.md#ui-02-interview-and-body-map).
11. **[M03-07c/d · Adult back pain, muscle weakness and muscle pain](TEST_REPORT.md#back-and-muscle-histories)** merged in [#34](https://github.com/ibrahem0alhaj/Notibra/pull/34) at `a939509`. PR and main CI passed.
12. **[M03-07e–g · Restricted movement, skin manifestations, Raynaud phenomenon and oral ulcers](TEST_REPORT.md#m03-07e-to-g)** merged in [#35](https://github.com/ibrahem0alhaj/Notibra/pull/35) at `f8c4cb7`. PR and main CI passed.
13. **[M03-08a/b · Adult easy bruising and bleeding](TEST_REPORT.md#m03-08-bruising-and-bleeding)** merged in [#36](https://github.com/ibrahem0alhaj/Notibra/pull/36). [PR and main CI passed](TEST_REPORT.md#m03-08-fatigue-and-pallor).
14. **[M03-08c/d · Adult fatigue and pallor](TEST_REPORT.md#m03-08-fatigue-and-pallor)** merged in [#37](https://github.com/ibrahem0alhaj/Notibra/pull/37). [PR and main CI passed](TEST_REPORT.md#m03-08-lymphadenopathy-and-night-sweats).
15. **[M03-08e/f · Adult lymphadenopathy and night sweats](TEST_REPORT.md#m03-08-lymphadenopathy-and-night-sweats)** merged in [#38](https://github.com/ibrahem0alhaj/Notibra/pull/38). [PR and main CI passed](TEST_REPORT.md#m03-08-unintentional-weight-loss-and-recurrent-infections).
16. **[M03-08g/h · Adult oncology review of unintentional weight loss and recurrent infections](TEST_REPORT.md#m03-08-unintentional-weight-loss-and-recurrent-infections)** [merged in #39](https://github.com/ibrahem0alhaj/Notibra/pull/39). [PR and main CI passed](TEST_REPORT.md#m03-09-chills-and-rigors).
17. **[M03-09a/b · Adult chills and rigors](TEST_REPORT.md#m03-09-chills-and-rigors)** awaits owner review.
18. **M03-09c–e · Adult travel, exposure and contact histories** follows owner merge of M03-09a/b and verification of PR and latest main CI. Preserve fever, chills, rigors and the [remaining inventory](#required-inventory-beyond-the-slice), including extensions from earlier systems.

## Deferred scope

Keep these deliverables visible across milestones. They do not change the order above. Clinical safeguards, privacy, accessibility and no runtime AI apply throughout.

| Area | Work to retain |
|---|---|
| M01–02 · Foundation and concurrent histories | Protect the [verified slices](TASKS.md#earlier-checkpoints), shared context, sources, manual order, separate episodes, split and merge, disagreement review, gaps, provenance and warning history. |
| M03 · §§4–8, 21–22, 29–30 | Complete expanded SOCRATES/OPQRST, multi-select and custom descriptors, prior tests and therapy, symptom-specific histories, evidence and differential teaching. The initial 20–30 pathway target was reached. Long-term targets in §0A do not block features. |
| M04-03 · Local exports, §§13, 28, 31–32 | Selection, paragraph/list options, privacy preview, confirmed copy, print, PDF and DOCX. Check Arabic pagination, provenance, exclusions and confidential handling. |
| M05 · §§2, 9–10, 15, 29–30 | Expand PMH, surgery, procedures, medicines including adherence, allergy vs intolerance, family tree, social and occupational risks, ICE, full deduplicated ROS and specific bulk negatives. Add chronic disease modules, conditional reproductive, development, immunization, psychiatric, cognitive and functional histories. Referenced BMI, pack-years, alcohol, obstetric notation, gestation, functional classes and only eligible validated clinical scores. |
| M06-03 · Consultant preparation, §§7, 14, 30 | Referenced teaching questions, explanations and differentials with competing evidence. Keep educational answers out of factual records. |
| M06-04 · Modes, language and productivity, §§16–19, 28–32 | Guided, Fast Ward, Comprehensive and confirmation-only Free Documentation. Medical, simple, Saudi and paired bilingual wording, mobile and accessibility polish, undo/redo, ask later, shortcuts, global search, pins, favourites, timer, zoom, focus, units, abbreviations, ordering and custom templates/pathways. |
| M06-04 · Case storage, offline operation and privacy, §§19–21, 31–32 | Multiple and duplicate fictional cases, session isolation, lock/privacy screen, encrypted opt-in saving and autosave, import/export and clear-all. No silent persistence. Local PWA assets, installed offline reload and safe updates. |
| M07 · Integrated audits, §§22–26, 29–35 | All ten fictional §23 cases and §34 gates, including clinical content, calculations, safety, accessibility, bilingual output, exports, privacy, offline behavior and performance. Fix blockers, document gaps, retain unfinished batches and prepare the review dossier. Real use remains blocked pending independent clinical, bilingual, institutional, legal and privacy review. |

## Required inventory beyond the slice

The full clinical inventories in §§4–6 and 9 are minimum scope. See [clinical content](CLINICAL_CONTENT.md) for the 60 dedicated adult drafts and [earlier checkpoints](TASKS.md#earlier-checkpoints) for batch history. All nine cardiovascular, eight respiratory and 14 GI topics have initial adult coverage. Dyspnoea is shared. Right upper quadrant and epigastric histories are part of abdominal pain. The syncope witness branch leaves neurological loss of consciousness and seizures open. Fatigue and weight loss each have one adult pathway across systems. A dedicated psychiatric sleep history remains pending. Associated prompts alone do not count as dedicated pathways. Depth, differential teaching and independent review remain open.

| §5 system | Dedicated adult drafts | Remaining dedicated histories or extensions |
|---|---|---|
| Cardiovascular | Chest pain, palpitations, syncope, dyspnoea, orthopnoea, peripheral oedema, claudication, reported cyanosis, reduced exercise tolerance | Expand associated histories and review warning thresholds, chronology and overlapping evidence |
| Respiratory | Cough, dyspnoea (same pathway as above), sputum, haemoptysis, wheeze, pleuritic pain, snoring, sleep-related breathing symptoms | Deeper airway, sleep and thoracic histories, risk and urgency review |
| Gastrointestinal | Abdominal pain, nausea, vomiting, possible haematemesis, possible melaena, rectal bleeding, diarrhoea, constipation, change in bowel habit, abdominal distension, dysphagia, odynophagia, heartburn, jaundice (reported yellowing only) | Deepen every other abdominal location including left upper quadrant, periumbilical, lateral, lower quadrants, suprapubic, pelvic, diffuse and migrating pain. Retain broader pain descriptors, prior care, exposure and risk histories, timing, special populations and review of all overlaps |
| Neurology | Headache, dizziness, vertigo | Deepen all three histories. Seizures, broader loss of consciousness, weakness, numbness, tremor, gait, memory, speech, visual symptoms, altered mental status |
| Renal and GU | Dysuria, urinary frequency, urinary urgency, urine volume change (shared with endocrine) | Haematuria, nocturia, retention, incontinence, flank pain, reduced output, frothy urine and deeper renal assessment of high output |
| Endocrine | Weight loss, weight gain, urine volume change, thirst and drinking, fatigue | Heat and cold intolerance, increased appetite, neck swelling, sweating, menstrual changes and deeper endocrine evaluation of these drafts |
| MSK and rheumatology | Joint pain, joint swelling, morning stiffness, back pain, muscle weakness, muscle pain, restricted joint movement, skin manifestations, Raynaud phenomenon (reported digital colour changes), oral ulcers | Deepen joint-specific histories, pain descriptors, trauma, spinal risk factors, lesion and exposure history, vascular features and medication history. Review urgency and timing |
| Haematology and oncology | Easy bruising, bleeding, fatigue, pallor, lymphadenopathy, night sweats, unintentional weight loss, recurrent infections | Deeper systemic symptom histories, differential teaching and independent specialty review |
| Infection | Fever, chills, rigors | Travel, exposures, contacts, vaccination, animals, food and water |
| Psychiatry | — | Depression, anxiety, panic, hallucinations, delusions, mania, sleep, substance use, behaviour, self-harm and suicide history, functional impact |

Also retain surgery, emergency care, paediatrics, obstetrics, gynaecology, dermatology, ENT, ophthalmology, orthopaedics and geriatrics. Include rash/pruritus, wounds, hearing, nasal and visual symptoms, eye pain, neck masses, trauma, limb swelling, breast and reproductive presentations, pregnancy/postpartum, growth, feeding, falls, frailty, cognition, function and safeguarding. Include immunosuppression, cancer therapy, anticoagulation, chronic disease, perioperative and exposure modifiers. Model relevant anatomy and consent without demographic assumptions. Every module requires its own reference register, review status, branches, safety coverage, mappings and fictional regression cases.
