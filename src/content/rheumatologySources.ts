import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-19'
const book =
  'https://github.com/vanderbilt-internal-medicine/vanderbilt-internal-medicine.github.io/blob/d0f0108757c7cef37db2203c373495316b8652ee/docs/'
const handbook = {
  publisher: 'Vanderbilt University Medical Center, Internal Medicine Housestaff Handbook',
  accessed,
  setting: 'Archived adult teaching chapter. Later editions and local escalation policy unchecked.',
}
const college = {
  publisher: 'Australian College of Rural and Remote Medicine',
  accessed,
  date: 'repository revision 2026-08-20',
}
const curriculum =
  'https://github.com/ACRRM/curriculum-docusaurus/blob/201bfa9ed9e6609c52e04ff23113c9d8830c8ed0/docs/rural-generalist/learning-areas/'
const hpo = {
  publisher: 'Human Phenotype Ontology project',
  title: 'Human Phenotype Ontology',
  accessed,
  date: 'release 2026-12-09',
  url: 'https://github.com/obophenotype/human-phenotype-ontology/blob/c4d36cbb9e567363432f784ae04ef71436c1d9f9/hp.obo',
  setting:
    'Phenotype descriptions adapted to adult reported symptoms. No diagnostic or urgency criteria.',
}
const mondo = {
  publisher: 'Monarch Initiative',
  title: 'Mondo Disease Ontology',
  accessed,
  date: 'repository revision 2026-12-19',
  url: 'https://github.com/monarch-initiative/mondo/blob/fc9aca5bbd3bd1b5929349bb896b29afaccc28b6/src/ontology/mondo-edit.obo',
  setting:
    'Disease definitions adapted to symptom descriptions for adult interviews. No escalation algorithm.',
}

