import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-20'
const who = {
  publisher: 'World Health Organization',
  date: 'draft 0.2.0, repository revision 2026-11-19',
  accessed,
  setting:
    'Immunization services adapted to adult recall. No schedule, eligibility or protection assessment.',
}
const guide =
  'https://github.com/WorldHealthOrganization/smart-immunizations/blob/31220c5a788f1dc31e36fd0a00781a14f6e0b9fb/input/'
const microbiology = {
  publisher: 'OpenStax, Rice University',
  date: 'repository revision 2026-11-18',
  accessed,
  setting:
    'Microbiology textbook adapted to adult history. Prompts for supervision are precautionary adaptations.',
}
const chapter = (module: string) =>
  'https://github.com/openstax/osbooks-microbiology/blob/ccd8e2339acd2a31c0008eef93bb9f71eb2e57c7/modules/' +
  module +
  '/index.cnxml'

export const preventionSources = {
  vaccineAccount: {
    ...who,
    title: 'WHO Immunization Implementation Guide, Administer vaccine',
    url: guide + 'business-processes/IMMZ.D.tasks.json',
    part: 'IMMZ.D1 Capture or update client history, discussion of previous immunizations and review of available records',
    rationale: L(
      'Ask about the vaccination in question and what records are available. Lack of a record cannot establish that no dose was given.',
      'اسأل عن التطعيم المقصود والسجلّات المتاحة. غياب السجلّ لا يعني أن الشخص لم يتلقَّ الجرعة.',
    ),
  },
  vaccineRecord: {
    ...who,
    title: 'WHO Immunization Implementation Guide, IMMZ.D data elements',
    url: guide + 'fsh/codesystems/IMMZ.D.fsh',
    part: 'DE1–5, 19–20, 23, 92, 93, 95, 103, 107, 109, 111, 115, 124, 126, 142, 149, 166–167, 180, 203, 258 and 262 (dose, timing, target, reactions, prior history and follow-up)',
    rationale: L(
      'Clarify the intended and received doses, timing, reported symptoms and previous assessment. A symptom after vaccination does not establish an allergy or a causal link.',
      'استوضح الجرعات المخطّط لها وما أُخذ منها وتوقيتها والأعراض والتقييم السابق. ظهور أعراض بعد التطعيم لا يثبت وجود حساسية أو أن اللقاح هو السبب.',
    ),
  },
  airwaySwelling: {
    ...microbiology,
    title: 'Microbiology, Hypersensitivities',
    url: chapter('m58892'),
    part: 'Type I Hypersensitivities, local and systemic responses and airway obstruction',
    rationale: L(
      'Sudden tongue or throat swelling may threaten breathing. Ask about symptoms now separately from a previous reaction. Urgent assessment cannot wait for a vaccination history.',
      'قد يهدّد تورّم اللسان أو الحلق المفاجئ التنفّس. افصل الأعراض الحالية عن أي تفاعل سابق. لا تؤخّر التقييم العاجل لاستكمال تاريخ التطعيم.',
    ),
  },
  animalRisk: {
    ...microbiology,
    title: 'Microbiology, Acellular Diseases of the Nervous System',
    url: chapter('m58942'),
    part: 'Rabies, mammalian bites, wild and domestic reservoirs including bats, saliva and delay before symptoms',
    rationale: L(
      'Ask about species, region, bites and contact with saliva. Serious illness can develop after an interval. Direct bat contact warrants clarification even without a recognised bite.',
      'اسأل عن نوع الحيوان والمنطقة والعضّات وملامسة اللعاب. قد يتأخّر ظهور مرض خطير. استوضح الملامسة المباشرة للخفافيش حتى دون ملاحظة عضّة.',
    ),
  },
  animalWound: {
    ...microbiology,
    title: 'Microbiology, Bacterial Infections of the Circulatory and Lymphatic Systems',
    url: chapter('m58936'),
    part: 'Cat-Scratch Disease, bites, scratches, saliva, local changes and lymph nodes',
    rationale: L(
      'Clarify skin injury, site, changes around the wound and nearby swelling. Scratches as well as bites can introduce infection. Extending the questions to other animals is precautionary.',
      'استوضح إصابة الجلد وموضعها والتغيّرات حول الجرح وأي تورّم قريب. قد تنقل الخدوش والعضّات العدوى. يشمل السؤال حيوانات أخرى من باب الاحتياط.',
    ),
  },
  animalRoutes: {
    ...microbiology,
    title: 'Microbiology, How Pathogens Cause Disease',
    url: chapter('m58867'),
    part: 'Exposure and portals of entry, skin and mucosal surfaces of the eyes, nose and mouth',
    rationale: L(
      'Distinguish saliva on broken skin or a mucosal surface from other contact. Ask where and how contact occurred without assuming infection.',
      'ميّز بين وصول اللعاب إلى جلد مجروح أو غشاء مخاطي وبين أشكال الملامسة الأخرى. اسأل عن موضع الملامسة وكيف حدثت دون افتراض وجود عدوى.',
    ),
  },
  foodRisk: {
    ...microbiology,
    title: 'Microbiology, Bacterial Infections of the Gastrointestinal Tract',
    url: chapter('m58933'),
    part: 'Introduction, food storage figure, Staphylococcal Food Poisoning, Shigellosis, Salmonellosis, Cholera and Other Vibrios, Campylobacter and C. perfringens',
    rationale: L(
      'Ask what was eaten, how it was prepared and stored, and when symptoms started. Profuse watery diarrhoea can cause rapid dehydration. Food history alone cannot identify the cause.',
      'اسأل عن الطعام وطريقة إعداده وحفظه وبداية الأعراض. قد يسبّب الإسهال المائي الغزير جفافًا سريعًا. لا يحدّد تاريخ الطعام وحده السبب.',
    ),
  },
  waterRisk: {
    ...microbiology,
    title: 'Microbiology, Protozoan Infections of the Gastrointestinal Tract',
    url: chapter('m58931'),
    part: 'Giardiasis and Cryptosporidiosis, drinking water, swimming pools and water parks',
    rationale: L(
      'Separate drinking water from contact during swimming. Clarify the water source, treatment and possible swallowing. Exposure does not prove contamination.',
      'ميّز بين مياه الشرب وملامسة المياه أثناء السباحة. استوضح مصدر الماء ومعالجته واحتمال ابتلاعه. لا يثبت التعرّض تلوّث الماء.',
    ),
  },
  sharedSources: {
    publisher: 'OpenStax, Rice University',
    title: 'Infectious Disease Prevention and Control',
    date: 'repository revision 2026-05-05',
    accessed,
    url: 'https://github.com/openstax/osbooks-nursing-external-bundle/blob/128c6c3e0ee66850bd8cbb3aa02be736f10db74e/modules/m00170/index.cnxml',
    part: 'Outbreak Investigation, Surveillance for and Prevention of Foodborne Diseases, Surveillance for and Prevention of Waterborne Diseases',
    setting:
      'Population health nursing adapted to anonymous adult history. No outbreak classification or reporting.',
    rationale: L(
      'Compare what was shared, who became unwell and when. Ask about previous notices without naming people or businesses. Similar symptoms cannot confirm a common source.',
      'قارن ما تشاركه الأشخاص ومن ظهرت عليه أعراض ومتى. استوضح التنبيهات السابقة دون أسماء أشخاص أو منشآت. تشابه الأعراض لا يؤكّد مصدرًا مشتركًا.',
    ),
  },
  entericHistory: {
    publisher: 'Vanderbilt University Medical Center, Internal Medicine Housestaff Handbook',
    title: 'GI Infections',
    date: 'archived repository revision 2025-11-11',
    accessed,
    url: 'https://github.com/vanderbilt-internal-medicine/vanderbilt-internal-medicine.github.io/blob/d0f0108757c7cef37db2203c373495316b8652ee/docs/infectious-diseases/infectious-diseases-gi-infections.md',
    part: 'Acute Diarrhea, Presentation and Evaluation',
    setting: 'Archived adult teaching, history and severity features only.',
    rationale: L(
      'Ask about undercooked meat, unpasteurised dairy, immune history, bloody stools, severe abdominal pain and fluid losses. These features need assessment without assuming a particular infection.',
      'اسأل عن اللحوم غير مكتملة الطهي والألبان غير المبسترة وحالة المناعة والدم في البراز وألم البطن الشديد وفقدان السوائل. تستدعي هذه المؤشّرات التقييم دون افتراض عدوى محدّدة.',
    ),
  },
} satisfies Record<string, Citation>
