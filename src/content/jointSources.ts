import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-19'
const vumc =
  'https://github.com/vanderbilt-internal-medicine/vanderbilt-internal-medicine.github.io/blob/d0f0108757c7cef37db2203c373495316b8652ee/docs/'
const handbook = {
  publisher: 'Vanderbilt University Medical Center, Internal Medicine Housestaff Handbook',
  date: 'chapter revision 2024-05-15',
  accessed,
  setting:
    'Adult internal medicine teaching. Archived chapters, not checked against the seventh edition or local protocols.',
}
const curriculum = {
  publisher: 'Australian College of Rural and Remote Medicine',
  date: 'repository revision 2026-08-20',
  accessed,
}
const acrrm =
  'https://github.com/ACRRM/curriculum-docusaurus/blob/201bfa9ed9e6609c52e04ff23113c9d8830c8ed0/docs/rural-generalist/learning-areas/'

export const jointSources = {
  jointHistory: {
    ...handbook,
    title: 'Approach to Joint Pain',
    part: 'History, Physical exam and Joint Pain Flowchart',
    url: vumc + 'rheumatology/rheumatology-approach-joint-pain.md',
    rationale: L(
      'Clarify which joints are involved, symmetry, timing, warmth, swelling and the effects of activity and rest. Several causes can produce an acute joint problem, including infection.',
      'استوضح المفاصل المتأثرة وتناظر الأعراض وتوقيتها والسخونة والتورّم وأثر النشاط والراحة. قد تنجم الأعراض المفصلية الحادّة عن أسباب عدّة منها العدوى.',
    ),
  },
  jointInflammation: {
    ...handbook,
    title: 'Rheumatoid Arthritis',
    part: 'Background, Presentation and Evaluation',
    url: vumc + 'rheumatology/rheumatology-rheumatoid-arthritis.md',
    rationale: L(
      'Morning stiffness can accompany swelling and pain in several joints. Ask about duration, symmetry, the hands and feet, and fatigue. A history alone cannot establish rheumatoid arthritis.',
      'قد يصاحب تيبّس الصباح تورّم وألم في عدّة مفاصل. استوضح المدّة والتناظر وتأثّر اليدين والقدمين والإرهاق. لا تكفي القصة وحدها لتشخيص التهاب المفاصل الروماتويدي.',
    ),
  },
  jointInfection: {
    ...handbook,
    title: 'Joint Infections and Osteomyelitis',
    date: 'chapter revision 2024-05-16',
    part: 'Background, Presentation and Additional information',
    url: vumc + 'infectious-diseases/infectious-diseases-orthopedic-infection.md',
    rationale: L(
      'A painful joint with restricted movement, redness or fluid can reflect infection. Other conditions can look similar. Clarify the reported changes and involve the supervisor immediately if concerned.',
      'قد تشير محدودية الحركة أو الاحمرار أو تجمّع السوائل في مفصل مؤلم إلى عدوى. وقد تشبهها حالات أخرى. استوضح التغيّرات المبلّغ عنها وأشرك الطبيب المشرف فورًا عند الاشتباه.',
    ),
  },
  jointImplant: {
    ...handbook,
    title: 'Arthrocentesis Quick Look',
    part: 'Indications, Relative Contraindications and What to order',
    url: vumc + 'rheumatology/rheumatology-arthrocentesis-quick-look.md',
    rationale: L(
      'Ask which joint was replaced. Suspected infection in a prosthetic joint needs specialist assessment. Other joint conditions can coexist with infection.',
      'اسأل عن المفصل الذي استُبدل. يستدعي الاشتباه بعدوى في مفصل اصطناعي تقييمًا اختصاصيًا. وقد تترافق العدوى مع حالات مفصلية أخرى.',
    ),
  },
  shoulderMovement: {
    ...handbook,
    title: 'Shoulder Pain',
    date: 'chapter revision 2022-06-24',
    part: 'Presentation, rotator cuff injuries, labral tear, adhesive capsulitis and glenohumeral OA',
    url: vumc + 'physical-medicine-rehabilitation/physical-medicine-rehabilitation-shoulder-pain.md',
    setting: 'Adult shoulder history adapted to other joints. Ask about prior experience only.',
    rationale: L(
      'Pain, weakness, catching and stiffness can limit movement in different ways. Clarify what happens during ordinary tasks without asking for a demonstration.',
      'قد يحدّ الألم أو الضعف أو التعليق أو التيبّس من الحركة بطرق مختلفة. استوضح ما يحدث أثناء المهام اليومية دون طلب تجربة الحركة.',
    ),
  },
  kneeHistory: {
    ...handbook,
    title: 'Knee Pain',
    date: 'chapter revision 2022-06-24',
    part: 'Background, Presentation and Evaluation',
    url: vumc + 'physical-medicine-rehabilitation/physical-medicine-rehabilitation-knee-pain.md',
    setting: 'Adult knee history adapted to other joints. No imaging rule or examination applied.',
    rationale: L(
      'Ask about the site, injury mechanism, loading the leg, swelling and fever. Clarify their timing. Swelling alone cannot establish fluid inside the joint.',
      'اسأل عن الموضع وكيفية حدوث الإصابة وتحميل الوزن على الطرف السفلي والتورّم والحمّى. استوضح توقيتها. لا يثبت التورّم وحده وجود سائل داخل المفصل.',
    ),
  },
  jointAssessment: {
    publisher: 'OpenStax, Rice University',
    title:
      'Nutrition for Nurses · Assess and Analyze the Impact of Nutrition on the Musculoskeletal and Integumentary Systems',
    date: 'repository revision 2026-05-05',
    accessed,
    part: 'Assessment of Nutrition and the Function of the Musculoskeletal and Integumentary Systems, Musculoskeletal System and Part A',
    url: 'https://github.com/openstax/osbooks-nursing-external-bundle/blob/128c6c3e0ee66850bd8cbb3aa02be736f10db74e/modules/m00085/index.cnxml',
    setting: 'Adult nursing history and a worked example. Subjective observations only.',
    rationale: L(
      'Distinguish pain, swelling and stiffness. Ask about earlier joint disease, operations, family history, sleep, mobility and response to previous care.',
      'ميّز بين الألم والتورّم والتيبّس. اسأل عن أمراض المفاصل والعمليات السابقة والتاريخ العائلي والنوم والحركة والاستجابة للرعاية السابقة.',
    ),
  },
  jointPainHistory: {
    ...curriculum,
    title: 'Rural Generalist Curriculum · Musculoskeletal',
    part: 'Core Generalist CG.K.2, CG.S.1 and CG.S.2',
    url: acrrm + 'musculoskeletal.md',
    setting: 'Generalist history taking. Pain descriptors and chronology adapted for adult interviews.',
    rationale: L(
      'Ask how and in what circumstances the pain started, how it feels, where it travels and how it affects work and daily tasks.',
      'استوضح كيف بدأ الألم وفي أيّ ظروف، وطبيعته وامتداده وأثره في العمل والمهام اليومية.',
    ),
  },
  jointInjury: {
    ...curriculum,
    title: 'Rural Generalist Curriculum · Emergency',
    part: 'Emergency presentations and conditions, Musculo-skeletal emergencies',
    url: acrrm + 'emergency.md',
    setting:
      'Emergency curriculum. Reported loss of function or change of shape prompts review without identifying a specific injury.',
    rationale: L(
      'Fractures and dislocations can require emergency attention. Clarify the injury, any change in joint shape and the ability to use the limb.',
      'قد تستدعي الكسور والخلوع رعاية طارئة. استوضح الإصابة وأي تغيّر في شكل المفصل والقدرة على استخدام الطرف.',
    ),
  },
} satisfies Record<string, Citation>
