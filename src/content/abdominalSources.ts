import { L, type Citation } from '../domain/model.ts'
const accessed = '2026-12-18'
export const abdominalSources = {
  yellowHistory: {
    publisher: 'MSD Manual Professional',
    title: 'Jaundice',
    date: '2025-08',
    accessed,
    url: 'https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/jaundice',
    part: 'Evaluation of Jaundice – History, Some Risk Factors for Viral Hepatitis, Red flags and Interpretation of findings',
    setting:
      'Adult clinical evaluation. History only, without inferring examination findings, exposure risk or cause.',
    rationale: L(
      'Ask about the sequence of colour changes, systemic symptoms, medicines, exposures and procedures. Severe pain, confusion or unusual bleeding require immediate attention.',
      'استوضح تسلسل تغيّر اللون والأعراض العامة والأدوية والتعرّضات والإجراءات السابقة. يستدعي الألم الشديد أو التشوّش أو النزف غير المعتاد اهتمامًا فوريًا.',
    ),
  },
  yellowAdvice: {
    publisher: 'NHS',
    title: 'Jaundice',
    date: '2024-01-22',
    accessed,
    url: 'https://www.nhs.uk/conditions/jaundice/',
    part: 'Urgent advice and Symptoms of jaundice',
    setting:
      'UK public advice adapted for adults. Visibility varies with skin tone. Local escalation pending review.',
    rationale: L(
      'Ask about the whites of the eyes and the skin separately. Yellowing may be hard to see and needs urgent review if reported. Check urine, stool and itch.',
      'اسأل عن بياض العينين والجلد كلًّا على حدة. قد يصعب تمييز الاصفرار ويستدعي الإبلاغ عنه مراجعة عاجلة. استوضح لون البول والبراز والحكّة.',
    ),
  },
  painReview: {
    publisher: 'American Academy of Family Physicians',
    title: 'Acute Abdominal Pain in Adults: Evaluation and Diagnosis',
    date: '2023-06',
    accessed,
    url: 'https://www.aafp.org/pubs/afp/issues/2023/0600/acute-abdominal-pain-adults.html',
    part: 'History and Table 3, American Family Physician 107(6), 585–596',
    setting:
      'Acute nontraumatic adult pain. Descriptive history extended to recurrent symptoms. No examination or imaging decisions.',
    rationale: L(
      'Distinguish where pain began, where it moved and where it spreads. Ask about sudden onset, prior episodes, medicines, vomiting and other symptoms.',
      'ميّز بين موضع بداية الألم وانتقاله وامتداده. اسأل عن البداية المفاجئة والنوبات السابقة والأدوية والقيء والأعراض الأخرى.',
    ),
  },
  rightPain: {
    publisher: 'NHS',
    title: 'Acute cholecystitis',
    date: '2026-11-26',
    accessed,
    url: 'https://www.nhs.uk/conditions/acute-cholecystitis/',
    part: 'Symptoms of acute cholecystitis and When and where to get medical help',
    setting:
      'UK condition-specific public advice. Symptom prompts for adults only. No classification by location.',
    rationale: L(
      'Clarify persistent right upper pain, spread to the right shoulder or back, fever, vomiting and yellowing. Check sudden severe pain immediately.',
      'استوضح استمرار الألم في أعلى يمين البطن وامتداده إلى الكتف الأيمن أو الظهر والحمّى والقيء والاصفرار. تحقّق فورًا من الألم الشديد المفاجئ.',
    ),
  },
  ribPain: {
    publisher: 'NHS',
    title: 'Gallstones',
    date: '2025-08-11',
    accessed,
    url: 'https://www.nhs.uk/conditions/gallstones/',
    part: 'Symptoms of gallstones, Urgent advice and Immediate action required',
    setting:
      'UK public information. Timing and symptom combinations adapted for adult history. No diagnostic duration threshold.',
    rationale: L(
      'Clarify the length of uninterrupted pain below the right ribs or in the middle. Pain spreading to the back with vomiting needs immediate attention.',
      'استوضح مدّة الألم المتواصل تحت الأضلاع اليمنى أو في الوسط. يستدعي امتداد الألم إلى الظهر مع القيء اهتمامًا فوريًا.',
    ),
  },
  centralPain: {
    publisher: 'NHS',
    title: 'Acute pancreatitis',
    date: '2026-03-11',
    accessed,
    url: 'https://www.nhs.uk/conditions/acute-pancreatitis/',
    part: 'Symptoms of acute pancreatitis, Urgent advice and Immediate action required',
    setting:
      'UK public information for symptom history. Position and food cannot establish or exclude any cause.',
    rationale: L(
      'Ask about back or side spread, eating, lying flat and leaning forward. Check sudden severe pain and breathing changes immediately.',
      'اسأل عن امتداد الألم للظهر أو الجانبين وعلاقته بالأكل والاستلقاء والانحناء للأمام. تحقّق فورًا من الألم الشديد المفاجئ وتغيّر التنفس.',
    ),
  },
  epigastricHistory: {
    publisher: 'NICE',
    title:
      'Gastro-oesophageal reflux disease and dyspepsia in adults: investigation and management (CG184)',
    date: '2019-10-18',
    accessed,
    url: 'https://www.nice.org.uk/guidance/cg184/chapter/Recommendations',
    part: '1.2.2, 1.3.1–4 and 1.4.1',
    setting:
      'UK adult primary care. Older recommendations from 2004 with amendments in 2014. Adapted for history only.',
    rationale: L(
      'Ask about recurrent upper central pain, burning, regurgitation, vomiting, medicines and possible bleeding. Review chest symptoms independently.',
      'اسأل عن تكرار الألم في منتصف أعلى البطن والحرقة ورجوع الطعام والقيء والأدوية واحتمال النزف. راجع أعراض الصدر بشكل مستقل.',
    ),
  },
} satisfies Record<string, Citation>
