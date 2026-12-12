# Content register · 0.3.0

**Fictional adult practice only. All content and translations remain unreviewed clinical drafts.** The checked-in bank has 232 distinct bilingual question IDs, 69 conditional prompts and 38 warning rules. Every question has an English and Arabic prompt, label and report mapping. The release has eight dedicated pathways and one generic fallback. No differential bank, validated score or completed specialty. The command `npm run validate:content` prints per-pathway question IDs and references, sections, gate IDs, warning predicates, sources and review state. Counts below overlap where a definition is reused by different complaints.

| Pathway | Episode questions | Conditional | Draft warnings | Focus |
|---|---:|---:|---:|---|
| Chest pain | 43 | 13 | 8 | M01 interview plus overall duration. Five risk questions are now shared. |
| Palpitations | 42 | 23 | 9 | Current symptoms, rhythm, exposures, recurrence, accompanying symptoms and possible blackout |
| Syncope / blackout | 34 | 23 | 9 | Circumstances, exertion, posture, prodrome, prior events, witness and recovery |
| Dyspnoea | 20 | 4 | 4 | Current and resting symptoms, activity limits, orthopnoea, pillows, nocturnal symptoms and associated features |
| Cough | 17 | 5 | 2 | Dry, productive and mixed patterns, sputum details, triggers, choking, medication and associated features |
| Fever | 17 | 4 | 3 | Measurement history, rigors, exposures, immune suppression and associated symptoms |
| Abdominal pain | 25 | 3 | 3 | Distribution, upper and lower follow-ups, character, transit, bleeding and optional private pregnancy question |
| Headache | 25 | 2 | 5 | Time to peak, changed pattern, neurologic, visual, systemic and sensory features |
| Unclassified | 4 | 0 | 0 | Original wording, onset, duration, course and other symptoms |
| Shared encounter | 55 | 13 | 0 standalone | Context, risk, medical, surgical, medicines, allergies, family, social and patient perspective |

The haemoptysis rule is reused in dyspnoea and cough. One additional rule spans chest pain and dyspnoea. The original 46 shared definitions remain available. Nine more are pathway-specific, including seven common to both new pathways. Each uses eight of those nine. The new pathways overlap on 23 episode definitions and five warning rules. Reuse does not imply identical symptoms, times or sources. Programme-wide counts exclude translations and duplicate uses. See tests/engine.test.ts for all gates and original warnings, tests/encounter.test.ts for source/episode operations, tests/pathways.test.ts for new warning and narrative fixtures, and tests/workspace.spec.ts for production workflows.

## M03-01 · adult palpitations and possible blackout

On 2026-12-13 (Riyadh) the five documents below returned HTTP 200 in Cloud. The listed passages were inspected and paraphrased. This brings the bank to 20 citation records across 19 documents. All 62 new definitions have a source for their subject. Prompt wording, branching, priority, combinations, translation and escalation text are local educational adaptations. The same 36 earlier definitions still use `practice`.

