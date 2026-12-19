import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-19'
export const dizzinessSources = {
  dizzyHistory: {
    publisher: 'MSD Manual Professional',
    title: 'Dizziness and Vertigo',
    date: '2026-01',
    accessed,
    url: 'https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/approach-to-the-patient-with-ear-problems/dizziness-and-vertigo',
    part: 'Selected Causes of Dizziness and Vertigo, Evaluation – History, Red flags and Interpretation of findings',
    setting: 'Adult history. Reports cannot establish ataxia, deficits or the site of a disorder.',
    rationale: L(
      'Clarify the sensation, course, ear symptoms, falls and medication changes. Head or neck pain, loss of consciousness and prolonged severe symptoms warrant urgent attention.',
      'استوضح طبيعة الإحساس ومساره وأعراض الأذن والسقوط وتغيّر الأدوية. يستدعي ألم الرأس أو الرقبة وفقدان الوعي واستمرار الأعراض الشديدة اهتمامًا عاجلًا.',
    ),
  },
  dizzyTiming: {
    publisher: 'American Academy of Family Physicians',
    title: 'Dizziness: Evaluation and Management',
    date: '2023-05',
    accessed,
    url: 'https://www.aafp.org/pubs/afp/issues/2023/0500/dizziness.html',
    part: 'History, Tables 2 and 5, American Family Physician 107(5), 514–523',
    setting:
      'Primary care review adapted for adult history. No bedside testing or diagnostic algorithm.',
    rationale: L(
      'Separate continuous symptoms from spells. A trigger starts symptoms from baseline. Movement can worsen symptoms of many causes, including serious ones.',
      'ميّز الأعراض المستمرة عن النوبات. اسأل عمّا يبدأ الأعراض بعد زوالها، فالحركة قد تزيد أعراضًا موجودة لأسباب عديدة منها أسباب خطيرة.',
    ),
  },
  dizzyNeuro: {
    publisher: 'NICE',
    title: 'Suspected neurological conditions: recognition and referral (NG127)',
    date: '2023-10-02',
    accessed,
    url: 'https://www.nice.org.uk/guidance/ng127/chapter/Recommendations-for-adults-aged-over-16',
    part: '1.2 Dizziness and vertigo in adults, recommendations 1.2.1–4, 1.2.6–7 and rationale',
    setting:
      'UK adult recognition and referral. Broader supervisor alerts without applying examination or alternative-cause criteria.',
    rationale: L(
      'Sudden dizziness with new unsteadiness or hearing loss can signal stroke. Check for vertigo, nausea or vomiting and gait change together. History cannot exclude a neurological emergency.',
      'قد تشير الدوخة المفاجئة مع اختلال توازن جديد أو فقدان السمع إلى سكتة دماغية. استوضح تزامن الدوار والغثيان أو القيء واضطراب المشي. لا تستبعد القصة وحدها حالة عصبية طارئة.',
    ),
  },
  dizzyStanding: {
    publisher: 'MSD Manual Professional',
    title: 'Orthostatic Hypotension',
    date: '2026-11',
    accessed,
    url: 'https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/orthostatic-hypotension',
    part: 'Introduction and Evaluation – History',
    setting: 'Adult postural symptoms. Timing only. No measured blood pressure or provocation.',
    rationale: L(
      'Ask how soon symptoms began after standing, what happened on lying down and about meals, fluid losses and bed rest. This pattern cannot establish a blood pressure change.',
      'اسأل عن المدة بين الوقوف وبدء الأعراض وما حدث عند الاستلقاء وعن الوجبات وفقد السوائل وملازمة الفراش. لا يثبت هذا النمط تغيّر ضغط الدم.',
    ),
  },
  vertigoAdvice: {
    publisher: 'NHS',
    title: 'Vertigo',
    date: '2023-05-02',
    accessed,
    url: 'https://www.nhs.uk/conditions/vertigo/',
    part: 'Symptoms of vertigo, Urgent advice, Immediate action required and What causes vertigo',
    setting:
      'UK public guidance past its May 2026 review date. Adult history prompts broadened to possible vertigo. Local review needed.',
    rationale: L(
      'Ask about new double vision, visual loss, hearing loss, speech changes and limb symptoms immediately. Clarify severe nausea, vomiting and feverishness promptly.',
      'اسأل فورًا عن ازدواج الرؤية أو فقدان البصر أو السمع وتغيّر الكلام وأعراض الأطراف. استوضح دون تأخير الغثيان الشديد والقيء والإحساس بالحمّى.',
    ),
  },
} satisfies Record<string, Citation>
