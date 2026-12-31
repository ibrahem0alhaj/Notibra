import { L, type Label, type Informant, type Lang, type Symptom } from '../domain/model.ts'

export const templateVersion = '41'
export const formats = {
  brief: L('Brief Case Presentation', 'عرض موجز للحالة'),
  standard: L('Standard Consultant Presentation', 'عرض الحالة للاستشاري'),
  long: L('Comprehensive Long Case', 'العرض التفصيلي الشامل للحالة'),
  reasoning: L('Clinical Reasoning Summary', 'ملخص الاستدلال السريري'),
}
export type Format = keyof typeof formats
export type FactualFormat = Exclude<Format, 'reasoning'>
export const guidance = {
  brief: L(
    'About 30–60 seconds. Critical findings take priority.',
    'من ٣٠ إلى ٦٠ ثانية تقريبًا، مع إعطاء الأولوية للمعطيات الحرجة.',
  ),
  standard: L(
    'About 2–3 minutes for ward rounds. Critical findings take priority.',
    'نحو دقيقتين إلى ثلاث دقائق للجولة السريرية مع إعطاء الأولوية للمعطيات الحرجة.',
  ),
  long: L('All active, undisputed findings.', 'جميع المعطيات السارية التي لا تعارض فيها.'),
  reasoning: L(
    'These comparisons neither establish nor exclude a diagnosis. The sources describe selected patterns and cannot estimate individual likelihood. Review safety separately.',
    'لا تثبت هذه المقارنات أيّ تشخيص ولا تستبعده. تصف المراجع أنماطًا مختارة ولا تحدّد احتمال التشخيص لدى هذا المريض. راجع علامات الخطر على حدة.',
  ),
}

// Whole phrases for confirmed structured features only. Keep the original
// time, severity and association qualifiers, including under negation.
export const terminology = new Map([
  ['breath', L('associated dyspnoea', 'ضيق التنفس المصاحب للألم')],
  ['breathRest', L('dyspnoea at rest', 'ضيق التنفس أثناء الراحة')],
  ['dyspNow', L('current dyspnoea', 'ضيق التنفس حاليًا')],
  ['dyspRest', L('current dyspnoea at rest', 'ضيق التنفس حاليًا أثناء الراحة')],
  ['breathEffort', L('exertional dyspnoea', 'ضيق التنفس الجهدي')],
  ['sweat', L('marked diaphoresis with pain', 'تعرّق غزير مع الألم')],
  ['swallowTrouble', L('dysphagia during this episode', 'عسر البلع خلال النوبة')],
  ['swallowPain', L('odynophagia during this episode', 'ألم البلع خلال النوبة')],
  ['vomit', L('associated emesis', 'قيء مصاحب للألم')],
])

