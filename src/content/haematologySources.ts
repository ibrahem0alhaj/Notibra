import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-20'
const handbook = {
  publisher: 'Vanderbilt University Medical Center, Internal Medicine Housestaff Handbook',
  accessed,
  setting:
    'Archived adult teaching chapter. Escalation prompts are conservative adaptations for supervised practice.',
}
const book =
  'https://github.com/vanderbilt-internal-medicine/vanderbilt-internal-medicine.github.io/blob/d0f0108757c7cef37db2203c373495316b8652ee/docs/'
const hpo = {
  publisher: 'Human Phenotype Ontology project',
  title: 'Human Phenotype Ontology',
  accessed,
  date: 'release 2026-12-09',
  url: 'https://github.com/obophenotype/human-phenotype-ontology/blob/c4d36cbb9e567363432f784ae04ef71436c1d9f9/hp.obo',
  setting:
    'Definitions adapted to adult descriptions. No diagnostic cutoffs, score or urgency criteria.',
}

export const haematologySources = {
  infectionPattern: {
    ...hpo,
    part: 'HP:0002719 Recurrent infections, HP:0031796 Recurrent and HP:0025303 Episodic, definitions and comment',
    rationale: L(
      'Clarify how many bouts occurred, their duration, timing and whether symptoms cleared in between. Repeated symptoms do not prove separate infections.',
      'استوضح عدد النوبات ومدّتها وتوقيتها وهل زالت الأعراض بينها. تكرّر الأعراض لا يثبت حدوث عدوى منفصلة في كل مرّة.',
    ),
  },
  infectionSites: {
    ...hpo,
    part: 'Definitions of recurrent infections involving the respiratory tract (HP:0002205), skin (HP:0001581), urinary tract (HP:0000010) and gastrointestinal tract (HP:0004798)',
    rationale: L(
      'Compare sites across episodes. Clarify symptoms in each area before accepting a reported site as the source of an infection.',
      'قارن المواضع بين النوبات واستوضح أعراض كل منطقة قبل اعتبار الموضع المذكور مصدرًا للعدوى.',
    ),
  },
  infectionCourse: {
    ...hpo,
    part: 'HP:0032101 Unusual infection (definition and comment), HP:0031035 Chronic infection and HP:0032169 Severe infection',
    rationale: L(
      'Clarify persistence, severity, response to previous treatment and any unusual site or organism reported by a clinician. These observations alone cannot establish an immune disorder.',
      'استوضح استمرار العدوى وشدّتها والاستجابة للعلاج السابق وأي موضع أو ميكروب وصفه الطبيب بأنه غير معتاد. لا تكفي هذه الملاحظات لإثبات اضطراب مناعي.',
    ),
  },
  infectionAcuity: {
    ...handbook,
    title: 'Sepsis',
    date: 'chapter revision 2024-05-15',
    url: book + 'critical-care/critical-care-sepsis.md',
    part: 'Definitions, Evaluation (early identification) and Management (early intervention)',
    rationale: L(
      'Ask immediately about worsening illness, changes in breathing or alertness and temperature. Serious infection may progress quickly. Symptoms alone cannot establish sepsis.',
      'اسأل فورًا عن تدهور الحالة وتغيّر التنفّس أو الوعي والحرارة. قد تتفاقم العدوى الخطيرة بسرعة. لا تكفي الأعراض لتشخيص الإنتان.',
    ),
  },
  infectionCare: {
    ...handbook,
    title: 'Sepsis',
    date: 'chapter revision 2024-05-15',
    url: book + 'critical-care/critical-care-sepsis.md',
    part: 'Evaluation (source and devices) and Management (risk factors, recent antibiotics and hospitalisation)',
    rationale: L(
      'Clarify previous hospital care, tests, medicines, response and any devices in place. Recalled results need verification. Timing alone cannot establish where an infection began.',
      'استوضح الرعاية السابقة بالمستشفى والفحوصات والأدوية والاستجابة وأي أجهزة كانت موجودة. تحتاج النتائج المذكورة إلى تحقّق ولا يحدّد التوقيت وحده مصدر العدوى.',
    ),
  },
  infectionTreatment: {
    ...handbook,
    title: 'Neutropenia & Neutropenic Fever',
    date: 'chapter revision 2024-05-16',
    url: book + 'hematology-oncology/hematologyoncology-neutropenia-and-neutropenic-fever.md',
    part: 'Background (drug-associated causes) and Neutropenic Fever, Definition',
    setting:
      'Archived adult teaching. Extending immediate review to feeling unwell with possible immune suppression is a precaution. No laboratory criteria or temperature threshold applied.',
    rationale: L(
      'Some cancer treatments and other medicines can lower infection defences. New illness can be serious. Clarify treatment and timing without assuming a low blood count or waiting for a reading.',
      'قد تُضعف بعض علاجات السرطان وأدوية أخرى مقاومة العدوى. قد يكون التوعّك حديث العهد خطيرًا. استوضح العلاج وتوقيته دون افتراض انخفاض تعداد الدم أو انتظار قياس الحرارة.',
    ),
  },
  lossSystemic: {
    ...handbook,
    title: 'Lymphoma',
    date: 'chapter revision 2024-05-16',
    url: book + 'hematology-oncology/hematologyoncology-lymphoma.md',
    part: 'Background and General Evaluation (history)',
    rationale: L(
      'Clarify weight loss, fever, drenching night sweats and possible gland swelling. Ask whether they overlapped. A lump or this combination alone cannot establish lymphoma.',
      'استوضح نقص الوزن والحمّى والتعرّق الليلي الغزير واحتمال تورّم العقد اللمفاوية. اسأل عن تزامنها. لا تكفي كتلة أو مجموعة الأعراض هذه لتشخيص اللمفومة.',
    ),
  },
  lossDigestive: {
    ...handbook,
    title: 'Peptic Ulcer Disease',
    date: 'chapter revision 2022-06-13',
    url: book + 'gastroenterology/gastroenterology-peptic-ulcer-disease.md',
    part: 'Presentation, alarm features',
    rationale: L(
      'Ask about unintended loss, progressive difficulty swallowing, persistent vomiting, early fullness and upper digestive tract cancers in the family. These features warrant assessment without assuming a particular cause.',
      'اسأل عن نقص الوزن دون قصد وتفاقم صعوبة البلع واستمرار القيء والشبع المبكّر وسرطانات الجهاز الهضمي العلوي في العائلة. تستدعي هذه الأعراض تقييمًا دون افتراض سبب محدّد.',
    ),
  },
  lossFullness: {
    ...handbook,
    title: 'Myeloproliferative Neoplasms (MPNs)',
    date: 'chapter revision 2024-05-16',
    url: book + 'hematology-oncology/hematologyoncology-myeloproliferative-neoplasms.md',
    part: 'Chronic Myeloid Leukemia, Background, chronic phase',
    rationale: L(
      'Weight loss, fatigue and early fullness can occur together in blood disorders. Ask how much can be eaten and when fullness began. A feeling of fullness cannot establish an enlarged spleen.',
      'قد يجتمع نقص الوزن والإرهاق والشبع المبكّر في أمراض الدم. اسأل عن كمية الطعام الممكن تناولها ووقت بدء الشبع المبكّر. لا يثبت الشعور بالامتلاء تضخّم الطحال.',
    ),
  },
  boneSymptoms: {
    ...handbook,
    title: 'Plasma Cell Dyscrasias',
    date: 'chapter revision 2024-05-16',
    url: book + 'hematology-oncology/hematologyoncology-plasma-cell-dyscrasias.md',
    part: 'Background, complications and symptoms table',
    rationale: L(
      'Some blood disorders can cause bone pain, weight loss and susceptibility to infections. Ask where the pain seems to be and how it has changed. Its origin remains uncertain.',
      'قد تصاحب بعض أمراض الدم آلام العظام ونقص الوزن وزيادة القابلية للعدوى. اسأل عن موضع الألم كما يشعر به المريض وكيف تغيّر. يظلّ مصدر الألم غير مؤكّد.',
    ),
  },
  cancerContext: {
    ...handbook,
    title: 'Pancytopenia',
    date: 'chapter revision 2024-05-16',
    url: book + 'hematology-oncology/hematologyoncology-pancytopenia.md',
    part: 'Evaluation, HPI, medications and PMHx',
    rationale: L(
      'Clarify previous and current cancer, chemotherapy and radiation. Record past treatment once and establish its timing for each complaint without inferring active disease or immune suppression.',
      'استوضح التاريخ السابق والحالي للسرطان والعلاج الكيميائي والإشعاعي. وثّق العلاج السابق مرّة واحدة واستوضح توقيته لكل شكوى دون افتراض نشاط المرض أو ضعف المناعة.',
    ),
  },
  lowOvernight: {
    publisher: 'NHS',
    title: 'Low blood sugar (hypoglycaemia)',
    date: 'last reviewed 2023-08-03',
    part: 'Symptoms of low blood sugar and See a GP if (including night episodes with diabetes)',
    url: 'https://www.nhs.uk/conditions/low-blood-sugar-hypoglycaemia/',
    accessed,
    setting:
      'UK public guidance. Supervisor review extended to any reported low overnight reading. Listed review due 2026-08-03.',
    rationale: L(
      'Sweating may accompany low blood sugar. Ask about a reading already noticed and when it occurred. Neither a symptom nor a recalled value verifies the glucose level now.',
      'قد يرافق التعرّق انخفاض السكّر. استوضح أي قراءة لوحظت سابقًا وتوقيتها. لا يؤكّد العَرَض أو تذكّر قراءة سابقة مستوى السكّر الحالي.',
    ),
  },
  nightHistory: {
    publisher: 'American Academy of Family Physicians',
    title: 'Persistent Night Sweats: Diagnostic Evaluation',
    date: '2020-10-01',
    part: 'Pathophysiology, Medical History (Endocrinologic, Sleep Disorders, Infections, Malignancy and Table 2), Physical Examination and SORT recommendations',
    url: 'https://www.aafp.org/pubs/afp/issues/2020/1001/p427.html',
    accessed,
    setting:
      'Adult primary care history. Adaptations describe change over time without a diagnostic frequency threshold.',
    rationale: L(
      'Clarify bedding, awakenings, impact, hot flushes, medicines and any reported overnight glucose readings. Fever, weight loss or swollen glands warrant closer assessment. Sweats alone do not identify the cause.',
      'استوضح الأغطية والاستيقاظ والأثر اليومي وهبّات الحرارة والأدوية وأي قراءات للسكّر ليلًا. تستدعي الحمّى أو نقص الوزن أو تورّم العقد تقييمًا أدقّ. لا يحدّد التعرّق وحده السبب.',
    ),
  },
  nightAdvice: {
    publisher: 'NHS',
    title: 'Night sweats',
    date: 'last reviewed 2023-11-09',
    part: 'What night sweats are, See a GP if and Causes of night sweats',
    url: 'https://www.nhs.uk/symptoms/night-sweats/',
    accessed,
    setting:
      'UK public guidance adapted for adult history and supervisor review. Listed review due 2026-11-09.',
    rationale: L(
      'Ask separately about soaking, sleep temperature, regular waking and concern. Check for feverishness, cough, diarrhoea and unintended weight loss even if the room was warm.',
      'اسأل بشكل منفصل عن ابتلال الملابس أو الفراش وحرارة الغرفة وتكرّر الاستيقاظ والقلق. استوضح الإحساس بالحمّى والسعال والإسهال ونقص الوزن دون قصد حتى لو كانت الغرفة دافئة.',
    ),
  },
  nodeHistory: {
    publisher: 'American Academy of Family Physicians',
    title: 'Lymphadenopathy: Evaluation and Differential Diagnosis',
    date: 'September 2025, Am Fam Physician 112(3), 286–293',
    part: 'Abstract, introductory differential and SORT table (lymph node assessment)',
    url: 'https://www.aafp.org/afp/2025/0900/lymphadenopathy',
    accessed,
    setting: 'Primary care review, adapted to adult history. Only publicly visible sections used.',
    rationale: L(
      'Ask about sites, size changes, duration and other regions. Multiple areas may suggest systemic illness. A reported lump may have another origin and needs assessment.',
      'استوضح المواضع وتغيّر الحجم والمدّة وتأثّر مناطق أخرى. قد يشير تعدّد المناطق إلى مرض جهازي. قد يكون للكتلة الموصوفة منشأ آخر وتحتاج إلى تقييم.',
    ),
  },
  nodeFeatures: {
    publisher: 'American Academy of Family Physicians',
    title: 'Unexplained Lymphadenopathy: Evaluation and Differential Diagnosis',
    date: '2016-12-01',
    part: 'History, Table 2, Exposures, Associated Symptoms and Physical Examination (Nodal Character and Size)',
    url: 'https://www.aafp.org/pubs/afp/issues/2016/1201/p896.html',
    accessed,
    setting:
      'Primary care review. Adult interview adaptation of historical clues and changes already noticed.',
    rationale: L(
      'Ask about nearby illness, changes in the skin, medicines, vaccination, travel and animal contact. Discuss sensitive exposures privately. Tenderness and timing alone cannot establish a cause.',
      'اسأل عن أي التهاب موضعي وتغيّرات الجلد والأدوية واللقاحات والسفر ومخالطة الحيوانات. ناقش المسائل الحسّاسة على انفراد. لا يكفي الإيلام والتوقيت لتحديد السبب.',
    ),
  },
  nodeReview: {
    publisher: 'NICE',
    title: 'Suspected cancer: recognition and referral (NG12)',
    date: 'updated 2026-04-15, recommendations from 2015',
    part: 'Haematological cancers, adult recommendations 1.10.6 and 1.10.8',
    url: 'https://www.nice.org.uk/guidance/ng12/chapter/recommendations-organised-by-site-of-cancer#haematological-cancers',
    accessed,
    setting:
      'UK adult referral considerations adapted to prompt discussion with a supervisor. Local pathways and age boundaries vary.',
    rationale: L(
      'Unexplained lymph node enlargement warrants review for serious causes including lymphoma. Clarify fever, sweats, breathlessness, itching and weight loss. A symptom report cannot establish the nature of a lump.',
      'يستدعي تضخّم العقد اللمفاوية غير المفسّر تقييم الأسباب الخطيرة ومنها اللمفومة. استوضح الحمّى والتعرّق وضيق النفس والحكّة ونقص الوزن. لا تحدّد الأعراض وحدها طبيعة الكتلة.',
    ),
  },
  swollenGlands: {
    publisher: 'NHS',
    title: 'Swollen glands',
    date: 'last reviewed 2023-09-29',
    part: 'Symptoms of swollen glands, See a GP if, Urgent advice and Causes',
    url: 'https://www.nhs.uk/symptoms/swollen-glands/',
    accessed,
    setting: 'UK public guidance adapted for supervised adult practice. Listed review due 2026-09-29.',
    rationale: L(
      'Check breathing and swallowing immediately. Ask about growth, lack of improvement after a week, hardness, mobility, collarbone sites and night sweats. Earlier concerns also warrant review.',
      'تحقّق من التنفّس والبلع فورًا. اسأل عن ازدياد الحجم وعدم التحسّن بعد أسبوع والصلابة والحركة والمواضع قرب الترقوة والتعرّق الليلي. تستدعي المخاوف التي تظهر قبل ذلك التقييم أيضًا.',
    ),
  },
  infectionRisk: {
    publisher: 'NHS',
    title: 'Sepsis',
    date: 'last reviewed 2026-05-14',
    part: 'Symptoms of sepsis in adults, urgent advice and Causes of sepsis (Who’s at risk of getting sepsis)',
    url: 'https://www.nhs.uk/conditions/sepsis/',
    accessed,
    setting:
      'UK public information, adapted to adult histories of reduced immunity. No sepsis screening score.',
    rationale: L(
      'Reduced immunity increases the risk of serious infection. Check when it applied and clarify current feverishness, breathing and reported temperatures. Feeling feverish does not establish a measured fever.',
      'يزيد ضعف المناعة من خطر العدوى الخطيرة. استوضح توقيته والإحساس بالحمّى حاليًا وحالة التنفّس وقراءات الحرارة المذكورة. لا يثبت الإحساس بالحمّى ارتفاع الحرارة بالقياس.',
    ),
  },
  pallorHistory: {
    ...hpo,
    part: 'HP:0000980 Pallor and HP:0001017 Anemic pallor, definitions. HP:0033402 Digital ischemia, definition and manifestations',
    rationale: L(
      'Ask what looked paler than usual, where, who noticed and whether it returned to baseline. A colour description cannot establish anaemia. Sudden limb symptoms need separate assessment.',
      'استوضح ما بدا أشحب من المعتاد وموضعه ومن لاحظه وهل عاد اللون إلى طبيعته. لا يثبت وصف اللون فقر الدم. تستلزم الأعراض المفاجئة في الأطراف تقييمًا منفصلًا.',
    ),
  },
  pallorSites: {
    publisher: 'OpenStax, Rice University',
    title: 'Assess and Analyze the Impact of Nutrition on the Gastrointestinal System',
    date: 'repository revision 2026-05-05',
    accessed,
    url: 'https://github.com/openstax/osbooks-nursing-external-bundle/blob/128c6c3e0ee66850bd8cbb3aa02be736f10db74e/modules/m00076/index.cnxml',
    part: 'Assessment of the Normal Gastrointestinal System, table-00003, and Nutritional Deficiencies Related to Abnormal Assessment Findings in the Gastrointestinal System, table-00004 (Eyes rows)',
    setting: 'Nursing physical assessment adapted to adult accounts of changes already seen.',
    rationale: L(
      'Ask about an appearance already noticed inside the eyelids. Document uncertainty and dietary history. The report cannot substitute for examination or identify a particular deficiency.',
      'استوضح أي تغيّر لوحظ سابقًا داخل الجفون. وثّق عدم اليقين والتاريخ الغذائي. لا تغني الإفادة عن الفحص ولا تحدّد نقص عنصر غذائي بعينه.',
    ),
  },
  energyHistory: {
    ...handbook,
    title: 'Fatigue',
    date: 'chapter revision 2024-05-14',
    url: book + 'outpatient-medicine/outpatient-medicine-fatigue.md',
    part: 'Background, Common Etiologies and Evaluation',
    rationale: L(
      'Clarify onset, adaptations to daily life, diet, sleep, mood, stress, recent medicines and previous assessment. Several factors may contribute, including iron deficiency without anaemia.',
      'استوضح البداية والتغييرات في الحياة اليومية والغذاء والنوم والمزاج والضغوط والأدوية الحديثة والتقييم السابق. قد تتعدّد العوامل المساهمة، ومنها نقص الحديد حتى في غياب فقر الدم.',
    ),
  },
  energyPattern: {
    ...hpo,
    part: 'HP:0012378 Fatigue, HP:0012431 Episodic fatigue, HP:0012432 Chronic fatigue, HP:0033236 Cognitive fatigue and HP:0001324 Muscle weakness, definitions and comments',
    rationale: L(
      'Distinguish low energy from loss of muscle strength. Ask about intervals, attention, worsening after mental or physical effort and recovery with rest. No duration or pattern establishes a syndrome.',
      'ميّز نقص الطاقة عن ضعف القوة العضلية. استوضح فترات التحسّن والانتباه وازدياد التعب بعد الجهد الذهني أو البدني والتعافي مع الراحة. لا تكفي المدّة أو النمط لتشخيص متلازمة.',
    ),
  },
  energySleep: {
    ...hpo,
    part: 'HP:0001262 Excessive daytime somnolence, HP:5200292 Non-restorative sleep and HP:0002360 Sleep disturbance, definitions and comment',
    rationale: L(
      'Ask separately about sleep quantity, feeling rested on waking and difficulty staying awake. These experiences may overlap with fatigue.',
      'اسأل بشكل منفصل عن مدّة النوم والشعور بالراحة عند الاستيقاظ وصعوبة البقاء يقظًا. قد تتداخل هذه التجارب مع الإرهاق.',
    ),
  },
  energyThyroid: {
    ...handbook,
    title: 'Hypothyroidism',
    date: 'chapter revision 2024-05-15',
    url: book + 'endocrinology/endocrinology-hypothyroidism.md',
    part: 'Presentation',
    rationale: L(
      'Fatigue, feeling cold and constipation can occur with thyroid disease. Check the timing and previous history without attributing these nonspecific symptoms to a cause.',
      'قد يصاحب الإرهاق والشعور بالبرد والإمساك أمراض الغدة الدرقية. استوضح التوقيت والتاريخ المرضي دون افتراض سبب لهذه الأعراض غير النوعية.',
    ),
  },
  systemicFeatures: {
    ...handbook,
    title: 'Myeloproliferative Neoplasms (MPNs)',
    date: 'chapter revision 2024-05-16',
    url: book + 'hematology-oncology/hematologyoncology-myeloproliferative-neoplasms.md',
    part: 'Primary Myelofibrosis (PMF), Presentation',
    rationale: L(
      'Fatigue, night sweats, fever and weight loss may accompany serious blood disorders. Clarify timing and persistence. These symptoms also occur in other conditions.',
      'قد تصاحب اضطرابات الدم الخطيرة أعراض مثل الإرهاق والتعرّق الليلي والحمّى ونقص الوزن. استوضح توقيت الأعراض واستمرارها، فقد تحدث أيضًا في حالات أخرى.',
    ),
  },
  bloodContext: {
    ...handbook,
    title: 'Pancytopenia',
    date: 'chapter revision 2024-05-16',
    url: book + 'hematology-oncology/hematologyoncology-pancytopenia.md',
    part: 'Framework for differential and Evaluation (HPI, medications, medical and social history)',
    rationale: L(
      'Clarify constitutional symptoms, breathlessness, infections, bleeding and bruising. Ask about medicines, nutrition and absorption. These reports cannot establish a low blood count.',
      'استوضح الأعراض العامة وضيق النفس والعدوى والنزف والكدمات. اسأل عن الأدوية والتغذية والامتصاص. لا تثبت هذه الإفادات انخفاض تعداد خلايا الدم.',
    ),
  },
  anaemiaHistory: {
    ...handbook,
    title: 'Anemia',
    date: 'chapter revision 2024-09-08',
    url: book + 'hematology-oncology/hematologyoncology-anemia.md',
    part: 'Opening acuity assessment, Presentation, Evaluation and RBC Size Framework (normocytic and microcytic causes)',
    rationale: L(
      'Fatigue, pallor and breathlessness with activity can occur in anaemia. Ask about previous results, kidney disease, diet, bleeding and recent medicines. Reported features cannot confirm anaemia or its cause.',
      'قد يصاحب فقر الدم تعب وشحوب وضيق نفس مع الجهد. اسأل عن النتائج السابقة وأمراض الكلى والغذاء والنزف والأدوية الحديثة. لا تؤكّد الأعراض المذكورة فقر الدم أو سببه.',
    ),
  },
  bruiseHistory: {
    ...hpo,
    part: 'HP:0000978 Bruising susceptibility, HP:0007420 Spontaneous hematomas, HP:0000967 Petechiae and HP:0000979 Purpura, definitions and size comments',
    rationale: L(
      'Ask about frequency, size, sites, small spots and preceding knocks. A change in how easily bruises form and a new mark with no recalled explanation are distinct observations.',
      'استوضح تكرار الكدمات وحجمها ومواضعها والبقع الصغيرة وأي اصطدام سابق. ميّز بين سهولة ظهور الكدمات وملاحظة كدمة جديدة دون سبب واضح.',
    ),
  },
  bleedHistory: {
    ...hpo,
    part: 'Definitions of HP:0011889 bleeding with minor or no trauma, HP:0030138 superficial cuts, HP:0000421 epistaxis, HP:0000225 gingival bleeding, HP:0000132 menorrhagia and HP:0011888 transfusion for bleeding',
    rationale: L(
      'Describe where blood appeared, how much, how often and what happened after minor injuries. Ask privately about heavy periods if relevant. Record prior care without assigning a severity grade.',
      'استوضح مواضع ظهور الدم والكمية والتكرار وما حدث بعد الإصابات البسيطة. اسأل على انفراد عن غزارة الدورة إن كان ذلك مناسبًا. وثّق الرعاية السابقة دون تصنيف شدّة النزف.',
    ),
  },
  procedureBleeding: {
    ...hpo,
    part: 'HP:0004846 Prolonged bleeding after surgery, HP:0006298 Prolonged bleeding after dental extraction, HP:0011890 Prolonged bleeding following procedure and HP:0040232 Delayed onset bleeding, definitions',
    rationale: L(
      'Establish whether a procedure took place before asking about bleeding. Separate time to onset, persistence, restarting and any need for further care.',
      'تأكّد أولًا من حدوث الإجراء. ميّز بين توقيت بدء النزف واستمراره وعودته والحاجة إلى رعاية إضافية.',
    ),
  },
  bleedingPatterns: {
    ...handbook,
    date: 'chapter revision 2024-05-16',
    title: 'Bleeding Coagulopathies',
    url: book + 'hematology-oncology/hematologyoncology-bleeding.md',
    part: 'Opening comparison, Qualitative or Quantitative Platelet Defects, Deficiency or Inhibitor of Coagulation Factors and Compromise of Vascular Integrity',
    rationale: L(
      'Compare skin and mucosal symptoms with deeper swelling and bleeding after procedures. Clarify family history, liver and kidney disease and medicine timing. These patterns overlap and cannot establish a cause.',
      'قارن أعراض الجلد والأغشية المخاطية بالتورّم العميق والنزف بعد الإجراءات. استوضح التاريخ العائلي وأمراض الكبد والكلى وتوقيت الأدوية. تتداخل الأنماط ولا تحدّد السبب.',
    ),
  },
  bloodChanges: {
    ...handbook,
    title: 'Acute Leukemia',
    date: 'chapter revision 2024-05-16',
    url: book + 'hematology-oncology/hematologyoncology-leukemia.md',
    part: 'Presentation and Management (early consultation)',
    rationale: L(
      'Bruising, gum or nose bleeding, fever, fatigue and recurrent infection may accompany serious blood disorders. Each has many possible explanations.',
      'قد ترافق الكدمات ونزف اللثة أو الأنف والحمّى والتعب وتكرار العدوى اضطرابات دموية خطيرة. ولكلّ عرض تفسيرات محتملة عديدة.',
    ),
  },
  acuteBleeding: {
    ...handbook,
    title: 'Anemia',
    date: 'chapter revision 2024-09-08',
    url: book + 'hematology-oncology/hematologyoncology-anemia.md',
    part: 'Opening acuity assessment and Presentation',
    rationale: L(
      'Clarify rapid changes, pallor, alertness, procedures and blood thinner use. These observations alone cannot establish anaemia or measure blood loss.',
      'استوضح التغيّرات السريعة والشحوب ومستوى الوعي والإجراءات الطبية واستعمال مميّعات الدم. لا تثبت هذه الملاحظات وحدها وجود فقر دم ولا تحدّد كمية الدم المفقودة.',
    ),
  },
  perfusionChanges: {
    ...handbook,
    title: 'Definition of Shock',
    date: 'chapter revision 2024-05-15',
    url: book + 'critical-care/critical-care-shock-definition.md',
    part: 'Subtypes (hypovolemic) and Signs (cutaneous and neurologic)',
    rationale: L(
      'Cold or clammy skin and new confusion can accompany inadequate circulation. Ask about changes noticed during this episode without inferring an examination finding.',
      'قد تصاحب برودة الجلد أو تعرّقه والتشوّش الجديد ضعف التروية. اسأل عن التغيّرات الملحوظة خلال هذه النوبة دون استنتاج نتائج للفحص السريري.',
    ),
  },
  bloodLoss: {
    ...handbook,
    title: 'Management of Shock',
    date: 'chapter revision 2024-05-15',
    url: book + 'critical-care/critical-care-shock-mgmt.md',
    part: 'Hypovolemic Shock, Background and Management (Hemorrhagic)',
    rationale: L(
      'Major blood loss can compromise circulation. Bleeding can be concealed in deep tissues. Seek emergency help for severe or uncontrolled bleeding without waiting for a volume estimate.',
      'قد يؤثّر فقد الدم الشديد في الدورة الدموية، وقد يكون النزف خفيًا في الأنسجة العميقة. اطلب مساعدة الطوارئ عند النزف الشديد أو المتواصل دون انتظار تقدير الكمية.',
    ),
  },
  bloodFaint: {
    ...handbook,
    title: 'Syncope',
    date: 'chapter revision 2024-07-01',
    url: book + 'cardiology/cardiology-syncope.md',
    part: 'Background and Classification, Orthostatic (volume depletion)',
    rationale: L(
      'Ask about faintness and loss of consciousness separately. Blood loss can contribute to collapse, but the history alone cannot explain a blackout.',
      'اسأل بشكل منفصل عن الشعور بقرب الإغماء وفقدان الوعي. قد يسهم فقد الدم في الإغماء، ولا تكفي القصة وحدها لتحديد السبب.',
    ),
  },
} satisfies Record<string, Citation>
