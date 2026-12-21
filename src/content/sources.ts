import {
  L,
  version,
  type Citation,
  type Source,
  type Question,
  type Symptom,
  type Rule,
  type Predicate,
} from '../domain/model.ts'
import { neuroEventSources } from './neuroEventSources.ts'
import { substanceSources } from './substanceSources.ts'
import { mentalSources } from './mentalSources.ts'
import { preventionSources } from './preventionSources.ts'
import { eventSources } from './eventSources.ts'
import { spellSources } from './spellSources.ts'
import { haematologySources } from './haematologySources.ts'
import { rheumatologySources } from './rheumatologySources.ts'
import { spineMuscleSources } from './spineMuscleSources.ts'
import { jointSources } from './jointSources.ts'
import { endocrineSources } from './endocrineSources.ts'
import { urinarySources } from './urinarySources.ts'
import {
  movementPaths,
  deficitPaths,
  neuroEvents,
  safetyPaths,
  moodSleepPaths,
  perceptionPaths,
  mentalPaths,
  eventPaths,
  acuteInfectionPaths,
  spellPaths,
  oncologyPaths,
  nodeSweatPaths,
  fatiguePallorPaths,
  haemPaths,
  surfacePaths,
  musclePaths,
  jointPaths,
  metabolicPaths,
  waterPaths,
  urinaryPaths,
  dizzyPaths,
} from './catalog.ts'
import { dizzinessSources } from './dizzinessSources.ts'
import { abdominalSources } from './abdominalSources.ts'
import { upperGiSources } from './upperGiSources.ts'
const accessed = '2026-12-12'
const nice = {
  publisher: 'NICE',
  title: 'Recent-onset chest pain of suspected cardiac origin: assessment and diagnosis (CG95)',
  date: '2016-11-30',
  url: 'https://www.nice.org.uk/guidance/cg95/chapter/Recommendations',
  accessed,
}
export const sources: Record<Exclude<Source, 'practice'>, Citation> = {
  ...neuroEventSources,
  ...substanceSources,
  ...mentalSources,
  ...preventionSources,
  ...eventSources,
  ...spellSources,
  ...haematologySources,
  ...rheumatologySources,
  ...spineMuscleSources,
  ...jointSources,
  ...endocrineSources,
  ...urinarySources,
  ...dizzinessSources,
  ...abdominalSources,
  ...upperGiSources,
  gasSymptoms: {
    publisher: 'National Institute of Diabetes and Digestive and Kidney Diseases',
    title: 'Symptoms & Causes of Gas in the Digestive Tract',
    date: '2021-06',
    accessed: '2026-12-14',
    url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/gas-digestive-tract/symptoms-causes',
    part: 'What are the symptoms of gas? including Bloating and distention, and When should I talk with a doctor about my gas symptoms?',
    setting:
      'US public information. Sensation and perceived size are distinct reports. Neither measures gas or abdominal girth.',
    rationale: L(
      'Ask separately about a feeling of fullness and any visible increase in size. Clarify pain, changes in stool or gas and effects on daily life.',
      'اسأل بشكل منفصل عن الإحساس بالامتلاء وأي زيادة ظاهرة في حجم البطن. استوضح الألم وتغيّر البراز أو الغازات والأثر على الحياة اليومية.',
    ),
  },
  bloatingNhs: {
    publisher: 'NHS',
    title: 'Bloating',
    date: '2026-01-21',
    accessed: '2026-12-14',
    url: 'https://www.nhs.uk/symptoms/bloating/',
    part: 'Symptoms, Causes, Non-urgent advice, Urgent advice and Immediate action required',
    setting:
      'UK public information adapted for adult interview prompts. No local triage or treatment protocol.',
    rationale: L(
      'Check accompanying pain, vomiting, fever and difficulty passing urine, stool or gas. Sudden severe pain, possible blood in vomit or severe breathing difficulty can need emergency help.',
      'استوضح الألم والقيء والحمّى وصعوبة إخراج البول أو البراز أو الغازات. قد يستدعي الألم الشديد المفاجئ أو احتمال وجود دم في القيء أو صعوبة التنفس الشديدة مساعدة طارئة.',
    ),
  },
  bloatingReview: {
    publisher: 'American Family Physician',
    title: 'Gas, Bloating, and Belching: Approach to Evaluation and Management',
    date: '2019-03-01',
    accessed: '2026-12-14',
    url: 'https://www.aafp.org/afp/2019/0301/p301',
    part: '99(5), 301–309. Evaluation including Alarm Symptoms, Dietary History, Tables 1–2 and the bloating and distention entries in the testing table',
    setting:
      'Older US clinical review. History and alarm features only. No diagnosis or testing recommendation.',
    rationale: L(
      'Clarify the course, daily variation, meals, early fullness, bowel movements and previous surgery. Check for associated warning symptoms.',
      'استوضح مسار الأعراض وتغيّرها خلال اليوم وعلاقتها بالوجبات والشبع المبكر والتبرّز والجراحة السابقة. تحقّق من الأعراض التحذيرية المصاحبة.',
    ),
  },
  constipationHistory: {
    publisher: 'MSD Manual Professional',
    title: 'Constipation',
    date: '2026-10',
    accessed: '2026-12-14',
    url: 'https://www.msdmanuals.com/professional/gastrointestinal-disorders/symptoms-of-gastrointestinal-disorders/constipation',
    part: 'Evaluation, History and Red flags',
    setting:
      'Adult clinical review. Severe new difficulty is explored across ages. No age cut-off, examination or diagnosis.',
    rationale: L(
      'Compare frequency, form, effort and emptying with the usual pattern. Ask about medicines, prior surgery, bleeding, vomiting and worsening symptoms.',
      'قارن عدد مرات التبرّز وقوام البراز والجهد والإفراغ بالمعتاد. اسأل عن الأدوية والجراحة السابقة والنزف والقيء وتفاقم الأعراض.',
    ),
  },
  constipationNiddk: {
    publisher: 'National Institute of Diabetes and Digestive and Kidney Diseases',
    title: 'Symptoms & Causes of Constipation',
    date: '2018-05',
    accessed: '2026-12-14',
    url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/symptoms-causes',
    part: 'Symptoms, When should I see a doctor? and What causes constipation?',
    setting: 'Older US public guidance. Adult history only. Associations do not establish cause.',
    rationale: L(
      'Ask about painful passage, changes in diet, drinks, activity and medicines. Clarify inability to pass gas, constant pain, bleeding, fever, vomiting, lower back pain and unintended weight loss promptly.',
      'اسأل عن ألم التبرّز وتغيّر الغذاء والسوائل والنشاط والأدوية. استوضح سريعًا تعذّر إخراج الغازات والألم المستمر والنزف والحمّى والقيء وألم أسفل الظهر ونقص الوزن دون قصد.',
    ),
  },
  bowelRoutine: {
    publisher: 'National Institute of Diabetes and Digestive and Kidney Diseases',
    title: 'Diagnosis of Constipation',
    date: '2018-05',
    accessed: '2026-12-14',
    url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/diagnosis',
    part: 'Medical and family history',
    setting: 'Older US patient information. Adult interview topics only.',
    rationale: L(
      'Check changes in frequency, weight and activity, medicines, previous operations and family history. Ask where any possible blood was seen.',
      'استوضح التغيّر في عدد مرات التبرّز والوزن والنشاط والأدوية والعمليات السابقة والتاريخ العائلي وموضع ما يشبه الدم.',
    ),
  },
  bowelSymptoms: {
    publisher: 'NHS',
    title: 'Symptoms of bowel cancer',
    date: '2026-09-04',
    accessed: '2026-12-14',
    url: 'https://www.nhs.uk/conditions/bowel-cancer/symptoms/',
    part: 'Main symptoms, When and where to get medical help',
    setting:
      'UK public information. Symptoms are nonspecific. No cancer attribution, waiting period or referral algorithm.',
    rationale: L(
      'Explore changes from usual stool form and frequency, persistent urges, blood, abdominal symptoms and unintended weight loss. Changes deserve review even if intermittent.',
      'استوضح تغيّر قوام البراز وعدد المرات عن المعتاد واستمرار الإلحاح والدم وأعراض البطن ونقص الوزن دون قصد. تستحق التغيّرات المراجعة حتى لو كانت متقطّعة.',
    ),
  },
  habitHistory: {
    publisher: 'NICE',
    title: 'Irritable bowel syndrome in adults (CG61)',
    date: '2017-04-04',
    accessed: '2026-12-14',
    url: 'https://www.nice.org.uk/guidance/cg61/chapter/Recommendations',
    part: '1.1 opening and 1.1.1.1, 1.1.1.2 and 1.1.1.4',
    setting:
      'Adults with possible IBS. History topics adapted to general bowel concerns. No criteria, score or diagnostic inference.',
    rationale: L(
      'Ask sensitively about form, urgency, leakage, incomplete emptying, mucus, relation to meals or defecation and effects on daily activities.',
      'اسأل بلطف عن القوام والإلحاح والتسرّب وعدم اكتمال الإخراج والمخاط وعلاقة الأعراض بالوجبات أو التبرّز وتأثيرها في النشاط اليومي.',
    ),
  },
  looseHistory: {
    publisher: 'MSD Manual Professional',
    title: 'Diarrhea',
    date: '2026-04',
    accessed: '2026-12-13',
    url: 'https://www.msdmanuals.com/professional/gastrointestinal-disorders/symptoms-of-gastrointestinal-disorders/diarrhea',
    part: 'Opening, Complications, Etiology, Evaluation (History, Red flags and Interpretation)',
    setting:
      'Adult interview. No clinical classification, measurement of stool mass or attribution of cause.',
    rationale: L(
      'Separate loose stool from frequency, urgency and leakage. Clarify night symptoms, weight change, blood, possible pus, fever, recent antibiotics and exposures.',
      'ميّز رخاوة البراز عن كثرة التبرّز والإلحاح والتسرّب. استوضح الأعراض الليلية وتغيّر الوزن والدم وما يشبه الصديد والحمّى والمضادات الحيوية والتعرّضات الأخيرة.',
    ),
  },
  acuteDiarrhoea: {
    publisher: 'American Family Physician',
    title: 'Acute Diarrhea in Adults',
    date: '2022-07',
    accessed: '2026-12-13',
    url: 'https://www.aafp.org/afp/2022/0700/acute-diarrhea',
    part: '106(1), 72–80. Opening definitions and Initial Evaluation (History and Table 3)',
    setting:
      'US clinical review. Adult exposure histories and warning features. No diagnostic testing or treatment rules.',
    rationale: L(
      'Ask about travel, water, shared food, sick contacts, recent admission and immune suppression. Fainting, confusion or reduced urine may signal serious illness.',
      'اسأل عن السفر والماء والوجبات المشتركة ومخالطة المرضى والتنويم الحديث وتثبيط المناعة. قد يشير الإغماء أو التشوّش أو نقص البول إلى مرض خطير.',
    ),
  },
  chronicDiarrhoea: {
    publisher: 'American Family Physician',
    title: 'Chronic Diarrhea in Adults: Evaluation and Differential Diagnosis',
    date: '2020-04-15',
    accessed: '2026-12-13',
    url: 'https://www.aafp.org/afp/2020/0415/p472',
    part: '101(8), 472–480. Opening definition, History, Tables 1–2 and Diagnostic Approach',
    setting:
      'Older US review. Predominantly loose stools for over four weeks. Limited applicability to immune suppression.',
    rationale: L(
      'Clarify night symptoms, food triggers, previous assessments and effects on daily life. Unintended weight loss or persistent blood needs particular attention.',
      'استوضح الأعراض الليلية وارتباطها بالأطعمة والتقييمات السابقة وتأثيرها على الحياة اليومية. انتبه خصوصًا لنقص الوزن دون قصد أو استمرار ظهور الدم.',
    ),
  },
  diarrhoeaNiddk: {
    publisher: 'National Institute of Diabetes and Digestive and Kidney Diseases',
    title: 'Symptoms & Causes of Diarrhea',
    date: '2024-09',
    accessed: '2026-12-13',
    url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/diarrhea/symptoms-causes',
    part: 'Symptoms, symptoms of dehydration and malabsorption, When should I seek a doctor’s help? (including Additional symptoms for adults)',
    setting:
      'US public guidance, adult subset. Reported frequency and duration are prompts for review only.',
    rationale: L(
      'Ask about severe pain, frequent vomiting, fluid losses and stool appearance. Seek prompt review for six or more loose stools per day or diarrhoea lasting over two days. Other changes may need help sooner.',
      'اسأل عن الألم الشديد وتكرار القيء وفقد السوائل ومظهر البراز. يلزم تقييم عاجل عند تكرار البراز الرخو ست مرات أو أكثر يوميًا أو استمرار الإسهال لأكثر من يومين. قد تحتاج تغيّرات أخرى إلى مساعدة قبل ذلك.',
    ),
  },
  bowelFamily: {
    publisher: 'National Institute of Diabetes and Digestive and Kidney Diseases',
    title: 'Diagnosis of Diarrhea',
    date: '2024-09',
    accessed: '2026-12-13',
    url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/diarrhea/diagnosis',
    part: 'Medical and family history',
    setting: 'US public information. Family history without identifiers.',
    rationale: L(
      'Ask about digestive conditions and food intolerance in the family. Keep family reports distinct from personal diagnoses.',
      'اسأل عن أمراض الجهاز الهضمي وعدم تحمّل الأطعمة في العائلة. ميّز تاريخ العائلة عن التشخيصات الشخصية.',
    ),
  },
  stoolNhs: {
    publisher: 'NHS',
    title: 'Bleeding from the bottom (rectal bleeding)',
    date: '2026-11-13',
    accessed: '2026-12-13',
    url: 'https://www.nhs.uk/symptoms/bleeding-from-the-bottom-rectal-bleeding/',
    part: 'Signs, When and where to get medical help (including immediate action), Common causes',
    setting: 'UK public advice, adult subset. Local escalation wording and questions about timing.',
    rationale: L(
      'Ask separately about colour, clots, amount and continuous passage. Food and iron can change colour but cannot exclude bleeding. Large clots, heavy or non-stop bleeding need emergency help.',
      'اسأل بشكل منفصل عن اللون والكتل والكمية واستمرار النزول. قد يتغيّر اللون بسبب الطعام أو الحديد ولا يستبعد ذلك النزف. تستدعي الكتل الدموية الكبيرة أو النزف الغزير أو المستمر مساعدة طارئة.',
    ),
  },
  lowerBleeding: {
    publisher: 'American Family Physician',
    title: 'Acute Lower Gastrointestinal Bleeding: Evaluation and Management',
    date: '2020-02-15',
    accessed: '2026-12-13',
    url: 'https://www.aafp.org/afp/2020/0215/p206',
    part: '101(4), 206–212. Table 1 and Outpatient Evaluation',
    setting:
      'Older US clinical review. History prompts only. No assumption about the source or referral criteria.',
    rationale: L(
      'Ask about timing, quantity, bowel habits, exposures, family history and recent procedures. Even painless bleeding after a biopsy or polyp removal may need emergency assessment.',
      'استوضح التوقيت والكمية وعادات التبرّز والتعرّضات والتاريخ العائلي والإجراءات الحديثة. قد يستدعي النزف بعد أخذ خزعة أو استئصال سليلة تقييمًا طارئًا حتى دون ألم.',
    ),
  },
  giBleeding: {
    publisher: 'MSD Manual Professional',
    title: 'Overview of Gastrointestinal Bleeding',
    date: '2025-11',
    accessed: '2026-12-13',
    url: 'https://www.msdmanuals.com/professional/gastrointestinal-disorders/gastrointestinal-bleeding/overview-of-gastrointestinal-bleeding',
    part: 'Opening, Etiology, Evaluation (History, Red flags and Interpretation)',
    setting:
      'Adult history. Clinical signs adapted to reported changes only. No volume or score thresholds.',
    rationale: L(
      'Ask what happened before the material appeared, how often and how much. Separate possible blood from the total volume. Fainting or reduced urine can be concerning even with a vague estimate.',
      'اسأل عمّا سبق ظهور المادة وعن عدد المرات والكمية. ميّز كمية ما يشبه الدم عن الكمية الكلية. قد يستدعي الإغماء أو نقص البول الانتباه حتى لو كان التقدير غير دقيق.',
    ),
  },
  upperBleeding: {
    publisher: 'American Family Physician',
    title: 'Upper Gastrointestinal Bleeding in Adults: Evaluation and Management',
    date: '2020-03-01',
    accessed: '2026-12-13',
    url: 'https://www.aafp.org/afp/2020/0301/p294',
    part: '101(5), 294–300. Corrected article, Risk Factors, Table 1 and Clinical Presentation',
    setting: 'Older US review. Adult history and medication exposure only.',
    rationale: L(
      'Ask privately about medicines, alcohol, liver disease, earlier bleeding and bleeding disorders. A reported exposure cannot establish the cause. Do not suggest medication changes.',
      'اسأل على انفراد عن الأدوية والكحول وأمراض الكبد وسوابق النزف واضطراباته. لا يحدّد التعرّض المذكور السبب. لا تقترح تعديل الأدوية.',
    ),
  },
  emesis: {
    publisher: 'MSD Manual Professional',
    title: 'Nausea and Vomiting',
    date: '2026-06',
    accessed: '2026-12-13',
    url: 'https://www.msdmanuals.com/professional/gastrointestinal-disorders/symptoms-of-gastrointestinal-disorders/nausea-and-vomiting',
    part: 'Opening, Some Causes, Evaluation (History, Red flags, Interpretation)',
    setting: 'Adult history. Observation prompts cannot establish physical signs or causes.',
    rationale: L(
      'Ask what came up, how forcefully and when. Check abdominal symptoms, bowel transit, medicines, exposures and neurological changes even when the description is uncertain.',
      'اسأل عمّا خرج وكيف خرج ومتى. استوضح أعراض البطن وخروج البراز والغازات والأدوية والتعرّضات والتغيّرات العصبية حتى عند عدم وضوح الوصف.',
    ),
  },
  emesisHistory: {
    publisher: 'MedlinePlus Medical Encyclopedia (A.D.A.M.)',
    title: 'Nausea and vomiting – adults',
    date: '2025-07-22',
    accessed: '2026-12-13',
    url: 'https://medlineplus.gov/ency/article/003117.htm',
    part: 'Causes, When to Contact a Medical Professional, What to Expect at Your Office Visit',
    setting: 'Adult history. Public guidance. No numeric cutoffs inferred from estimates.',
    rationale: L(
      'Clarify frequency, relation to food, fluid intake, last urine, travel and illness among people sharing a meal. Timing alone cannot explain the illness.',
      'استوضح التكرار والعلاقة بالطعام وشرب السوائل وآخر تبول والسفر ومرض من شاركوا الوجبة. لا يكفي التوقيت لتحديد السبب.',
    ),
  },
  retch: {
    publisher: 'US National Cancer Institute',
    title: 'Nausea and Vomiting Related to Cancer Treatment (PDQ®) – Health Professional Version',
    date: '2025-03-10',
    accessed: '2026-12-13',
    url: 'https://www.cancer.gov/about-cancer/treatment/side-effects/nausea/nausea-hp-pdq',
    part: 'Overview, Pathophysiology of N&V',
    setting: 'Adult oncology terminology only. Extended to symptom descriptions.',
    rationale: L(
      'Distinguish the urge to vomit from dry heaving without bringing anything up. Both can occur in the same illness as vomiting.',
      'فرّق بين الإحساس بالرغبة في القيء ومحاولة القيء دون خروج شيء. قد يحدث كلاهما خلال فترة يصاحبها قيء أيضًا.',
    ),
  },
  emesisReview: {
    publisher: 'American Family Physician',
    title: 'Evaluation and Treatment of Nausea and Vomiting in Adults',
    date: '2024-05',
    accessed: '2026-12-13',
    url: 'https://www.aafp.org/afp/2024/0500/nausea-vomiting-adults',
    part: '109(5), 417–425. Public abstract and opening definitions only',
    setting: 'Adults in primary care. Full text restricted. No treatment guidance used.',
    rationale: L(
      'Clarify which symptom limits daily life, its pattern, triggers and relief. Effortless return of food differs from forceful vomiting. Ask about both.',
      'استوضح العرض الذي يؤثر في الحياة اليومية ونمطه وما يزيده أو يخفّفه. يختلف رجوع الطعام دون جهد عن القيء بقوة، فاسأل عن كليهما.',
    ),
  },
  vomitNhs: {
    publisher: 'NHS',
    title: 'Diarrhoea and vomiting',
    date: '2023-12-21',
    accessed: '2026-12-13',
    url: 'https://www.nhs.uk/conditions/diarrhoea-and-vomiting/',
    part: 'Urgent advice, Immediate action required, Causes',
    setting: 'Adult subset of UK public guidance. Review due 2026-12-21.',
    rationale: L(
      'Ask directly about green or bloody vomit, inability to retain fluids, pain and changes in breathing or alertness. Do not wait for a complete history to seek help.',
      'اسأل مباشرة عن القيء الأخضر أو الدموي وتعذّر الاحتفاظ بالسوائل والألم وتغيّر التنفس أو الوعي. لا تنتظر اكتمال القصة لطلب المساعدة.',
    ),
  },
  fluidLoss: {
    publisher: 'NHS',
    title: 'Dehydration',
    date: '2026-05-01',
    accessed: '2026-12-13',
    url: 'https://www.nhs.uk/conditions/dehydration/',
    part: 'Symptoms, Causes, Urgent advice, Immediate action required',
    setting: 'UK public guidance, adult subset. No estimate of fluid deficit.',
    rationale: L(
      'Ask about fluid intake, losses, changes in urine and persistent dizziness on standing. These reports may need urgent review and cannot determine hydration status.',
      'اسأل عن شرب السوائل وفقدها وتغيّر البول واستمرار الدوخة عند الوقوف. قد تتطلب هذه الأعراض تقييمًا عاجلًا ولا تحدد حالة السوائل في الجسم.',
    ),
  },
  headInjury: {
    publisher: 'NHS',
    title: 'Head injury and concussion',
    date: '2025-05-29',
    accessed: '2026-12-13',
    url: 'https://www.nhs.uk/conditions/head-injury-and-concussion/',
    part: 'Urgent advice after recent head injury',
    setting: 'UK public guidance. Adult subset only.',
    rationale: L(
      'Vomiting after recent head injury needs urgent review. Establish the sequence without assuming the injury caused the vomiting.',
      'يحتاج القيء بعد إصابة حديثة في الرأس إلى تقييم عاجل. استوضح التسلسل دون افتراض أن الإصابة هي السبب.',
    ),
  },
  snoringHistory: {
    publisher: 'MSD Manual Professional',
    title: 'Snoring',
    date: '2026-07',
    accessed: '2026-12-13',
    url: 'https://www.msdmanuals.com/professional/neurologic-disorders/sleep-and-wakefulness-disorders/snoring',
    part: 'Opening, risk factors, Evaluation (History, Red flags, Interpretation), general measures',
    setting: 'Adult history. Position and observer limits adapted to interview questions.',
    rationale: L(
      'Ask about loudness, variation and effects on others. An observer may notice interruptions that the person cannot recall. Sound alone cannot establish the cause.',
      'اسأل عن علو الصوت وتفاوت الشخير وتأثيره على الآخرين. قد يلاحظ الشاهد توقفات لا يتذكرها الشخص. الصوت وحده لا يحدّد السبب.',
    ),
  },
  sleepHistory: {
    publisher: 'NICE',
    title:
      'Obstructive sleep apnoea/hypopnoea syndrome and obesity hypoventilation syndrome in over 16s (NG202)',
    date: '2021-08-20',
    accessed: '2026-12-13',
    part: '1.1.1–4 Initial assessment, 1.2.1–2 Rapid assessment, 1.3.1–2 Diagnostic tests',
    url: 'https://www.nice.org.uk/guidance/ng202/chapter/1-Obstructive-sleep-apnoeahypopnoea-syndrome',
    setting:
      'Adults. Sleep history and context only. UK sleep service priorities are not local triage criteria.',
    rationale: L(
      'Ask about sleep quality, waking symptoms, daytime function, cardiac history and work requiring vigilance. Lack of sleepiness does not exclude a breathing problem.',
      'اسأل عن جودة النوم وأعراض الاستيقاظ والقدرة نهارًا وتاريخ القلب والعمل الذي يتطلب اليقظة. غياب النعاس لا يستبعد مشكلة في التنفس.',
    ),
  },
  sleepOverlap: {
    publisher: 'NICE',
    title: 'COPD–OSAHS overlap syndrome (NG202)',
    date: '2021-08-20',
    accessed: '2026-12-13',
    part: '3.1.1–3 Initial assessment',
    url: 'https://www.nice.org.uk/guidance/ng202/chapter/3-COPDOSAHS-overlap-syndrome',
    setting: 'Confirmed COPD in over 16s. Context extended to adult histories without assuming COPD.',
    rationale: L(
      'Clarify prior lung disease, waking headaches and leg swelling. These reports cannot establish impaired ventilation or an overlap syndrome.',
      'استوضح أمراض الرئة السابقة والصداع عند الاستيقاظ وتورّم الساقين. لا تثبت الإفادات ضعف التهوية أو تداخل متلازمتين.',
    ),
  },
  sleepSymptoms: {
    publisher: 'NHLBI',
    title: 'Sleep Apnea Symptoms',
    date: '2025-01-09',
    accessed: '2026-12-13',
    url: 'https://www.nhlbi.nih.gov/health/sleep-apnea/symptoms',
    part: 'Symptoms during sleep and while awake',
    setting: 'Adult symptom descriptions only',
    rationale: L(
      'Distinguish what others report from personal experiences such as dry mouth or fatigue.',
      'ميّز بين ما ينقله الآخرون وما يشعر به الشخص مثل جفاف الفم أو التعب.',
    ),
  },
  sleepDriving: {
    publisher: 'American Thoracic Society',
    title: 'Sleep Apnea, Sleepiness, and Driving Risk in Noncommercial Drivers',
    date: '2013-06-01',
    accessed: '2026-12-13',
    part: 'Summary of recommendations and Question 1',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5446185/',
    setting:
      'Older US guideline for noncommercial drivers with suspected or confirmed sleep apnoea. Adapted with NG202 for hazard history only.',
    rationale: L(
      'Ask directly about unintended sleep and recent crashes or near misses. Clarify other contributors and immediate risks. This history cannot determine fitness to drive.',
      'اسأل مباشرة عن الغفوة دون قصد والحوادث أو شبه الحوادث الأخيرة. استوضح العوامل الأخرى والخطر الحالي. لا تحدّد القصة أهلية القيادة.',
    ),
  },
  sleepNhs: {
    publisher: 'NHS',
    title: 'Sleep apnoea',
    date: '2026-05-11',
    accessed: '2026-12-13',
    part: 'Symptoms, Non-urgent advice and Getting tested',
    url: 'https://www.nhs.uk/conditions/sleep-apnoea/',
    setting: 'Adult symptom and prior test history only',
    rationale: L(
      'Ask about pauses, gasping, awakenings and previous assessment. A description cannot measure event frequency on a sleep study.',
      'اسأل عن التوقفات واللهاث والاستيقاظ والتقييم السابق. الوصف لا يقيس تكرار الأحداث في دراسة النوم.',
    ),
  },
  response: {
    publisher: 'Resuscitation Council UK',
    title: 'Adult basic life support Guidelines',
    date: '2025-10-27',
    accessed: '2026-12-13',
    part: 'Three steps to save a life and recognition of cardiac arrest',
    url: 'https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines',
    setting: 'Adult community emergency recognition. Observation prompts only.',
    rationale: L(
      'Distinguish present unresponsiveness or apparent absence of breathing from an earlier pause during sleep. Current danger requires immediate emergency involvement.',
      'ميّز بين عدم الاستجابة أو توقّف التنفس الظاهر الآن وتوقّف سابق أثناء النوم. الخطر الحالي يستدعي إشراك فريق الطوارئ فورًا.',
    ),
  },
  wheezing: {
    publisher: 'MSD Manual Professional',
    title: 'Wheezing',
    date: '2026-09',
    part: 'Opening, Some Causes of Wheezing, Evaluation (History, Physical examination, Red flags and Interpretation of findings)',
    url: 'https://www.msdmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/wheezing',
    accessed: '2026-12-13',
    setting: 'Adult subset. Sound phase and tiring adapted to reported observations only.',
    rationale: L(
      'Ask what was heard, when it started, how it differs from prior spells and what came with it. Tiring or altered alertness can indicate serious breathing difficulty.',
      'اسأل عن وصف الصوت وبدايته واختلافه عن النوبات السابقة والأعراض المصاحبة. قد يدل الإنهاك أو تغيّر الوعي على صعوبة تنفس شديدة.',
    ),
  },
  asthmaHistory: {
    publisher: 'BTS, NICE and SIGN',
    title: 'Asthma: diagnosis, monitoring and chronic asthma management (NG245)',
    date: '2024-11-27',
    part: '1.1.1–2 Clinical history, 1.4.1 Diagnosing occupational asthma, 1.5.1 Monitoring asthma control',
    url: 'https://www.nice.org.uk/guidance/ng245/chapter/Recommendations',
    accessed: '2026-12-13',
    setting: 'Adult history prompts extended to undifferentiated noisy breathing',
    rationale: L(
      'Ask about variation at night and away from work, possible triggers, family history and previous care. Reported sounds alone cannot confirm asthma.',
      'اسأل عن التغيّر ليلًا وبعيدًا عن العمل والمحفزات المحتملة والتاريخ العائلي والرعاية السابقة. وصف الصوت وحده لا يثبت الربو.',
    ),
  },
  asthmaSymptoms: {
    publisher: 'NHS',
    title: 'Asthma',
    date: '2025-04-07',
    part: 'Symptoms of asthma and Non-urgent advice',
    url: 'https://www.nhs.uk/conditions/asthma/',
    accessed: '2026-12-13',
    setting: 'UK public education adapted to adult symptom history',
    rationale: L(
      'Ask about possible triggers, night waking, limits on activity and any change in inhaler use. Do not assume the cause of noisy breathing.',
      'اسأل عن المحفزات المحتملة والاستيقاظ ليلًا وتأثر النشاط وأي تغيّر في استعمال البخاخ. لا تفترض سبب صوت التنفس.',
    ),
  },
  copdSaudi: {
    publisher: 'Saudi Ministry of Health',
    title: 'Chronic Obstructive Pulmonary Disease (COPD)',
    date: '2023-05-25',
    part: 'Causes, Symptoms and When to see a doctor',
    url: 'https://www.moh.gov.sa/en/healthawareness/educationalcontent/diseases/chest/pages/002.aspx',
    accessed: '2026-12-13',
    setting: 'Saudi public education, exposure history in adults',
    rationale: L(
      'Ask about secondhand smoke separately from smoking and workplace fumes. Symptoms and exposures alone cannot identify a specific lung disease.',
      'اسأل عن التدخين السلبي بشكل منفصل عن التدخين والأبخرة في العمل. لا تحدّد الأعراض والتعرّضات وحدها مرضًا رئويًا بعينه.',
    ),
  },
  allergicEmergency: {
    publisher: 'NHS',
    title: 'Anaphylaxis',
    date: '2023-06-21',
    part: 'Symptoms of anaphylaxis and Immediate action required',
    url: 'https://www.nhs.uk/conditions/anaphylaxis/',
    accessed: '2026-12-13',
    setting: 'UK public guidance, adult subset. Review due 2026-06-21 has passed.',
    rationale: L(
      'Sudden mouth or throat swelling, trouble swallowing or a change in alertness can be emergencies. Clarify exposures without waiting for a rash.',
      'قد يكون تورّم الفم أو الحلق المفاجئ أو صعوبة البلع أو تغيّر الوعي حالة طارئة. استوضح التعرّضات دون انتظار ظهور طفح.',
    ),
  },
  pleuriticHistory: {
    publisher: 'American Academy of Family Physicians',
    title:
      'Reamy, Williams and Odom. Pleuritic Chest Pain: Sorting Through the Differential Diagnosis. Am Fam Physician 96(5), 306–312',
    date: '2017-09-01',
    part: 'Opening description, Medical History and Table 3',
    url: 'https://www.aafp.org/pubs/afp/issues/2017/0901/p306.html',
    accessed: '2026-12-13',
    setting: 'Older clinical review used for descriptive adult history and concerning features',
    rationale: L(
      'Distinguish avoiding a painful breath from feeling short of breath. Ask about speed of onset, posture and associated symptoms. Pain with breathing can have serious causes.',
      'ميّز بين تجنّب النفس المؤلم والشعور بضيق النفس. اسأل عن سرعة البداية والوضعية والأعراض المصاحبة. قد يكون للألم مع التنفس أسباب خطيرة.',
    ),
  },
  pleurisy: {
    publisher: 'NHS',
    title: 'Pleurisy',
    date: '2026-09-16',
    part: 'Symptoms, Urgent advice and Immediate action required',
    url: 'https://www.nhs.uk/conditions/pleurisy/',
    accessed: '2026-12-13',
    setting: 'UK public guidance adapted to possible breathing-related chest pain in adults',
    rationale: L(
      'Ask how breathing, coughing and movement affect pain and where it spreads. Sudden pain, breathing difficulty or coughing up blood need prompt attention.',
      'اسأل عن أثر التنفس والسعال والحركة على الألم وأماكن انتشاره. يستدعي الألم المفاجئ أو صعوبة التنفس أو خروج الدم مع السعال اهتمامًا عاجلًا.',
    ),
  },
  embolism: {
    publisher: 'NHS',
    title: 'Pulmonary embolism',
    date: '2026-10-15',
    part: 'Symptoms, Immediate action required and Urgent advice',
    url: 'https://www.nhs.uk/conditions/pulmonary-embolism/',
    accessed: '2026-12-13',
    setting: 'UK public guidance, symptom prompts only for adults',
    rationale: L(
      'Sudden breathlessness, pain with inspiration, very fast heartbeat or passing out may signal serious illness. Clarify leg symptoms and any blood with coughing.',
      'قد يشير ضيق النفس المفاجئ أو الألم مع الشهيق أو التسارع الشديد للنبض أو الإغماء إلى مرض خطير. استوضح أعراض الساق وخروج الدم مع السعال.',
    ),
  },
  tbSaudi: {
    publisher: 'Saudi Ministry of Health',
    title: 'Tuberculosis',
    date: '2026-09-29',
    part: 'Symptoms and People at a higher risk of TB',
    url: 'https://www.moh.gov.sa/en/healthawareness/educationalcontent/diseases/infectious/pages/tuberculosis.aspx',
    accessed: '2026-12-13',
    setting: 'Public education, adapted for adults. No screening or escalation protocol.',
    rationale: L(
      'Ask about close contact, cough, blood in mucus, weight loss and night sweats. A history of contact or symptoms cannot establish infection.',
      'اسأل عن المخالطة القريبة والسعال والدم في البلغم ونقص الوزن والتعرّق الليلي. لا تثبت العدوى بمجرد المخالطة أو الأعراض.',
    ),
  },
  bloodNhs: {
    publisher: 'NHS',
    title: 'Coughing up blood (blood in phlegm)',
    date: '2024-06-13',
    part: 'Urgent advice and Immediate action required',
    url: 'https://www.nhs.uk/symptoms/coughing-up-blood/',
    accessed: '2026-12-13',
    setting: 'UK public guidance applied to adult histories',
    rationale: L(
      'Even a few streaks need urgent attention. Ask about more than a few spots or streaks, difficulty breathing, chest or upper back pain and very fast heartbeat.',
      'حتى الخطوط القليلة تستدعي اهتمامًا عاجلًا. اسأل عمّا يزيد على بضع نقاط أو خطوط، وصعوبة التنفس وألم الصدر أو أعلى الظهر والتسارع الشديد لضربات القلب.',
    ),
  },
  bloodHistory: {
    publisher: 'MSD Manual Professional',
    title: 'Hemoptysis',
    date: '2025-11',
    part: 'Evaluation, History and Red flags',
    url: 'https://www.msdmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/hemoptysis',
    accessed: '2026-12-13',
    setting: 'Professional evaluation adapted for adult history',
    rationale: L(
      'Clarify onset, recurrence, appearance, possible sources, medications and exposures. Blood noticed with cough can also have come from the nose or mouth.',
      'استوضح البداية والتكرار والمظهر والمصادر المحتملة والأدوية والتعرّضات. قد يكون مصدر الدم الملحوظ مع السعال الأنف أو الفم أيضًا.',
    ),
  },
  bloodReview: {
    publisher: 'American Family Physician',
    title: 'Hemoptysis: Evaluation and Management',
    date: '2022-02',
    part: '105(2), 144–151. Tables 1, 3, 4 and Initial Evaluation including History and Physical Examination',
    url: 'https://www.aafp.org/pubs/afp/issues/2022/0200/p144.html',
    accessed: '2026-12-13',
    setting: 'US review adapted for adult history and reported warning features',
    rationale: L(
      'Blood amount is hard to estimate. Ask about rate, breathing and ability to clear the airway immediately. Clarify other possible sources and recent procedures.',
      'يصعب تقدير كمية الدم. اسأل فورًا عن وتيرة النزف والتنفس والقدرة على تنظيف مجرى التنفس. استوضح المصادر الأخرى المحتملة والإجراءات الحديثة.',
    ),
  },
  vomitingBlood: {
    publisher: 'NHS',
    title: 'Vomiting blood',
    date: '2025-08-18',
    part: 'Opening description, Causes and Immediate action required',
    url: 'https://www.nhs.uk/symptoms/vomiting-blood/',
    accessed: '2026-12-13',
    setting: 'UK public guidance, adult subset',
    rationale: L(
      'Ask separately about vomiting blood or coffee-ground material. This needs urgent assessment even if the original source is unclear.',
      'اسأل بشكل مستقل عن تقيؤ الدم أو مادة تشبه تفل القهوة. يستدعي ذلك تقييمًا عاجلًا حتى لو لم يتضح المصدر.',
    ),
  },
  phlegmNhs: {
    publisher: 'NHS',
    title: 'Bronchiectasis',
    date: '2025-06-11',
    part: 'Symptoms, Urgent advice, Immediate action required, How bronchiectasis is diagnosed and Treatment to clear your chest',
    url: 'https://www.nhs.uk/conditions/bronchiectasis/',
    accessed: '2026-12-13',
    setting: 'UK public guidance. Symptom prompts extended to adults without a known diagnosis.',
    rationale: L(
      'Ask about recurrent infections, changes in cough and breathlessness, blood and difficulty bringing up phlegm. These features have several possible causes.',
      'اسأل عن تكرار الالتهابات وتغيّر السعال وضيق النفس والدم وصعوبة إخراج البلغم. لهذه الأعراض أسباب محتملة متعددة.',
    ),
  },
  phlegmChanges: {
    publisher: 'MSD Manual Professional',
    title: 'Bronchiectasis',
    date: '2026-10',
    part: 'Symptoms and Signs, Diagnosis and changes during exacerbations',
    url: 'https://www.msdmanuals.com/professional/pulmonary-disorders/bronchiectasis-and-atelectasis/bronchiectasis',
    accessed: '2026-12-13',
    setting: 'Descriptive features adapted to adult sputum histories',
    rationale: L(
      'Compare amount, consistency and appearance with the usual pattern. A change is worth documenting but cannot establish a cause.',
      'قارن الكمية والقوام والمظهر بالمعتاد. يُفيد توثيق التغيّر لكنه لا يحدّد السبب.',
    ),
  },
  odour: {
    publisher: 'MSD Manual Professional',
    title: 'Lung Abscess',
    date: '2025-03',
    part: 'Symptoms and Signs, sputum description',
    url: 'https://www.msdmanuals.com/professional/pulmonary-disorders/lung-abscess/lung-abscess',
    accessed: '2026-12-13',
    setting: 'Descriptive feature only, extended to adult sputum histories',
    rationale: L(
      'Record any unusual smell as described. Odour alone cannot establish a diagnosis.',
      'وثّق أي رائحة غير معتادة حسب الوصف. لا تكفي الرائحة وحدها للتشخيص.',
    ),
  },
  blueGrey: {
    publisher: 'NHS',
    title: 'Blue or grey skin or lips (cyanosis)',
    date: '2023-10-04',
    part: 'How to tell, When and where to get medical help (immediate and urgent), Causes',
    url: 'https://www.nhs.uk/symptoms/blue-skin-or-lips-cyanosis/',
    accessed: '2026-12-13',
    setting: 'UK public guidance, adult subset. Listed review due 2026-10-04.',
    rationale: L(
      'Ask about change from usual colour, the exact sites and any breathing, chest or alertness changes. Visibility varies across skin tones. Difficulty seeing a change cannot exclude danger.',
      'اسأل عن الاختلاف عن اللون المعتاد والمواضع وأي تغيّر في التنفس أو أعراض الصدر أو الانتباه. يختلف وضوح التغيّر باختلاف لون البشرة، وصعوبة ملاحظته لا تستبعد الخطر.',
    ),
  },
  colourLimits: {
    publisher: 'MSD Manual Consumer',
    title: 'Cyanosis',
    date: '2026-09',
    part: 'Opening description and paragraph on estimating or measuring blood oxygen',
    url: 'https://www.msdmanuals.com/home/lung-and-airway-disorders/symptoms-of-lung-disorders/cyanosis',
    accessed: '2026-12-13',
    setting: 'Public overview, applied to adult history only',
    rationale: L(
      'Record the person’s description and what is uncertain. Colour alone cannot measure oxygen levels or establish the cause.',
      'وثّق وصف الشخص وما يكتنفه من شك. لا يمكن قياس مستوى الأكسجين أو تحديد السبب من اللون وحده.',
    ),
  },
  observer: {
    publisher: 'NICE',
    title: 'Transient loss of consciousness (blackouts) in over 16s (CG109)',
    date: '2023-11-21',
    part: '1.1.1.2, direct witness description before, during and after the event',
    url: 'https://www.nice.org.uk/guidance/cg109/chapter/Recommendations',
    accessed: '2026-12-13',
    setting:
      'Witness history method extrapolated from suspected blackouts to reported colour changes and breathing sounds',
    rationale: L(
      'Separate what the person noticed from what someone else noticed. Ask a direct observer about timing and uncertainty without assuming a blackout.',
      'افصل ملاحظة الشخص عما لاحظه الآخرون. اسأل الشاهد المباشر عن التوقيت ومدى التأكد دون افتراض فقدان الوعي.',
    ),
  },
  digits: {
    publisher: 'DermNet',
    title: 'Acrocyanosis',
    date: '2015-10',
    part: 'Causes, Clinical features (primary and secondary), Diagnosis',
    url: 'https://dermnetnz.org/topics/acrocyanosis',
    accessed: '2026-12-13',
    setting: 'Dermatology overview of peripheral changes, descriptive history only',
    rationale: L(
      'Clarify persistence, symmetry, pain and skin changes. A pattern in the hands or feet does not establish a cause.',
      'استوضح استمرار التغيّر وتماثله ووجود ألم أو تغيّرات جلدية. نمط التغيّر في اليدين أو القدمين وحده لا يحدّد السبب.',
    ),
  },
  poisoning: {
    publisher: 'NHS',
    title: 'Poisoning',
    date: '2025-06-12',
    part: 'Immediate action required, Symptoms, Causes',
    url: 'https://www.nhs.uk/conditions/poisoning/',
    accessed: '2026-12-13',
    setting: 'UK public guidance on suspected harmful exposure, adult subset',
    rationale: L(
      'Possible harmful exposure needs immediate assessment even if symptoms are delayed. Ask about the substance, route and time without delaying help.',
      'يستدعي احتمال التعرّض لمادة ضارة تقييمًا فوريًا حتى لو تأخرت الأعراض. اسأل عن المادة وطريقة التعرّض وتوقيته دون تأخير المساعدة.',
    ),
  },
  altitude: {
    publisher: 'NHS',
    title: 'Altitude sickness',
    date: '2023-07-31',
    part: 'Check if you’re at risk, Symptoms, Urgent advice at high altitude',
    url: 'https://www.nhs.uk/conditions/altitude-sickness/',
    accessed: '2026-12-13',
    setting: 'UK public travel guidance for high altitude. Listed review due 2026-07-31.',
    rationale: L(
      'Clarify the timing of ascent and any blue or grey change at altitude. This can be serious. Avoid inferring a cause from travel.',
      'استوضح توقيت الصعود وأي تغيّر إلى الأزرق أو الرمادي في المرتفعات فقد يكون خطيرًا. لا تستنتج السبب من السفر.',
    ),
  },
  artery: {
    publisher: 'MSD Manual Professional',
    title: 'Peripheral Artery Disease',
    date: '2026-02',
    part: 'Etiology, Symptoms and Signs, Diagnosis',
    url: 'https://www.msdmanuals.com/professional/cardiovascular-disorders/peripheral-artery-disorders/peripheral-artery-disease',
    accessed: '2026-12-13',
    setting: 'Adult lower limb symptoms, including atypical presentations',
    rationale: L(
      'Compare the site and walking threshold with what happens on stopping or sitting. Pain at rest is a separate concern. A walking pattern alone cannot establish the cause.',
      'قارن الموضع ومسافة المشي حتى بدء الأعراض بأثر التوقف أو الجلوس. للألم أثناء الراحة أهمية منفصلة. نمط المشي وحده لا يحدّد السبب.',
    ),
  },
  acuteLimb: {
    publisher: 'MSD Manual Professional',
    title: 'Acute Limb Ischemia',
    date: '2025-07',
    part: 'Opening description of sudden symptoms and motor loss, Pearls & Pitfalls',
    url: 'https://www.msdmanuals.com/professional/cardiovascular-disorders/peripheral-artery-disorders/acute-limb-ischemia',
    accessed: '2026-12-13',
    setting: 'Acute limb symptoms in adults, history only',
    rationale: L(
      'Sudden severe pain or changes in colour, temperature, feeling or movement may signal a threat to the limb. Clarify the time and side immediately.',
      'قد يشير الألم الشديد المفاجئ أو التغيّر المفاجئ في اللون أو الحرارة أو الإحساس أو الحركة إلى خطر على الطرف. استوضح التوقيت والجهة فورًا.',
    ),
  },
  limbReview: {
    publisher: 'American Family Physician',
    title: 'Lower Extremity Peripheral Artery Disease: Diagnosis and Treatment',
    date: '2019-03',
    part: '99(6), 362–369. Risk Factors and Mortality Rates, Clinical Presentation, Critical and Acute Limb Ischemia',
    url: 'https://www.aafp.org/pubs/afp/issues/2019/0315/p362.html',
    accessed: '2026-12-13',
    setting: 'Adult lower limb history in primary care',
    rationale: L(
      'Ask about vascular risk and repeatability with activity. Rest pain and wounds that fail to heal need assessment for impaired circulation and other causes.',
      'اسأل عن عوامل الخطورة الوعائية وتكرار الأعراض مع النشاط. يستدعي الألم في الراحة والجروح التي لا تلتئم تقييم التروية وأسباب أخرى.',
    ),
  },
  legNhs: {
    publisher: 'NHS',
    title: 'Peripheral arterial disease (PAD)',
    date: '2026-10-29',
    part: 'Symptoms, When and where to get medical help, Treatment',
    url: 'https://www.nhs.uk/conditions/peripheral-arterial-disease-pad/',
    accessed: '2026-12-13',
    setting: 'UK public guidance on lower limb symptoms',
    rationale: L(
      'Ask which side is affected, compare the two legs and clarify skin changes and previous procedures.',
      'اسأل عن الجهة المتأثرة وقارن بين الطرفين واستوضح تغيّرات الجلد والإجراءات السابقة.',
    ),
  },
  activity: {
    publisher: 'MSD Manual Professional',
    title: 'Overview of Heart Failure',
    date: '2026-02',
    part: 'Clinical severity and New York Heart Association (NYHA) Functional Classification of Heart Failure table',
    url: 'https://www.msdmanuals.com/professional/cardiovascular-disorders/heart-failure/overview-of-heart-failure',
    accessed: '2026-12-13',
    setting: 'Adult heart failure examples adapted for descriptive activity history only',
    rationale: L(
      'Compare the same task before and now, including pace, stairs and why the person stops. Record their experience without assigning a functional class.',
      'قارن أداء نفس النشاط سابقًا وحاليًا بما فيه السرعة والدرج وسبب التوقف. وثّق التجربة دون تحديد درجة وظيفية.',
    ),
  },
  fatigue: {
    publisher: 'MSD Manual Professional',
    title: 'Fatigue',
    date: '2026-01',
    part: 'Opening description, Evaluation of Fatigue – History, Red flags, Interpretation of findings and table',
    url: 'https://www.msdmanuals.com/professional/special-subjects/nonspecific-symptoms/fatigue',
    accessed: '2026-12-13',
    setting: 'Adult fatigue and symptoms limiting exertion',
    rationale: L(
      'Clarify whether energy, muscle strength or breathing limits activity. Ask about the timing of symptoms in relation to effort, rest and sleep.',
      'استوضح إن كان نقص الطاقة أو ضعف العضلات أو ضيق النفس يحدّ النشاط. اسأل عن توقيت الأعراض بالنسبة للمجهود والراحة والنوم.',
    ),
  },
  chronicHF: {
    publisher: 'MSD Manual Professional',
    title: 'Chronic Heart Failure',
    date: '2026-07',
    part: 'Symptoms and Signs of Chronic Heart Failure',
    url: 'https://www.msdmanuals.com/professional/cardiovascular-disorders/heart-failure/chronic-heart-failure',
    accessed: '2026-12-13',
    setting: 'Adult history, symptom patterns described in chronic heart failure',
    rationale: L(
      'Distinguish difficulty soon after lying down from waking later short of breath. Ask when sitting up helps. Neither pattern establishes a cause.',
      'ميّز ضيق النفس بعد الاستلقاء مباشرة عن الاستيقاظ لاحقًا بسببه. اسأل عن توقيت التحسّن بالجلوس. لا يحدّد أي نمط السبب بمفرده.',
    ),
  },
  sleepSupport: {
    publisher: 'MSD Manual Consumer',
    title: 'Heart Failure (HF)',
    date: '2026-09',
    part: 'Symptoms of Heart Failure, Lifestyle changes',
    url: 'https://www.msdmanuals.com/home/heart-and-blood-vessel-disorders/heart-failure/heart-failure-hf',
    accessed: '2026-12-13',
    setting: 'Adult sleep position in heart failure, adapted for history only',
    rationale: L(
      'Clarify the support used for breathing during sleep and how this has changed. There is no diagnostic pillow threshold here.',
      'استوضح ما يُستخدم لرفع الرأس لتسهيل التنفس أثناء النوم وكيف تغيّر ذلك. لا توجد هنا عتبة تشخيصية لعدد الوسائد.',
    ),
  },
  heartNhs: {
    publisher: 'NHS',
    title: 'Heart failure',
    date: '2026-06-26',
    part: 'Symptoms of heart failure, When and where to get medical help, Causes, Things you can do yourself',
    url: 'https://www.nhs.uk/conditions/heart-failure/',
    accessed: '2026-12-13',
    setting: 'UK public guidance, adult symptom history',
    rationale: L(
      'Clarify breathing when lying down, sudden weight gain and pink frothy sputum promptly. These symptoms can have serious causes.',
      'استوضح مبكرًا ضيق النفس عند الاستلقاء وزيادة الوزن المفاجئة والبلغم الوردي الرغوي لاحتمال وجود أسباب خطيرة.',
    ),
  },
  oedema: {
    publisher: 'MSD Manual Professional',
    title: 'Edema',
    date: '2026-10',
    part: 'Opening description, Some Causes of Edema, Evaluation – History, Red flags and Interpretation of findings',
    url: 'https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/edema',
    accessed: '2026-12-13',
    setting: 'Clinical evaluation of local and generalised swelling, adult history',
    rationale: L(
      'Clarify distribution, time course, pain and associated symptoms. Heart, kidney or liver history can help distinguish systemic from local causes.',
      'استوضح التوزّع والتوقيت والألم والأعراض المصاحبة. قد يساعد تاريخ أمراض القلب أو الكلى أو الكبد في التمييز بين الأسباب العامة والموضعية.',
    ),
  },
  oedemaNhs: {
    publisher: 'NHS',
    title: 'Swollen ankles, feet and legs (oedema)',
    date: '2026-02-26',
    part: 'Common causes, Symptoms, Urgent advice, Immediate action required, Things that may ease swelling',
    url: 'https://www.nhs.uk/conditions/oedema/',
    accessed: '2026-12-13',
    setting: 'UK public guidance on lower limb swelling, adult subset',
    rationale: L(
      'Ask about changes in the swollen area and other symptoms. Chest symptoms or breathlessness with leg swelling can signal an emergency.',
      'اسأل عن تغيّرات المنطقة المتورّمة والأعراض المصاحبة. قد تشير أعراض الصدر أو ضيق النفس مع تورّم الساق إلى حالة طارئة.',
    ),
  },
  peripheral: {
    publisher: 'American Academy of Family Physicians',
    title: 'Peripheral Edema: Evaluation and Management in Primary Care',
    date: '2022-11',
    part: 'American Family Physician 106(5), 557–564. History and Physical Examination, Diagnosis – Acute/Subacute Unilateral Edema',
    url: 'https://www.aafp.org/pubs/afp/issues/2022/1100/peripheral-edema.html',
    accessed: '2026-12-13',
    setting: 'Adult primary care, predominantly lower limb swelling',
    rationale: L(
      'Compare sides and timing. Ask about standing, prior procedures, clot risk and medicines. Acute one-sided leg swelling needs prompt assessment.',
      'قارن الجهتين واستوضح التوقيت والوقوف والإجراءات السابقة وعوامل خطر الجلطات والأدوية. يحتاج تورّم الساق الحاد في جهة واحدة إلى تقييم عاجل.',
    ),
  },
  palpitations: {
    publisher: 'MSD Manual Professional',
    title: 'Palpitations',
    date: '2026-05',
    part: 'Evaluation – History, Red flags, Suggestive Historical Findings table',
    url: 'https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/palpitations',
    setting: 'Clinical assessment of palpitations, adult history',
    accessed: '2026-12-13',
    rationale: L(
      'Clarify onset, cadence, triggers and accompanying symptoms. A perceived rhythm alone cannot identify an arrhythmia.',
      'استوضح البداية وانتظام الدقات والمحفزات والأعراض المصاحبة. الإحساس بالنبض وحده لا يحدد اضطراب النظم.',
    ),
  },
  palpitationsNhs: {
    publisher: 'NHS',
    title: 'Heart palpitations',
    date: '2026-03-17',
    part: 'What heart palpitations feel like, Causes, Immediate action required',
    url: 'https://www.nhs.uk/symptoms/heart-palpitations/',
    setting: 'UK public guidance, adult symptoms',
    accessed: '2026-12-13',
    rationale: L(
      'Distinguish symptoms that have settled from ongoing palpitations, particularly with pain, breathlessness or feeling faint.',
      'ميّز الخفقان المستمر عن الذي توقف، خاصة عند وجود ألم أو ضيق نفس أو شعور بقرب الإغماء.',
    ),
  },
  blackouts: {
    publisher: 'NICE',
    title: 'Transient loss of consciousness (blackouts) in over 16s (CG109)',
    date: '2023-11-21',
    part: '1.1.1.1–4, 1.1.2.1, 1.1.4.1–4, 1.2.2.1, 1.3.1.1, 1.3.2.1',
    url: 'https://www.nice.org.uk/guidance/cg109/chapter/Recommendations',
    setting: 'Suspected transient loss of consciousness, adult history subset',
    accessed: '2026-12-13',
    rationale: L(
      'Compare the accounts before, during and after a possible blackout. Brief jerking alone does not establish epilepsy.',
      'قارن الإفادات عمّا حدث قبل احتمال فقدان الوعي وأثناءه وبعده. النفضات القصيرة وحدها لا تثبت الصرع.',
    ),
  },
  syncope: {
    publisher: 'MSD Manual Professional',
    title: 'Syncope',
    date: '2024-08',
    part: 'Evaluation – History, Red flags, Interpretation of findings',
    url: 'https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/syncope',
    setting: 'Clinical evaluation of suspected syncope, adult history',
    accessed: '2026-12-13',
    rationale: L(
      'Clarify activity, posture, prior episodes, associated symptoms and recovery. Exertional events can have serious cardiac causes.',
      'استوضح النشاط والوضعية والنوبات السابقة والأعراض المصاحبة والتعافي. قد تكون للنوبات أثناء المجهود أسباب قلبية خطيرة.',
    ),
  },
  fainting: {
    publisher: 'NHS',
    title: 'Fainting',
    date: '2026-08-17',
    part: 'Immediate action required',
    url: 'https://www.nhs.uk/symptoms/fainting/',
    setting: 'UK public guidance, adult symptoms',
    accessed: '2026-12-13',
    rationale: L(
      'Clarify incomplete recovery, difficulty moving and associated cardiac symptoms immediately.',
      'استوضح فورًا عدم اكتمال التعافي وصعوبة الحركة والأعراض القلبية المصاحبة.',
    ),
  },
  abdomen: {
    publisher: 'MSD Manual Professional',
    title: 'Acute Abdominal Pain',
    date: '2024-07',
    part: 'Evaluation – History (including table), Red flags, Interpretation of findings',
    url: 'https://www.msdmanuals.com/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/acute-abdominal-pain',
    accessed,
    setting: 'Acute abdominal pain, adult history',
    rationale: L(
      'Clarify location, spread, intensity, pregnancy possibility when applicable and accompanying symptoms.',
      'استوضح الموضع والامتداد والشدة واحتمال الحمل عند انطباقه والأعراض المصاحبة.',
    ),
  },
  stomach: {
    publisher: 'NHS',
    title: 'Stomach ache',
    date: '2026-10-20',
    part: 'Immediate action required',
    url: 'https://www.nhs.uk/symptoms/stomach-ache/',
    accessed,
    setting: 'UK public symptom guidance, adapted for adults',
    rationale: L(
      'Ask directly about bleeding and inability to pass stool or gas as these may need immediate assessment.',
      'اسأل عن النزف وانقطاع البراز والغازات لاحتمال الحاجة لتقييم فوري.',
    ),
  },
  head: {
    publisher: 'NICE',
    title: 'Headaches in over 12s: diagnosis and management (CG150)',
    date: '2025-06-03',
    part: '1.1.1–4, 1.2.1 table 1',
    url: 'https://www.nice.org.uk/guidance/cg150/chapter/Recommendations',
    accessed,
    setting: 'Headache assessment in over 12s, adult subset only',
    rationale: L(
      'Clarify rapid onset, new neurological symptoms and substantial changes from previous headaches.',
      'استوضح سرعة البداية والأعراض العصبية الجديدة والتغير الواضح عن الصداع السابق.',
    ),
  },
  headache: {
    publisher: 'MSD Manual Professional',
    title: 'Approach to the Patient With Headache',
    date: '2025-02',
    part: 'Evaluation – History, Red flags',
    url: 'https://www.msdmanuals.com/professional/neurologic-disorders/headache/approach-to-the-patient-with-headache',
    accessed,
    setting: 'Clinical headache assessment, adult history',
    rationale: L(
      'Ask about the pain pattern, associated eye or systemic symptoms and a stiff neck.',
      'استوضح نمط الصداع والأعراض العينية والعامة وتيبس الرقبة.',
    ),
  },
  dyspnoea: {
    publisher: 'MSD Manual Professional',
    title: 'Dyspnea',
    date: '2025-11',
    part: 'Evaluation of Dyspnea – History, Red flags',
    url: 'https://www.msdmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/dyspnea',
    accessed: '2026-12-13',
    setting: 'Clinical evaluation of breathlessness',
    rationale: L(
      'Compare usual activity with current limitations and ask about rest, position and associated symptoms.',
      'قارن النشاط المعتاد بالقدرة الحالية واستوضح علاقة الضيق بالراحة والوضعية والأعراض المصاحبة.',
    ),
  },
  breathing: {
    publisher: 'NHS',
    title: 'Shortness of breath',
    date: '2024-01-30',
    part: 'Immediate action required (adult), Urgent advice',
    url: 'https://www.nhs.uk/symptoms/shortness-of-breath/',
    accessed: '2026-12-13',
    setting: 'UK public symptom guidance for adults',
    rationale: L(
      'Severe difficulty speaking due to breathlessness or sudden confusion needs immediate attention.',
      'صعوبة الكلام الشديدة بسبب ضيق النفس أو التشوش المفاجئ تستدعي الانتباه الفوري.',
    ),
  },
  cough: {
    publisher: 'MSD Manual Professional',
    title: 'Cough in Adults',
    date: '2025-11',
    part: 'Evaluation of Cough – History, Red flags, Interpretation of findings',
    url: 'https://www.msdmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/cough-in-adults',
    accessed,
    setting: 'Adults with cough',
    rationale: L(
      'Clarify triggers, sputum, blood and breathing difficulty. Sputum colour alone cannot establish a cause.',
      'وضّح المحفزات والبلغم ووجود الدم وصعوبة التنفس. لا يحدد لون البلغم وحده السبب.',
    ),
  },
  fever: {
    publisher: 'MSD Manual Professional',
    title: 'Fever',
    date: '2024-07',
    part: 'Etiology – Infectious causes, Evaluation of Fever – History, Red flags',
    url: 'https://www.msdmanuals.com/professional/infectious-diseases/biology-of-infectious-disease/fever',
    accessed,
    setting: 'Adult fever history',
    rationale: L(
      'Ask how fever was measured, about exposures and about localising or concerning features.',
      'استوضح طريقة قياس الحرارة والتعرضات والأعراض الموضعية أو المثيرة للقلق.',
    ),
  },
  medicines: {
    publisher: 'NICE',
    title: 'Medicines optimisation (NG5)',
    date: '2015-03-04',
    part: '1.2.3',
    url: 'https://www.nice.org.uk/guidance/ng5/chapter/Recommendations',
    accessed,
    setting: 'Medicines information at transfer of care',
    rationale: L(
      'Clarify how current medicines are taken and what has changed, including non-prescription products.',
      'استوضح كيفية استخدام الأدوية وأي تغييرات فيها، بما فيها الأدوية دون وصفة.',
    ),
  },
  drug: {
    publisher: 'NICE',
    title: 'Drug allergy: diagnosis and management (CG183)',
    date: '2014-09-03',
    part: '1.2.1–3, 1.2.5',
    url: 'https://www.nice.org.uk/guidance/cg183/chapter/Recommendations',
    accessed,
    setting: 'Reported or suspected drug allergy',
    rationale: L(
      'Clarify the agent, timing and severity. Keep other adverse reactions separate from suspected allergy.',
      'حدّد الدواء وتوقيت التفاعل وشدته وافصل الآثار الضارة الأخرى عن الحساسية المشتبه بها.',
    ),
  },
  acute: {
    ...nice,
    part: '1.2.1.1–7',
    setting: 'Adults, suspected acute cardiac pain',
    rationale: L(
      'Clarify current pain, timing and associated symptoms early. A serious acute cause may be present.',
      'يلزم توضيح وجود الألم الآن وتوقيته والأعراض المصاحبة مبكراً لاحتمال وجود سبب حاد وخطير.',
    ),
  },
  stable: {
    ...nice,
    part: '1.3.2, 1.3.3.1–5',
    setting: 'Adults, stable chest pain',
    rationale: L(
      'Describe exertion, rest and cardiac risk factors. The pattern alone does not establish a diagnosis.',
      'حدّد علاقة الألم بالجهد والراحة وعوامل الخطورة القلبية. النمط وحده لا يثبت التشخيص.',
    ),
  },
  pe: {
    publisher: 'NICE',
    title: 'Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (NG158)',
    date: '2023-08-02',
    part: '1.1.15, 1.1.17 table 2',
    url: 'https://www.nice.org.uk/guidance/ng158/chapter/Recommendations',
    setting: 'Adults with suspected pulmonary embolism',
    accessed,
    rationale: L(
      'Clarify possible clot-related symptoms and exposures. This is not a score.',
      'استوضح الأعراض وعوامل الخطر المرتبطة بالجلطات دون حساب درجة خطورة.',
    ),
  },
  msd: {
    publisher: 'MSD Manual Professional',
    title: 'Chest Pain',
    date: '2024-08',
    part: 'Some Causes of Chest Pain (thoracic aortic dissection), Evaluation — History, Red flags, Interpretation of findings',
    url: 'https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/chest-pain',
    setting: 'Clinical evaluation of chest pain',
    accessed,
    rationale: L(
      'Define chest pain characteristics and related symptoms. Serious and less serious causes can overlap.',
      'حدّد خصائص الألم وما يصاحبه، فقد تتشابه أعراض الأسباب الخطيرة وغير الخطيرة.',
    ),
  },
  nhs: {
    publisher: 'NHS',
    title: 'Chest pain',
    date: '2023-08-08',
    part: 'Immediate action required',
    url: 'https://www.nhs.uk/symptoms/chest-pain/',
    setting: 'UK public guidance, symptoms only',
    accessed,
    rationale: L(
      'Pain spreading to the arm, neck, jaw, abdomen or back may accompany an acute cardiac event.',
      'قد يصاحب انتشار الألم للذراع أو الرقبة أو الفك أو البطن أو الظهر مشكلة قلبية حادة.',
    ),
  },
}
export function rationale(ref: Source) {
  return ref === 'practice'
    ? L('Document the reported history in the patient’s own context.', 'وثّق القصة حسب ظروف المريض.')
    : sources[ref].rationale
}
export const is = (key: string, value: boolean | string = true): Predicate => ({ op: 'eq', key, value })
// An uncertain account can still be explored. It cannot establish a positive warning.
export const possible = (...keys: string[]): Predicate => ({
  op: 'any',
  terms: keys.flatMap((key): Predicate[] => [
    is(key),
    { op: 'state', key, value: 'unknown' },
    { op: 'state', key, value: 'unsure' },
  ]),
})
const alert = (
  id: string,
  when: Predicate,
  ref: Source | Source[],
  en: string,
  ar: string,
  priority: 'critical' | 'important' = 'critical',
): Rule => ({
  id,
  when,
  refs: Array.isArray(ref) ? ref : [ref],
  version,
  effect: 'alert',
  priority,
  review: 'draft',
  reason: L(en, ar),
})
export const chestAlerts = [
  alert(
    'ongoing',
    is('now'),
    'acute',
    'Ongoing chest pain needs prompt assessment for serious causes.',
    'يستدعي وجود ألم في الصدر الآن تقييمًا عاجلًا لاحتمال وجود سبب خطير.',
  ),
  alert(
    'duration',
    is('prolonged'),
    'acute',
    'An episode over 15 minutes may reflect an acute coronary event.',
    'قد يشير ألم الصدر الذي يستمر أكثر من ١٥ دقيقة إلى حدث تاجي حاد.',
  ),
  alert(
    'spread',
    is('radiation'),
    'nhs',
    'This pattern of spread can occur with acute cardiac pain.',
    'قد يظهر هذا الانتشار مع ألم قلبي حاد.',
  ),
  alert(
    'associated',
    { op: 'any', terms: [is('breath'), is('sweat'), is('nausea'), is('vomit')] },
    'acute',
    'These associated symptoms can accompany an acute coronary event.',
    'قد ترافق هذه الأعراض حدثاً تاجياً حاداً.',
  ),
  alert(
    'abrupt',
    { op: 'all', terms: [is('sudden'), is('quality', 'tear')] },
    'msd',
    'Abrupt tearing pain can occur in a serious aortic emergency.',
    'قد يظهر ألم مفاجئ ممزّق في حالات طارئة خطيرة تصيب الشريان الأبهر.',
  ),
  alert(
    'collapse',
    is('syncope'),
    'msd',
    'Loss of consciousness with chest pain may reflect serious cardiovascular compromise.',
    'قد يشير فقدان الوعي مع ألم الصدر إلى مشكلة قلبية وعائية خطيرة.',
  ),
  alert(
    'blood',
    is('blood'),
    'pe',
    'Chest pain with haemoptysis warrants assessment for a possible pulmonary embolism.',
    'يستوجب ألم الصدر مع نفث الدم تقييم احتمال الانصمام الرئوي.',
  ),
  alert(
    'threshold',
    { op: 'all', terms: [is('exertion'), is('lessEffort')] },
    'acute',
    'Pain with less effort suggests a changing pattern. Clarify abrupt worsening or pain at rest urgently.',
    'ظهور الألم مع جهد أقل يدل على تغير النمط. تحقّق فوراً من التدهور المفاجئ أو ألم الراحة.',
  ),
]
export const respiratoryAlerts = [
  alert(
    'speech',
    is('speech'),
    'breathing',
    'Difficulty getting words out due to breathlessness can indicate severe breathing difficulty.',
    'تعذّر الكلام بسبب ضيق النفس قد يدل على صعوبة تنفس شديدة.',
  ),
  alert(
    'dyspRest',
    is('dyspRest'),
    'dyspnoea',
    'Breathlessness at rest needs prompt assessment for serious causes.',
    'ضيق النفس في الراحة يحتاج إلى تقييم عاجل للأسباب الخطيرة.',
  ),
  alert(
    'dyspPain',
    is('dyspPain'),
    'dyspnoea',
    'Chest discomfort with breathlessness may indicate a serious heart or lung problem.',
    'انزعاج الصدر مع ضيق النفس قد يشير لمشكلة خطيرة في القلب أو الرئة.',
  ),
  alert(
    'coughBreath',
    is('coughBreath'),
    'cough',
    'Breathlessness accompanying cough warrants prompt assessment.',
    'ضيق النفس المصاحب للسعال يحتاج إلى تقييم عاجل.',
  ),
  alert(
    'respBlood',
    is('blood'),
    ['cough', 'breathing', 'oedema'],
    'Coughing up blood warrants prompt assessment.',
    'نفث الدم يحتاج إلى تقييم عاجل.',
  ),
  alert(
    'feverNeuro',
    { op: 'any', terms: [is('feverNeck'), is('feverConfusion'), is('feverHead')] },
    'fever',
    'These symptoms with fever can accompany serious infection.',
    'هذه الأعراض مع الحمى قد ترافق عدوى خطيرة.',
  ),
  alert(
    'feverBreath',
    is('feverBreath'),
    'fever',
    'Difficulty breathing with fever warrants prompt assessment.',
    'صعوبة التنفس مع الحمى تتطلب تقييمًا عاجلًا.',
  ),
  alert(
    'feverImmune',
    is('feverImmune'),
    'fever',
    'Fever after recent immune suppression needs prompt assessment.',
    'الحمى بعد استخدام مثبطات المناعة مؤخرًا تحتاج إلى تقييم عاجل.',
  ),
]
export const concurrent = alert(
  'currentChestBreath',
  { op: 'all', terms: [is('now'), is('dyspNow')] },
  'acute',
  'Chest pain and breathlessness are both reported now. Clarify the timing urgently as these can accompany an acute cardiac event.',
  'ورد وجود ألم الصدر وضيق النفس حاليًا. استوضح التوقيت عاجلًا فقد يترافقان مع مشكلة قلبية حادة.',
)
export const abdominalAlerts = [
  alert(
    'abdSeverity',
    { op: 'any', terms: [is('severeAbd'), is('abdominalSwelling')] },
    'abdomen',
    'Severe abdominal pain or distension can accompany a serious abdominal condition.',
    'ألم البطن الشديد أو الانتفاخ قد يرافق حالة بطنية خطيرة.',
  ),
  alert(
    'abdBleeding',
    { op: 'any', terms: [is('vomitBlood'), is('blackStool')] },
    'stomach',
    'Possible gastrointestinal bleeding needs immediate assessment.',
    'احتمال وجود نزف هضمي يستدعي تقييمًا فوريًا.',
  ),
  alert(
    'abdTransit',
    is('obstipation'),
    'stomach',
    'Inability to pass stool or gas with abdominal pain needs immediate assessment.',
    'انقطاع البراز والغازات مع ألم البطن يحتاج إلى تقييم فوري.',
  ),
]
export const headacheAlerts = [
  alert(
    'rapidHeadache',
    is('rapidPeak'),
    'head',
    'Headache of sudden onset peaking within five minutes may have a serious secondary cause.',
    'قد يكون للصداع المفاجئ الذي يبلغ ذروته في غضون خمس دقائق سبب ثانوي خطير.',
  ),
  alert(
    'neurological',
    { op: 'any', terms: [is('newDeficit'), is('consciousness')] },
    'head',
    'New neurological symptoms with headache warrant urgent assessment.',
    'أعراض عصبية جديدة مع الصداع تستدعي تقييمًا عاجلًا.',
  ),
  alert(
    'headSystemic',
    { op: 'any', terms: [is('headFever'), is('headNeck')] },
    'headache',
    'Headache with fever or neck stiffness may accompany serious infection.',
    'الصداع مع الحمى أو تيبس الرقبة قد يرافق عدوى خطيرة.',
  ),
  alert(
    'headChange',
    { op: 'any', terms: [is('trauma'), is('changedHeadache')] },
    'head',
    'Recent head injury or a major change in headache pattern requires prompt review.',
    'إصابة الرأس الحديثة أو تغير نمط الصداع بشكل واضح يستلزم مراجعة عاجلة.',
  ),
  alert(
    'eyeConcern',
    is('eye'),
    'headache',
    'A red eye with halos and headache may indicate an urgent eye problem.',
    'احمرار العين مع هالات وصداع قد يشير لمشكلة عينية طارئة.',
  ),
]
const eventAlerts = [
  alert(
    'recoveryConcern',
    { op: 'any', terms: [is('recoveryState', 'incomplete'), is('weaknessAfter')] },
    'fainting',
    'Incomplete recovery or weakness after a possible blackout may indicate an ongoing emergency.',
    'عدم اكتمال التعافي أو الضعف بعد احتمال فقدان الوعي قد يدل على حالة طارئة مستمرة.',
  ),
  alert(
    'eventInjury',
    is('injury'),
    'blackouts',
    'Assess the extent and urgency of injury during a possible blackout.',
    'قيّم شدة الإصابة أثناء نوبة فقدان الوعي المحتملة ومدى الحاجة لتدخل عاجل.',
  ),
  alert(
    'eventMovements',
    is('jerking'),
    ['fainting', 'blackouts'],
    'Clarify ongoing movements, duration and recovery promptly. Brief jerking alone does not establish epilepsy.',
    'استوضح فورًا استمرار النفضات ومدتها والتعافي. النفضات القصيرة وحدها لا تثبت الصرع.',
  ),
  alert(
    'eventFeatures',
    { op: 'any', terms: [is('tongueBite'), is('headTurn'), is('confusionAfter')] },
    'blackouts',
    'These features can occur with a seizure. Review the sequence and witness history with a supervisor.',
    'قد تصاحب هذه السمات نوبة صرعية. راجع تسلسل الأحداث وإفادة الشاهد مع المشرف.',
  ),
  alert(
    'blackoutHistory',
    {
      op: 'all',
      terms: [
        is('loss'),
        { op: 'any', terms: [is('heartFailure'), is('youngCardiacDeath'), is('inheritedHeart')] },
      ],
    },
    'blackouts',
    'Loss of consciousness with this cardiac history warrants urgent cardiovascular assessment.',
    'فقدان الوعي مع هذا التاريخ القلبي يستدعي تقييمًا قلبيًا وعائيًا عاجلًا.',
  ),
]
const palpitationAlerts = [
  alert(
    'persistentPalpitations',
    { op: 'all', terms: [is('palNow'), is('palPersistent')] },
    'palpitationsNhs',
    'Ongoing palpitations that do not settle need immediate assessment.',
    'الخفقان المستمر الذي لا يهدأ يحتاج إلى تقييم فوري.',
  ),
  alert(
    'palAccompanying',
    { op: 'any', terms: [is('episodePain'), is('palBreath'), is('palFaint'), is('loss')] },
    ['palpitations', 'palpitationsNhs'],
    'These symptoms around palpitations can indicate a serious problem. Clarify whether they are still present.',
    'قد تشير هذه الأعراض المصاحبة للخفقان إلى مشكلة خطيرة. استوضح إن كانت ما زالت مستمرة.',
  ),
  alert(
    'palExercise',
    is('episodeExercise', 'during'),
    'palpitations',
    'Palpitations during exertion can accompany a serious rhythm disturbance.',
    'قد يصاحب الخفقان أثناء المجهود اضطراب خطير في نظم القلب.',
  ),
  alert(
    'palHistory',
    { op: 'any', terms: [is('suddenDeath'), is('familyFaints'), is('heartFailure')] },
    'palpitations',
    'With palpitations, this personal or family history raises concern for a cardiac cause.',
    'مع الخفقان يثير هذا التاريخ الشخصي أو العائلي القلق من سبب قلبي.',
  ),
]
const syncopeAlerts = [
  alert(
    'olderWithoutProdrome',
    { op: 'all', terms: [is('loss'), { op: 'gt', key: 'age', value: 65 }, is('prodrome', false)] },
    'blackouts',
    'In an adult over 65, loss of consciousness without warning symptoms merits discussion of urgent cardiovascular assessment.',
    'لمن تجاوز عمره ٦٥ عامًا، يستدعي فقدان الوعي دون أعراض منذرة مناقشة الحاجة إلى تقييم قلبي وعائي عاجل.',
  ),
  alert(
    'eventCardiac',
    { op: 'any', terms: [is('episodeExercise', 'during'), is('newBreath')] },
    'blackouts',
    'These features with a possible blackout need urgent review for a cardiovascular cause.',
    'هذه السمات مع احتمال فقدان الوعي تتطلب مراجعة عاجلة لاحتمال وجود سبب قلبي وعائي.',
  ),
  alert(
    'eventPosition',
    { op: 'any', terms: [is('eventPosture', 'lying'), is('episodePain'), is('eventPalpitations')] },
    ['fainting', 'syncope'],
    'A possible blackout while lying down or with cardiac symptoms may have a serious cause.',
    'قد يكون لفقدان الوعي المحتمل أثناء الاستلقاء أو مع أعراض قلبية سبب خطير.',
  ),
  alert(
    'eventCluster',
    is('closeRecurrences'),
    'syncope',
    'Several blackouts in a short time warrant prompt assessment for serious causes.',
    'تكرار فقدان الوعي خلال وقت قصير يستدعي تقييمًا عاجلًا للأسباب الخطيرة.',
  ),
]
export const oneLeg: Predicate = { op: 'any', terms: [is('legSide', 'left'), is('legSide', 'right')] }
const breathingAlerts = [
  alert(
    'flatChange',
    { op: 'all', terms: [is('flat'), is('flatWorse')] },
    ['heartNhs', 'chronicHF'],
    'New or worsening breathlessness lying flat can accompany a serious change in heart function.',
    'ضيق النفس الجديد أو المتفاقم عند الاستلقاء قد يعكس تغيّرًا خطيرًا في وظيفة القلب.',
  ),
  alert(
    'pinkFroth',
    is('pinkFroth'),
    'heartNhs',
    'Pink frothy sputum may accompany a serious heart problem. Clarify current breathing urgently.',
    'قد يصاحب البلغم الوردي الرغوي مشكلة قلبية خطيرة. استوضح حالة التنفس الحالية فورًا.',
  ),
  alert(
    'colourChange',
    is('colourChange'),
    'breathing',
    'A marked change in lip or skin colour with breathing difficulty may signal an emergency.',
    'قد يدل تغيّر لون الشفتين أو الجلد بوضوح مع صعوبة التنفس على حالة طارئة.',
  ),
  alert(
    'breathSingleLeg',
    { op: 'all', terms: [is('swelling'), is('singleLeg')] },
    ['breathing', 'dyspnoea'],
    'One-sided leg swelling in a breathing history raises concern for a clot. Clarify timing urgently.',
    'يثير تورّم ساق واحدة في قصة ضيق النفس احتمال وجود جلطة. استوضح التوقيت فورًا.',
  ),
]
const gaspingAlert = alert(
  'wakeGasping',
  { op: 'all', terms: [is('wake'), is('wakeGasping')] },
  ['sleepSupport', 'breathing'],
  'Gasping on waking may reflect severe breathing difficulty. Clarify immediately whether it is still happening.',
  'قد يدل اللهاث عند الاستيقاظ على صعوبة شديدة في التنفس. استوضح فورًا إن كان مستمرًا الآن.',
)
const gainAlert = alert(
  'suddenGain',
  is('suddenGain'),
  'heartNhs',
  'Sudden weight gain can reflect fluid retention. Clarify the interval and breathing symptoms promptly.',
  'قد تعكس زيادة الوزن المفاجئة احتباس السوائل. استوضح المدة وأعراض التنفس عاجلًا.',
)
const oedemaAlerts = [
  alert(
    'oedemaCardiopulmonary',
    { op: 'any', terms: [is('oedemaBreath'), is('oedemaChest')] },
    ['oedemaNhs', 'oedema'],
    'Breathlessness or chest symptoms with swelling may signal a heart or lung emergency.',
    'قد يدل ضيق النفس أو أعراض الصدر المصاحبة للتورّم على حالة قلبية أو رئوية طارئة.',
  ),
  alert(
    'oedemaAcute',
    { op: 'any', terms: [is('oedemaSudden'), is('oedemaPain'), is('oedemaSevere')] },
    ['oedema', 'oedemaNhs'],
    'Sudden, painful or severe swelling needs urgent assessment for serious causes, including obstruction or infection.',
    'يحتاج التورّم المفاجئ أو المؤلم أو الشديد إلى تقييم عاجل لاحتمال وجود أسباب خطيرة منها الانسداد أو العدوى.',
  ),
  alert(
    'oedemaInflammation',
    { op: 'any', terms: [is('oedemaHot'), is('oedemaFever')] },
    ['oedemaNhs', 'oedema'],
    'Heat, redness or fever with swelling may indicate infection. Clarify spread and timing promptly.',
    'قد تشير السخونة أو الاحمرار أو الحمى مع التورّم إلى عدوى. استوضح الانتشار والتوقيت عاجلًا.',
  ),
  alert(
    'oedemaUnilateral',
    { op: 'all', terms: [oneLeg, { op: 'any', terms: [is('legTender'), is('legUnexplained')] }] },
    ['oedema', 'oedemaNhs', 'peripheral'],
    'Tender or unexplained one-sided leg swelling needs urgent review for possible venous obstruction.',
    'يستدعي تورّم ساق واحدة مع إيلام أو دون سبب واضح مراجعة عاجلة لاحتمال انسداد وريدي.',
  ),
  alert(
    'oedemaSpread',
    is('extraSwelling'),
    ['oedemaNhs', 'oedema'],
    'Swelling beyond the limbs may have a systemic cause. Clarify the sites and breathing symptoms urgently.',
    'قد يكون للتورّم خارج الأطراف سبب عام. استوضح المواضع وأعراض التنفس عاجلًا.',
  ),
  alert(
    'oedemaHistory',
    { op: 'all', terms: [is('oedemaNow'), is('heartFailure')] },
    'oedema',
    'Current swelling with a history of heart failure needs prompt review for a change in cardiac status.',
    'التورّم الحالي مع تاريخ قصور القلب يستدعي مراجعة عاجلة لاحتمال تغيّر حالة القلب.',
  ),
]
const currentSwellingBreath = alert(
  'currentSwellingBreath',
  { op: 'all', terms: [is('oedemaNow'), is('dyspNow')] },
  ['oedema', 'oedemaNhs'],
  'Swelling and breathlessness are both reported now. Clarify the timing urgently as serious heart or lung problems are possible.',
  'ورد وجود التورّم وضيق النفس حاليًا. استوضح التوقيت فورًا لاحتمال وجود مشكلة قلبية أو رئوية خطيرة.',
)
const currentColourBreath = alert(
  'currentColourBreath',
  { op: 'all', terms: [is('blueNow'), is('dyspNow')] },
  ['blueGrey', 'breathing'],
  'A blue or grey change and breathing difficulty are both reported now. This can be an emergency. Seek emergency assessment immediately.',
  'ورد تغيّر إلى الأزرق أو الرمادي وضيق في التنفس حاليًا. قد تكون هذه حالة طارئة. اطلب تقييمًا طارئًا فورًا.',
)
const currentColourChest = alert(
  'currentColourChest',
  { op: 'all', terms: [is('blueNow'), is('now')] },
  ['blueGrey', 'acute'],
  'A blue or grey change and chest pain are both reported now. This can be an emergency. Seek emergency assessment immediately.',
  'ورد تغيّر إلى الأزرق أو الرمادي وألم في الصدر حاليًا. قد تكون هذه حالة طارئة. اطلب تقييمًا طارئًا فورًا.',
)
const currentBloodPairs = [
  alert(
    'currentBloodBreath',
    { op: 'all', terms: [is('bloodNow'), is('dyspNow')] },
    'bloodNhs',
    'Possible blood with coughing and breathing difficulty are both reported now. Seek emergency assessment immediately.',
    'ورد خروج ما يشبه الدم مع السعال وصعوبة التنفس حاليًا. اطلب تقييمًا طارئًا فورًا.',
  ),
  alert(
    'currentBloodChest',
    { op: 'all', terms: [is('bloodNow'), is('now')] },
    'bloodNhs',
    'Possible blood with coughing and chest pain are both reported now. Seek emergency assessment immediately.',
    'ورد خروج ما يشبه الدم مع السعال وألم الصدر حاليًا. اطلب تقييمًا طارئًا فورًا.',
  ),
  alert(
    'currentBloodColour',
    { op: 'all', terms: [is('bloodNow'), is('blueNow')] },
    ['bloodReview', 'blueGrey'],
    'Possible blood with coughing and a blue or grey change are both reported now. Breathing may be compromised. Seek emergency assessment immediately.',
    'ورد خروج ما يشبه الدم مع السعال وتغيّر اللون للأزرق أو الرمادي حاليًا. قد يكون التنفس مهدّدًا. اطلب تقييمًا طارئًا فورًا.',
  ),
]
const expectorationAlerts = [
  alert(
    'possibleBlood',
    { op: 'any', terms: [is('bloodNow'), is('bloodOther')] },
    ['bloodNhs', 'bloodHistory'],
    'Even spots of possible blood can be serious. Clarify the source, timing, amount and breathing urgently.',
    'قد يكون ظهور ما يشبه الدم خطيرًا حتى لو اقتصر على بضع نقاط. استوضح المصدر والتوقيت والكمية وحالة التنفّس على وجه الاستعجال.',
  ),
  alert(
    'bleedingChange',
    { op: 'any', terms: [is('bloodBeyond'), is('bloodFaster')] },
    ['bloodNhs', 'bloodReview'],
    'More than a few spots or streaks, or increasing bleeding, can threaten the airway. Seek emergency assessment immediately. Do not wait to estimate an amount.',
    'قد يهدّد النزف المحتمل مجرى التنفّس إذا كان يتزايد أو تجاوز بضع نقاط أو خطوط. اطلب تقييمًا طارئًا فورًا دون انتظار تقدير الكمية.',
  ),
  alert(
    'bloodOverlap',
    { op: 'any', terms: [is('bloodBreath'), is('bloodPain'), is('bloodRapid')] },
    'bloodNhs',
    'Breathing difficulty, chest or upper back pain or very fast heartbeat around possible bleeding can signal an emergency. Seek emergency assessment immediately.',
    'صعوبة التنفس أو ألم الصدر أو أعلى الظهر أو التسارع الشديد للنبض مع النزف المحتمل قد يشير إلى حالة طارئة. اطلب تقييمًا طارئًا فورًا.',
  ),
  alert(
    'clearAirway',
    is('clearAirway'),
    'bloodReview',
    'Inability to clear an obstruction may threaten breathing. Seek emergency assessment immediately.',
    'تعذّر إزالة ما يسد مجرى الهواء قد يهدّد التنفس. اطلب تقييمًا طارئًا فورًا.',
  ),
  alert(
    'possibleVomitBlood',
    is('vomitBlood'),
    'vomitingBlood',
    'Blood or coffee-ground material in vomit needs urgent assessment. Seek emergency help immediately if unwell, faint, confused or breathing rapidly.',
    'يستدعي ظهور ما يشبه الدم أو تفل القهوة في القيء تقييمًا عاجلًا. اطلب مساعدة طارئة فورًا عند التوعّك أو الشعور بقرب الإغماء أو التشوّش أو سرعة التنفّس.',
  ),
  alert(
    'respiratoryChange',
    { op: 'any', terms: [is('coughWorse'), is('breathWorse')] },
    'phlegmNhs',
    'Severe or rapidly worsening cough or new or worse breathlessness warrants urgent assessment. Check breathing now.',
    'السعال الشديد أو سريع التفاقم أو ضيق النفس الجديد أو المتزايد يستدعي تقييمًا عاجلًا. تحقّق من التنفس الآن.',
  ),
  alert(
    'respiratoryWeight',
    is('weightLoss'),
    ['bloodHistory', 'cough'],
    'Unintended weight loss with respiratory concerns can accompany serious illness. Clarify the course and associated symptoms promptly.',
    'قد يصاحب نقص الوزن دون قصد مع شكاوى تنفسية مرضًا خطيرًا. استوضح المسار والأعراض المصاحبة سريعًا.',
  ),
]
const deviceAlert = alert(
  'bloodDevice',
  is('bloodDevice'),
  'bloodHistory',
  'A tracheostomy or pulmonary artery catheter with concern about bleeding can signal a dangerous complication. Seek emergency assessment immediately.',
  'قد يشير احتمال النزف مع فغر الرغامى أو قسطرة الشريان الرئوي إلى مضاعفة خطيرة. اطلب تقييمًا طارئًا فورًا.',
)
const breathingChangeAlerts = [
  alert(
    'respExhaustion',
    { op: 'any', terms: [is('breathingTired'), is('alertnessChange')] },
    ['wheezing', 'allergicEmergency', 'dyspnoea'],
    'Exhaustion from breathing or a sudden change in alertness may signal respiratory compromise. Seek emergency assessment immediately.',
    'قد يدل الإنهاك من التنفس أو تغيّر الوعي المفاجئ على تدهور التنفس. اطلب تقييمًا طارئًا فورًا.',
  ),
  alert(
    'chestHeavy',
    is('chestHeavy'),
    'breathing',
    'Current chest tightness or heaviness can signal a serious heart or breathing problem. Seek emergency assessment immediately.',
    'قد يشير ضيق الصدر أو ثقله حاليًا إلى مشكلة خطيرة في القلب أو التنفس. اطلب تقييمًا طارئًا فورًا.',
  ),
  alert(
    'suddenDysp',
    is('suddenDysp'),
    'embolism',
    'Sudden breathlessness can signal a serious heart or lung problem. Seek emergency assessment immediately.',
    'قد يدل ضيق النفس المفاجئ على مشكلة خطيرة في القلب أو الرئة. اطلب تقييمًا طارئًا فورًا.',
  ),
]
const wheezeAlerts = [
  alert(
    'throatWarning',
    { op: 'any', terms: [is('throatChange'), is('mouthSwelling')] },
    ['allergicEmergency', 'wheezing'],
    'Throat tightness, trouble swallowing or sudden swelling can threaten the airway. Seek emergency assessment immediately, even without a rash.',
    'قد يهدّد ضيق الحلق أو صعوبة البلع أو التورّم المفاجئ مجرى التنفس. اطلب تقييمًا طارئًا فورًا حتى دون طفح.',
  ),
  alert(
    'chokingOnset',
    is('chokingOnset'),
    'wheezing',
    'Choking at onset raises concern about an airway obstruction. Check breathing and seek emergency assessment immediately.',
    'الشرقة عند البداية تثير القلق من احتمال انسداد مجرى التنفس. تحقّق من التنفس واطلب تقييمًا طارئًا فورًا.',
  ),
  alert(
    'suddenNoise',
    is('soundAbrupt'),
    ['wheezing', 'allergicEmergency'],
    'A sudden change in breathing sound can accompany airway obstruction or a serious reaction. Clarify current breathing, swelling and exposures urgently.',
    'قد يصاحب تغيّر صوت التنفس المفاجئ انسداد مجرى التنفس أو تفاعلًا شديدًا. استوضح فورًا حالة التنفس والتورّم والتعرّضات.',
  ),
  alert(
    'continuousNoise',
    { op: 'all', terms: [is('soundPhase', 'both'), is('soundContinuous')] },
    'wheezing',
    'A continuous sound on both breathing in and out needs urgent assessment for possible airway narrowing. A reported sound cannot confirm the finding.',
    'يحتاج الصوت المستمر مع الشهيق والزفير إلى تقييم عاجل لاحتمال تضيّق مجرى التنفس. وصف الصوت وحده لا يثبت ذلك.',
  ),
  alert(
    'noiseBreath',
    is('noiseBreath'),
    ['wheezing', 'allergicEmergency'],
    'Difficulty breathing with a possible whistle may be serious. Clarify timing immediately and seek emergency help for current distress.',
    'قد تكون صعوبة التنفس مع صوت يشبه الصفير خطيرة. استوضح التوقيت فورًا واطلب مساعدة طارئة عند وجود ضائقة تنفسية حاليًا.',
  ),
]
const painBreathingAlerts = [
  alert(
    'painOnBreathing',
    {
      op: 'any',
      terms: [
        is('pleuritic'),
        is('painCough'),
        is('painPhase', 'in'),
        is('painPhase', 'out'),
        is('painPhase', 'both'),
      ],
    },
    ['pleurisy', 'pleuriticHistory'],
    'Pain on breathing or coughing can have serious causes. Clarify onset, spread, breathlessness and any blood urgently.',
    'قد يكون للألم مع التنفس أو السعال أسباب خطيرة. استوضح عاجلًا البداية والانتشار وضيق النفس وخروج أي دم.',
  ),
  alert(
    'acutePainPattern',
    { op: 'any', terms: [is('sudden'), is('painPeakOnset')] },
    ['pleuriticHistory', 'pleurisy'],
    'Sudden pain or pain worst at onset may signal a chest emergency. Seek immediate assessment and clarify duration and spread.',
    'قد يشير الألم المفاجئ أو البالغ أقصى شدته عند البداية إلى حالة صدرية طارئة. اطلب تقييمًا فوريًا واستوضح المدة والانتشار.',
  ),
  alert(
    'veryFastHeart',
    is('veryFastHeart'),
    'embolism',
    'A very fast heartbeat with chest symptoms can indicate a serious problem. Seek emergency assessment immediately.',
    'قد يدل تسارع النبض الشديد مع أعراض الصدر على مشكلة خطيرة. اطلب تقييمًا طارئًا فورًا.',
  ),
  alert(
    'oneLegChange',
    is('oneLegChange'),
    ['pleuriticHistory', 'embolism'],
    'One-sided leg swelling in a chest pain history warrants urgent assessment for possible clot-related illness. Clarify timing and breathing.',
    'يستدعي تورّم ساق واحدة مع شكوى ألم الصدر تقييمًا عاجلًا لاحتمال وجود جلطة. استوضح التوقيت والتنفس.',
  ),
]
const currentWheezePairs = [
  alert(
    'currentWheezeBreath',
    { op: 'all', terms: [is('wheezeNow'), is('dyspNow')] },
    ['wheezing', 'breathing'],
    'Whistling and breathlessness are both reported now. Check for severe breathing difficulty immediately and seek emergency help for distress.',
    'ورد صفير وضيق نفس حاليًا. تحقّق فورًا من شدة صعوبة التنفس واطلب مساعدة طارئة عند وجود ضائقة تنفسية.',
  ),
  alert(
    'currentWheezeColour',
    { op: 'all', terms: [is('wheezeNow'), is('blueNow')] },
    ['wheezing', 'blueGrey', 'breathing'],
    'Whistling and a blue or grey change are both reported now. Breathing may be compromised. Seek emergency assessment immediately.',
    'ورد صفير وتغيّر إلى اللون الأزرق أو الرمادي حاليًا. قد يكون التنفس مهدّدًا. اطلب تقييمًا طارئًا فورًا.',
  ),
]
const currentAbdBlood = alert(
  'currentAbdBlood',
  { op: 'all', terms: [is('haemNow'), is('abdNow')] },
  'vomitingBlood',
  'Possible blood in vomit and abdominal pain are both reported now. Seek emergency help immediately and clarify the timing.',
  'ورد احتمال وجود دم في القيء مع ألم البطن حاليًا. اطلب مساعدة الطوارئ فورًا واستوضح التوقيت.',
)
const stoolPairs = [
  alert(
    'blackPainNow',
    { op: 'all', terms: [is('blackNow'), is('abdNow')] },
    ['stomach', 'stoolNhs'],
    'Black stool and abdominal pain are both reported now. Seek urgent assessment and check stickiness and amount immediately.',
    'ورد خروج براز أسود مع ألم البطن الآن. اطلب تقييمًا عاجلًا واستوضح اللزوجة والكمية فورًا.',
  ),
  alert(
    'rectalPainNow',
    { op: 'all', terms: [is('rectalNow'), is('abdNow')] },
    ['stomach', 'lowerBleeding'],
    'Possible rectal bleeding and abdominal pain are both reported now. Check severity and amount urgently. Heavy bleeding or severe pain requires emergency help.',
    'ورد احتمال نزف شرجي وألم البطن الآن. استوضح الشدة والكمية عاجلًا. اطلب مساعدة طارئة عند النزف الغزير أو الألم الشديد.',
  ),
  alert(
    'blackVomitNow',
    { op: 'all', terms: [is('blackNow'), is('haemNow')] },
    'vomitingBlood',
    'Current black stool and possible blood in vomit need emergency help immediately. Clarify timing without assuming a shared source.',
    'يستدعي خروج براز أسود واحتمال وجود دم في القيء الآن مساعدة طارئة فورًا. استوضح التوقيت دون افتراض مصدر مشترك.',
  ),
  alert(
    'rectalVomitNow',
    { op: 'all', terms: [is('rectalNow'), is('haemNow')] },
    ['giBleeding', 'vomitingBlood'],
    'Possible blood from the anus and in vomit are both reported now. Seek emergency assessment immediately. The source is uncertain.',
    'أُبلغ الآن عن خروج ما يشبه الدم من الشرج وعن احتمال وجود دم في القيء. اطلب تقييمًا طارئًا فورًا. مصدر النزف المحتمل غير مؤكّد.',
  ),
]
const passagePairs = [
  alert(
    'visiblePainNow',
    { op: 'all', terms: [is('visibleNow'), is('abdNow')] },
    ['bloatingNhs', 'abdomen'],
    'A visible increase in abdominal size and pain are both reported now. Seek urgent assessment and check for sudden severe pain, vomiting and breathing difficulty immediately.',
    'وردت زيادة ظاهرة في حجم البطن مع ألم حاليًا. اطلب تقييمًا عاجلًا واستوضح فورًا الألم الشديد المفاجئ والقيء وصعوبة التنفس.',
  ),
  alert(
    'gasPainNow',
    { op: 'all', terms: [is('noGasNow'), is('abdNow')] },
    ['stomach', 'constipationNiddk'],
    'Inability to pass gas and abdominal pain are both reported now. Seek emergency assessment immediately and check the timing of the last stool.',
    'ورد تعذّر إخراج الغازات مع ألم في البطن حاليًا. اطلب تقييمًا طارئًا فورًا واستوضح توقيت آخر تبرّز.',
  ),
  alert(
    'stoolPainNow',
    { op: 'all', terms: [is('noStoolNow'), is('abdNow')] },
    'stomach',
    'Inability to pass stool and abdominal pain are both reported now. Seek emergency assessment immediately and clarify gas passage.',
    'ورد تعذّر التبرّز مع ألم في البطن حاليًا. اطلب تقييمًا طارئًا فورًا واستوضح خروج الغازات.',
  ),
]
const burnBreath = alert(
  'currentBurnBreath',
  { op: 'all', terms: [is('chestBurnNow'), is('dyspNow')] },
  ['chestEmergency', 'acute'],
  'Chest burning and breathlessness are both reported now. Seek emergency assessment immediately, even if symptoms followed food.',
  'وردت حرقة في الصدر وضيق نفس الآن. اطلب تقييمًا طارئًا فورًا حتى إن ظهرت الأعراض بعد الطعام.',
)
export const concurrentAlerts = [
  burnBreath,
  ...passagePairs,
  ...stoolPairs,
  currentAbdBlood,
  ...currentWheezePairs,
  ...currentBloodPairs,
  concurrent,
  currentSwellingBreath,
  currentColourBreath,
  currentColourChest,
]