// A selected history may still be denied or uncertain on questioning.
export const concerns: Partial<Record<Symptom, Label>> = {
  polyuria: L('a possible increase in total urine output', 'احتمال زيادة إجمالي كمية البول'),
  polydipsia: L('possible excessive thirst', 'احتمال وجود عطش شديد'),
  muscleWeakness: L('possible muscle weakness', 'احتمال وجود ضعف عضلي'),
  musclePain: L('possible muscle pain', 'احتمال وجود ألم عضلي'),
  backPain: L('possible back pain', 'احتمال وجود ألم في الظهر'),
  jointPain: L('possible joint pain', 'احتمال وجود ألم في المفاصل'),
  jointSwelling: L('possible joint swelling', 'احتمال وجود تورّم في المفاصل'),
  easyBruising: L('possible easy bruising', 'احتمال سهولة التكدّم'),
  rigors: L('possible severe shaking', 'احتمال حدوث رجفة شديدة'),
  exposureHistory: L('a possible exposure to infection', 'احتمال التعرّض لعدوى'),
  contactHistory: L('a possible infectious contact', 'احتمال مخالطة شخص لديه عدوى'),
  travelHistory: L('a possible journey outside the usual area', 'احتمال السفر خارج المنطقة المعتادة'),
  vaccinationHistory: L('vaccination history', 'تاريخ التطعيم'),
  depressiveSymptoms: L('possible changes in mood or interest', 'احتمال تغيّر المزاج أو الاهتمام'),
  anxiety: L('possible anxiety or worry', 'احتمال وجود قلق أو انشغال بالهموم'),
  sleepDisturbance: L('concerns about sleep', 'مخاوف تتعلّق بالنوم'),
  functionalImpairment: L(
    'possible difficulty with daily activities',
    'احتمال وجود صعوبة في أداء الأنشطة اليومية',
  ),
  suicide: L('possible suicidal thoughts or actions', 'احتمال وجود أفكار أو أفعال انتحارية'),
  selfHarm: L('possible self-harm', 'احتمال إيذاء النفس'),
  behaviourChange: L('possible changes in behaviour', 'احتمال تغيّر السلوك'),
  substanceUse: L('concerns about possible substance use', 'مخاوف بشأن احتمال استخدام مواد'),
  mania: L('possible changes in energy or mood', 'احتمال تغيّر الطاقة أو المزاج'),
  panicAttacks: L('spells of fear or discomfort', 'نوبات من الخوف أو الانزعاج'),
  hallucinations: L('possible changes in perception', 'احتمال تغيّر الإدراك الحسّي'),
  delusions: L('concerns about thoughts or beliefs', 'مخاوف تتعلّق بالأفكار أو المعتقدات'),
  animalExposure: L('possible contact with an animal', 'احتمال مخالطة حيوان'),
  foodWaterExposure: L(
    'possible exposure through food or water',
    'احتمال التعرّض عن طريق الطعام أو الماء',
  ),
  chills: L('possible chills', 'احتمال حدوث قشعريرة'),
  recurrentInfections: L('possible recurrent infections', 'احتمال تكرّر العدوى'),
  nightSweats: L('possible night sweats', 'احتمال وجود تعرّق ليلي'),
  lymphadenopathy: L('possible lymph node swelling', 'احتمال تورّم العقد اللمفاوية'),
  pallor: L('possible pallor', 'احتمال وجود شحوب'),
  fatigue: L('possible fatigue', 'احتمال وجود إرهاق'),
  bleeding: L('possible bleeding', 'احتمال وجود نزف'),
  skinChanges: L('a possible rash or skin change', 'احتمال وجود طفح أو تغيّر جلدي'),
  oralUlcers: L('possible mouth ulcers', 'احتمال وجود قرح فموية'),
  raynaud: L(
    'possible colour changes in the fingers or toes',
    'احتمال تغيّر لون أصابع اليدين أو القدمين',
  ),
  restrictedMovement: L('possible restriction of joint movement', 'احتمال وجود محدودية في حركة المفصل'),
  morningStiffness: L('possible morning joint stiffness', 'احتمال تيبّس المفاصل صباحًا'),
  weightLoss: L('possible weight loss', 'احتمال نقص الوزن'),
  weightGain: L('possible weight gain', 'احتمال زيادة الوزن'),
  dysuria: L('possible pain or burning on urination', 'احتمال وجود ألم أو حرقة عند التبوّل'),
  urinaryFrequency: L('a possible increase in urinary frequency', 'احتمال زيادة عدد مرّات التبوّل'),
  urinaryUrgency: L('possible urinary urgency', 'احتمال وجود إلحاح بولي'),
  vertigo: L('possible vertigo', 'احتمال وجود دوار'),
  dizziness: L('dizziness', 'الدوخة'),
  jaundice: L('possible yellowing of the eyes or skin', 'احتمال اصفرار العينين أو الجلد'),
  heartburn: L('a burning sensation', 'إحساس بالحرقة'),
  dysphagia: L('difficulty swallowing', 'صعوبة البلع'),
  odynophagia: L('pain on swallowing', 'ألم عند البلع'),
  distension: L('bloating or a possible change in abdominal size', 'الانتفاخ أو احتمال تغيّر حجم البطن'),
  constipation: L('possible constipation', 'احتمال وجود إمساك'),
  bowelHabit: L('a possible change in bowel habit', 'احتمال تغيّر عادات التبرّز'),
  diarrhoea: L('possible diarrhoea', 'احتمال وجود إسهال'),
  melaena: L('stool colour or texture', 'لون البراز أو قوامه'),
  rectalBleeding: L('possible rectal bleeding', 'احتمال نزف من الشرج'),
  nausea: L('possible nausea', 'احتمال وجود غثيان'),
  vomiting: L('possible vomiting', 'احتمال حدوث قيء'),
  haematemesis: L('possible blood in vomit', 'احتمال وجود دم في القيء'),
  snoring: L('possible snoring', 'احتمال وجود شخير'),
  sleepBreathing: L('breathing during sleep', 'التنفس أثناء النوم'),
  wheeze: L('possible noisy breathing', 'احتمال وجود صوت مع التنفس'),
  pleuritic: L(
    'chest pain and its possible relation to breathing',
    'ألم الصدر وعلاقته المحتملة بالتنفس',
  ),
  sputum: L('phlegm', 'البلغم'),
  haemoptysis: L('possible blood brought up by mouth', 'احتمال خروج دم عن طريق الفم'),
  cyanosis: L('a possible colour change', 'احتمال تغيّر اللون'),
  claudication: L('leg symptoms on activity', 'أعراض في الطرف السفلي عند المجهود'),
  exercise: L('a change in activity tolerance', 'تغيّر تحمّل المجهود'),
  tremor: L('possible tremor', 'احتمال وجود رعاش'),
  gaitDisturbance: L('a possible change in walking or balance', 'احتمال تغيّر المشي أو التوازن'),
  numbness: L('possible sensory change', 'احتمال تغيّر الإحساس'),
  neurologicalWeakness: L('possible loss of strength', 'احتمال نقص القوة'),
  seizure: L('a possible seizure', 'احتمال حدوث نوبة صرعية'),
  lossOfConsciousness: L('possible loss of consciousness', 'احتمال فقدان الوعي'),
  syncope: L('possible loss of consciousness', 'احتمال فقدان الوعي'),
  orthopnoea: L('breathing when lying down', 'التنفس عند الاستلقاء'),
  oedema: L('possible limb swelling', 'احتمال تورّم الأطراف'),
}

