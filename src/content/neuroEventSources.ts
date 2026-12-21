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