export const colourLimbChange: Predicate = {
  op: 'any',
  terms: ['colourLimbPain', 'colourLimbPale', 'colourLimbCold', 'colourLimbNumb', 'colourLimbWeak'].map(
    (key) => is(key),
  ),
}
const colourAlerts = [
  alert(
    'airwayNow',
    is('airwayNow'),
    'breathing',
    'Gasping or choking may mean severe breathing difficulty. Seek emergency assessment immediately.',
    'قد يشير اللهاث أو الاختناق إلى صعوبة شديدة في التنفس. اطلب تقييمًا طارئًا فورًا.',
  ),
  alert(
    'blueNow',
    is('blueNow'),
    'blueGrey',
    'A current blue or grey change can be serious. Clarify site, onset and associated symptoms immediately, even if visibility is limited.',
    'قد يكون التغيّر الحالي إلى الأزرق أو الرمادي خطيرًا. استوضح الموضع والبداية والأعراض المصاحبة فورًا حتى لو صعب تمييز اللون.',
  ),
  alert(
    'blueSudden',
    is('blueSudden'),
    'blueGrey',
    'A sudden blue or grey change can be an emergency, especially on the lips, tongue or face. Seek emergency assessment immediately.',
    'قد يكون التغيّر المفاجئ إلى الأزرق أو الرمادي حالة طارئة، خصوصًا في الشفتين أو اللسان أو الوجه. اطلب تقييمًا طارئًا فورًا.',
  ),
  alert(
    'colourSites',
    { op: 'any', terms: [is('colourFace'), is('colourDistal')] },
    'blueGrey',
    'A blue or grey change at these sites needs urgent review. Establish when it happened and whether it is still visible. Sudden lip, tongue or face changes need emergency assessment.',
    'يستدعي تغيّر اللون إلى الأزرق أو الرمادي في هذه المواضع مراجعة عاجلة. استوضح التوقيت والاستمرار. التغيّر المفاجئ في الشفتين أو اللسان أو الوجه يحتاج إلى تقييم طارئ.',
  ),
  alert(
    'colourAssociated',
    {
      op: 'any',
      terms: [is('colourBreath'), is('colourChest'), is('colourConfusion'), is('colourDizzy')],
    },
    'blueGrey',
    'These symptoms around a possible colour change can signal an emergency. Seek immediate assessment and clarify what is happening now.',
    'قد تشير هذه الأعراض مع احتمال تغيّر اللون إلى حالة طارئة. اطلب تقييمًا فوريًا واستوضح ما يحدث الآن.',
  ),
  alert(
    'colourLimbChange',
    colourLimbChange,
    'acuteLimb',
    'A sudden limb symptom may threaten limb function. Seek emergency assessment immediately and clarify the side and timing.',
    'قد يهدّد العرض المفاجئ وظيفة الطرف. اطلب تقييمًا طارئًا فورًا واستوضح الجهة والتوقيت.',
  ),
  alert(
    'harmfulExposure',
    is('harmfulExposure'),
    'poisoning',
    'A possible harmful exposure can have serious delayed effects. Seek emergency assessment immediately without waiting for symptoms or exposure details.',
    'قد يتأخر ظهور آثار خطيرة بعد التعرّض المحتمل لمادة ضارة. اطلب تقييمًا طارئًا فورًا دون انتظار الأعراض أو تفاصيل التعرّض.',
  ),
  alert(
    'colourAtAltitude',
    is('colourAtAltitude'),
    'altitude',
    'A blue or grey change at high altitude can signal a serious problem. Seek immediate assessment and clarify current symptoms and altitude.',
    'قد يدل التغيّر إلى الأزرق أو الرمادي في المرتفعات على مشكلة خطيرة. اطلب تقييمًا فوريًا واستوضح الأعراض والارتفاع الحاليين.',
  ),
]