// Only an episode-wide, direct answer can replace a tentative concern.
// A current symptom, related finding or gated detail cannot stand in for it.
export const presentingFeatures: Partial<Record<Symptom, string>> = {
  polyuria: 'voidDailyAmount',
  polydipsia: 'excessThirst',
  tremor: 'tremorEpisode',
  gaitDisturbance: 'gaitChange',
  numbness: 'senseLoss',
  neurologicalWeakness: 'muscleLoss',
  muscleWeakness: 'muscleLoss',
  musclePain: 'muscleAche',
  backPain: 'backEpisode',
  jointPain: 'jointAche',
  jointSwelling: 'jointSwell',
  morningStiffness: 'jointMorning',
  easyBruising: 'bruiseEasy',
  rigors: 'shakeEpisode',
  exposureHistory: 'exposureConcern',
  contactHistory: 'contactEpisode',
  travelHistory: 'tripTaken',
  vaccinationHistory: 'vaccineReceived',
  depressiveSymptoms: 'lowMood',
  anxiety: 'anxious',
  sleepDisturbance: 'sleepDifficulty',
  functionalImpairment: 'functionLoss',
  suicide: 'earlierIntent',
  selfHarm: 'harmEpisode',
  behaviourChange: 'behaviourEpisode',
  substanceUse: 'useEpisode',
  mania: 'energyRise',
  panicAttacks: 'panicSurge',
  hallucinations: 'hearVoices',
  delusions: 'beliefConcern',
  animalExposure: 'animalContact',
  chills: 'chillEpisode',
  recurrentInfections: 'haemInfections',
  nightSweats: 'nightSweats',
  lymphadenopathy: 'nodeEpisode',
  pallor: 'paleEpisode',
  fatigue: 'haemFatigue',
  bleeding: 'bleedEpisode',
  skinChanges: 'skinEpisode',
  oralUlcers: 'oralEpisode',
  raynaud: 'rayEpisode',
  restrictedMovement: 'moveLimited',
  weightLoss: 'weightDown',
  weightGain: 'weightUp',
  dysuria: 'voidPain',
  urinaryFrequency: 'voidFrequency',
  urinaryUrgency: 'voidUrgency',
  lossOfConsciousness: 'loss',
  syncope: 'loss',
  heartburn: 'burnEpisode',
  dysphagia: 'swallowTrouble',
  odynophagia: 'swallowPain',
  nausea: 'giNausea',
  vomiting: 'giVomit',
  diarrhoea: 'looseEpisode',
  sputum: 'phlegmRaised',
  snoring: 'snoreReport',
}

export const attribution = {
  patient: {
    positive: L('The patient reports ', 'أُبلغ عن '),
    negative: L('The patient denies ', 'نُفي وجود '),
  },
  collateral: {
    positive: L('The informant reports ', 'يذكر المرافق وجود '),
    negative: L('The informant denies ', 'ينفي المرافق وجود '),
  },
  student: {
    positive: L('The student records ', 'وثّق الطالب وجود '),
    negative: L('The student records the absence of ', 'وثّق الطالب غياب '),
  },
}

