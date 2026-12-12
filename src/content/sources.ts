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
const accessed = '2026-12-12'
const nice = {
  publisher: 'NICE',
  title: 'Recent-onset chest pain of suspected cardiac origin: assessment and diagnosis (CG95)',
  date: '2016-11-30',
  url: 'https://www.nice.org.uk/guidance/cg95/chapter/Recommendations',
  accessed,
}
export const sources: Record<Exclude<Source, 'practice'>, Citation> = {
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
    accessed,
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
    accessed,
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
    part: 'Evaluation of Fever – History, Red flags',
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
    part: '1.3.2, 1.3.3.1–4',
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
    ? L(
        'Document the reported history in the patient’s own context. Unreviewed practice prompt.',
        'وثّق القصة حسب ظروف المريض. سؤال تدريبي غير مُراجَع.',
      )
    : sources[ref].rationale
}
export const is = (key: string, value: boolean | string = true): Predicate => ({ op: 'eq', key, value })
const alert = (id: string, when: Predicate, ref: Source, en: string, ar: string): Rule => ({
  id,
  when,
  refs: [ref],
  version,
  effect: 'alert',
  priority: 'critical',
  review: 'draft',
  reason: L(en, ar),
})
export const chestAlerts = [
  alert(
    'ongoing',
    is('now'),
    'acute',
    'Ongoing chest pain needs prompt assessment for serious causes.',
    'ألم الصدر المستمر يحتاج إلى تقييم عاجل للأسباب الخطيرة.',
  ),
  alert(
    'duration',
    is('prolonged'),
    'acute',
    'An episode over 15 minutes may reflect an acute coronary event.',
    'قد ترتبط النوبة التي تتجاوز ١٥ دقيقة بحدث تاجي حاد.',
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
    'cough',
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
    'الصداع المفاجئ الذي يبلغ ذروته خلال خمس دقائق قد يكون له سبب ثانوي خطير.',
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
// Each alert is indexed only for the pathways with applicable trigger questions.
export const pathwayAlerts = {
  chest: chestAlerts,
  dyspnoea: respiratoryAlerts.filter((r) =>
    ['speech', 'dyspRest', 'dyspPain', 'respBlood'].includes(r.id),
  ),
  cough: respiratoryAlerts.filter((r) => ['coughBreath', 'respBlood'].includes(r.id)),
  fever: respiratoryAlerts.filter((r) => r.id.startsWith('fever')),
  abdomen: abdominalAlerts,
  headache: headacheAlerts,
  other: [],
}
export const alerts = [
  ...chestAlerts,
  ...respiratoryAlerts,
  ...abdominalAlerts,
  ...headacheAlerts,
  concurrent,
]

// Keep the explanation aligned to the current episode when reusing a prompt.
export function referenceFor(q: Question, symptom?: Symptom): Source {
  if (!symptom || !q.also?.includes(symptom) || q.ref === 'practice') return q.ref
  if (
    symptom === 'cough' ||
    symptom === 'dyspnoea' ||
    symptom === 'fever' ||
    symptom === 'abdomen' ||
    symptom === 'headache'
  )
    return symptom
  return q.ref
}