const breathlessness = [
  ...respiratoryAlerts.filter((r) => ['speech', 'dyspRest', 'dyspPain', 'respBlood'].includes(r.id)),
  ...breathingAlerts,
  gainAlert,
]
export const suddenLimbChange: Predicate = {
  op: 'any',
  terms: ['suddenLegPain', 'legCold', 'legPale', 'legNumb', 'legWeak'].map((key) => is(key)),
}
const limbAlerts = [
  alert(
    'acuteLimbChange',
    suddenLimbChange,
    ['acuteLimb', 'limbReview'],
    'A sudden limb change could reflect a time-critical loss of blood flow. Seek emergency assessment immediately, even if other findings are unknown.',
    'قد يعكس التغيّر المفاجئ في الطرف نقصًا حادًا في تدفق الدم. اطلب تقييمًا طارئًا فورًا حتى لو كانت بقية المعلومات غير معروفة.',
  ),
  alert(
    'restPainOrWound',
    { op: 'any', terms: [is('legRestPain'), is('legWound')] },
    ['limbReview', 'artery'],
    'Rest pain or a non-healing wound can accompany severely reduced blood flow. Clarify duration and progression urgently.',
    'قد يصاحب ألم الراحة أو الجرح الذي لا يلتئم نقص شديد في تدفق الدم. استوضح المدة والتطور عاجلًا.',
  ),
]
const activityAlerts = [
  alert(
    'activityDrop',
    is('activityDrop'),
    ['dyspnoea', 'fatigue'],
    'A sudden loss of everyday function needs prompt clarification. Check immediately for new breathing difficulty, chest symptoms or weakness.',
    'يحتاج التراجع المفاجئ في القدرة اليومية إلى استيضاح عاجل. تحقّق فورًا من ضيق نفس أو أعراض صدرية أو ضعف مستجد.',
  ),
  alert(
    'effortChest',
    is('effortChest'),
    ['stable', 'acute'],
    'Chest symptoms with effort may have a cardiac cause. Clarify current symptoms and the last episode immediately.',
    'قد يكون لأعراض الصدر مع المجهود سبب قلبي. استوضح الأعراض الحالية وآخر نوبة فورًا.',
  ),
  alert(
    'effortChestChange',
    { op: 'all', terms: [is('effortChest'), is('effortChestChange')] },
    'acute',
    'Chest symptoms with less effort may represent a worsening pattern. Clarify frequency, duration and symptoms at rest urgently.',
    'ظهور أعراض الصدر مع جهد أقل قد يشير إلى تفاقمها. استوضح التكرار والمدة والأعراض أثناء الراحة عاجلًا.',
  ),
  alert(
    'effortBlackout',
    is('effortBlackout'),
    'fainting',
    'Passing out during exercise can have a serious cause and needs emergency assessment. Check recovery immediately.',
    'قد يكون لفقدان الوعي أثناء المجهود سبب خطير ويستلزم تقييمًا طارئًا. تحقّق من التعافي فورًا.',
  ),
  alert(
    'activityBreathing',
    { op: 'any', terms: [is('dailyBreath'), is('moreBreath')] },
    ['heartNhs', 'breathing'],
    'Breathlessness with ordinary tasks or worse than usual may reflect a heart or lung problem. Clarify current severity urgently.',
    'ضيق النفس مع الأعمال المعتادة أو بدرجة أشد من المعتاد قد يعكس مشكلة قلبية أو رئوية. استوضح شدته الحالية عاجلًا.',
  ),
  alert(
    'activitySwellingOverlap',
    {
      op: 'all',
      terms: [is('activitySwelling'), { op: 'any', terms: [is('swollenBreath'), is('swollenChest')] }],
    },
    'oedemaNhs',
    'Chest symptoms or breathlessness during swelling may indicate a serious heart or lung problem. Clarify ongoing symptoms urgently.',
    'قد تشير أعراض الصدر أو ضيق النفس أثناء التورّم إلى مشكلة قلبية أو رئوية خطيرة. استوضح الأعراض المستمرة فورًا.',
  ),
]
const exerciseAlerts = [
  alert(
    'activityPalpitations',
    is('activityPalpitations'),
    'palpitations',
    'Palpitations on exertion may accompany a serious rhythm problem. Clarify onset and any fainting urgently.',
    'قد يصاحب الخفقان مع المجهود اضطراب خطير في نظم القلب. استوضح البداية وأي إغماء عاجلًا.',
  ),
  alert(
    'activityWeakness',
    is('effortWeakness'),
    'fatigue',
    'Loss of muscle strength warrants prompt assessment. Clarify onset and distribution, especially any sudden change.',
    'يستدعي ضعف القوة العضلية تقييمًا عاجلًا. استوضح البداية والتوزيع وخصوصًا أي تغيّر مفاجئ.',
  ),
]
const currentChecks = [
  ...chestAlerts.filter((r) => r.id === 'ongoing'),
  ...respiratoryAlerts.filter((r) => ['speech', 'dyspRest'].includes(r.id)),
  // Current reports may also be documented within one episode.
  concurrent,
]
const expectorationChecks = [
  ...expectorationAlerts,
  ...currentChecks,
  ...colourAlerts.filter((r) => ['airwayNow', 'blueNow'].includes(r.id)),
  ...breathingAlerts.filter((r) => r.id === 'pinkFroth'),
  currentColourBreath,
  currentColourChest,
  ...currentBloodPairs,
]
const respiratoryChecks = expectorationChecks.filter(
  (r) => !['possibleVomitBlood', 'pinkFroth'].includes(r.id),
)
// A sleep history warrants review without equating a previous pause to an ongoing emergency.
const sleepAlerts = [
  alert(
    'sleepEmergency',
    { op: 'any', terms: [is('unresponsiveNow'), is('breathingStoppedNow')] },
    'response',
    'Current unresponsiveness or apparent absence of breathing can be life-threatening. Involve the local emergency team immediately.',
    'عدم الاستجابة أو توقّف التنفس الظاهر الآن قد يهدد الحياة. أشرك فريق الطوارئ المحلي فورًا.',
  ),
  alert(
    'constantSnoring',
    { op: 'all', terms: [is('snoreVolume', 'veryLoud'), is('snoreContinuity', 'constant')] },
    'snoringHistory',
    'Very loud, constant snoring warrants review. Clarify breathing interruptions and daytime effects with the supervising clinician.',
    'يستدعي الشخير المرتفع جدًا والمستمر مراجعة الطبيب المشرف. استوضح توقفات التنفس والتأثير خلال النهار.',
    'important',
  ),
  alert(
    'sleepEvents',
    { op: 'any', terms: [is('pauseReport'), is('sawPause'), is('sawChoking')] },
    ['snoringHistory', 'sleepNhs', 'sleepHistory'],
    'Reported pauses, gasping or choking during sleep warrant clinical review. Clarify who observed the event, recovery and breathing now.',
    'تستدعي التوقفات أو اللهاث أو الاختناق أثناء النوم مراجعة سريرية. استوضح من لاحظها وكيف كان التعافي والتنفس الآن.',
    'important',
  ),
  alert(
    'sleepSafety',
    { op: 'any', terms: [is('unsafeSleepiness'), is('drivingIncident')] },
    ['sleepDriving', 'sleepHistory'],
    'A lapse in alertness may put people at risk. Involve the supervisor now to clarify the incident and any upcoming driving or hazardous tasks.',
    'قد يعرّض تراجع اليقظة الآخرين للخطر. أشرك المشرف الآن لتوضيح ما حدث وأي قيادة أو مهام خطرة مقبلة.',
    'important',
  ),
]
const nightAlerts = [
  alert(
    'nightChest',
    is('nightChest'),
    ['acute', 'sleepHistory'],
    'Chest symptoms that wake someone may have a serious cause. Clarify timing, duration and current symptoms immediately.',
    'قد يكون لأعراض الصدر التي توقظ الشخص سبب خطير. استوضح التوقيت والمدة والأعراض الحالية فورًا.',
  ),
  alert(
    'wakingChoke',
    is('wakingChoke'),
    ['sleepNhs', 'sleepHistory'],
    'Waking with a choking sensation warrants review. Check whether breathing difficulty continues now.',
    'الاستيقاظ مع إحساس بالاختناق يستدعي المراجعة. تحقّق من استمرار صعوبة التنفس الآن.',
    'important',
  ),
]
const sleepChecks = [
  ...sleepAlerts,
  ...breathingChangeAlerts,
  ...currentChecks,
  ...colourAlerts.filter((r) => ['airwayNow', 'blueNow'].includes(r.id)),
  currentColourBreath,
  currentColourChest,
  ...breathingAlerts.filter((r) => r.id === 'flatChange'),
  gaspingAlert,
]
const haematemesisAlerts = [
  alert(
    'haemReport',
    {
      op: 'any',
      terms: [
        is('haemNow'),
        is('haemEarlier'),
        is('haemUnclear'),
        is('haemLook', 'grounds'),
        is('haemLook', 'red'),
        is('haemLook', 'dark'),
        is('haemClots'),
      ],
    },
    ['vomitingBlood', 'giBleeding', 'bloodReview'],
    'Reported material that may be blood needs urgent assessment even if it stopped. Check alertness, breathing, faintness, abdominal pain and stool immediately.',
    'خروج ما قد يكون دمًا يحتاج تقييمًا عاجلًا حتى لو توقّف. تحقّق فورًا من الوعي والتنفس والدوخة وألم البطن والبراز.',
  ),
  alert(
    'haemVolume',
    is('haemIncreasing'),
    'giBleeding',
    'A large or increasing amount could mean serious bleeding. Seek emergency assessment now without waiting for a volume estimate.',
    'قد تعني الكمية الكبيرة أو المتزايدة نزفًا خطيرًا. اطلب تقييمًا طارئًا الآن دون انتظار تقدير الكمية.',
  ),
  alert(
    'haemCirculation',
    { op: 'any', terms: [is('haemFaint'), is('haemLoss'), is('haemSkin'), is('lessUrine')] },
    ['vomitingBlood', 'giBleeding'],
    'These changes may signal circulatory compromise. Seek emergency assessment now, even if the source is unclear.',
    'قد تشير هذه التغيّرات إلى تأثّر الدورة الدموية. اطلب تقييمًا طارئًا الآن حتى لو لم يتضح المصدر.',
  ),
  alert(
    'haemAssociated',
    {
      op: 'all',
      terms: [
        { op: 'any', terms: [is('haemNow'), is('haemEarlier')] },
        { op: 'any', terms: [is('haemUnwell'), is('giPain')] },
      ],
    },
    'vomitingBlood',
    'Abdominal pain or feeling unwell around possible blood in vomit requires emergency help, even if vomiting has stopped.',
    'ألم البطن أو التوعّك مع احتمال وجود دم في القيء يستدعي مساعدة الطوارئ حتى لو توقّف القيء.',
  ),
  alert(
    'haemStoolChange',
    { op: 'any', terms: [is('haemBlack'), is('haemRectal')] },
    ['vomitingBlood', 'giBleeding'],
    'Black stool or red blood from the rectum may accompany serious bleeding. Seek emergency assessment. Appearance cannot establish the source.',
    'قد يصاحب البراز الأسود أو خروج دم أحمر من الشرج نزفًا خطيرًا. اطلب تقييمًا طارئًا. لا يحدّد المظهر مصدر النزف.',
  ),
  alert(
    'haemCoughConcern',
    { op: 'any', terms: [is('bloodNow'), is('haemCough')] },
    'bloodNhs',
    'Possible blood with coughing warrants urgent assessment in its own right. Check breathing, chest pain and amount immediately.',
    'خروج ما يشبه الدم مع السعال يستدعي تقييمًا عاجلًا بحد ذاته. استوضح فورًا التنفس وألم الصدر والكمية.',
  ),
]
const emesisAlerts = [
  alert(
    'bloodyLoose',
    is('bloodyLoose'),
    'vomitNhs',
    'Blood with diarrhoea needs urgent assessment. Clarify amount, timing and associated symptoms.',
    'يستدعي وجود دم مع الإسهال تقييمًا عاجلًا. استوضح الكمية والتوقيت والأعراض المصاحبة.',
  ),

  alert(
    'greenVomit',
    is('greenVomit'),
    'vomitNhs',
    'Green vomit in an adult can signal a serious problem. Seek emergency assessment now. Colour alone cannot identify the contents.',
    'القيء الأخضر عند البالغ قد يشير إلى مشكلة خطيرة. اطلب تقييمًا طارئًا الآن. لا يحدّد اللون وحده مكونات القيء.',
  ),
  alert(
    'giNeurological',
    { op: 'any', terms: [is('giHeadache'), is('giStiffNeck')] },
    ['emesis', 'vomitNhs'],
    'Headache or neck stiffness may accompany serious illness. Clarify sudden severe pain, light sensitivity and alertness immediately.',
    'قد يرافق الصداع أو تيبّس الرقبة مرضًا خطيرًا. استوضح فورًا الألم الشديد المفاجئ والحساسية للضوء ومستوى الوعي.',
  ),
  alert(
    'giAfterInjury',
    is('vomitAfterInjury'),
    'headInjury',
    'Vomiting after a recent head injury can signal a serious complication. Obtain urgent assessment.',
    'قد يدل القيء بعد إصابة حديثة في الرأس على مضاعفة خطيرة. اطلب تقييمًا عاجلًا.',
  ),
  alert(
    'giIntake',
    is('cannotRetain'),
    ['vomitNhs', 'fluidLoss'],
    'Inability to keep fluids down can lead to serious fluid loss. Clarify intake, duration and urine urgently.',
    'قد يؤدي تعذّر الاحتفاظ بالسوائل إلى فقد شديد للسوائل. استوضح الكمية والمدة والتبوّل عاجلًا.',
  ),
  alert(
    'giLoss',
    { op: 'any', terms: [is('lessUrine'), is('standingDizzy')] },
    'fluidLoss',
    'Reduced urine or persistent dizziness on standing may indicate serious illness. Seek urgent assessment without assuming a fluid deficit.',
    'قلة البول أو استمرار الدوخة عند الوقوف قد يشير إلى مرض خطير. اطلب تقييمًا عاجلًا دون افتراض وجود نقص في السوائل.',
  ),
  alert(
    'giTransit',
    is('obstipation'),
    ['emesis', 'stomach'],
    'Inability to pass stool or gas can indicate a serious bowel problem. Seek urgent assessment and clarify pain and distension.',
    'قد يشير انقطاع البراز والغازات إلى مشكلة خطيرة في الأمعاء. اطلب تقييمًا عاجلًا واستوضح الألم والانتفاخ.',
  ),
  alert(
    'giChest',
    is('giChest'),
    'acute',
    'Chest discomfort around nausea or vomiting can accompany an acute cardiac event. Check current pain and breathing immediately.',
    'قد يرافق الانزعاج الصدري مع الغثيان أو القيء مشكلة قلبية حادة. استوضح ألم الصدر الحالي والتنفس فورًا.',
  ),
  alert(
    'giDuration',
    is('prolongedVomit'),
    'vomitNhs',
    'Vomiting for more than two days warrants prompt clinical review. Other concerns may require much earlier help.',
    'استمرار القيء لأكثر من يومين يستدعي مراجعة طبية عاجلة. قد تستدعي أعراض أخرى المساعدة قبل ذلك بكثير.',
    'important',
  ),
]
const giDangerAlerts = [
  alert(
    'giAlertness',
    is('giAlertness'),
    ['fluidLoss', 'vomitNhs', 'yellowHistory'],
    'New confusion or difficulty waking can accompany critical illness. Seek emergency help immediately.',
    'التشوّش الجديد أو صعوبة الإيقاظ قد يرافقان مرضًا خطيرًا. اطلب مساعدة الطوارئ فورًا.',
  ),
  alert(
    'giBreathing',
    is('giBreathing'),
    ['vomitNhs', 'vomitingBlood'],
    'Rapid, shallow or very difficult breathing can signal critical illness. Seek emergency help immediately.',
    'سرعة التنفس أو سطحيّته أو الصعوبة الشديدة فيه قد تشير إلى مرض خطير. اطلب مساعدة الطوارئ فورًا.',
  ),
]
const giDanger = [
  ...giDangerAlerts,
  ...abdominalAlerts.filter((r) => r.id === 'abdSeverity'),
  ...colourAlerts.filter((r) => r.id === 'harmfulExposure'),
]
const emesisRules = [
  ...emesisAlerts,
  ...giDanger,
  ...abdominalAlerts.filter((r) => r.id === 'abdBleeding'),
]
const stoolAlerts = [
  alert(
    'darkStool',
    { op: 'any', terms: [is('blackNow'), is('blackEarlier'), is('tarStool'), is('darkRedStool')] },
    ['stoolNhs', 'giBleeding'],
    'Black, tar-like or dark red stool may represent bleeding. Seek urgent assessment even after iron, other medicines or dark foods. Check pain and possible blood in vomit immediately.',
    'قد يدل البراز الأسود أو الشبيه بالقطران أو الأحمر الداكن على نزف. اطلب تقييمًا عاجلًا حتى مع تناول الحديد أو أدوية أخرى أو أطعمة داكنة. استوضح فورًا وجود ألم أو ما يشبه الدم في القيء.',
  ),
  alert(
    'rectalConcern',
    {
      op: 'any',
      terms: [
        is('rectalNow'),
        is('rectalEarlier'),
        is('rectalUnclear'),
        is('rectalClots', 'small'),
        is('rectalClots', 'sizeUnknown'),
        is('rectalAppearance', 'bright'),
        is('rectalAppearance', 'dark'),
        is('rectalAppearance', 'pink'),
      ],
    },
    ['stoolNhs', 'giBleeding'],
    'Possible blood or clot-like material at the toilet needs review. Check the timing, amount, associated symptoms and where it was seen without assuming an origin.',
    'يحتاج ظهور ما يشبه الدم أو الكتل المتخثّرة في الحمام إلى مراجعة. استوضح التوقيت والكمية والأعراض المصاحبة وأين شوهدت المادة دون افتراض مصدرها.',
  ),
  alert(
    'rectalEmergency',
    { op: 'any', terms: [is('rectalOngoing'), is('rectalHeavy'), is('rectalClots', 'large')] },
    'stoolNhs',
    'Non-stop or heavy possible bleeding or large clot-like pieces can signal serious blood loss. Seek emergency help now without waiting for an estimate.',
    'قد يشير نزول ما يشبه الدم باستمرار أو بغزارة أو ظهور كتل كبيرة تشبه الدم المتخثّر إلى فقد خطير للدم. اطلب مساعدة طارئة الآن دون انتظار تقدير الكمية.',
  ),
  alert(
    'stoolVomitConcern',
    { op: 'any', terms: [is('haemNow'), is('haemEarlier')] },
    'vomitingBlood',
    'Possible blood in vomit needs urgent assessment even if it stopped. Seek emergency help immediately with black stool, abdominal pain, faintness or feeling unwell.',
    'يستدعي احتمال وجود دم في القيء تقييمًا عاجلًا حتى لو توقف. اطلب مساعدة طارئة فورًا مع البراز الأسود أو ألم البطن أو الشعور بقرب الإغماء أو التوعّك.',
  ),
  alert(
    'bowelWeight',
    is('weightLoss'),
    ['stoolNhs', 'chronicDiarrhoea'],
    'Unintended weight loss with a bowel concern warrants supervisor review. Clarify amount and timing.',
    'نقص الوزن دون قصد مع شكوى تتعلق بالتبرّز يستدعي مراجعة المشرف. استوضح المقدار والتوقيت.',
    'important',
  ),
]
const bowelProcedure = alert(
  'bowelProcedure',
  {
    op: 'all',
    terms: [
      is('recentBiopsy'),
      {
        op: 'any',
        terms: [
          is('rectalNow'),
          is('rectalEarlier'),
          is('rectalUnclear'),
          is('rectalHeavy'),
          is('rectalOngoing'),
        ],
      },
    ],
  },
  'lowerBleeding',
  'Possible bleeding and a recent bowel procedure need emergency assessment. Clarify the sequence even if there is no pain.',
  'يحتاج احتمال النزف مع إجراء حديث في الأمعاء إلى تقييم طارئ. استوضح التسلسل حتى في غياب الألم.',
)
const stoolRules = [
  ...stoolAlerts,
  ...stoolPairs,
  currentAbdBlood,
  ...giDangerAlerts,
  ...abdominalAlerts.filter((r) => r.id === 'abdSeverity'),
  ...haematemesisAlerts.filter((r) => r.id === 'haemCirculation'),
  ...emesisAlerts.filter((r) => r.id === 'bloodyLoose'),
]
const looseAlerts = [
  alert(
    'looseFrequency',
    { op: 'gt', key: 'looseCount', value: 5 },
    'diarrhoeaNiddk',
    'Six or more loose stools in 24 hours warrant prompt assessment. Check intake and urine now. Fewer stools can still be serious.',
    'يستدعي خروج براز رخو أو مائي ست مرّات أو أكثر خلال ٢٤ ساعة تقييمًا عاجلًا. استوضح الآن كمية السوائل المتناولة وكمية البول. قد تكون الحالة خطيرة حتى لو كان العدد أقلّ.',
    'important',
  ),
  alert(
    'loosePersistence',
    { op: 'any', terms: ['days', 'weeks', 'overFourWeeks'].map((value) => is('looseDuration', value)) },
    ['diarrhoeaNiddk', 'chronicDiarrhoea'],
    'Loose stools spanning more than two days warrant prompt review. Clarify any gaps, night symptoms and weight change. Do not wait for a duration threshold if concerned.',
    'البراز الرخو على مدى أكثر من يومين يستدعي مراجعة عاجلة. استوضح الفواصل والأعراض الليلية وتغيّر الوزن. عند القلق لا تنتظر اكتمال مدة محدّدة.',
    'important',
  ),
  alert(
    'looseNight',
    is('looseNight'),
    ['looseHistory', 'chronicDiarrhoea'],
    'Loose stools at night warrant supervisor review. Clarify waking, duration and weight change.',
    'يستدعي البراز الرخو ليلًا مراجعة المشرف. استوضح الاستيقاظ والمدة وتغيّر الوزن.',
    'important',
  ),
  alert(
    'looseDanger',
    {
      op: 'any',
      terms: [is('severeRectalPain'), is('frequentVomiting'), is('loosePus'), is('haemLoss')],
    },
    ['diarrhoeaNiddk', 'acuteDiarrhoea'],
    'Severe rectal pain, frequent vomiting, possible pus or a blackout warrants urgent assessment. Seek emergency help now for collapse or severe illness.',
    'يستلزم الألم الشديد في المستقيم أو تكرار القيء أو احتمال وجود صديد أو الإغماء تقييمًا عاجلًا. اطلب مساعدة طارئة فورًا عند الانهيار أو المرض الشديد.',
  ),
  alert(
    'looseFever',
    { op: 'any', terms: [is('giFever'), is('feverImmune')] },
    ['looseHistory', 'acuteDiarrhoea'],
    'Seek prompt review for feverishness or recent use of immune-suppressing medicines with bowel symptoms. Check current symptoms, temperature history and exposures.',
    'يستدعي الشعور بالحمّى أو استخدام مثبّطات المناعة مؤخرًا مع أعراض الأمعاء مراجعة عاجلة. استوضح الأعراض الحالية والحرارة المذكورة والتعرّضات.',
    'important',
  ),
]
const transitAlerts = [
  alert(
    'passageFailure',
    { op: 'any', terms: [is('noGasNow'), is('noStoolNow')] },
    ['constipationNiddk', 'stomach', 'bloatingNhs'],
    'A reported inability to pass gas or stool needs urgent assessment. Check current pain, vomiting and any visible change in abdominal size.',
    'يحتاج تعذّر إخراج الغازات أو البراز إلى تقييم عاجل. استوضح ألم البطن الآن والقيء وأي تغيّر ظاهر في حجم البطن.',
  ),
  alert(
    'bowelPain',
    { op: 'any', terms: [is('severeAbd'), is('constantBellyPain')] },
    ['abdomen', 'constipationHistory'],
    'Severe or continuous abdominal pain can accompany serious illness. Check onset and current severity urgently. Seek emergency help for sudden severe pain.',
    'قد يصاحب ألم البطن الشديد أو المستمر حالة خطيرة. استوضح البداية والشدّة الحالية عاجلًا واطلب مساعدة طارئة للألم الشديد المفاجئ.',
  ),
  alert(
    'bowelSwelling',
    { op: 'any', terms: [is('visibleNow'), is('visibleEarlier')] },
    ['abdomen', 'bloatingNhs'],
    'A reported visible increase in abdominal size warrants prompt assessment. Clarify progression, pain, vomiting and passage of gas now.',
    'تستدعي الزيادة الظاهرة في حجم البطن حسب الإفادة تقييمًا سريعًا. استوضح الآن تطوّرها والألم والقيء وخروج الغازات.',
  ),
  alert(
    'bowelIllness',
    { op: 'any', terms: [is('giVomit'), is('giFever')] },
    ['constipationNiddk', 'looseHistory', 'bloatingNhs'],
    'Vomiting or feverishness with a bowel concern warrants urgent review. Clarify timing, fluid intake and current condition.',
    'يستدعي القيء أو الشعور بالحمّى مع شكوى تتعلق بالتبرّز مراجعة عاجلة. استوضح التوقيت وتناول السوائل والحالة الآن.',
  ),
  alert(
    'bowelCollapse',
    is('haemLoss'),
    'fainting',
    'Reported loss of consciousness needs immediate assessment. Seek emergency help now for collapse or incomplete recovery.',
    'يحتاج فقدان الوعي حسب الإفادة إلى تقييم فوري. اطلب مساعدة طارئة الآن عند الانهيار أو عدم اكتمال الإفاقة.',
  ),
]
const distensionAlerts = [
  alert(
    'suddenBellyPain',
    is('suddenBellyPain'),
    ['stomach', 'bloatingNhs'],
    'Sudden severe abdominal pain needs emergency assessment immediately. Clarify when it began and whether it is still present.',
    'يحتاج ألم البطن الشديد المفاجئ إلى تقييم طارئ فورًا. استوضح وقت بدايته وهل ما زال موجودًا.',
  ),
  alert(
    'distensionChange',
    { op: 'any', terms: [is('noUrineNow'), is('reportedLump')] },
    ['bloatingNhs', 'stomach'],
    'Inability to pass urine or a reported lump warrants urgent assessment. Seek emergency help now for inability to pass urine with abdominal pain.',
    'يستدعي تعذّر التبوّل أو الإبلاغ عن كتلة تقييمًا عاجلًا. اطلب مساعدة طارئة الآن عند تعذّر التبوّل مع ألم في البطن.',
  ),
  alert(
    'bloatingOverlap',
    {
      op: 'all',
      terms: [
        is('feltBloat'),
        { op: 'any', terms: [is('giPain'), is('abdNow'), is('giLoose'), is('difficultStool')] },
      ],
    },
    'bloatingNhs',
    'Bloating and pain or bowel symptoms were reported during this episode. Review urgently and check whether they occurred together.',
    'ورد إحساس بالانتفاخ وألم أو أعراض تتعلّق بالتبرّز خلال هذه النوبة. اطلب مراجعة عاجلة واستوضح هل تزامنت الأعراض.',
  ),
  alert(
    'bloatingCourse',
    { op: 'any', terms: [is('bloatCourse', 'persistent'), is('bloatCourse', 'recurrent')] },
    ['bloatingNhs', 'bloatingReview'],
    'Persistent or recurring bloating warrants supervisor review. Clarify progression, appetite, weight and previous surgery.',
    'يستدعي الإحساس بالانتفاخ المستمر أو المتكرّر مراجعة المشرف. استوضح تطوّره والشهية والوزن والجراحة السابقة.',
    'important',
  ),
]
const habitAlerts = [
  alert(
    'bowelWaking',
    is('bowelNight'),
    'looseHistory',
    'Discuss waking to pass stool with the supervisor. Clarify whether there is diarrhoea, blood or weight loss.',
    'ناقش الاستيقاظ للتبرّز مع المشرف واستوضح وجود إسهال أو دم أو نقص في الوزن.',
    'important',
  ),
  alert(
    'bowelDifficulty',
    is('severeDifficulty'),
    'constipationHistory',
    'New or worsening severe difficulty passing stool warrants prompt review, especially in older adults. Check pain, vomiting and gas passage.',
    'تستدعي صعوبة التبرّز الشديدة الجديدة أو المتزايدة مراجعة سريعة، خصوصًا لدى كبار السن. استوضح الألم والقيء وخروج الغازات.',
    'important',
  ),
]
const backPainAlert = alert(
  'bowelBack',
  is('lowBackBowel'),
  'constipationNiddk',
  'Lower back pain with a constipation concern needs prompt assessment. Clarify onset and associated changes now.',
  'يحتاج ألم أسفل الظهر مع شكوى الإمساك إلى تقييم سريع. استوضح البداية والأعراض المصاحبة الآن.',
)
const constipationWeight = alert(
  'constipationWeight',
  is('weightLoss'),
  'constipationNiddk',
  'Unintended weight loss with a constipation concern needs prompt assessment. Check timing and amount without waiting for a measurement.',
  'يستدعي نقص الوزن دون قصد مع شكوى الإمساك تقييمًا سريعًا. استوضح التوقيت والمقدار دون انتظار قياس الوزن.',
)
const changedHabitAlert = alert(
  'changedHabit',
  {
    op: 'any',
    terms: [
      is('habitCourse', 'persistent'),
      is('habitCourse', 'intermittent'),
      is('habitCourse', 'ended'),
      is('calibreChange'),
    ],
  },
  ['bowelSymptoms', 'constipationHistory'],
  'Review the change in bowel habit or stool shape with the supervisor, even if it has settled. Check bleeding, pain and weight change.',
  'راجع تغيّر عادات التبرّز أو شكل البراز مع المشرف حتى إن انتهى. استوضح النزف والألم وتغيّر الوزن.',
  'important',
)
const transitRules = [
  ...transitAlerts,
  ...passagePairs,
  ...stoolAlerts,
  ...stoolPairs,
  currentAbdBlood,
  ...giDangerAlerts,
  ...emesisAlerts.filter((r) => ['bloodyLoose', 'greenVomit', 'giIntake', 'giLoss'].includes(r.id)),
]
const upperAlerts = [
  alert(
    'swallowPassage',
    { op: 'any', terms: [is('salivaBlocked'), is('droolNow'), is('foodStuckNow'), is('noDrinksNow')] },
    ['swallowHistory', 'swallowAirway', 'pillHistory'],
    'Swallowing may be severely impaired. Seek emergency help now and check breathing. Do not ask for a trial swallow.',
    'قد تكون القدرة على البلع متأثّرة بشدة. اطلب مساعدة طارئة الآن وتحقّق من التنفّس. لا تطلب من المريض أن يجرّب البلع.',
  ),
  alert(
    'swallowConcern',
    { op: 'any', terms: [is('swallowTrouble'), is('swallowPain')] },
    ['swallowNhs', 'painfulSwallow'],
    'Difficulty or pain with swallowing warrants urgent review. Clarify progression, intake, weight and possible bleeding.',
    'تستدعي صعوبة البلع أو الألم معه مراجعة عاجلة. استوضح تطوّر الأعراض والأكل والشرب والوزن واحتمال النزف.',
  ),
  alert(
    'upperChest',
    is('giChest'),
    'acute',
    'Chest symptoms during this episode need immediate assessment. Check the last episode, duration, spread, breathlessness and sweating, even with a meal pattern.',
    'تحتاج أعراض الصدر خلال هذه النوبة لتقييم فوري. استوضح آخر نوبة ومدتها وانتشار الألم وضيق النفس والتعرّق حتى مع ارتباط الأعراض بالوجبات.',
  ),
  alert(
    'upperWeight',
    is('weightLoss'),
    ['swallowReview', 'painfulSwallow', 'burnOverlap'],
    'Unintended weight loss needs prompt review. Check intake, swallowing and the timing of the change.',
    'يستدعي نقص الوزن دون قصد مراجعة سريعة. استوضح الأكل والشرب والبلع وتوقيت التغيّر.',
    'important',
  ),
]
const swallowingAlerts = [
  alert(
    'swallowAirwayChange',
    is('highBreath'),
    'swallowAirway',
    'A high-pitched breathing sound can indicate airway danger. Seek emergency help immediately.',
    'قد يشير صوت التنفّس الحاد إلى خطر على مجرى الهواء. اطلب مساعدة طارئة فورًا.',
  ),
  alert(
    'swallowNeuro',
    { op: 'any', terms: [is('suddenFace'), is('suddenSide'), is('suddenSpeech')] },
    ['suddenNeuro', 'swallowHistory'],
    'Sudden neurological changes may be an emergency even if they stopped. Seek help immediately without waiting to establish the onset time.',
    'قد تكون التغيّرات العصبية المفاجئة طارئة حتى بعد زوالها. اطلب المساعدة فورًا دون انتظار تحديد وقت البداية.',
  ),
  alert(
    'swallowCourse',
    { op: 'any', terms: [is('swallowRapid'), is('giFever'), is('intakeLimited')] },
    ['swallowReview', 'swallowAirway', 'pillHistory'],
    'Rapid progression, feverishness or reduced intake can accompany serious swallowing problems. Check severity and the ability to handle saliva urgently.',
    'قد يصاحب التفاقم السريع أو الإحساس بالحمّى أو قلّة الأكل والشرب مشاكل بلع خطيرة. استوضح الشدّة والقدرة على بلع الريق عاجلًا.',
  ),
  alert(
    'swallowSpecific',
    {
      op: 'any',
      terms: [
        is('swallowBegin'),
        is('solidTrouble'),
        is('liquidTrouble'),
        is('pillTrouble'),
        is('stuckEarlier'),
        is('painDrinks'),
        is('painSolids'),
        is('painSaliva'),
      ],
    },
    ['swallowHistory', 'swallowNhs', 'pillHistory', 'painfulSwallow'],
    'A specific swallowing problem needs urgent assessment even if a general question was denied. Clarify timing, what was swallowed and any ongoing difficulty.',
    'تحتاج مشكلة محدّدة عند البلع لتقييم عاجل حتى مع نفي الصعوبة في سؤال عام. استوضح التوقيت وما تم بلعه وأي صعوبة مستمرة.',
  ),
  alert(
    'swallowRespiratory',
    {
      op: 'any',
      terms: [
        is('mealCough'),
        is('mealChoke'),
        is('wetVoice'),
        is('nasalReturn'),
        is('recentChestInfections'),
      ],
    },
    'swallowNhs',
    'Clarify the timing of these symptoms in relation to intake urgently. Check current breathing and choking immediately. The history alone cannot establish the route of food or fluid.',
    'استوضح سريعًا توقيت هذه الأعراض بالنسبة للأكل والشرب. تحقّق فورًا من التنفّس والاختناق حاليًا. لا تحدّد القصة وحدها مسار الطعام أو السوائل.',
  ),
  alert(
    'intakeDanger',
    { op: 'any', terms: [is('mealBreath'), is('mouthPain'), is('swallowLightheaded')] },
    ['pillHistory', 'painfulSwallow'],
    'Seek immediate assessment. Check breathing, chest and throat symptoms and faintness. Breathing difficulty after eating can require emergency help.',
    'اطلب تقييمًا فوريًا. تحقّق من التنفّس وأعراض الصدر والحلق والشعور بقرب الإغماء. قد تستدعي صعوبة التنفّس بعد الأكل مساعدة طارئة.',
  ),
  alert(
    'swallowImmune',
    { op: 'all', terms: [is('swallowPain'), is('immuneHistory')] },
    ['pillHistory', 'painfulSwallow'],
    'Review painful swallowing and the reported immune history together promptly. Check timing and recent treatment without assuming infection.',
    'راجع سريعًا ألم البلع مع تاريخ المناعة المذكور. استوضح التوقيت والعلاج الأخير دون افتراض وجود عدوى.',
    'important',
  ),
]
const burnAlerts = [
  alert(
    'burnChestWarning',
    { op: 'any', terms: [is('chestBurnNow'), is('burnEarlier')] },
    ['chestEmergency', 'acute'],
    'Chest burning can accompany a serious illness even without reported pain. Check current symptoms, duration and the last episode immediately.',
    'قد تصاحب حرقة الصدر مرضًا خطيرًا حتى دون ذكر ألم. استوضح فورًا الأعراض الحالية ومدتها وآخر نوبة.',
  ),
  alert(
    'burnExertion',
    is('burnExertion'),
    ['stable', 'acute', 'chestEmergency'],
    'Burning with effort needs urgent assessment. Clarify location, change in activity threshold and symptoms at rest. Relief cannot establish a cause.',
    'تستدعي الحرقة مع المجهود تقييمًا عاجلًا. استوضح الموضع وتغيّر مقدار الجهد والأعراض في الراحة. لا يحدّد التحسّن السبب.',
  ),
  alert(
    'burnChestOverlap',
    { op: 'any', terms: [is('burnSpread'), is('burnCompanions')] },
    ['chestEmergency', 'acute', 'upperSaudi'],
    'Spreading chest symptoms or associated sweating, nausea, vomiting or breathlessness can signal an emergency. Seek immediate help and clarify timing.',
    'قد يشير امتداد أعراض الصدر أو ترافقها مع التعرّق أو الغثيان أو القيء أو ضيق النفس إلى حالة طارئة. اطلب المساعدة فورًا واستوضح التوقيت.',
  ),
  alert(
    'burnIntakeConcern',
    { op: 'any', terms: [is('burnAppetite'), is('burnPersistentVomiting')] },
    ['burnOverlap', 'upperSaudi'],
    'Review appetite loss or persistent vomiting promptly. Check intake, weight, possible bleeding and the ability to swallow.',
    'راجع فقدان الشهية أو استمرار القيء سريعًا. استوضح الأكل والشرب والوزن واحتمال النزف والقدرة على البلع.',
    'important',
  ),
]
const upperChecks = [
  ...upperAlerts,
  ...currentChecks,
  ...colourAlerts.filter((r) => r.id === 'airwayNow'),
  ...breathingChangeAlerts.filter((r) => r.id === 'chestHeavy'),
  ...stoolAlerts.filter((r) => r.id === 'stoolVomitConcern'),
  ...haematemesisAlerts.filter((r) => r.id === 'haemStoolChange'),
]
const swallowingChecks = [
  ...upperChecks,
  ...swallowingAlerts,
  ...colourAlerts.filter((r) => r.id === 'harmfulExposure'),
]
const temperatureAlert = alert(
  'abdominalFever',
  { op: 'any', terms: [is('giFever'), is('giChills')] },
  ['yellowHistory', 'rightPain', 'ribPain'],
  'Fever or chills may accompany serious illness. Seek urgent assessment and check pain, yellowing and alertness immediately.',
  'قد ترافق الحمّى أو القشعريرة مرضًا خطيرًا. اطلب تقييمًا عاجلًا واستوضح الألم والاصفرار ومستوى الوعي فورًا.',
)
const painChecks = [
  alert(
    'abdSudden',
    is('sudden'),
    ['painReview', 'stomach'],
    'Sudden abdominal pain can be serious. Seek urgent assessment and check severity now. Sudden severe pain needs immediate emergency help.',
    'قد يكون ألم البطن المفاجئ خطيرًا. اطلب تقييمًا عاجلًا واستوضح شدّة الألم الآن. يستدعي الألم الشديد المفاجئ مساعدة الطوارئ فورًا.',
  ),
  alert(
    'abdYellow',
    is('jaundice'),
    ['yellowAdvice', 'rightPain', 'ribPain'],
    'Yellowing reported during this episode needs immediate assessment. Clarify timing, fever and pain severity without assuming a cause.',
    'يستدعي الاصفرار المذكور خلال هذه النوبة تقييمًا فوريًا. استوضح التوقيت والحمّى وشدّة الألم دون افتراض السبب.',
  ),
  alert(
    'abdEffort',
    is('abdExertion'),
    ['epigastricHistory', 'stable', 'acute'],
    'Review pain on exertion promptly with a supervisor. Check for current chest discomfort, breathlessness or sweating immediately, even after meals.',
    'راجع الألم مع المجهود سريعًا مع المشرف. تحقّق فورًا من وجود انزعاج صدري أو ضيق نفس أو تعرّق حاليًا حتى بعد الوجبات.',
  ),
  alert(
    'abdBackVomit',
    is('backWithVomit'),
    ['ribPain', 'centralPain'],
    'Reported pain spreading to the back with vomiting needs immediate emergency assessment. Check timing and breathing now.',
    'يستدعي امتداد الألم المذكور إلى الظهر مع القيء تقييمًا طارئًا فورًا. استوضح التوقيت والتنفس الآن.',
  ),
]
const yellowAlerts = [
  alert(
    'yellowReport',
    { op: 'any', terms: [is('yellowEyes'), is('yellowSkin')] },
    ['yellowAdvice', 'yellowHistory'],
    'Reported yellowing needs urgent assessment. Check for severe pain, fever, confusion and bleeding immediately. Colour alone cannot confirm the cause.',
    'يستدعي الاصفرار المذكور تقييمًا عاجلًا. تحقّق فورًا من الألم الشديد والحمّى والتشوّش والنزف. لا يكفي اللون وحده لتحديد السبب.',
  ),
  alert(
    'unusualBleeding',
    { op: 'any', terms: [is('newBleeding'), is('newBruises')] },
    'yellowHistory',
    'New unusual bleeding or bruising may signal serious illness. Seek immediate assessment and check the sites, amount and alertness.',
    'قد يدل النزف أو التكدّم غير المعتاد حديث الظهور على مرض خطير. اطلب تقييمًا فوريًا واستوضح المواضع والكمية ومستوى الوعي.',
  ),
  alert(
    'yellowSystemic',
    { op: 'any', terms: [is('weightLoss'), is('giVomit')] },
    'yellowHistory',
    'Vomiting or unintended weight loss warrants prompt review. Clarify timing, intake and any possible blood.',
    'يستدعي القيء أو نقص الوزن دون قصد مراجعة سريعة. استوضح التوقيت وتناول السوائل والطعام واحتمال وجود دم.',
    'important',
  ),
]
const exertionalAlerts = [...activityAlerts, ...currentChecks]
const dizzyAlerts = [
  alert(
    'dizzyFocal',
    {
      op: 'any',
      terms: [
        is('suddenFace'),
        is('suddenSide'),
        is('suddenSpeech'),
        is('dizzyConfusion'),
        is('dizzyLimb'),
        is('doubleVision'),
        is('visionLoss'),
      ],
    },
    ['suddenNeuro', 'vertigoAdvice'],
    'A new visual, limb or sudden neurological change may be an emergency even if it passed. Seek immediate help. Clarify onset without delaying escalation.',
    'قد يكون تغيّر الرؤية أو أعراض الأطراف الجديدة أو التغيّر العصبي المفاجئ طارئًا حتى لو زال. اطلب المساعدة فورًا واستوضح وقت البداية دون تأخير التصعيد.',
  ),
  alert(
    'dizzyBalance',
    { op: 'any', terms: [is('newUnsteady'), is('hearingLoss')] },
    ['dizzyNeuro', 'vertigoAdvice'],
    'New walking difficulty or hearing loss can accompany a neurological emergency. Seek help immediately and clarify any sudden onset.',
    'قد ترافق صعوبة المشي أو نقص السمع الجديد حالة عصبية طارئة. اطلب المساعدة فورًا واستوضح إن كانت البداية مفاجئة.',
  ),
  alert(
    'dizzyDanger',
    { op: 'any', terms: [is('giHeadache'), is('dizzyNeck'), is('loss'), is('severeHour')] },
    'dizzyHistory',
    'Head or neck pain, loss of consciousness or prolonged severe dizziness can signal serious illness. Review onset, severity and recovery immediately.',
    'قد يشير ألم الرأس أو الرقبة أو فقدان الوعي أو استمرار الدوخة الشديدة إلى حالة خطيرة. راجع البداية والشدة والتعافي فورًا.',
  ),
  alert(
    'dizzySickness',
    {
      op: 'all',
      terms: [is('spinning'), { op: 'any', terms: [is('giVomit'), is('giFever'), is('veryNauseous')] }],
    },
    'vertigoAdvice',
    'Spinning with vomiting, severe nausea or feverishness needs urgent assessment. Check walking and neurological changes now.',
    'يستدعي الدوران مع القيء أو الغثيان الشديد أو الشعور بالحمّى تقييمًا عاجلًا. استوضح المشي والتغيّرات العصبية الآن.',
  ),
  alert(
    'suddenVestibular',
    {
      op: 'all',
      terms: [
        is('dizzySudden'),
        is('spinning'),
        is('newUnsteady'),
        { op: 'any', terms: [is('giNausea'), is('giVomit')] },
      ],
    },
    'dizzyNeuro',
    'Sudden spinning with new walking difficulty and nausea or vomiting can signal a stroke. Seek emergency help now and clarify whether symptoms began together.',
    'قد يشير الدوران المفاجئ مع صعوبة جديدة في المشي وغثيان أو قيء إلى سكتة دماغية. اطلب المساعدة الطارئة الآن واستوضح ما إذا بدأت الأعراض معًا.',
  ),
]
const dizzinessChecks = [...dizzyAlerts, ...chestAlerts.filter((r) => r.id === 'ongoing')]