export const incompleteRecovery = L(
  'incomplete recovery from this episode',
  'عدم اكتمال التعافي من هذه النوبة',
)

export const introduction = {
  history: L('The reported medical history includes ', 'بحسب الإفادة، يشمل التاريخ المرضي '),
  contrast: L(' but denies ', ' ونُفي وجود '),
  initial: L('The presenting concern is ', 'تتعلّق الاستشارة ب'),
  grouped: L('This episode was explored for ', 'شمل الاستفسار في هذه النوبة '),
  separateGroup: L('A separate episode was explored for ', 'شمل الاستفسار في نوبة منفصلة '),
  additional: L('The history also includes ', 'ومن الشكاوى الأخرى '),
  repeated: L('A separate episode concerns ', 'وتتعلّق نوبة منفصلة ب'),
}

// Total volume is a direct comparison with baseline. Preserve its direction and
// source even when the patient reports no increase or no consistent pattern.
export function outputOpening(source: Informant, amount: string, repeated: boolean, lang: Lang) {
  const attribution = {
    patient: L('The patient reports', 'أفاد المريض'),
    collateral: L('The informant reports', 'أفاد المرافق'),
    student: L('The student records', 'وثّق الطالب'),
  }[source][lang]
  const episode = repeated ? L(' during a separate episode', ' في نوبة منفصلة')[lang] : ''
  return lang === 'ar'
    ? attribution + ' بأن إجمالي كمية البول خلال ٢٤ ساعة ' + amount + episode + '.'
    : attribution + ' that total urine volume over 24 hours was ' + amount + episode + '.'
}

// Only for authored binary phrases. Keep the time qualifier exactly once.
// Never apply these substitutions to the original complaint or a free-text answer.
export function separateEpisode(phrase: string, lang: Lang) {
  return lang === 'ar'
    ? phrase.replace(/ (خلال|أثناء) (هذه )?(النوبة|الفترة)$/, '') + ' خلال نوبة منفصلة'
    : phrase.replace(/ (during|around) (this|the) (episode|period)$/, '') + ' during a separate episode'
}

export function chestLocation(site: string, diffuse: boolean, lang: Lang) {
  if (lang === 'ar') return 'في ' + site
  return diffuse ? 'across the chest' : 'in the ' + site
}

// These measures follow بعد, نحو or مسافة in the authored templates.
// Inflect only structured numbers, never units inside a quoted answer.
export function arabicMeasure(value: number, unit: 'دقيقة' | 'متر') {
  const minutes = unit === 'دقيقة'
  if (value === 1) return minutes ? 'دقيقة واحدة' : 'متر واحد'
  if (value === 2) return minutes ? 'دقيقتين' : 'مترين'
  const plural = value % 100 >= 3 && value % 100 <= 10
  return value + ' ' + (plural ? (minutes ? 'دقائق' : 'أمتار') : unit)
}

export function voidingCounts(daytime: boolean, current: number, usual: number, lang: Lang) {
  if (lang === 'ar') {
    const action = daytime ? 'التبوّل أثناء اليقظة' : 'الاستيقاظ للتبوّل ليلًا'
    const interval = daytime ? ' يوميًا' : ''
    const baseline = daytime ? 'نحو ' : ''
    return (
      'بلغ عدد مرّات ' +
      action +
      ' نحو ' +
      current +
      interval +
      ' خلال النوبة، مقابل ' +
      baseline +
      usual +
      ' في المعتاد.'
    )
  }
  if (daytime) {
    const unit = current === 1 ? 'void' : 'voids'
    return `Daytime frequency was about ${current} ${unit} per day, compared with about ${usual} before this episode.`
  }
  const unit = current === 1 ? 'awakening' : 'awakenings'
  return `The patient reports about ${current} ${unit} per night to urinate, compared with ${usual} before this episode.`
}

const painNames = {
  joint: L('Joint pain', 'ألم المفاصل'),
  back: L('Back pain', 'ألم الظهر'),
  muscle: L('Muscle pain', 'ألم العضلات'),
}

export function painScores(site: keyof typeof painNames, peak: number, current: number, lang: Lang) {
  const name = painNames[site][lang]
  return lang === 'ar'
    ? 'بلغت شدّة ' + name + ' في ذروته ' + peak + ' من ١٠، وتبلغ حاليًا ' + current + ' من ١٠.'
    : name + ' peaked at ' + peak + '/10 and is now ' + current + '/10.'
}