| Source and checked passages | Use and limits |
|---|---|
| [MSD Manual Professional, Palpitations](https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/palpitations), updated May 2026, Evaluation, History, Red flags and Suggestive Historical Findings table | Onset, termination, cadence, recurrence, exercise, substances, systemic symptoms and cardiac history. No rhythm diagnosis from subjective irregularity. |
| [NHS Heart palpitations](https://www.nhs.uk/symptoms/heart-palpitations/), reviewed 2026-03-17, sensations, causes and immediate action | Separate current persistent symptoms from an episode that ended. Record accompanying symptoms even when timing is uncertain. No UK contact instructions. |
| [NICE CG109](https://www.nice.org.uk/guidance/cg109/chapter/Recommendations), updated 2023-11-21, §§1.1.1.1–4, 1.1.2.1, 1.1.4.1–4, 1.2.2.1, 1.3.1.1, 1.3.2.1 | Adult subset. Before, during and after an event, witness and recovery detail, medicines, prior events, cardiac and family history. Distinguish during exercise from just after. Brief jerking alone cannot establish epilepsy. |
| [MSD Manual Professional, Syncope](https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/syncope), August 2024, Evaluation, History, Red flags and Interpretation of findings | Posture, time standing, preceding symptoms, recurrence, witness observations and recovery. No time cut-off for clustered episodes. |
| [NHS Fainting](https://www.nhs.uk/symptoms/fainting/), reviewed 2026-08-17, immediate action | Incomplete recovery, difficulty moving, shaking, cardiac symptoms and supine events. The history asks about one-sided weakness per CG109. |

### Draft rule map

| Rules | Required active facts | Evidence |
|---|---|---|
| persistentPalpitations | Current palpitations and an explicit report that they have not settled | NHS Heart palpitations |
| palAccompanying, palExercise | Pain, breathlessness, light-headedness or loss of consciousness around palpitations, or onset during exercise respectively | MSD Palpitations, NHS Heart palpitations for accompanying symptoms |
| palHistory | Family sudden death or recurrent fainting, or personal heart failure in the context of palpitations | MSD Palpitations, heart failure as a subset of significant heart disease |
| olderWithoutProdrome | Reported loss, age strictly over 65 and explicitly absent warning symptoms in this event | CG109 §1.1.4.2, a consideration for supervisor discussion |
| eventCardiac, eventPosition | Onset during exercise or new/unexplained breathlessness. Separately, lying down, chest pain or preceding palpitations | CG109 §1.1.4.2, NHS Fainting and MSD Syncope |
| eventCluster | Previous blackouts and several recurrences in a short time | MSD Syncope |
| recoveryConcern, eventInjury | Recovery incomplete or one-sided weakness. Separate prompt for any injury to clarify extent | NHS Fainting, CG109 §1.1.1 |
| eventMovements, eventFeatures | Direct witness reports limb jerking. Separate prompt for tongue bite, witnessed head turning or confusion during recovery | NHS Fainting, CG109 §§1.1.1 and 1.2.2.1 |
| blackoutHistory | Explicit loss with heart failure, family sudden cardiac death under 40 or family inherited heart disease | CG109 §1.1.4.2 |

The last five rules run in either pathway. Event observations remain accessible after explicit uncertainty about loss. Only positive loss opens the unconscious interval. A denial, unasked, declined or inapplicable status closes those dependent branches. The syncope pathway represents a presenting concern. Other direct concerns such as chest pain can prompt review even before loss is established. Neither a complaint label nor a free-text mention is sufficient evidence for an alert.

The common escalation banner asks students to involve supervision immediately. It does not reproduce referral windows or distinguish all grades of urgency. Clinical judgement, examination, ECG interpretation, a full seizure history, the full neurological loss-of-consciousness pathway and a differential bank remain outside this batch. A reported history of heart failure captures only part of the relevant cardiac history. No Saudi protocol comparison, independent clinical or bilingual review, human-factors validation or institutional approval. See tests/cardiac.test.ts for positive and reversal cases, age boundaries, source conflicts, missing answers and report exclusions. Production flows are in tests/workspace.spec.ts.

## M02 source inspection and limits

The following passages were retrieved and inspected in Cloud on 2026-12-12. The reader-facing reference list uses the same local metadata in src/content/sources.ts. At M02 there were 15 citation records across 14 documents including M01. These are conservative adaptations for teaching, with a common prompt to involve a supervisor. They do not reproduce complete referral criteria or establish local urgency thresholds.

| Source, date and passage | Adaptation |
|---|---|
| [NICE CG95](https://www.nice.org.uk/guidance/cg95/chapter/Recommendations), 2016-11-30, §§1.2.1.1–3 rechecked | currentChestBreath requires explicitly current symptoms in both pathways. Actual association and chronology need clarification. |
| [NICE NG5](https://www.nice.org.uk/guidance/ng5/chapter/Recommendations), 2015-03-04, §1.2.3 | Medicines, route, dose, frequency and changes, adapted from information shared at transfer of care. No prescribing advice. |
| [NICE CG183](https://www.nice.org.uk/guidance/cg183/chapter/Recommendations), 2014-09-03, §§1.2.1–3 and 1.2.5 | Ask about the suspected drug and reaction, timing and severity. Record other adverse effects separately. |
| [MSD Dyspnea](https://www.msdmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/dyspnea), November 2025, Evaluation, History and Red flags | dyspRest and dyspPain. Reported resting symptoms approximate a clinical observation. Pillow count is an interview aid without a threshold. |
| [NHS Shortness of breath](https://www.nhs.uk/symptoms/shortness-of-breath/), 2024-01-30, adult immediate action and urgent advice | speech. No UK contact instructions imported. |
| [MSD Cough in Adults](https://www.msdmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/cough-in-adults), November 2025, Evaluation, History, Red flags and Interpretation | coughBreath and respBlood. Sputum appearance does not establish a cause. |
| [MSD Fever](https://www.msdmanuals.com/professional/infectious-diseases/biology-of-infectious-disease/fever), July 2024, Evaluation, History and Red flags | feverNeuro, feverBreath and feverImmune. A recalled temperature stays quoted. No temperature or travel-risk inference. |
| [MSD Acute Abdominal Pain](https://www.msdmanuals.com/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/acute-abdominal-pain), July 2024, Evaluation, History table, Red flags and Interpretation | abdSeverity for reported severe pain or distension. No inferred examination findings or numeric cut-off. |
| [NHS Stomach ache](https://www.nhs.uk/symptoms/stomach-ache/), 2026-10-20, Immediate action required | abdBleeding and abdTransit. Prompts cover a subset of the public guidance. |
| [NICE CG150](https://www.nice.org.uk/guidance/cg150/chapter/Recommendations), 2025-06-03, §§1.1.1–4 and 1.2.1 table 1 | rapidHeadache, neurological and headChange. Includes sudden onset peaking within five minutes. Adult subset only. |
| [MSD Approach to the Patient With Headache](https://www.msdmanuals.com/professional/neurologic-disorders/headache/approach-to-the-patient-with-headache), February 2025, Evaluation, History and Red flags | headSystemic and eyeConcern. Fever, reported neck stiffness and red eye with halos are history prompts. |

36 definitions marked `practice` lack an individual source, including general context, diabetes details and some sputum prompts. Two NCBI Bookshelf requests returned browser checks and the NG28 recommendations URL redirected to research recommendations. None was counted as evidence. No source verifies all wording, timing, input bounds, routing, interpretation or conflict policies. No Saudi protocol comparison, qualified specialty, bilingual, institutional, legal or privacy approval. Serious conditions can occur outside the implemented triggers. Independent review is required before any clinical use.

## M01 chest-pain source record

On 2026-12-12 the following public pages were retrieved in Cloud and the indicated passages checked. Citation objects with dates, settings, sections, URLs and rationales live in src/content/sources.ts. The app exposes these under Clinical references without fetching the pages. The original chest module uses five citation records for four documents.

| Source and passage | Draft adaptation and limits |
|---|---|
| [NICE CG95](https://www.nice.org.uk/guidance/cg95/chapter/Recommendations), updated 2016-11-30, §§1.2.1.1–7 (acute) | Current symptoms and last episode, duration over 15 minutes, breathlessness, marked sweating, nausea/vomiting and worsening exertional pattern. Conservative supervisor prompts. Current pain alone does not establish ACS. Lower threshold alone is not the full guideline criterion. |
| Same guideline, §§1.3.2, 1.3.3.1–4 (stable) | Character, activity, rest, cardiac risk factors. Distance, stairs and time questions operationalize the history. No diagnostic classification. |
| [NICE NG158](https://www.nice.org.uk/guidance/ng158/chapter/Recommendations), updated 2023-08-02, §§1.1.15, 1.1.17 table 2 (pe) | Haemoptysis with chest pain merits attention. Immobility, recent surgery and prior VTE inform history only. No score or exclusion rule. |
| [MSD Manual Professional, Chest Pain](https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/chest-pain), August 2024 (msd) | History, red flags, interpretation and thoracic aortic dissection row. Syncope and abrupt tearing pain are conservative prompts, not a diagnosis or reproduction of the full presentation. |
| [NHS Chest pain](https://www.nhs.uk/symptoms/chest-pain/), reviewed 2023-08-08 (nhs) | Immediate action section for radiation, common causes for reflux wording. UK public information. No local telephone number or treatment rule inferred. |

| Rule ID | Structured trigger in the selected chest complaint | Source |
|---|---|---|
| ongoing | now | acute |
| duration | prolonged | acute |
| spread | radiation to a listed region | nhs |
| associated | any of breath, sweat, nausea, vomit | acute |
| abrupt | sudden AND quality = tear | msd |
| collapse | syncope | msd |
| blood | blood | pe |
| threshold | exertion AND lessEffort | acute |

Each row is an unvalidated local educational rule. Source inspection does not verify every question, threshold choice, translation or escalation decision. No local Saudi guideline comparison or clinician sign-off has been completed. Obtain those reviews before any clinical consideration. The engineering tests exercise triggers and reversals, not medical correctness.

## Authoring

Use src/content/respiratory.ts and src/content/cardiac.ts as examples. Set relevantTo on a shared prompt to limit eligibility to encounters containing one of those symptoms. Use witness only for gated, direct collateral questions in the witness section. Register a symptom in the domain model and bilingual catalog. Use group from builder.ts, register the bank in questions.ts and route each applicable warning in sources.ts. Keep shared semantic keys only for identical questions. The also list shares definitions across pathways while preserving separate answers. Check new sections in workspace and report. Reuse the shared profile only if source, subject and time match. Add sections in dependency order, and include them in the presentation order. Add citation metadata only after reading the source. Declare bilingual labels, patient prompts, coded fields and report object phrases or one value slot. For example `rest` uses `is('exertion')` and `restTime` uses `is('rest')` with minute bounds. Their combined sentence preserves each supporting ID. Add typed predicates and a separate warning with references, trigger evidence and draft rationale if warranted. No scripts or raw HTML in data.

Increment the content version when assumptions change. Test reachable positive and negative branches, unknowns, stale context, report evidence and both languages. Run validation, engine and browser regression. Review content with a qualified specialty clinician and bilingual reviewer, record date, reviewer, limitations and approval scope only when supplied. The current schema only allows drafts. No import or migration path exists yet. Do not silently reinterpret historic facts.
