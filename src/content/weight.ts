import { L, type Question } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, unintendedLoss } from './sources.ts'

const down = group('urgent', 'lossHistory', 'critical', 'weightLoss')
const up = group('urgent', 'gainHistory', 'critical', 'weightGain')
const loss = group('weight', 'lossHistory', 'important', 'weightLoss')
const gain = group('weight', 'gainHistory', 'important', 'weightGain')
const both = { also: ['weightGain'] } satisfies Pick<Question, 'also'>
const text = { field: free }
const intent = choice({
  planned: L('intentional', 'مقصودًا'),
  unplanned: L('unintentional', 'غير مقصود'),
  partial: L('only partly intentional', 'مقصودًا جزئيًا فقط'),
})

export const weightChecks = [
  down(
    'weightDown',
    L('Weight loss this time', 'نقص الوزن هذه المرّة'),
    L('During this period, did your weight go down?', 'خلال هالفترة، نقص وزنك؟'),
    L('weight loss during this period', 'نقص الوزن خلال هذه الفترة'),
  ),
  up(
    'weightUp',
    L('Weight gain this time', 'زيادة الوزن هذه المرّة'),
    L('During this period, did your weight go up?', 'خلال هالفترة، زاد وزنك؟'),
    L('weight gain during this period', 'زيادة الوزن خلال هذه الفترة'),
  ),
  down(
    'lossIntent',
    L('Intent of weight loss', 'القصد من نقص الوزن'),
    L(
      'How much of that loss, if any, were you aiming for?',
      'كنت ناوي تنزّل وزنك بهالمقدار كلّه، أو بجزء منه، أو نزل من غير قصد؟',
    ),
    L('The weight loss was {}.', 'كان نقص الوزن {}.'),
    { when: is('weightDown'), field: intent, ref: 'lossReview' },
  ),
  up(
    'gainIntent',
    L('Intent of weight gain', 'القصد من زيادة الوزن'),
    L(
      'How much of that gain, if any, were you aiming for?',
      'كنت ناوي تزيد وزنك بهالمقدار كلّه، أو بجزء منه، أو زاد من غير قصد؟',
    ),
    L('The weight gain was {}.', 'كان اكتساب الوزن {}.'),
    { when: is('weightUp'), field: intent },
  ),
]

