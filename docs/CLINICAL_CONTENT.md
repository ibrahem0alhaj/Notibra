# Content register · 0.2.0

**Fictional adult practice only. All content and translations remain unreviewed clinical drafts.** The checked-in bank has 170 distinct bilingual question IDs, 40 conditional prompts and 25 warning rules. Every question has an English and Arabic prompt, label and report mapping. The release has six dedicated pathways and one generic fallback. No differential bank, validated score or completed specialty. The command `npm run validate:content` prints per-pathway question IDs and references, sections, gate IDs, warning predicates, sources and review state. Counts below overlap where a definition is reused by different complaints.

| Pathway | Episode questions | Conditional | Draft warnings | Focus |
|---|---:|---:|---:|---|
| Chest pain | 43 | 13 | 8 | M01 interview plus overall duration. Five risk questions are now shared. |
| Dyspnoea | 20 | 4 | 4 | Current and resting symptoms, activity limits, orthopnoea, pillows, nocturnal symptoms and associated features |
| Cough | 17 | 5 | 2 | Dry, productive and mixed patterns, sputum details, triggers, choking, medication and associated features |
| Fever | 17 | 4 | 3 | Measurement history, rigors, exposures, immune suppression and associated symptoms |
| Abdominal pain | 25 | 3 | 3 | Distribution, upper and lower follow-ups, character, transit, bleeding and optional private pregnancy question |
| Headache | 25 | 2 | 5 | Time to peak, changed pattern, neurologic, visual, systemic and sensory features |
| Unclassified | 4 | 0 | 0 | Original wording, onset, duration, course and other symptoms |
| Shared encounter | 46 | 11 | 0 | Context, risk, medical, surgical, medicines, allergies, family, social and patient perspective |

The haemoptysis rule is reused in dyspnoea and cough. One additional rule spans chest pain and dyspnoea. The shared bank contains 35 initial prompts plus 11 conditional prompts. Reuse does not imply identical symptoms, times or sources. Programme-wide counts exclude translations and duplicate uses. See tests/engine.test.ts for all gates and original warnings, tests/encounter.test.ts for source/episode operations, tests/pathways.test.ts for new warning and narrative fixtures, and tests/workspace.spec.ts for production workflows.

## M02 source inspection and limits

The following passages were retrieved and inspected in Cloud on 2026-12-12. The reader-facing reference list uses the same local metadata in src/content/sources.ts. There are 15 citation records across 14 documents including M01. These are conservative adaptations for teaching, with a common prompt to involve a supervisor. They do not reproduce complete referral criteria or establish local urgency thresholds.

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

Use src/content/respiratory.ts as an example. Register a symptom in the domain model and bilingual catalog. Use group from builder.ts, register the bank in questions.ts and route each applicable warning in sources.ts. Keep shared semantic keys only for identical questions. The also list shares definitions across pathways while preserving separate answers. Check new sections in workspace and report. Reuse the shared profile only if source, subject and time match. Add sections in dependency order, and include them in the presentation order. Add citation metadata only after reading the source. Declare bilingual labels, patient prompts, coded fields and report object phrases or one value slot. For example `rest` uses `is('exertion')` and `restTime` uses `is('rest')` with minute bounds. Their combined sentence preserves each supporting ID. Add typed predicates and a separate warning with references, trigger evidence and draft rationale if warranted. No scripts or raw HTML in data.

Increment the content version when assumptions change. Test reachable positive and negative branches, unknowns, stale context, report evidence and both languages. Run validation, engine and browser regression. Review content with a qualified specialty clinician and bilingual reviewer, record date, reviewer, limitations and approval scope only when supplied. The current schema only allows drafts. No import or migration path exists yet. Do not silently reinterpret historic facts.
