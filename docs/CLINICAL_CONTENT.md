# Content register · 0.1.0

All records are **draft, awaiting independent review**. One adult chest-pain pathway. No completed specialty, score or differential bank. English and Arabic labels, prompts and reporting mappings are present across 69 unique questions. Translation is authored and unreviewed. Aliases, languages and answer options do not count as extra questions. Run `npm run validate:content` to list every section, question ID, show rule, warning predicate key and source ID.

| Module | Group coverage | Questions | Conditional questions |
|---|---|---:|---:|
| Cardiovascular chest pain with respiratory, clot and GI prompts | Initial 9, exertion 9, pain 15, associated 9, risk 5 | 47 | 13 |
| Shared encounter | Context 3, background 12, impact and ICE 4 | 19 | 2 |
| Unclassified fallback only | Onset, course, accompanying symptoms | 3 | 0 |

The 15 show rules include last episode, spread destination, dyspnoea at rest, seven exertional details including nested time to relief, current severity, frequency, sputum, smoking and reaction details. All are tested in tests/engine.test.ts, including deactivation and reopening. See tests/workspace.spec.ts for the fictional exertional example. General prompts and gates marked `practice` are author drafts without individual source verification. The fallback is not another dedicated pathway.

## Reference register and warning review

On 2026-12-12 the following public pages were retrieved in Cloud and the indicated passages checked. Citation objects with dates, settings, sections, URLs and rationales live in src/content/sources.ts. The app exposes these under Clinical references without fetching the pages. There are five citation records for four documents.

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

Use the existing chest module in src/content/questions.ts as the working example. Register a unique symptom code, bilingual dictionary and explicit confirmation. Extend scope and routing in model, project, workspace and validator. Reuse the shared profile only if source, subject and time match. Add sections in dependency order, and include them in the presentation order. Add citation metadata only after reading the source. Declare bilingual labels, patient prompts, coded fields and report object phrases or one value slot. For example `rest` uses `is('exertion')` and `restTime` uses `is('rest')` with minute bounds. Their combined sentence preserves each supporting ID. Add typed predicates and a separate warning with references, trigger evidence and draft rationale if warranted. No scripts or raw HTML in data.

Increment the content version when assumptions change. Test reachable positive and negative branches, unknowns, stale context, report evidence and both languages. Run validation, engine and browser regression. Review content with a qualified specialty clinician and bilingual reviewer, record date, reviewer, limitations and approval scope only when supplied. The current schema only allows drafts. No import or migration path exists yet. Do not silently reinterpret historic facts.
