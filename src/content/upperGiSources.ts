import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-14'
export const upperGiSources = {
  burnHistory: {
    publisher: 'Mayo Clinic',
    title: 'Heartburn – Symptoms and causes',
    date: '2025-09-20',
    accessed,
    url: 'https://www.mayoclinic.org/diseases-conditions/heartburn/symptoms-causes/syc-20373223',
    part: 'Overview, Symptoms, When to see a doctor and Risk factors',
    setting:
      'US public information. Symptom patterns and daily impact only. No diagnosis from timing or relief.',
    rationale: L(
      'Ask about timing, meals, posture, night waking and taste. Check for chest pressure, spread, breathing difficulty and changes in swallowing or weight.',
      'اسأل عن التوقيت والوجبات ووضعية الجسم والاستيقاظ ليلًا والطعم. تحقّق من الضغط في الصدر وانتشار الألم وصعوبة التنفس وتغيّر البلع أو الوزن.',
    ),
  },
  burnOverlap: {
    publisher: 'National Institute of Diabetes and Digestive and Kidney Diseases',
    title: 'Symptoms & Causes of GER & GERD',
    date: '2020-07',
    accessed,
    url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/symptoms-causes',
    part: 'What are the symptoms of GER and GERD? and What causes GER and GERD?',
    setting:
      'Older US public guidance for adults. Uses symptom descriptions and associated concerns without assigning a cause.',
    rationale: L(
      'Ask separately about burning, material returning to the mouth, pain, difficulty swallowing and appetite. Clarify continuing vomiting, possible bleeding and weight loss.',
      'اسأل بشكل منفصل عن الحرقة ورجوع المحتوى إلى الفم والألم وصعوبة البلع والشهية. استوضح استمرار القيء واحتمال النزف ونقص الوزن.',
    ),
  },
  chestEmergency: {
    publisher: 'NHS',
    title: 'Heart attack',
    date: '2026-03-31',
    accessed,
    url: 'https://www.nhs.uk/conditions/heart-attack/',
    part: 'Symptoms of a heart attack, Immediate action required and Urgent advice',
    setting:
      'UK public guidance. Chest burning prompts review even if described as indigestion. No classification by cause.',
    rationale: L(
      'Chest burning can accompany serious illness. Check pain, spread, sweating, nausea and breathlessness independently of any relation to meals.',
      'قد تصاحب حرقة الصدر مرضًا خطيرًا. تحقّق من الألم وانتشاره والتعرّق والغثيان وضيق النفس بصرف النظر عن العلاقة بالوجبات.',
    ),
  },
  upperSaudi: {
    publisher: 'Saudi Ministry of Health',
    title: 'عسر الهضم الوظيفي (Functional dyspepsia)',
    date: '15 محرم 1447 هـ (page modification)',
    accessed,
    url: 'https://www.moh.gov.sa/healthawareness/educationalcontent/diseases/gastroenterology/pages/functional-dyspepsia.aspx',
    part: 'الأعراض and متى يجب رؤية الطبيب',
    setting:
      'Saudi Arabic public education on dyspepsia. Used for vocabulary and accompanying concerns only. No local emergency protocol.',
    rationale: L(
      'Clarify whether burning is in the chest or abdomen. Ask about swallowing, chest symptoms, breathlessness, persistent vomiting, bleeding and weight.',
      'استوضح موضع الحرقة في الصدر أو البطن. اسأل عن البلع وأعراض الصدر وضيق النفس واستمرار القيء والنزف والوزن.',
    ),
  },
  swallowHistory: {
    publisher: 'MSD Manual Professional',
    title: 'Dysphagia',
    date: '2026-02',
    accessed,
    url: 'https://www.msdmanuals.com/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/dysphagia',
    part: 'Opening, Etiology, Evaluation including History, Red flags and Interpretation of findings',
    setting: 'Adult clinical history. A perceived site cannot establish where a problem lies.',
    rationale: L(
      'Clarify initiation, sticking, solids, liquids and the course. Drooling, inability to swallow and new neurological changes need immediate attention.',
      'استوضح بدء البلع والإحساس بالتعلّق والمواد الصلبة والسوائل ومسار الأعراض. سيلان اللعاب وتعذّر البلع والتغيّرات العصبية الجديدة تستدعي الانتباه الفوري.',
    ),
  },
  swallowReview: {
    publisher: 'American Family Physician',
    title: 'Dysphagia: Evaluation and Collaborative Management',
    date: '2021-01-15',
    accessed,
    url: 'https://www.aafp.org/afp/2021/0115/p97',
    part: '103(2), 97–106. Initial Evaluation, Table 3, Symptoms and History, Risk Assessment',
    setting:
      'US review of adult symptoms. Interview adaptations only. No tests, age cutoffs or causal interpretation.',
    rationale: L(
      'Ask about intermittent or progressive symptoms, chewing, medicines, impact on meals, pain, fever, weight loss and bleeding. Check severe or rapidly changing symptoms promptly.',
      'اسأل عن تقطّع الأعراض أو تفاقمها والمضغ والأدوية وأثر الأعراض على الوجبات والألم والحمّى ونقص الوزن والنزف. استوضح سريعًا أي أعراض شديدة أو سريعة التغيّر.',
    ),
  },
  swallowNhs: {
    publisher: 'NHS',
    title: 'Dysphagia (swallowing problems)',
    date: '2026-10-26',
    accessed,
    url: 'https://www.nhs.uk/symptoms/swallowing-problems-dysphagia/',
    part: 'Symptoms, Causes, When and where to get medical help, Treatments',
    setting: 'UK public guidance. Adult history and urgent symptom review only.',
    rationale: L(
      'Clarify cough, choking, voice changes and breathing with intake, return of food and repeated chest infections. These reports cannot identify where food went.',
      'استوضح السعال والشرقة وتغيّر الصوت والتنفس مع الأكل أو الشرب ورجوع الطعام والتهابات الصدر المتكررة. لا تحدّد الإفادة مسار الطعام.',
    ),
  },
  swallowAirway: {
    publisher: 'NHS',
    title: 'Sore throat',
    date: '2024-04-08',
    accessed,
    url: 'https://www.nhs.uk/symptoms/sore-throat/',
    part: 'Immediate action required and Sore throat symptoms',
    setting:
      'UK public advice for sore throat. Emergency features extended to adult swallowing histories.',
    rationale: L(
      'Check inability to swallow, drooling, high-pitched breathing and rapid deterioration immediately. Do not ask for a demonstration.',
      'استوضح فورًا تعذّر البلع وسيلان اللعاب وصوت التنفس الحاد والتدهور السريع. لا تطلب تجربة البلع.',
    ),
  },
  suddenNeuro: {
    publisher: 'NHS',
    title: 'Symptoms of a stroke',
    date: '2024-09-12',
    accessed,
    url: 'https://www.nhs.uk/conditions/stroke/symptoms/',
    part: 'Check for signs of a stroke, Other symptoms of a stroke, Immediate action required',
    setting:
      'UK public guidance. Selected sudden changes only. Timing is clarified manually. No diagnostic screen.',
    rationale: L(
      'Sudden facial weakness, one-sided weakness or numbness and changes in speech may need emergency help even after they stop. Clarify time of onset.',
      'قد يستدعي ارتخاء الوجه المفاجئ أو الضعف أو الخدر المفاجئ في جهة واحدة أو تغيّر الكلام مساعدة طارئة حتى بعد زوال الأعراض. استوضح وقت البداية.',
    ),
  },
  painfulSwallow: {
    publisher: 'MedlinePlus Medical Encyclopedia',
    title: 'Painful swallowing',
    date: '2025-07-22',
    accessed,
    url: 'https://medlineplus.gov/ency/article/003116.htm',
    part: 'Opening, Considerations, Causes, Home Care (temperature), When to Contact a Medical Professional, What to Expect at Your Office Visit',
    setting:
      'US public information. Pain description and interview topics. Rating scales and review priorities are local adaptations.',
    rationale: L(
      'Ask about pain separately from difficulty, including site, course, food, liquids, oral symptoms and irritants. Clarify breathlessness, light-headedness, stool changes and weight loss.',
      'اسأل عن الألم بمعزل عن الصعوبة، وعن مكانه ومساره والطعام والسوائل وأعراض الفم والمهيّجات. استوضح ضيق النفس والدوخة وتغيّر البراز ونقص الوزن.',
    ),
  },
  pillHistory: {
    publisher: 'Mayo Clinic',
    title: 'Esophagitis – Symptoms and causes',
    date: '2024-10-29',
    accessed,
    url: 'https://www.mayoclinic.org/diseases-conditions/esophagitis/symptoms-causes/syc-20361224',
    part: 'Symptoms, When to see a doctor, Causes and Risk factors including medicine-related and infectious esophagitis',
    setting:
      'US public information. Adult symptom, medication and immune history only. Exposure does not establish a cause.',
    rationale: L(
      'Ask about intake, tablet timing, water, posture and immune history. Check food that still feels stuck, mouth or throat pain on eating, chest symptoms and breathing urgently.',
      'اسأل عن الأكل والشرب وتوقيت الحبوب والماء ووضعية الجسم وتاريخ المناعة. استوضح عاجلًا استمرار إحساس تعلّق الطعام وألم الفم أو الحلق عند الأكل وأعراض الصدر والتنفّس.',
    ),
  },
  oralChanges: {
    publisher: 'NHS',
    title: 'Oral thrush (mouth thrush)',
    date: '2026-10-09',
    accessed,
    url: 'https://www.nhs.uk/conditions/oral-thrush-mouth-thrush/',
    part: 'Symptoms of oral thrush, Adults',
    setting:
      'UK descriptions of adult oral symptoms only. No inference of infection or examination findings.',
    rationale: L(
      'Ask what the person noticed about mouth pain, patches and taste. Record the account without inferring a cause.',
      'اسأل عمّا لاحظه الشخص من ألم في الفم أو بقع أو تغيّر التذوّق. سجّل الإفادة من دون استنتاج السبب.',
    ),
  },
} satisfies Record<string, Citation>
