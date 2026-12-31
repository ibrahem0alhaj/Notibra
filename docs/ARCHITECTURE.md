# Architecture · Quality 1

[BodyFigure](../src/features/BodyFigure.tsx) draws original local SVG contours, landmarks and markers. It shares 48 view-specific IDs and bilingual labels from [anatomy](../src/content/anatomy.ts) with the native checkbox list. The geometry stays fixed in RTL. The region buttons use one Tab stop and arrow navigation. The view and keyboard position are transient. The active account drives pressed and checked states. The overlay for the other question uses only the active answer from the same episode. Stale or disputed alternatives stay out of the overlay. Regions and optional text share an account revision in the encounter. Clearing the last region and text returns the answer to unasked. Origin and spread have independent evidence IDs. Chest and pleuritic radiation use the existing gated `whereTo` answer, including its stale-answer review. Other mapped episodes use `bodySpread`. All twelve mental health histories omit the body map. The map never infers answers to warning or location predicates. Labels are rendered in the requested language when displayed.

React renders a single static workspace. Vite builds relative assets with Tailwind CSS and local fonts. Vite preloads eight local modules. Six cover neurology, mental health, haematology, musculoskeletal histories, infection events and the remaining questions. Teaching has its own module. References, formats and domain definitions share another. Interview actions require no additional imports. No runtime backend. The only canonical clinical state is the immutable Encounter held by Workspace. Navigation, language settings, theme, search text and incomplete numeric input are transient UI state. Clearing unmounts the entire workspace and assigns new random IDs. Theme and language can survive clear, never case data.

## Shared episode answers

The [episode families](../src/content/episodeFamilies.ts) allow one explicit grouping or merge across compatible histories. The original complaint ID remains the address for episode answers. The parent-first projection includes a definition once if it applies to any selected path. It recalculates encounter relevance, the warning rule union, acute pairs, safety priority, evidence and teaching from those same paths. Validation requires one start and one overall duration per family. No text similarity or chronology inference is involved.

The undo action restores the prior set of paths only while the encounter revision is unchanged. A later split moves the selected answer groups and their descendants, preserving the available paths in both episodes. A merge transfers original account IDs, sources and entry numbers. A disagreement remains unresolved until the user reviews it. A timeline association has no effect on scope.

## Focused interview

Chief offers six shortcuts. Browse reads the catalog and search uses the full bilingual index. Only explicit selection creates an episode. Patient context remains a separate section.

Workspace remembers each episode’s last section and the question key within each section. QuestionIndex lists eligible questions with their current answer or review status. Only the focused card mounts. The section progress bar uses documented counts. Next follows unasked or conflicting questions in section order, skipping recorded unavailable answers. Back and the question list allow explicit review. A section’s first visit opens its first unanswered question when possible. The sidebar omits the focused question from suggestions. Review links focus the safety or clarification heading. Priority filtering only narrows the clarification list. A navigation jump records the prior episode, section, question, tab and scroll position. Return checks eligibility again after edits. A removed question falls back to the first eligible question in that section and a removed section falls back to the initial assessment. Partial numbers belong to the unasked account revision and cannot populate the presentation. Warnings, gaps and formats continue to use the encounter overview across all episodes.

The encounter ID stays internal. For repeated complaints, [episodeLabels](../src/features/episodeLabels.ts) selects a short, distinct location or timing detail from active, undisputed answers. It quotes free text in its original language. If no detail distinguishes an episode, the label uses recording order. Reordering the history leaves that order unchanged. Edits can change a label while navigation, evidence and warning acknowledgement continue to use stable IDs.

## Tremor and gait disturbance

[Tremor](../src/content/tremor.ts) and [gait disturbance](../src/content/gait.ts) share question definitions for onset, recovery and associated changes. Each episode owns its answers, including medication timing. Previous neurological history, its detail and the antithrombotic screen belong to the encounter. A report of shaking during a walking episode does not create a tremor episode.

Rest, sustained posture and purposeful action can coexist. Each controls its own follow-ups. Baseline mobility, current mobility, falls and acute injury remain accessible independently of a confirmed walking change. Only an unknown or unsure count opens a separate recall question. A positive count or explicit recall satisfies [`reportedFall`](../src/content/sources.ts) for follow-ups, review and teaching. More than one opens the recurrent pattern. Near falls have their own branch.

[Assessment](../src/engine/session.ts) flags a denial or zero count that conflicts with specific recent fall harm. As with a sudden change and a general denial, disputed facts leave the presentation while positive safety evidence remains visible. Changing an activating answer invalidates dependent evidence. Reopening the branch requires confirmation.

## Neurological weakness and numbness

[Two histories](../src/content/neurologicalDeficits.ts) share targeted prompts and safety rules. Each episode retains its own movement, sensation, distribution, sequence, source and medication timing. Only `neuroStart` places the change on the timeline. Last usual function and discovery also accept approximate values. Neither supplies missing onset. Selecting muscle weakness creates a different episode with its existing questions. Search can offer both for “weakness” or “ضعف”.

The neurological background, its details and current use of anticoagulants or antiplatelets use the existing encounter keys. Changing use invalidates dependent timing in every episode. A combined one-sided or waking change can refer to either movement or feeling. Only explicit denials of both conflict with that combined response. The [engine](../src/engine/session.ts) preserves direct warning evidence while disputed statements stay out of factual reports and teaching. See [examples](../tests/deficitPresentation.test.ts).

## Seizure and loss of consciousness

[Event questions](../src/content/neurologicalEvents.ts) apply to two explicit complaint choices. Each receives its own answers, including when search terms overlap with syncope. Both reuse selected [cardiac prompts](../src/content/cardiac.ts) and the existing observation of responsiveness. The timeline uses `episodeWhen` and `spellDuration`. Time unconscious, observed time without response, movement duration and time to usual function are separate estimates. Only reported loss opens the unconscious interval. Ten targeted background questions, including previous neurological illness and its details, use encounter scope.

