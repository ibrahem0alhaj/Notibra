# Content register · 0.3.8

**Fictional adult practice only. All content and translations remain unreviewed clinical drafts.** The checked-in bank has 752 distinct bilingual question IDs, 309 conditional prompts and 135 warning rules. Every question has an English and Arabic prompt, label and report mapping. The release has 25 dedicated pathways and one generic fallback. No differential bank, validated score or completed specialty. The command `npm run validate:content` prints per-pathway question IDs and references, sections, gate IDs, warning predicates, sources and review state. Counts below overlap where a definition is reused by different complaints.

| Pathway | Episode questions | Conditional | Draft warnings | Focus |
|---|---:|---:|---:|---|
| Chest pain | 43 | 13 | 8 | M01 interview plus overall duration. Five risk questions are now shared. |
| Palpitations | 42 | 23 | 9 | Current symptoms, rhythm, exposures, recurrence, accompanying symptoms and possible blackout |
| Syncope / blackout | 34 | 23 | 9 | Circumstances, exertion, posture, prodrome, prior events, witness and recovery |
| Dyspnoea | 33 | 14 | 9 | Current and resting symptoms, activity limits, positional and waking patterns, associated features |
| Orthopnoea | 39 | 19 | 10 | Position, support, nocturnal timing, recovery, impact on sleep and breathing overlap |
| Peripheral oedema | 35 | 13 | 8 | Leg and arm distribution, symmetry, other sites, course, risk and concurrent symptoms |
| Claudication | 60 | 28 | 12 | Limb changes, distribution, walking onset, relief, position, function and concurrent symptoms |
| Reported cyanosis | 49 | 19 | 14 | Usual colour, site, visibility, observer, time course, exposures and urgent symptoms |
| Reduced exercise tolerance | 46 | 19 | 12 | Ordinary activity, stopping distance, limiting symptoms, recovery, delayed effects and overlap |
| Cough | 17 | 5 | 2 | Dry, productive and mixed patterns, sputum details, triggers, choking, medication and associated features |
| Sputum | 52 | 28 | 19 | Possible origin, daily amount, colour, consistency, smell, timing, clearance, usual pattern and recurrence |
| Haemoptysis | 56 | 30 | 20 | Possible blood, origin, timing, amount uncertainty, previous events, procedures, airway and concurrent symptoms |
| Wheeze or noisy breathing | 61 | 22 | 27 | Current and earlier sounds, phase, observer, variation, prior care, activity, exposures and airway changes |
| Pleuritic pain | 87 | 28 | 30 | Breathing phases, cough, avoided breaths, onset, recurrence, pain profile, chest, airway and leg changes |
| Snoring | 69 | 31 | 17 | Usual sounds, variability, observer limits, interruptions, disruption and daytime effects |
| Breathing during sleep | 70 | 29 | 19 | Effort, pauses, recovery, waking symptoms, positional overlap and safety-sensitive activity |
| Fever | 17 | 4 | 3 | Measurement history, rigors, exposures, immune suppression and associated symptoms |
| Nausea | 59 | 21 | 14 | Urge, spells, food triggers, relief, dry heaves, effortless return, possible vomiting, intake and losses |
| Vomiting | 59 | 21 | 14 | Force, preceding symptoms, contents, meal interval, recovery, repetition, exposures and abdominal overlap |
| Possible blood in vomit | 47 | 21 | 11 | Earlier and current reports, coughing, swallowing, uncertainty, appearance, recurrence, medication exposure and urgent changes |
| Possible melaena | 69 | 29 | 15 | Black, sticky, tar-like and other appearances, foods, iron, medicines, timing, recurrence and overlap |
| Possible rectal bleeding | 70 | 27 | 16 | Possible origin, position relative to stool, amount, clots, recurrence, pain and procedure history |
| Diarrhoea | 74 | 19 | 18 | Baseline, course, night symptoms, blood, weight, exposures, intake, losses and urgent changes |
| Abdominal pain | 26 | 3 | 3 | Distribution, upper and lower follow-ups, character, transit, bleeding and optional private pregnancy question |
| Headache | 25 | 2 | 5 | Time to peak, changed pattern, neurologic, visual, systemic and sensory features |
| Unclassified | 4 | 0 | 0 | Original wording, onset, duration, course and other symptoms |
| Shared encounter | 88 | 20 | 0 standalone | Context, risk, medical, surgical, medicines, allergies, family, social and patient perspective |

The alert column counts episode rules. The same definition can apply in several interviews. Fourteen rules can join explicit current observations across episodes. Breathlessness can pair with chest pain, swelling or a blue or grey change. Chest pain can also pair with a blue or grey change. Coughing up possible blood now can pair with current breathlessness, chest pain or a blue or grey change. Whistling now can pair with current breathlessness or a blue or grey change. Possible blood in vomit now can pair with current abdominal pain. Black stool or possible rectal bleeding now can each pair with current abdominal pain or possible blood in vomit now. Programme totals count each ID once across all languages, pathways and repeated uses.

## M03-03c–e · adult stool changes and diarrhoea

On 2026-12-13 in Codex Cloud, checked the original sections below. All seven new citations returned HTTP 200. There are now 77 citation records across 75 URLs. The 31 general `practice` definitions remain. M03-03c/d adds 52 definitions, 25 gates, ten rules and two citations. M03-03e adds 42 definitions, 14 gates, five rules and five citations. The questions, English and Arabic reports, thresholds, branching and escalation priorities are local educational drafts.

