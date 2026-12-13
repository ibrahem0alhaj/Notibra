import { L, type Symptom, type Lang, type Complaint } from '../domain/model.ts'
export const chest = {
  id: 'chest' as const,
  label: L('Chest pain', 'ألم الصدر'),
  aliases: [
    'chest pain',
    'chest discomfort',
    'chest tightness',
    'chest pressure',
    'cp',
    'ألم في الصدر',
    'وجع الصدر',
    'ألم الصدر',
    'صدري يعورني',
    'كتمة بالصدر',
    'الم صدري',
  ],
}
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[أآإ]/g, 'ا')
    .replace(/[\u064B-\u065Fـ]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()

export const stoolPaths: Symptom[] = ['melaena', 'rectalBleeding']
export const bowelPaths: Symptom[] = [...stoolPaths, 'diarrhoea']
export const emesisPaths: Symptom[] = ['nausea', 'vomiting']
export const sleepPaths: Symptom[] = ['snoring', 'sleepBreathing']
export const catalog = {
  chest,
  palpitations: {
    id: 'palpitations',
    label: L('Palpitations', 'خفقان القلب'),
    aliases: [
      'palpitation',
      'heart palpitations',
      'racing heart',
      'heart racing',
      'heart pounding',
      'skipped beats',
      'fluttering heart',
      'خفقان',
      'الخفقان',
      'قلبي يدق بسرعة',
      'دقات قلبي سريعة',
      'رفرفة بالقلب',
    ],
  },
  syncope: {
    id: 'syncope',
    label: L('Syncope / blackout', 'إغماء أو فقدان الوعي'),
    aliases: [
      'syncope',
      'faint',
      'fainting',
      'blackout',
      'passed out',
      'loss of consciousness',
      'TLoC',
      'إغماء',
      'الإغماء',
      'فقدان الوعي',
      'أغمي علي',
      'غبت عن الوعي',
      'طحت مغشي علي',
    ],
  },
  dyspnoea: {
    id: 'dyspnoea',
    label: L('Shortness of breath', 'ضيق النفس'),
    aliases: [
      'SOB',
      'dyspnoea',
      'dyspnea',
      'difficulty breathing',
      'breathless',
      'short of breath',
      'ضيق التنفس',
      'كتمة',
      'نفسي ضيق',
      'ما اقدر اتنفس',
    ],
  },
  orthopnoea: {
    id: 'orthopnoea',
    label: L('Orthopnoea', 'ضيق النفس عند الاستلقاء'),
    aliases: [
      'orthopnea',
      'breathless lying flat',
      'short of breath lying down',
      'breathlessness lying down',
      'can’t breathe lying down',
      'need extra pillows',
      'wake up breathless',
      'ضيق التنفس عند الاستلقاء',
      'ضيق النفس الاضطجاعي',
      'يضيق نفسي إذا انسدحت',
      'كتمة إذا نمت',
      'ما أقدر أتنفس إذا انسدحت',
      'أنام على مخدات',
      'أصحى من النوم مخنوق',
    ],
  },
  oedema: {
    id: 'oedema',
    label: L('Peripheral oedema', 'تورّم الأطراف'),
    aliases: [
      'oedema',
      'edema',
      'peripheral edema',
      'leg swelling',
      'ankle swelling',
      'swollen feet',
      'swollen ankles',
      'swollen legs',
      'swollen arm',
      'hand swelling',
      'limb swelling',
      'وذمة طرفية',
      'وذمة',
      'تورم الساقين',
      'تورم الساق',
      'تورم القدمين',
      'انتفاخ الكاحل',
      'رجلي وارمة',
      'رجولي منتفخة',
      'تورم اليدين',
      'يدي وارمة',
    ],
  },
  claudication: {
    id: 'claudication',
    label: L('Claudication', 'العرج المتقطع'),
    aliases: [
      'intermittent claudication',
      'leg pain on walking',
      'leg pain when walking',
      'calf cramps',
      'calf pain on walking',
      'exertional leg pain',
      'عرج متقطع',
      'ألم الساق عند المشي',
      'ألم الساق مع المشي',
      'شد في بطة الساق',
      'رجلي توجعني إذا مشيت',
      'ألم الرجل مع المشي',
    ],
  },
  cyanosis: {
    id: 'cyanosis',
    label: L('Blue or grey colour change (cyanosis)', 'تغيّر اللون إلى أزرق أو رمادي (زرقة)'),
    aliases: [
      'cyanosis',
      'blue lips',
      'grey lips',
      'gray lips',
      'blue tongue',
      'blue skin',
      'grey skin',
      'gray skin',
      'blue fingers',
      'blue toes',
      'bluish nails',
      'زرقة',
      'الزرقة',
      'ازرقاق',
      'زرقة الشفاه',
      'ازرقاق الشفتين',
      'شفايفي زرقاء',
      'شفايفي صارت زرقا',
      'أصابعي زرقاء',
      'لون رمادي',
      'ازرقاق الجلد',
      'زرقة اللسان',
    ],
  },
  exercise: {
    id: 'exercise',
    label: L('Reduced exercise tolerance', 'انخفاض تحمّل المجهود'),
    aliases: [
      'exercise intolerance',
      'poor exercise tolerance',
      'reduced effort tolerance',
      'reduced exercise capacity',
      'tired on exertion',
      'cannot walk as far',
      'ضعف تحمل المجهود',
      'تعب مع المجهود',
      'قلة تحمل الجهد',
      'عدم تحمل المجهود',
      'أتعب بسرعة',
      'ما أقدر أمشي مثل أول',
    ],
  },
  sputum: {
    id: 'sputum',
    label: L('Sputum production (phlegm)', 'خروج البلغم'),
    aliases: [
      'sputum',
      'phlegm',
      'mucus',
      'bringing up phlegm',
      'بلغم',
      'البلغم',
      'يطلع لي بلغم',
      'كحة ببلغم',
    ],
  },
  haemoptysis: {
    id: 'haemoptysis',
    label: L('Coughing up blood (haemoptysis)', 'دم مع السعال (نفث الدم)'),
    aliases: [
      'haemoptysis',
      'hemoptysis',
      'blood from mouth',
      'دم من الفم',
      'coughing up blood',
      'blood in sputum',
      'bloody sputum',
      'blood in phlegm',
      'blood-streaked sputum',
      'coughing blood',
      'نفث الدم',
      'نفث دم',
      'دم مع الكحة',
      'أكح دم',
      'بلغم مع دم',
      'دم في البلغم',
      'بلغم دموي',
    ],
  },
  wheeze: {
    id: 'wheeze',
    label: L('Wheeze or noisy breathing', 'صفير أو صوت مع التنفس'),
    aliases: [
      'wheeze',
      'wheezing',
      'whistling',
      'whistling chest',
      'noisy breathing',
      'صفير',
      'صفير بالصدر',
      'صفير في الصدر',
      'صفير مع النفس',
      'أزيز',
      'أزيز الصدر',
      'صدري يصفر',
    ],
  },
  snoring: {
    id: 'snoring',
    label: L('Snoring', 'الشخير'),
    aliases: [
      'snore',
      'snores',
      'loud snoring',
      'noisy sleep',
      'شخير',
      'شخير عالي',
      'أشخر',
      'أشخر وأنا نايم',
      'صوت وأنا نايم',
    ],
  },
  sleepBreathing: {
    id: 'sleepBreathing',
    label: L('Breathing during sleep', 'التنفس أثناء النوم'),
    aliases: [
      'sleep breathing',
      'sleep apnoea',
      'sleep apnea',
      'breathing pauses',
      'stops breathing at night',
      'wake up gasping',
      'wake up breathless',
      'choking in sleep',
      'noisy sleep',
      'توقف التنفس أثناء النوم',
      'انقطاع النفس النومي',
      'ينقطع نفسي وأنا نايم',
      'أصحى من النوم مخنوق',
      'أصحى ألهث',
      'اختناق أثناء النوم',
    ],
  },
  pleuritic: {
    id: 'pleuritic',
    label: L('Chest pain with breathing', 'ألم الصدر مع التنفس'),
    aliases: [
      'pleuritic',
      'pleuritic pain',
      'pleuritic chest pain',
      'pain on breathing',
      'pain with breathing',
      'pain on inspiration',
      'hurts to breathe',
      'chest pain when breathing in',
      'ألم جنبي',
      'ألم مع التنفس',
      'ألم مع الشهيق',
      'ألم مع النفس العميق',
      'صدري يعورني إذا تنفست',
    ],
  },
  cough: {
    id: 'cough',
    label: L('Cough', 'السعال'),
    aliases: ['coughing', 'productive cough', 'dry cough', 'كحة', 'كحه', 'اسعل', 'أكح'],
  },
  fever: {
    id: 'fever',
    label: L('Fever', 'الحمى'),
    aliases: ['high temperature', 'feverish', 'حمى', 'حرارة', 'سخونة', 'حرارتي مرتفعة'],
  },
  abdomen: {
    id: 'abdomen',
    label: L('Abdominal pain', 'ألم البطن'),
    aliases: [
      'stomach ache',
      'stomachache',
      'belly pain',
      'abdominal cramps',
      'tummy ache',
      'مغص',
      'الم في البطن',
      'بطني يعورني',
    ],
  },
  nausea: {
    id: 'nausea',
    label: L('Nausea', 'الغثيان'),
    aliases: [
      'nauseous',
      'feeling sick',
      'feel like vomiting',
      'queasy',
      'nausea and vomiting',
      'dry heaves',
      'retching',
      'غثيان',
      'لوعه',
      'لوعة',
      'نفسي تلوع',
      'أحس إني برجع',
      'غثيان واستفراغ',
      'محاولة استفراغ',
    ],
  },
  vomiting: {
    id: 'vomiting',
    label: L('Vomiting', 'القيء'),
    aliases: [
      'vomit',
      'emesis',
      'throwing up',
      'being sick',
      'nausea and vomiting',
      'dry heaves',
      'retching',
      'regurgitation',
      'قيء',
      'قيئ',
      'الاستفراغ',
      'استفراغ',
      'ترجيع',
      'أستفرغ',
      'أرجع الأكل',
      'غثيان واستفراغ',
      'محاولة استفراغ',
      'رجوع الأكل',
    ],
  },
  haematemesis: {
    id: 'haematemesis',
    label: L('Possible blood in vomit (haematemesis)', 'احتمال وجود دم في القيء'),
    aliases: [
      'haematemesis',
      'hematemesis',
      'vomiting blood',
      'blood in vomit',
      'bloody vomit',
      'coffee ground vomit',
      'coffee grounds',
      'throwing up blood',
      'تقيؤ الدم',
      'قيء دموي',
      'دم في القيء',
      'تقيأت دم',
      'أستفرغ دم',
      'استفراغ دم',
      'رجعت دم',
      'تفل القهوة',
      'blood from mouth',
      'دم من الفم',
    ],
  },
  melaena: {
    id: 'melaena',
    label: L('Black or tar-like stool (possible melaena)', 'براز أسود أو شبيه بالقطران'),
    aliases: [
      'melena',
      'melaena',
      'black stool',
      'black stools',
      'dark stool',
      'tarry stool',
      'sticky black stool',
      'black poo',
      'blood in stool',
      'براز أسود',
      'البراز الأسود',
      'براز مثل القطران',
      'براز زفتي',
      'براز غامق',
      'برازي أسود',
      'ميلينا',
      'دم في البراز',
    ],
  },
  rectalBleeding: {
    id: 'rectalBleeding',
    label: L('Possible rectal bleeding', 'احتمال نزف من الشرج'),
    aliases: [
      'rectal bleeding',
      'bleeding from the bottom',
      'haematochezia',
      'hematochezia',
      'blood in stool',
      'red stool',
      'blood on toilet paper',
      'blood in poo',
      'bloody diarrhoea',
      'bloody diarrhea',
      'نزيف شرجي',
      'نزف من الشرج',
      'دم مع البراز',
      'دم في البراز',
      'دم على المنديل',
      'براز أحمر',
      'إسهال دموي',
    ],
  },
  diarrhoea: {
    id: 'diarrhoea',
    label: L('Diarrhoea', 'إسهال'),
    aliases: [
      'diarrhea',
      'loose stool',
      'loose stools',
      'watery stool',
      'watery stools',
      'runs',
      'chronic diarrhea',
      'chronic diarrhoea',
      'bloody diarrhea',
      'bloody diarrhoea',
      'الإسهال',
      'اسهال مزمن',
      'إسهال دموي',
      'براز رخو',
      'براز مائي',
      'بطني يمشي',
      'بطني تمشي',
    ],
  },
  headache: {
    id: 'headache',
    label: L('Headache', 'صداع'),
    aliases: ['head pain', 'head ache', 'head hurts', 'ألم الرأس', 'راسي يعورني', 'وجع راس', 'الصداع'],
  },
} as const
// Allow one insertion, deletion or substitution in long terms. Never auto-select.
function near(a: string, b: string) {
  if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1 || a[0] !== b[0])
    return false
  if (a.length > b.length) return near(b, a)
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  return a.slice(i + Number(a.length === b.length)) === b.slice(i + 1)
}
const index = Object.values(catalog).map((path) => ({
  path,
  terms: [...path.aliases, path.label.en, path.label.ar].map(normalize),
}))
export function suggest(input: string) {
  const s = normalize(input)
  const exact = index.filter(({ terms }) => terms.includes(s))
  if (exact.length) return exact.map((x) => x.path)
  const words = s.split(' ')
  return index
    .filter(
      ({ terms }) =>
        !s ||
        terms.some(
          (a) =>
            a.startsWith(s) ||
            words.some(
              (t) => t.length >= 3 && a.split(' ').some((token) => token === t || near(t, token)),
            ),
        ),
    )
    .map((x) => x.path)
}
export function suggestsChest(input: string) {
  return suggest(input).some((x) => x.id === 'chest')
}
function label(c: Complaint, lang: Lang) {
  return (
    c.symptom === 'other' ? L('Unclassified complaint', 'شكوى غير مصنفة') : catalog[c.symptom].label
  )[lang]
}
export function complaintName(c: Complaint, lang: Lang) {
  return label(c, lang) + ' · #' + c.episode
}
export function episodeOption(c: Complaint, lang: Lang) {
  return '#' + c.episode + ' · ' + label(c, lang)
}
export function sectionFor(id: Symptom) {
  return id === 'other' ? 'other' : 'urgent'
}
