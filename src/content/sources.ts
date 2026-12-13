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
const alert = (id: string, when: Predicate, ref: Source | Source[], en: string, ar: string): Rule => ({
  id,
  when,
  refs: Array.isArray(ref) ? ref : [ref],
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
export const concurrentAlerts = [concurrent, currentSwellingBreath]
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
const exertionalAlerts = [
  ...activityAlerts,
  ...chestAlerts.filter((r) => r.id === 'ongoing'),
  ...respiratoryAlerts.filter((r) => ['speech', 'dyspRest'].includes(r.id)),
  // Both current reports may also be documented in one activity interview.
  concurrent,
]
// Each alert is indexed only for the pathways with applicable trigger questions.
export const pathwayAlerts = {
  chest: chestAlerts,
  claudication: [...limbAlerts, ...exertionalAlerts],
  exercise: [...exertionalAlerts, ...exerciseAlerts],
  palpitations: [...palpitationAlerts, ...eventAlerts],
  syncope: [...syncopeAlerts, ...eventAlerts],
  dyspnoea: breathlessness,
  orthopnoea: [...breathlessness, gaspingAlert],
  oedema: [...oedemaAlerts, gainAlert, ...respiratoryAlerts.filter((r) => r.id === 'respBlood')],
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
  ...concurrentAlerts,
]

// Keep the explanation aligned to the current episode when reusing a prompt.
export function referenceFor(q: Question, symptom?: Symptom): Source {
  if (!symptom) return q.ref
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