export const weightHistory = [
  loss(
    'weightStart',
    L('First noticed', 'أول ملاحظة'),
    L('When did you first notice a change this time?', 'متى انتبهت إن وزنك بدأ يتغيّر هالمرّة؟'),
    L('The change was first noticed {}.', 'لوحظ التغيّر أول مرة {}.'),
    { ...both, ...text },
  ),
  loss(
    'lossAmount',
    L('Amount lost and interval', 'مقدار النقص ومدّته'),
    L(
      'About how much did you lose, in what units and over what period?',
      'كم نقص وزنك تقريبًا؟ بأي وحدة حسبته، وخلال كم من الوقت؟',
    ),
    L('Reported weight loss and interval were {}.', 'مقدار نقص الوزن ومدّته حسب الإفادة {}.'),
    { ...text, when: is('weightDown') },
  ),
  gain(
    'gainAmount',
    L('Amount gained and interval', 'مقدار الزيادة ومدّتها'),
    L(
      'About how much did you gain, in what units and over what period?',
      'كم زاد وزنك تقريبًا؟ بأي وحدة حسبته، وخلال كم من الوقت؟',
    ),
    L('Reported weight gain and interval were {}.', 'مقدار زيادة الوزن ومدّتها حسب الإفادة {}.'),
    { ...text, when: is('weightUp') },
  ),
  loss(
    'weightMeasured',
    L('Scale readings', 'قياسات الميزان'),
    L('Do you have readings from a scale to compare?', 'عندك قياسات من الميزان تقدر تقارن بينها؟'),
    L('weight measurements available for comparison', 'قياسات للوزن متاحة للمقارنة'),
    both,
  ),
  loss(
    'weightReadings',
    L('Earlier and later weights', 'الوزن السابق واللاحق'),
    L(
      'What were the readings before and since, with units and approximate dates? Were the weighing conditions similar?',
      'كم كان الوزن قبل وكم صار، بأي وحدة ومتى تقريبًا؟ وكانت ظروف القياس متشابهة؟',
    ),
    L('The reported weights and dates were {}.', 'قياسات الوزن وتواريخها حسب الإفادة {}.'),
    { ...both, ...text, when: is('weightMeasured') },
  ),
  loss(
    'weightClues',
    L('Other evidence of change', 'مؤشرات أخرى على التغيّر'),
    L(
      'What made you notice, for example how your clothes fit or something someone else noticed?',
      'وش خلّاك تنتبه، مثل تغيّر مقاس الملابس أو ملاحظة أحد حولك؟',
    ),
    L('The basis for the estimate was {}.', 'استند تقدير تغيّر الوزن إلى {}.'),
    { ...both, ...text, when: is('weightMeasured', false) },
  ),
  loss(
    'weightTrend',
    L('Course', 'المسار'),
    L(
      'How quickly did it change? What is happening now, including any reversals?',
      'بأي سرعة تغيّر؟ وش صار بعدها، وهل رجع مثل أول أو لسه يتغيّر؟',
    ),
    L('The reported weight trend was {}.', 'مسار الوزن حسب الإفادة {}.'),
    { ...both, ...text },
  ),
  loss(
    'weightAppetite',
    L('Appetite', 'الشهية'),
    L(
      'Compared with usual, how was your appetite during this period?',
      'هالفترة كيف كانت شهيتك مقارنة بعادتك؟',
    ),
    L('Appetite was {}.', 'كانت الشهية {}.'),
    {
      ...both,
      field: choice({
        less: L('reduced', 'أقل من المعتاد'),
        same: L('unchanged', 'كالمعتاد'),
        more: L('increased', 'أكثر من المعتاد'),
        varies: L('variable', 'متقلّبة'),
      }),
    },
  ),
  loss(
    'weightIntake',
    L('Food and drink', 'الأكل والشرب'),
    L(
      'How did what you actually ate and drank compare with before?',
      'وش تغيّر في نوع وكمية أكلك وشربك مقارنة بأول؟',
    ),
    L(
      'Food and drink compared with baseline were described as {}.',
      'وُصف الأكل والشرب مقارنة بالمعتاد كما يلي {}.',
    ),
    { ...both, ...text },
  ),
  loss(
    'weightActivity',
    L('Activity and exercise', 'النشاط والرياضة'),
    L(
      'What changed, if anything, in your daily activity or exercise?',
      'وش تغيّر في حركتك اليومية أو الرياضة، إذا فيه تغيّر؟',
    ),
    L('The account of physical activity was {}.', 'وُصف النشاط البدني كما يلي {}.'),
    { ...both, ...text, ref: 'lossReview' },
  ),
  loss(
    'weightMedicines',
    L('Timing of medicine use', 'توقيت استعمال الأدوية'),
    L(
      'How did this period relate to starting, stopping or changing any medicines or supplements?',
      'متى كانت هالفترة بالنسبة لبدء أو إيقاف أو تغيير أي دواء أو مكمّل؟',
    ),
    L(
      'Timing relative to medicine or supplement changes was {}.',
      'التوقيت بالنسبة لتغييرات الأدوية أو المكمّلات {}.',
    ),
    { ...both, ...text },
  ),
  loss(
    'weightStress',
    L('Mood and stress · private', 'المزاج والضغوط · على انفراد'),
    L(
      'If comfortable discussing this in private, how were your mood and stress levels then?',
      'إذا يناسبك نتكلّم على انفراد، كيف كان مزاجك والضغوط عليك وقتها؟',
    ),
    L('Mood and stress were described as {}.', 'وُصف المزاج والضغوط كما يلي {}.'),
    { ...both, ...text, ref: 'lossReview' },
  ),
  loss(
    'mealAccess',
    L('Access to meals · private', 'توفّر الوجبات · على انفراد'),
    L(
      'In private, if comfortable, was it difficult to get or prepare enough food?',
      'على انفراد وإذا يناسبك، كان صعب عليك توفّر أو تجهّز أكل يكفيك؟',
    ),
    L('difficulty obtaining or preparing enough food', 'صعوبة في توفير طعام كافٍ أو تحضيره'),
  ),
  loss(
    'mealBarriers',
    L('Barriers to eating', 'عوائق تناول الطعام'),
    L(
      'If you wish, what got in the way and how did that affect your meals?',
      'إذا ودّك، وش اللي صعّب عليك هالشي وكيف أثّر على وجباتك؟',
    ),
    L('Reported barriers to meals were {}.', 'عوائق تناول الوجبات حسب الإفادة {}.'),
    { ...text, when: is('mealAccess') },
  ),
  loss(
    'lossBowel',
    L('Bowel changes', 'تغيّر التبرّز'),
    L(
      'How did the frequency or consistency of your stools change, if at all?',
      'وش تغيّر في عدد مرّات التبرّز أو قوام البراز، إن وجد؟',
    ),
    L('The account of bowel habits was {}.', 'وُصفت عادات التبرّز كما يلي {}.'),
    text,
  ),
  loss(
    'heatSensitivity',
    L('Feeling unusually hot', 'الشعور بحرارة غير معتادة'),
    L('Has the heat bothered you more than usual lately?', 'صرت تتضايق من الحر أكثر من عادتك؟'),
    L('increased sensitivity to heat', 'زيادة التحسّس للحرارة'),
  ),
  gain(
    'coldSensitivity',
    L('Feeling unusually cold', 'الشعور ببرد غير معتاد'),
    L('Have you been feeling cold more often than usual?', 'صرت تحس بالبرد أكثر من عادتك؟'),
    L('feeling cold more often than usual', 'تكرار الشعور بالبرد أكثر من المعتاد'),
    { also: ['fatigue'] },
  ),
  gain(
    'gainConstipation',
    L('Constipation', 'الإمساك'),
    L('Have you had constipation during this period?', 'صار معك إمساك هالفترة؟'),
    L('constipation during this period', 'إمساك خلال هذه الفترة'),
    { also: ['fatigue'] },
  ),
  gain(
    'gainSwelling',
    L('Sites and timing of swelling', 'مواضع التورّم وتوقيته'),
    L(
      'Where is the swelling? When did it begin in relation to the weight change?',
      'وين التورّم؟ ومتى بدأ بالنسبة لتغيّر الوزن؟',
    ),
    L('The sites and timing of swelling were {}.', 'مواضع التورّم وتوقيته حسب الإفادة {}.'),
    { ...text, when: is('oedemaNow') },
  ),
  gain(
    'stoppedSmoking',
    L('Stopping smoking', 'التوقف عن التدخين'),
    L(
      'Had you stopped smoking shortly before or during this period?',
      'وقفت التدخين قبل هالفترة بقليل أو خلالها؟',
    ),
    L(
      'stopping smoking shortly before or during this period',
      'التوقف عن التدخين قبل هذه الفترة بقليل أو خلالها',
    ),
  ),
]