// Guard direct danger independently of the index symptom and its timing.
// A current pregnancy possibility alone cannot date an earlier urinary episode.
const urinaryAlerts = [
  alert(
    'urinaryEmergency',
    { op: 'any', terms: [is('noUrineNow'), is('severeAbd')] },
    ['retentionEmergency', 'stomach'],
    'Complete inability to pass urine now or severe abdominal pain can signal an emergency. Seek immediate help and clarify the last void and pain timing.',
    'قد يدلّ تعذّر التبوّل تمامًا الآن أو ألم البطن الشديد على حالة طارئة. اطلب المساعدة فورًا واستوضح آخر تبوّل وتوقيت الألم.',
  ),
  alert(
    'urinarySystemic',
    { op: 'any', terms: [is('giFever'), is('giChills'), is('flankPain'), is('giVomit')] },
    ['bladderHistory', 'urinaryAdvice', 'renalAssessment'],
    'Feverishness, chills, pain below the ribs or vomiting can accompany serious illness. Involve the supervisor immediately and clarify timing and current symptoms.',
    'قد يرافق الشعور بالحمّى أو القشعريرة أو الألم أسفل الأضلاع أو القيء مرضًا خطيرًا. أشرك المشرف فورًا واستوضح التوقيت والأعراض الحالية.',
  ),
  alert(
    'urinaryBlood',
    is('possibleUrineBlood'),
    'urinaryAdvice',
    'Possible visible blood needs urgent assessment, even if the source is unclear. Check timing, pain and ability to pass urine.',
    'يستدعي احتمال وجود دم مرئي تقييمًا عاجلًا حتى لو كان مصدره غير واضح. استوضح التوقيت والألم والقدرة على التبوّل.',
  ),
  alert(
    'urinaryOutput',
    is('lessUrine'),
    'fluidLoss',
    'Reduced or absent urine output can signal serious illness. Clarify the last passage and current ability urgently.',
    'قد تشير قلّة البول أو انقطاعه إلى مرض خطير. استوضح على وجه الاستعجال آخر تبوّل والقدرة الحالية على التبوّل.',
  ),
  alert(
    'urinaryPregnancy',
    { op: 'all', terms: [is('urinaryOngoing'), is('pregnancy')] },
    ['urinaryAdvice', 'urinaryPregnancyHistory'],
    'Ongoing urinary symptoms with possible pregnancy need urgent supervisory assessment. Clarify timing privately without assuming pregnancy.',
    'استمرار الأعراض البولية مع احتمال الحمل يستدعي تقييمًا عاجلًا من المشرف. استوضح التوقيت على انفراد دون افتراض وجود حمل.',
  ),
  alert(
    'urinaryCatheter',
    {
      op: 'all',
      terms: [
        is('catheterDuring'),
        { op: 'any', terms: [is('voidPain'), is('voidFrequency'), is('voidUrgency')] },
      ],
    },
    'urinaryAdvice',
    'A catheter and urinary symptoms were reported in this episode. Seek urgent review and clarify overlap, drainage and current symptoms.',
    'ورد استعمال قسطرة مع أعراض بولية خلال هذه النوبة. اطلب مراجعة عاجلة واستوضح التزامن وتصريف البول والأعراض الحالية.',
  ),
]
const urinaryRules = [...giDangerAlerts, ...urinaryAlerts]

