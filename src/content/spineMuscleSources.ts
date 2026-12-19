import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-19'
const book =
  'https://github.com/vanderbilt-internal-medicine/vanderbilt-internal-medicine.github.io/blob/d0f0108757c7cef37db2203c373495316b8652ee/docs/'
const handbook = {
  publisher: 'Vanderbilt University Medical Center, Internal Medicine Housestaff Handbook',
  accessed,
  setting:
    'Archived adult teaching chapter. Local escalation protocols and later editions remain unchecked.',
}
const nursing = {
  publisher: 'OpenStax, Rice University',
  date: 'repository revision 2026-05-05',
  accessed,
}
const modules =
  'https://github.com/openstax/osbooks-nursing-external-bundle/blob/128c6c3e0ee66850bd8cbb3aa02be736f10db74e/modules/'

export const spineMuscleSources = {
  backHistory: {
    ...handbook,
    title: 'Acute Back Pain',
    date: 'chapter revision 2022-06-25',
    part: 'Background, Presentation, Evaluation (Imaging) and Management (neurologic deficits)',
    url: book + 'physical-medicine-rehabilitation/physical-medicine-rehabilitation-back-pain.md',
    rationale: L(
      'Clarify leg radiation, injury, stiffness, posture and activity. New neurological changes require urgent review. Consider spinal infection and fracture alongside other causes.',
      'استوضح امتداد الألم إلى الساق والإصابة والتيبّس وأثر الوضعية والنشاط. تستدعي التغيّرات العصبية الجديدة تقييمًا عاجلًا. من الاحتمالات عدوى العمود الفقري والكسور.',
    ),
  },
  spinalCompression: {
    ...handbook,
    title: 'Oncologic Emergencies',
    date: 'chapter revision 2024-05-16',
    part: 'Spinal Cord Compression, Background, Presentation, Evaluation and Management',
    url: book + 'hematology-oncology/hematologyoncology-oncologic-emergencies.md',
    setting:
      'Adult oncology. Sensory, movement and continence questions extended to back pain regardless of cancer history.',
    rationale: L(
      'Cord or nerve compression can affect strength, sensation, walking and bladder or bowel control. Ask about cancer history and night pain. Do not wait for all features.',
      'قد يؤثر ضغط الحبل الشوكي أو الأعصاب في القوة والإحساس والمشي والتحكم بالبول أو البراز. اسأل عن تاريخ الأورام والألم الليلي. لا تنتظر اجتماع كل العلامات.',
    ),
  },
  spinalBladder: {
    ...nursing,
    title: 'Nutrition for Nurses · Assess and Analyze the Impact of Nutrition on the Renal System',
    part: 'Assessment of Nutrition and the Function of the Renal System, Bladder Scanning',
    url: modules + 'm00067/index.cnxml',
    setting: 'Adult history adaptation of nursing assessment. No bladder measurement rule.',
    rationale: L(
      'A change in the urge to urinate or the urine stream can accompany lower spinal nerve dysfunction. Ask separately about emptying and leakage.',
      'قد يصاحب اختلال وظيفة الأعصاب أسفل العمود الفقري تغيّر الإحساس بالحاجة للتبوّل أو تدفّق البول. اسأل عن إفراغ المثانة والتسرّب كلًّا على حدة.',
    ),
  },
  muscleHistory: {
    ...handbook,
    title: 'Inflammatory Myopathies',
    date: 'chapter revision 2024-05-15',
    part: 'Background and Presentation',
    url: book + 'rheumatology/rheumatology-inflammatory-myopathies.md',
    rationale: L(
      'Distinguish loss of strength from pain. Ask about the distribution, tempo, rash, swallowing, breathing, joint symptoms and relevant medicines. Strength needs clinical assessment.',
      'ميّز نقص القوة عن الألم. استوضح التوزّع وسرعة التطوّر والطفح والبلع والتنفّس وأعراض المفاصل والأدوية ذات الصلة. يلزم تقييم القوة سريريًا.',
    ),
  },
  muscleProgression: {
    ...handbook,
    title: 'Guillain-Barre Syndrome (GBS)',
    date: 'chapter revision 2024-07-15',
    part: 'Background and Presentation',
    url: book + 'neurology/Guillain-Barre%20Syndrome%20(GBS).md',
    rationale: L(
      'Rapidly progressing weakness can involve breathing. Ask about spread from the legs, sensory changes and preceding illness. Weakness need not ascend.',
      'قد يؤثر الضعف سريع التطوّر في التنفّس. اسأل عن امتداده من الساقين وتغيّر الإحساس ومرض سابق للأعراض. قد يحدث الضعف دون أن يتّخذ نمطًا صاعدًا.',
    ),
  },
  muscleBreathing: {
    ...handbook,
    title: 'Myasthenia Gravis (MG) and Lambert-Eaton Myasthenic Syndrome (LEMS)',
    date: 'chapter revision 2024-07-15',
    part: 'Background, Presentation and Evaluation (Physical exam)',
    url: book + 'neurology/neurology-myasthenia-lambert-eaton.md',
    rationale: L(
      'Breathing can deteriorate quickly with neuromuscular weakness. Clarify difficulty swallowing, changes with repeated activity, drooping eyelids and double vision.',
      'قد يتدهور التنفّس سريعًا مع الضعف العصبي العضلي. استوضح صعوبة البلع والتغيّر مع تكرار النشاط وتدلّي الجفن وازدواج الرؤية.',
    ),
  },
  suddenDeficit: {
    ...handbook,
    title: 'Stroke',
    date: 'chapter revision 2024-07-15',
    part: 'Background and Evaluation (last known normal and time first observed)',
    url: book + 'neurology/neurology-stroke-0.md',
    rationale: L(
      'Sudden weakness, facial droop or speech changes may signal a neurological emergency. Establish when the person was last at baseline without delaying help.',
      'قد يشير الضعف المفاجئ أو ارتخاء الوجه أو تغيّر الكلام إلى حالة عصبية طارئة. حدّد آخر وقت كان فيه الشخص على حاله المعتاد دون تأخير طلب المساعدة.',
    ),
  },
  muscleStatin: {
    ...handbook,
    title: 'Lipids',
    date: 'chapter revision 2024-05-14',
    part: 'Statin Side effects',
    url: book + 'outpatient-medicine/outpatient-medicine-lipids.md',
    rationale: L(
      'Ask about statin exposure, timing and involvement of large muscle groups on both sides. A temporal association cannot establish a medication effect.',
      'اسأل عن استعمال أدوية الستاتين والتوقيت وتأثّر مجموعات العضلات الكبيرة على الجانبين. لا يثبت التزامن أن الدواء هو السبب.',
    ),
  },
  muscleBreakdown: {
    ...nursing,
    title: 'Pharmacology for Nurses · Statins (HMG-CoA Reductase Inhibitors) and PCSK9 Inhibitors',
    part: 'Adverse Effects and Contraindications and Nursing Implications (statin symptom reporting)',
    url: modules + 'm00384/index.cnxml',
    setting:
      'Statin safety teaching. Extending symptom prompts beyond statin users requires independent review.',
    rationale: L(
      'Very dark urine, muscle pain or weakness can accompany muscle breakdown, which can damage the kidneys. Clarify timing and urine changes without assuming a cause.',
      'قد يصاحب انحلال العضلات بول داكن جدًا أو ألم أو ضعف عضلي، وقد تتضرّر الكلى. استوضح التوقيت وتغيّرات البول دون افتراض السبب.',
    ),
  },
  muscleKidney: {
    ...handbook,
    title: 'Acute Kidney Injury (AKI)',
    date: 'chapter revision 2022-06-22',
    part: 'Background and Framework for AKI (intra-renal causes)',
    url: book + 'nephrology/nephrology-aki.md',
    rationale: L(
      'A fall in urine output can signal a kidney problem. Muscle breakdown is one possible cause of acute kidney injury. A reported change cannot establish a measured output.',
      'قد يشير نقص البول إلى مشكلة كلوية. انحلال العضلات أحد الأسباب المحتملة لأذية الكلى الحادّة. لا يحدّد التغيّر المبلّغ عنه حجم البول المقاس.',
    ),
  },
  muscleHeat: {
    ...handbook,
    title: 'Temperature Abnormalities',
    date: 'chapter revision 2024-05-15',
    part: 'Fever and Hyperthermia, Background, Evaluation and Management (complications)',
    url: book + 'critical-care/critical-care-temperature-abnormalities.md',
    rationale: L(
      'Clarify exposure to heat and strenuous activity. Serious heat illness can involve muscle breakdown. Exposure alone cannot establish heat illness.',
      'استوضح التعرّض للحرارة والمجهود الشديد. قد يصاحب انحلال العضلات حالات الإجهاد الحراري الخطيرة. لا يكفي التعرّض وحده لتشخيص مرض مرتبط بالحرارة.',
    ),
  },
} satisfies Record<string, Citation>
