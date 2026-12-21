import {
  movementPaths,
  deficitPaths,
  nodeSweatPaths,
  fatiguePallorPaths,
  haemPaths,
  waterPaths,
  upperPaths,
  swallowPaths,
  bowelPaths,
  stoolPaths,
} from './catalog.ts'
import { L, type Symptom } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const initial = group('urgent', 'bloodNhs', 'critical', 'haemoptysis')
const blood = group('bleeding', 'bloodHistory', 'important', 'haemoptysis')
const mucus = group('sputum', 'phlegmChanges', 'important', 'sputum')
const associated = group('associated', 'bloodHistory', 'important', 'haemoptysis')
const exposure = group('exposures', 'bloodHistory', 'important', 'haemoptysis')
const history = group('history', 'bloodHistory')
const also: Symptom[] = ['sputum']
const both: Symptom[] = ['sputum', 'haemoptysis']
const phlegmCheck: { also: Symptom[] } = { also: ['haemoptysis', 'wheeze', 'pleuritic'] }
const phlegm = { also: ['haemoptysis'] } satisfies { also: Symptom[] }
const text = { field: free }
const withPhlegm = { ...phlegm, when: is('phlegmRaised') }

const possibleBlood = possible('bloodNow', 'bloodOther')
const withBlood = { also, when: possibleBlood }
const respiratoryOverlap: Symptom[] = ['sputum', 'wheeze', 'pleuritic']
const bloodCheck = { also: respiratoryOverlap, when: possibleBlood }
export const bleedingChecks = [
  initial(
    'bloodNow',
    L('Coughing up possible blood now', 'احتمال خروج دم مع السعال الآن'),
    L(
      'Are you coughing up anything that looks like blood right now, even streaks?',
      'هل يطلع مع الكحة الآن شيء يشبه الدم ولو على شكل خطوط؟',
    ),
    L('coughing up possible blood now', 'خروج ما يشبه الدم مع السعال حاليًا'),
    { also: [...respiratoryOverlap, 'haematemesis', 'bleeding'] },
  ),
  initial(
    'bloodOther',
    L('Possible blood at other times or without coughing', 'دم محتمل في وقت آخر أو دون سعال'),
    L(
      'Have you noticed possible blood in spit or phlegm at other times this episode or without coughing, even a spot?',
      'لاحظت شيء يشبه الدم في اللعاب أو البلغم بوقت ثاني في هالنوبة أو بدون كحة، ولو نقطة؟',
    ),
    L(
      'possible blood in spit or phlegm at other times in this episode or without coughing',
      'ما يشبه الدم في اللعاب أو البلغم في وقت آخر من النوبة أو دون سعال',
    ),
    { also: respiratoryOverlap },
  ),
  initial(
    'bloodBeyond',
    L('More than a few spots or streaks', 'أكثر من بضع نقاط أو خطوط'),
    L(
      'Did what looked like blood ever amount to more than a few spots or streaks this time?',
      'هل زاد اللي يشبه الدم في هالنوبة عن بضع نقاط أو خطوط في أي مرة؟',
    ),
    L(
      'more than a few spots or streaks of possible blood in this episode',
      'ما يزيد على بضع نقاط أو خطوط من دم محتمل خلال النوبة',
    ),
    bloodCheck,
  ),
  initial(
    'bloodFaster',
    L('Increasing rate', 'تسارع خروج الدم المحتمل'),
    L(
      'Is what looks like blood coming up faster or in increasing amounts?',
      'هل اللي يشبه الدم يطلع أسرع أو بكميات تزداد؟',
    ),
    L('an increasing rate or amount of possible bleeding', 'تزايد سرعة أو كمية النزف المحتمل'),
    { ...bloodCheck, ref: 'bloodReview' },
  ),
  initial(
    'clearAirway',
    L('Unable to clear the airway now', 'تعذّر تنظيف مجرى التنفس الآن'),
    L(
      'Right now, is anything blocking your breathing that you cannot cough out?',
      'هل فيه شيء يسدّ مجرى النفس الآن وما تقدر تطلّعه بالكحة؟',
    ),
    L(
      'an obstruction to breathing that cannot be cleared by coughing now',
      'ما يعيق التنفس ولا يمكن إخراجه بالسعال الآن',
    ),
    { also: respiratoryOverlap, ref: 'bloodReview' },
  ),
  initial(
    'bloodBreath',
    L('Breathing difficulty at the time', 'صعوبة التنفس وقتها'),
    L(
      'Was it hard to breathe when you noticed the possible blood?',
      'هل كان التنفس صعب وقت ما شفت اللي يشبه الدم؟',
    ),
    L('difficulty breathing at the time of possible bleeding', 'صعوبة في التنفس وقت النزف المحتمل'),
    bloodCheck,
  ),
  initial(
    'bloodPain',
    L('Chest or upper back pain at the time', 'ألم الصدر أو أعلى الظهر وقتها'),
    L(
      'Did your chest or upper back hurt when you noticed the possible blood?',
      'هل حسّيت بألم في صدرك أو أعلى ظهرك وقت ما شفت اللي يشبه الدم؟',
    ),
    L(
      'chest or upper back pain at the time of possible bleeding',
      'ألم في الصدر أو أعلى الظهر وقت النزف المحتمل',
    ),
    bloodCheck,
  ),
  initial(
    'bloodRapid',
    L('Very fast heartbeat at the time', 'تسارع شديد في النبض وقتها'),
    L(
      'Did your heart beat very fast when you noticed the possible blood?',
      'حسّيت إن قلبك يدق بسرعة شديدة وقت ما شفت اللي يشبه الدم؟',
    ),
    L(
      'a very fast heartbeat at the time of possible bleeding',
      'تسارع شديد في ضربات القلب وقت النزف المحتمل',
    ),
    bloodCheck,
  ),
  initial(
    'coughWorse',
    L('Severe or rapidly worsening cough', 'سعال شديد أو يتفاقم بسرعة'),
    L(
      'Have you had a very bad or rapidly worsening cough during this episode?',
      'هل جاتك كحة شديدة أو زادت بسرعة في هالنوبة؟',
    ),
    L(
      'a severe or rapidly worsening cough during this episode',
      'سعال شديد أو سريع التفاقم أثناء النوبة',
    ),
    { also: respiratoryOverlap, ref: 'phlegmNhs' },
  ),
  initial(
    'breathWorse',
    L('New or worse breathlessness', 'ضيق نفس جديد أو أشد'),
    L(
      'During this episode have you felt short of breath for the first time or more than usual?',
      'خلال هالنوبة، هل حسّيت بضيق نفس لأول مرة أو أكثر من المعتاد؟',
    ),
    L(
      'new or increased breathlessness during this episode',
      'ضيق نفس جديد أو أشد من المعتاد أثناء النوبة',
    ),
    { also: respiratoryOverlap, ref: 'phlegmNhs' },
  ),
]

