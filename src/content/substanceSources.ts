import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-21'
export const substanceSources = {
  substanceHistory: {
    publisher: 'NICE',
    title:
      'Coexisting severe mental illness (psychosis) and substance misuse: assessment and management in healthcare settings (CG120)',
    date: '2011-03-23',
    accessed,
    url: 'https://www.nice.org.uk/guidance/cg120/chapter/Recommendations',
    part: '1.1.1–2, 1.2.1–2 and 1.4.10–14, privacy, recognition, assessment and risks',
    setting:
      'Coexisting psychosis and substance use. Interview domains adapted for adult histories without assuming either condition.',
    rationale: L(
      'Ask privately about each substance, amount, route, pattern, duration and effects. Compare the sequence with other changes. Seek a separate account with permission. Timing alone cannot establish a cause.',
      'اسأل على انفراد عن كل مادة وكميّتها وطريقة استخدامها ونمطه ومدّته وآثارها. قارن التوقيت بالتغيّرات الأخرى واطلب الإذن لسماع إفادة منفصلة. التوقيت وحده لا يثبت السبب.',
    ),
  },
  substanceGoals: {
    publisher: 'NICE',
    title: 'Drug misuse in over 16s: psychosocial interventions (CG51)',
    date: '2007-07-25',
    accessed,
    url: 'https://www.nice.org.uk/guidance/cg51/chapter/Recommendations',
    part: '1.1.1.2, 1.2.2.1 and 1.3.1.1, confidentiality, previous care, goals and injection risks',
    setting: 'UK guidance for people over 16. Adult history only.',
    rationale: L(
      'Explore previous help, current priorities and the person’s own goals. Ask sensitively about injection and possible blood exposure.',
      'استوضح المساندة السابقة والأولويات الحالية وأهداف الشخص نفسه. اسأل برفق عن الحقن واحتمال التعرّض للدم.',
    ),
  },
  saudiSubstances: {
    publisher: 'Saudi Ministry of Health',
    title: 'Addiction and Drugs',
    date: '2026-06-13 (page update)',
    accessed,
    url: 'https://www.moh.gov.sa/en/healthawareness/educationalcontent/addictionanddrugs/pages/default.aspx',
    part: 'Introduction, Symptoms of Addiction and Complications of Addiction',
    setting:
      'Saudi public education. Selected history topics only, without labelling or inferring substance use from behaviour.',
    rationale: L(
      'Ask about strong urges, control, sleep and effects on work or study. These experiences alone do not establish dependence.',
      'اسأل عن شدّة الرغبة والقدرة على التحكّم والنوم والأثر على العمل أو الدراسة. هذه التجارب وحدها لا تثبت الاعتماد.',
    ),
  },
  poisoningSigns: {
    publisher: 'NHS',
    title: 'Poisoning',
    date: '2025-06-12',
    accessed,
    url: 'https://www.nhs.uk/conditions/poisoning/',
    part: 'Immediate action required, Symptoms of poisoning and Causes of poisoning',
    setting:
      'UK emergency information adapted for immediate local escalation, including uncertain amounts.',
    rationale: L(
      'A potentially harmful exposure can be urgent before symptoms appear. Seek immediate help for suspected poisoning, impaired breathing, loss of consciousness or a seizure. Clarify timing without delaying help.',
      'قد يستدعي التعرّض لمادة مؤذية مساعدة عاجلة قبل ظهور الأعراض. اطلب المساعدة فورًا عند الاشتباه بالتسمّم أو اضطراب التنفّس أو فقد الوعي أو التشنّج. استوضح التوقيت دون تأخير المساعدة.',
    ),
  },
  opioidExposure: {
    publisher: 'World Health Organization',
    title: 'Opioid overdose',
    date: '2025-08-29',
    accessed,
    url: 'https://www.who.int/news-room/fact-sheets/detail/opioid-overdose',
    part: 'Opioid overdose, Risk factors for opioid overdose and Emergency responses to opioid overdose',
    setting: 'Global information. Adult exposure history and supervision prompts only.',
    rationale: L(
      'Ask about return to opioid use after a break and overlap with alcohol or sedatives. Breathing and responsiveness can be impaired. Check for immediate danger without assuming an overdose.',
      'استوضح العودة لاستخدام المواد الأفيونية بعد انقطاع وتزامن استخدامها مع الكحول أو المهدّئات. قد يتأثّر التنفّس والاستجابة. تحقّق من الخطر الفوري دون افتراض حدوث جرعة زائدة.',
    ),
  },
  injectionExposure: {
    publisher: 'NHS',
    title: 'HIV and AIDS',
    date: '2025-07-09',
    accessed,
    url: 'https://www.nhs.uk/conditions/hiv-and-aids/',
    part: 'Urgent advice and Causes of HIV infection, shared injecting equipment',
    setting: 'UK public information. Timing and local assessment of possible exposure only.',
    rationale: L(
      'Sharing injection equipment may expose someone to blood-borne infection. Clarify the timing and involve the supervisor now. Recent exposure can require time-sensitive assessment.',
      'قد تؤدّي مشاركة أدوات الحقن إلى التعرّض لعدوى تنتقل بالدم. استوضح التوقيت وأشرك المشرف الآن. قد يحتاج التعرّض الحديث إلى تقييم عاجل.',
    ),
  },
  alcoholChange: {
    publisher: 'NHS',
    title: 'Alcohol-use disorder',
    date: '2026-04-24',
    accessed,
    url: 'https://www.nhs.uk/conditions/alcohol-use-disorder/',
    part: 'Signs of alcohol-use disorder, Alcohol withdrawal symptoms and Immediate action required',
    setting:
      'UK public information. Adult interview after reducing or stopping alcohol, without timing cut-offs.',
    rationale: L(
      'Ask when drinking last occurred or changed. Visible shaking, marked restlessness, confusion, altered perceptions or seizures after stopping can signal severe withdrawal. Seek immediate help for these features.',
      'اسأل عن آخر مرّة لتناول الكحول أو تغيّر الكمّية. قد تشير الرجفة الواضحة أو التململ الشديد أو التشوّش أو تغيّر الإدراك أو التشنّجات بعد التوقّف إلى انسحاب شديد. اطلب المساعدة فورًا عند وجودها.',
    ),
  },
  withdrawalHistory: {
    publisher: 'Department of Health and Social Care',
    title: 'Clinical guidelines for alcohol treatment, 10. Pharmacological interventions',
    date: '2026-12-01 (manual update)',
    accessed,
    url: 'https://www.gov.uk/guidance/clinical-guidelines-for-alcohol-treatment/10-pharmacological-interventions',
    part: '10.2.4 and 10.4.1, withdrawal history and previous seizures',
    setting: 'UK alcohol services. Historical complications and need for skilled assessment only.',
    rationale: L(
      'Ask separately about previous seizures or severe confusion after reducing alcohol. Review current changes with the supervisor even if a previous episode has ended.',
      'اسأل بشكل منفصل عن التشنّجات أو التشوّش الشديد سابقًا بعد تقليل الكحول. راجع التغيّرات الحالية مع المشرف حتى لو انتهت نوبة سابقة.',
    ),
  },
  medicineReduction: {
    publisher: 'NICE',
    title: 'Medicines associated with dependence or withdrawal symptoms (NG215)',
    date: '2022-04-20',
    accessed,
    url: 'https://www.nice.org.uk/guidance/ng215/chapter/Recommendations',
    part: '1.5.6–7, 1.5.9 and 1.5.17, withdrawal and symptom timing',
    setting:
      'Adults taking prescribed opioids, benzodiazepines, gabapentinoids, Z-drugs or antidepressants.',
    rationale: L(
      'Ask about dose changes and new or different symptoms. Symptoms may be delayed and can resemble the original problem. Discuss the sequence with the supervisor without assigning a cause.',
      'استوضح تغيّر الجرعات والأعراض الجديدة أو المختلفة. قد تتأخّر الأعراض أو تشبه المشكلة الأصلية. ناقش التسلسل مع المشرف دون الجزم بالسبب.',
    ),
  },
} satisfies Record<string, Citation>