export const unintendedLoss: Predicate = {
  op: 'any',
  terms: [is('lossIntent', 'unplanned'), is('lossIntent', 'partial')],
}
const unplannedLoss = alert(
  'unplannedLoss',
  unintendedLoss,
  ['lossReview', 'lossHistory'],
  'Some or all of the loss was unintended. Discuss it with the supervisor and clarify progression and other symptoms promptly, even without a measured weight.',
  'كان بعض النقص أو كلّه غير مقصود. ناقش ذلك مع المشرف واستوضح دون تأخير تطوّره والأعراض الأخرى حتى إن لم يتوفر قياس للوزن.',
  'important',
)
const lossAssociated = alert(
  'lossAssociated',
  {
    op: 'all',
    terms: [
      is('weightDown'),
      {
        op: 'any',
        terms: [
          is('giFever'),
          is('nightSweats'),
          is('swallowTrouble'),
          is('earlyFull'),
          is('lossOngoingVomit'),
          is('nodeEpisode'),
          is('boneAche'),
          is('haemInfections'),
        ],
      },
    ],
  },
  ['lossHistory', 'lossDigestive', 'lossSystemic', 'boneSymptoms', 'bloodChanges'],
  'Associated symptoms during weight loss may reflect serious illness. Seek prompt supervisor review and clarify their timing, intake and whether the loss was intended.',
  'قد تشير الأعراض المصاحبة لنقص الوزن إلى مرض خطير. اطلب مراجعة المشرف سريعًا واستوضح توقيتها وكمية الطعام وما إذا كان النقص مقصودًا.',
  'important',
)
const unplannedGain = alert(
  'unplannedGain',
  { op: 'any', terms: [is('gainIntent', 'unplanned'), is('gainIntent', 'partial')] },
  'gainHistory',
  'Unintended gain may be related to medicines or fluid retention. Review the speed of change, swelling and breathing with the supervisor.',
  'قد ترتبط زيادة الوزن غير المقصودة، ولو جزئيًا، بالأدوية أو احتباس السوائل. راجع سرعة التغيّر والتورّم والتنفّس مع الطبيب المشرف.',
  'important',
)

// All components belong to one episode. A visit count alone supplies neither
// a volume comparison nor evidence of thirst, even with both complaints selected.
const urinaryChange: Predicate = {
  op: 'any',
  terms: [is('voidFrequency'), is('voidDailyAmount', 'more')],
}
const metabolicAlerts = [
  alert(
    'thirstAndUrination',
    { op: 'all', terms: [is('excessThirst'), urinaryChange] },
    ['diabetesUrgency', 'diabetesSaudi', 'outputHistory'],
    'Marked thirst with increased urination may accompany high blood glucose or a water-balance disorder. Seek urgent supervisor review. Clarify timing, total volume, tiredness and weight change.',
    'قد يصاحب ارتفاع سكر الدم أو اختلال توازن الماء عطش شديد مع زيادة عدد مرّات التبوّل أو كمية البول. راجع الحالة مع الطبيب المشرف على وجه الاستعجال. استوضح التوقيت وإجمالي كمية البول والتعب وتغيّر الوزن.',
  ),
  alert(
    'metabolicDanger',
    { op: 'any', terms: [is('deepBreathing'), is('fruityBreath'), is('unusualSleepiness')] },
    ['metabolicDanger', 'diabetesSaudi'],
    'Changes in breathing, breath odour or alertness can signal a metabolic emergency, even without known diabetes. Involve the supervisor or emergency team immediately and clarify onset.',
    'قد يشير تغيّر التنفس أو رائحة النفَس أو مستوى الوعي إلى حالة استقلابية طارئة حتى دون تشخيص سابق بالسكري. أشرك المشرف أو فريق الطوارئ فورًا واستوضح وقت البداية.',
  ),
  alert(
    'metabolicDeterioration',
    {
      op: 'all',
      terms: [
        is('excessThirst'),
        urinaryChange,
        { op: 'any', terms: [is('rapidDecline'), is('giPain'), is('giVomit')] },
      ],
    },
    ['diabetesUrgency', 'metabolicDanger', 'diabetesSaudi'],
    'Worsening or abdominal symptoms alongside thirst and increased urination may indicate a serious metabolic disturbance. Seek emergency help now and clarify overlap and breathing without delaying escalation.',
    'قد يشير التدهور السريع أو ألم البطن أو القيء مع العطش وزيادة عدد مرّات التبوّل أو كمية البول إلى اضطراب استقلابي خطير. اطلب مساعدة الطوارئ الآن. استوضح التزامن وحالة التنفّس دون تأخير طلب المساعدة.',
  ),
]
const outputAlerts = [
  alert(
    'abruptOutput',
    is('outputAbrupt'),
    'outputHistory',
    'An abrupt increase in urine volume warrants prompt supervisor review. Clarify the time of onset, recent events and ability to replace fluid losses.',
    'تستدعي الزيادة المفاجئة في كمية البول مراجعة المشرف سريعًا. استوضح وقت البداية والأحداث الأخيرة والقدرة على تعويض السوائل المفقودة.',
    'important',
  ),
  alert(
    'waterAccess',
    is('fluidAccess'),
    ['waterBalance', 'fluidLoss'],
    'Difficulty obtaining fluids when very thirsty may increase the risk of dehydration. Involve the supervisor urgently and check intake, output and alertness.',
    'قد تزيد صعوبة الحصول على السوائل عند العطش الشديد خطر الجفاف. أشرك المشرف عاجلًا واستوضح الشرب وكمية البول ومستوى الوعي.',
  ),
  alert(
    'waterWeight',
    is('weightLoss'),
    ['lossReview', 'diabetesUrgency'],
    'Recent unintended weight loss needs prompt assessment. Review the timing, appetite, thirst and urine output with the supervisor.',
    'يحتاج نقص الوزن الحديث غير المقصود إلى تقييم سريع. راجع التوقيت والشهية والعطش وكمية البول مع المشرف.',
    'important',
  ),
]
const waterRules = [
  ...giDangerAlerts,
  ...metabolicAlerts,
  ...outputAlerts,
  ...emesisAlerts.filter((r) => ['giIntake', 'giLoss'].includes(r.id)),
]

const muscleAlerts = [
  alert(
    'muscleRespiration',
    { op: 'any', terms: [is('dyspNow'), is('muscleSwallow')] },
    ['muscleBreathing', 'muscleProgression'],
    'Breathing or swallowing difficulty can deteriorate quickly with neuromuscular problems. Seek immediate help and clarify when this changed.',
    'قد تتفاقم صعوبة التنفّس أو البلع سريعًا في الاضطرابات العصبية العضلية. اطلب المساعدة فورًا واستوضح وقت التغيّر.',
  ),
  alert(
    'muscleAcute',
    {
      op: 'any',
      terms: [
        is('muscleSudden'),
        is('suddenSide'),
        is('suddenFace'),
        is('suddenSpeech'),
        is('newUnsteady'),
        is('doubleVision'),
      ],
    },
    'suddenDeficit',
    'A neurological emergency is possible even if symptoms have eased. Seek immediate help. Clarify the last time at baseline and when each change was seen.',
    'قد تكون هناك حالة عصبية طارئة حتى لو خفّت الأعراض. اطلب المساعدة فورًا. استوضح آخر وقت كان فيه الشخص على حاله المعتاد ومتى لوحظ كل تغيّر.',
  ),
  alert(
    'muscleProgressive',
    { op: 'any', terms: [is('muscleRapid'), is('muscleAscending')] },
    'muscleProgression',
    'Progressive weakness may affect breathing. Seek immediate review. Clarify spread, breathing and swallowing without waiting for more symptoms.',
    'قد يؤثر الضعف المتفاقم في التنفّس. اطلب تقييمًا فوريًا واستوضح امتداد الضعف وحالة التنفّس والبلع دون انتظار أعراض أخرى.',
  ),
  alert(
    'muscleInjury',
    { op: 'any', terms: [is('muscleDark'), is('lessUrine'), is('muscleSevere')] },
    ['muscleBreakdown', 'muscleKidney'],
    'Muscle breakdown or kidney injury is possible. Seek immediate review of pain, strength, urine colour and output. Do not wait for all these changes.',
    'قد تكون هناك إصابة عضلية مع انحلال العضلات أو أذيّة كلوية. اطلب تقييمًا فوريًا للألم والقوة ولون البول وكمّيته. لا تنتظر اجتماع هذه التغيّرات.',
  ),
  alert(
    'muscleHeatIllness',
    { op: 'all', terms: [is('muscleHeatExposure'), is('muscleFever')] },
    'muscleHeat',
    'Feeling feverish with muscle symptoms and reported heat exposure can reflect serious illness. Seek immediate review and clarify the sequence and activity.',
    'قد يشير الشعور بالحمّى مع أعراض العضلات والتعرّض للحرارة إلى مرض خطير. اطلب تقييمًا فوريًا واستوضح ترتيب الأحداث والنشاط.',
  ),
  alert(
    'muscleMedication',
    {
      op: 'all',
      terms: [
        is('statinUse'),
        is('statinDuring'),
        { op: 'any', terms: [is('muscleAche'), is('muscleLoss')] },
      ],
    },
    ['muscleStatin', 'muscleBreakdown'],
    'Discuss muscle symptoms around statin use promptly with the supervisor. Clarify timing, severity and urine changes. Timing alone does not establish the cause.',
    'ناقش أعراض العضلات المتزامنة مع استعمال الستاتين مع الطبيب المشرف دون تأخير. استوضح التوقيت والشدّة وتغيّرات البول. لا يثبت التزامن سبب الأعراض.',
    'important',
  ),
]
const backAlerts = [
  alert(
    'backSphincter',
    {
      op: 'any',
      terms: [is('backSaddle'), is('backEmpty'), is('backUrge'), is('backUrineLeak'), is('backBowel')],
    },
    ['spinalCompression', 'spinalBladder', 'backHistory'],
    'Possible compression of lower spinal nerves needs immediate review. Clarify onset, sensation and bladder and bowel changes without delaying help.',
    'يستدعي احتمال انضغاط الأعصاب أسفل العمود الفقري تقييمًا فوريًا. استوضح البداية والإحساس وتغيّرات التبوّل والتبرّز دون تأخير طلب المساعدة.',
  ),
  alert(
    'backNeurology',
    { op: 'any', terms: [is('backLegPower'), is('backLegFeeling'), is('backWalking')] },
    ['spinalCompression', 'backHistory'],
    'A new neurological change can reflect spinal cord or nerve compression. Seek immediate review of timing, progression and affected sides.',
    'قد يشير التغيّر العصبي الجديد إلى انضغاط الحبل الشوكي أو الأعصاب. اطلب تقييمًا فوريًا للتوقيت والتطوّر والجهات المتأثرة.',
  ),
  alert(
    'backInfection',
    is('backFever'),
    'backHistory',
    'Fever with back pain can accompany serious infection. Seek immediate review and clarify timing and any recent infections.',
    'قد ترافق الحمّى مع ألم الظهر عدوى خطيرة. اطلب تقييمًا فوريًا واستوضح التوقيت وأي عدوى حديثة.',
  ),
  alert(
    'backInjury',
    is('backTrauma'),
    'backHistory',
    'A spinal injury is possible. Seek immediate review of the injury and any new weakness or altered sensation.',
    'قد تكون هناك إصابة في العمود الفقري. اطلب تقييمًا فوريًا للإصابة وأي ضعف جديد أو تغيّر في الإحساس.',
  ),
  alert(
    'backMalignancy',
    {
      op: 'all',
      terms: [is('backEpisode'), { op: 'any', terms: [is('activeCancer'), is('pastCancer')] }],
    },
    ['spinalCompression', 'backHistory'],
    'Back pain with a cancer history needs prompt supervisory review for possible spinal involvement. Clarify progression, night pain and neurological symptoms.',
    'يستدعي ألم الظهر مع تاريخ مرض سرطاني مراجعة عاجلة مع الطبيب المشرف لاحتمال تأثّر العمود الفقري. استوضح تطوّر الألم واشتداده ليلًا وأي أعراض عصبية.',
    'important',
  ),
]
// Both reports must belong to the same history. Their sites and timing may differ.
const jointAlerts = [
  alert(
    'jointInflamed',
    { op: 'any', terms: [is('jointHot'), is('jointRed'), is('jointFever')] },
    ['jointHistory', 'jointInfection', 'kneeHistory'],
    'These changes can accompany a joint infection. Seek immediate review and clarify the affected joint, timing, swelling and movement.',
    'قد ترافق هذه التغيّرات عدوى في المفصل. اطلب تقييمًا فوريًا واستوضح المفصل المتأثر والتوقيت والتورّم والقدرة على الحركة.',
  ),
  alert(
    'jointAcutePain',
    { op: 'any', terms: [is('jointSevere'), is('jointBlocked')] },
    ['jointHistory', 'jointInfection'],
    'A serious joint problem, including infection, is possible. Seek immediate review of pain onset and ability to move. Do not wait for fever.',
    'قد تكون هناك مشكلة خطيرة في المفصل، منها العدوى. اطلب تقييمًا فوريًا لبداية الألم والقدرة على الحركة دون انتظار ظهور الحمّى.',
  ),
  alert(
    'jointFunctionLoss',
    { op: 'any', terms: [is('jointShape'), is('jointLoad')] },
    ['jointInjury', 'kneeHistory'],
    'A serious limb problem is possible. Seek immediate review of joint position, ability to bear weight and any injury.',
    'قد تكون هناك مشكلة خطيرة في الطرف. اطلب تقييمًا فوريًا لوضع المفصل والقدرة على تحميل الوزن وأيّ إصابة محتملة.',
  ),
  alert(
    'jointProsthesis',
    { op: 'all', terms: [is('replacedJoint'), is('implantChange')] },
    ['jointImplant', 'jointInfection'],
    'New or worsening symptoms in a replaced joint need immediate review for possible infection. Clarify the site and timing of surgery.',
    'تستدعي الأعراض الجديدة أو المتفاقمة في مفصل اصطناعي تقييمًا فوريًا لاحتمال العدوى. استوضح موضع الجراحة وتوقيتها.',
  ),
  alert(
    'jointMorningSwelling',
    { op: 'all', terms: [is('jointMorning'), is('jointSwell')] },
    ['jointInflammation', 'jointHistory'],
    'Morning stiffness and swelling were reported in this episode. Discuss possible inflammation promptly with the supervisor. Clarify which joints were affected, when and for how long.',
    'ورد تيبّس صباحي وتورّم خلال هذه النوبة. ناقش احتمال الالتهاب مع الطبيب المشرف دون تأخير. استوضح المفاصل المتأثرة وتوقيت الأعراض ومدّتها.',
    'important',
  ),
]

// Both interviews ask directly about the same dangers. Answers remain episode-scoped.
const surfaceAlerts = [
  alert(
    'surfaceAirway',
    { op: 'any', terms: [is('mouthSwelling'), is('dyspNow')] },
    'skinAirway',
    'Airway or breathing problems can progress quickly. Involve the emergency team immediately and clarify the timing of swelling or breathlessness.',
    'قد تتفاقم مشكلات مجرى الهواء أو التنفّس بسرعة. أشرك فريق الطوارئ فورًا واستوضح توقيت التورّم أو ضيق النفس.',
  ),
  alert(
    'surfaceDamage',
    { op: 'any', terms: [is('skinPeel'), is('skinDusky')] },
    ['skinReaction', 'skinEmergency', 'skinHistory'],
    'These changes can occur with severe skin reactions. Seek immediate review. Clarify spread, mouth or eye involvement and recent medicines.',
    'قد تظهر هذه التغيّرات مع تفاعلات جلدية شديدة. اطلب تقييمًا فوريًا واستوضح الانتشار وتأثّر الفم أو العينين والأدوية الحديثة.',
  ),
  alert(
    'surfaceSpots',
    is('skinSpotsNow'),
    ['skinSpots', 'skinHistory'],
    'These spots can occur with serious infection. Involve the emergency team immediately. Clarify onset and fever without waiting for more signs.',
    'قد ترافق هذه البقع عدوى خطيرة. أشرك فريق الطوارئ فورًا واستوضح بدء الأعراض والحمّى دون انتظار علامات أخرى.',
  ),
  alert(
    'surfaceEyes',
    { op: 'any', terms: [is('surfaceVision'), is('surfaceEye')] },
    'mucosalEyes',
    'New eye symptoms may threaten sight. Seek immediate review of vision, pain, side and onset.',
    'قد تهدّد أعراض العين الجديدة البصر. اطلب تقييمًا فوريًا للنظر والألم والجهة المصابة ووقت البدء.',
  ),
  alert(
    'surfaceSpread',
    is('skinRapid'),
    ['skinAirway', 'skinHistory'],
    'Rapid spread can accompany a serious reaction. Seek immediate review and clarify timing, breathing, swelling and fever.',
    'قد يرافق الانتشار السريع تفاعلًا خطيرًا. اطلب تقييمًا فوريًا واستوضح التوقيت والتنفس والتورّم والحمّى.',
  ),
  alert(
    'surfaceImmunity',
    { op: 'all', terms: [is('surfaceFever'), is('immuneHistory'), is('immuneDuring')] },
    'oralIntake',
    'Feverishness with reported immune suppression may signal serious infection. Seek immediate review of timing, current immune status and treatment.',
    'قد يشير الشعور بالحمّى مع ضعف المناعة المذكور إلى عدوى خطيرة. اطلب تقييمًا فوريًا للتوقيت وحالة المناعة الحالية والعلاج.',
  ),
  alert(
    'surfaceMedication',
    { op: 'all', terms: [is('surfaceDrug'), is('oralEpisode')] },
    ['skinAirway', 'skinReaction'],
    'Mouth ulcers and a recent medicine change may indicate a serious reaction. Seek immediate review of timing and skin or eye changes. The cause is uncertain.',
    'قد يشير اجتماع قرح الفم وتغيير دواء مؤخرًا إلى تفاعل خطير. اطلب تقييمًا فوريًا للتوقيت وتغيّرات الجلد أو العينين. السبب غير مؤكّد.',
  ),
  alert(
    'surfaceOverlapReview',
    { op: 'all', terms: [is('skinEpisode'), is('oralEpisode'), is('surfaceOverlap')] },
    ['skinEmergency', 'skinReaction'],
    'Skin and mouth symptoms together can accompany a serious reaction. Seek immediate review of the sites, timing, medicines and progression.',
    'قد يترافق اجتماع أعراض الجلد والفم مع تفاعل خطير. اطلب تقييمًا فوريًا للمواضع والتوقيت والأدوية وتطوّر الأعراض.',
  ),
  alert(
    'oralHealingReview',
    is('oralPersistent'),
    ['oralPersistence', 'oralHistory'],
    'An enlarging or non-healing ulcer can have a serious cause even without pain. Discuss promptly with the supervisor and clarify site and continuous duration.',
    'قد يكون للقرحة التي تكبر أو لا تلتئم سبب خطير حتى دون ألم. ناقشها مع الطبيب المشرف دون تأخير واستوضح الموضع والمدّة المتّصلة.',
    'important',
  ),
]
const oralIntakeAlert = alert(
  'oralIntakeReview',
  { op: 'any', terms: [is('salivaBlocked'), is('noDrinksNow')] },
  ['oralIntake', 'oralSwallow'],
  'Inability to swallow can compromise airway protection or hydration. Seek immediate review of breathing, saliva and recent intake. Do not attempt a drink.',
  'قد يهدّد تعذّر البلع سلامة مجرى الهواء أو توازن السوائل. اطلب تقييمًا فوريًا للتنفّس وبلع الريق وتناول السوائل مؤخرًا. لا تطلب تجربة الشرب.',
)