// Separate what was seen from where the person thinks it started.
export const expectoration = [
  blood(
    'bloodOrigin',
    L('Possible origin', 'المصدر المحتمل'),
    L(
      'Where do you think it might have come from? It’s fine if you cannot tell.',
      'من وين تتوقع إنه طلع؟ عادي إذا ما قدرت تحدد.',
    ),
    L(
      'The suggested origin of the possible blood was {}.',
      'المصدر المحتمل لما يشبه الدم حسب الإفادة {}.',
    ),
    {
      ...withBlood,
      field: choice({
        airway: L('the chest or airways', 'الصدر أو مجرى التنفس'),
        upper: L('the nose, mouth or throat', 'الأنف أو الفم أو الحلق'),
        stomach: L('the stomach', 'المعدة'),
        other: L('another site', 'موضع آخر'),
        unclear: L('unclear or possibly more than one site', 'غير واضح أو قد يكون أكثر من موضع'),
      }),
    },
  ),
  blood(
    'bloodClues',
    L('Reasons for uncertainty', 'أسباب عدم اليقين'),
    L('What made it difficult to tell where it came from?', 'وش اللي صعّب عليك تحديد المصدر؟'),
    L('Uncertainty about the source was described as {}.', 'سبب عدم وضوح المصدر حسب الإفادة {}.'),
    { also, ...text, when: is('bloodOrigin', 'unclear') },
  ),
  blood(
    'bloodSequence',
    L('Sequence of events', 'تسلسل الأحداث'),
    L(
      'What happened just before it appeared, such as coughing, clearing your throat, nausea or retching?',
      'وش صار قبل ما يطلع مباشرة، مثل الكحة أو التنحنح أو الغثيان أو محاولة الاستفراغ؟',
    ),
    L(
      'Events before possible bleeding were described as {}.',
      'تسلسل الأحداث قبل النزف المحتمل حسب الإفادة {}.',
    ),
    { ...withBlood, ...text },
  ),
  blood(
    'noseMouth',
    L('Nasal or oral bleeding', 'نزف الأنف أو الفم'),
    L(
      'Did you notice bleeding from your nose, gums or mouth, including overnight?',
      'لاحظت نزف من الأنف أو اللثة أو الفم حتى في الليل؟',
    ),
    L('bleeding from the nose, gums or mouth', 'نزف من الأنف أو اللثة أو الفم'),
    { ...withBlood, ref: 'bloodReview' },
  ),
  blood(
    'noseTiming',
    L('Drainage and timing', 'نزول الإفرازات والتوقيت'),
    L(
      'Where and when was this? Did you feel anything running down your throat?',
      'وين ومتى كان النزف؟ حسّيت بشيء ينزل خلف الحلق؟',
    ),
    L('Nasal or oral symptoms and timing were described as {}.', 'وصف أعراض الأنف أو الفم وتوقيتها {}.'),
    { also, ...text, when: is('noseMouth') },
  ),
  blood(
    'bloodAppearance',
    L('Appearance and mixture', 'المظهر وما اختلط به'),
    L(
      'What did it look like, including colour, froth, streaks and anything mixed in, such as phlegm or food?',
      'كيف كان شكله ولونه؟ فيه رغوة أو خطوط أو شيء مخلوط معه مثل بلغم أو أكل؟',
    ),
    L('The material possibly containing blood was described as {}.', 'وصف ما قد يحتوي على دم {}.'),
    { ...withBlood, ...text, ref: 'bloodReview' },
  ),
  blood(
    'bloodAmount',
    L('Amount in own words', 'الكمية حسب الوصف'),
    L(
      'How much looked like blood each time, apart from phlegm or saliva? Describe only what you could tell, without guessing.',
      'كم كان اللي يشبه الدم كل مرة غير البلغم أو اللعاب؟ صف اللي قدرت تميّزه بدون تخمين.',
    ),
    L(
      'The amount that looked like blood each time was described as {}.',
      'وصف كمية الدم المحتمل في كل مرة {}.',
    ),
    { ...withBlood, ...text },
  ),
  blood(
    'bloodEstimate',
    L('Limits of the estimate', 'حدود تقدير الكمية'),
    L(
      'How well could you distinguish the amount that looked like blood from the rest?',
      'إلى أي درجة قدرت تميّز كميته عن باقي اللي طلع؟',
    ),
    L(
      'The reported ability to distinguish the amount was {}.',
      'القدرة على تمييز الكمية حسب الإفادة {}.',
    ),
    {
      ...withBlood,
      ref: 'bloodReview',
      field: choice({
        clear: L('good', 'جيدة'),
        limited: L('limited', 'محدودة'),
        none: L('absent', 'معدومة'),
      }),
    },
  ),
  blood(
    'bloodTiming',
    L('First and latest occurrence', 'أول وآخر مرة'),
    L(
      'When did you first and most recently notice it? How suddenly did it start and how long did it last?',
      'متى أول وآخر مرة لاحظته؟ كيف كانت سرعة البداية وكم استمر؟',
    ),
    L('Timing of the possible bleeding was described as {}.', 'توقيت النزف المحتمل حسب الإفادة {}.'),
    { ...withBlood, ...text },
  ),
  blood(
    'bloodRepeated',
    L('Repeated during this episode', 'التكرار خلال النوبة'),
    L('Did this happen more than once during this episode?', 'تكرر هالشي أكثر من مرة في هالنوبة؟'),
    L('repeated possible bleeding within this episode', 'تكرار النزف المحتمل خلال هذه النوبة'),
    withBlood,
  ),
  blood(
    'bloodIntervals',
    L('Frequency and trend', 'التكرار والتغيّر'),
    L(
      'How many times, how far apart and how did the amount change between times?',
      'كم مرة وكم كان الفاصل بينها وكيف تغيّرت الكمية من مرة للثانية؟',
    ),
    L('Frequency, intervals and changes were described as {}.', 'وصف التكرار والفواصل والتغيّرات {}.'),
    { also, ...text, when: is('bloodRepeated') },
  ),
  blood(
    'bloodBefore',
    L('Previous episodes', 'نوبات سابقة'),
    L(
      'Before this episode, had you ever brought up anything that looked like blood?',
      'قبل هالنوبة، سبق وطلع من فمك شيء يشبه الدم؟',
    ),
    L('previous episodes of bringing up possible blood', 'نوبات سابقة لخروج ما يشبه الدم من الفم'),
    { also: ['haematemesis'] },
  ),
  blood(
    'bloodPriorCourse',
    L('Earlier pattern and assessment', 'النمط والتقييم سابقًا'),
    L(
      'When, how often and under what circumstances? What was different this time and what were you told after any checks?',
      'متى وكم مرة وفي أي ظروف؟ وش المختلف هالمرة ووش قالوا لك بعد أي فحوصات؟',
    ),
    L(
      'The previous pattern and any assessment were reported as {}.',
      'النمط السابق وأي تقييم حسب الإفادة {}.',
    ),
    { ...text, when: is('bloodBefore'), also: ['haematemesis'] },
  ),
  mucus(
    'phlegmRaised',
    L('Phlegm this episode', 'بلغم في هذه النوبة'),
    L(
      'Have you brought up anything you think might be phlegm during this episode, even without a cough?',
      'خلال هالنوبة هل طلع شيء تعتقد إنه بلغم حتى لو بدون كحة؟',
    ),
    L('possible phlegm brought up during this episode', 'خروج ما قد يكون بلغمًا خلال هذه النوبة'),
    phlegmCheck,
  ),
  mucus(
    'phlegmOrigin',
    L('Perceived source', 'المصدر حسب الإفادة'),
    L(
      'Where did it seem to come from? It is fine if this was hard to tell.',
      'من وين حسّيت إنه طلع؟ عادي إذا صعب عليك تحدد.',
    ),
    L('The perceived source of the material was {}.', 'مصدر المادة حسب الانطباع {}.'),
    {
      ...phlegmCheck,
      ref: 'cough',
      when: possible('phlegmRaised'),
      field: choice({
        chest: L('the chest', 'الصدر'),
        upper: L('the nose or throat', 'الأنف أو الحلق'),
        mouth: L('the mouth or saliva', 'الفم أو اللعاب'),
        unclear: L('mixed or unclear', 'مختلط أو غير واضح'),
      }),
    },
  ),
  mucus(
    'phlegmSequence',
    L('How it came up', 'طريقة خروج المادة'),
    L(
      'How did it come up? What could you tell about coughing, throat clearing or drainage from your nose?',
      'كيف طلع؟ وش لاحظت عن الكحة أو التنحنح أو نزول إفرازات من الأنف؟',
    ),
    L('The account of how the material came up was {}.', 'كيفية خروج المادة حسب الإفادة {}.'),
    { ...withPhlegm, ...text, ref: 'cough' },
  ),
  mucus(
    'phlegmDay',
    L('Daily amount', 'الكمية اليومية'),
    L(
      'About how much phlegm comes up over a day? What are you comparing it with?',
      'تقريبًا كم يطلع بلغم خلال اليوم؟ وبإيش تقارن الكمية؟',
    ),
    L('Daily phlegm amount was described as {}.', 'وصف كمية البلغم اليومية {}.'),
    { ...withPhlegm, ...text },
  ),
  mucus(
    'phlegmLook',
    L('Colour and consistency', 'اللون والقوام'),
    L(
      'What colour is it? How thick or sticky is it? What has changed?',
      'وش لونه؟ كيف قوامه ولزوجته وكيف تغيّر؟',
    ),
    L('Phlegm appearance and consistency were described as {}.', 'وصف مظهر البلغم وقوامه {}.'),
    { ...phlegmCheck, when: is('phlegmRaised'), ...text },
  ),
  mucus(
    'phlegmOdour',
    L('Change in smell', 'تغيّر الرائحة'),
    L('Does it smell different from usual or unpleasant?', 'هل رائحته مختلفة عن المعتاد أو كريهة؟'),
    L('an altered or unpleasant phlegm odour', 'رائحة بلغم متغيّرة أو كريهة'),
    { ...withPhlegm, ref: 'odour' },
  ),
  mucus(
    'phlegmTiming',
    L('Pattern over the day', 'النمط خلال اليوم'),
    L(
      'When and how often does it come up? Does lying down or getting up make a difference?',
      'متى وكم مرة يطلع؟ يفرق إذا انسدحت أو قمت؟',
    ),
    L(
      'Phlegm timing and positional pattern were described as {}.',
      'وصف توقيت البلغم وعلاقته بالوضعية {}.',
    ),
    { ...withPhlegm, ...text, ref: 'cough' },
  ),
  mucus(
    'phlegmUsual',
    L('Usual phlegm', 'البلغم المعتاد'),
    L(
      'Did you regularly bring up phlegm before this episode?',
      'قبل هالنوبة كان يطلع معك بلغم بشكل معتاد؟',
    ),
    L('regular phlegm production before this episode', 'خروج البلغم بانتظام قبل هذه النوبة'),
    phlegm,
  ),
  mucus(
    'phlegmBaseline',
    L('Baseline and comparison', 'المعتاد والمقارنة'),
    L(
      'What amount, colour and thickness were usual for you? How does this compare?',
      'وش كان المعتاد عندك من ناحية الكمية واللون والقوام؟ وكيف تقارنها بالوضع الحالي؟',
    ),
    L('Usual phlegm and comparison were described as {}.', 'وصف البلغم المعتاد والمقارنة به {}.'),
    { ...phlegm, ...text, when: is('phlegmUsual') },
  ),
  mucus(
    'phlegmClear',
    L('Difficulty bringing it up', 'صعوبة إخراج البلغم'),
    L(
      'Does it feel like there is phlegm that is difficult to bring up?',
      'تحس إن فيه بلغم يصعب عليك تطلّعه؟',
    ),
    L('difficulty bringing up suspected phlegm', 'صعوبة في إخراج ما يبدو أنه بلغم'),
    { ref: 'phlegmNhs' },
  ),
  mucus(
    'phlegmClearChange',
    L('Change in clearance', 'تغيّر القدرة على إخراجه'),
    L(
      'How has this changed? What makes it easier or harder to bring up?',
      'كيف تغيّرت الصعوبة؟ وش يسهّل أو يصعّب خروجه؟',
    ),
    L('Changes in difficulty clearing phlegm were described as {}.', 'وصف تغيّر صعوبة إخراج البلغم {}.'),
    { ...text, when: is('phlegmClear'), ref: 'phlegmNhs' },
  ),
  mucus(
    'phlegmReturns',
    L('Previous similar spells', 'نوبات مشابهة سابقة'),
    L(
      'Have you had similar spells of phlegm symptoms before?',
      'سبق وجاتك نوبات مشابهة من مشاكل البلغم؟',
    ),
    L('earlier similar spells of phlegm symptoms', 'نوبات مشابهة سابقة من أعراض البلغم'),
  ),
  mucus(
    'phlegmSpells',
    L('Frequency and recovery', 'التكرار والتعافي'),
    L(
      'How often and for how long? What was it like between spells and what did previous checks show, if known?',
      'كم مرة وكم تستمر؟ كيف كان الوضع بين النوبات ووش قالوا لك عن أي فحوصات سابقة؟',
    ),
    L(
      'Previous spells, recovery and checks were described as {}.',
      'وصف النوبات السابقة والتعافي والفحوصات {}.',
    ),
    { ...text, when: is('phlegmReturns'), ref: 'phlegmNhs' },
  ),
  associated(
    'nightSweats',
    L('Night sweats', 'تعرّق ليلي'),
    L('Have you been sweating at night lately?', 'هل صرت تتعرّق في الليل مؤخرًا؟'),
    L('recent night sweats', 'تعرّق ليلي مؤخرًا'),
    {
      also: [
        ...respiratoryOverlap,
        'weightLoss',
        'recurrentInfections',
        ...fatiguePallorPaths,
        ...nodeSweatPaths,
      ],
      ref: 'tbSaudi',
    },
  ),
  associated(
    'weightLoss',
    L('Unintended weight loss', 'نقص الوزن دون قصد'),
    L('Have you lost weight without trying recently?', 'نقص وزنك مؤخرًا بدون ما تقصد؟'),
    L('recent unintended weight loss', 'نقص الوزن مؤخرًا دون قصد'),
    {
      also: [
        ...respiratoryOverlap,
        ...bowelPaths,
        ...upperPaths,
        'jaundice',
        ...waterPaths,
        ...nodeSweatPaths,
        'recurrentInfections',
        ...fatiguePallorPaths,
      ],
      priority: 'critical',
    },
  ),
  associated(
    'legSymptoms',
    L('Leg pain or swelling', 'ألم أو تورّم في الساق'),
    L(
      'Any pain or swelling in either leg with this episode?',
      'مع هالنوبة لاحظت ألم أو تورّم في أي ساق؟',
    ),
    L('leg pain or swelling with this episode', 'ألم أو تورّم في الساق أثناء النوبة'),
    { also: ['pleuritic'] },
  ),
  associated(
    'bloodLegPattern',
    L('Leg symptoms and timing', 'أعراض الساق وتوقيتها'),
    L('Which leg, what changed and when?', 'أي ساق ووش تغيّر ومتى؟'),
    L('Leg symptoms and timing were described as {}.', 'وصف أعراض الساق وتوقيتها {}.'),
    { also: ['pleuritic'], ...text, when: is('legSymptoms') },
  ),
  exposure(
    'airIrritant',
    L('Irritants around onset', 'مهيجات عند بداية الأعراض'),
    L(
      'Were you around smoke, dust, fumes or other irritants when this started?',
      'وقت ما بدأت المشكلة، كنت قريب من دخان أو غبار أو أبخرة أو مهيجات ثانية؟',
    ),
    L('exposure to airborne irritants around onset', 'تعرّض لمهيجات في الهواء عند بداية الأعراض'),
    { also: respiratoryOverlap, ref: 'cough' },
  ),
  exposure(
    'airTiming',
    L('Timing around exposure', 'التوقيت مع التعرّض'),
    L(
      'What was in the air, for how long and how did symptoms vary during and away from it?',
      'وش كان في الهواء ولكم من الوقت؟ وكيف تغيّرت الأعراض وقت التعرّض وبعيد عنه؟',
    ),
    L('The exposure and symptom pattern were described as {}.', 'وصف التعرّض ونمط الأعراض {}.'),
    { also: respiratoryOverlap, ...text, when: is('airIrritant'), ref: 'cough' },
  ),
  exposure(
    'longJourney',
    L('Long travel before onset', 'سفر طويل قبل البداية'),
    L(
      'Was there a long journey shortly before this started?',
      'سافرت مسافة طويلة قبل بداية هالمشكلة بوقت قصير؟',
    ),
    L('long travel shortly before onset', 'سفر طويل قبل البداية بوقت قصير'),
    { also: ['pleuritic'] },
  ),
  exposure(
    'airwayProcedure',
    L('Recent airway procedure', 'إجراء حديث في مجرى التنفس'),
    L(
      'Have you recently had a lung biopsy, a camera examination of your airways or a breathing tube?',
      'أخذوا منك خزعة من الرئة مؤخرًا أو سوّوا لك منظار للشعب أو ركّبوا لك أنبوب تنفس؟',
    ),
    L(
      'a recent lung biopsy, airway scope or breathing tube',
      'خزعة رئة أو تنظير شعب أو أنبوب تنفس مؤخرًا',
    ),
    { ref: 'bloodReview' },
  ),
  exposure(
    'procedureTiming',
    L('Procedure and timing', 'الإجراء وتوقيته'),
    L('What was done and when in relation to this episode?', 'وش الإجراء ومتى كان بالنسبة لهالنوبة؟'),
    L('The procedure and timing were described as {}.', 'وصف الإجراء وتوقيته {}.'),
    { ...text, when: is('airwayProcedure'), ref: 'bloodReview' },
  ),
  initial(
    'bloodDevice',
    L('Tracheostomy or pulmonary artery catheter', 'فغر الرغامى أو قسطرة الشريان الرئوي'),
    L(
      'Do you have a breathing opening in your neck or a tube called a pulmonary artery catheter?',
      'عندك فتحة تنفس في الرقبة أو أنبوب يسمّى قسطرة الشريان الرئوي؟',
    ),
    L('a tracheostomy or pulmonary artery catheter', 'فغر الرغامى أو قسطرة في الشريان الرئوي'),
    { when: possibleBlood, ref: 'bloodHistory' },
  ),
  history(
    'tbContact',
    L('Possible TB contact', 'مخالطة محتملة لمصاب بالسل'),
    L(
      'Have you been in close contact with someone who may have had tuberculosis?',
      'خالطت عن قرب أحد ممكن كان عنده سل (درن)؟',
    ),
    L(
      'close contact with someone who may have had tuberculosis',
      'مخالطة قريبة لشخص يُحتمل أنه كان مصابًا بالسل',
    ),
    { relevantTo: [...both, 'pleuritic', ...nodeSweatPaths], ref: 'tbSaudi' },
  ),
  history(
    'tbContext',
    L('Contact timing and duration', 'توقيت المخالطة ومدتها'),
    L(
      'About when and for how long? Please leave out names and addresses.',
      'تقريبًا متى وكم استمرت المخالطة؟ بدون أسماء أو عناوين.',
    ),
    L(
      'Timing and duration of possible contact were described as {}.',
      'وصف توقيت المخالطة المحتملة ومدتها {}.',
    ),
    { relevantTo: [...both, 'pleuritic', ...nodeSweatPaths], ...text, when: is('tbContact') },
  ),
  history(
    'chestInfections',
    L('Repeated chest infections', 'عدوى صدرية متكررة'),
    L('Have you had repeated chest infections?', 'سبق وتكررت عندك التهابات في الصدر؟'),
    L('recurrent chest infections', 'التهابات صدرية متكررة'),
    { ref: 'phlegmNhs', relevantTo: [...both, ...swallowPaths] },
  ),
  history(
    'bleedingTendency',
    L('Bleeding history', 'سوابق النزف'),
    L(
      'Have you had unusual bleeding, easy bruising or a diagnosed bleeding disorder?',
      'سبق وصار عندك نزف غير معتاد أو تطلع لك كدمات بسهولة أو شخّصوا عندك اضطراب نزف؟',
    ),
    L(
      'unusual bleeding, easy bruising or a known bleeding disorder',
      'نزف غير معتاد أو سهولة حدوث كدمات أو اضطراب نزف معروف',
    ),
    { relevantTo: [...both, 'haematemesis', ...stoolPaths] },
  ),
  group('medicines', 'bloodHistory')(
    'antithrombotic',
    L('Anticoagulants or antiplatelets', 'مضادات التخثر أو الصفائح'),
    L(
      'Are you taking a blood thinner, including any medicine that keeps platelets from sticking together?',
      'تستخدم مميّع للدم، بما فيه أي دواء يمنع تجمع الصفائح؟',
    ),
    L('current anticoagulant or antiplatelet use', 'استخدام مضاد للتخثر أو للصفائح حاليًا'),
    {
      relevantTo: [
        ...both,
        'haematemesis',
        ...stoolPaths,
        ...haemPaths,
        ...fatiguePallorPaths,
        ...deficitPaths,
        ...movementPaths,
      ],
    },
  ),
  exposure(
    'bloodMedicineTiming',
    L('Medicine timing in this episode', 'توقيت الدواء في هذه النوبة'),
    L(
      'When did you take it in relation to this episode? Were there recent changes?',
      'متى أخذته بالنسبة لهالنوبة؟ صار تغيير مؤخرًا؟',
    ),
    L('Blood thinner timing and changes were described as {}.', 'وصف توقيت مميّع الدم وأي تغييرات {}.'),
    {
      also: [
        ...also,
        'haematemesis',
        ...stoolPaths,
        ...haemPaths,
        ...fatiguePallorPaths,
        ...deficitPaths,
        ...movementPaths,
      ],
      ...text,
      when: is('antithrombotic'),
    },
  ),
]
