import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-20'
const handbook = {
  publisher: 'Vanderbilt University Medical Center',
  date: 'archived repository revision 2025-11-11',
  accessed,
  setting: 'Adult teaching handbook. Private interview and supervisory prompts adapted for students.',
}
const chapter =
  'https://github.com/vanderbilt-internal-medicine/vanderbilt-internal-medicine.github.io/blob/d0f0108757c7cef37db2203c373495316b8652ee/docs/'
const psychology = {
  publisher: 'OpenStax, Rice University',
  title: 'Psychology 2e, Depressive, Bipolar, and Related Disorders',
  date: 'repository revision 2026-12-08',
  accessed,
  url: 'https://github.com/openstax/osbooks-psychology/blob/b4d9073301bf932b9f834a15ed0efbb41451f304/modules/m82275/index.cnxml',
  setting:
    'Psychology textbook adapted for adult symptom history. No diagnostic criteria or prediction applied.',
}
const nursing = {
  publisher: 'OpenStax, Rice University',
  date: 'repository revision 2026-05-05',
  accessed,
  setting: 'US nursing education adapted for a supervised adult interview. Follow local policy.',
}
const moduleUrl =
  'https://github.com/openstax/osbooks-nursing-external-bundle/blob/128c6c3e0ee66850bd8cbb3aa02be736f10db74e/modules/'

export const mentalSources = {
  moodHistory: {
    ...psychology,
    part: 'Major Depressive Disorder, Results of Major Depressive Disorder, Bipolar Disorder, Unspecified Mood Disorder and A Diathesis-Stress Model and Major Depressive Disorders',
    rationale: L(
      'Low mood and reduced enjoyment can occur separately. Explore the pattern, accompanying changes, daily function, earlier episodes and periods of unusually high energy before interpreting the account.',
      'قد يحدث انخفاض المزاج وفقدان المتعة كلٌّ على حدة. استوضح النمط والتغيّرات المصاحبة والأثر على الحياة اليومية والنوبات السابقة وفترات النشاط غير المعتاد قبل تفسير الإفادة.',
    ),
  },
  anxietyHistory: {
    ...psychology,
    title: 'Psychology 2e, Anxiety Disorders',
    url: 'https://github.com/openstax/osbooks-psychology/blob/b4d9073301bf932b9f834a15ed0efbb41451f304/modules/m82268/index.cnxml',
    part: 'Introduction, Specific Phobia, Social Anxiety Disorder, Panic Disorder (physical sensations and caffeine example) and Generalized Anxiety Disorder',
    rationale: L(
      'Compare persistent worry, specific fears, avoidance and sudden episodes. Establish the order of bodily changes. Do not attribute chest pain or breathlessness to anxiety.',
      'قارن بين القلق المستمرّ والمخاوف المحدّدة والتجنّب والنوبات المفاجئة. استوضح ترتيب التغيّرات الجسدية. لا تنسب ألم الصدر أو ضيق النفس للقلق.',
    ),
  },
  mentalFunction: {
    ...nursing,
    title: 'Pharmacology for Nurses, Anxiolytics and Sedative-Hypnotics',
    url: moduleUrl + 'm00269/index.cnxml',
    part: 'Introduction, anxiety and impairment in usual activities of daily living, adapted to symptoms in either history',
    rationale: L(
      'Compare self-care, responsibilities and relationships with the person’s own baseline. Clarify specific difficulties and help needed.',
      'قارن العناية بالنفس والمسؤوليات والعلاقات بما اعتاده الشخص. استوضح الصعوبات المحدّدة والمساعدة اللازمة.',
    ),
  },
  mentalHistory: {
    ...handbook,
    title: 'Internal Medicine Housestaff Handbook, Anxiety/Depression',
    url: chapter + 'outpatient-medicine/outpatient-medicine-outpatient-anxiety-depression.md',
    part: 'Background, Presentation, Evaluation and Management (persons in crisis)',
    rationale: L(
      'Ask directly about wishes to die, thoughts of suicide, plans and intent. Ask separately about past care, reduced need for sleep, substance use and family history. No symptom count establishes a diagnosis.',
      'اسأل مباشرةً عن تمنّي الموت وأفكار الانتحار والخطّة والنيّة. استوضح الرعاية السابقة وقلّة الحاجة للنوم واستخدام المواد والتاريخ العائلي كلًّا على حدة. عدد الأعراض لا يثبت التشخيص.',
    ),
  },
  safetyInquiry: {
    ...nursing,
    title: 'Population Health for Nurses, The Mental Health Crisis',
    url: moduleUrl + 'm00350/index.cnxml',
    part: 'The Nurse’s Role in Addressing the Mental Health Crisis, crisis intervention and SAFE-T box (first contact, supports and suicide inquiry only)',
    rationale: L(
      'Ask about safety early and again if circumstances change. Establish what help is available. Support or a denial of intent cannot establish safety. Seek supervision immediately for any serious concern.',
      'اسأل عن السلامة مبكرًا وعند تغيّر الظروف، واستوضح الدعم المتاح. وجود الدعم أو نفي النيّة لا يضمن السلامة. اطلب إشرافًا فوريًا عند أي قلق جدي.',
    ),
  },
  selfHarmHistory: {
    ...psychology,
    part: 'Suicide, discussion of self-harm, Risk Factors For Suicide and Self Harm, previous attempts, access to means and immediate help',
    rationale: L(
      'Self-harm can occur without intent to die. Ask about each separately, including earlier attempts and access to means. Do not delay urgent help while clarifying the history.',
      'قد يحدث إيذاء النفس دون نيّة الموت. اسأل عن كلّ منهما على حدة وعن المحاولات السابقة وإمكانية الوصول إلى وسيلة للإيذاء. لا تؤخّر طلب المساعدة العاجلة لاستكمال القصة.',
    ),
  },
  othersSafety: {
    ...handbook,
    title: 'Internal Medicine Housestaff Handbook, Agitation Management',
    url: chapter + 'psychiatry/psychiatry-agitation-management.md',
    part: 'Background and Presentation, threats or attempts to harm others and distinction from agitation',
    rationale: L(
      'Ask about any immediate concern about harming someone else. Anxiety or agitation alone does not imply a threat.',
      'اسأل عن أي خشية من إيذاء شخص آخر الآن. القلق أو الهياج وحده لا يدلّ على تهديد.',
    ),
  },
  privateInterview: {
    ...nursing,
    title: 'Pharmacology for Nurses, Legal Considerations',
    url: moduleUrl + 'm00229/index.cnxml',
    part: 'Health Insurance Portability and Accountability Act, confidentiality and private area for medication history, adapted to sensitive history',
    rationale: L(
      'Offer a private conversation and explain the limits of confidentiality. Respect the choice to skip a question and follow local consent and safeguarding procedures.',
      'اعرض الحديث على انفراد واشرح حدود السرّية. احترم رغبة الشخص في تجاوز أي سؤال واتّبع الإجراءات المحلية للموافقة والحماية.',
    ),
  },
} satisfies Record<string, Citation>