const haemAlerts = [
  alert(
    'ongoingLoss',
    { op: 'any', terms: [is('bleedUncontrolled'), is('bleedHeavy')] },
    'bloodLoss',
    'Major blood loss can compromise circulation. Involve the emergency team immediately. Clarify the site and timing without waiting for an estimate.',
    'قد يؤثّر فقد الدم الشديد في الدورة الدموية. أشرك فريق الطوارئ فورًا واستوضح الموضع والتوقيت دون انتظار تقدير الكمية.',
  ),
  alert(
    'deepSwelling',
    is('bleedDeep'),
    ['bleedingPatterns', 'bloodLoss'],
    'A rapidly enlarging painful swelling could conceal bleeding. Seek immediate assessment of the site, movement, sensation and timing.',
    'قد يخفي التورّم المؤلم الذي يكبر بسرعة نزفًا. اطلب تقييمًا فوريًا للموضع والحركة والإحساس والتوقيت.',
  ),
  alert(
    'bloodCollapse',
    { op: 'any', terms: [is('haemLoss'), is('haemFaint'), is('haemSkin')] },
    ['bloodFaint', 'perfusionChanges', 'acuteBleeding'],
    'These changes may reflect impaired circulation, even without visible bleeding. Seek immediate supervisory assessment of timing, alertness and recovery. Involve the emergency team now for collapse or ongoing distress.',
    'قد تشير هذه التغيّرات إلى ضعف التروية حتى دون نزف ظاهر. اطلب تقييمًا فوريًا من الطبيب المشرف للتوقيت والوعي والتعافي. أشرك فريق الطوارئ فورًا عند فقد الوعي أو استمرار التدهور.',
  ),
  alert(
    'bleedRisk',
    {
      op: 'all',
      terms: [is('bleedNow'), { op: 'any', terms: [is('antithrombotic'), is('haemDisorder')] }],
    },
    ['bleedingPatterns', 'bloodLoss', 'acuteBleeding'],
    'Current bleeding with this history may be harder to control. Seek immediate supervisory review of the amount, underlying history and most recent medicines.',
    'قد يصعب إيقاف النزف الحالي مع هذا التاريخ المرضي أو الدوائي. اطلب تقييمًا فوريًا من الطبيب المشرف للكمية والتاريخ المرضي وآخر الأدوية المستخدمة.',
  ),
  alert(
    'bruiseReview',
    { op: 'any', terms: [is('newBruises'), is('haemTogether'), is('haemSpots')] },
    ['bruiseHistory', 'bloodChanges', 'bleedingPatterns'],
    'These changes can occur in serious blood disorders. Discuss promptly with the supervisor and clarify onset, other bleeding, fever and recent infections.',
    'قد تظهر هذه التغيّرات مع اضطرابات دموية خطيرة. ناقشها دون تأخير مع الطبيب المشرف واستوضح بدايتها وأي نزف آخر وحمّى وعدوى حديثة.',
    'important',
  ),
]
const procedureAlert = alert(
  'recentProcedure',
  is('bleedProcedure'),
  ['procedureBleeding', 'bleedingPatterns', 'acuteBleeding'],
  'Bleeding after a procedure can be delayed and severe. Seek immediate supervisory assessment of the procedure, timing, amount and recurrence.',
  'قد يتأخّر النزف بعد إجراء طبي وقد يكون شديدًا. اطلب تقييمًا فوريًا من الطبيب المشرف لنوع الإجراء وتوقيت النزف وكميته وتكراره.',
)
const haemRules = [
  ...haemAlerts,
  ...giDangerAlerts,
  ...surfaceAlerts.filter((r) => r.id === 'surfaceSpots'),
]

const sweatAlerts = [
  alert(
    'overnightGlucose',
    is('sweatSugar'),
    ['lowOvernight', 'nightHistory'],
    'A reported low overnight glucose reading needs prompt supervisor review. Clarify current symptoms, the reading, units and medicine timing without assuming the reason for sweating.',
    'تستدعي الإفادة بانخفاض السكّر ليلًا مراجعة سريعة مع الطبيب المشرف. استوضح الأعراض الحالية والقراءة والوحدة وتوقيت الأدوية دون افتراض سبب التعرّق.',
    'important',
  ),
  alert(
    'sweatAssociated',
    {
      op: 'all',
      terms: [
        is('nightSweats'),
        {
          op: 'any',
          terms: [is('surfaceFever'), is('giFever'), is('cough'), is('giLoose'), is('weightLoss')],
        },
      ],
    },
    ['nightAdvice', 'nightHistory', 'tbSaudi'],
    'Night sweating and these symptoms can accompany infection or other systemic illness. Review promptly with the supervisor and clarify timing, temperature and exposures.',
    'قد يصاحب التعرّق الليلي وهذه الأعراض عدوى أو مرضًا جهازيًا آخر. راجعها سريعًا مع الطبيب المشرف واستوضح التوقيت والحرارة والتعرّضات.',
    'important',
  ),
  alert(
    'sweatBurden',
    {
      op: 'all',
      terms: [is('sweatRegular'), { op: 'any', terms: [is('sweatWakes'), is('sweatWorry')] }],
    },
    'nightAdvice',
    'Regular night sweating that interrupts sleep or causes concern deserves review. Discuss sleep disruption, associated symptoms and medicines with the supervisor.',
    'يستدعي التعرّق الليلي المنتظم الذي يقطع النوم أو يسبّب القلق المراجعة. ناقش اضطراب النوم والأعراض المصاحبة والأدوية مع الطبيب المشرف.',
    'important',
  ),
]
const nodeAlerts = [
  alert(
    'nodeAirway',
    { op: 'any', terms: [is('nodeSwallow'), is('dyspNow')] },
    ['swollenGlands', 'breathing'],
    'Breathing or severe swallowing difficulty may signal an airway problem. Involve the supervisor immediately and check for worsening, choking or difficulty speaking.',
    'قد تشير صعوبة التنفّس أو الصعوبة الشديدة في البلع إلى مشكلة في مجرى الهواء. أشرك الطبيب المشرف فورًا واستوضح أي تدهور أو اختناق أو صعوبة في الكلام.',
  ),
  alert(
    'nodeChange',
    {
      op: 'any',
      terms: [
        'nodeCollar',
        'nodeGrowing',
        'nodePersistent',
        'nodeFirm',
        'nodeMultiple',
        'nodeUnexplained',
      ].map((k) => is(k)),
    },
    ['swollenGlands', 'nodeHistory', 'nodeReview'],
    'These lump features warrant prompt assessment for local or systemic illness. Review the sites, course and any previous explanation with the supervisor.',
    'تستدعي صفات الكتلة المذكورة تقييمًا سريعًا لاحتمال وجود مرض موضعي أو جهازي. راجع المواضع والمسار وأي تفسير سابق مع الطبيب المشرف.',
    'important',
  ),
  alert(
    'nodeSystemic',
    {
      op: 'all',
      terms: [
        is('nodeEpisode'),
        {
          op: 'any',
          terms: [is('surfaceFever'), is('giFever'), is('weightLoss'), is('itch'), is('nightSweats')],
        },
      ],
    },
    ['nodeReview', 'swollenGlands'],
    'A possible swollen gland and these other reports merit prompt review for serious illness. Clarify their timing and any explanation for the lump with the supervisor.',
    'يستدعي احتمال تورّم عقدة لمفاوية مع هذه الإفادات مراجعة سريعة لاحتمال وجود مرض خطير. استوضح مع الطبيب المشرف توقيت الأعراض وأي تفسير للكتلة.',
    'important',
  ),
]
// Do not make acute deterioration or illness after immune suppression depend
// on establishing that there were multiple infections.
const infectionAlerts = [
  alert(
    'infectionDecline',
    is('rapidDecline'),
    'infectionAcuity',
    'Rapid deterioration may signal serious illness. Involve the emergency team immediately. Clarify onset, breathing and alertness without delaying help.',
    'قد يدلّ التدهور السريع على مرض خطير. أشرك فريق الطوارئ فورًا واستوضح وقت البدء والتنفس والوعي دون تأخير المساعدة.',
  ),
  alert(
    'infectionImmunity',
    {
      op: 'all',
      terms: [
        { op: 'any', terms: [is('infectionUnwell'), is('surfaceFever')] },
        {
          op: 'any',
          terms: [is('feverImmune'), { op: 'all', terms: [is('immuneHistory'), is('immuneDuring')] }],
        },
      ],
    },
    ['infectionTreatment', 'infectionAcuity'],
    'Current illness with possible immune suppression may deteriorate quickly. Involve the supervisor or emergency team immediately. Clarify medicines and timing without waiting for a temperature reading.',
    'قد تتدهور الحالة سريعًا مع التوعّك الحالي واحتمال ضعف المناعة. أشرك الطبيب المشرف أو فريق الطوارئ فورًا واستوضح الأدوية وتوقيتها دون انتظار قياس الحرارة.',
  ),
  alert(
    'infectionReview',
    { op: 'any', terms: [is('haemInfections'), is('infectionPersistent'), is('infectionUnusual')] },
    ['infectionCourse', 'bloodChanges', 'bloodContext'],
    'This infection history can accompany immune or blood disorders. Discuss promptly with the supervisor. Clarify separate bouts, recovery, prior assessment, bruising and bleeding.',
    'قد يرافق هذا النمط من العدوى اضطرابات المناعة أو الدم. ناقشه دون تأخير مع الطبيب المشرف واستوضح النوبات المنفصلة والتعافي والتقييم السابق والكدمات والنزف.',
    'important',
  ),
]

const spellAlerts = [
  alert(
    'severeShaking',
    { op: 'any', terms: [is('shakeNow'), is('shakeEpisode')] },
    ['rigorPattern', 'infectionAcuity'],
    'Severe uncontrollable shaking may accompany serious infection or another acute illness. Seek immediate supervisory review. Check whether it continues, responsiveness and breathing without waiting for a temperature reading.',
    'قد ترافق الرجفة الشديدة التي يصعب إيقافها عدوى خطيرة أو مرضًا حادًا آخر. اطلب تقييمًا فوريًا من الطبيب المشرف واستوضح استمرارها والاستجابة والتنفّس دون انتظار قياس الحرارة.',
  ),
  alert(
    'spellAwareness',
    { op: 'any', terms: [is('shakeAwareness'), is('shakeUnresponsive')] },
    ['shakeAwareness', 'infectionAcuity'],
    'Loss of awareness or responsiveness can signal serious illness. Involve the emergency team immediately. Clarify breathing, duration and recovery without delaying help.',
    'قد يشير فقدان الوعي أو انقطاع الاستجابة إلى مرض خطير. أشرك فريق الطوارئ فورًا واستوضح التنفّس والمدّة والتعافي دون تأخير المساعدة.',
  ),
  alert(
    'chillFever',
    { op: 'all', terms: [is('chillEpisode'), is('giFever')] },
    ['chillPattern', 'infectionAcuity'],
    'Chills and feverishness in the same episode may accompany infection. Discuss promptly with the supervisor. Check the sequence, breathing and alertness.',
    'قد ترافق القشعريرة والإحساس بالحمّى خلال النوبة نفسها عدوى. ناقش الأمر دون تأخير مع الطبيب المشرف واستوضح تسلسل الأعراض والتنفّس والوعي.',
    'important',
  ),
  alert(
    'persistentCold',
    is('coldStill'),
    'coldExposure',
    'Persistent intense cold after exposure may indicate dangerous cooling. Involve the supervising clinician or emergency team immediately. Clarify duration and alertness without waiting for a reading.',
    'قد يدلّ استمرار الشعور بالبرد الشديد بعد التعرّض للبرد على انخفاض خطير في حرارة الجسم. أشرك الطبيب المشرف أو فريق الطوارئ فورًا واستوضح المدّة والوعي دون انتظار قياس الحرارة.',
  ),
  alert(
    'spellTransfusion',
    is('spellTransfusion'),
    'transfusionSymptoms',
    'Symptoms around transfusion could signal a serious reaction. Involve the supervising clinician or emergency team immediately. Clarify timing and breathing without delaying help.',
    'قد تشير الأعراض قرب وقت نقل الدم إلى تفاعل خطير. أشرك الطبيب المشرف أو فريق الطوارئ فورًا واستوضح التوقيت والتنفّس دون تأخير المساعدة.',
  ),
]
const acuteInfectionRules = [
  ...giDangerAlerts,
  ...infectionAlerts.filter((r) => r.id === 'infectionDecline' || r.id === 'infectionImmunity'),
]
const spellRules = [...acuteInfectionRules, ...spellAlerts]
export const fluidRouteKeys = ['usedSharp', 'fluidSplash', 'brokenSkin', 'intimateExposure']
const recentFluidExposure = alert(
  'recentFluidExposure',
  { op: 'any', terms: fluidRouteKeys.map((key) => is(key)) },
  ['fluidRoutes', 'transmissionRoutes'],
  'Some recent exposures require time-sensitive care. Involve the supervisor immediately. Clarify timing, route, fluid, site and prior assessment privately. Do not wait for symptoms or assume infection.',
  'قد تتطلّب بعض التعرّضات الحديثة رعاية عاجلة. أشرك الطبيب المشرف فورًا واستوضح التوقيت وطريقة التعرّض والسائل والموضع والتقييم السابق على انفراد. لا تنتظر الأعراض ولا تفترض حدوث عدوى.',
)
const tbContactReview = alert(
  'tbContactReview',
  is('contactTB'),
  ['pulmonaryContact', 'contactPattern'],
  'Reported contact with active pulmonary TB merits prompt supervisory review because infection can spread through shared air. Clarify dates, symptoms and prior assessment. Discuss precautions immediately if symptomatic.',
  'تستدعي مخالطة شخص ذُكر أن لديه سلًّا رئويًا نشطًا مراجعة الطبيب المشرف سريعًا لإمكان انتقال العدوى عبر الهواء. استوضح التواريخ والأعراض والتقييم السابق وناقش الاحتياطات فورًا عند وجود أعراض.',
  'important',
)
const travelFever = alert(
  'travelFever',
  { op: 'all', terms: [is('tripTaken'), { op: 'any', terms: [is('surfaceFever'), is('tripFever')] }] },
  'returnTraveller',
  'Fever with a travel history can have serious causes, including malaria in some regions. Seek immediate supervisory assessment. Clarify destinations, dates and fever timing without waiting for a reading.',
  'قد تكون للحمّى مع السفر أسباب خطيرة منها الملاريا في بعض المناطق. اطلب تقييم الطبيب المشرف فورًا واستوضح الوجهات والتواريخ وتوقيت الحمّى دون انتظار قياس الحرارة.',
)

const vaccineAirway = alert(
  'vaccineAirway',
  is('vaccineSwellingNow'),
  'airwaySwelling',
  'Sudden tongue or throat swelling can block the airway. Involve the supervisor and emergency team immediately. Clarify breathing and onset without waiting to establish a cause.',
  'قد يسدّ التورّم المفاجئ في اللسان أو الحلق مجرى التنفّس. أشرك الطبيب المشرف وفريق الطوارئ فورًا واستوضح التنفّس ووقت البداية دون انتظار معرفة السبب.',
)
const priorReactionReview = alert(
  'priorReactionReview',
  is('vaccineSevere'),
  ['vaccineRecord', 'airwaySwelling'],
  'A reported severe allergic reaction after a previous vaccination matters for future assessment. Review the product, timing, symptoms and prior care promptly with the supervisor. The cause remains uncertain.',
  'ما ذُكر عن تفاعل تحسّسي شديد بعد تطعيم سابق مهمّ للتقييم اللاحق. راجع نوع اللقاح والتوقيت والأعراض والرعاية السابقة سريعًا مع الطبيب المشرف. لا يزال السبب غير مؤكّد.',
  'important',
)

export const animalRoutes = ['animalBite', 'animalScratch', 'animalSaliva', 'animalBat']
const animalReview = alert(
  'animalReview',
  { op: 'any', terms: animalRoutes.map((key) => is(key)) },
  ['animalRisk', 'animalWound', 'animalRoutes'],
  'Some animal contacts need time-sensitive assessment for rabies or wound infection. Involve the supervisor immediately. Clarify species, region, timing, site and care already received. Do not wait for symptoms.',
  'قد تتطلّب بعض حالات مخالطة الحيوانات تقييمًا عاجلًا لاحتمال داء الكَلَب أو عدوى الجرح. أشرك الطبيب المشرف فورًا واستوضح نوع الحيوان والمنطقة والتوقيت والموضع والرعاية السابقة. لا تنتظر ظهور الأعراض.',
)

const rapidFluidLoss = alert(
  'rapidFluidLoss',
  is('profuseLoose'),
  'foodRisk',
  'Large, frequent watery stools can cause rapid fluid loss. Involve the supervisor or emergency team immediately. Clarify onset, intake and urine output without waiting to identify a source.',
  'قد يؤدّي الإسهال المائي الغزير والمتكرّر إلى فقدان سريع للسوائل. أشرك الطبيب المشرف أو فريق الطوارئ فورًا واستوضح وقت البداية والشرب وكمية البول دون انتظار تحديد المصدر.',
)

const nodeRules = [
  ...nodeAlerts,
  ...respiratoryAlerts.filter((r) => r.id === 'speech'),
  ...surfaceAlerts.filter((r) => r.id === 'surfaceImmunity'),
]

const pallorAlerts = [
  alert(
    'suddenPallor',
    is('paleSudden'),
    ['acuteBleeding', 'perfusionChanges', 'bloodLoss'],
    'Sudden widespread pallor can accompany acute blood loss. Seek immediate supervisory assessment of circulation, alertness and possible bleeding.',
    'قد يرافق الشحوب المفاجئ واسع الانتشار فقد الدم الحاد. اطلب تقييمًا فوريًا من الطبيب المشرف للدورة الدموية والوعي واحتمال وجود نزف.',
  ),
  alert(
    'pallorReview',
    {
      op: 'any',
      terms: [is('paleTogether'), { op: 'all', terms: [is('paleEpisode'), is('bleedEpisode')] }],
    },
    ['anaemiaHistory', 'acuteBleeding'],
    'These reports can occur with anaemia or blood loss. Discuss promptly with the supervisor and clarify progression, breathing, bleeding and previous blood tests.',
    'قد تظهر هذه الأعراض مع فقر الدم أو فقد الدم. ناقشها دون تأخير مع الطبيب المشرف واستوضح تطوّرها والتنفّس والنزف وتحاليل الدم السابقة.',
    'important',
  ),
]
const fatigueAlerts = [
  alert(
    'rapidFatigue',
    is('fatigueRapid'),
    ['acuteBleeding', 'bloodLoss'],
    'Sudden severe fatigue can accompany acute blood loss. Seek immediate supervisory assessment of onset, bleeding and alertness even if no bleeding is visible.',
    'قد يصاحب فقد الدم الحاد إرهاق شديد مفاجئ. اطلب تقييمًا فوريًا من الطبيب المشرف لبداية الأعراض والنزف والوعي حتى إن لم يظهر نزف.',
  ),
  alert(
    'circulationChange',
    { op: 'any', terms: [is('haemLoss'), is('coldClammy')] },
    ['bloodFaint', 'perfusionChanges'],
    'Collapse or cold, clammy skin can signal impaired circulation. Involve the emergency team immediately. Clarify timing, recovery and possible blood loss.',
    'قد يشير فقدان الوعي أو برودة الجلد مع التعرّق اللزج إلى ضعف التروية. أشرك فريق الطوارئ فورًا واستوضح التوقيت والتعافي واحتمال فقد الدم.',
  ),
  alert(
    'faintWithLoss',
    { op: 'all', terms: [is('haemFaint'), is('bleedEpisode')] },
    ['bloodFaint', 'bloodLoss'],
    'Faintness or dizziness and bleeding in this episode raise concern about circulation. Seek immediate assessment. Check their relative timing and how much bleeding occurred.',
    'تستدعي الدوخة أو الشعور بقرب الإغماء مع وجود نزف خلال هذه النوبة الانتباه إلى احتمال تأثّر الدورة الدموية. اطلب تقييمًا فوريًا واستوضح توقيت كلّ عرض وكمية النزف.',
  ),
  alert(
    'fatigueSystemic',
    {
      op: 'all',
      terms: [
        is('haemFatigue'),
        {
          op: 'any',
          terms: [
            is('giFever'),
            is('weightLoss'),
            is('bruiseEasy'),
            is('haemInfections'),
            is('nightSweats'),
          ],
        },
      ],
    },
    ['bloodContext', 'bloodChanges', 'systemicFeatures'],
    'Fatigue with these additional reports can occur in serious systemic illness. Discuss promptly with the supervisor. Clarify timing, infection history and bleeding.',
    'قد يرافق الإرهاق مع هذه الأعراض مرضًا جهازيًا خطيرًا. ناقش ذلك دون تأخير مع الطبيب المشرف واستوضح التوقيت وتاريخ العدوى والنزف.',
    'important',
  ),
]
const fatigueRules = [
  ...pallorAlerts,
  ...fatigueAlerts,
  ...haemAlerts.filter((r) => r.id === 'ongoingLoss'),
  ...chestAlerts.filter((r) => r.id === 'ongoing'),
  ...giDangerAlerts,
]

const rayAlerts = [
  alert(
    'digitFlow',
    { op: 'any', terms: [is('rayPersistent'), is('raySevere'), is('rayFeeling'), is('rayPower')] },
    ['digitDanger', 'jointInjury'],
    'Reduced blood flow can threaten a finger or toe. Seek immediate review. Clarify which digits are affected and when colour, sensation and movement were last usual.',
    'قد يهدّد نقص التروية سلامة الإصبع. اطلب تقييمًا فوريًا واستوضح الأصابع المتأثّرة وآخر وقت كان فيه اللون والإحساس والحركة كالمعتاد.',
  ),
  alert(
    'digitSore',
    is('rayUlcer'),
    ['digitDanger', 'skinTightness'],
    'A sore on a fingertip or toe may reflect tissue damage. Seek urgent supervisory review of pain, colour and progression.',
    'قد تشير قرحة بطرف الإصبع إلى تضرّر الأنسجة. اطلب تقييمًا عاجلًا من الطبيب المشرف للألم واللون وتطوّر القرحة.',
  ),
  alert(
    'digitContext',
    {
      op: 'all',
      terms: [is('rayEpisode'), { op: 'any', terms: [is('skinTight'), is('connectiveHistory')] }],
    },
    ['skinTightness', 'rayHistory'],
    'Digital colour changes can accompany connective tissue disorders. Discuss this history promptly and clarify timing, skin changes and sores. An association is uncertain.',
    'قد تصاحب تغيّرات لون الأصابع أمراض النسيج الضام. ناقش القصة دون تأخير واستوضح التوقيت وتغيّرات الجلد والقرح. العلاقة غير مؤكّدة.',
    'important',
  ),
]

const movementAlert = alert(
  'movementInjury',
  is('moveAfterInjury'),
  ['jointInjury', 'jointPainHistory'],
  'An injury can compromise blood flow or nerve function. Seek immediate review of the affected limb and the timing of these changes.',
  'قد تؤثّر الإصابة في تروية الطرف أو وظيفة الأعصاب. اطلب تقييمًا فوريًا للطرف المصاب واستوضح توقيت التغيّرات.',
)

// These prompts concern the person now or their lifetime history, regardless
// of how many episodes led to the question. No diagnostic or predictive score.
const mentalAlerts: Rule[] = [
  ...[
    alert(
      'currentThoughts',
      { op: 'any', terms: [is('suicideNow'), is('harmNow')] },
      ['safetyInquiry', 'selfHarmHistory'],
      'Current thoughts of suicide or self-harm require immediate help. Involve the supervisor or local emergency team now. Clarify intent, plans, access and recent actions without waiting for more answers.',
      'تستدعي أفكار الانتحار أو إيذاء النفس الحالية مساعدة فورية. أشرك المشرف أو فريق الطوارئ المحلي الآن. استوضح النيّة والخطّة وتوفّر الوسيلة وأي فعل حديث دون تأخير المساعدة.',
    ),
    alert(
      'planOrIntent',
      { op: 'any', terms: [is('suicidePlan'), is('suicideIntent')] },
      ['mentalHistory', 'safetyInquiry'],
      'A current suicide plan or intent may indicate immediate danger even if thoughts were denied. Involve the supervisor or local emergency team immediately. Check access and recent actions.',
      'قد تشير خطّة الانتحار أو النيّة الحالية إلى خطر فوري حتى مع نفي الأفكار. أشرك المشرف أو فريق الطوارئ المحلي فورًا واستوضح توفّر الوسيلة وأي فعل حديث.',
    ),
    alert(
      'meansAccess',
      is('harmAccess'),
      'selfHarmHistory',
      'Access to a means considered for self-harm may allow immediate harm. Involve the supervisor or local emergency team now. Clarify current thoughts, intent and safety.',
      'قد يتيح توفّر وسيلة سبق التفكير فيها إيذاء النفس فورًا. أشرك المشرف أو فريق الطوارئ المحلي الآن واستوضح الأفكار والنيّة والسلامة الحالية.',
    ),
    alert(
      'safetyConcern',
      is('unsafeNow'),
      'safetyInquiry',
      'The person may be unable to stay safe. Involve the supervisor or local emergency team immediately. Clarify immediate danger and available support under local policy.',
      'قد يتعذّر على الشخص الحفاظ على سلامته. أشرك المشرف أو فريق الطوارئ المحلي فورًا واستوضح الخطر الحالي والدعم المتاح وفق الإجراءات المحلية.',
    ),
    alert(
      'othersConcern',
      is('harmOthersNow'),
      'othersSafety',
      'Someone else may be in immediate danger. Involve the supervisor or local emergency team now and clarify the concern under local safeguarding procedures.',
      'قد يكون شخص آخر في خطر فوري. أشرك المشرف أو فريق الطوارئ المحلي الآن واستوضح سبب القلق وفق إجراءات الحماية المحلية.',
    ),
    alert(
      'recentInjury',
      is('recentHarm'),
      'selfHarmHistory',
      'Recent self-harm may require urgent medical attention regardless of intent. Involve the supervisor or local emergency team immediately. Check timing, injury and care received.',
      'قد يستدعي إيذاء النفس مؤخرًا رعاية طبية عاجلة بصرف النظر عن النيّة. أشرك المشرف أو فريق الطوارئ المحلي فورًا واستوضح التوقيت والإصابة والرعاية السابقة.',
    ),
    alert(
      'attemptReview',
      is('pastAttempt'),
      'selfHarmHistory',
      'A previous attempt matters for present safety. Review its timing and current concerns with the supervisor now. Escalate any immediate danger without delay.',
      'المحاولة السابقة مهمّة لتقييم السلامة الآن. راجع توقيتها وأي مخاوف حالية مع المشرف الآن واطلب المساعدة فورًا عند وجود خطر مباشر.',
      'important',
    ),
  ].map((rule) => ({ ...rule, scope: 'encounter' as const })),
  alert(
    'deathWishReview',
    is('deathWish'),
    ['mentalHistory', 'safetyInquiry'],
    'A wish to die needs direct assessment. Involve the supervisor now. Clarify timing, current thoughts and intent, and seek emergency help for any immediate danger.',
    'يستدعي تمنّي الموت تقييمًا مباشرًا. أشرك المشرف الآن واستوضح التوقيت والأفكار والنيّة الحالية واطلب المساعدة الطارئة عند أي خطر فوري.',
  ),
  alert(
    'earlierThoughts',
    { op: 'any', terms: [is('suicideEarlier'), is('harmEarlier')] },
    ['selfHarmHistory', 'safetyInquiry'],
    'Earlier thoughts may persist or recur. Involve the supervisor immediately. Clarify timing, current safety, any actions and intent without assuming self-harm means suicidal intent.',
    'قد تستمرّ الأفكار السابقة أو تتكرّر. أشرك المشرف فورًا واستوضح التوقيت والسلامة الحالية وأي فعل والنيّة دون افتراض أن إيذاء النفس يعني نيّة الانتحار.',
  ),
]

const anxietyAlerts = [
  ...mentalAlerts,
  ...chestAlerts.filter((r) => r.id === 'ongoing'),
  ...respiratoryAlerts.filter((r) => ['speech', 'dyspRest'].includes(r.id)),
  concurrent,
]
const safeguarding: Rule[] = [
  {
    ...alert(
      'dangerFromOthers',
      is('dangerNow'),
      'privateSafety',
      'Take any immediate threat seriously. Involve the supervisor or local emergency team now. Check immediate safety privately and follow local safeguarding procedures.',
      'خذ أي تهديد فوري بجدّية. أشرك المشرف أو فريق الطوارئ المحلي الآن وتحقّق من السلامة على انفراد واتّبع إجراءات الحماية المحلية.',
    ),
    scope: 'encounter',
  },
  alert(
    'witnessDanger',
    is('observedDanger'),
    'privateSafety',
    'An informant describes possible immediate danger. Involve the supervisor or emergency team now. Clarify what was observed without delaying help or disclosing private information.',
    'أفاد المرافق باحتمال وجود خطر فوري. أشرك المشرف أو فريق الطوارئ الآن واستوضح ما لوحظ دون تأخير المساعدة أو كشف معلومات خاصة.',
  ),
]
const panicAlerts = [
  alert(
    'spellPulse',
    {
      op: 'any',
      terms: [
        { op: 'all', terms: [is('palNow'), is('dyspNow')] },
        {
          op: 'all',
          terms: [is('spellHeart'), { op: 'any', terms: [is('spellBreath'), is('spellFaint')] }],
        },
      ],
    },
    ['palpitationsNhs', 'panicAssessment'],
    'Palpitations and difficulty breathing or near fainting need urgent review. Involve the supervisor now. Clarify overlap and seek emergency help immediately if ongoing.',
    'يستدعي الخفقان مع صعوبة التنفّس أو قرب الإغماء مراجعة عاجلة. أشرك المشرف الآن وتحقّق من تزامن الأعراض واطلب المساعدة الطارئة فورًا إذا استمرّت.',
  ),
  alert(
    'spellConcern',
    { op: 'any', terms: [is('episodePain'), is('loss'), is('recoveryState', 'incomplete')] },
    ['panicAssessment', 'acute', 'blackouts'],
    'Chest pain, a blackout or incomplete recovery may have a serious physical cause. Involve the supervisor immediately. Clarify timing, exertion and recovery. Seek emergency help now for ongoing danger.',
    'قد يكون لألم الصدر أو فقدان الوعي أو عدم اكتمال التعافي سبب جسدي خطير. أشرك المشرف فورًا واستوضح التوقيت والمجهود والتعافي. اطلب المساعدة الطارئة الآن عند استمرار الخطر.',
  ),
]