Current observer checks remain available regardless of witness permission or reported loss. Availability opens permission, which admits direct collateral evidence. Withdrawing it makes dependent answers stale until reconfirmed. A disagreement about a fall or full recovery requires clarification. So do reported loss with unchanged awareness and complete recovery with continuing convulsions or unresponsiveness. Factual presentation withholds disputed statements and their dependent details. Direct urgent evidence can still trigger a warning. Correcting one account leaves independent triggers active.

## Mental health histories

[Functional impairment](../src/content/functionalImpairment.ts) stores baseline, course, affected tasks, gaps in help and first-hand observations per episode. Current support and personal safety use the encounter. A person can report greater difficulty with no activity lost and zero days missed. The count requires an explicit report of work or study difficulty. New evidence about a lost task or harder work alongside a denial of daily limitations requires clarification, as do conflicting accounts of abrupt decline or unmet basic needs. The engine withholds conflicting statements and dependent details from the four outputs. Direct safety evidence still prompts supervision. Withdrawing witness permission invalidates the linked observations.

[Personal safety and background](../src/content/mentalHistory.ts) use encounter addresses for current concerns, recent harm, lifetime attempts, immediate support and background. All twelve presenting histories reuse definitions for earlier thoughts, function and previous help at separate episode addresses. Interview cards include a private discussion reminder in the interface language. Patient wording and report language stay independent.

[Panic attacks](../src/content/panic.ts), [hallucinations](../src/content/perceptions.ts) and [delusions](../src/content/beliefs.ts) add one shared question on immediate danger from others. Current physical symptoms and events during a spell have different keys. The [shared definitions for changes in perception and thinking](../src/content/mentalChanges.ts) keep each answer in its own episode. The private discussion reminder stays visible for these histories.

[Mania](../src/content/mania.ts) and [sleep disturbance](../src/content/sleepDisturbance.ts) reuse the same immediate danger question. Lifetime `highEnergy` and its dependent `lessSleepNeed` keep encounter scope. Episode `energyRise`, `sleepNeed`, `sleepDifficulty` and `sampleSleep` are independent. Each can change without supplying an answer to another. The existing depressive history keeps its own `moodSleep`. [Breathing histories](../src/content/sleepHistory.ts) share work requiring vigilance and a prior sleep study with the new sleep pathway. Current observations, incidents and events during sleep belong to the selected complaint. Its private witness questions depend on `mentalWitness`. Respiratory histories retain `sleepWitness`.

[Substance use](../src/content/substanceUse.ts) shares earlier concerns about overdose, reported seizures or confusion after reducing alcohol and previous care across use episodes. Each episode records its own substances, routes, amounts, timing, changes, combinations and possible exposures. [Behaviour change](../src/content/behaviourChange.ts) keeps the previous routine, last usual behaviour, speed of change, function and observations local to the episode. Both histories reuse the shared danger question. Timing text is preserved verbatim. The engine cannot deduce overlap or assign a cause from it.

[Self-harm](../src/content/selfHarm.ts) and [suicide](../src/content/suicide.ts) share the current course of thoughts, current plan timing, immediacy of access, concern about acting soon, immediate support needs and an existing crisis plan with its availability. These seven encounter fields appear when either history is present. Earlier intent, actions, physical effects and witness details use episode addresses. The two histories reuse physical danger checks from the bleeding, substance use and sleep histories without importing a diagnosis or linking separate events automatically.

The engine flags a directly observed injury needing attention alongside a denial of that concern. A witness hearing a statement about suicide alongside a denial of telling anyone also needs clarification. Both rules keep the positive safety signal, exclude conflicting statements and withhold dependent details from reports. A report of no immediate intent can coexist with intent earlier. A witness who heard nothing cannot negate what someone told another person.

A separate account is optional for each episode. Changing `mentalWitness` withdraws dependent witness details and warnings. Direct safety prompts do not depend on permission for an additional account or on the opening symptom. [Conflict rules](../src/engine/session.ts) flag harmful commands despite a denial of voices and observed confusion or marked overactivity despite a direct denial. The same check covers breathing or responsiveness, sudden change and slowing described by a witness. Reported opioid overlap can also conflict with a denial of combined use. Contradictory statements stay out of factual reports. A specific positive warning remains actionable. Disputed answers to the same question require account review.

[Content validation](../src/content/validate.ts) requires encounter warnings to use only shared inputs. Each relevant pathway can surface them. The [overview](../src/engine/overview.ts) keeps one copy per rule and fingerprints it with the encounter and supporting answer revisions. The log shows shared history without assigning the finding to the first complaint. Reordering leaves the acknowledgement intact. A changed trigger requires a fresh acknowledgement. Episode rules retain their own links and revision histories.

## Vaccination, animal and food and water histories

The three new [event histories](../src/content/catalog.ts) reuse `eventStart` and `eventDuration` for the concern, the acute illness checks and shared immune background. Episode evidence includes timing of immune impairment, actual dose dates, possible injury and food or water contact. A prior reaction refers to the history before the visit or dose under discussion. Earlier dose count and access to a record remain independent of receiving that dose.

[Animal routes](../src/content/animals.ts) have independent safety questions. A correction to any route invalidates common exposure timing and assessment details. Injury questions depend on bites or scratches, while saliva and bat details have their own parents. [Conflict review](../src/engine/session.ts) withholds a general denial of contact that conflicts with a specific route. It also catches a denial of diarrhoea alongside a direct report of profuse watery stools. The direct safety triggers remain available.

[Food, drinking water and swimming](../src/content/foodWater.ts) open independent branches. Shared timing and illness in others depend on the active combination of routes. The interviewee’s bowel and vomiting answers reuse GI definitions in this episode only. Notification, personal symptoms and warnings work without a confirmed exposure. No keyword in a description can activate a warning.

