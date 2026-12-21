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
  functionalStatus: {
    ...handbook,
    title: 'Internal Medicine Housestaff Handbook, Functional Status',
    url: chapter + 'geriatrics/geriatrics-functional-status.md',
    accessed: '2026-12-21',
    part: 'Background, basic, instrumental and advanced activities table. Evaluation, functional decline',
    setting: 'Geriatric teaching adapted to adult history across ages. No functional scale applied.',
    rationale: L(
      'Compare the same tasks with usual help and equipment. Explore personal care, household tasks and family roles separately. Clarify the course and physical, cognitive and social changes without assuming a cause.',
      'قارن أداء المهام نفسها مع المساعدة والأدوات المعتادة. اسأل عن العناية بالنفس ومهام المنزل والأدوار العائلية كلًّا على حدة. استوضح المسار والتغيّرات الجسدية والإدراكية والاجتماعية دون افتراض السبب.',
    ),
  },
  functionalChange: {
    ...handbook,
    title: 'Internal Medicine Housestaff Handbook, Delirium',
    url: chapter + 'psychiatry/psychiatry-delirium.md',
    accessed: '2026-12-21',
    part: 'Background, attention, acute change and functional decline. Evaluation, causes and Workup, History',
    rationale: L(
      'A sudden decline or fluctuating attention can accompany acute illness. Clarify timing, illness and recent changes in medicines or substances with the supervisor immediately. The history alone cannot establish delirium.',
      'قد يصاحب المرض الحاد تراجع مفاجئ في القدرة أو تقلّب الانتباه. استوضح التوقيت والمرض وأي تغيّر حديث في الأدوية أو المواد مع المشرف فورًا. لا يكفي التاريخ وحده لإثبات الهذيان.',
    ),
  },
  functionalRoles: {
    ...psychology,
    accessed: '2026-12-21',
    part: 'Major Depressive Disorder, usual activities and observations by others. Unspecified Mood Disorder, work, study and relationships',
    rationale: L(
      'Ask about participation and how tasks went, even with full attendance. Distinguish a change in social contact from its impact on relationships. These changes do not establish a mood disorder.',
      'اسأل عن المشاركة وكيفية أداء المهام حتى مع انتظام الحضور. ميّز بين تغيّر التواصل الاجتماعي وأثره على العلاقات. لا تثبت هذه التغيّرات وجود اضطراب مزاجي.',
    ),
  },
  accessBarriers: {
    ...nursing,
    title: 'Population Health for Nurses, People with Disabilities',
    url: moduleUrl + 'm00331/index.cnxml',
    accessed: '2026-12-21',
    part: 'Health Barriers Experienced by Individuals with Disabilities. Communication Barriers. Social and Transportation Barriers',
    rationale: L(
      'Ask the person directly about their priorities and practical barriers. Ability to participate may depend on surroundings and access to support. Avoid assumptions about quality of life.',
      'اسأل الشخص مباشرةً عن أولوياته والعوائق العملية. قد تتأثّر القدرة على المشاركة بالبيئة المحيطة وتوفّر المساندة. تجنّب افتراضات عن جودة الحياة.',
    ),
  },
  essentialCare: {
    ...nursing,
    title: 'Population Health for Nurses, Family Violence',
    url: moduleUrl + 'm00490/index.cnxml',
    accessed: '2026-12-21',
    part: 'Neglect Versus Abuse. Identifying Abuse in Older Adults',
    setting:
      'Basic needs of children and vulnerable adults adapted to an adult interview about personal and dependent care. Local safeguarding policy applies.',
    rationale: L(
      'Clarify whose essential needs may be unmet and what help is available now. Ask privately and seek immediate supervision for current concerns. Do not infer neglect, blame or legal responsibility.',
      'استوضح مَن قد تظلّ احتياجاته الأساسية دون تلبية وما يتوفّر من مساعدة الآن. اسأل على انفراد واطلب الإشراف فورًا عند وجود مخاوف حالية. لا تفترض الإهمال أو اللوم أو المسؤولية القانونية.',
    ),
  },
  suicideInquiry: {
    ...handbook,
    title: 'Internal Medicine Housestaff Handbook, Anxiety/Depression',
    url: chapter + 'outpatient-medicine/outpatient-medicine-outpatient-anxiety-depression.md',
    accessed: '2026-12-21',
    part: 'Evaluation, suicidal ideation, plan, intent and access. Management, persons in crisis and safety planning',
    rationale: L(
      'Distinguish wishing to die from thoughts of suicide. Ask about plans, timing, access and intent directly. Check what has changed and involve the supervisor immediately for any urgent concern.',
      'ميّز بين تمنّي الموت وأفكار الانتحار. اسأل مباشرةً عن الخطّة والتوقيت وإمكانية الوصول والنيّة. استوضح ما تغيّر وأشرك المشرف فورًا عند وجود أي قلق عاجل.',
    ),
  },
  suicideBehaviour: {
    ...nursing,
    title: 'Population Health for Nurses, The Mental Health Crisis',
    url: moduleUrl + 'm00350/index.cnxml',
    accessed: '2026-12-21',
    part: 'The Nurse’s Role in Addressing the Mental Health Crisis, SAFE-T box, first contact, reassessment and Conduct Suicide Inquiry',
    rationale: L(
      'Clarify behaviour in the person’s own words, including preparation, actions, interruptions and intent. Check the sequence and current danger without assigning a score or labelling an event as an attempt.',
      'استوضح السلوك بكلام الشخص نفسه، بما فيه الاستعداد والفعل والتوقّف والنيّة. تحقّق من التسلسل والخطر الحالي دون احتساب درجة أو تصنيف الحدث كمحاولة انتحار.',
    ),
  },
  harmContext: {
    ...psychology,
    accessed: '2026-12-21',
    part: 'Self Harm and Risk Factors For Suicide and Self Harm, emotional distress, stigma, previous attempts and immediate help',
    rationale: L(
      'Ask without judgement about what happened, its meaning, physical effects and intent at the time. Self-harm can occur with or without intent to die. Check current safety independently and involve the supervisor immediately for concerns.',
      'اسأل دون إصدار أحكام عمّا حدث ومعناه وآثاره الجسدية والنيّة وقتها. قد يحدث إيذاء النفس مع نيّة الموت أو دونها. تحقّق من السلامة الحالية بشكل مستقل وأشرك المشرف فورًا عند وجود مخاوف.',
    ),
  },
  crisisSupport: {
    ...nursing,
    title: 'Population Health for Nurses, The Mental Health Crisis',
    url: moduleUrl + 'm00350/index.cnxml',
    accessed: '2026-12-21',
    part: 'The Nurse’s Role in Addressing the Mental Health Crisis, crisis resolution planning, situational support and coping, suicide inquiry in the SAFE-T box',
    rationale: L(
      'Explore what is happening, coping, barriers and available help. Review safety again if circumstances change. An existing support plan cannot establish safety or replace urgent assessment.',
      'استوضح الظروف وطرق التعامل مع الضيق والعوائق والمساعدة المتاحة. أعد التحقّق من السلامة عند تغيّر الظروف. وجود خطّة دعم لا يضمن السلامة ولا يغني عن التقييم العاجل.',
    ),
  },
  behaviourSigns: {
    publisher: 'MSD Manual Consumer Version',
    title: 'Personality and Behavior Changes',
    date: 'updated January 2026',
    accessed: '2026-12-21',
    url: 'https://www.msdmanuals.com/home/mental-health-disorders/overview-of-mental-health-care/personality-and-behavior-changes',
    part: 'Confusion or delirium, Disorganized speech and behavior, Evaluation, Warning signs and When to see a doctor',
    setting: 'Public information adapted for supervised adult interviews.',
    rationale: L(
      'Compare behaviour and communication with what is usual for this person. Sudden change, threats, confusion, fever, headache, neurological symptoms or recent head injury warrant prompt clinical assessment.',
      'قارن السلوك والتواصل بالمعتاد لدى هذا الشخص. يستدعي التغيّر المفاجئ أو التهديد أو التشوّش أو الحمّى أو الصداع أو الأعراض العصبية أو إصابة الرأس الحديثة تقييمًا طبيًا عاجلًا.',
    ),
  },
  behaviourHistory: {
    publisher: 'MSD Manual Professional Edition',
    title: 'Medical Assessment of the Patient With Psychiatric Symptoms',
    date: 'updated November 2026',
    accessed: '2026-12-21',
    url: 'https://www.msdmanuals.com/professional/psychiatric-disorders/approach-to-the-patient-with-psychiatric-symptoms/medical-assessment-of-the-patient-with-psychiatric-symptoms',
    part: 'Evaluation, History and Interpretation of findings',
    setting: 'Adult history of new or changing symptoms. No examination findings inferred.',
    rationale: L(
      'Establish the previous pattern, speed of change, illness, medicines and substance timing. Ask about earlier episodes. Even without reported confusion, a medical cause remains possible.',
      'حدّد النمط السابق وسرعة التغيّر وتوقيت المرض والأدوية واستخدام المواد. اسأل عن النوبات السابقة. يبقى السبب الجسدي ممكنًا حتى دون الإبلاغ عن تشوّش.',
    ),
  },
  suddenConfusion: {
    publisher: 'NHS',
    title: 'Sudden confusion (delirium)',
    date: '2024-05-28',
    accessed: '2026-12-21',
    url: 'https://www.nhs.uk/symptoms/confusion/',
    part: 'How to tell if someone is confused, Immediate action required and Causes of sudden confusion',
    setting: 'Public emergency advice adapted to local supervision.',
    rationale: L(
      'Sudden confusion needs immediate medical help. Check attention and recent illness, injury, medicines or substance changes without delaying escalation for further questions.',
      'يستدعي التشوّش المفاجئ مساعدة طبية فورية. تحقّق من الانتباه والمرض أو الإصابة الحديثة وتغيّر الأدوية أو المواد دون تأخير طلب المساعدة لاستكمال الأسئلة.',
    ),
  },
  moodEpisodes: {
    publisher: 'National Institute of Mental Health',
    title: 'Bipolar Disorder',
    date: 'revised 2025',
    accessed,
    url: 'https://www.nimh.nih.gov/health/publications/bipolar-disorder',
    part: 'What are the symptoms of bipolar disorder? Manic and depressive episodes table. How is bipolar disorder diagnosed?',
    setting:
      'US public information adapted for adult symptom histories. No diagnostic criteria applied.',
    rationale: L(
      'Compare energy, activity, speech and mood with the usual pattern. Needing less sleep and having trouble sleeping are different experiences. Ask about both and clarify whether changes happened together.',
      'قارن الطاقة والنشاط والكلام والمزاج بالمعتاد. تختلف قلّة الحاجة إلى النوم عن صعوبة النوم. اسأل عن كلّ منهما واستوضح إن كانت التغيّرات متزامنة.',
    ),
  },
  activityHistory: {
    publisher: 'NICE',
    title: 'Bipolar disorder: assessment and management (CG185)',
    date: '2025-09-02',
    accessed,
    url: 'https://www.nice.org.uk/guidance/cg185/chapter/Recommendations',
    part: '1.2.1–3, 1.3.2–3, 1.3.5 and 1.4.2, recognition, assessment, risks and crisis',
    setting: 'Adult primary and secondary care. Student prompts for supervision only.',
    rationale: L(
      'Clarify episodes, intervals, effects on choices and possible medical or substance contributors. Invite a separate account with permission. Suspected mania or immediate danger needs urgent clinical assessment.',
      'استوضح النوبات والفترات الفاصلة وأثرها على القرارات وأي عوامل صحية أو مواد قد تسهم فيها. اطلب الإذن لسماع إفادة منفصلة. يستدعي الاشتباه بالهوس أو الخطر المباشر تقييمًا طبيًا عاجلًا.',
    ),
  },
  saudiMood: {
    publisher: 'Saudi Ministry of Health',
    title: 'Bipolar Disorder (الاضطراب ثنائي القطب)',
    date: '2023-08-31 (article update)',
    accessed,
    url: 'https://www.moh.gov.sa/en/HealthAwareness/EducationalContent/Diseases/Mental/Pages/007.aspx',
    part: 'Symptoms during depressive and manic phases, mixed symptoms and When to see a doctor',
    setting: 'Saudi public information. Adult symptom descriptions only.',
    rationale: L(
      'Explore rapid speech, unusually ambitious plans, changes in perception and simultaneous low mood. Clarify the timing and discuss these changes with the supervisor.',
      'استوضح سرعة الكلام والخطط الطموحة على غير العادة وتغيّر الإدراك وتزامن ذلك مع انخفاض المزاج. حدّد التوقيت وناقش التغيّرات مع المشرف.',
    ),
  },
  afterBirth: {
    publisher: 'NHS',
    title: 'Postpartum psychosis',
    date: '2023-10-18',
    accessed,
    url: 'https://www.nhs.uk/mental-health/conditions/post-partum-psychosis/',
    part: 'Symptoms of postpartum psychosis and When to get medical help',
    setting: 'Postnatal presentations. Ask only when relevant, without assumptions from demographics.',
    rationale: L(
      'Sudden overactivity or altered perception soon after birth can signal an emergency. Seek immediate help and check the safety of the person and baby.',
      'قد يشير فرط النشاط المفاجئ أو تغيّر الإدراك بعد الولادة بفترة قصيرة إلى حالة طارئة. اطلب المساعدة فورًا وتحقّق من سلامة الشخص والمولود.',
    ),
  },
  sleepOpportunity: {
    publisher: 'NHLBI',
    title: 'Insomnia',
    date: '2022-03-24',
    accessed,
    url: 'https://www.nhlbi.nih.gov/health/insomnia',
    part: 'What Is Insomnia? Sleep opportunity, environment, schedule and daytime effects',
    setting: 'Public sleep information adapted to adult interviews.',
    rationale: L(
      'Establish whether there was time and a suitable place for sleep. Ask about schedule and environment before interpreting shorter sleep.',
      'تحقّق من توفّر الوقت والمكان المناسبين للنوم. اسأل عن المواعيد وظروف النوم قبل تفسير قصر مدّته.',
    ),
  },
  sleepInterview: {
    publisher: 'NHLBI',
    title: 'Insomnia Diagnosis',
    date: '2022-03-24',
    accessed,
    url: 'https://www.nhlbi.nih.gov/health/insomnia/diagnosis',
    part: 'Sleep diary, Medical history and physical exam, Diagnostic tests',
    setting:
      'History and self-reported timing in adults. No threshold or measured sleep duration inferred.',
    rationale: L(
      'Compare workdays and days off, time awake, naps and daytime effects. Explore health changes, medicines, caffeine and other substances in relation to sleep.',
      'قارن أيام العمل والإجازة ومدّة اليقظة والقيلولة والأثر خلال النهار. استوضح التغيّرات الصحية والأدوية والكافيين والمواد الأخرى وتوقيتها بالنسبة للنوم.',
    ),
  },
  insomniaSymptoms: {
    publisher: 'NHLBI',
    title: 'Insomnia Symptoms',
    date: '2022-03-24',
    accessed,
    url: 'https://www.nhlbi.nih.gov/health/insomnia/symptoms',
    part: 'Symptoms, early waking and daytime effects',
    setting: 'Public information adapted for adult interviews. No duration or frequency cut-off.',
    rationale: L(
      'Separate time to fall asleep, waking during sleep, waking earlier than intended and feeling unrested. Check how these vary and affect the day.',
      'ميّز بين الوقت اللازم للنوم والاستيقاظ أثناء النوم والاستيقاظ المبكّر والشعور بعدم الراحة. استوضح التفاوت والأثر خلال النهار.',
    ),
  },
  saudiSleep: {
    publisher: 'Saudi Ministry of Health',
    title: 'Sleep Apnea',
    date: '2023-12-05 (article update)',
    accessed,
    url: 'https://www.moh.gov.sa/en/HealthAwareness/EducationalContent/Diseases/Mental/Pages/Sleep-Apnea.aspx',
    part: 'Sleep apnea and symptoms, gasping, interrupted breathing and daytime sleepiness',
    setting: 'Saudi public information. Adult history only.',
    rationale: L(
      'Clarify observed breathing interruptions or gasping, recovery and daytime effects. A witness may notice events the person cannot recall. A report cannot establish sleep apnoea.',
      'استوضح توقّفات التنفّس أو اللهاث الملحوظ والتعافي والأثر نهارًا. قد يلاحظ الشاهد ما لا يتذكّره الشخص. الإفادة وحدها لا تثبت انقطاع النفس النومي.',
    ),
  },
  drowsyDriving: {
    publisher: 'National Highway Traffic Safety Administration',
    title: 'Drowsy Driving',
    date: 'No publication date shown',
    accessed,
    url: 'https://www.nhtsa.gov/risky-driving/drowsy-driving',
    part: 'Overview and Crash Factors, impaired performance and workplace accidents',
    setting:
      'US road safety information adapted to immediate hazards in adult interviews. No driving clearance or legal advice.',
    rationale: L(
      'Sleepiness can impair alertness while driving or working. Ask directly about hazards even after a general denial of daytime sleepiness. Involve the supervisor immediately for current danger.',
      'قد يضعف النعاس الانتباه أثناء القيادة أو العمل. اسأل عن الخطر مباشرةً حتى عند نفي النعاس نهارًا. أشرك المشرف فورًا عند وجود خطر حالي.',
    ),
  },
  sensoryChanges: {
    publisher: 'NHS',
    title: 'Hallucinations and hearing voices',
    date: '2025-07-28',
    accessed,
    url: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/hallucinations-hearing-voices/',
    part: 'Types, Causes, Urgent advice and Immediate action required',
    setting:
      'UK symptom guidance adapted for supervised adult interviews. Local emergency procedures apply.',
    rationale: L(
      'Ask what was experienced and when, including around sleep. Ask directly about commands to harm, rapid worsening and severe agitation. Seek immediate help for these concerns.',
      'استوضح طبيعة التجربة وتوقيتها وعلاقتها بالنوم. اسأل مباشرةً عن أوامر بالإيذاء والتفاقم السريع والهياج الشديد واطلب المساعدة فورًا عند وجودها.',
    ),
  },
  thoughtChanges: {
    publisher: 'National Institute of Mental Health',
    title: 'Understanding Psychosis',
    date: 'NIH Publication No. 23-MH-8110, no revision date shown',
    accessed,
    url: 'https://www.nimh.nih.gov/health/publications/understanding-psychosis',
    part: 'What are the signs and symptoms of psychosis? What causes psychosis?',
    setting: 'US public education adapted for adult symptom histories.',
    rationale: L(
      'Explore the meaning of experiences, changes in sleep or function and the timing of medicines or substances. No single experience establishes a cause.',
      'استوضح معنى التجربة وتغيّر النوم أو الأداء وتوقيت استخدام الأدوية أو المواد. التجربة وحدها لا تحدّد السبب.',
    ),
  },
  saudiSymptoms: {
    publisher: 'Saudi Ministry of Health',
    title: 'Schizophrenia (الفصام)',
    date: '2023-08-31 (article update)',
    accessed,
    url: 'https://www.moh.gov.sa/en/HealthAwareness/EducationalContent/Diseases/Mental/Pages/008.aspx',
    part: 'Positive symptoms, changes in behaviour and thoughts, and When to see a doctor',
    setting: 'Saudi public information. Symptom descriptions only, without assuming a disorder.',
    rationale: L(
      'Ask about changes in perception, how strongly a view is held and its effect on behaviour. Take the experience seriously and avoid assigning a diagnosis.',
      'استوضح التغيّر في الإدراك ومدى القناعة بالفكرة وأثرها على التصرّف. خذ التجربة بجدّية وتجنّب افتراض تشخيص.',
    ),
  },
  psychosisHistory: {
    publisher: 'American Academy of Family Physicians',
    title: 'Recognition and Differential Diagnosis of Psychosis in Primary Care',
    date: '2015-06-15',
    accessed,
    url: 'https://www.aafp.org/pubs/afp/issues/2015/0615/p856.html',
    part: 'Differential Diagnosis and Diagnostic Strategy, History and Physical Examination (neurological history, fever, culture, collateral and mental status)',
    setting:
      'Primary care review, adult history only. Physical and neurological concerns require clinical assessment.',
    rationale: L(
      'Check for recent illness, injury, seizures and new headache. Explore course and cultural context, compare accounts and seek supervision promptly. Do not presume a psychiatric cause.',
      'اسأل عن المرض والإصابة والتشنّجات الحديثة والصداع الجديد. استوضح المسار والسياق الثقافي وقارن الإفادات واطلب إشرافًا عاجلًا دون افتراض سبب نفسي.',
    ),
  },
  acuteConfusion: {
    publisher: 'NICE',
    title: 'Delirium: prevention, diagnosis and management in hospital and long-term care (CG103)',
    date: '2023-01-18',
    accessed,
    url: 'https://www.nice.org.uk/guidance/cg103/chapter/recommendations',
    part: '1.3.1–2, Indicators of delirium at presentation',
    setting:
      'Adults at risk in hospital or long-term care. History prompts extended to changes from usual functioning.',
    rationale: L(
      'Ask about confusion or fluctuating attention over hours or days, including changes noticed by others. Involve the supervisor immediately for acute changes.',
      'اسأل عن التشوّش أو تقلّب الانتباه خلال ساعات أو أيام، بما فيه ما لاحظه الآخرون. أشرك المشرف فورًا عند أي تغيّر حاد.',
    ),
  },
  postnatalChange: {
    publisher: 'NICE',
    title: 'Antenatal and postnatal mental health (CG192)',
    date: '2020-02-11',
    accessed,
    url: 'https://www.nice.org.uk/guidance/cg192/chapter/Recommendations',
    part: '1.5.11–12 and 1.6.3–4, sudden postnatal symptoms and safeguarding',
    setting:
      'Postnatal mental health. Ask only where relevant without inferring pregnancy or parenthood.',
    rationale: L(
      'Sudden changes in perception or thinking after giving birth need immediate clinical assessment. Clarify timing and safety for the person and baby with the supervisor.',
      'يستدعي التغيّر المفاجئ في الإدراك أو التفكير بعد الولادة تقييمًا طبيًا فوريًا. استوضح التوقيت وسلامة الشخص والمولود مع المشرف.',
    ),
  },
  psychosisAssessment: {
    publisher: 'NICE',
    title: 'Psychosis and schizophrenia in adults (CG178)',
    date: '2026-09-04',
    accessed,
    url: 'https://www.nice.org.uk/guidance/cg178/chapter/recommendations',
    part: '1.1.1.1, 1.1.4.2–3, 1.2.1.1, 1.3.1.2, 1.3.3.1–4 and 1.4.5, culture, information sharing, early assessment and safety',
    setting:
      'Adults with possible psychotic symptoms. Student review prompts, no diagnostic or referral algorithm.',
    rationale: L(
      'Explore distress, social changes, medical history, substance use and safety with attention to cultural context. Agree what may be shared. Discuss concerning changes with the supervisor without delay.',
      'استوضح الضيق والتغيّرات الاجتماعية والتاريخ الطبي واستخدام المواد والسلامة مع مراعاة السياق الثقافي. اتّفق على ما يمكن مشاركته وناقش التغيّرات المقلقة مع المشرف دون تأخير.',
    ),
  },
  panicHistory: {
    publisher: 'National Institute of Mental Health',
    title: 'Panic Disorder: What You Need to Know',
    url: 'https://www.nimh.nih.gov/health/publications/panic-disorder-when-fear-overwhelms',
    date: 'revised 2025',
    accessed,
    part: 'What is panic disorder? Signs and symptoms, diagnosis and co-occurring illnesses',
    setting: 'US public education adapted to an adult history of individual spells.',
    rationale: L(
      'Ask how the spell built up and settled, what the person felt, and whether fear of recurrence changed everyday activities. A single spell does not establish panic disorder.',
      'استوضح كيف اشتدّت النوبة وهدأت وما شعر به الشخص، وهل غيّر الخوف من تكرارها نشاطه اليومي. النوبة الواحدة لا تثبت اضطراب الهلع.',
    ),
  },
  panicAssessment: {
    publisher: 'NICE',
    title: 'Generalised anxiety disorder and panic disorder in adults (CG113)',
    date: '2020-06-15',
    accessed,
    url: 'https://www.nice.org.uk/guidance/cg113/chapter/Recommendations',
    part: '1.3.2–6, Diagnosis, Comorbidities and Presentation in A&E with panic attacks',
    setting: 'Adult assessment, including acute presentations. Supervisory prompt adapted for students.',
    rationale: L(
      'Ask about physical symptoms, prior care, medicines and the sequence of events. Acute physical problems need separate assessment even when fear is prominent.',
      'اسأل عن الأعراض الجسدية والرعاية السابقة والأدوية وتسلسل الأحداث. تتطلّب المشكلات الجسدية الحادّة تقييمًا مستقلًا حتى عند وجود خوف شديد.',
    ),
  },
  privateSafety: {
    publisher: 'NICE',
    title: 'Self-harm: assessment, management and preventing recurrence (NG225)',
    url: 'https://www.nice.org.uk/guidance/ng225/chapter/Recommendations',
    date: '2022-09-07',
    accessed,
    part: '1.2.2, 1.3.1, 1.4.1 and 1.6.1–5, consent, safeguarding, carers and safety without stratification',
    setting:
      'Principles from self-harm guidance adapted for a private adult interview. Local rules govern consent and emergency action.',
    rationale: L(
      'Ask privately about danger from other people. Discuss consent before inviting a separate account. Record direct observations without names. Involve supervising staff immediately for any urgent concern.',
      'اسأل على انفراد عن أي خطر من الآخرين. ناقش الموافقة قبل طلب إفادة منفصلة. سجّل المشاهدات المباشرة بلا أسماء وأشرك المشرف فورًا عند أي قلق عاجل.',
    ),
  },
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