export const rheumatologySources = {
  rayHistory: {
    ...mondo,
    part: 'MONDO:0008364 Raynaud disease, definition',
    rationale: L(
      'Ask which fingers or toes changed colour, in what order and whether pain, cold or emotional stress accompanied the changes. The colours and sequence can vary.',
      'اسأل عن الأصابع التي تغيّر لونها وتسلسل الألوان وعلاقة النوبات بالألم والبرد والتوتّر. قد تختلف الألوان وتسلسلها.',
    ),
  },
  digitDanger: {
    ...hpo,
    part: 'HP:0030880 Raynaud phenomenon (comment), HP:0033402 Digital ischemia and HP:0031917 Digital ulcer (definitions and comment)',
    rationale: L(
      'Reduced blood flow can be associated with pain, pallor, coldness, altered sensation or loss of movement. Ask directly about persistent changes and sores without provoking symptoms.',
      'قد يصاحب نقص التروية ألم أو شحوب أو برودة أو تغيّر في الإحساس أو فقد الحركة. اسأل عن التغيّرات المستمرّة والقرح دون محاولة استثارة الأعراض.',
    ),
  },
  skinHistory: {
    ...college,
    title: 'Rural Generalist Curriculum · Dermatology',
    url: curriculum + 'dermatology.md',
    part: 'Core Generalist CG.K.2, CG.S.1, CG.S.2 and CG.S.4',
    setting: 'Generalist assessment. Use patient descriptions even for features usually examined.',
    rationale: L(
      'Clarify the appearance, sites, evolution, pain, itch, fever and exposures. Ask about medicines, products, sunlight, hair and nails. Some acute skin changes require emergency review.',
      'استوضح شكل التغيّرات ومواضعها وتطوّرها والألم والحكّة والحمّى والتعرّضات. اسأل عن الأدوية والمستحضرات والشمس والشعر والأظافر. تستدعي بعض التغيّرات الجلدية الحادّة تقييمًا طارئًا.',
    ),
  },
  skinReaction: {
    ...handbook,
    title: 'Dermatology',
    url: book + 'outpatient-medicine/outpatient-medicine-dermatology.md',
    date: 'chapter revision 2024-05-14',
    part: 'Common Rashes, Morbilliform Drug Rash and Erythema Multiforme',
    rationale: L(
      'A painful or dusky rash or mucosal involvement can signal a serious reaction. Ask about recent medicines and timing without attributing a cause.',
      'قد يشير الطفح المؤلم أو الداكن أو تأثّر الأغشية المخاطية إلى تفاعل خطير. اسأل عن الأدوية الحديثة والتوقيت دون افتراض السبب.',
    ),
  },
  skinEmergency: {
    ...mondo,
    part: 'MONDO:0018229 Stevens-Johnson syndrome and MONDO:0019810 toxic epidermal necrolysis, definitions',
    rationale: L(
      'Skin detachment can accompany severe disease affecting both skin and mucous membranes. Ask about peeling, blisters and sores, even without a known exposure.',
      'قد يترافق انسلاخ الجلد مع مرض شديد يصيب الجلد والأغشية المخاطية. اسأل عن التقشّر والفقاعات والتقرّحات حتى لو لم يُعرف أي تعرّض.',
    ),
  },
  skinSpots: {
    ...mondo,
    part: 'MONDO:0018059 meningococcal meningitis, definition',
    rationale: L(
      'A new rash that does not fade with pressure can occur with serious infection. Ask about existing observations only. Infection can occur without a rash.',
      'قد يظهر مع العدوى الخطيرة طفح جديد لا يبهت بالضغط. استوضح ما لوحظ سابقًا فقط. قد تحدث العدوى دون طفح.',
    ),
  },
  skinAirway: {
    ...handbook,
    title: 'Allergies',
    date: 'chapter revision 2024-05-14',
    url: book + 'outpatient-medicine/outpatient-medicine-allergies.md',
    part: 'Anaphylaxis, Food allergy and Drug allergy',
    rationale: L(
      'Breathing difficulty or sudden swelling around the airway can accompany a severe reaction, even without a rash. Ask about timing and seek immediate review.',
      'قد تصاحب صعوبة التنفّس أو التورّم المفاجئ حول مجرى الهواء تفاعلًا شديدًا حتى في غياب الطفح. استوضح التوقيت واطلب تقييمًا فوريًا.',
    ),
  },
  rheumFeatures: {
    ...handbook,
    title: 'Systemic Lupus Erythematous',
    date: 'chapter revision 2024-05-15',
    url: book + 'rheumatology/rheumatology-sle.md',
    part: 'Presentation, constitutional, joint and mucocutaneous features',
    rationale: L(
      'Photosensitivity, hair loss, oral or nasal sores and joint symptoms may occur together. Mouth ulcers can be painless. Ask about each feature separately.',
      'قد تجتمع الحساسية للشمس وتساقط الشعر وتقرّحات الفم أو الأنف وأعراض المفاصل. قد تكون قرح الفم غير مؤلمة. اسأل عن كل عرض على حدة.',
    ),
  },
  skinTightness: {
    ...handbook,
    title: 'Scleroderma (Systemic Sclerosis)',
    date: 'chapter revision 2024-05-15',
    url: book + 'rheumatology/rheumatology-scleroderma.md',
    part: 'Background and Presentation, vascular, skin, MSK and GI',
    rationale: L(
      'Digital colour changes may precede skin thickening. Ask about fingertip sores, tight skin, joint symptoms and difficulty swallowing. The sequence alone cannot identify the cause.',
      'قد يسبق تغيّر لون الأصابع ازدياد سماكة الجلد. اسأل عن قرح أطراف الأصابع وشدّ الجلد وأعراض المفاصل وصعوبة البلع. لا يكفي تسلسل الأعراض لتحديد السبب.',
    ),
  },
  mucosalEyes: {
    ...handbook,
    title: 'Uveitis (includes Iritis, Cyclitis, Retinitis, Choroiditis)',
    date: 'chapter revision 2022-06-24',
    url: book + 'ophthalmology/ophthalmology-uveitis.md',
    part: 'Background, Symptoms and associations table, Management',
    rationale: L(
      'Eye inflammation may involve pain, redness or visual loss and can accompany systemic illness. Seek urgent review of new eye symptoms.',
      'قد يسبّب التهاب العين ألمًا أو احمرارًا أو فقد البصر وقد يرافق مرضًا جهازيًا. اطلب تقييمًا عاجلًا لأعراض العين الجديدة.',
    ),
  },
  oralHistory: {
    ...college,
    title: 'Rural Generalist Curriculum · Oral Health',
    url: curriculum + 'oral-health.md',
    part: 'Core Generalist CG.K.1 and CG.S.1–4',
    setting: 'Adult oral and dental history including trauma, medicines and systemic conditions.',
    rationale: L(
      'Ask about local injury, dental problems, medicines and other illnesses. A reported sore alone does not establish its cause.',
      'اسأل عن الإصابات الموضعية ومشكلات الأسنان والأدوية والأمراض الأخرى. لا يكفي وصف القرحة وحده لتحديد سببها.',
    ),
  },
  oralPattern: {
    ...hpo,
    part: 'HP:0000155 Oral ulcer, HP:0011107 Recurrent aphthous stomatitis and HP:0032154 Aphthous ulcer, definitions and comment',
    rationale: L(
      'Clarify the number, size, appearance and pain of mouth sores. Distinguish new sores after healing from a single persistent lesion. Ask about scarring.',
      'استوضح عدد قرح الفم وحجمها ومظهرها والألم المصاحب. ميّز بين ظهور قرح جديدة بعد الالتئام واستمرار قرحة واحدة. اسأل عن الندبات.',
    ),
  },
  oralPersistence: {
    ...hpo,
    part: 'HP:0030413 Squamous cell carcinoma of the tongue, comment',
    setting:
      'Tongue lesion description. Asking about persistence and enlargement elsewhere in the mouth is a precautionary extension.',
    rationale: L(
      'An enlarging or non-healing tongue ulcer can have a serious cause even when painless. Clarify the site and duration and discuss promptly.',
      'قد يكون لقرحة اللسان التي تكبر أو لا تلتئم سبب خطير حتى دون ألم. استوضح الموضع والمدّة وناقش الحالة دون تأخير.',
    ),
  },
  oralSwallow: {
    ...handbook,
    title: 'Esophageal Disorders',
    date: 'chapter revision 2022-06-13',
    url: book + 'gastroenterology/gastroenterology-esophageal-disorders.md',
    part: 'Dysphagias, oropharyngeal symptoms and difficulty swallowing oral secretions or liquids',
    setting:
      'Adult swallowing history applied to oral symptoms. No cause of swallowing difficulty assumed.',
    rationale: L(
      'Clarify whether the person can swallow saliva and liquids based on what has already happened. Difficulty handling secretions requires immediate review.',
      'استوضح القدرة على بلع الريق والسوائل استنادًا إلى ما حدث بالفعل. يستدعي تعذّر بلع الريق تقييمًا فوريًا.',
    ),
  },
  oralIntake: {
    ...handbook,
    title: 'Neutropenia & Neutropenic Fever',
    date: 'chapter revision 2024-05-16',
    url: book + 'hematology-oncology/hematologyoncology-neutropenia-and-neutropenic-fever.md',
    part: 'Background, Neutropenic Fever (Definition) and Neutropenic Complications (Mucositis)',
    setting:
      'Neutropenia teaching extended to reported reduced immunity and impaired oral intake. Neither neutrophil counts nor measured fever are inferred.',
    rationale: L(
      'Severe oral sores may prevent eating and drinking. Fever during immune suppression can be serious. Clarify current intake and the timing of illness and treatment.',
      'قد تمنع تقرّحات الفم الشديدة الأكل والشرب. قد تكون الحمّى مع ضعف المناعة خطيرة. استوضح القدرة الحالية على تناول الطعام والسوائل وتوقيت المرض والعلاج.',
    ),
  },
  mucosalPattern: {
    ...mondo,
    part: 'MONDO:0007191 Behcet disease, definition',
    rationale: L(
      'Recurrent mucosal lesions can accompany skin, eye and joint symptoms. Ask privately about other sites only with permission. This pattern has several possible causes.',
      'قد ترافق تقرّحات الأغشية المخاطية المتكرّرة أعراض الجلد والعين والمفاصل. استأذن قبل السؤال على انفراد عن مواضع أخرى. لهذا النمط أسباب محتملة عديدة.',
    ),
  },
} satisfies Record<string, Citation>