const changeAlerts = [
  alert(
    'attentionConcern',
    { op: 'any', terms: ['dizzyConfusion', 'attentionChange', 'observedConfusion'].map((k) => is(k)) },
    ['acuteConfusion', 'sensoryChanges'],
    'Sudden confusion or fluctuating attention can reflect acute illness. Involve the supervisor or emergency team immediately. Check alertness, timing and recent changes with an informant if available.',
    'قد يشير التشوّش المفاجئ أو تقلّب الانتباه إلى مرض حاد. أشرك المشرف أو فريق الطوارئ فورًا وتحقّق من اليقظة والتوقيت والتغيّرات الحديثة مع المرافق إن أمكن.',
  ),
  alert(
    'physicalChange',
    {
      op: 'any',
      terms: ['changeInjury', 'changeSeizure', 'changeHeadache', 'giFever'].map((k) => is(k)),
    },
    ['psychosisHistory', 'psychosisAssessment'],
    'A physical or neurological cause may need urgent attention. Involve the supervisor now. Check the sequence, current symptoms and consciousness. Seek emergency help immediately for ongoing danger.',
    'قد يستدعي سبب جسدي أو عصبي انتباهًا عاجلًا. أشرك المشرف الآن وتحقّق من التسلسل والأعراض الحالية والوعي واطلب مساعدة طارئة فورًا عند استمرار الخطر.',
  ),
  alert(
    'postnatalConcern',
    is('postnatalOnset'),
    'postnatalChange',
    'Sudden changes in thinking or perception soon after birth may be an emergency. Involve the supervisor or emergency team immediately. Check timing and safety for the person and baby.',
    'قد يكون التغيّر المفاجئ في التفكير أو الإدراك بعد الولادة حالة طارئة. أشرك المشرف أو فريق الطوارئ فورًا وتحقّق من التوقيت وسلامة الشخص والمولود.',
  ),
  alert(
    'agitationConcern',
    is('severeAgitation'),
    ['sensoryChanges', 'acuteConfusion'],
    'Severe agitation may accompany acute illness or distress. Involve the supervisor or emergency team immediately. Clarify recent changes and safety without assuming violent intent.',
    'قد يصاحب الهياج الشديد مرضًا حادًا أو ضيقًا شديدًا. أشرك المشرف أو فريق الطوارئ فورًا واستوضح التغيّرات الحديثة والسلامة دون افتراض نيّة العنف.',
  ),
]
export const sensoryKeys = [
  'hearVoices',
  'hearSounds',
  'seeThings',
  'feelTouch',
  'senseSmell',
  'senseTaste',
]
export const commandKeys = ['voiceSelf', 'voiceOthers', 'voicePressure']
const sensoryAlerts = [
  alert(
    'harmCommand',
    { op: 'any', terms: commandKeys.map((k) => is(k)) },
    'sensoryChanges',
    'A voice urging harm may signal immediate danger regardless of stated intent. Involve the supervisor or emergency team immediately. Check timing, pressure to act, any actions and current safety.',
    'قد يشير صوت يحثّ على الإيذاء إلى خطر فوري بصرف النظر عن النيّة المذكورة. أشرك المشرف أو فريق الطوارئ فورًا واستوضح التوقيت والإلحاح وأي تصرّف والسلامة الحالية.',
  ),
  alert(
    'rapidPerception',
    is('perceptionRapid'),
    'sensoryChanges',
    'Rapidly worsening sensory changes may reflect acute illness. Involve the supervisor or emergency team immediately. Check for confusion and immediate danger.',
    'قد يشير التفاقم السريع للتغيّرات الحسّية إلى مرض حاد. أشرك المشرف أو فريق الطوارئ فورًا وتحقّق من التشوّش وأي خطر مباشر.',
  ),
  alert(
    'sensoryReview',
    { op: 'any', terms: sensoryKeys.map((k) => is(k)) },
    ['sensoryChanges', 'psychosisAssessment'],
    'Changes in perception need prompt assessment. Discuss timing, possible physical causes and safety with the supervisor now. Escalate any immediate danger without delay.',
    'تستدعي تغيّرات الإدراك تقييمًا عاجلًا. ناقش التوقيت والأسباب الجسدية المحتملة والسلامة مع المشرف الآن واطلب المساعدة فورًا عند أي خطر مباشر.',
    'important',
  ),
]

const beliefAlerts = [
  alert(
    'protectiveAction',
    is('urgentAction'),
    ['psychosisAssessment', 'privateSafety'],
    'Acting on a perceived threat may put someone in immediate danger. Involve the supervisor or emergency team now. Clarify actions and immediate safety. Do not dismiss a possible real threat.',
    'قد يعرّض التصرّف استجابةً للشعور بتهديد أحدًا لخطر مباشر. أشرك المشرف أو فريق الطوارئ الآن واستوضح التصرّفات والسلامة الحالية. لا تستبعد وجود تهديد حقيقي.',
  ),
  alert(
    'beliefReview',
    { op: 'any', terms: [is('specialMeaning'), is('thoughtControl'), is('beliefDistress')] },
    ['psychosisAssessment', 'thoughtChanges', 'saudiSymptoms'],
    'Discuss the reported experience and its impact with the supervisor now. Check for changes in function, physical illness and immediate danger without assuming a diagnosis. Seek emergency help for immediate danger.',
    'ناقش التجربة المذكورة وأثرها مع المشرف الآن. تحقّق من تغيّر الأداء وأي مرض جسدي أو خطر مباشر دون افتراض تشخيص. اطلب مساعدة طارئة عند وجود خطر مباشر.',
    'important',
  ),
]

const moodChangeAlerts = [
  alert(
    'activityReview',
    {
      op: 'any',
      terms: [
        is('overactivity'),
        is('observedActivity'),
        {
          op: 'all',
          terms: [
            is('energyRise'),
            { op: 'any', terms: [is('sleepNeed'), is('elevatedMood'), is('irritable')] },
          ],
        },
      ],
    },
    ['activityHistory', 'moodEpisodes'],
    'Marked overactivity or increased energy with a change in mood or sleep need can affect judgement. Involve the supervisor urgently. Check timing, current safety and separate accounts without waiting for a full history.',
    'قد تؤثّر الزيادة الكبيرة في النشاط أو زيادة الطاقة مع تغيّر المزاج أو الحاجة للنوم في تقدير الأمور. أشرك المشرف على وجه السرعة وتحقّق من التوقيت والسلامة الحالية والإفادات المنفصلة دون انتظار اكتمال القصة.',
  ),
  alert(
    'perceptionWithChange',
    is('activityPerception'),
    ['saudiMood', 'sensoryChanges'],
    'An unusual experience while awake needs prompt assessment. Involve the supervisor now. Ask about distress, commands and immediate safety. Seek emergency help for any immediate danger.',
    'تستدعي التجربة الحسّية غير المعتادة أثناء اليقظة تقييمًا عاجلًا. أشرك المشرف الآن واسأل عن الضيق والأوامر والسلامة واطلب المساعدة الطارئة عند أي خطر مباشر.',
  ),
  alert(
    'postnatalActivityReview',
    is('postnatalActivity'),
    ['afterBirth', 'postnatalChange'],
    'A sudden change in activity or perception soon after birth may be an emergency. Involve the supervisor or local emergency team immediately. Check timing and safety for the person and baby.',
    'قد يكون التغيّر المفاجئ في النشاط أو الإدراك بعد الولادة حالة طارئة. أشرك المشرف أو فريق الطوارئ المحلي فورًا وتحقّق من التوقيت وسلامة الشخص والمولود.',
  ),
]
const activitySafety = [
  ...mentalAlerts,
  ...safeguarding,
  ...moodChangeAlerts,
  ...changeAlerts.filter((r) => ['attentionConcern', 'agitationConcern'].includes(r.id)),
]
const decisionAlerts = [
  alert(
    'immediateNeeds',
    { op: 'any', terms: [is('basicNeeds'), is('activityDanger'), is('exploitationConcern')] },
    ['activityHistory', 'privateSafety'],
    'There may be immediate harm or unmet basic needs. Involve the supervisor or local emergency team now. Clarify current danger and support privately and follow safeguarding procedures.',
    'قد يوجد خطر فوري أو احتياج أساسي غير ملبّى. أشرك المشرف أو فريق الطوارئ المحلي الآن. استوضح الخطر الحالي والدعم على انفراد واتّبع إجراءات الحماية.',
  ),
  alert(
    'decisionsReview',
    { op: 'any', terms: [is('disinhibition'), is('unusualSpending')] },
    'activityHistory',
    'Changes in spending or usual limits may have serious consequences. Review ongoing commitments, pressure and personal safety privately with the supervisor now.',
    'قد تترتّب على تغيّر الإنفاق أو تجاوز الحدود المعتادة آثار جسيمة. راجع الالتزامات القائمة وأي ضغوط والسلامة الشخصية على انفراد مع المشرف الآن.',
    'important',
  ),
]

const sleepPatternAlerts = [
  alert(
    'currentSleepHazard',
    is('sleepHazardNow'),
    ['drowsyDriving', 'sleepDriving'],
    'Difficulty staying awake can put people in immediate danger. Involve the supervisor or local emergency team now. Clarify the current task and anyone at risk without delaying help.',
    'قد تعرّض صعوبة البقاء يقظًا الأشخاص لخطر فوري. أشرك المشرف أو فريق الطوارئ المحلي الآن. تحقّق من المهمة الحالية ومن قد يتعرّض للخطر دون تأخير المساعدة.',
  ),
  alert(
    'sleepBreathingReview',
    { op: 'any', terms: [is('pauseReport'), is('observedBreathingChange')] },
    ['saudiSleep', 'sleepHistory', 'sleepNhs'],
    'A report of pauses or gasping during sleep needs clinical review. Check breathing and responsiveness now, who noticed the event and how it ended. Involve the supervisor promptly and seek emergency help for current danger.',
    'تستدعي الإفادة عن توقّفات التنفّس أو اللهاث أثناء النوم مراجعة سريرية. تحقّق من التنفّس والاستجابة الآن ومن لاحظ الحدث وكيف انتهى. أشرك المشرف سريعًا واطلب مساعدة طارئة عند وجود خطر حالي.',
    'important',
  ),
]

const behaviourAlerts = [
  alert(
    'suddenBehaviourReview',
    { op: 'any', terms: [is('suddenBehaviour'), is('observedSudden'), is('behaviourNeuro')] },
    ['behaviourSigns', 'behaviourHistory'],
    'A sudden change or new neurological difficulty can reflect acute illness. Involve the supervisor or emergency team immediately. Clarify the last time as usual and any persisting symptoms.',
    'قد يشير التغيّر المفاجئ أو ظهور صعوبة عصبية إلى مرض حاد. أشرك المشرف أو فريق الطوارئ فورًا واستوضح آخر وقت على الحال المعتادة وأي أعراض مستمرّة.',
  ),
  alert(
    'quietChangeReview',
    {
      op: 'any',
      terms: [is('slowerResponses'), is('observedSlowing'), is('quietChange'), is('behaviourVaries')],
    },
    ['acuteConfusion', 'suddenConfusion'],
    'New slowing, withdrawal or fluctuating responses may be easily missed signs of acute illness. Involve the supervisor immediately. Check alertness, fluctuation and the usual pattern with a witness if available.',
    'قد تكون الاستجابة البطيئة أو الانعزال أو التقلّب الحديث علامات لمرض حاد يسهل إغفالها. أشرك المشرف فورًا وتحقّق من اليقظة والتقلّب والحالة المعتادة مع شاهد إن توفّر.',
  ),
  alert(
    'behaviourHarm',
    is('behaviourThreat'),
    ['behaviourSigns', 'privateSafety'],
    'A threat or attempt may indicate ongoing danger. Involve the supervisor or local emergency team immediately. Check injuries, timing and who needs protection under local procedures.',
    'قد يشير التهديد أو محاولة الإيذاء إلى خطر مستمر. أشرك المشرف أو فريق الطوارئ المحلي فورًا وتحقّق من الإصابات والتوقيت ومن يحتاج للحماية وفق الإجراءات المحلية.',
  ),
]
const useAlerts = [
  alert(
    'poisoningConcern',
    { op: 'any', terms: [is('possiblePoison'), is('observedPoison')] },
    'poisoningSigns',
    'Possible poisoning can be serious even before symptoms appear. Involve the local emergency team immediately. Clarify the substance, amount and timing without delaying help.',
    'قد يكون التسمّم خطيرًا حتى قبل ظهور الأعراض. أشرك فريق الطوارئ المحلي فورًا واستوضح المادة والكمّية والتوقيت دون تأخير المساعدة.',
  ),
  alert(
    'breathingOrAwareness',
    {
      op: 'any',
      terms: [is('useBreathing'), is('observedUseBreathing'), is('useAwareness'), is('changeSeizure')],
    },
    ['poisoningSigns', 'opioidExposure'],
    'Abnormal breathing, loss of consciousness or a possible seizure can be life-threatening. Involve the emergency team now. Check breathing and responsiveness without assuming a cause.',
    'قد يهدّد اضطراب التنفّس أو فقد الوعي أو احتمال حدوث تشنّج الحياة. أشرك فريق الطوارئ الآن وتحقّق من التنفّس والاستجابة دون افتراض السبب.',
  ),
  alert(
    'alcoholReview',
    is('alcoholReduction'),
    ['alcoholChange', 'withdrawalHistory'],
    'A reduction in regular drinking may be followed by withdrawal. Review the timing, previous complications and current symptoms with the supervisor now. Seek immediate help for severe symptoms.',
    'قد تظهر أعراض انسحاب بعد تقليل تناول الكحول المنتظم. راجع التوقيت والمضاعفات السابقة والأعراض الحالية مع المشرف الآن. اطلب المساعدة فورًا عند ظهور أعراض شديدة.',
    'important',
  ),
  alert(
    'urgentWithdrawal',
    is('withdrawalSigns'),
    ['alcoholChange', 'withdrawalHistory'],
    'These symptoms after a possible reduction in alcohol may signal severe withdrawal. Involve the emergency team immediately. Clarify when drinking changed and check for confusion or seizures.',
    'قد تشير هذه الأعراض بعد احتمال تقليل الكحول إلى انسحاب شديد. أشرك فريق الطوارئ فورًا واستوضح توقيت التغيّر وتحقّق من التشوّش أو التشنّجات.',
  ),
  alert(
    'medicineReview',
    is('medicineSymptoms'),
    'medicineReduction',
    'New symptoms after a medicine change need clinical review. Discuss timing and current symptoms with the supervisor now. Seek emergency help for immediate danger.',
    'تستدعي الأعراض الجديدة بعد تغيير الدواء تقييمًا طبيًا. ناقش التوقيت والأعراض الحالية مع المشرف الآن واطلب المساعدة الطارئة عند وجود خطر فوري.',
    'important',
  ),
  alert(
    'opioidReview',
    { op: 'any', terms: [is('opioidReturn'), is('opioidOverlap')] },
    'opioidExposure',
    'Opioid use after a break or with sedatives or alcohol can increase the danger of overdose. Involve the supervisor immediately. Check timing, breathing and responsiveness. Seek emergency help now for suspected overdose.',
    'قد يزداد خطر الجرعة الزائدة عند استخدام الأفيونيات بعد انقطاع أو مع مهدّئات أو كحول. أشرك المشرف فورًا وتحقّق من التوقيت والتنفّس والاستجابة. اطلب مساعدة طارئة الآن عند الاشتباه بجرعة زائدة.',
  ),
  alert(
    'equipmentReview',
    is('sharedKit'),
    'injectionExposure',
    'Shared injection equipment may carry blood-borne infection. Involve the supervisor now. Clarify the last exposure immediately as assessment may be time-sensitive.',
    'قد تنتقل عدوى بالدم عند مشاركة أدوات الحقن. أشرك المشرف الآن واستوضح وقت آخر تعرّض فورًا فقد يستدعي الأمر تقييمًا عاجلًا.',
  ),
]
const changeSafety = [
  ...mentalAlerts,
  ...safeguarding,
  ...changeAlerts.filter((r) => ['attentionConcern', 'agitationConcern'].includes(r.id)),
  ...sleepAlerts.filter((r) => r.id === 'sleepEmergency'),
]

const movementAcute = alert(
  'movementAcute',
  {
    op: 'any',
    terms: [
      'muscleSudden',
      'numbSudden',
      'neuroFocal',
      'suddenFace',
      'suddenSpeech',
      'dizzyConfusion',
      'doubleVision',
      'visionLoss',
    ].map((key) => is(key)),
  },
  ['neuroTiming', 'acuteConfusion'],
  'A new neurological change may be time-sensitive even after recovery. Involve the supervisor and emergency team immediately. Clarify the last usual state and first observation without delaying help.',
  'قد يستدعي التغيّر العصبي الجديد تدخّلًا عاجلًا حتى بعد التحسّن. أشرك المشرف وفريق الطوارئ فورًا واستوضح آخر وقت للحالة المعتادة وأول ملاحظة للتغيّر دون تأخير المساعدة.',
)
const tremorAlerts = [
  alert(
    'shakingChange',
    { op: 'any', terms: [is('tremorSudden'), is('tremorRapid'), is('newUnsteady')] },
    ['movementTypes', 'neuroTiming', 'tremorGlucose'],
    'Sudden or rapidly worsening shaking or a new walking problem needs immediate supervisory assessment. Check timing, awareness and other neurological changes without asking for a demonstration.',
    'تستدعي الرجفة المفاجئة أو المتفاقمة بسرعة أو صعوبة المشي الجديدة تقييم المشرف فورًا. استوضح التوقيت والوعي والتغيّرات العصبية الأخرى دون طلب أداء الحركات.',
  ),
  alert(
    'shakingAwareness',
    is('tremorAwareness'),
    ['eventSequence', 'seizureEmergency'],
    'Loss of awareness or responsiveness may indicate an emergency. Involve the supervisor and emergency team immediately. Check breathing, recovery and any witness account.',
    'قد يدلّ فقدان الوعي أو توقّف الاستجابة على حالة طارئة. أشرك المشرف وفريق الطوارئ فورًا وتحقّق من التنفّس والتعافي وإفادة الشاهد إن وُجد.',
  ),
  alert(
    'glucoseNow',
    is('tremorLow'),
    'tremorGlucose',
    'Low glucose can impair consciousness. Involve the supervisor or emergency team immediately. Check alertness and the reported reading without waiting for further answers.',
    'قد يؤثّر انخفاض السكر في الوعي. أشرك المشرف أو فريق الطوارئ فورًا وتحقّق من الوعي والقراءة المذكورة دون انتظار بقية الإجابات.',
  ),
  alert(
    'shakingAfterReduction',
    is('tremorAfterReduction'),
    ['tremorWithdrawal', 'alcoholChange'],
    'Shaking after cutting down may signal withdrawal. Involve the supervisor or emergency team immediately. Clarify the timing and check for confusion or seizures in private.',
    'قد تشير الرجفة بعد تقليل تناول الكحول إلى انسحاب. أشرك المشرف أو فريق الطوارئ فورًا واستوضح التوقيت واحتمال التشوّش أو التشنّجات على انفراد.',
  ),
]
export const reportedFall: Predicate = {
  op: 'any',
  terms: [{ op: 'gt', key: 'gaitFallCount', value: 0 }, is('gaitFallRecall')],
}
const gaitAlerts = [
  alert(
    'walkingChange',
    { op: 'any', terms: [is('gaitSudden'), is('gaitUnable'), is('gaitRapid')] },
    ['neuroTiming', 'muscleProgression', 'fallHistory'],
    'A sudden or rapidly worsening gait change or a new inability to stand or walk can signal a neurological emergency. Involve the supervisor and emergency team now, even after improvement. Do not ask the person to walk.',
    'قد ينذر التغيّر المفاجئ أو السريع في المشي أو العجز الجديد عن الوقوف أو المشي بحالة عصبية طارئة. أشرك المشرف وفريق الطوارئ فورًا حتى بعد التحسّن ولا تطلب من الشخص المشي.',
  ),
  alert(
    'fallInjury',
    { op: 'any', terms: [is('gaitFallHead'), is('gaitFallInjury')] },
    ['fallTrauma', 'fallHistory'],
    'Recent head impact or possible serious injury needs immediate assessment. Involve the supervisor or emergency team now. Clarify timing, consciousness and medicines without asking the person to move.',
    'يحتاج ارتطام الرأس مؤخرًا أو احتمال إصابة خطيرة إلى تقييم فوري. أشرك المشرف أو فريق الطوارئ الآن واستوضح التوقيت والوعي والأدوية دون طلب الحركة.',
  ),
  alert(
    'fallBlackout',
    is('gaitFallBlackout'),
    'fallAwareness',
    'A blackout around a recent fall can have serious causes or consequences. Involve the supervisor and emergency team immediately. Clarify the order of events and recovery.',
    'قد يكون لفقد الوعي قرب وقت سقوط حديث أسباب أو عواقب خطيرة. أشرك المشرف وفريق الطوارئ فورًا واستوضح ترتيب الأحداث والتعافي.',
  ),
  alert(
    'fallReview',
    reportedFall,
    'fallHistory',
    'Review prior falls with the supervisor. Clarify injury, baseline mobility, medicines and support. Check for immediate danger independently of the number of falls.',
    'راجع السقوط السابق مع المشرف واستوضح الإصابات والتنقّل المعتاد والأدوية والمساعدة المتاحة. تحقّق من الخطر الفوري بغضّ النظر عن عدد مرات السقوط.',
    'important',
  ),
]
const deficitAlerts = [
  alert(
    'deficitAcute',
    {
      op: 'any',
      terms: [
        is('muscleSudden'),
        is('numbSudden'),
        is('neuroFocal'),
        is('neuroWake'),
        is('suddenFace'),
        is('suddenSpeech'),
        is('newUnsteady'),
        is('doubleVision'),
        is('visionLoss'),
      ],
    },
    'neuroTiming',
    'A neurological emergency is possible even if symptoms stopped or onset is uncertain. Involve the supervisor and emergency team now. Clarify last usual function and first observation without delaying help.',
    'قد تكون هناك حالة عصبية طارئة حتى لو زالت الأعراض أو لم تتّضح بدايتها. أشرك المشرف وفريق الطوارئ الآن. استوضح آخر وقت للأداء المعتاد وأول ملاحظة للتغيّر دون تأخير طلب المساعدة.',
  ),
  alert(
    'deficitProgression',
    { op: 'any', terms: [is('muscleRapid'), is('muscleAscending'), is('numbRapid')] },
    ['muscleProgression', 'neuroSensation'],
    'Rapid or ascending changes can accompany a nerve disorder that affects breathing. Seek immediate supervisory assessment. Check breathing, swallowing and how the changes spread.',
    'قد تصاحب التغيّرات السريعة أو الصاعدة اضطرابًا عصبيًا يؤثّر في التنفّس. اطلب تقييم المشرف فورًا. تحقّق من التنفّس والبلع وكيفية امتداد التغيّرات.',
  ),
  alert(
    'deficitBack',
    { op: 'all', terms: [is('neuroBack'), { op: 'any', terms: [is('muscleLoss'), is('senseLoss')] }] },
    ['spinalCompression', 'backHistory'],
    'New back pain with loss of strength or sensation may reflect spinal cord or nerve compression. Involve the supervisor immediately. Clarify progression, walking and bladder or bowel changes.',
    'قد يشير ألم الظهر الجديد مع نقص القوة أو الإحساس إلى انضغاط الحبل الشوكي أو الأعصاب. أشرك المشرف فورًا واستوضح تطوّر الأعراض والمشي وتغيّرات التبوّل أو التبرّز.',
  ),
]
const deficitChecks = [
  ...deficitAlerts,
  ...muscleAlerts.filter((r) => r.id === 'muscleRespiration'),
  ...backAlerts.filter((r) => r.id === 'backSphincter'),
]
const neuroEventAlerts = [
  alert(
    'eventImmediate',
    { op: 'any', terms: [is('unresponsiveNow'), is('eventBreathing'), is('convulsingNow')] },
    ['seizureEmergency', 'response'],
    'An ongoing event or impaired breathing or responsiveness may be life-threatening. Involve the supervisor and local emergency team now. Check breathing and responsiveness without waiting for the history.',
    'قد تهدّد النوبة المستمرّة أو اضطرابات التنفّس أو الاستجابة الحياة. أشرك المشرف وفريق الطوارئ المحلي الآن وتحقّق من التنفّس والاستجابة دون انتظار اكتمال القصة.',
  ),
  alert(
    'eventProlonged',
    { op: 'any', terms: [is('longConvulsions'), is('repeatWithoutRecovery')] },
    'seizureEmergency',
    'Prolonged convulsions or another event before recovery may be an emergency. Seek immediate supervisory and emergency assessment. Clarify duration and recovery without delay.',
    'قد تكون التشنّجات المطوّلة أو تكرار النوبة قبل التعافي حالة طارئة. اطلب تقييم المشرف وفريق الطوارئ فورًا واستوضح المدّة والتعافي دون تأخير.',
  ),
  alert(
    'eventRecovery',
    {
      op: 'any',
      terms: [is('eventRecovered', false), is('witnessRecovered', false), is('eventDeficit')],
    },
    ['seizureEmergency', 'suddenDeficit', 'blackouts'],
    'Incomplete recovery or sudden focal changes may indicate a neurological emergency. Involve the supervisor and emergency team immediately. Clarify the last usual state and any disagreement.',
    'قد يدلّ عدم اكتمال التعافي أو التغيّر العصبي البؤري المفاجئ على حالة طارئة. أشرك المشرف وفريق الطوارئ فورًا واستوضح آخر وقت للحالة المعتادة وأي اختلاف بين الإفادات.',
  ),
  alert(
    'eventTrauma',
    is('eventHurt'),
    ['seizureFeatures', 'blackouts'],
    'Injury may precede or complicate the event. Involve the supervisor immediately to check timing, head impact and severity.',
    'قد تسبق الإصابة النوبة أو تحدث خلالها. أشرك المشرف فورًا للتحقّق من التوقيت واحتمال ارتطام الرأس وشدّة الإصابة.',
  ),
  alert(
    'eventObservations',
    {
      op: 'any',
      terms: [is('observedJerks'), is('observedStiff'), is('eventBite'), is('eventConfusion')],
    },
    ['eventSequence', 'blackouts'],
    'Review the sequence, duration and recovery with a supervisor now. These features may occur with a seizure. Brief jerking can occur with fainting too.',
    'راجع تسلسل النوبة ومدّتها والتعافي مع المشرف الآن. قد تظهر هذه السمات مع نوبة صرعية، وقد تحدث نفضات وجيزة مع الإغماء أيضًا.',
    'important',
  ),
  alert(
    'eventCirculation',
    {
      op: 'any',
      terms: [
        is('episodeExercise', 'during'),
        is('episodePain'),
        is('eventPalpitations'),
        is('newBreath'),
        is('eventPosture', 'lying'),
      ],
    },
    ['blackoutContext', 'blackouts', 'syncope'],
    'A serious cardiac cause is possible. Involve the supervisor immediately and clarify the activity, posture, chest and breathing symptoms and any loss of consciousness.',
    'قد يكون السبب قلبيًا خطيرًا. أشرك المشرف فورًا واستوضح النشاط والوضعية وأعراض الصدر والتنفّس واحتمال فقدان الوعي.',
  ),
]
const neuroEventChecks = [...neuroEventAlerts, ...eventAlerts.filter((r) => r.id === 'blackoutHistory')]
const blackoutBleeding = alert(
  'blackoutBleeding',
  is('blackoutBleeding'),
  ['bloodLoss', 'blackoutContext'],
  'Heavy bleeding with collapse or possible loss of consciousness may indicate severe blood loss. Involve the supervisor and local emergency team immediately. Clarify ongoing bleeding.',
  'قد يشير النزف الغزير المصاحب للسقوط أو لاحتمال فقدان الوعي إلى فقد شديد للدم. أشرك المشرف وفريق الطوارئ المحلي فورًا واستوضح استمرار النزف.',
)
const seizureAlerts = [
  alert(
    'newSeizureConcern',
    { op: 'any', terms: [is('firstSuspected'), is('seizureFever')] },
    ['eventSequence', 'seizureFeatures'],
    'A first suspected seizure or fever around the event needs prompt assessment for an acute cause. Involve the supervisor immediately and clarify illness and previous episodes.',
    'يستدعي الاشتباه بنوبة صرعية للمرة الأولى أو الحمّى قرب وقت النوبة تقييمًا عاجلًا لاحتمال وجود سبب حاد. أشرك المشرف فورًا واستوضح المرض والنوبات السابقة.',
  ),
]

const functionAlerts = [
  alert(
    'abruptFunctionChange',
    { op: 'any', terms: [is('activityDrop'), is('observedDrop')] },
    ['functionalStatus', 'functionalChange'],
    'An abrupt loss of function may reflect acute illness. Involve the supervisor immediately. Check the last usual activity, attention and physical changes. Seek emergency help now for immediate danger.',
    'قد يشير التراجع المفاجئ في القدرة على أداء المهام إلى مرض حاد. أشرك المشرف فورًا وتحقّق من آخر نشاط بالمستوى المعتاد والانتباه والتغيّرات الجسدية. اطلب المساعدة الطارئة الآن عند وجود خطر مباشر.',
  ),
  alert(
    'essentialCareConcern',
    { op: 'any', terms: [is('basicNeeds'), is('observedNeeds'), is('dependentNeeds')] },
    ['essentialCare', 'privateSafety'],
    'Essential care may be missing now. Involve the supervisor immediately and follow local safeguarding procedures. Clarify who needs help and what support is present. Seek emergency help for immediate danger.',
    'قد تكون الرعاية الضرورية غير متوفّرة الآن. أشرك المشرف فورًا واتّبع إجراءات الحماية المحلية. استوضح من يحتاج المساعدة وما يتوفّر من دعم واطلب المساعدة الطارئة عند وجود خطر مباشر.',
  ),
  alert(
    'functionDanger',
    { op: 'any', terms: [is('activityDanger'), is('exploitationConcern')] },
    ['activityHistory', 'privateSafety'],
    'There may be immediate danger or exploitation. Involve the supervisor now. Check safety privately and follow local safeguarding procedures. Seek emergency help immediately for danger.',
    'قد يكون هناك خطر مباشر أو استغلال. أشرك المشرف الآن. تحقّق من السلامة على انفراد واتّبع إجراءات الحماية المحلية. اطلب مساعدة طارئة فورًا عند وجود خطر مباشر.',
  ),
]

const suicideAlerts = [
  alert(
    'earlierPlanOrIntent',
    { op: 'any', terms: [is('earlierIntent'), is('earlierPlan')] },
    ['suicideInquiry', 'selfHarmHistory'],
    'A previous plan or intent during this period may still matter now. Involve the supervisor immediately. Clarify timing, current intent, access and any actions.',
    'قد تظلّ الخطّة أو النيّة السابقة في هذه الفترة مهمّة الآن. أشرك المشرف فورًا واستوضح التوقيت والنيّة الحالية وإمكانية الوصول وأي أفعال.',
  ),
  alert(
    'preparationOrAction',
    { op: 'any', terms: [is('suicidePreparation'), is('suicideAction')] },
    ['suicideBehaviour', 'selfHarmHistory'],
    'Preparations or actions may indicate ongoing danger even after an interruption. Involve the supervisor or local emergency team immediately. Check timing, injury, possible poisoning and current access.',
    'قد تشير الاستعدادات أو الأفعال إلى خطر مستمرّ حتى بعد توقّفها. أشرك المشرف أو فريق الطوارئ المحلي فورًا وتحقّق من التوقيت والإصابات واحتمال التسمّم وإمكانية الوصول حاليًا.',
  ),
  alert(
    'suicideCommunication',
    { op: 'any', terms: [is('spokeOfSuicide'), is('heardSuicide')] },
    ['selfHarmHistory', 'privateSafety'],
    'A statement about suicide may signal danger even when accounts differ. Involve the supervisor now. Clarify the words, timing and immediate safety privately. Seek emergency help immediately for danger.',
    'قد يشير الحديث عن الانتحار إلى خطر حتى مع اختلاف الإفادات. أشرك المشرف الآن واستوضح على انفراد ما قيل وتوقيته والسلامة الحالية. اطلب مساعدة الطوارئ فورًا عند وجود خطر.',
  ),
]
const harmAlerts = [
  alert(
    'harmEventReview',
    { op: 'any', terms: [is('harmEpisode'), is('harmIntentThen'), is('harmUrges')] },
    ['harmContext', 'safetyInquiry'],
    'Reported self-harm, urges or intent at the time need direct assessment. Involve the supervisor now. Clarify timing, physical effects and current intent. Seek emergency help immediately for danger.',
    'يستدعي الإبلاغ عن إيذاء النفس أو الرغبة فيه أو نيّة الموت وقتها تقييمًا مباشرًا. أشرك المشرف الآن واستوضح التوقيت والآثار الجسدية والنيّة الحالية. اطلب مساعدة الطوارئ فورًا عند وجود خطر.',
  ),
  alert(
    'priorHarmReview',
    is('priorHarm'),
    'harmContext',
    'Earlier self-harm may matter for current safety. Review timing, changes in intent and present needs with the supervisor now. Escalate immediate danger without delay.',
    'قد يؤثّر إيذاء النفس السابق في السلامة الحالية. راجع التوقيت وتغيّر النيّة والاحتياجات الحالية مع المشرف الآن واطلب المساعدة فورًا عند وجود خطر مباشر.',
    'important',
  ),
]
const immediateSafety = [
  {
    ...alert(
      'actingSoon',
      is('actSoon'),
      ['safetyInquiry', 'harmContext'],
      'A reported concern about acting soon may indicate immediate danger. Involve the supervisor or local emergency team immediately. Clarify intent, access and immediate needs without waiting for further answers.',
      'قد تشير الخشية من الإقدام على الإيذاء قريبًا إلى خطر مباشر. أشرك المشرف أو فريق الطوارئ المحلي فورًا واستوضح النيّة وتوفّر الوسيلة والاحتياجات العاجلة دون انتظار إجابات أخرى.',
    ),
    scope: 'encounter' as const,
  },
  alert(
    'injuryReview',
    { op: 'any', terms: [is('injuryConcern'), is('observedInjury')] },
    ['harmContext', 'bloodLoss'],
    'An injury may need urgent care whatever the intent. Involve the supervisor or emergency team immediately. Check timing, bleeding and any care already received.',
    'قد تستدعي الإصابة رعاية عاجلة مهما كانت النيّة. أشرك المشرف أو فريق الطوارئ فورًا وتحقّق من التوقيت والنزف وأي رعاية سابقة.',
  ),
]
const safetyChecks = [
  ...mentalAlerts,
  ...safeguarding,
  ...immediateSafety,
  ...useAlerts.filter((r) => ['poisoningConcern', 'breathingOrAwareness'].includes(r.id)),
  ...sleepAlerts.filter((r) => r.id === 'sleepEmergency'),
  ...haemAlerts.filter((r) => r.id === 'ongoingLoss'),
]