## Travel, exposure and contact histories

The [catalog](../src/content/catalog.ts) gives each history an independent episode. The [timeline](../src/content/events.ts) records when the concern arose and its duration, even if the suspected event is later denied. Travel dates, contact intervals, exposure times and symptom onset remain separate reports. No text parsing joins them. The existing fever interview keeps its own `travel`, `travelInfo`, `contact` and `rigors` answers.

The three interviews reuse acute illness questions and four existing [warning rules](../src/content/sources.ts). Each has a fifth rule for its own evidence. Shared immune history opens a separate timing question in each episode. Editing the shared history makes dependent timing answers stale across the encounter. A change in a possible fluid route requires confirmation of the combined timing and assessment details. Other direct route answers stay active.

A report of current feverishness can conflict with a denial of fever since departure. A report of contact with active lung TB can conflict with a broader denial of contact. [Conflict review](../src/engine/session.ts) withholds the inconsistent statements and dependent details. Independently recorded positive safety evidence remains available. Competing accounts of the same answer require explicit resolution.

## Chills and rigors

[Chills](../src/content/chills.ts) and [rigors](../src/content/rigors.ts) reuse question definitions across two episode types. Each episode has its own reports of feeling cold, shaking, feverishness, measured temperature, recent medicines and timing. The existing fever question `rigors` asks about teeth chattering in its own episode. It cannot populate `shakeEpisode` or `shakeNow`. The shared immune history can open `immuneDuring` separately in each episode. Correcting the shared answer retires dependent answers across episodes.

Affirmative answers about both symptoms open the overlap question. Confirmed overlap opens the order question in the rigors interview. Recovery requires reported shaking and an explicit denial of ongoing shaking. Witness details require a separate answer about permission and witness availability. Correcting the patient's account leaves the witness account intact. [Conflict review](../src/engine/session.ts) flags inconsistent reports of current shaking, overlap or responsiveness. A direct positive observation can still trigger a warning when another question contradicts it. The presentation withholds conflicting claims.

## Weight loss and recurrent infections

[Weight loss](../src/content/weight.ts) retains one episode type and its endocrine questions. The same intent predicate opens the assessment branch and prompts review. Only a partly intentional loss opens the question about the extra amount. Changing intent can retire those details while leaving the reported total in place.

[Oncology history](../src/content/oncology.ts) reuses past and active cancer answers. The encounter holds the recalled care, immune history and family history. Care timing, immune overlap and recent use of medicines that lower immunity belong to the episode. Correcting a shared parent can invalidate details in several episodes. An answer about repeated infections in a weight loss episode never supplies the opening answer for [recurrent infections](../src/content/recurrentInfections.ts).

Current illness, rapid deterioration, persistent symptoms and an unusual infection can be recorded independently of recurrence. A positive recurrence answer opens the spacing and recovery questions. Symptoms that cleared and symptoms that persisted have separate follow-ups. Explicit overlap requires both underlying reports in the same episode.

## Swollen lymph nodes and night sweats

[Swollen nodes](../src/content/lymphadenopathy.ts) and [night sweats](../src/content/nightSweats.ts) use the same episode questions for a possible swollen gland and recent night sweating. Each episode owns its answers. The overlap prompt requires both reports in that episode. The site can still be described when the nature of a lump is uncertain. Growth and collarbone location remain independently answerable. A denial of a lump alongside either observation creates a clarification. Current feverishness with a denial for the episode also needs clarification.

Possible TB contact and reduced immunity each use one shared history with dependent details. Their timing belongs to the active episode. Changing a shared answer can withdraw timing evidence in several episodes. Changing a local answer affects only its own branch. The airway and systemic review rules reuse active evidence across the two pathways. A separate report of a low overnight glucose reading can prompt review even if sweating is denied. The teaching summary uses local source metadata.

## Fatigue and pallor

[Fatigue](../src/content/fatigue.ts) and [pallor](../src/content/pallor.ts) share [definitions](../src/content/haematology.ts) with bruising and bleeding. The same tiredness prompt has an independent answer in each episode. Each interview asks about overlap only after both symptoms have been reported in that episode. The first observer is a history detail. The source of each answer is tracked separately.

Prior anaemia, iron deficiency and gastric surgery or absorption problems belong to the encounter. Editing a shared parent withdraws dependent details across interviews. Medicine timing, prior assessment for this episode and recovery after effort stay local. The [conflict checks](../src/engine/session.ts) flag denials that contradict more specific reports. An independent report of sudden widespread pallor still triggers review if the account also describes a local change only. The factual formats withhold disputed claims.

## Bruising and bleeding

[Easy bruising](../src/content/bruising.ts) and [bleeding](../src/content/bleeding.ts) use [common questions](../src/content/haematology.ts) at two levels. Previous procedures, bleeding disorder, transfusion, family history, periods and medicine use belong to the encounter. Each episode records its own sites, timing of medicines, associated features and direct safety answers. A shared answer can therefore affect several episodes. Editing it invalidates dependent details across those episodes until reconfirmed. Each repeated episode retains its own evidence links.

Current bleeding and bleeding at any point in the episode are separate questions. Stopping time needs an explicit denial of current bleeding and a reported episode. Overlap requires both findings and an explicit timing answer in the same episode. Neither the complaint label nor a separate history supplies that answer. The current bleeding warning can combine an episode answer with shared medicine use or a reported diagnosis.