const review = group('weight', 'lossDigestive', 'important', 'weightLoss')
const upperFamily = group('family', 'lossDigestive')
const family = { relevantTo: ['weightLoss'] } satisfies Pick<Question, 'relevantTo'>

// Only the person reporting the loss can distinguish an unintended component
// from the total change. A lack of intent does not mean a cause was sought.
export const lossReview = [
  review(
    'lossBeyondPlan',
    L('Loss beyond the goal', 'النقص الزائد عن الهدف'),
    L(
      'How much did you mean to lose? How much came off beyond that and over what time?',
      'كم كنت ناوي تنزّل؟ وكم نزل زيادة عن اللي قصدته وخلال كم من الوقت؟',
    ),
    L(
      'The intended and additional losses were described as {}.',
      'وُصف النقص المقصود وما زاد عليه كما يلي {}.',
    ),
    { ...text, when: is('lossIntent', 'partial') },
  ),
  review(
    'lossContinuing',
    L('Ongoing unintended loss', 'استمرار النقص دون قصد'),
    L('Are you still losing weight without trying?', 'إلى الحين وزنك ينزل من غير ما تحاول؟'),
    L('continuing unintended weight loss', 'استمرار نقص الوزن دون قصد'),
    { when: unintendedLoss, ref: 'lossReview' },
  ),
  review(
    'lossAssessed',
    L('Previous assessment of the loss', 'تقييم سابق لنقص الوزن'),
    L(
      'Has a clinician assessed the weight you lost without trying?',
      'سبق راجعت طبيب بخصوص الوزن اللي نزل من غير قصد؟',
    ),
    L('prior assessment of the unintended loss', 'تقييم سابق لنقص الوزن غير المقصود'),
    { when: unintendedLoss },
  ),
  review(
    'lossExplanation',
    L('Explanation after assessment', 'التفسير بعد التقييم'),
    L('What did they tell you after that assessment?', 'وش قالوا لك بعد التقييم؟'),
    L('According to the history, {}.', 'بحسب الإفادة، {}.'),
    {
      when: is('lossAssessed'),
      field: choice({
        unexplained: L('the loss was still unexplained', 'بقي نقص الوزن دون تفسير'),
        suggested: L('a possible explanation was given', 'طُرح تفسير محتمل'),
        pending: L('the assessment was still in progress', 'ما زال التقييم جاريًا'),
      }),
    },
  ),
  review(
    'lossAssessmentDetail',
    L('Recalled assessment and follow-up', 'التقييم والمتابعة بحسب الإفادة'),
    L(
      'What checks, findings and follow-up do you recall, if any?',
      'وش تتذكّر من فحوصات ونتائج ومتابعة إن وجدت؟',
    ),
    L('The account of assessment and follow-up was {}.', 'التقييم والمتابعة بحسب الإفادة {}.'),
    { ...text, when: is('lossAssessed') },
  ),
  review(
    'lossFullDetail',
    L('Early fullness and meal size', 'الشبع المبكّر وحجم الوجبة'),
    L(
      'When did you start feeling full sooner? How much can you finish now compared with before?',
      'متى صرت تشبع أسرع؟ كم تقدر تكمّل من الوجبة الحين مقارنة بأول؟',
    ),
    L(
      'The onset of early fullness and change in meal size were described as {}.',
      'وُصفت بداية الشبع المبكّر والتغيّر في حجم الوجبات كما يلي {}.',
    ),
    { ...text, when: is('earlyFull'), ref: 'lossFullness' },
  ),
  review(
    'lossSwallowCourse',
    L('Swallowing over time', 'البلع مع مرور الوقت'),
    L(
      'How has swallowing changed over time for solids and liquids? Please do not try now.',
      'وش تغيّر في بلع الأكل والسوائل مع الوقت؟ ما يحتاج تجرّب الحين.',
    ),
    L('The course of swallowing difficulty was described as {}.', 'وُصف مسار صعوبة البلع كما يلي {}.'),
    { ...text, when: is('swallowTrouble') },
  ),
  review(
    'lossOngoingVomit',
    L('Persistent or repeated vomiting', 'قيء مستمر أو متكرّر'),
    L(
      'Has the vomiting persisted or kept coming back during this period?',
      'استمرّ الاستفراغ أو صار يرجع لك هالفترة؟',
    ),
    L('persistent or repeated vomiting during this period', 'قيء مستمر أو متكرّر خلال هذه الفترة'),
    { when: is('giVomit'), priority: 'critical' },
  ),
  review(
    'lossNodeOverlap',
    L('Lump present during weight loss', 'وجود الكتلة أثناء نقص الوزن'),
    L('Was the lump there while you were losing weight?', 'كانت الكتلة موجودة وقت ما كان وزنك ينزل؟'),
    L('a lump present while weight was falling', 'كتلة أثناء نقص الوزن'),
    { when: { op: 'all', terms: [is('weightDown'), is('nodeEpisode')] }, ref: 'lossSystemic' },
  ),
  upperFamily(
    'upperCancerFamily',
    L('Stomach or oesophageal cancer in relatives', 'سرطان المعدة أو المريء لدى الأقارب'),
    L(
      'Has any blood relative had cancer of the stomach or food pipe?',
      'أحد من أقاربك بالدم سبق أصيب بسرطان المعدة أو المريء؟',
    ),
    L('a family history of stomach or oesophageal cancer', 'تاريخ عائلي لسرطان المعدة أو المريء'),
    family,
  ),
  upperFamily(
    'upperCancerRelative',
    L('Relationship and age at diagnosis', 'صلة القرابة والعمر عند التشخيص'),
    L(
      'Without names, which relatives, what type and roughly how old were they when diagnosed?',
      'بدون أسماء، وش صلة القرابة ونوع المرض وكم كانت أعمارهم تقريبًا وقت التشخيص؟',
    ),
    L('The reported family history details were {}.', 'تفاصيل التاريخ العائلي بحسب الإفادة {}.'),
    { ...family, ...text, when: is('upperCancerFamily') },
  ),
]