// Each alert is indexed only for the pathways with applicable trigger questions.
export const pathwayAlerts = {
  tremor: [movementAcute, ...tremorAlerts],
  gaitDisturbance: [
    movementAcute,
    ...gaitAlerts,
    ...deficitChecks.filter((r) => ['deficitProgression', 'backSphincter'].includes(r.id)),
  ],
  numbness: deficitChecks,
  neurologicalWeakness: deficitChecks,
  seizure: [...neuroEventChecks, ...seizureAlerts],
  lossOfConsciousness: [
    ...neuroEventChecks,
    blackoutBleeding,
    ...syncopeAlerts.filter((r) => ['olderWithoutProdrome', 'eventCluster'].includes(r.id)),
  ],
  functionalImpairment: [
    ...mentalAlerts,
    ...safeguarding,
    ...changeAlerts.filter((r) => r.id === 'attentionConcern'),
    ...functionAlerts,
  ],
  suicide: [...safetyChecks, ...suicideAlerts],
  selfHarm: [...safetyChecks, ...harmAlerts],
  behaviourChange: [
    ...changeSafety,
    ...behaviourAlerts,
    ...changeAlerts.filter((r) => r.id === 'physicalChange'),
    ...decisionAlerts.filter((r) => r.id === 'immediateNeeds'),
    ...moodChangeAlerts.filter((r) =>
      ['perceptionWithChange', 'postnatalActivityReview'].includes(r.id),
    ),
  ],
  substanceUse: [...changeSafety, ...useAlerts],
  sleepDisturbance: [
    ...activitySafety,
    ...sleepAlerts.filter((r) => ['sleepSafety', 'sleepEmergency'].includes(r.id)),
    ...nightAlerts.filter((r) => r.id === 'wakingChoke'),
    ...sleepPatternAlerts,
  ],
  mania: [...activitySafety, ...decisionAlerts],
  depressiveSymptoms: mentalAlerts,
  anxiety: anxietyAlerts,
  delusions: [...mentalAlerts, ...safeguarding, ...changeAlerts, ...beliefAlerts],
  hallucinations: [...mentalAlerts, ...safeguarding, ...changeAlerts, ...sensoryAlerts],
  panicAttacks: [
    ...anxietyAlerts,
    ...safeguarding,
    ...panicAlerts,
    ...palpitationAlerts.filter((r) => r.id === 'persistentPalpitations'),
  ],
  exposureHistory: [...acuteInfectionRules, recentFluidExposure],
  contactHistory: [...acuteInfectionRules, tbContactReview],
  travelHistory: [...acuteInfectionRules, travelFever],
  vaccinationHistory: [...acuteInfectionRules, vaccineAirway, priorReactionReview],
  animalExposure: [...acuteInfectionRules, animalReview],
  foodWaterExposure: [
    ...acuteInfectionRules,
    rapidFluidLoss,
    ...emesisAlerts.filter((r) => ['bloodyLoose', 'giIntake'].includes(r.id)),
    ...abdominalAlerts.filter((r) => r.id === 'abdSeverity'),
  ],
  chills: spellRules,
  rigors: spellRules,
  recurrentInfections: [
    ...giDangerAlerts,
    ...haemAlerts.filter((r) => r.id === 'ongoingLoss'),
    ...infectionAlerts,
  ],
  lymphadenopathy: nodeRules,
  nightSweats: [...nodeRules, ...sweatAlerts],
  fatigue: fatigueRules,
  pallor: [...fatigueRules, ...colourAlerts.filter((r) => r.id === 'colourLimbChange')],
  easyBruising: haemRules,
  bleeding: [
    ...haemRules,
    procedureAlert,
    ...expectorationAlerts.filter((r) => r.id === 'possibleVomitBlood'),
    ...haematemesisAlerts.filter((r) => ['haemStoolChange', 'haemCoughConcern'].includes(r.id)),
    ...urinaryAlerts.filter((r) => r.id === 'urinaryBlood'),
  ],
  muscleWeakness: muscleAlerts,
  musclePain: muscleAlerts,
  backPain: backAlerts,
  jointPain: jointAlerts,
  jointSwelling: jointAlerts,
  morningStiffness: jointAlerts,
  raynaud: rayAlerts,
  skinChanges: surfaceAlerts,
  oralUlcers: [...surfaceAlerts, oralIntakeAlert],
  restrictedMovement: [movementAlert, ...jointAlerts],
  polydipsia: waterRules,
  polyuria: waterRules,
  weightLoss: [...giDangerAlerts, ...metabolicAlerts, unplannedLoss, lossAssociated],
  weightGain: [...giDangerAlerts, gainAlert, currentSwellingBreath, unplannedGain],
  dysuria: urinaryRules,
  urinaryFrequency: [...urinaryRules, ...metabolicAlerts],
  urinaryUrgency: urinaryRules,
  dizziness: dizzinessChecks,
  vertigo: dizzinessChecks,
  jaundice: [
    ...yellowAlerts,
    temperatureAlert,
    ...giDanger,
    ...abdominalAlerts.filter((r) => r.id === 'abdBleeding'),
  ],
  heartburn: [
    ...upperChecks,
    ...burnAlerts,
    burnBreath,
    ...activityAlerts.filter((r) => ['effortChest', 'effortChestChange'].includes(r.id)),
  ],
  dysphagia: swallowingChecks,
  odynophagia: swallowingChecks,
  distension: [...transitRules, ...distensionAlerts],
  constipation: [
    ...transitRules.filter((r) => r.id !== 'bowelWeight'),
    ...habitAlerts,
    backPainAlert,
    constipationWeight,
  ],
  bowelHabit: [...transitRules, ...habitAlerts, changedHabitAlert],
  diarrhoea: [
    ...looseAlerts,
    ...giDangerAlerts,
    ...abdominalAlerts.filter((r) => r.id === 'abdSeverity'),
    ...emesisAlerts.filter((r) => ['bloodyLoose', 'greenVomit', 'giIntake', 'giLoss'].includes(r.id)),
    ...stoolAlerts.filter((r) => ['darkStool', 'stoolVomitConcern', 'bowelWeight'].includes(r.id)),
    ...stoolPairs.filter((r) => ['blackPainNow', 'blackVomitNow'].includes(r.id)),
    currentAbdBlood,
  ],
  melaena: stoolRules,
  rectalBleeding: [...stoolRules, bowelProcedure],
  haematemesis: [...haematemesisAlerts, ...giDanger, currentAbdBlood],
  nausea: emesisRules,
  vomiting: emesisRules,
  chest: chestAlerts,
  snoring: sleepChecks,
  sleepBreathing: [...sleepChecks, ...nightAlerts],
  wheeze: [...breathingChangeAlerts, ...wheezeAlerts, ...respiratoryChecks, ...currentWheezePairs],
  pleuritic: [
    ...breathingChangeAlerts,
    ...painBreathingAlerts,
    ...respiratoryChecks,
    // Ongoing pain is in currentChecks. Use timed possible blood questions here.
    ...chestAlerts.filter((r) => !['ongoing', 'blood'].includes(r.id)),
  ],
  sputum: expectorationChecks,
  haemoptysis: [...expectorationChecks, deviceAlert],
  cyanosis: [...colourAlerts, ...currentChecks, currentColourBreath, currentColourChest],
  claudication: [...limbAlerts, ...exertionalAlerts],
  exercise: [...exertionalAlerts, ...exerciseAlerts],
  palpitations: [...palpitationAlerts, ...eventAlerts],
  syncope: [...syncopeAlerts, ...eventAlerts],
  dyspnoea: breathlessness,
  orthopnoea: [...breathlessness, gaspingAlert],
  oedema: [...oedemaAlerts, gainAlert, ...respiratoryAlerts.filter((r) => r.id === 'respBlood')],
  cough: respiratoryAlerts.filter((r) => ['coughBreath', 'respBlood'].includes(r.id)),
  fever: respiratoryAlerts.filter((r) => r.id.startsWith('fever')),
  abdomen: [
    ...abdominalAlerts,
    ...painChecks,
    temperatureAlert,
    ...giDangerAlerts,
    ...currentChecks,
    ...upperAlerts.filter((r) => r.id === 'upperChest'),
    ...breathingChangeAlerts.filter((r) => r.id === 'chestHeavy'),
  ],
  headache: headacheAlerts,
  other: [],
}
export const alerts = [
  movementAcute,
  ...gaitAlerts,
  ...tremorAlerts,
  ...deficitAlerts,
  ...neuroEventAlerts,
  blackoutBleeding,
  ...seizureAlerts,
  ...functionAlerts,
  ...suicideAlerts,
  ...immediateSafety,
  ...harmAlerts,
  ...behaviourAlerts,
  ...useAlerts,
  ...sleepPatternAlerts,
  ...moodChangeAlerts,
  ...decisionAlerts,
  ...safeguarding,
  ...panicAlerts,
  ...changeAlerts,
  ...sensoryAlerts,
  ...beliefAlerts,
  ...mentalAlerts,
  vaccineAirway,
  priorReactionReview,
  animalReview,
  rapidFluidLoss,
  tbContactReview,
  recentFluidExposure,
  travelFever,
  ...spellAlerts,
  ...infectionAlerts,
  ...sweatAlerts,
  ...nodeAlerts,
  ...pallorAlerts,
  ...fatigueAlerts,
  procedureAlert,
  ...haemAlerts,
  ...muscleAlerts,
  ...backAlerts,
  ...jointAlerts,
  ...rayAlerts,
  ...surfaceAlerts,
  oralIntakeAlert,
  movementAlert,
  ...metabolicAlerts,
  ...outputAlerts,
  unplannedLoss,
  lossAssociated,
  unplannedGain,
  ...urinaryAlerts,
  ...dizzyAlerts,
  ...yellowAlerts,
  temperatureAlert,
  ...painChecks,
  ...burnAlerts,
  ...upperAlerts,
  ...swallowingAlerts,
  ...distensionAlerts,
  ...transitAlerts,
  ...habitAlerts,
  backPainAlert,
  constipationWeight,
  changedHabitAlert,
  ...looseAlerts,
  ...stoolAlerts,
  bowelProcedure,
  ...haematemesisAlerts,
  ...emesisAlerts,
  ...giDangerAlerts,
  ...sleepAlerts,
  ...nightAlerts,
  ...chestAlerts,
  ...respiratoryAlerts,
  ...abdominalAlerts,
  ...headacheAlerts,
  ...palpitationAlerts,
  ...syncopeAlerts,
  ...eventAlerts,
  ...breathingAlerts,
  gainAlert,
  ...oedemaAlerts,
  gaspingAlert,
  ...limbAlerts,
  ...activityAlerts,
  ...exerciseAlerts,
  ...colourAlerts,
  ...expectorationAlerts,
  ...breathingChangeAlerts,
  ...wheezeAlerts,
  ...painBreathingAlerts,
  deviceAlert,
  ...concurrentAlerts,
]

// Keep the explanation aligned to the current episode when reusing a prompt.
export function referenceFor(q: Question, symptom?: Symptom): Source {
  if (!symptom) return q.ref
  if (movementPaths.includes(symptom) && q.key === 'dizzyConfusion') return 'acuteConfusion'
  if (deficitPaths.includes(symptom) || movementPaths.includes(symptom)) {
    if (q.key === 'dyspNow') return 'muscleBreathing'
    if (
      [
        'duration',
        'bodyOrigin',
        'bodySpread',
        'weakWalking',
        'weakWalkingChange',
        'suddenFace',
        'suddenSpeech',
        'newUnsteady',
        'doubleVision',
        'visionLoss',
        'bloodMedicineTiming',
      ].includes(q.key)
    )
      return 'neuroTiming'
  }
  if (neuroEvents.includes(symptom)) {
    if (q.key === 'unresponsiveNow') return 'seizureEmergency'
    if (['seizureHistory', 'eventMedicines', 'episodeWhen'].includes(q.key)) return 'eventSequence'
    if (q.key === 'heartFailure') return 'blackouts'
    if (q.symptom === 'syncope' && q.ref === 'syncope') return 'blackoutContext'
  }
  // Use the same history references as the episode's specific timing prompts.
  if (symptom === 'functionalImpairment') {
    if (
      [
        'activityDrop',
        'dropDetails',
        'attentionChange',
        'dizzyConfusion',
        'observedConfusion',
        'changeIntake',
        'changeIntakeTiming',
      ].includes(q.key)
    )
      return 'functionalChange'
    if (q.key === 'basicNeeds') return 'essentialCare'
    if (['socialChange', 'socialDetail'].includes(q.key)) return 'functionalRoles'
    if (q.ref === 'mentalFunction' || ['duration', 'otherStart'].includes(q.key))
      return 'functionalStatus'
  }
  if (safetyPaths.includes(symptom)) {
    if (['useBreathing', 'changeSeizure'].includes(q.key)) return 'poisoningSigns'
    if (['duration', 'otherStart'].includes(q.key))
      return symptom === 'suicide' ? 'suicideInquiry' : 'harmContext'
  }
  if (symptom === 'behaviourChange') {
    if (q.key === 'dizzyConfusion') return 'suddenConfusion'
    if (['giFever', 'changeHeadache', 'changeInjury', 'activityPerception'].includes(q.key))
      return 'behaviourSigns'
    if (
      [
        'duration',
        'otherStart',
        'mentalCare',
        'mentalCareDetail',
        'changeIntake',
        'changeIntakeTiming',
        'changeMedicalCourse',
        'changePrior',
        'changePriorCourse',
      ].includes(q.key) ||
      q.ref === 'mentalFunction'
    )
      return 'behaviourHistory'
  }
  if (symptom === 'substanceUse') {
    if (q.key === 'dizzyConfusion') return 'acuteConfusion'
    if (q.key === 'changeSeizure') return 'poisoningSigns'
    if (
      ['duration', 'otherStart', 'mentalCare', 'mentalCareDetail'].includes(q.key) ||
      q.ref === 'mentalFunction'
    )
      return 'substanceHistory'
  }
  if (moodSleepPaths.includes(symptom)) {
    if (
      symptom === 'sleepDisturbance' &&
      ['unrefreshed', 'dayFatigue', 'sleepyDay', 'daySleepPattern'].includes(q.key)
    )
      return 'insomniaSymptoms'
    if (q.key === 'dizzyConfusion') return 'acuteConfusion'
    if (
      [
        'duration',
        'otherStart',
        'changeIntake',
        'changeIntakeTiming',
        'mentalCare',
        'mentalCareDetail',
      ].includes(q.key) ||
      q.ref === 'mentalFunction'
    )
      return symptom === 'sleepDisturbance' ? 'sleepInterview' : 'activityHistory'
  }
  if (perceptionPaths.includes(symptom)) {
    if (q.key === 'dizzyConfusion') return 'acuteConfusion'
    if (['giFever', 'duration', 'otherStart'].includes(q.key)) return 'psychosisHistory'
    if (q.ref === 'mentalFunction') return 'psychosisAssessment'
  }
  if (symptom === 'panicAttacks') {
    if (['duration', 'otherStart'].includes(q.key) || q.ref === 'mentalFunction') return 'panicHistory'
    if (q.key === 'episodePain') return 'panicAssessment'
  }
  if (mentalPaths.includes(symptom) && ['duration', 'otherStart'].includes(q.key))
    return symptom === 'depressiveSymptoms' ? 'moodHistory' : 'anxietyHistory'
  if (symptom === 'depressiveSymptoms' && q.ref === 'mentalFunction') return 'moodHistory'
  if (q.key === 'otherStart') {
    if (symptom === 'jaundice') return 'yellowHistory'
    if (symptom === 'heartburn') return 'burnHistory'
    if (['haematemesis', 'melaena', 'rectalBleeding'].includes(symptom)) return 'giBleeding'
  }
  if (oncologyPaths.includes(symptom)) {
    if (['activeCancer', 'pastCancer'].includes(q.key)) return 'cancerContext'
    if (['nodeEpisode', 'nodeSites', 'nightSweats', 'sweatSoaked'].includes(q.key)) return 'lossSystemic'
    if (['haemImpact', 'haemFatigue', 'haemInfections'].includes(q.key)) return 'bloodChanges'
    if (q.key === 'earlyFull') return 'lossFullness'
    if (['giVomit', 'swallowTrouble'].includes(q.key)) return 'lossDigestive'
  }
  if (spellPaths.includes(symptom)) {
    if (['measured', 'method', 'temperature', 'giDrugTiming'].includes(q.key)) return 'coldExposure'
    if (['otherStart', 'duration', 'giFever'].includes(q.key))
      return symptom === 'rigors' ? 'rigorPattern' : 'chillPattern'
  }
  if (symptom === 'foodWaterExposure') {
    if (
      [
        'giLoose',
        'giLooseCourse',
        'giVomit',
        'vomitFrequency',
        'cannotRetain',
        'retentionTime',
      ].includes(q.key)
    )
      return 'foodRisk'
    if (['bloodyLoose', 'severeAbd'].includes(q.key)) return 'entericHistory'
  }
  if (eventPaths.includes(symptom) && ['eventStart', 'eventDuration'].includes(q.key)) {
    if (symptom === 'vaccinationHistory') return 'vaccineAccount'
    if (symptom === 'animalExposure') return 'animalRisk'
    if (symptom === 'foodWaterExposure') return 'sharedSources'
    if (symptom === 'contactHistory') return 'contactPattern'
    return symptom === 'exposureHistory' ? 'transmissionRoutes' : 'returnTraveller'
  }
  if (symptom === 'recurrentInfections' || acuteInfectionPaths.includes(symptom)) {
    if (['otherStart', 'duration'].includes(q.key)) return 'infectionPattern'
    if (['immuneHistory', 'immuneDetails', 'immuneDuring', 'feverImmune'].includes(q.key))
      return 'infectionTreatment'
    if (
      [
        'giBreathing',
        'giAlertness',
        'surfaceFever',
        'giFever',
        'rapidDecline',
        'measured',
        'method',
        'temperature',
      ].includes(q.key)
    )
      return 'infectionAcuity'
    if (
      symptom === 'recurrentInfections' &&
      ['weightLoss', 'weightLossDetail', 'bruiseEasy', 'bleedEpisode', 'bleedSites'].includes(q.key)
    )
      return 'bloodChanges'
  }
  if (nodeSweatPaths.includes(symptom)) {
    if (symptom === 'nightSweats') {
      if (['nightSweats', 'giLoose', 'giLooseCourse'].includes(q.key)) return 'nightAdvice'
      if (
        [
          'duration',
          'otherStart',
          'haemImpact',
          'haemFatigue',
          'meds',
          'medChange',
          'giDrugTiming',
          'diabetes',
          'giFever',
          'weightLoss',
          'weightLossDetail',
          'travel',
          'travelInfo',
        ].includes(q.key)
      )
        return 'nightHistory'
    }
    if (q.key === 'haemFatigue') return 'nodeFeatures'
    if (
      [
        'surfaceFever',
        'immuneHistory',
        'immuneDetails',
        'immuneDuring',
        'measured',
        'method',
        'temperature',
      ].includes(q.key)
    )
      return 'infectionRisk'
    if (['tbContact', 'tbContext', 'cough'].includes(q.key)) return 'tbSaudi'
    if (q.key === 'dyspNow') return 'breathing'
    if (
      ['nightSweats', 'weightLoss', 'weightLossDetail', 'giFever', 'itch', 'itchTiming'].includes(q.key)
    )
      return 'nodeReview'
    if (['meds', 'medChange', 'giDrugTiming', 'travel', 'travelInfo'].includes(q.key))
      return 'nodeFeatures'
    if (['otherStart', 'duration', 'haemImpact'].includes(q.key)) return 'nodeHistory'
  }
  if (fatiguePallorPaths.includes(symptom)) {
    if (symptom === 'pallor' && ['duration', 'otherStart'].includes(q.key)) return 'pallorHistory'
    if (['haemFatigue', 'otherStart', 'duration', 'meds', 'medChange', 'diabetes'].includes(q.key))
      return 'energyHistory'
    if (['coldSensitivity', 'gainConstipation', 'thyroidHistory'].includes(q.key)) return 'energyThyroid'
    if (['unrefreshed', 'sleepyDay', 'daySleepPattern'].includes(q.key)) return 'energySleep'
    if (['breathEffort', 'kidneyDisease', 'antithrombotic', 'bloodMedicineTiming'].includes(q.key))
      return 'anaemiaHistory'
    if (q.key === 'nightSweats') return 'systemicFeatures'
    if (['haemInfections', 'liverDisease', 'bruiseEasy'].includes(q.key)) return 'bloodContext'
    if (['weightLoss', 'weightLossDetail', 'giFever'].includes(q.key)) return 'bloodChanges'
    if (['haemLoss', 'haemFaint'].includes(q.key)) return 'bloodFaint'
    if (q.key === 'giBreathing') return 'vomitingBlood'
    if (q.key === 'giAlertness') return 'perfusionChanges'
    if (q.key === 'palpitations') return 'palpitations'
  }
  if (haemPaths.includes(symptom)) {
    if (['otherStart', 'duration'].includes(q.key))
      return symptom === 'easyBruising' ? 'bruiseHistory' : 'bleedHistory'
    if (q.key === 'vomitBlood') return 'vomitingBlood'
    if (q.key === 'newBruises') return 'bruiseHistory'
    if (q.key === 'haemSkin' || q.key === 'giAlertness') return 'perfusionChanges'
    if (q.key === 'giBreathing') return 'vomitingBlood'
    if (q.key === 'giFever') return 'bloodChanges'
    if (['haemLoss', 'haemFaint'].includes(q.key)) return 'bloodFaint'
    if (
      [
        'antithrombotic',
        'bloodMedicineTiming',
        'giNsaid',
        'giNsaidTiming',
        'liverDisease',
        'kidneyDisease',
      ].includes(q.key)
    )
      return 'bleedingPatterns'
  }
  if (symptom === 'raynaud') {
    if (['duration', 'otherStart'].includes(q.key)) return 'rayHistory'
    if (['surfaceJoint', 'surfaceJointDetail', 'connectiveTiming'].includes(q.key))
      return 'skinTightness'
  }
  if (surfacePaths.includes(symptom)) {
    if (q.key === 'duration' || q.key === 'otherStart')
      return symptom === 'skinChanges' ? 'skinHistory' : 'oralHistory'
    if (['dyspNow', 'mouthSwelling'].includes(q.key)) return 'skinAirway'
    if (['salivaBlocked', 'noDrinksNow'].includes(q.key)) return 'oralSwallow'
    if (['immuneHistory', 'immuneDetails'].includes(q.key)) return 'oralIntake'
  }
  if (musclePaths.includes(symptom)) {
    if (q.key === 'duration') return 'muscleHistory'
    if (q.key === 'dyspNow') return 'muscleBreathing'
    if (q.key === 'lessUrine') return 'muscleKidney'
    if (
      [
        'suddenFace',
        'suddenSide',
        'suddenSpeech',
        'neuroTiming',
        'newUnsteady',
        'doubleVision',
      ].includes(q.key)
    )
      return 'suddenDeficit'
  }
  if (symptom === 'backPain') {
    if (q.key === 'duration') return 'backHistory'
    if (q.key === 'activeCancer') return 'spinalCompression'
  }
  if (jointPaths.includes(symptom) && q.key === 'duration') return 'jointHistory'
  if (symptom === 'syncope' && q.key === 'duration') return 'syncope'
  // The optional map cites a worked history example, independent of the pathway.
  if (q.section === 'anatomy') return symptom === 'chest' || symptom === 'pleuritic' ? 'msd' : q.ref
  if (metabolicPaths.includes(symptom)) {
    if (q.key === 'diabetes') return 'diabetesSaudi'
    if (q.key === 'giPain' || (q.key === 'giVomit' && symptom !== 'urinaryFrequency'))
      return 'metabolicDanger'
    if (
      symptom !== 'urinaryFrequency' &&
      ['voidFrequency', 'voidDailyAmount', 'voidEstimate'].includes(q.key)
    )
      return 'outputHistory'
  }
  if (waterPaths.includes(symptom)) {
    if (['weightLoss', 'weightLossDetail'].includes(q.key)) return 'lossHistory'
    if (['giAlertness', 'giBreathing', 'standingDizzy', 'lessUrine'].includes(q.key)) return 'fluidLoss'
    if (
      [
        'pregnancy',
        'kidneyDisease',
        'voidNightChange',
        'voidNightPattern',
        'nightVoids',
        'usualNightVoids',
      ].includes(q.key)
    )
      return 'waterBalance'
    if (q.key === 'duration' || q.key === 'waterStart')
      return symptom === 'polydipsia' ? 'thirstHistory' : 'outputHistory'
    if (q.section === 'urinary' && q.symptom !== 'polyuria') return 'outputHistory'
  }
  if (symptom === 'weightGain' || symptom === 'weightLoss') {
    if (['giAlertness', 'giBreathing'].includes(q.key)) return 'fluidLoss'
    if (symptom === 'weightGain') {
      if (['oedemaNow', 'dyspNow'].includes(q.key)) return 'oedemaNhs'
      if (q.scope === 'complaint' || q.key === 'kidneyDisease') return 'gainHistory'
    }
    if (['duration', 'giFever', 'nightSweats', 'swallowTrouble'].includes(q.key)) return 'lossHistory'
  }
  if (urinaryPaths.includes(symptom)) {
    if (q.key === 'duration') return 'dysuriaHistory'
    if (q.key === 'pregnancy') return 'urinaryPregnancyHistory'
    if (['giFever', 'giChills', 'giVomit'].includes(q.key)) return 'bladderHistory'
    if (['giNausea', 'lastUrine', 'kidneyDisease'].includes(q.key)) return 'renalAssessment'
    if (q.key === 'noUrineNow') return 'retentionEmergency'
    if (q.key === 'severeAbd') return 'stomach'
    if (q.key === 'giAlertness') return 'fluidLoss'
  }
  if (dizzyPaths.includes(symptom)) {
    if (['giHeadache', 'giHeadTiming', 'giNausea', 'giVomit', 'loss'].includes(q.key))
      return 'dizzyHistory'
    if (q.key === 'giFever') return 'vertigoAdvice'
    if (q.key === 'duration') return 'dizzyTiming'
  }
  if (symptom === 'abdomen') {
    if (['giFever', 'giChills', 'temperatureCourse'].includes(q.key)) return 'rightPain'
    if (
      [
        'painStart',
        'abdQuality',
        'sudden',
        'course',
        'frequency',
        'giDrugTiming',
        'giNausea',
        'peak',
        'worse',
        'duration',
      ].includes(q.key)
    )
      return 'painReview'
    if (['relief', 'pleuritic'].includes(q.key)) return 'abdomen'
    if (['meals', 'position', 'movement'].includes(q.key)) return 'centralPain'
    return q.ref
  }
  if (
    symptom === 'jaundice' &&
    [
      'duration',
      'giNausea',
      'giVomit',
      'vomitFrequency',
      'giPain',
      'giPainTiming',
      'giFever',
      'giAlertness',
      'giDrugTiming',
      'weightLoss',
      'weightLossDetail',
      'giOperation',
      'giOperationDetails',
      'giAlcohol',
      'liverDisease',
    ].includes(q.key)
  )
    return 'yellowHistory'
  if (symptom === 'heartburn') {
    if (
      [
        'duration',
        'weightLoss',
        'weightLossDetail',
        'giDrugTiming',
        'swallowPain',
        'swallowTrouble',
      ].includes(q.key)
    )
      return 'burnOverlap'
  }
  if (symptom === 'dysphagia' || symptom === 'odynophagia') {
    if (['duration', 'weightLoss', 'weightLossDetail', 'giFever', 'giDrugTiming'].includes(q.key))
      return symptom === 'dysphagia' ? 'swallowReview' : 'painfulSwallow'
  }
  if (symptom === 'distension') {
    if (
      [
        'duration',
        'giOperation',
        'giOperationDetails',
        'giDrugTiming',
        'weightLoss',
        'weightLossDetail',
      ].includes(q.key)
    )
      return 'bloatingReview'
    if (
      ['giPain', 'giVomit', 'giFever', 'noGasNow', 'noStoolNow', 'giLoose', 'giLooseCourse'].includes(
        q.key,
      )
    )
      return 'bloatingNhs'
    if (['looseImpact', 'loosePainRelation'].includes(q.key)) return 'gasSymptoms'
  }
  if (symptom === 'constipation' || symptom === 'bowelHabit') {
    if (
      [
        'weightLoss',
        'weightLossDetail',
        'looseWeight',
        'giOperation',
        'giOperationDetails',
        'stoolsWeek',
        'familyBowelCancer',
      ].includes(q.key)
    )
      return 'bowelRoutine'
    if (['stoolIron', 'ironTiming', 'giFever'].includes(q.key)) return 'constipationNiddk'
    if (
      [
        'looseImpact',
        'loosePainRelation',
        'looseControl',
        'looseUrgency',
        'stoolMucus',
        'looseTriggers',
      ].includes(q.key)
    )
      return 'habitHistory'
    if (
      [
        'usualFrequency',
        'usualForm',
        'looseOnset',
        'looseTenesmus',
        'giLoose',
        'giLooseCourse',
      ].includes(q.key)
    )
      return 'bowelSymptoms'
    if (['duration', 'giDrugTiming', 'giPain', 'giVomit'].includes(q.key)) return 'constipationHistory'
  }
  if (symptom === 'diarrhoea') {
    if (['weightLoss', 'weightLossDetail'].includes(q.key)) return 'chronicDiarrhoea'
    if (['feverImmune', 'giFever', 'haemLoss'].includes(q.key)) return 'acuteDiarrhoea'
    if (
      [
        'duration',
        'giOperation',
        'giOperationDetails',
        'knownIbd',
        'stoolMucus',
        'giDrugTiming',
        'giPain',
      ].includes(q.key)
    )
      return 'looseHistory'
    if (['lastUrine', 'fluidIntake'].includes(q.key)) return 'fluidLoss'
  }
  if (symptom === 'melaena' || symptom === 'rectalBleeding') {
    if (['weightLoss', 'haemWeak', 'giLoose', 'giLooseCourse', 'giPain'].includes(q.key))
      return 'stoolNhs'
    if (['duration', 'giFever'].includes(q.key)) return 'lowerBleeding'
    if (
      [
        'antithrombotic',
        'bloodMedicineTiming',
        'liverDisease',
        'bleedingTendency',
        'haemSkin',
        'haemFaint',
      ].includes(q.key)
    )
      return 'giBleeding'
  }
  if (symptom === 'haematemesis') {
    if (
      [
        'duration',
        'lessUrine',
        'liverDisease',
        'bleedingTendency',
        'bloodBefore',
        'bloodPriorCourse',
      ].includes(q.key)
    )
      return 'giBleeding'
    if (['antithrombotic', 'bloodMedicineTiming'].includes(q.key)) return 'upperBleeding'
    if (['giAlertness', 'giBreathing', 'giPain', 'abdNow'].includes(q.key)) return 'vomitingBlood'
  }
  if (symptom === 'nausea' || symptom === 'vomiting') {
    if (['duration', 'pregnancy', 'liverDisease', 'kidneyDisease'].includes(q.key)) return 'emesis'
    if (q.key === 'vomitBlood') return 'vomitNhs'
  }
  if (symptom === 'snoring' || symptom === 'sleepBreathing') {
    if (['duration', 'respOnset', 'sleepPosition'].includes(q.key)) return 'snoringHistory'
    if (['swelling', 'lungDisease', 'lungDetails'].includes(q.key)) return 'sleepOverlap'
    if (['heartFailure', 'knownRhythm', 'rhythmDetails', 'sleepApnoea', 'hypertension'].includes(q.key))
      return 'sleepHistory'
    if (q.key === 'wheeze') return 'wheezing'
  }
  if (
    symptom === 'wheeze' &&
    [
      'duration',
      'respOnset',
      'heartFailure',
      'cough',
      'fever',
      'nightSweats',
      'weightLoss',
      'airIrritant',
      'airTiming',
    ].includes(q.key)
  )
    return 'wheezing'
  if (symptom === 'pleuritic') {
    if (
      [
        'duration',
        'pleuritic',
        'legSymptoms',
        'bloodLegPattern',
        'activeCancer',
        'nightSweats',
        'weightLoss',
        'cough',
        'fever',
        'breathingBaseline',
        'respImpact',
      ].includes(q.key)
    )
      return 'pleuriticHistory'
    if (q.key === 'wheeze') return 'wheezing'
  }
  if (symptom === 'sputum' || symptom === 'haemoptysis') {
    if (q.key === 'vomitBlood') return 'vomitingBlood'
    if (['activeCancer', 'heartFailure'].includes(q.key)) return 'bloodHistory'
    if (['cough', 'fever', 'duration', 'respOnset'].includes(q.key))
      return symptom === 'haemoptysis' ? 'bloodHistory' : 'cough'
  }
  if (symptom === 'cyanosis' && ['duration', 'heartFailure'].includes(q.key)) return 'blueGrey'
  if (symptom === 'claudication' || symptom === 'exercise') {
    if (q.key === 'duration') return symptom === 'claudication' ? 'limbReview' : 'fatigue'
    if (q.key === 'kidneyDisease') return 'limbReview'
    if (q.key === 'heartFailure') return 'chronicHF'
  }
  if (q.key === 'activeCancer' && ['dyspnoea', 'orthopnoea'].includes(symptom)) return 'dyspnoea'
  if (q.key === 'kidneyDisease' && symptom === 'orthopnoea') return 'heartNhs'
  if (q.key === 'heartFailure') {
    if (symptom === 'syncope') return 'blackouts'
    if (symptom === 'palpitations') return 'palpitations'
    return symptom === 'oedema' ? 'oedema' : 'dyspnoea'
  }
  if (!q.also?.includes(symptom)) return q.ref
  if (q.key === 'blood' && ['orthopnoea', 'dyspnoea'].includes(symptom)) return 'breathing'
  if (symptom === 'oedema' && ['blood', 'duration'].includes(q.key)) return 'oedema'
  if (symptom === 'orthopnoea' && ['duration', 'cough', 'productive', 'swelling'].includes(q.key))
    return 'dyspnoea'
  if (q.ref === 'practice' || q.symptom === 'orthopnoea') return q.ref
  if (
    symptom === 'palpitations' &&
    q.section === 'urgent' &&
    (q.ref === 'syncope' || q.key === 'episodeExercise')
  )
    return 'palpitations'
  if (symptom === 'cough' || symptom === 'dyspnoea' || symptom === 'fever' || symptom === 'headache')
    return symptom
  return q.ref
}