[Conflict checks](../src/engine/session.ts) flag a denial of bleeding in the episode alongside reports such as heavy bleeding or bleeding now. A direct danger answer remains available for safety review. Unresolved disagreement between sources on the same question withholds that answer. Disputed facts stay out of both the factual formats and educational comparisons. See [clinical limits](CLINICAL_CONTENT.md#m03-08-bruising-and-bleeding).

## Movement, skin, mouth and digital changes

[Restricted movement](../src/content/movement.ts) reuses the joint interview and onset. [Skin and oral histories](../src/content/mucocutaneous.ts) and [digital colour changes](../src/content/raynaud.ts) reuse `otherStart` and `duration`. Each answer has its own episode address, even when the same question appears in two interviews. A single spell, a continuous sore and the overall symptom history can have different durations. The three modules load with the existing local musculoskeletal asset.

The encounter holds previous connective tissue disease and details once for skin, mouth and digital changes. Each episode records timing separately. The existing reduced immunity history also applies to skin and mouth symptoms. Correcting either shared answer withdraws its dependent details until reconfirmed. An alert for fever with reduced immunity requires fever and explicit overlap in the same episode. A separate alert requires skin and mouth symptoms and explicit concurrence in one episode. A skin change recorded elsewhere cannot supply the tight skin evidence for a digital episode.

Direct danger questions stay available with an uncertain chief concern. [Structured conflicts](../src/engine/session.ts) include a healed sore with a persistent or enlarging sore, or denial of limitation alongside complete loss of movement from pain. When only one joint is affected, complete pain-related loss of movement also conflicts with partial movement at worst or denial that pain limited movement. The factual report withholds conflicting evidence. A positive safety answer remains reviewable. See [clinical limits](CLINICAL_CONTENT.md#m03-07e-to-g).

## Back and muscle histories

[Back pain](../src/content/back.ts) and [the two muscle histories](../src/content/muscle.ts) reuse [activity, course and prior care prompts](../src/content/musculoskeletal.ts). Each episode stores its own answers. Its start can appear on the timeline. Direct safety questions remain available when the presenting symptom is uncertain. The existing neurological, breathing and urine questions use pathway-specific references.

Cancer history and statin use belong to the encounter. Back pain with a cancer history needs a positive pain answer in the relevant episode. Medication review requires use near that episode and a reported muscle symptom there. Correcting the shared answer invalidates dependent details across episodes. Changing one episode's timing leaves the others intact. Strength loss and pain have separate branches. Their coincidence needs an explicit answer.

The [report](../src/presentation/report.ts) pairs patient-reported peak and current pain scores. Back pain radiation and side can share a sentence when the same informant provided both. Each sentence retains both answer revisions. Different sources keep separate attribution. See [safety and evidence limits](CLINICAL_CONTENT.md#back-and-muscle-histories).

## Joint histories

[Four interviews](../src/content/joints.ts) share definitions for danger signs, pain, swelling and stiffness. Each episode owns its observations, onset, symptom duration and timing of stiffness. Reported swelling has a different key from peripheral oedema. The encounter holds replacement surgery, prior joint disease and family history once. Changing the shared replacement answer invalidates each episode’s answer about new symptoms in a replaced joint.

A reported hot joint can prompt review on its own. The combined morning stiffness and swelling rule needs both observations in the same episode. Only the separate overlap questions address whether symptoms occurred in the same joint at the same time. See [clinical limits](CLINICAL_CONTENT.md#m03-07-joint-histories).

## Endocrine histories

[Weight](../src/content/weight.ts) separates the presenting change (`weightDown` or `weightUp`) from intent, amount and measurement evidence. The older associated symptom key `weightLoss` specifically asks about unintended loss. It cannot supply direction or intent for a different complaint. Sudden gain with a denial of gain puts the two statements into review. The direct warning stays visible.

[Thirst and urine volume](../src/content/waterBalance.ts) reuse [urinary questions](../src/content/urinary.ts) with episode-local answers. Ambiguous search terms offer both frequency and volume. A single episode can document thirst, actual drinking, frequency, volume per void and 24-hour change independently. The metabolic rules can also run in urinary frequency and weight loss. Their components must belong to one episode. The existing current breathlessness and swelling pair remains available in weight gain.

Kidney and diabetes histories, head injury or pituitary history and family history of high output have encounter scope where applicable. Changing the shared head or pituitary history invalidates the relative timing in each affected episode. Original estimates remain text. The native question selector isolates free text for reading mixed units in RTL. See [sources and limitations](CLINICAL_CONTENT.md#m03-06-endocrine-histories).

## Urinary histories

[Template 18](../src/content/urinary.ts) reuses question definitions across three pathways. A selected complaint supplies the original wording only. The presence of each symptom, timing, baseline, pregnancy possibility and catheter use are episode answers. The shared history of a recent urinary procedure can enable a timing question in each episode. Correcting that history invalidates the dependent answers across episodes. The six urinary warning predicates read only one episode at a time.

[Source records](../src/content/urinarySources.ts) carry either a publisher access date or a date for a supplied excerpt. Validation checks this distinction. The references and reasoning views label the evidence route in both languages. Displaying a citation requires no network access.

## Fact lifecycle

1. A confirmed complaint has a random ID, stable episode number, original wording and scoped answers including onset and overall duration. Bilingual search proposes candidates only. Approximate durations stay quoted and order is manual. A shared address occurs once per encounter. Instance addresses include the complaint ID, even for repeated uses of the same question definition.
2. Each address can hold several accounts. Each observation carries an encounter-specific revision ID, source and original episode number where applicable. Context defaults to student entry. Other answers default to patient, or collateral for new questions when that sole source was selected. Selecting another source adds an account. Editing the same account replaces that entry. This is not an audit trail. A merge can leave several entries from the same role. The editor identifies them individually. No personal identifiers are needed.
3. Unasked entries assert nothing. Different non-unasked responses block the active value until reconciled. Matching responses can use one representative, with the other records available to inspect. Choosing an account preserves alternatives. A new edit reopens review if disagreement remains. Unknown, unsure, declined and not applicable are distinct from false and zero. Out-of-range numbers remain unrecorded.
4. In src/engine/session.ts a bounded parent-first projection evaluates three-valued predicates over active answers. Unknown stays unknown through negation. Parent edits invalidate all recorded descendants, even across sections, including true-to-true context changes. A stale answer needs explicit confirmation. Operations in src/engine/episodes.ts move a whole dependency group to split. A same-pathway merge retains both wordings and source records, and marks descendants of duplicate parent records stale. No different pathways are automatically unified.
5. The overview assembles shared items once plus eligible per-episode items. Priority, conflict, conditional relevance, complaint and critical personal safety questions before general context, then stable manual episode and authored order control suggestions. Coverage counts each complaint and each eligible, undisputed question with an active answer or explicit **Not applicable** status. The latter supplies no clinical value. Review shows it under associated symptoms or directly below the section totals for other questions. Unasked, unknown, unsure, declined and unresolved items remain gaps. Clearing restores a gap if the question is still eligible. Changing eligibility changes the denominator. No-complaint state reserves one missing slot.
6. Each complaint evaluates only its applicable warning rules. Cross-episode matching requires two explicit current reports from distinct episodes, pairing breathlessness with chest pain, swelling or a blue or grey change, or pairing chest pain with a blue or grey change. Coughing up possible blood now can also pair with current breathlessness, chest pain or a blue or grey change. It makes no causal inference. Critical source disputes stay visible for urgent clarification. Structured inconsistencies such as a current severity above peak or incompatible vomiting answers withhold conflicting statements while direct positive safety prompts remain visible. Acknowledging a rule records the trigger versions and any relevant episode numbers in memory. It never hides the prompt or implies clearance.
7. The presentation groups shared context, each complaint in user order and the remaining shared history. Every statement links to current observation IDs or the confirmed complaint ID, with language and template version. It excludes disputed, stale and missing facts. Quoted original text is never parsed as a fact. Human review is necessary for prose, timing and contradictions across different questions or contexts. No import, persistence or export.

## Cardiac history and attribution

In src/content/cardiac.ts, `relevantTo` activates encounter-level definitions once when at least one applicable complaint exists. Shared observations use the existing encounter address. `also` reuses a definition at separate episode addresses. The validator checks parent availability across all eligible paths and checks each alert route. Shared inputs to an applicable warning, such as age in a blackout history, enter safety coverage once. Each warning identifies its episode context and flags shared inputs. Each episode keeps its own acknowledgement.

Explicit unknown or unsure loss permits witness, recovery and injury questions. This is a visibility rule only. The reported interval of unconsciousness and loss-dependent alerts require a positive answer. Changing loss invalidates dependent answers even when the new state would still allow the same prompts. A direct witness prompt requires a collateral source. Other accounts can disagree about the event, recovery and witness availability. A single witness role cannot represent multiple independent observers of an event. Since v3 the template links current and persistent palpitations in one sentence only for the same source.

## Position, sleep and swelling

The respiratory and fluidHistory modules reuse the same episode definitions for compatible questions in dyspnoea and orthopnoea. A single encounter address holds heart failure history across applicable pathways. The alert input index promotes shared and reused questions to safety gaps where relevant. The two independent roots `flat` and `wake` allow a nocturnal history even if lying flat is denied. Leg side, arm side and fluctuation drive separate branches. A left-to-right change invalidates earlier unilateral details even when the same questions stay visible.

`concurrentAlerts` accepts pairs of positive binary predicates. The overview joins only active, nonconflicting observations from distinct episodes. It keeps the two evidence links and the acknowledgement fingerprint for that pair. The direct question about breathlessness during swelling has separate timing and can trigger by itself. Template v4 records the selected pathways as concerns. It never derives a diagnosis, chronology or causal link from a pair.

## Activity and limb symptoms

The exertional module uses separate keys for symptom onset distance, baseline and current stopping distances, leg pain ratings and chest symptoms. The shared arterial history and procedure branch use encounter scope. Daily function and recovery stay episode-specific. Template v5 treats the two complaint selections as concerns. A contradictory peak pain rating withholds the conflicting statements and answered details that depend on them, while direct positive alerts remain visible.

The existing current chest pain and breathlessness rule also runs within a single activity history. The cross-episode pass skips same-episode pairs, so each pair has one fingerprint. Reports of swelling during a period and symptoms specifically while swollen use a separate gated rule. They cannot substitute for current swelling.

## Reported colour change

The cyanosis module records appearance as a history. Template v6 introduces the complaint as a concern. Observer identity by role, visibility, comparison with usual colour and witness availability remain separate. Only a direct collateral source can supply the gated witness description. When the observer changes, availability and description require reconfirmation. General medicines and cardiopulmonary history use encounter scope. Medicine changes relative to the episode, limb changes and current symptoms use complaint scope.

The validator checks concurrent rules against an explicit set of current binary keys. Only `blueNow` supplies the colour side of either new pair. Neither the earlier `colourChange` question, which includes pallor, nor episode-specific symptoms establish that current observation. Sudden limb changes in this pathway can involve arms or legs. They cannot answer the lower-limb questions in a separate claudication interview.

## Sputum and possible blood

Template v7 frames both histories as concerns. In src/content/expectoration.ts the current cough question `bloodNow` and `bloodOther` cover different settings. A positive, unknown or unsure answer to either opens questions about possible bleeding. Editing either parent invalidates those details even when the other still opens the branch. A positive direct warning can come from an answer to a follow-up. Only explicit current findings without conflict can complete a concurrent pair, within one episode or across episodes. The older `blood` prompt does not specify current timing.

Reported phlegm, difficulty clearing it, usual pattern and previous episodes are distinct. Each complaint has its own amounts, timing and exposure context. Encounter-wide contact and drug history are shared. Editing `antithrombotic` invalidates medicine timing in every dependent episode. Denied cough conflicts with current coughing up possible blood or severe or worsening cough. Denied phlegm conflicts with reported pink frothy sputum. Direct positive alerts remain even when contradictory statements are withheld.

## Wheeze and breathing-related chest pain

Template v8 frames both pathways as concerns. In src/content/breathingSymptoms.ts the shared `possible` predicate allows clarification after a positive, unknown or unsure answer. A dependent answer may itself be a safety trigger. Only `wheezeNow` can supply current whistling in a pair. The untimed `wheeze` answer on other pathways and `wheezeEarlier` cannot. Changing either sound parent requires renewed confirmation of dependent evidence. Witness descriptions require a collateral source.

The pleuritic interview reuses the chest pain profile and exertional branches at its own episode address. Ordinary breathing, deep inspiration, pain on coughing, avoiding deep breaths and breathlessness have separate keys. Peak zero with current chest pain conflicts with `now` in either pain pathway. Reported inhaler use, triggers and pain at onset stay episode-specific. Secondhand smoke, family history and previous urgent care are encounter facts. No symptom or treatment is inferred from a free-text response.

## Sleep accounts and priorities

Template v9 introduces each sleep complaint as a concern. In src/content/sleepHistory.ts the patient can relay a description without a direct witness. Direct observations require availability and collateral attribution. The two current danger questions use `observerOnly` to allow a student or collateral entry. A student is the default unless a sole collateral source was selected. Neither question waits for the sleep observer. Prior sleep assessment, vigilance at work and sedating substance history are shared. Episode timing, changes, waking and daytime effects remain separate.

Safety questions can be critical to ask even when a positive answer only prompts supervisor review. Alert priority controls the action. The overview sorts immediate warnings first, preserves current pairs and treats disputes as immediate unless confined to supervisor-only rules. The strip and review panel use the same action. Correcting one event leaves other active warnings intact. These educational prompts do not classify patients.

## Digestive symptoms and possible blood

Template v10 frames the three new complaints as concerns and labels non-profile student text, numeric and choice entries. Each statement keeps its revision links. The structured checks in emesis.ts distinguish an urge, dry heaves, effortless return and vomiting independently. A reported current abdominal pain answer is available in abdominal pain and all three new pathways. Only `abdNow` with `haemNow` can activate the new current pair. It requires active, undisputed evidence on both sides.

In haematemesis.ts, reports now, earlier and of unclear origin can each open the material description. An explicit unknown or unsure status also allows description. An appearance choice can prompt urgent clarification without assigning a source. The ordering question requires a positive report with vomiting. Cough and swallowing evidence have independent addresses. The same anticoagulant or antiplatelet history is used across sputum, haemoptysis and haematemesis, with timing stored for each episode. Changing the shared answer invalidates all dependent timings. Medication history never assigns a cause or suggests a medication change.

## Bowel histories

Template v11 keeps each new complaint tentative. The bowel section follows symptom-specific questioning and stays within the episode. In stoolBleeding.ts, possible blood and reported dark stool have separate branches. Colour, texture and the three exposure histories do not supply a current bleeding answer. An uncertain account can open a description. Only explicit, active, undisputed answers to `blackNow` or `rectalNow` can form a current pair with `abdNow` or `haemNow`. A changed parent requires follow-up evidence to be reconfirmed. Shared medication and past history are recorded once where relevant. Dose timing around the episode, stool estimates and weight change stay local.

In diarrhoea.ts, duration bands open early or long-course prompts. A zero count in the last 24 hours can coexist with earlier loose stools. A positive count or duration can conflict with formed-only stool. Direct positive warning evidence remains visible for contradictions between questions while contradictory statements and their dependent details are withheld. Disputed source accounts require separate reconciliation. No natural-language inference or automatic chronology.

## Bowel habit and abdominal size

Template v12 introduces all three concerns tentatively. The new modules reuse question definitions through `also`. Baseline is relative to each episode. Seven-day bowel movement count, 24-hour loose stool count, last stool or gas and current inability to pass either have distinct keys. A zero count never supplies an inability answer. `giOperation` and its description remain shared. Editing that history invalidates each dependent `surgerySequence` separately.

An alternating pattern conflicts with an exclusively hard, soft formed or loose account. Incompatible shape and change answers, or a direct report of bloody diarrhoea with uniformly formed or hard stool, require review. Positive direct concerns remain visible. `visibleNow`, `noGasNow` and `noStoolNow` can each pair with `abdNow` across or within episodes. Earlier visible change, a broad swelling answer from another history or a sensation of fullness cannot supply current size evidence. The bloating overlap rule requires reports in the same episode and asks the user to check their sequence.

## Swallowing and burning symptoms

Template v13 treats all three new selections as concerns. A broad search can offer both swallowing interviews or both chest pain and heartburn. Shared background includes the immune and swallowing histories. Prior chest infections reuse the existing encounter answer. Recent recurrence, immune treatment timing, return of food, intake, possible blood and symptom ratings belong to individual episodes. Correcting a shared parent invalidates each affected follow-up separately.

The assessment checks selected contradictions between general and specific difficulty, current chest symptoms and the broader history, and peak versus current or last-swallow ratings. A last swallow without pain can coexist with earlier pain. Contradictory facts and their dependent claims stay out of the narrative. Direct positive safety evidence can still require review. The new concurrent warning uses only explicit, undisputed `chestBurnNow` and `dyspNow` answers. Neither a meal association nor a denial of chest pain overrides those answers. The two links retain their respective episode and source.

## Reported yellowing and upper abdominal pain

Template v14 introduces a tentative complaint for possible yellowing. The catalogue ID `jaundice` and the existing abdominal question key `jaundice` have distinct roles. Selecting a pathway supplies no positive answer. The dedicated interview separates the eyes and skin. Descriptions may follow uncertainty. A shared report of a procedure can open separate timing questions in multiple episodes. A correction invalidates each dependent account.

The general abdominal pathway retains its broad regions. `upperAbd` now asks for the original site. `upperSite` captures the strongest upper region, including both right and central or another area. Site changes invalidate migration and regional detail. Initial site, meal and posture histories remain independent of a change within the upper abdomen. Changing the broad region invalidates upper details too. The rule sweep exercises conjunctions of location and symptom gates. The two branches share general pain questions and add no separate complaint IDs.

`abdNow` and `abdIntensity` describe current abdominal pain. `now` is always current chest pain. A zero abdominal peak cannot suppress a separate chest warning. Direct danger signals survive structured contradictions while conflicting statements and current pairs using disputed evidence are withheld. Free text is never parsed for warnings or stale locations. See the fictional corrections in jaundice.test.ts, upperPain.test.ts and workspace.spec.ts.

## Adult dizziness and vertigo

Both paths reuse episode definitions for neurological changes, chest pain, headache, loss of consciousness and gastrointestinal symptoms. Recurrent headache history is shared once across these paths. Changing it invalidates the timing comparison separately in each episode. An existing headache or blackout complaint supplies no answers to the balance history.

The time pattern gates spell length, frequency and intervals. The postural branch explores the delay on rising. A positional spinning question requires affirmative spinning and onset with head movement. Worsening alone cannot open it. A finished single spell with ongoing symptoms, continuous current symptoms with a denial, and severe nausea with nausea denied require clarification. Direct safety signals stay visible. No rule parses a quoted duration or infers that symptoms began together.

## Four presentation formats · template v40

[Movement examples](../tests/__snapshots__/movementPresentation.test.ts.snap) use `tremorEpisode` and `gaitChange` for the factual openings. An unanswered concern stays provisional. A direct denial has its own wording. The reasoning summary distinguishes shaking, walking and fall context, with supporting evidence and gaps scoped to the relevant episode.

[Event examples](../tests/__snapshots__/neuroEventPresentation.test.ts.snap) keep the selected concern separate from reported loss. Incomplete recovery has explicit wording for both informants. The reasoning summary compares observed movements and the circumstances of reported loss using structured evidence. It cannot infer either from the description alone.

[Functional impairment examples](../tests/__snapshots__/functionPresentation.test.ts.snap) distinguish the selected concern from the answer about a lost activity. Grouped findings can share the same ending about timing within an episode. The reasoning comparison requires positive structured evidence. It excludes unresolved conflicts and never infers decline from a narrative or the presence of assistance.

[Self-harm and suicide examples](../tests/__snapshots__/safetyPresentation.test.ts.snap) show `harmEpisode` and `earlierIntent` with their distinct timeframes. Without those answers the opening describes a possible concern. Shared warning links keep the current episode selected. Episode evidence links select the episode that supplied the answer.

[Substance use and behaviour change examples](../tests/__snapshots__/useBehaviourPresentation.test.ts.snap) cover both languages and all four formats. The openings use `useEpisode` and `behaviourEpisode`. The reports retain separate evidence for the person and the witness. The reasoning summary links comparisons to the selected episode and shows outstanding questions separately.

The mania and sleep openings use `energyRise` and `sleepDifficulty` when answered. Search terms do not establish a diagnosis. The [eight examples](../tests/__snapshots__/moodSleepPresentation.test.ts.snap) distinguish reduced sleep need, disrupted sleep, shared danger and an informant’s observations. The educational comparisons use active evidence separately for each period.

The panic, perception and belief histories use answers about the spell, individual sensory experiences and reported concerns for their openings. [Bilingual examples](../tests/__snapshots__/experiencePresentation.test.ts.snap) show shared safety evidence once, episode details and informant attribution. The brief, standard and long formats keep confirmed warning inputs. The separate reasoning summary links to the supporting history and outstanding questions.

The depressive symptoms and anxiety openings use direct `lowMood` and `anxious` answers. Short formats retain functional changes, interest, worry, avoidance and critical findings. Personal safety statements keep separate links for current and earlier concerns, explicit denials and available support. See [eight fictional outputs](../tests/__snapshots__/mentalPresentation.test.ts.snap).

Direct `vaccineReceived` and `animalContact` answers can supply the opening. Food and water retain a possible-exposure opening because no single route represents the entire history. The shorter formats give priority to the product, timing, symptom details, animal, injury site, meal and water sources. The three teaching comparisons link to their own evidence and gaps. See the [eight bilingual examples](../tests/__snapshots__/prevention.test.ts.snap).

The travel, exposure and contact openings use `tripTaken`, `exposureConcern` and `contactEpisode`. Without a direct answer the opening describes a possibility. Short reports prioritise the itinerary, exposure details, contact setting, timing and warning evidence. Teaching comparisons retain separate source and gap links. [Bilingual examples](../tests/__snapshots__/contacts.test.ts.snap) include repeated evidence across the three histories.

The v29 openings use `chillEpisode` and `shakeEpisode`. The `spells` section groups the event details. Factual formats link to the individual answers and preserve the source of direct witness observations. The separate teaching comparisons use active episode evidence and show missing information. Neither a search match nor a complaint selection supplies a positive answer.

The direct opening for recurrent infections uses `haemInfections`. The `infections` section participates in interview navigation and factual rendering. Brief selection includes frequency, sites, clearing between bouts, extra weight loss, assessment outcome and explicit answers on overlap. Both teaching comparisons use the same active evidence and show missing information separately.

Swollen gland and night sweat openings depend on direct answers. The brief selection includes site, size, tenderness, nights affected, soaking, cool surroundings and explicit overlap or separation. The two concerns alone cannot establish timing. The separate teaching comparisons retain links to their supporting and missing evidence.

Fatigue and pallor use direct episode answers in the opening. An unanswered or uncertain concern stays tentative. Short reports prioritise functional change, sites and concurrence. The two teaching comparisons use active evidence and list gaps separately.

The easy bruising and bleeding openings introduced in v25 use the direct episode answers. A new unexplained bruise alone cannot establish easy bruising. A denial of current bleeding alone cannot exclude an earlier bleed. The shorter formats prioritise location, course and safety evidence. Two separate comparisons cover bruising and bleeding patterns.

The four openings added in v24 distinguish a selected concern from an answered symptom question. Searching for Raynaud opens a history of reported colour changes. Shorter formats prioritise sites, movement, skin appearance, ulcer course and digital spells. Each new teaching comparison has its own evidence and gaps in the Clinical Reasoning Summary.

Joint sites and sides, affected joints, timed stiffness and pain scores receive priority in oral reports. The broad duration and its minute estimate share a sentence only for the same informant. The patient's peak and current pain can share a sentence. Each pair retains both revision IDs. Separate sources keep their own sentences.

AR-01 keeps the interface, spoken prompts and report independent. Answer controls and factual evidence follow the interface. The teaching comparisons and their answer links follow the report. Each navigation arrow follows its own control's direction. The front and back views retain the patient's anatomy in both directions.

[Display formatting](../src/presentation/report.ts) isolates original text from adjacent labels. A map detail has its own directional boundary inside the quoted region list so a Latin unit follows its number in an Arabic sentence. Approximate times keep the qualifier outside the original value. [Arabic measure forms](../src/content/formats.ts) apply only to structured minutes and metres. No formatting writes back to answers or changes warning evidence.

The selector lives in Workspace, survives a jump to an answer and resets with the encounter. The report language remains independent of interface and interview language. The sidebar preview always uses factual sentences. The long case preserves the full narrative. The brief and standard formats select active answer IDs before composing sentences, so grouping cannot pull in unrelated answers. Both retain critical items, warning inputs, core history and representation of each answered episode. Selected children bring their active parents. Within the remaining space, positive findings and salient context precede details and lower-priority negatives. Optional material generally stays in the long case. The soft budgets of 14 and 36 observations approximate oral lengths. No case is padded or cut off mid-sentence.

An explicit episode-wide answer can open the report in place of a tentative concern. [The mapping](../src/content/formats.ts) permits 32 direct binary questions and one ungated comparison. For urine volume, the opening preserves the source and the reported direction over 24 hours, including similar, lower or variable output. The opening links to both the complaint and answer and consumes the answer once. A missing or disputed answer leaves the concern alone. Onset and duration follow as separate statements in the same editable section. A repeated complaint is identified without implying which episode happened first.

The two oral formats retain the direct answer, pain severity and usual and current urinary counts when recorded. Specific episode denials compete for remaining space in the brief report. Only selected patient answers within one episode can form a combined chest pain description, paired urinary counts or a sentence contrasting associated symptoms. Each linked answer keeps its own revision ID. Other sources retain their attribution.

The reasoning engine reads the same Overview, separately for each episode. A topic needs explicit predicate evidence. Matching leaves, curated binary comparisons, contrasting values and neutral context link to revision IDs. Gaps link to eligible questions, including disputed accounts. Conflict filtering precedes predicate evaluation. Inactive answers, acknowledgements, complaint labels and free text cannot trigger a comparison. Citations render locally with source scope and limitations. Teaching has no write path to the encounter or factual templates.

## Section editing and timeline

Workspace holds unverified wording separately from Encounter. Each draft belongs to one format, output language, episode (or shared history) and section. A reasoning episode has its own teaching draft. The first edit saves the generated wording and source IDs for comparison. Changed wording, missing sections and revised evidence trigger review. Teaching comparisons also retain the original evidence display for changes that leave the teaching pattern unchanged. Accepting the updated generation removes the draft after confirmation. Keeping a draft updates its comparison baseline and preserves the unverified label. Withdrawn sections remain available separately. Only current generated statements can open live answer links. No edit goes into the live summary, clinical facts, teaching predicates or alerts.

The optional terminology table maps structured binary question keys to whole bilingual report phrases before source attribution and negation. Original text and stored codes are unchanged. Timing fields accept a separate approximate flag, preserved in accounts and included in agreement checks. The report shows the qualifier outside the original quotation.

The overview derives an ordered event for each complaint plus the encounter date. Both timeline views use the interview's record and resolve operations. Validation requires one ungated text field each for onset and duration per pathway. User links connect stable episode IDs without changing factual statements. A merge remaps links and removes duplicates and self-links. A split leaves links on the original episode.

Calendar checks accept Western and Arabic-Indic digits. Only complete year, year-month and year-month-day strings enter Gregorian comparisons. Partial dates retain their entered precision and only disjoint ranges can contradict the chosen order. Approximate values, relative expressions and unknowns supply no sortable date. Impossible dates, onset after the encounter and reversed order flag the affected fields for clarification and withhold them from generated histories. Source disagreements remain separate until explicitly resolved. No automatic sorting or conversion of a duration to a date.

## Extensions and limits

Language choices are independent. Codes stay constant while prompts, choices and grammar change. Direction is set at document, question and narrative level with bidirectional isolation of free text. Question content lives outside React. A development-only inspector displays rule IDs, never logged values. Pure functions are exercised by tests/engine.test.ts. End-to-end tests target the production bundle.

Repeated medication and condition records, multiple named collateral roles without personal identifiers, broader chronology checks and scale testing remain open. Do not equate repeated keys across events. Calculator and scripted case entities belong to their respective future modules. Keep them separate from reported facts. See ROADMAP.md.

Runtime dependencies and versions are in package-lock.json. React, React DOM, scheduler and Tailwind use MIT terms, Lucide includes ISC and inherited notices, Inter and Noto Sans Arabic use OFL 1.1. The pulse logo and chest line illustration were drawn for this project. See public/THIRD_PARTY_NOTICES.txt for bundled notices. Recheck notices on dependency changes.