| Citation and sections inspected | Use and limits |
|---|---|
| `stoolNhs` · NHS [Bleeding from the bottom](https://www.nhs.uk/symptoms/bleeding-from-the-bottom-rectal-bleeding/), reviewed 2026-11-13. Signs, When and where to get medical help, Common causes | Colour, streaks, wiping, pink water, amount, clots, pain, itching, bowel changes, weight and exposures. NHS distinguishes urgent black or dark red stool and bloody diarrhoea from emergency heavy or continuous bleeding or large clots. Our immediate review banner is broader. Food and iron do not rule out bleeding. |
| `lowerBleeding` · Hawks and Svarverud, [Acute Lower Gastrointestinal Bleeding](https://www.aafp.org/afp/2020/0215/p206), American Family Physician (AFP) 101(4), 206–212, 2020-02-15. Table 1 and Outpatient Evaluation | Timing, quantity, relation to stool, pain, bowel habits, exposure, family history and recent procedures. Older US review. The 30-day procedure question and follow-up ask about sequence without assigning a cause or bleeding site. |
| `looseHistory` · MSD Manual Professional [Diarrhea](https://www.msdmanuals.com/professional/gastrointestinal-disorders/symptoms-of-gastrointestinal-disorders/diarrhea), April 2026. Opening, Complications, Etiology and Evaluation including History, Red flags and Interpretation | Separate consistency from frequency, urgency and leakage. Ask about onset, prior pattern, night symptoms, blood, pus, fever, stool appearance, weight and medicines. No stool mass, absorption or hydration inference. |
| `acuteDiarrhoea` · Meisenheimer, Epstein and Thiel, [Acute Diarrhea in Adults](https://www.aafp.org/afp/2022/0700/acute-diarrhea), AFP 106(1), 72–80, July 2022. Definitions and Initial Evaluation including History and Table 3 | Food, water, sick contacts, travel, admission, immune suppression, reported losses, fainting and mental changes. US review. No diagnostic testing, isolation or treatment rules. |
| `chronicDiarrhoea` · Burgers, Lindberg and Bevis, [Chronic Diarrhea in Adults](https://www.aafp.org/afp/2020/0415/p472), AFP 101(8), 472–480, 2020-04-15. Opening definition, History, Tables 1–2 and Diagnostic Approach | Longer course, frequency, sleep, meal association, previous periods without food, medicines, impact, blood and unintended weight loss. No instruction to fast. Older US review with limited applicability to immunocompromised adults. |
| `diarrhoeaNiddk` · US National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK) [Symptoms & Causes of Diarrhea](https://www.niddk.nih.gov/health-information/digestive-diseases/diarrhea/symptoms-causes), reviewed September 2024. Symptoms, dehydration and malabsorption symptoms, When should I seek a doctor’s help? and Additional symptoms for adults | Severe pain, frequent vomiting, blood or pus, fluid losses, high fever, six or more loose stools per day and duration over two days. Adult public guidance. Subjective fever is asked more broadly. |
| `bowelFamily` · NIDDK [Diagnosis of Diarrhea](https://www.niddk.nih.gov/health-information/digestive-diseases/diarrhea/diagnosis), reviewed September 2024. Medical and family history | Family digestive conditions and food intolerance. No identifiers or inference of a personal condition. |

Rechecked the existing register entries on the same date. MSD Professional *Overview of Gastrointestinal Bleeding* (November 2025, opening, History, Red flags, Interpretation and Key points) covers iron, bismuth, food and unreliable estimates. The corrected AFP *Upper Gastrointestinal Bleeding in Adults* (2020-03-01, Risk Factors, Table 1 and Clinical Presentation) informs medication and previous bleeding history. MSD *Acute Abdominal Pain* (July 2024) and *Nausea and Vomiting* (June 2026), Evaluation including History and Red flags, inform overlap and urgent changes. The relevant NHS sections were *Stomach ache* (2026-10-20, urgent and immediate action), *Vomiting blood* (2025-08-18, immediate action and stopped bleeding), *Dehydration* (2026-05-01, symptoms and urgent and immediate action) and [Diarrhoea and vomiting](https://www.nhs.uk/symptoms/diarrhoea-and-vomiting/) (2023-12-21, urgent and immediate action, review due 2026-12-21). The [Arabic Mayo Clinic article](https://www.mayoclinic.org/ar/diseases-conditions/diarrhea/symptoms-causes/syc-20352241) dated 2026-09-16, الأعراض and متى ينبغي زيارة الطبيب, informed terminology only. A Saudi Ministry of Health diarrhoea page candidate returned HTTP 404. No verified Saudi protocol or independent Arabic review.

### Warning evidence and limitations

| Draft rules | Trigger and intended use |
|---|---|
| `darkStool`, `rectalConcern`, `rectalEmergency` | Black now or earlier, tar-like or dark red stools prompt immediate review. Sticky alone does not establish bleeding. Current, earlier or uncertain-origin possible blood, smaller or uncertain-size clot-like pieces and explicit bright red, dark red or pink descriptions can independently prompt review. Non-stop or heavy passage or large clot-like pieces prompt emergency help. See NHS and MSD above. |
| `stoolVomitConcern`, `bowelProcedure`, `bowelWeight` | NHS vomiting blood informs the current or earlier warning. In rectal bleeding, a reported bowel biopsy or polyp removal within 30 days plus explicit current, earlier, unclear-origin, continuous or heavy possible bleeding prompts emergency assessment. Verify order manually. Unintended weight loss prompts supervisor review independently of an estimate. |
| `blackPainNow`, `rectalPainNow`, `blackVomitNow`, `rectalVomitNow` | Explicit current symptom pairs within or across episodes. NHS and MSD guidance supports checking associated concerns. Pair selection is a teaching adaptation. Earlier reports, untimed descriptions, exposures and disputed answers cannot complete a pair. Existing abdominal pain with possible blood in vomit remains available. |
| `looseFrequency`, `loosePersistence`, `looseNight`, `looseFever` | Supervisor review for at least six loose stools in 24 hours, a reported span over two days, night symptoms, feverishness or recent immune-suppressing medicines. Clarify sleep, gaps, temperature and other risks. The 0–200 whole-count range is an input constraint only. Zero today can coexist with earlier symptoms. |
| `looseDanger` | Severe rectal pain, frequent vomiting, possible pus or reported blackout prompt immediate review. NIDDK and AFP inform these checks. Existing rules also cover reported blood, green vomit, inability to retain fluids, urine or standing symptoms, severe abdominal pain or swelling, changes in alertness or breathing and current symptom overlap where applicable. |

NIDDK advises seeking help after two days and NHS after seven for duration alone. AFP describes variable acute definitions, often under two weeks, and assessment considerations at seven days. MSD discusses acute courses under four days. The interface asks about the first days below a week and adds longer-course questions above four weeks based on AFP. These bands cannot classify an illness, determine continuous duration or justify delay. Any serious concern can require earlier help.

Test the §23 fictional chronic case in README and diarrhoea.test.ts. Check the collateral estimate separately from reported weight loss, see the night and duration prompts and reverse them. A weight question does not complete the dedicated weight-loss pathway. Review the source links, disputed accounts and inactive branches in stoolBleeding.test.ts and workspace.spec.ts. Independent GI, emergency, bilingual, documentation, human-factors and local protocol review is outstanding. No finding, diagnosis, bleeding origin, verified volume, hydration state, treatment or clearance can be inferred.

## M03-03a/b · adult gastrointestinal histories

On 2026-12-13 in Codex Cloud, inspected the original passages below. All nine new records returned HTTP 200. The register contains 70 records across 68 distinct URLs. The earlier 31 general `practice` definitions remain. M03-03a adds 56 definitions, 25 gates and 11 rules. M03-03b adds 35 definitions, 16 gates and seven rules. All additions are bilingual drafts. The branching, wording, priority and escalation language are local teaching adaptations.

| New citation and passages | Application and limits |
|---|---|
| `emesis` · MSD Manual Professional [Nausea and Vomiting](https://www.msdmanuals.com/professional/gastrointestinal-disorders/symptoms-of-gastrointestinal-disorders/nausea-and-vomiting), full review April 2026, updated June 2026. Opening, Complications, Some Causes, Evaluation including History, Red flags and Interpretation | Forceful vomiting, effortless return, contents, timing, bowel transit, motion, exposures, surgery, pregnancy and neurological symptoms. Use reported changes only. Thought of food is a trigger question without psychological interpretation. |
| `emesisHistory` · MedlinePlus Medical Encyclopedia [Nausea and vomiting – adults](https://medlineplus.gov/ency/article/003117.htm), reviewed 2025-07-22. Causes, When to Contact a Medical Professional and What to Expect at Your Office Visit | Frequency, food, fever, travel, shared meals, intake, last urine and pregnancy. No calculations from approximate descriptions. The US advice includes earlier time and frequency thresholds than the UK duration prompt. |
| `retch` · National Cancer Institute [Nausea and Vomiting Related to Cancer Treatment, professional PDQ](https://www.cancer.gov/about-cancer/treatment/side-effects/nausea/nausea-hp-pdq), Latest Updates 2025-03-10. Overview, Pathophysiology of N&V | Dry heaves without expulsion. Adult oncology terminology extended to general history only. |
| `emesisReview` · Johns and Lawrence, [American Family Physician 109(5), 417–425](https://www.aafp.org/afp/2024/0500/nausea-vomiting-adults), May 2024. Public abstract and opening definitions | Distinctions between symptoms, timing, quality of life, triggers, relief and medicines. **Full article restricted.** No reliance on subscriber material. |
| `vomitNhs` · NHS [Diarrhoea and vomiting](https://www.nhs.uk/conditions/diarrhoea-and-vomiting/), reviewed 2023-12-21. Urgent advice, Immediate action required and Causes | Adult green vomit, blood, inability to keep fluids down, duration, pain, alertness and breathing. Review due **2026-12-21**. No paediatric colour rule or UK contact instructions. |
| `fluidLoss` · NHS [Dehydration](https://www.nhs.uk/conditions/dehydration/), reviewed 2026-05-01. Symptoms, Causes, Urgent advice and Immediate action required | Reported intake, stool losses, urine, thirst, dizziness, alertness and breathing. No inferred hydration status, fluid balance or examination. |
| `headInjury` · NHS [Head injury and concussion](https://www.nhs.uk/conditions/head-injury-and-concussion/), reviewed 2025-05-29. Urgent advice | Vomiting after recent head injury. No inference of a causal link, severity or injury type. |
| `giBleeding` · MSD Manual Professional [Overview of Gastrointestinal Bleeding](https://www.msdmanuals.com/professional/gastrointestinal-disorders/gastrointestinal-bleeding/overview-of-gastrointestinal-bleeding), full review June 2025, updated November 2025. Opening, Etiology, Evaluation including History, Red flags and Interpretation | First versus later appearance, confusion with coughing, clots, estimates, stool, symptoms, prior bleeding and endoscopy, medicines and liver disease. No site, volume conversion, examination, score or classification inferred. |
| `upperBleeding` · Wilkins, Wheeler and Carpenter, [American Family Physician 101(5), 294–300](https://www.aafp.org/afp/2020/0301/p294), 2020-03-01, corrected version. Risk Factors, Table 1 and Clinical Presentation | Older US adult review. Prior bleeding, liver and alcohol history, anticoagulants, antiplatelets, NSAIDs and SSRIs. No dose advice, risk estimate or medication changes. |

Rechecked the following existing sources (HTTP 200, dates and URLs in the earlier registers and sources.ts). NHS Vomiting blood, reviewed 2025-08-18, opening, Causes, Immediate action required and advice after stopping, covers appearance, swallowed blood, medicines and associated concerns. NHS Coughing up blood (2024-06-13), urgent and immediate advice, MSD Hemoptysis (November 2025), History, and AFP Hemoptysis (February 2022), Initial Evaluation and Table 3, inform the cough, mixture and nasal history. Also checked MSD Acute Abdominal Pain (July 2024), History and Red flags, NHS Stomach ache (2026-10-20), urgent and immediate advice, NHS Poisoning (2025-06-12), opening and immediate action, and NICE CG95 (2016-11-30), §1.2.1, chest pain with nausea or vomiting.

A candidate Saudi MOH food-poisoning page and the first AFP 2024 URL returned 404. The working AFP link came from the corrected 2013 article. The standalone NCI dictionary returned no usable definition. Used the professional PDQ above. NHS Feeling sick was past its listed review date and supplied no rule. No Saudi escalation protocol verified.

### Draft warning evidence

| Rule IDs | Required active evidence and adaptation | Source IDs |
|---|---|---|
| greenVomit, bloodyLoose | Separate direct reports of green vomit or blood with diarrhoea. Never infer bile or a bleeding source. | vomitNhs |
| giIntake, giLoss | Cannot keep down even sips. Separately, reduced or absent urine or persistent dizziness on standing. Broad prompts without waiting for a duration or estimating deficit. | vomitNhs, fluidLoss |
| giNeurological, giAfterInjury | Headache or neck stiffness. Separately, explicit vomiting after recent head injury. The first is broader than the NHS sudden severe headache or combined neck and light symptoms. | emesis, vomitNhs, headInjury |
| giTransit, giChest | No passage of stool or gas. Separately, chest symptoms during this episode. Both prompt clarification even before pain or vomiting is confirmed. | emesis, stomach, acute |
| giDuration | Explicit vomiting and reported duration over two days. Supervisor review only. No waiting period, automatic time parsing or clearance for shorter histories. | vomitNhs |
| giAlertness, giBreathing | New confusion or difficulty waking during the episode. Separately, very difficult, rapid or shallow breathing now. Either can be reported in all three histories. | fluidLoss, vomitNhs, vomitingBlood |
| haemReport, haemVolume | Direct possible blood in vomit now or earlier, possible blood of unclear origin, reported bright or dark red material, coffee-ground appearance or possible clots. Separately, a large or increasing amount. Appearance prompts review under uncertainty without proving blood. | vomitingBlood, giBleeding, bloodReview |
| haemCirculation, haemStoolChange | Faintness, dizziness, loss of consciousness, reported coldness, clamminess, pallor or reduced urine. Separately, black stool or red blood from the rectum. Broader than a combined clinical assessment. | vomitingBlood, giBleeding |
| haemAssociated, currentAbdBlood | Possible blood in vomit at any time and abdominal pain during the episode or general illness in that same episode. The current pair requires explicit current reports of possible blood in vomit and abdominal pain, within or across episodes. | vomitingBlood |
| haemCoughConcern | Coughing up possible blood now or earlier. Suspected swallowed blood cannot suppress the prompt. The independent haemoptysis history remains available. | bloodNhs |

The existing severe abdominal pain or distension and harmful exposure prompts apply to all three. Nausea and vomiting retain the abdominal bleeding prompt. A report of current coughing up possible blood can join earlier M03-02a rules with other explicitly current symptoms. Unavailable answers alone supply no positive evidence. Timing, perceived amount, suggested route and free text remain unverified. Medication risks are history prompts only. The warnings can overlap and can miss serious illness. No complete assessment of abdominal, neurological, pregnancy, metabolic or bleeding emergencies. Test evidence is in emesis.test.ts, haematemesis.test.ts, engine.test.ts and workspace.spec.ts. Independent GI, emergency, bilingual, Saudi protocol, documentation, human-factors, institutional and privacy review remains pending.

## M03-02c · adult snoring and breathing during sleep

Inspected these passages in Cloud on 2026-12-13. All seven new references returned HTTP 200. The bank now has 61 citation records across 59 distinct URLs. The 56 additional prompts and six new rules have subject references. The 31 earlier general `practice` definitions remain. All translations, routing, time comparisons, review priorities and prompts are authored educational adaptations.

| Source and checked passages | Use and limits |
|---|---|
| `snoringHistory` · MSD Manual Professional [Snoring](https://www.msdmanuals.com/professional/neurologic-disorders/sleep-and-wakefulness-disorders/snoring), full review July 2026. Opening, Risk factors, Evaluation including History, Red flags and Interpretation, general measures | Frequency, duration, loudness, effects on others, sleep observations, nasal blockage, sedating substances and alcohol timing. Position is an interview adaptation. Loudness or a quiet interval cannot establish a diagnosis. |
| `sleepHistory` · NICE [NG202 chapter 1](https://www.nice.org.uk/guidance/ng202/chapter/1-Obstructive-sleep-apnoeahypopnoea-syndrome), 2021-08-20, §§1.1.1–4, 1.2.1–2 and 1.3.1–2 | Sleep fragmentation, waking symptoms, daytime effects, cardiac history and vigilance at work. NICE rapid assessment priorities apply to a UK sleep service. No imported referral threshold, driving rule or questionnaire. |
| `sleepOverlap` · NICE [NG202 chapter 3](https://www.nice.org.uk/guidance/ng202/chapter/3-COPDOSAHS-overlap-syndrome), 2021-08-20, §§3.1.1–3 | Confirmed COPD context for waking headache and peripheral swelling. Used to explore associated history only. No inference of COPD, hypoventilation or low oxygen. |
| `sleepSymptoms` · NHLBI [Sleep Apnea Symptoms](https://www.nhlbi.nih.gov/health/sleep-apnea/symptoms), updated 2025-01-09, symptoms during sleep and while awake | Relayed observations, gasping, dry mouth, fatigue, focus and nocturia. Adult subset only. |
| `sleepNhs` · NHS [Sleep apnoea](https://www.nhs.uk/conditions/sleep-apnoea/), reviewed 2026-05-11, Symptoms, Non-urgent advice, Getting tested and Causes | Pauses, choking, sleep position and prior assessment. Reported study history is unverified. No measured event counts, severity grading or management. |
| `sleepDriving` · [American Thoracic Society guideline on sleepiness and driving](https://pmc.ncbi.nlm.nih.gov/articles/PMC5446185/), 2013-06-01, recommendations and Question 1 | Older US guidance on suspected or confirmed sleep apnoea in noncommercial drivers. Ask directly about unintentional sleep, recent crashes or near misses. Extension to other hazardous activities draws on NG202. No licensing, risk classification or fitness decision. |
| `response` · Resuscitation Council UK [Adult basic life support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines), 2025-10-27, three steps and Recognising cardiac arrest | Current unresponsiveness requires immediate emergency help. Apparent absent breathing is an independent conservative prompt. No arrest diagnosis, UK contact number or intervention. |

Arabic terminology cross-check only, [Mayo Clinic Arabic](https://www.mayoclinic.org/ar/diseases-conditions/sleep-apnea/symptoms-causes/syc-20377631), dated 2026-11-17, symptoms and complications, HTTP 200. No Saudi escalation, driving or occupational protocol verified. A candidate NHS first-aid page returned 404 and supplied no evidence. Rechecked NICE CG95 §1.2.1.1, MSD Dyspnea and Wheezing red flags, MSD professional and home heart failure symptom descriptions and NHS adult Shortness of breath, Heart failure, Blue or grey skin or lips, Anaphylaxis and Pulmonary embolism passages (HTTP 200). The colour and anaphylaxis pages are past their listed review dates.

### Sleep warning evidence

| Rule | Explicit active evidence | References and limits |
|---|---|---|
| sleepEmergency | Currently unresponsive or breathing appears stopped now. Student or collateral source only. | response. Either report prompts immediate escalation independent of any sleep history. |
| constantSnoring | Both very loud and constant snoring in the same episode. | snoringHistory, Red flags. Subjective descriptions prompt supervisor review only. |
| sleepEvents | Told of apparent pauses, or direct witness reports a pause or choking/gasping in sleep. | snoringHistory, sleepNhs, sleepHistory. Supervisor review and current clarification. No minimum duration or inferred diagnosis. |
| sleepSafety | Difficulty staying awake during a hazardous task or a recent driving incident possibly involving impaired alertness. | sleepDriving, sleepHistory. Supervisor review even without general daytime sleepiness. Broader than the ATS high-risk definition. Occupation alone supplies no trigger. |
| nightChest | Chest discomfort waking the person. | acute, sleepHistory. Broad immediate clarification of recurrence, timing and current symptoms. Does not establish angina or ongoing pain. |
| wakingChoke | Waking with a choking sensation. | sleepNhs, sleepHistory. Supervisor review. Gasping now is a separate emergency prompt. |

Both histories retain prompts for immediate breathing difficulty, altered alertness, chest symptoms, colour change, worsening breathlessness when lying flat and gasping on waking. Only explicit current facts may form pairs. An observer's estimate is a description. Missing access to an observer cannot exclude events. No screening score, differential or diagnosis. Sleep, respiratory, cardiovascular, emergency, occupational, bilingual, Saudi protocol, documentation, human-factors, institutional and privacy reviews remain open.

## M03-02b · adult wheeze and breathing-related chest pain

Checked the following passages in Cloud on 2026-12-13. All eight documents returned HTTP 200, including the redirected AFP article. The bank has 54 citation records across 52 distinct URLs. Saudi Arabic terminology was also checked on the linked Arabic counterpart. The 55 new questions and 14 new warnings cite their subject. The 31 earlier general `practice` definitions remain. In the two new histories, overall duration uses the relevant history source. Routing, priority, prompts, translation and escalation wording are local educational adaptations.

| Source and checked passages | Application and limits |
|---|---|
| `wheezing` · [MSD Manual Professional, Wheezing](https://www.msdmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/wheezing), updated September 2026. Opening, Some Causes of Wheezing, Evaluation including History, Physical examination, Red flags and Interpretation | New or recurrent sounds, change from baseline, timing, triggers, associated symptoms, exposures and previous urgent care. Sound phase, persistence, tiring and alertness are adapted to reported observations. They cannot establish a fixed wheeze, stridor or a physical sign. |
| `asthmaHistory` · [BTS, NICE and SIGN NG245](https://www.nice.org.uk/guidance/ng245/chapter/Recommendations), published 2024-11-27. §§1.1.1–2, 1.4.1 and 1.5.1 | Noisy breathing, symptom variation, family history, timing away from work and previous care. Occupational and control questions are extended beyond known or suspected asthma. No diagnosis from a history. |
| `asthmaSymptoms` · [NHS Asthma](https://www.nhs.uk/conditions/asthma/), reviewed 2025-04-07. Symptoms and Non-urgent advice | Exercise, cold air and allergens, usual activity, night waking and changes in inhaler use. Record only reported use and response. No dosing, treatment advice or assessment of control. |
| `copdSaudi` · Saudi Ministry of Health [COPD](https://www.moh.gov.sa/en/healthawareness/educationalcontent/diseases/chest/pages/002.aspx) and [Arabic counterpart](https://www.moh.gov.sa/healthawareness/educationalcontent/diseases/chest/pages/002.aspx). English article dated 2023-05-25. Causes, Symptoms and When to see a doctor | Secondhand smoke, fumes and symptom overlap. Arabic usage includes صفير and أزيز. Public education only. The site footer date is separate from the article date. Three candidate Saudi asthma URLs returned 404 and supplied no evidence. |
| `allergicEmergency` · [NHS Anaphylaxis](https://www.nhs.uk/conditions/anaphylaxis/), reviewed 2023-06-21. Symptoms and Immediate action required | Swelling, throat tightness, swallowing, rapid symptom changes, confusion, drowsiness, rash, food, medicine and stings. **Review due 2026-06-21 has passed.** No automatic attribution to allergy. |
| `pleuriticHistory` · [Reamy, Williams and Odom, American Family Physician 96(5), 306–312](https://www.aafp.org/pubs/afp/issues/2017/0901/p306.html), 2017-09-01. Opening, Medical History and Table 3 | Older descriptive review. Pain phases, onset, posture, cough, movement, breath avoidance versus dyspnoea, sputum, leg and systemic symptoms. No likelihood ratios, scoring, workup or diagnostic inference. |
| `pleurisy` · [NHS Pleurisy](https://www.nhs.uk/conditions/pleurisy/), reviewed 2026-09-16. Symptoms, Urgent advice and Immediate action required | Inspiration, cough, movement, shoulder and back spread, sudden pain, breathing difficulty and blood. Breathing-related pain does not establish pleurisy. |
| `embolism` · [NHS Pulmonary embolism](https://www.nhs.uk/conditions/pulmonary-embolism/), reviewed 2026-10-15. Symptoms, Immediate action required and Urgent advice | Sudden breathlessness, inspiratory pain, very fast heartbeat, collapse, blood and limb changes. History prompts only. No UK telephone numbers or rule-out decision. |

Rechecked NICE CG95 §§1.2.1.1–3 and 1.3.2–3, NG158 §1.1.15 and table 2, CG109 §1.1.1.2, MSD Chest Pain history and red flags and Dyspnea red flags, AFP Hemoptysis on airway clearance, NHS adult Shortness of breath, Chest pain, Blue or grey skin or lips, Coughing up blood and Bronchiectasis advice (HTTP 200). The NHS chest pain and colour pages are past their listed review dates. CG109 supplies a witness interview method extrapolated from blackouts. A direct witness may describe what they heard without establishing a clinical finding.

### New warning evidence

| Rules | Required active reports and limits | Source IDs |
|---|---|---|
| respExhaustion | Exhaustion interfering with breathing now or sudden confusion or unusual drowsiness during the episode. Earlier changes need current clarification. | wheezing, allergicEmergency, dyspnoea |
| chestHeavy, suddenDysp | Separate prompts for tight or heavy chest now and sudden breathlessness at any time in this episode. | breathing, embolism respectively |
| throatWarning | Tight throat or difficulty swallowing now, or sudden mouth, lip, tongue or throat swelling this episode. Independent of sound, exposure and rash. | allergicEmergency, wheezing |
| chokingOnset, suddenNoise | Choking at onset. Separately, abrupt onset of a possible whistle. Broad prompts include uncertain sounds and resolved events. | wheezing, also allergicEmergency for suddenNoise |
| continuousNoise | Both phases of breathing and a sound with every breath. A reported pattern is an imperfect proxy for a fixed sound on examination. | wheezing |
| noiseBreath | Difficulty breathing when a possible whistle was noticed. This may have been earlier. | wheezing, allergicEmergency |
| currentWheezeBreath, currentWheezeColour | Whistling now plus current breathlessness or blue or grey change, within or across episodes. Earlier, disputed, general or uncertain accounts cannot complete pairs. | wheezing, breathing and additionally blueGrey for colour |
| painOnBreathing | Worse on deep inspiration, pain starting or worsening with cough, or worse on either or both phases of ordinary breaths. Broader than the NHS sharp pain criteria. Avoidance alone supplies no trigger. | pleurisy, pleuriticHistory |
| acutePainPattern | Sudden pain or maximal pain at onset. The prompt does not wait for duration or spread. The separate CG95 question still uses over 15 minutes. NHS sudden pain guidance includes exactly 15 minutes. | pleuriticHistory, pleurisy |
| veryFastHeart, oneLegChange | Very fast heartbeat now. Separately, leg symptoms with explicit one-sided swelling in the same episode. Neither implies a measured rate or clot. | embolism, also pleuriticHistory for leg symptoms |

Both histories reuse direct breathing, colour, chest and possible blood checks and current pairs. The pain history also reuses chest warnings except the untimed blood question, using explicit current and other possible blood instead. See the earlier rule maps and the per-pathway validator output. The general banner can over-alert. Timing, recurrence, functional impact, exposure sequencing and prior care are interview adaptations. The bank does not cover every airway emergency, chest cause, local pathway or referral criterion. Respiratory, emergency, bilingual, Saudi protocol, documentation, institutional, privacy and human-factors reviews remain open. See tests/breathingSymptoms.test.ts, tests/engine.test.ts and tests/workspace.spec.ts.

## M03-02a · adult sputum and possible blood

On 2026-12-13 in Cloud, the following pages returned HTTP 200 and the named passages were inspected. Eight new citation records bring the bank to 46 records across 44 distinct URLs. The Saudi record links to the English page. The Arabic counterpart was also inspected. All 52 new definitions and 11 new rules have subject references. The earlier cough fields for amount, smell and timing and the two shared occupational exposure fields now have sources. 31 earlier definitions still carry the general `practice` tag. The reused duration prompt has a pathway-specific reference here.

| Source and checked passages | Use and limits |
|---|---|
| `bloodNhs` · [NHS Coughing up blood](https://www.nhs.uk/symptoms/coughing-up-blood/), reviewed 2024-06-13. Urgent advice and Immediate action required | Spots and streaks, more than a few, breathing difficulty, very fast heartbeat and chest or upper back pain. No volume conversion or UK contact instructions. |
| `bloodHistory` · [MSD Professional, Hemoptysis](https://www.msdmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/hemoptysis), November 2025. Evaluation, History and Red flags | Rapidity, timing, recurrence, estimated amount, nose and throat drainage, vomiting, systemic and leg symptoms, travel, TB exposure, smoking, devices, cardiopulmonary history, cancer, clot and bleeding risks, anticoagulants and antiplatelets. A suggested source is still uncertain. |
| `bloodReview` · [O’Gurek and Choi, American Family Physician 105(2), 144–151](https://www.aafp.org/pubs/afp/issues/2022/0200/p144.html), February 2022. Initial Evaluation, History and Physical Examination and tables 1, 3 and 4 | Difficulty estimating volume, rate, clearance and airway compromise. Observed colour, oral or nasal blood overnight, food, nausea, procedures and medicines. Clinical observations adapted to history. No examination findings assigned. |
| `vomitingBlood` · [NHS Vomiting blood](https://www.nhs.uk/symptoms/vomiting-blood/), reviewed 2025-08-18. Opening, Causes and Immediate action required | Possible swallowed blood, coffee-ground material and associated concerns. Ask independently of the suggested source. M03-03b later added a dedicated adult draft. |
| `phlegmNhs` · [NHS Bronchiectasis](https://www.nhs.uk/conditions/bronchiectasis/), reviewed 2025-06-11. Symptoms, Urgent advice, Immediate action required, How diagnosed and Treatment to clear your chest | Mucus, cough deterioration, blood, worsening breathlessness, recurrent infections, prior checks and clearance difficulty. Generalising these questions to undifferentiated adult symptoms is a local adaptation. |
| `phlegmChanges` · [MSD Professional, Bronchiectasis](https://www.msdmanuals.com/professional/pulmonary-disorders/bronchiectasis-and-atelectasis/bronchiectasis), updated October 2026. Symptoms and Signs, Diagnosis and exacerbation features | Daily amount, thickness and change from usual. No threshold or exacerbation classification. |
| `odour` · [MSD Professional, Lung Abscess](https://www.msdmanuals.com/professional/pulmonary-disorders/lung-abscess/lung-abscess), March 2025. Symptoms and Signs | Descriptive feature of unpleasant smell only. No diagnostic association generated. |
| `tbSaudi` · Saudi Ministry of Health, [Tuberculosis](https://www.moh.gov.sa/en/healthawareness/educationalcontent/diseases/infectious/pages/tuberculosis.aspx) and [الدرن](https://www.moh.gov.sa/healthawareness/educationalcontent/diseases/infectious/pages/tuberculosis.aspx). English article update 2026-09-29. Symptoms and People at a higher risk | Night sweats, cough, blood, weight loss and frequent contact. Close contact and its timing are interview adaptations. No screening threshold, diagnosis or local escalation protocol. |

Rechecked MSD Professional Cough in Adults (History, Red flags, Interpretation) and Dyspnea (History and Red flags), NICE CG95 §§1.2.1.1–3, NHS adult Shortness of breath, Heart failure and Blue or grey skin or lips urgent or immediate action passages (HTTP 200). The last page is past its listed review date. A British Thoracic Society article request at thorax.bmj.com returned 403 and supplied no evidence.

### Draft warning evidence

| Rules | Explicit evidence and limits | Source IDs |
|---|---|---|
| possibleBlood | Possible blood coughed up now or noticed in spit or phlegm otherwise this episode. Extends concern to uncertain origin. Unknown or unsure answers open clarification but alone supply no trigger. | bloodNhs, bloodHistory |
| bleedingChange, clearAirway | More than a few spots or streaks or increasing amount or rate. Separately, an obstruction that cannot be cleared now. Increasing bleeding prompts emergency review without a numerical threshold. | bloodNhs, bloodReview |
| bloodOverlap | Difficulty breathing, chest or upper back pain or very fast heartbeat when possible blood was noticed. Includes earlier events. | bloodNhs |
| currentBloodBreath, currentBloodChest, currentBloodColour | Explicitly coughing up possible blood now plus current breathlessness, chest pain or blue or grey change. The colour pair adapts concern about respiratory compromise. Same or separate episodes, without inferring chronology or cause. | bloodNhs for breathing and chest, bloodReview and blueGrey for colour |
| possibleVomitBlood | Direct report of blood or coffee-ground material in vomit. The explanation lists a subset of associated emergency concerns. | vomitingBlood |
| respiratoryChange, respiratoryWeight | Severe or rapidly worsening cough or new or increased breathlessness. Separate broad supervisor prompt for unintended weight loss. | phlegmNhs, bloodHistory, cough |
| bloodDevice | Tracheostomy or pulmonary artery catheter in the haemoptysis interview when possible bleeding is reported or unresolved. Escalation is a conservative adaptation. | bloodHistory |

Existing speech, resting breathlessness, gasping or choking, chest pain, current colour, pink frothy sputum and current chest, breathing and colour pairs remain active where applicable. An earlier generic cough answer about blood has no current timing. Sputum colour, odour, free text, a selected pathway or the person's impression of origin cannot establish infection, bleeding site, volume, severity or diagnosis. Shared drug history and timing in an individual episode have different scopes. See tests/expectoration.test.ts, tests/engine.test.ts and tests/workspace.spec.ts.

Warning combinations, phrasing, priority, coverage and Arabic translations are unvalidated adaptations. The common escalation banner can over-alert. The histories do not cover every airway, bleeding, thromboembolic or infection risk, local isolation protocol or referral indication. Respiratory, emergency, Saudi protocol, bilingual, documentation, human-factors, institutional and privacy reviews remain outstanding.

## M03-01d · reported blue or grey colour change in adults

On 2026-12-13 in Cloud the pages below returned HTTP 200 and the named passages were read. Six new citation records cover five new documents and a distinct use of CG109. The bank now has 38 records across 36 documents. Each of the 44 new definitions and ten new warnings cites its subject. The 36 earlier definitions tagged `practice` remain. In this history `duration` uses `blueGrey`. Question wording, timing, usual-colour comparison, observation limits, grouping, priority, rules and Arabic translations are educational adaptations.

| Citation and passages | Use and limits |
|---|---|
| `blueGrey` · [NHS Blue or grey skin or lips](https://www.nhs.uk/symptoms/blue-skin-or-lips-cyanosis/), reviewed 2023-10-04. How to tell, When and where to get medical help, Causes | Lips, tongue, gums, face, ears, skin, nail areas and limbs. Grey change may be easier to appreciate on palms, soles, lips, gums or inside the eyelids on brown or black skin. Ask about usual appearance without assigning skin tone. Cold, tight items, medicines, cardiac and respiratory history. **Review due 2026-10-04 has passed.** |
| `colourLimits` · [MSD Manual Consumer, Cyanosis](https://www.msdmanuals.com/home/lung-and-airway-disorders/symptoms-of-lung-disorders/cyanosis), updated September 2026. Opening and paragraph on estimating or measuring blood oxygen | Separates appearance from measurement. No inference of oxygen status, cause, examination finding or clinical classification. |
| `observer` · [NICE CG109](https://www.nice.org.uk/guidance/cg109/chapter/Recommendations), updated 2023-11-21, §1.1.1.2 | Extrapolate the method of recording witness observations, including colour, from blackout histories. No presumption of a blackout. Observer certainty, lighting and ability to compare with baseline are local documentation prompts. |
| `digits` · [DermNet, Acrocyanosis](https://dermnetnz.org/topics/acrocyanosis), October 2015. Causes, Clinical features, Diagnosis | Older descriptive reference for persistence, asymmetry, pain, skin damage and exposures. Comparing spells and earlier appearances is an extension. No diagnosis or reassurance from symmetry or cold exposure. |
| `poisoning` · [NHS Poisoning](https://www.nhs.uk/conditions/poisoning/), reviewed 2025-06-12. Immediate action required, Symptoms, Causes | Possible harmful contact, inhalation or ingestion, including medicines and chemicals. Effects can be delayed. No dose, toxicology algorithm or treatment advice. |
| `altitude` · [NHS Altitude sickness](https://www.nhs.uk/conditions/altitude-sickness/), reviewed 2023-07-31. Check if you’re at risk, Symptoms, Urgent advice | Ascent, symptom timing and blue or grey change at altitude. No threshold, altitude diagnosis or treatment. **Review due 2026-07-31 has passed.** |

Rechecked the existing NHS Shortness of breath adult immediate action section, NICE CG95 §§1.2.1.1–3, MSD Professional Dyspnea history and red flags and Acute Limb Ischemia sudden symptoms and motor loss (HTTP 200). Two NCBI Bookshelf requests returned browser checks, an NHS Inform request returned 403 and an MSD Raynaud URL returned 404. None contributed evidence.

### Warning evidence

| Rules | Direct evidence and limits | Sources |
|---|---|---|
| blueNow, blueSudden | Current change from usual colour, or sudden change during this episode. The sudden prompt extends the emergency concern beyond the lips, tongue and face to any site. | blueGrey |
| colourSites | Report during this episode involving lips, mouth or face, or hands or feet. Includes earlier events. Clarify urgency and timing without assuming persistence. | blueGrey |
| colourAssociated | Breathing difficulty or chest pain at the time of the reported change, or new confusion or dizziness during this episode. Broad prompts remain available even if the colour is uncertain. | blueGrey |
| airwayNow | Gasping or choking now. Reused speech, dyspRest, ongoing and currentChestBreath rules still run. | breathing, dyspnoea and acute for reused rules |
| colourLimbChange | Any sudden severe pain, pallor, unusual coldness, sensory loss or difficulty moving a limb during this episode. Includes upper limbs. Independent of visibility and claudication history. | acuteLimb |
| harmfulExposure | Suspected harmful exposure alone. Routine medicine changes, cold and free text cannot trigger it. | poisoning |
| colourAtAltitude | Report of blue or grey change while at altitude, gated by exposure during this episode. The supervisor prompt includes prior exposure. Ascent alone is insufficient. | altitude |
| currentColourBreath, currentColourChest | Explicit blue or grey change now plus current breathlessness or current chest pain, in one or separate episodes. A broader colour prompt including pallor and earlier timed symptoms cannot supply a current colour answer. | blueGrey with breathing or acute |

See tests/cyanosis.test.ts, the gate sweep in tests/engine.test.ts and bilingual production flows in tests/workspace.spec.ts. The initial concern alone supplies no clinical finding. Incomplete visibility does not exclude danger. Direct witness detail requires availability and a collateral answer. Disputes stay in review. There is no automatic parsing, causality, saturation estimate, central/peripheral classification or diagnosis. The single escalation banner can over-alert and does not implement a local protocol. Independent clinical, bilingual, skin-tone inclusivity, human-factors, Saudi protocol, institutional and privacy review remain open.

## M03-01c · adult claudication and reduced exercise tolerance

On 2026-12-13 in Cloud the six documents below returned HTTP 200, including the redirected AFP article. The indicated passages were read. There are now 32 citation records across 31 documents. All 73 new bilingual definitions and ten new alerts have references for their subject. The 36 earlier definitions tagged `practice` remain. In these interviews the generic duration prompt links to `limbReview` or `fatigue`. Wording, translations, field bounds, priority, branching and warning combinations are local adaptations.

| New source and checked passages | Use and limitations |
|---|---|
| [MSD Professional, Peripheral Artery Disease](https://www.msdmanuals.com/professional/cardiovascular-disorders/peripheral-artery-disorders/peripheral-artery-disease), updated February 2026. Etiology, Symptoms and Signs, Diagnosis | Sites, character, risk, walking threshold, rest pain, position and need to sit. Record atypical symptoms. A walking history cannot establish arterial disease or distinguish all spinal, joint and vascular causes. |
| [MSD Professional, Acute Limb Ischemia](https://www.msdmanuals.com/professional/cardiovascular-disorders/peripheral-artery-disorders/acute-limb-ischemia), July 2025. Opening signs, motor loss and Pearls & Pitfalls | Ask independently about sudden severe pain, pallor, coldness, sensory loss and difficulty moving. No inferred pulses, examination, diagnosis or time window. |
| [NHS, Peripheral arterial disease](https://www.nhs.uk/conditions/peripheral-arterial-disease-pad/), reviewed 2026-10-29. Symptoms, When and where to get medical help, Treatment | Side, asymmetry, skin changes and prior procedures. No treatment advice. |
| [Firnhaber and Powell, American Family Physician 99(6), 362–369](https://www.aafp.org/pubs/afp/issues/2019/0315/p362.html), March 2019. Risk Factors and Mortality Rates, Clinical Presentation, Critical and Acute Limb Ischemia | Reproducible symptoms, atypical activity limits, kidney and vascular history, rest pain and non-healing wounds. Older US review used for history and concern patterns only. |
| [MSD Professional, Overview of Heart Failure](https://www.msdmanuals.com/professional/cardiovascular-disorders/heart-failure/overview-of-heart-failure), updated February 2026. Clinical severity and NYHA functional classification table | Adapted ordinary tasks, walking pace, stairs and symptoms limiting activity to a general adult interview. No METs, classification, exercise testing or presumption of heart failure. |
| [MSD Professional, Fatigue](https://www.msdmanuals.com/professional/special-subjects/nonspecific-symptoms/fatigue), updated January 2026. Opening description and Evaluation including History, Red flags and Interpretation table | Distinguish lack of energy from weakness and breathing limitations. Ask about effort, rest, sleep and delayed symptoms. No inference of a fatigue syndrome. |

Rechecked existing documents (HTTP 200) listed below in earlier batches. NICE CG95 §§1.2.1.1–3 and 1.3.2–3 cover current, associated and exertional chest symptoms. MSD Dyspnea History and Red flags cover change from baseline, activity and rest. MSD Chronic Heart Failure Symptoms and Signs and NHS Heart failure Symptoms and When and where to get medical help cover exercise intolerance, weakness, dizziness, dyspnoea and swelling. MSD Palpitations Red flags and NHS Fainting Immediate action cover exercise-associated events. NHS Shortness of breath and Swollen ankles, feet and legs adult urgent and immediate action sections cover breathing, speech and chest symptoms during swelling. An AHA request returned 403 and initial SVS and MSD occlusion paths returned 404. Those responses supplied no evidence. The working MSD acute limb page above was linked from its PAD article.

### Warning evidence and scope

| Draft rule | Positive evidence and limitations | Source IDs |
|---|---|---|
| acuteLimbChange | Any one of the five sudden changes above opens timing and side questions and prompts emergency assessment immediately. This sensitive teaching trigger needs no walking answer or complete constellation. | acuteLimb, limbReview |
| restPainOrWound | Pain at rest independent of recent effort or a non-healing wound. Broader than confirmed ischaemic pain or tissue loss. Clarify duration and cause. | limbReview, artery |
| activityDrop | Explicit abrupt functional loss. Local supervisor prompt to check for serious accompanying symptoms. The sources do not specify a stand-alone urgency threshold for functional decline. | dyspnoea, fatigue |
| effortChest, effortChestChange | Exertional chest pain, pressure or tightness. A second trigger requires the same episode's lower threshold. Neither implements full acute coronary criteria. | stable, acute |
| effortBlackout | Loss of consciousness during effort. No inference from light-headedness or post-exercise fatigue. | fainting |
| activityBreathing | Breathlessness with everyday tasks or more than usual. No severity estimated from distance. | heartNhs, breathing |
| activitySwellingOverlap | Swelling in this period plus explicit breathlessness or chest symptoms while swollen. Unrelated exertional symptoms alone cannot complete the pair. | oedemaNhs |
| activityPalpitations, activityWeakness | Exercise pathway only. Palpitations during activity, or reported muscle weakness limiting formerly possible tasks. The latter extrapolates a fatigue warning to reduced tolerance. | palpitations, fatigue |

The existing ongoing chest pain, speech and resting dyspnoea alerts apply in both interviews. The existing `currentChestBreath` pair can now be documented within either interview as well as across episodes. `currentSwellingBreath` still needs explicitly current swelling in an oedema episode. No alert treats historical exertional symptoms as current. See tests/exertional.test.ts, the all-gate sweep in tests/engine.test.ts and the bilingual Chromium flows in tests/workspace.spec.ts.

Distances (whole metres, 0–100000) and leg pain (0–10) are self-reports with software input bounds. A time description can be recorded without a distance estimate. No calculation, objective measurement or referral algorithm. The common escalation banner cannot distinguish all urgency levels. Clinical, Saudi protocol, terminology, bilingual and human-factors review remain open. The associated symptom questions do not replace full cardiac, respiratory, vascular, neurological, wound or fatigue assessment.

## M03-01b · breathlessness when lying down and peripheral swelling

On 2026-12-13 (Riyadh) the eight URLs below returned HTTP 200 in Cloud, including the redirected AFP article. The listed passages were inspected. Six new records bring the total to 26 citations across 25 documents. Two earlier references were rechecked. Authoring, routing, priority, bilingual wording, input limits and escalation are local educational adaptations. All 55 new question definitions and 13 new warnings have references. The 36 earlier definitions tagged `practice` remain, including the generic duration prompt. Its use in these two interviews is linked to the corresponding MSD history section.

| Checked source and date | Passage and scope |
|---|---|
| [MSD Manual Professional, Chronic Heart Failure](https://www.msdmanuals.com/professional/cardiovascular-disorders/heart-failure/chronic-heart-failure), updated July 2026 | Symptoms and Signs. Distinguish symptoms soon after lying down from waking breathless later. Elicit time to relief separately, cough, sleep apnoea and activity limits. These patterns alone do not establish heart failure or paroxysmal nocturnal dyspnoea. |
| [MSD Manual Consumer, Heart Failure](https://www.msdmanuals.com/home/heart-and-blood-vessel-disorders/heart-failure/heart-failure-hf), updated September 2026 | Symptoms of Heart Failure and Lifestyle changes. Gasping on waking and use of head support. Ask about actual sleep position and previous and current pillow use. Zero is valid. The 0–30 input range is a software limit. No threshold or advice. |
| [NHS Heart failure](https://www.nhs.uk/conditions/heart-failure/), reviewed 2026-06-26 | Symptoms, When and where to get medical help, Causes and Things you can do yourself. Positional symptoms, pink frothy sputum, abrupt weight gain and kidney history. No inferred fluid gain or diagnosis. |
| [MSD Manual Professional, Edema](https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/edema), updated October 2026 | Opening description, Some Causes of Edema, Evaluation including History, Red flags and Interpretation. Distribution, course, morning and evening differences, discomfort, injury, heart, kidney and liver history, breathing symptoms, fever and haemoptysis. Tenderness and skin changes are reported observations only. |
| [NHS Swollen ankles, feet and legs](https://www.nhs.uk/conditions/oedema/), reviewed 2026-02-26 | Common causes, Symptoms, Urgent advice, Immediate action required and Things that may ease swelling. Lower limb guidance. Ask about prior elevation without advising it. Applying general symptom prompts to other sites is an extrapolation. |
| [Patel, Skok and DeMarco, American Family Physician 106(5), 557–564](https://www.aafp.org/pubs/afp/issues/2022/1100/peripheral-edema.html), November 2022 | History and Physical Examination and Diagnosis, Acute/Subacute Unilateral Edema. Laterality, duration, prolonged standing, medication exposure, active cancer, surgery, radiotherapy and venous risk. No automatic acute/chronic category or Wells score. |
| [MSD Manual Professional, Dyspnea](https://www.msdmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/dyspnea), November 2025 | Evaluation, History and Red flags. Rechecked activity, posture, relieving factors, cardiopulmonary history, clot risk, chest pain and symptoms at rest. |
| [NHS Shortness of breath](https://www.nhs.uk/symptoms/shortness-of-breath/), reviewed 2024-01-30 | Adult Immediate action required and Urgent advice. Rechecked gasping, speech limitation, changes in colour, unilateral leg symptoms and haemoptysis. |

The AHA warning-signs page and two Cleveland Clinic requests returned 403. An initial NHS symptoms URL returned 404. Only the working NHS conditions page above was used for swelling. No inaccessible page is counted. No Saudi protocol comparison or independent clinical, translation, human-factors, institutional or privacy approval.

### Draft warning map for this batch

| Rule | Required active reports and limits | Citation IDs |
|---|---|---|
| flatChange | Worse breathing lying flat **and** new or worsening positional difficulty. A narrower trigger than NHS advice. Pillow count alone never triggers. | heartNhs, chronicHF |
| wakeGasping | Waking breathless **and** gasping on waking in the orthopnoea interview. Clarify current severity immediately. Past gasping does not establish ongoing distress. | sleepSupport, breathing |
| pinkFroth, colourChange | Separate direct reports of pink frothy sputum or a current marked lip/skin colour change | heartNhs, breathing respectively |
| breathSingleLeg | Leg swelling and explicit confirmation that only one leg is affected in the same breathing episode | breathing, dyspnoea |
| suddenGain | Explicit sudden weight gain. No quantity inferred from text | heartNhs |
| oedemaCardiopulmonary | Breathlessness or chest symptoms reported with swelling | oedemaNhs, oedema |
| oedemaAcute | Sudden onset, pain or severe swelling. The prompt does not require a laterality answer | oedema, oedemaNhs |
| oedemaInflammation, oedemaSpread | Heat/redness or fever. Separate rule for swelling beyond the limbs | oedemaNhs, oedema |
| oedemaUnilateral | Left or right alone plus reported tenderness or unexplained swelling. Bilateral asymmetry is kept distinct | oedema, oedemaNhs, peripheral |
| oedemaHistory | Current swelling with shared reported heart failure, a subset of cardiac history | oedema |
| currentSwellingBreath | Separate positive current swelling and current breathlessness records. Clarify timing. No automatic association in the narrative | oedema, oedemaNhs |

The speech, resting breathlessness, chest discomfort and haemoptysis alerts also run in orthopnoea. Haemoptysis extends to oedema. Current chest pain can pair with explicitly current breathlessness from either breathing pathway. See the M02 sources below. A source dispute keeps an unresolved safety item visible. An explicit conflict between speech limitation and denied current breathlessness, or pink frothy sputum and denied cough or sputum, withholds the conflicting statements while preserving the direct warning.

This is a subset of the guidance. The common supervisor banner does not encode different referral times or UK contact instructions. Upper limb assessment is limited. No examination, pitting grade, complete clot, airway, renal, pregnancy or sleep-disorder assessment, functional class or probability estimate. See `tests/fluidHistory.test.ts` for branch, safety, coverage, source and narrative fixtures, `tests/engine.test.ts` for the full gate sweep and `tests/workspace.spec.ts` for production flows.

## M03-01a · adult palpitations and possible blackout

On 2026-12-13 (Riyadh) the five documents below returned HTTP 200 in Cloud. The listed passages were inspected and paraphrased. This brought the bank to 20 citation records across 19 documents. All 62 new definitions have a source for their subject. Prompt wording, branching, priority, combinations, translation and escalation text are local educational adaptations. The same 36 earlier definitions still use `practice`.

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

See src/content/respiratory.ts, src/content/cardiac.ts, src/content/fluidHistory.ts, src/content/exertional.ts, src/content/cyanosis.ts, src/content/expectoration.ts, src/content/breathingSymptoms.ts, src/content/sleepHistory.ts, src/content/emesis.ts, src/content/haematemesis.ts, src/content/stoolBleeding.ts and src/content/diarrhoea.ts. Register paired current findings in concurrentAlerts and test both episodes, including reversals. Set relevantTo on a shared prompt to limit eligibility to encounters containing one of those symptoms. Use witness only for gated, direct collateral questions in the witness section. Register a symptom in the domain model and bilingual catalog. Use group from builder.ts, register the bank in questions.ts and route each applicable warning in sources.ts. Keep shared semantic keys only for identical questions. The also list shares definitions across pathways while preserving separate answers. Check new sections in workspace and report. Reuse the shared profile only if source, subject and time match. Add sections in dependency order, and include them in the presentation order. Add citation metadata only after reading the source. Declare bilingual labels, patient prompts, coded fields and report object phrases or one value slot. For example `rest` uses `is('exertion')` and `restTime` uses `is('rest')` with minute bounds. Their combined sentence preserves each supporting ID. Add typed predicates and a separate warning with references, trigger evidence and draft rationale if warranted. No scripts or raw HTML in data.

Increment the content version when assumptions change. Test reachable positive and negative branches, unknowns, stale context, report evidence and both languages. Run validation, engine and browser regression. Review content with a qualified specialty clinician and bilingual reviewer, record date, reviewer, limitations and approval scope only when supplied. The current schema only allows drafts. No import or migration path exists yet. Do not silently reinterpret historic facts.
