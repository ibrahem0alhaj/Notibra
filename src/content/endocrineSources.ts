import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-19'
export const endocrineSources = {
  outputHistory: {
    publisher: 'MSD Manual Professional',
    title: 'Polyuria',
    date: 'updated 2026-10',
    accessed,
    part: 'Opening definition and Evaluation of Polyuria, History, Red flags and Interpretation of findings',
    url: 'https://www.msdmanuals.com/professional/nephrology/symptoms-of-nephrologic-disorders/polyuria',
    setting: 'Adult history. A reported increase is not a verified measurement.',
    rationale: L(
      'Distinguish total output from frequency. Ask about fluid intake, onset, thirst, recent illness, procedures, head injury, medicines and family history. Abrupt onset warrants attention.',
      'ميّز بين إجمالي كمية البول وعدد مرّات التبوّل. اسأل عن السوائل والبداية والعطش والمرض والإجراءات الحديثة وإصابة الرأس والأدوية والتاريخ العائلي. تستدعي البداية المفاجئة الانتباه.',
    ),
  },
  thirstHistory: {
    publisher: 'MedlinePlus Medical Encyclopedia, US National Library of Medicine',
    title: 'Thirst – excessive',
    date: '2025-01-01',
    accessed,
    part: 'Causes, When to Contact a Medical Professional and What to Expect at Your Office Visit',
    url: 'https://medlineplus.gov/ency/article/003085.htm',
    setting: 'US public advice, adult history. No intake or output threshold applied.',
    rationale: L(
      'Clarify persistence, time of day, activity, sweating, diet, appetite, medicines, weight and vision. Ask about both frequency and the amount of urine.',
      'استوضح استمرار العطش وتوقيته والنشاط والتعرّق والغذاء والشهية والأدوية والوزن والرؤية. اسأل عن عدد مرّات التبوّل وكمية البول كلًّا على حدة.',
    ),
  },
  dryMouth: {
    publisher: 'NHS',
    title: 'Excessive thirst',
    date: '2023-11-09',
    accessed,
    part: 'Why am I always thirsty? and Dry mouth or excessive thirst?',
    url: 'https://www.nhs.uk/symptoms/thirst/',
    setting: 'Public symptom distinctions only. Review due 2026-11-09 has passed.',
    rationale: L(
      'Dry mouth can feel like thirst. Ask about mouth discomfort, taste and difficulty eating, and clarify whether drinking relieves the sensation.',
      'قد يلتبس جفاف الفم بالعطش. اسأل عن انزعاج الفم والتذوّق وصعوبة الأكل، واستوضح إن كان الشرب يخفف الإحساس.',
    ),
  },
  waterBalance: {
    publisher: 'National Institute of Diabetes and Digestive and Kidney Diseases',
    title: 'Diabetes Insipidus',
    date: '2021-09',
    accessed,
    part: 'What is diabetes insipidus? Who is more likely? Complications, Symptoms and Causes',
    url: 'https://www.niddk.nih.gov/health-information/kidney-disease/diabetes-insipidus',
    setting:
      'US patient information adapted for adult history. No fluid restriction or testing instructions.',
    rationale: L(
      'Several disorders can involve thirst and high output. Ask about daytime and night-time voiding, urine appearance, access to fluids, head injuries and medicines. New confusion needs immediate help.',
      'قد يصاحب العطش وزيادة كمية البول اضطرابات مختلفة. اسأل عن التبوّل نهارًا وليلًا ومظهر البول وتوفّر السوائل وإصابات الرأس والأدوية. يستدعي التشوّش الجديد مساعدة فورية.',
    ),
  },
  diabetesSaudi: {
    publisher: 'Saudi Ministry of Health',
    title: 'السكري من النوع الأول',
    date: '12 صفر 1445 هـ',
    accessed,
    part: 'الأعراض والمضاعفات، الحامض الكيتوني السكري',
    url: 'https://www.moh.gov.sa/healthawareness/educationalcontent/diseases/diabetic/pages/009.aspx',
    setting:
      'Saudi Arabic public education, symptoms and emergency features. No local referral protocol.',
    rationale: L(
      'Clarify marked thirst, frequent urination, fatigue, appetite, blurred vision and weight loss. Vomiting, abdominal pain, deep rapid breathing or altered awareness may signal an emergency.',
      'استوضح العطش الشديد وتكرار التبوّل والتعب والشهية وتشوش الرؤية ونقص الوزن. قد يشير القيء أو ألم البطن أو التنفس العميق السريع أو تغيّر الوعي إلى حالة طارئة.',
    ),
  },
  diabetesUrgency: {
    publisher: 'NHS',
    title: "Symptoms of type 1 diabetes and how it's diagnosed",
    date: '2024-10-31',
    accessed,
    part: 'Symptoms of type 1 diabetes, Urgent advice and Immediate action required',
    url: 'https://www.nhs.uk/conditions/type-1-diabetes/symptoms/',
    setting: 'UK public guidance, adult subset. Supervisory adaptation, not diagnostic criteria.',
    rationale: L(
      'Ask about thirst, increased urination, tiredness and weight loss. Clarify rapid deterioration, stomach symptoms, sleepiness and breathing without waiting for a complete history.',
      'اسأل عن العطش وزيادة التبوّل والتعب ونقص الوزن. استوضح التدهور السريع وأعراض البطن والنعاس والتنفس دون انتظار اكتمال القصة.',
    ),
  },
  metabolicDanger: {
    publisher: 'NHS',
    title: 'Diabetic ketoacidosis',
    date: '2026-12-04',
    accessed,
    part: 'Symptoms of diabetic ketoacidosis (DKA) and When and where to get medical help',
    url: 'https://www.nhs.uk/conditions/diabetic-ketoacidosis/',
    setting: 'UK public emergency features. No assumptions about prior diagnosis, glucose or ketones.',
    rationale: L(
      'A serious metabolic emergency can be the first presentation of diabetes. Ask promptly about deep breathing, fruity breath, abdominal symptoms and changes in alertness.',
      'قد تكون الحالة الاستقلابية الطارئة أول ظهور للسكري. اسأل فورًا عن عمق التنفس ورائحة الفاكهة في النفَس وأعراض البطن وتغيّر مستوى الوعي.',
    ),
  },
  lossHistory: {
    publisher: 'MSD Manual Professional',
    title: 'Involuntary Weight Loss',
    date: 'updated 2026-01',
    accessed,
    part: 'Etiology and Evaluation of Involuntary Weight Loss, History and Red flags',
    url: 'https://www.msdmanuals.com/professional/special-subjects/nonspecific-symptoms/involuntary-weight-loss',
    setting: 'Adult history. No inferred weight change, percentage or cause.',
    rationale: L(
      'Ask how the change was noticed, about intake, swallowing and bowel habits, and about access to food. Fever, night sweats or thirst with increased urine output warrant particular attention.',
      'استوضح كيف لوحظ نقص الوزن وكمية الطعام والبلع وعادات التبرّز وإمكانية الحصول على الطعام. انتبه للحمّى والتعرّق الليلي والعطش المصحوب بزيادة كمية البول.',
    ),
  },
  lossReview: {
    publisher: 'NHS',
    title: 'Unintentional weight loss',
    date: '2025-07-28',
    accessed,
    part: 'Causes of unintentional weight loss and Non-urgent advice',
    url: 'https://www.nhs.uk/symptoms/unintentional-weight-loss/',
    setting:
      'UK public guidance on ongoing or symptomatic unintended loss, adapted for supervisory review.',
    rationale: L(
      'Clarify intent, diet, exercise, stress and medicines. Continuing unintended loss needs assessment, particularly when there are other symptoms.',
      'استوضح إن كان نقص الوزن مقصودًا واسأل عن الغذاء والنشاط والضغوط والأدوية. يستدعي استمرار النقص غير المقصود تقييمًا، خاصة مع أعراض أخرى.',
    ),
  },
  gainHistory: {
    publisher: 'MedlinePlus Medical Encyclopedia, US National Library of Medicine',
    title: 'Weight gain – unintentional',
    date: '2025-07-03',
    accessed,
    part: 'Causes, When to Contact a Medical Professional and What to Expect at Your Office Visit',
    url: 'https://medlineplus.gov/ency/article/003084.htm',
    setting: 'US public information, adult adaptation. No assumption of pregnancy or fluid retention.',
    rationale: L(
      'Clarify amount, speed, diet, activity, medicines, cold sensitivity and constipation. Rapid gain can reflect fluid retention. Ask about swelling and breathing promptly.',
      'استوضح مقدار الزيادة وسرعتها والغذاء والنشاط والأدوية والشعور بالبرد والإمساك. قد ترتبط الزيادة السريعة باحتباس السوائل. اسأل دون تأخير عن التورّم والتنفس.',
    ),
  },
} satisfies Record<string, Citation>
