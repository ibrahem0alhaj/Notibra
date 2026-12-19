import { L, type Citation } from '../domain/model.ts'

// The owner supplied extracts on this date. Page access dates are unknown.
const excerptReceived = '2026-12-19'
const nutrition = {
  publisher: 'OpenStax, Rice University',
  title: 'Nutrition for Nurses',
  date: 'source revision 2026-05-05',
  accessed: '2026-12-19',
}
const chapters =
  'https://github.com/openstax/osbooks-nursing-external-bundle/blob/128c6c3e0ee66850bd8cbb3aa02be736f10db74e/modules/'
export const urinarySources = {
  urinaryAdvice: {
    publisher: 'NHS',
    title: 'Urinary tract infections (UTIs)',
    date: '2025-07-11',
    excerptReceived,
    part: 'Symptoms and Urgent advice',
    url: 'https://www.nhs.uk/conditions/urinary-tract-infections-utis/',
    setting:
      'UK public guidance. Adult prompts for supervisor review. Local escalation policy remains unverified.',
    rationale: L(
      'Ask about burning, sudden urges, waking to pass urine, possible blood, pain below the ribs, fever or shivering. Check pregnancy and catheter context privately.',
      'اسأل عن الحرقة والإلحاح المفاجئ والاستيقاظ للتبوّل واحتمال وجود دم والألم أسفل الأضلاع والحمّى أو الرجفة. استوضح احتمال الحمل واستعمال القسطرة على انفراد.',
    ),
  },
  bladderHistory: {
    publisher: 'National Institute of Diabetes and Digestive and Kidney Diseases',
    title: 'Symptoms & Causes of Bladder Infection in Adults',
    date: '2024-04',
    excerptReceived,
    part: 'Symptoms and When should I seek help?',
    url: 'https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults/symptoms-causes',
    setting: 'US adult information. Symptom distinctions and reasons for prompt review.',
    rationale: L(
      'Frequent or intense urges can occur with little urine. Ask separately about volume and lower abdominal discomfort. Fever, chills, vomiting or back or side pain may signal more serious illness.',
      'قد تتكرر الرغبة في التبوّل أو تشتدّ مع خروج كمية قليلة. اسأل بشكل منفصل عن الكمية والانزعاج أسفل البطن. قد تشير الحمّى أو القشعريرة أو القيء أو ألم الظهر أو الخاصرة إلى حالة أخطر.',
    ),
  },
  dysuriaHistory: {
    publisher: 'MSD Manual Professional',
    title: 'Dysuria',
    date: '2024-09',
    excerptReceived,
    part: 'Evaluation of Dysuria, History',
    url: 'https://www.msdmanuals.com/professional/genitourinary-disorders/symptoms-of-genitourinary-disorders/dysuria',
    setting: 'Adult history adapted across urinary symptoms. Timing details are documentation prompts.',
    rationale: L(
      'Clarify duration and prior episodes. Ask about difficulty starting, dribbling, discharge, flank pain, possible pregnancy and recent urinary procedures.',
      'استوضح المدة والنوبات السابقة وصعوبة بدء التبوّل والتقطير والإفرازات وألم الخاصرة واحتمال الحمل والإجراءات الحديثة في المسالك البولية.',
    ),
  },
  dysuriaAlternatives: {
    publisher: 'American Academy of Family Physicians',
    title: 'Dysuria: Evaluation and Differential Diagnosis in Adults',
    date: '2025-01',
    excerptReceived,
    part: 'Abstract',
    url: 'https://www.aafp.org/afp/2025/0100/dysuria',
    setting: 'Adult primary care. Consider alternatives without assigning a cause.',
    rationale: L(
      'Ask privately about vaginal discharge where relevant. Its presence weighs against a urinary tract infection without excluding it. Painful urination can have infectious or noninfectious causes.',
      'اسأل على انفراد عن الإفرازات المهبلية عند انطباق السؤال. وجودها يقلّل احتمال عدوى المسالك البولية دون استبعادها. قد يكون سبب ألم التبوّل معديًا أو غير معدٍ.',
    ),
  },
  renalAssessment: {
    ...nutrition,
    part: 'Assess and Analyze the Impact of Nutrition on the Renal System, Assessment of Nutrition and the Function of the Renal System and Analysis of Nutrition and the Renal System',
    url: chapters + 'm00067/index.cnxml',
    setting: 'Nursing assessment, adult adaptation. Subjective features only.',
    rationale: L(
      'Separate painful urination, frequency, urgency, leakage, stone history, appearance and output. Ask about fever and flank pain together and clarify when each occurred.',
      'ميّز بين ألم التبوّل وتكراره والإلحاح والتسرّب وتاريخ الحصوات ومظهر البول وكميته. اسأل عن اجتماع الحمّى وألم الخاصرة واستوضح توقيت كل منهما.',
    ),
  },
  urinaryPregnancyHistory: {
    ...nutrition,
    part: 'The Impact of Nutrition on Renal and Urological Wellness across the Lifespan, Pregnancy, The Healthy Pregnant Client',
    url: chapters + 'm00072/index.cnxml',
    setting: 'Maternal risks in pregnancy. No inference of pregnancy, infection or referral criteria.',
    rationale: L(
      'Kidney infection in pregnancy can have serious consequences. Ask privately about possible pregnancy and clarify urinary symptoms, fever, vomiting and flank pain promptly.',
      'قد تكون لعدوى الكلى أثناء الحمل عواقب خطيرة. اسأل على انفراد عن احتمال الحمل واستوضح دون تأخير الأعراض البولية والحمّى والقيء وألم الخاصرة.',
    ),
  },
  bladderPatterns: {
    ...nutrition,
    part: 'Nutrition and Chronic Renal and Urological Illnesses, Overactive Bladder and Interstitial Cystitis',
    url: chapters + 'm00073/index.cnxml',
    setting: 'Symptom overlap, leakage and beverage context only. No dietary advice.',
    rationale: L(
      'Clarify the relation between urgency and leakage. Ask about fluid intake, caffeine, night waking and small voids without assuming a cause.',
      'استوضح العلاقة بين الإلحاح والتسرّب. اسأل عن السوائل والكافيين والاستيقاظ ليلًا وخروج كميات قليلة دون افتراض سبب.',
    ),
  },
  retentionEmergency: {
    publisher: 'Australian College of Rural and Remote Medicine',
    title: 'Rural Generalist Curriculum, Emergency',
    date: 'source revision 2026-08-20',
    accessed: '2026-12-19',
    part: 'Emergency presentations and conditions, Abdominal and genitourinary emergencies',
    url: 'https://github.com/ACRRM/curriculum-docusaurus/blob/201bfa9ed9e6609c52e04ff23113c9d8830c8ed0/docs/rural-generalist/learning-areas/emergency.md',
    setting: 'Emergency curriculum. The broader symptom prompt cannot establish acute retention.',
    rationale: L(
      'Acute urinary retention is an emergency. Ask directly about complete inability to pass urine now. The history alone cannot determine the cause.',
      'احتباس البول الحاد حالة طارئة. اسأل مباشرة عن تعذّر التبوّل تمامًا الآن. لا يمكن تحديد السبب من القصة وحدها.',
    ),
  },
} satisfies Record<string, Citation>
