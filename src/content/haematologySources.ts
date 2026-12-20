import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-20'
const handbook = {
  publisher: 'Vanderbilt University Medical Center, Internal Medicine Housestaff Handbook',
  accessed,
  setting:
    'Archived adult teaching chapter. Escalation prompts are conservative adaptations for supervised practice.',
}
const book =
  'https://github.com/vanderbilt-internal-medicine/vanderbilt-internal-medicine.github.io/blob/d0f0108757c7cef37db2203c373495316b8652ee/docs/'
const hpo = {
  publisher: 'Human Phenotype Ontology project',
  title: 'Human Phenotype Ontology',
  accessed,
  date: 'release 2026-12-09',
  url: 'https://github.com/obophenotype/human-phenotype-ontology/blob/c4d36cbb9e567363432f784ae04ef71436c1d9f9/hp.obo',
  setting:
    'Definitions adapted to adult descriptions. No diagnostic cutoffs, score or urgency criteria.',
}

export const haematologySources = {
  bruiseHistory: {
    ...hpo,
    part: 'HP:0000978 Bruising susceptibility, HP:0007420 Spontaneous hematomas, HP:0000967 Petechiae and HP:0000979 Purpura, definitions and size comments',
    rationale: L(
      'Ask about frequency, size, sites, small spots and preceding knocks. A change in how easily bruises form and a new mark with no recalled explanation are distinct observations.',
      'استوضح تكرار الكدمات وحجمها ومواضعها والبقع الصغيرة وأي اصطدام سابق. ميّز بين سهولة ظهور الكدمات وملاحظة كدمة جديدة دون سبب واضح.',
    ),
  },
  bleedHistory: {
    ...hpo,
    part: 'Definitions of HP:0011889 bleeding with minor or no trauma, HP:0030138 superficial cuts, HP:0000421 epistaxis, HP:0000225 gingival bleeding, HP:0000132 menorrhagia and HP:0011888 transfusion for bleeding',
    rationale: L(
      'Describe where blood appeared, how much, how often and what happened after minor injuries. Ask privately about heavy periods if relevant. Record prior care without assigning a severity grade.',
      'استوضح مواضع ظهور الدم والكمية والتكرار وما حدث بعد الإصابات البسيطة. اسأل على انفراد عن غزارة الدورة إن كان ذلك مناسبًا. وثّق الرعاية السابقة دون تصنيف شدّة النزف.',
    ),
  },
  procedureBleeding: {
    ...hpo,
    part: 'HP:0004846 Prolonged bleeding after surgery, HP:0006298 Prolonged bleeding after dental extraction, HP:0011890 Prolonged bleeding following procedure and HP:0040232 Delayed onset bleeding, definitions',
    rationale: L(
      'Establish whether a procedure took place before asking about bleeding. Separate time to onset, persistence, restarting and any need for further care.',
      'تأكّد أولًا من حدوث الإجراء. ميّز بين توقيت بدء النزف واستمراره وعودته والحاجة إلى رعاية إضافية.',
    ),
  },
  bleedingPatterns: {
    ...handbook,
    date: 'chapter revision 2024-05-16',
    title: 'Bleeding Coagulopathies',
    url: book + 'hematology-oncology/hematologyoncology-bleeding.md',
    part: 'Opening comparison, Qualitative or Quantitative Platelet Defects, Deficiency or Inhibitor of Coagulation Factors and Compromise of Vascular Integrity',
    rationale: L(
      'Compare skin and mucosal symptoms with deeper swelling and bleeding after procedures. Clarify family history, liver and kidney disease and medicine timing. These patterns overlap and cannot establish a cause.',
      'قارن أعراض الجلد والأغشية المخاطية بالتورّم العميق والنزف بعد الإجراءات. استوضح التاريخ العائلي وأمراض الكبد والكلى وتوقيت الأدوية. تتداخل الأنماط ولا تحدّد السبب.',
    ),
  },
  bloodChanges: {
    ...handbook,
    title: 'Acute Leukemia',
    date: 'chapter revision 2024-05-16',
    url: book + 'hematology-oncology/hematologyoncology-leukemia.md',
    part: 'Presentation and Management (early consultation)',
    rationale: L(
      'Bruising, gum or nose bleeding, fever, fatigue and recurrent infection may accompany serious blood disorders. Each has many possible explanations.',
      'قد ترافق الكدمات ونزف اللثة أو الأنف والحمّى والتعب وتكرار العدوى اضطرابات دموية خطيرة. ولكلّ عرض تفسيرات محتملة عديدة.',
    ),
  },
  acuteBleeding: {
    ...handbook,
    title: 'Anemia',
    date: 'chapter revision 2024-09-08',
    url: book + 'hematology-oncology/hematologyoncology-anemia.md',
    part: 'Opening acuity assessment and Presentation',
    rationale: L(
      'Clarify rapid changes, pallor, alertness, procedures and blood thinner use. These observations alone cannot establish anaemia or measure blood loss.',
      'استوضح التغيّرات السريعة والشحوب ومستوى الوعي والإجراءات الطبية واستعمال مميّعات الدم. لا تثبت هذه الملاحظات وحدها وجود فقر دم ولا تحدّد كمية الدم المفقودة.',
    ),
  },
  perfusionChanges: {
    ...handbook,
    title: 'Definition of Shock',
    date: 'chapter revision 2024-05-15',
    url: book + 'critical-care/critical-care-shock-definition.md',
    part: 'Subtypes (hypovolemic) and Signs (cutaneous and neurologic)',
    rationale: L(
      'Cold or clammy skin and new confusion can accompany inadequate circulation. Ask about changes noticed during this episode without inferring an examination finding.',
      'قد تصاحب برودة الجلد أو تعرّقه والتشوّش الجديد ضعف التروية. اسأل عن التغيّرات الملحوظة خلال هذه النوبة دون استنتاج نتائج للفحص السريري.',
    ),
  },
  bloodLoss: {
    ...handbook,
    title: 'Management of Shock',
    date: 'chapter revision 2024-05-15',
    url: book + 'critical-care/critical-care-shock-mgmt.md',
    part: 'Hypovolemic Shock, Background and Management (Hemorrhagic)',
    rationale: L(
      'Major blood loss can compromise circulation. Bleeding can be concealed in deep tissues. Seek emergency help for severe or uncontrolled bleeding without waiting for a volume estimate.',
      'قد يؤثّر فقد الدم الشديد في الدورة الدموية، وقد يكون النزف خفيًا في الأنسجة العميقة. اطلب مساعدة الطوارئ عند النزف الشديد أو المتواصل دون انتظار تقدير الكمية.',
    ),
  },
  bloodFaint: {
    ...handbook,
    title: 'Syncope',
    date: 'chapter revision 2024-07-01',
    url: book + 'cardiology/cardiology-syncope.md',
    part: 'Background and Classification, Orthostatic (volume depletion)',
    rationale: L(
      'Ask about faintness and loss of consciousness separately. Blood loss can contribute to collapse, but the history alone cannot explain a blackout.',
      'اسأل بشكل منفصل عن الشعور بقرب الإغماء وفقدان الوعي. قد يسهم فقد الدم في الإغماء، ولا تكفي القصة وحدها لتحديد السبب.',
    ),
  },
} satisfies Record<string, Citation>
