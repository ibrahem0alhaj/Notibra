import { L, type Predicate } from '../domain/model.ts'
import { group, choice, number, free } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'painReview', 'critical', 'abdomen')
const pain = group('pain', 'painReview', 'important', 'abdomen')
const right = group('pain', 'rightPain', 'important', 'abdomen')
const central = group('pain', 'epigastricHistory', 'important', 'abdomen')
const text = { field: free }
const upper = is('abdLocation', 'upper')
const site = (value: string): Predicate => ({
  op: 'any',
  terms: [is('upperSite', value), is('upperSite', 'both')],
})
const ruq = site('right'),
  epi = site('middle')
// A corrected destination invalidates the reported route, even within the upper abdomen.
const located: Predicate = { op: 'any', terms: [ruq, epi, is('upperSite', 'other')] }
const together = (...terms: Predicate[]): Predicate => ({ op: 'all', terms })

// Never require a settled location for urgent symptoms.
export const abdominalChecks = [
  check(
    'backWithVomit',
    L('Spread to back with vomiting', 'امتداد للظهر مع قيء'),
    L(
      'During this episode, has abdominal pain spread to your back while you were vomiting?',
      'خلال هالنوبة امتدّ ألم البطن لظهرك مع الاستفراغ؟',
    ),
    L('abdominal pain spreading to the back with vomiting', 'امتداد ألم البطن إلى الظهر مع القيء'),
    { ref: 'ribPain' },
  ),
  check(
    'abdExertion',
    L('Abdominal pain on exertion', 'ألم البطن مع المجهود'),
    L(
      'Has physical effort such as walking uphill or climbing stairs brought on the abdominal pain?',
      'هل جاك ألم البطن مع مجهود مثل المشي في طلعة أو صعود الدرج؟',
    ),
    L('abdominal pain brought on by exertion', 'ألم بطن يبدأ مع المجهود'),
    { ref: 'epigastricHistory' },
  ),
]
export const upperPain = [
  pain(
    'abdIntensity',
    L('Abdominal pain now · intensity', 'شدة ألم البطن الآن'),
    L(
      'How bad is the abdominal pain right now from zero to ten?',
      'من صفر إلى عشرة، كم شدّة ألم البطن الآن؟',
    ),
    L('Current abdominal pain was rated {}/10.', 'قُدّرت شدة ألم البطن الآن بـ {} من ١٠.'),
    { field: number(0, 10, '/ 10', 'من ١٠'), when: is('abdNow') },
  ),
  pain(
    'abdCircumstances',
    L('Circumstances and peak', 'ظروف البداية والذروة'),
    L(
      'What were you doing when it started and how quickly did it reach its worst?',
      'وش كنت تسوي وقت البداية وكم أخذ الألم حتى وصل لأشدّه؟',
    ),
    L(
      'Activity at onset and time to peak were described as {}.',
      'وُصف النشاط عند البداية والوقت حتى ذروة الألم كما يلي {}.',
    ),
    text,
  ),
  pain(
    'abdSpells',
    L('Length of attacks and intervals', 'مدة النوبات والفواصل'),
    L(
      'How long does each spell last and how do you feel in between?',
      'كم تستمر كل نوبة وكيف تحس بين النوبات؟',
    ),
    L('Spell duration and intervals were described as {}.', 'وُصفت مدة النوبات والفواصل كما يلي {}.'),
    { ...text, when: is('course', 'intermittent') },
  ),
  pain(
    'abdPriorCare',
    L('Prior episodes and care', 'النوبات السابقة والرعاية'),
    L(
      'How does this differ from before? What assessments or treatments do you remember and what changed?',
      'وش الفرق عن المرات السابقة؟ وش تذكر من فحوصات أو علاجات ووش تغيّر؟',
    ),
    L(
      'Earlier episodes, assessments and response were recalled as {}.',
      'ورد عن النوبات السابقة والتقييمات والاستجابة {}.',
    ),
    { ...text, when: is('previousPain') },
  ),
  pain(
    'abdImpact',
    L('Activity and sleep', 'النشاط والنوم'),
    L(
      'When in the day or night does this happen and how does it affect your activities or sleep?',
      'متى يجيك بالنهار أو الليل وكيف أثّر على نشاطك أو نومك؟',
    ),
    L(
      'Timing and impact on activity and sleep were described as {}.',
      'وُصف التوقيت والأثر على النشاط والنوم كما يلي {}.',
    ),
    text,
  ),
  pain(
    'abdEffortDetail',
    L('Effort threshold and recovery', 'مقدار المجهود والتعافي'),
    L(
      'What level of activity brings it on? Has that changed? What happens after stopping and how soon?',
      'كم المجهود اللي يبدأ معه الألم؟ هل تغيّر؟ وش يصير بعد ما توقف وبكم من الوقت؟',
    ),
    L(
      'Activity threshold and changes after stopping were described as {}.',
      'وُصف مقدار المجهود والتغيّر بعد التوقف كما يلي {}.',
    ),
    { ...text, ref: 'stable', when: possible('abdExertion') },
  ),
  pain(
    'abdChestTiming',
    L('Chest or breathing symptoms', 'أعراض الصدر أو التنفس'),
    L(
      'How did the chest or breathing symptoms compare with the abdominal pain? Which came first, how long did each last and what spread or sweating did you notice?',
      'كيف كانت أعراض الصدر أو التنفس مقارنة بألم البطن؟ وش بدأ أول وكم استمر كل عرض؟ لاحظت امتداد للألم أو تعرّق؟',
    ),
    L(
      'The comparison and sequence of chest or breathing symptoms were described as {}.',
      'ورد عن المقارنة وتسلسل أعراض الصدر أو التنفس {}.',
    ),
    { ...text, ref: 'acute', when: possible('giChest', 'now', 'chestHeavy', 'dyspNow', 'giBreathing') },
  ),
  pain(
    'abdYellowTiming',
    L('Appearance and timing', 'المظهر والتوقيت'),
    L(
      'Who noticed a possible change, in the whites of the eyes or the skin, and when relative to pain? No names.',
      'مين لاحظ احتمال تغيّر اللون، في بياض العينين أو الجلد؟ ومتى بالنسبة للألم؟ بدون أسماء.',
    ),
    L(
      'Observer, possible colour change and timing were described as {}.',
      'ورد عن الملاحظ وتغيّر اللون المحتمل وتوقيته {}.',
    ),
    { ...text, ref: 'yellowHistory', when: possible('jaundice') },
  ),
  pain(
    'abdBloodDetail',
    L('Possible blood and timing', 'احتمال النزف وتوقيته'),
    L(
      'What did you see, where, how much and when? Is it still happening?',
      'وش شفت ووين وكم الكمية ومتى؟ وهل مستمر الآن؟',
    ),
    L('The possible bleeding and timing were described as {}.', 'وُصف النزف المحتمل وتوقيته كما يلي {}.'),
    { ...text, ref: 'stomach', when: possible('vomitBlood', 'blackStool') },
  ),
  pain(
    'abdVomitDetail',
    L('Vomiting pattern', 'نمط القيء'),
    L(
      'How many times have you vomited, what came up and what happened to the pain afterwards?',
      'كم مرة استفرغت ووش طلع؟ وكيف صار الألم بعدها؟',
    ),
    L('Vomiting and subsequent pain were described as {}.', 'ورد عن القيء والألم بعده {}.'),
    { ...text, when: is('abdVomiting') },
  ),
  pain(
    'upperSite',
    L('Strongest upper pain', 'موضع أشد ألم أعلى البطن'),
    L(
      'Where is it strongest relative to your ribs and breastbone? Use your own right and left.',
      'وين يتركّز أشد ألم بالنسبة للأضلاع وعظمة الصدر؟ حسب يمينك ويسارك أنت.',
    ),
    L('The main upper pain was located {}.', 'تركّز الألم العلوي {}.'),
    {
      when: upper,
      field: choice({
        right: L('under the right ribs', 'تحت الأضلاع اليمنى'),
        middle: L('in the middle below the breastbone', 'في الوسط تحت عظمة الصدر'),
        both: L('in both the right and middle upper abdomen', 'في أعلى البطن يمينًا وفي الوسط معًا'),
        other: L('elsewhere in the upper abdomen', 'في مكان آخر أعلى البطن'),
      }),
    },
  ),
  pain(
    'upperOther',
    L('Other upper location', 'موضع علوي آخر'),
    L('Where exactly is it strongest?', 'وين بالضبط يتركّز أشد ألم؟'),
    L('The other upper site was described as {}.', 'وُصف الموضع العلوي الآخر كما يلي {}.'),
    { ...text, when: is('upperSite', 'other') },
  ),
  pain(
    'upperMoved',
    L('Movement of the main pain', 'انتقال موضع الألم الأساسي'),
    L(
      'Has the main pain shifted from one place to another, rather than spreading while staying in place?',
      'هل تغيّر مكان الألم الأساسي من منطقة لثانية، غير إنه يمتدّ وهو باقي في نفس المكان؟',
    ),
    L('a shift in the main site of pain', 'انتقال الموضع الأساسي للألم'),
    { when: located },
  ),
  pain(
    'upperRoute',
    L('Route and timing', 'مسار الانتقال وتوقيته'),
    L(
      'From where to where, over how long and where is it now?',
      'من وين لوين وخلال كم من الوقت؟ ووين صار الآن؟',
    ),
    L(
      'The path and timing of pain migration were described as {}.',
      'وُصف مسار انتقال الألم وتوقيته كما يلي {}.',
    ),
    { ...text, when: possible('upperMoved') },
  ),
  pain(
    'upperMealTiming',
    L('Food and interval', 'الطعام والفاصل الزمني'),
    L(
      'What did you eat or drink? How long before or after eating did the pain start or change?',
      'وش أكلت أو شربت؟ كم كان بين الأكل وبداية الألم أو تغيّره، قبله أو بعده؟',
    ),
    L('Food and the timing of pain were described as {}.', 'ورد عن الطعام وتوقيت الألم {}.'),
    { ...text, ref: 'centralPain', when: together(upper, possible('meals')) },
  ),
  pain(
    'upperPosition',
    L('Effect of posture', 'أثر الوضعية'),
    L(
      'What changes when you lie flat, sit up or lean forward, based on what you already noticed?',
      'حسب اللي لاحظته من قبل وش يتغيّر إذا تمدّدت أو جلست أو انحنيت للأمام؟',
    ),
    L('Changes with posture were described as {}.', 'وُصف تغيّر الألم مع الوضعية كما يلي {}.'),
    { ...text, ref: 'centralPain', when: together(upper, possible('position')) },
  ),
  right(
    'rightSpread',
    L('Right shoulder or back', 'الكتف الأيمن أو الظهر'),
    L(
      'Does the pain under the right ribs also spread to your right shoulder or back?',
      'هل يمتدّ الألم اللي تحت الأضلاع اليمنى للكتف الأيمن أو الظهر؟',
    ),
    L(
      'spread of pain from under the right ribs to the right shoulder or back',
      'امتداد الألم من تحت الأضلاع اليمنى إلى الكتف الأيمن أو الظهر',
    ),
    { when: ruq },
  ),
  right(
    'rightSpreadDetail',
    L('Route from the right side', 'مسار الألم من اليمين'),
    L(
      'Where exactly does it reach and when does that happen during an attack?',
      'لوين يوصل بالضبط ومتى يصير هالشي خلال النوبة؟',
    ),
    L('Spread from the right side was described as {}.', 'وُصف امتداد الألم من الجهة اليمنى كما يلي {}.'),
    { ...text, when: possible('rightSpread') },
  ),
  right(
    'rightPersistence',
    L('Uninterrupted right-sided pain', 'استمرار ألم الجهة اليمنى'),
    L(
      'What is the longest the pain under your right ribs has stayed without a break? Is it still there?',
      'وش أطول مدة استمر فيها الألم تحت أضلاعك اليمنى بدون انقطاع؟ وهل هو مستمر الآن؟',
    ),
    L(
      'Persistence under the right ribs was described as {}.',
      'ورد عن استمرار الألم تحت الأضلاع اليمنى {}.',
    ),
    { ...text, ref: 'ribPain', when: ruq },
  ),
  right(
    'rightSequence',
    L('Right pain and other changes', 'الألم الأيمن والتغيّرات الأخرى'),
    L(
      'Which changes happened during the right-sided pain and which happened apart from it?',
      'أي تغيّرات صارت وقت ألم الجهة اليمنى وأيها صارت بوقت مختلف؟',
    ),
    L(
      'Timing of other changes relative to right-sided pain was described as {}.',
      'ورد عن توقيت التغيّرات الأخرى بالنسبة للألم الأيمن {}.',
    ),
    { ...text, when: together(ruq, possible('giFever', 'giChills', 'abdVomiting', 'jaundice')) },
  ),
  central(
    'middleSpread',
    L('Spread from upper centre', 'امتداد الألم من أعلى الوسط'),
    L(
      'Does the pain below your breastbone spread to either side or through to your back?',
      'هل الألم تحت عظمة الصدر يمتدّ لأحد الجانبين أو للظهر؟',
    ),
    L(
      'spread of upper central pain to the side or back',
      'امتداد ألم منتصف أعلى البطن إلى الجانب أو الظهر',
    ),
    { when: epi, ref: 'centralPain' },
  ),
  central(
    'middleSpreadDetail',
    L('Distribution and timing', 'التوزّع والتوقيت'),
    L('Where exactly do you feel it and when does it spread?', 'وين تحس فيه بالضبط ومتى يمتدّ؟'),
    L(
      'Spread from the upper centre was described as {}.',
      'وُصف امتداد الألم من منتصف أعلى البطن كما يلي {}.',
    ),
    { ...text, when: possible('middleSpread'), ref: 'centralPain' },
  ),
  central(
    'middleBurn',
    L('Burning below the breastbone', 'حرقة أسفل عظمة الصدر'),
    L('Is there burning in the upper middle of your abdomen?', 'فيه حرقان في وسط أعلى بطنك؟'),
    L('burning in the upper central abdomen', 'حرقة في منتصف أعلى البطن'),
    { when: epi, ref: 'upperSaudi' },
  ),
  central(
    'middleReturn',
    L('Return of food or fluid', 'رجوع طعام أو سائل'),
    L(
      'With this pain, does food or liquid come back up into your mouth without vomiting?',
      'مع هالألم يرجع أكل أو سائل لفمك بدون استفراغ؟',
    ),
    L(
      'food or fluid returning to the mouth without vomiting with this pain',
      'رجوع طعام أو سائل إلى الفم دون قيء مع الألم',
    ),
    { when: epi },
  ),
  central(
    'middleFull',
    L('Fullness during meals', 'الشبع أثناء الوجبة'),
    L(
      'During these spells do you feel full before finishing your usual portion?',
      'وقت هالنوبات تشبع قبل ما تكمّل وجبتك المعتادة؟',
    ),
    L('early fullness during spells of upper central pain', 'شبع مبكر أثناء نوبات ألم منتصف أعلى البطن'),
    { when: epi, ref: 'upperSaudi' },
  ),
  central(
    'middleTiming',
    L('Upper central symptoms over time', 'تسلسل أعراض أعلى الوسط'),
    L(
      'Which symptoms occur together, how often, and what happens overnight or between meals?',
      'أي أعراض تجي مع بعض وكم مرة؟ وش يصير بالليل أو بين الوجبات؟',
    ),
    L(
      'The timing of upper central symptoms was described as {}.',
      'وُصف توقيت أعراض منتصف أعلى البطن كما يلي {}.',
    ),
    { ...text, when: possible('middleBurn', 'middleReturn', 'middleFull') },
  ),
]
