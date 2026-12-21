import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-21'
const handbook = {
  publisher: 'Vanderbilt University Medical Center, Internal Medicine Housestaff Handbook',
  date: 'archived revision 2025-11-11',
  accessed,
  setting:
    'Adult hospital teaching adapted to supervised history taking. Local escalation procedures apply.',
}
const book =
  'https://github.com/vanderbilt-internal-medicine/vanderbilt-internal-medicine.github.io/blob/d0f0108757c7cef37db2203c373495316b8652ee/docs/'

export const neuroEventSources = {
  movementTypes: {
    ...handbook,
    title: 'The Neurologic Exam',
    url: book + 'neurology/The%20Neurologic%20Exam.md',
    part: 'Motor, Coordination and Gait (rest, action, sustained posture, symmetry, stride, balance and arm swing)',
    rationale: L(
      'Separate shaking at rest, while holding a position and during movement. Ask about changes in steps and balance from experience. A history cannot substitute for an examination. Do not ask for a demonstration.',
      'ميّز بين الرجفة وقت الراحة وعند تثبيت وضعية وأثناء الحركة. اسأل عن تغيّر الخطوات والتوازن من واقع التجربة. القصة لا تغني عن الفحص ولا تطلب أداء الحركات.',
    ),
  },
  movementFunction: {
    ...handbook,
    title: 'Parkinson’s Disease',
    url: book + 'neurology/neurology-parkinson.md',
    part: 'Presentation (resting tremor, asymmetry, handwriting, speech, starting and turning)',
    rationale: L(
      'Clarify the side affected, changes in handwriting, starting to walk and turning. These features can occur together or separately. They do not establish Parkinson’s disease.',
      'استوضح الجهة المتأثّرة وتغيّر الخط وبدء المشي والالتفاف. قد تظهر هذه السمات مجتمعة أو منفردة ولا تثبت داء باركنسون.',
    ),
  },
  movementHistory: {
    publisher: 'OpenStax, Rice University, Pharmacology for Nurses',
    title: 'Introduction to Parkinson’s Disease and Anticholinergic/Anti-Parkinson Drugs',
    url: 'https://github.com/openstax/osbooks-nursing-external-bundle/blob/128c6c3e0ee66850bd8cbb3aa02be736f10db74e/modules/m00260/index.cnxml',
    date: 'repository revision 2026-05-05',
    accessed,
    part: 'Etiology and Clinical Manifestations (medicines, tremor, rigidity, bradykinesia and postural instability)',
    setting:
      'Adult symptom history adapted from nursing education. No examination or diagnostic classification.',
    rationale: L(
      'Ask about the first area affected, stiffness, slowing, dexterity, steps and balance. Compare symptom timing with medicines. These reports cannot establish a cause.',
      'اسأل عن أول موضع تأثّر والتيبّس وبطء الحركة والمهارة اليدوية والخطوات والتوازن. قارن توقيت الأعراض بالأدوية. لا تحدّد هذه الإفادات السبب.',
    ),
  },
  tremorAssociated: {
    ...handbook,
    title: 'Hyperthyroidism',
    url: book + 'endocrinology/endocrinology-hyperthyroidism.md',
    part: 'Background and Presentation (heat intolerance, tremor, palpitations and weight loss)',
    rationale: L(
      'Ask about heat intolerance, palpitations and weight changes around the time of shaking. The combination may occur with thyroid disease but is nonspecific.',
      'اسأل عن عدم تحمّل الحرّ والخفقان وتغيّر الوزن في فترة الرجفة. قد تجتمع هذه الأعراض في اضطرابات الغدة الدرقية ولها أسباب أخرى.',
    ),
  },
  tremorGlucose: {
    ...handbook,
    title: 'Hypoglycemia',
    url: book + 'endocrinology/endocrinology-hypoglycemia.md',
    part: 'Background (causes, tremor, palpitations and altered awareness)',
    rationale: L(
      'Shaking can accompany low glucose. Ask about meals, diabetes medicines and any reading already available. A report of low glucose now needs immediate assessment without waiting for a number.',
      'قد تصاحب الرجفة انخفاض السكر. اسأل عن الوجبات وأدوية السكري وأي قراءة متوفّرة. يستدعي الإبلاغ عن انخفاض السكر الآن تقييمًا فوريًا دون انتظار رقم.',
    ),
  },
  tremorWithdrawal: {
    ...handbook,
    title: 'Alcohol Use Disorder',
    url: book + 'psychiatry/psychiatry-alcohol-use-disorder.md',
    part: 'Background and Presentation (withdrawal, tremor, seizures and delirium)',
    rationale: L(
      'Ask privately about shaking after a reduction in regular drinking. Withdrawal may progress to seizures or confusion. Seek immediate supervision without assuming a cause.',
      'اسأل على انفراد عن الرجفة بعد تقليل تناول الكحول المنتظم. قد يتطوّر الانسحاب إلى تشنّجات أو تشوّش. اطلب إشرافًا فوريًا دون افتراض السبب.',
    ),
  },
  fallHistory: {
    ...handbook,
    title: 'Falls',
    url: book + 'geriatrics/geriatrics-falls.md',
    part: 'Background (past year, injury and medicines) and Management (vision, hearing and environment)',
    setting: 'Geriatric teaching extended to adults. No mobility test, prediction or fall score.',
    rationale: L(
      'Clarify usual mobility, support, falls, injury and surroundings. Even one prior fall matters for review. Ask about what happened without asking the person to stand or walk.',
      'استوضح التنقّل المعتاد والمساعدة والسقوط والإصابات والمحيط. حتى السقوط مرّة واحدة يستحقّ المراجعة. اسأل عمّا حدث دون طلب الوقوف أو المشي.',
    ),
  },
  fallTrauma: {
    ...handbook,
    title: 'Basic Non-Contrast Head CT Interpretation',
    url: book + 'radiology/Basic%20Non-Contrast%20Head%20CT%20Interpretation.md',
    part: 'Introduction and Blood (traumatic epidural, subdural and intraparenchymal bleeding)',
    setting:
      'Adult radiology teaching adapted for supervisory review of head impact. No imaging decision.',
    rationale: L(
      'Head trauma can be associated with bleeding. Seek immediate assessment of a recent head impact. Clarify timing, consciousness and medicines without waiting for visible injury.',
      'قد يصاحب إصابة الرأس نزف. اطلب تقييمًا فوريًا لارتطام الرأس مؤخرًا. استوضح التوقيت والوعي والأدوية دون انتظار ظهور إصابة واضحة.',
    ),
  },
  fallAwareness: {
    ...handbook,
    title: 'Syncope',
    url: book + 'cardiology/cardiology-syncope.md',
    part: 'Background, Classification, Differential diagnosis and Evaluation (presyncope, posture, warning symptoms and trauma)',
    rationale: L(
      'Clarify posture and symptoms before a fall, any loss of consciousness and recovery. A fall alone does not establish fainting. A blackout around a recent fall needs urgent review.',
      'استوضح الوضعية والأعراض قبل السقوط وأي فقد للوعي وكيف كان التعافي. السقوط وحده لا يثبت الإغماء. يستدعي فقد الوعي قرب وقت سقوط حديث مراجعة عاجلة.',
    ),
  },
  walkingBalance: {
    ...handbook,
    title: 'Vertigo',
    url: book + 'neurology/neurology-vertigo.md',
    part: 'Background (spinning, lightheadedness, presyncope and disequilibrium)',
    rationale: L(
      'Distinguish imbalance while walking from spinning or feeling faint. Ask about triggers and timing. These experiences can overlap.',
      'ميّز بين اختلال التوازن أثناء المشي والإحساس بالدوران أو قرب الإغماء. اسأل عن المحفّزات والتوقيت فقد تتداخل هذه الأعراض.',
    ),
  },
  neuroTiming: {
    ...handbook,
    title: 'Stroke',
    url: book + 'neurology/neurology-stroke-0.md',
    part: 'Background and Evaluation (focal deficits, last known normal, first observation and medication history)',
    rationale: L(
      'Distinguish actual onset, first observation and last usual function. Sudden weakness or sensory loss, speech, vision or balance changes may signal an emergency. Clarify timing even when symptoms improve, without delaying help.',
      'ميّز بين البداية الفعلية وأول ملاحظة وآخر وقت للأداء المعتاد. قد ينذر الضعف المفاجئ أو فقد الإحساس أو تغيّر الكلام أو الرؤية أو التوازن بحالة طارئة. استوضح التوقيت حتى مع التحسّن دون تأخير طلب المساعدة.',
    ),
  },
  neuroSensation: {
    ...handbook,
    title: 'Neuropathy',
    url: book + 'neurology/Neuropathy.md',
    part: 'Background, Evaluation and Management (rapid progression)',
    rationale: L(
      'Compare local sensory loss after pressure or injury with gradual changes starting in the feet. Ask about burning, altered temperature awareness, balance and diabetes. Distribution alone cannot establish the cause.',
      'قارن نقص الإحساس الموضعي بعد الضغط أو الإصابة بالتغيّرات التدريجية التي تبدأ في القدمين. اسأل عن الحرقة وتغيّر الإحساس بالحرارة والتوازن والسكري. لا يكفي التوزّع وحده لتحديد السبب.',
    ),
  },
  sensoryChanges: {
    publisher: 'OpenStax, Pharmacology for Nurses',
    title: 'Introduction to Multiple Sclerosis and Neuromuscular/Antispasmodic Drugs',
    url: 'https://github.com/openstax/osbooks-nursing-external-bundle/blob/128c6c3e0ee66850bd8cbb3aa02be736f10db74e/modules/m00262/index.cnxml',
    date: 'repository revision 2026-05-05',
    accessed,
    part: 'Clinical Manifestations (sensory deficits and visual changes)',
    setting: 'Nursing education. Symptom vocabulary adapted for adults without presuming a cause.',
    rationale: L(
      'Ask about tingling separately from loss of sensation. Both can affect the face or limbs. Clarify which sensations changed and where without assuming they occurred together.',
      'اسأل عن الوخز بمعزل عن نقص الإحساس. قد يتأثّر الوجه أو الأطراف بأيّ منهما. استوضح نوع التغيّر وموضعه دون افتراض تزامنهما.',
    ),
  },
  eventSequence: {
    ...handbook,
    title: 'Seizure without Status Epilepticus',
    url: book + 'neurology/neurology-basic-seizures.md',
    part: 'Background, Evaluation, Non-Epileptic Spells and Syncopal Convulsions',
    rationale: L(
      'Compare onset, awareness, movement, triggers and recovery across accounts. Ask a direct witness separately with permission. Brief jerks and urine leakage can also occur with fainting.',
      'قارن بين الإفادات عن بداية النوبة والوعي والحركة والمحفّزات والتعافي. بعد الاستئذان، اسأل الشاهد المباشر على انفراد. قد تحدث نفضات قصيرة وتسرّب للبول مع الإغماء أيضًا.',
    ),
  },
  seizureFeatures: {
    publisher: 'OpenStax, Pharmacology for Nurses',
    title: 'Epilepsy and Anticonvulsant Drugs',
    date: 'repository revision 2026-05-05',
    accessed,
    url: 'https://github.com/openstax/osbooks-nursing-external-bundle/blob/128c6c3e0ee66850bd8cbb3aa02be736f10db74e/modules/m00263/index.cnxml',
    part: 'Overview of Epilepsy and Seizures, Etiology, Clinical Manifestations and Drugs Used to Treat Epilepsy (introduction)',
    setting: 'Nursing education, symptom and medication history adapted for adults.',
    rationale: L(
      'Clarify sensory changes, staring, stiffness, jerking and where movements began. Ask about illness, injuries and medicines. These descriptions alone cannot establish epilepsy.',
      'استوضح تغيّر الإحساس والتحديق والتيبّس والنفضات وأين بدأت الحركة. اسأل عن المرض والإصابات والأدوية. لا تكفي هذه الأوصاف وحدها لإثبات الصرع.',
    ),
  },
  seizureEmergency: {
    ...handbook,
    title: 'Status Epilepticus',
    url: book + 'neurology/neurology-status-epilepticus.md',
    part: 'Background (duration and recurrence without recovery), Evaluation and Management (initial ABCs and persistent nonconvulsive activity)',
    rationale: L(
      'Ongoing convulsions, prolonged events or recurrence without recovery may be emergencies. Check breathing and responsiveness now. Seek immediate help without waiting to time an event.',
      'قد يكون استمرار التشنّجات أو طول النوبة أو تكرارها دون تعافٍ حالة طارئة. تحقّق من التنفّس والاستجابة الآن واطلب المساعدة فورًا دون انتظار قياس المدّة.',
    ),
  },
  blackoutContext: {
    ...handbook,
    title: 'Syncope',
    url: book + 'cardiology/cardiology-syncope.md',
    part: 'Background, Classification, Differential diagnosis and Evaluation (cardiac and noncardiac features)',
    rationale: L(
      'Clarify posture, exertion, warning symptoms, duration and return to baseline. Review cardiac history and sudden deaths in the family. A gap in memory alone cannot establish loss of consciousness.',
      'استوضح الوضعية والمجهود والأعراض المنذرة والمدّة والعودة للحالة المعتادة. راجع التاريخ القلبي والوفاة المفاجئة في العائلة. لا تكفي فجوة في الذاكرة وحدها لإثبات فقدان الوعي.',
    ),
  },
} satisfies Record<string, Citation>
