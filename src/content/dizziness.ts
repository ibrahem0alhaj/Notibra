import { movementPaths, deficitPaths, musclePaths, perceptionPaths, moodSleepPaths } from './catalog.ts'
import { L, type Predicate, type Question } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const urgent = group('urgent', 'dizzyHistory', 'critical', 'dizziness')
const timing = group('balance', 'dizzyTiming', 'important', 'dizziness')
const trigger = group('triggers', 'dizzyTiming', 'important', 'dizziness')
const related = group('associated', 'dizzyHistory', 'important', 'dizziness')
const standing = group('triggers', 'dizzyStanding', 'important', 'dizziness')
const text = { field: free }
const postural = { when: possible('standingTrigger') }
const recurrent: Predicate = {
  op: 'any',
  terms: [is('dizzyCourse', 'spells'), is('dizzyCourse', 'mixed')],
}

const past = group('history', 'dizzyNeuro')
const bothPaths = (q: Question): Question =>
  q.scope === 'encounter' ? q : { ...q, also: ['vertigo', ...(q.also ?? [])] }

// Do not require the person to classify the sensation before asking about danger.
export const dizzyChecks = [
  urgent(
    'dizzyNow',
    L('Symptoms now', 'الأعراض الآن'),
    L('Do you feel dizzy or off balance right now?', 'الحين تحس بدوخة أو إنك مو متوازن؟'),
    L('current dizziness or imbalance', 'دوخة أو اختلال توازن حالي'),
  ),
  urgent(
    'dizzySudden',
    L('Sudden start', 'بداية مفاجئة'),
    L('Did this dizziness start suddenly, even if it has eased?', 'بدأت الدوخة هذي فجأة حتى لو خفّت؟'),
    L('a sudden start to the dizziness', 'بداية مفاجئة للدوخة'),
    { ref: 'dizzyNeuro' },
  ),
  urgent(
    'newUnsteady',
    L('New walking difficulty', 'صعوبة جديدة في المشي'),
    L(
      'Have you been newly unsteady or unable to walk as usual this time, even briefly? No need to get up.',
      'اختلّ توازنك بالمشي أو ما قدرت تمشي كعادتك هالمرة ولو للحظات؟ ما يحتاج تقوم.',
    ),
    L(
      'new unsteadiness or difficulty walking during this episode',
      'اختلال توازن أو صعوبة في المشي ظهرت خلال النوبة',
    ),
    { ref: 'dizzyNeuro', also: [...musclePaths, ...deficitPaths, 'tremor'] },
  ),
  urgent(
    'hearingLoss',
    L('New hearing loss', 'نقص سمع جديد'),
    L(
      'Did hearing drop in either ear this time, even if it came back?',
      'ضعف سمعك في أي أذن هالمرة حتى لو رجع؟',
    ),
    L('new hearing loss during this episode', 'نقص سمع جديد خلال النوبة'),
    { ref: 'dizzyNeuro' },
  ),
  urgent(
    'dizzyLimb',
    L('New limb symptoms', 'أعراض جديدة في الأطراف'),
    L(
      'Any new weakness, numbness or tingling in an arm or leg this time, including on both sides?',
      'صار عندك ضعف أو خدر أو تنميل جديد بذراع أو ساق هالمرة حتى لو بالجهتين؟',
    ),
    L(
      'new limb weakness, numbness or tingling during this episode',
      'ضعف أو خدر أو تنميل جديد بالأطراف خلال النوبة',
    ),
    { ref: 'vertigoAdvice' },
  ),
  urgent(
    'dizzyConfusion',
    L('Sudden confusion', 'تشوّش مفاجئ'),
    L(
      'Was there any sudden confusion this time, even if it cleared?',
      'صار فيه تشوّش مفاجئ بالتفكير هالمرة حتى لو راح؟',
    ),
    L('sudden confusion during this episode', 'تشوّش مفاجئ خلال النوبة'),
    {
      ref: 'suddenNeuro',
      also: [
        ...movementPaths,
        ...perceptionPaths,
        ...moodSleepPaths,
        'substanceUse',
        'behaviourChange',
        'functionalImpairment',
      ],
    },
  ),
  urgent(
    'doubleVision',
    L('Double vision', 'ازدواج الرؤية'),
    L(
      'Did you start seeing double at any point this time?',
      'صرت تشوف الشيء اثنين في أي وقت خلال هالنوبة؟',
    ),
    L('new double vision during this episode', 'ازدواج الرؤية خلال النوبة'),
    { ref: 'vertigoAdvice', also: [...musclePaths, ...deficitPaths, ...movementPaths] },
  ),
  urgent(
    'visionLoss',
    L('Loss of sight', 'فقدان البصر'),
    L(
      'Did you lose any vision in either eye, even briefly this time?',
      'فقدت جزء من نظرك أو كله بأي عين ولو لفترة قصيرة هالمرة؟',
    ),
    L('loss of vision during this episode', 'فقدان البصر جزئيًا أو كليًا خلال النوبة'),
    { ref: 'vertigoAdvice', also: [...deficitPaths, ...movementPaths] },
  ),
  urgent(
    'veryNauseous',
    L('Severe nausea', 'غثيان شديد'),
    L('Have you felt very sick to your stomach this time?', 'حسّيت بغثيان شديد هالمرة؟'),
    L('severe nausea during this episode', 'غثيان شديد خلال النوبة'),
    { ref: 'vertigoAdvice' },
  ),
  urgent(
    'dizzyNeck',
    L('Neck pain', 'ألم الرقبة'),
    L('Have you had neck pain with these symptoms?', 'حسّيت بألم في رقبتك مع الأعراض هذي؟'),
    L('neck pain with these symptoms', 'ألم في الرقبة مع الأعراض'),
  ),
  urgent(
    'severeHour',
    L('Severe for over an hour', 'أعراض شديدة لأكثر من ساعة'),
    L(
      'Was the dizziness severe without a break for more than an hour at any point?',
      'استمرّت الدوخة شديدة بدون انقطاع لأكثر من ساعة في أي وقت؟',
    ),
    L('severe uninterrupted dizziness for more than an hour', 'دوخة شديدة متواصلة لأكثر من ساعة'),
  ),
  urgent(
    'spinning',
    L('Spinning sensation', 'الإحساس بالدوران'),
    L(
      'Did it feel as if you or the surroundings were spinning when there was no such movement?',
      'حسّيت إنك تدور أو المكان يدور حولك من غير دوران فعلي؟',
    ),
    L('a sensation of spinning during this episode', 'إحساس بالدوران خلال النوبة'),
  ),
  urgent(
    'dizzyStart',
    L('Onset and last usual state', 'البداية وآخر وقت بالحالة المعتادة'),
    L(
      'When were you last feeling as usual and when did you first notice this? An estimate is fine.',
      'متى آخر مرة كنت فيها كعادتك ومتى انتبهت للأعراض؟ عادي لو بالتقريب.',
    ),
    L(
      'The account of onset and last usual state was {}.',
      'ورد عن بداية الأعراض وآخر وقت بالحالة المعتادة {}.',
    ),
    text,
  ),
  urgent(
    'dizzyChangeTime',
    L('Sequence of changes', 'تسلسل التغيّرات'),
    L(
      'When did the walking, hearing or sight changes occur relative to the dizziness? What remains?',
      'متى صار التغيّر بالمشي أو السمع أو النظر بالنسبة للدوخة؟ وش باقي منه؟',
    ),
    L(
      'Timing and persistence of possible walking, hearing or visual changes were described as {}.',
      'وُصف توقيت التغيّرات المحتملة في المشي أو السمع أو النظر واستمرارها كما يلي {}.',
    ),
    {
      ...text,
      when: possible('newUnsteady', 'hearingLoss', 'doubleVision', 'visionLoss'),
      ref: 'dizzyNeuro',
    },
  ),
].map(bothPaths)

export const dizzyHistory = [
  timing(
    'dizzyWords',
    L('Sensation in own words', 'وصف الإحساس'),
    L(
      'What did you feel, in your own words? There can be more than one sensation.',
      'وش حسّيت بالضبط؟ ممكن يكون أكثر من إحساس.',
    ),
    L('The sensation was described as {}.', 'وُصف الإحساس بأنه {}.'),
    { ...text, ref: 'dizzyHistory' },
  ),
  timing(
    'dizzyCourse',
    L('Time pattern', 'النمط الزمني'),
    L(
      'Has it been there continuously, come in separate spells, or both?',
      'الإحساس مستمر أو يجي بنوبات منفصلة أو الاثنين؟',
    ),
    L('The reported pattern was {}.', 'النمط المذكور هو {}.'),
    {
      field: choice({
        single: L('one spell that ended', 'نوبة واحدة انتهت'),
        continuous: L('continuous symptoms still present', 'أعراض متواصلة لا تزال موجودة'),
        spells: L('separate spells', 'نوبات منفصلة'),
        mixed: L('persistent symptoms with distinct flares', 'أعراض مستمرة تتخللها نوبات اشتداد'),
      }),
    },
  ),
  timing(
    'spellLength',
    L('Length of one spell', 'مدة النوبة الواحدة'),
    L(
      'About how long did a spell or flare last, and did the length vary?',
      'كم استمرت النوبة أو فترة الاشتداد تقريبًا؟ وهل اختلفت المدة؟',
    ),
    L(
      'Duration of individual spells or flares was described as {}.',
      'وُصفت مدة النوبة أو فترة الاشتداد كما يلي {}.',
    ),
    { ...text, when: { op: 'any', terms: [is('dizzyCourse', 'single'), recurrent] } },
  ),
  timing(
    'spellFrequency',
    L('Frequency and last spell', 'التكرار وآخر نوبة'),
    L(
      'How often has this happened and when was the last spell or flare?',
      'كم مرة يتكرر ومتى آخر نوبة أو اشتداد؟',
    ),
    L(
      'Frequency and the last spell or flare were described as {}.',
      'ورد عن تكرار النوبات أو الاشتداد وآخر مرة {}.',
    ),
    { ...text, when: recurrent },
  ),
  timing(
    'betweenSpells',
    L('Between spells', 'بين النوبات'),
    L(
      'How do you feel in between? What, if anything, stays different?',
      'كيف تحس بين النوبات؟ فيه شيء يظل مختلف؟',
    ),
    L('Between spells the account was {}.', 'وُصفت الحالة بين النوبات كما يلي {}.'),
    { ...text, when: recurrent },
  ),
  timing(
    'dizzyEvolution',
    L('Change and severity', 'التغيّر والشدة'),
    L(
      'How bad was it at first, when was it worst and how has it changed?',
      'كيف كانت شدتها بالبداية ومتى كانت أشد شيء وكيف تغيّرت؟',
    ),
    L('Severity and progression were described as {}.', 'وُصفت الشدة وتطوّر الأعراض كما يلي {}.'),
    text,
  ),
  timing(
    'dizzyPrevious',
    L('Previous experience', 'نوبات سابقة'),
    L('Has anything similar happened before this illness?', 'سبق صار لك شيء مشابه قبل هالفترة؟'),
    L('similar symptoms in the past', 'أعراض مشابهة سابقًا'),
    { ref: 'dizzyHistory' },
  ),
  timing(
    'dizzyPreviousDetail',
    L('Earlier pattern', 'النمط السابق'),
    L(
      'When was that, what was different and what were you told then?',
      'متى صار ووش كان مختلف ووش قالوا لك وقتها؟',
    ),
    L('Earlier episodes and advice were described as {}.', 'ورد عن النوبات السابقة وما قيل حينها {}.'),
    { ...text, when: possible('dizzyPrevious') },
  ),
  trigger(
    'headTrigger',
    L('Head movement starts symptoms', 'حركة الرأس تبدأ الأعراض'),
    L(
      'When you felt well, did moving your head bring symptoms on? Please do not try it now.',
      'وأنت ما عندك أعراض، هل بدأت مع تحريك راسك؟ لا تجرّب الحين.',
    ),
    L(
      'symptoms starting with head movement from a symptom-free state',
      'بدء الأعراض مع حركة الرأس بعد فترة خالية من الأعراض',
    ),
  ),
  trigger(
    'headTriggerDetail',
    L('Movement and delay', 'الحركة والفاصل الزمني'),
    L(
      'Which movement, in what position and how soon afterwards did symptoms start?',
      'وش الحركة وفي أي وضعية وبعدها بكم بدأت الأعراض؟',
    ),
    L(
      'Head movement, position and interval to symptoms were described as {}.',
      'وُصفت حركة الرأس والوضعية والمدة حتى بدء الأعراض كما يلي {}.',
    ),
    { ...text, when: possible('headTrigger') },
  ),
  trigger(
    'motionWorse',
    L('Movement worsens symptoms', 'الحركة تزيد الأعراض'),
    L(
      'Once symptoms had started, did moving your head make them worse?',
      'بعد ما بدأت الأعراض، زادت إذا حرّكت راسك؟',
    ),
    L('head movement worsening existing symptoms', 'ازدياد الأعراض الموجودة مع حركة الرأس'),
  ),
  trigger(
    'standingTrigger',
    L('Symptoms on standing', 'بدء الأعراض عند الوقوف'),
    L(
      'Did symptoms start when you stood up from sitting or lying down? Please stay where you are.',
      'بدأت الأعراض لما قمت من الجلوس أو الاستلقاء؟ خلك مكانك الحين.',
    ),
    L('symptoms starting on standing up', 'بدء الأعراض عند الوقوف'),
  ),
  trigger(
    'spontaneousSpell',
    L('Onset at rest', 'البدء أثناء الراحة'),
    L(
      'Did any spell start while you were still, without an obvious trigger?',
      'بدأت أي نوبة وأنت ساكن بدون سبب واضح؟',
    ),
    L('onset at rest without an obvious trigger', 'بدء الأعراض أثناء الراحة دون محفّز واضح'),
  ),
  trigger(
    'dizzyModifiers',
    L('Other circumstances and relief', 'ظروف أخرى وما يخفف الأعراض'),
    L(
      'What else was happening when it began? What has made it worse or eased it?',
      'وش كان يصير غير كذا وقت البداية؟ وش زاد الأعراض أو خفّفها؟',
    ),
    L(
      'Other circumstances and modifying factors were described as {}.',
      'ورد عن الظروف الأخرى وما يؤثّر في الأعراض {}.',
    ),
    text,
  ),
  related(
    'nearFaint',
    L('Feeling about to faint', 'الشعور بقرب الإغماء'),
    L(
      'Did you feel as though you might pass out, whether or not you actually did?',
      'حسّيت إنك على وشك يغمى عليك، سواء فقدت الوعي أو لا؟',
    ),
    L('a feeling of impending fainting', 'شعور بقرب الإغماء'),
  ),
  related(
    'earNoise',
    L('Ear noise', 'طنين الأذن'),
    L(
      'Did you notice ringing or buzzing in either ear during this episode?',
      'لاحظت طنين أو أزيز في أي أذن خلال هالنوبة؟',
    ),
    L('ringing or buzzing in the ear during this episode', 'طنين أو أزيز بالأذن خلال النوبة'),
  ),
  related(
    'dizzyFalls',
    L('Falls', 'السقوط'),
    L('Have you fallen during this episode?', 'طحت خلال هالنوبة؟'),
    L('falling during this episode', 'السقوط خلال النوبة'),
  ),
  related(
    'fallDetail',
    L('Fall circumstances', 'ظروف السقوط'),
    L('How many times, what happened and were you hurt?', 'كم مرة طحت ووش صار وهل تعوّرت؟'),
    L('The account of possible falls and injury was {}.', 'ورد عن احتمال السقوط والإصابة {}.'),
    { ...text, when: possible('dizzyFalls') },
  ),
  related(
    'dizzyInjury',
    L('Recent injury', 'إصابة حديثة'),
    L(
      'Was there a recent head or neck injury? If so, when relative to these symptoms?',
      'صار لك مؤخرًا إصابة في الرأس أو الرقبة؟ إذا صار، متى بالنسبة للأعراض؟',
    ),
    L(
      'The history of recent head or neck injury was described as {}.',
      'ورد عن إصابات الرأس أو الرقبة الحديثة {}.',
    ),
    { ...text, ref: 'dizzyTiming' },
  ),
  related(
    'dizzyMeds',
    L('Medicine changes', 'تغيّر الأدوية'),
    L(
      'How did the timing of any medicine or dose changes compare with this episode?',
      'إذا تغيّر دواء أو جرعة، متى كان التغيّر بالنسبة لهالنوبة؟',
    ),
    L(
      'Medicine changes around onset were described as {}.',
      'ورد عن تغيّر الأدوية عند بداية الأعراض {}.',
    ),
    text,
  ),
  past(
    'recurrentHeadache',
    L('Recurrent headaches', 'صداع متكرّر'),
    L('Have you had repeated headaches, even at other times?', 'هل يجيك صداع متكرّر حتى في أوقات ثانية؟'),
    L('a history of recurrent headaches', 'تاريخ من الصداع المتكرّر'),
    { relevantTo: ['dizziness', 'vertigo'] },
  ),
  related(
    'headacheRelation',
    L('Timing compared with headaches', 'التوقيت مقارنة بالصداع'),
    L(
      'How, if at all, do these spells relate in time to those headaches?',
      'هل فيه علاقة في التوقيت بين هالنوبات والصداع؟ وش تلاحظ؟',
    ),
    L(
      'The timing in relation to recurrent headaches was described as {}.',
      'وُصف التوقيت بالنسبة للصداع المتكرّر كما يلي {}.',
    ),
    { ...text, when: possible('recurrentHeadache'), ref: 'dizzyNeuro' },
  ),
  related(
    'dizzyImpact',
    L('Daily impact', 'الأثر اليومي'),
    L(
      'How has this affected leaving home, work or driving?',
      'كيف أثّر عليك في الطلعة من البيت أو الدوام أو السواقة؟',
    ),
    L('The reported impact on daily activities was {}.', 'الأثر المذكور على الأنشطة اليومية هو {}.'),
    text,
  ),
].map(bothPaths)

export const lightheadedHistory = [
  standing(
    'riseDelay',
    L('Delay after standing', 'المدة بعد الوقوف'),
    L(
      'How long after standing did it start, and how long were you upright?',
      'بعد ما وقفت بكم بدأ الإحساس وكم بقيت واقف؟',
    ),
    L('Timing in relation to standing was described as {}.', 'وُصف التوقيت بالنسبة للوقوف كما يلي {}.'),
    { ...text, ...postural },
  ),
  standing(
    'lyingRelief',
    L('Relief on lying down', 'التحسّن بالاستلقاء'),
    L(
      'If you lay down, did the feeling ease quickly? Choose not applicable if you did not.',
      'إذا استلقيت، خفّ الإحساس بسرعة؟ إذا ما استلقيت اختر لا ينطبق.',
    ),
    L('rapid relief on lying down', 'تحسّن سريع عند الاستلقاء'),
    postural,
  ),
  standing(
    'posturalMeals',
    L('Meals and activity', 'الوجبات والنشاط'),
    L('What did you notice after meals or activity?', 'وش لاحظت بعد الوجبات أو المجهود؟'),
    L(
      'The relation to meals and activity was described as {}.',
      'وُصفت العلاقة بالوجبات والنشاط كما يلي {}.',
    ),
    { ...text, ...postural },
  ),
  standing(
    'posturalLosses',
    L('Fluid losses and bed rest', 'فقد السوائل وملازمة الفراش'),
    L(
      'Any recent fluid loss or long periods in bed? How did the timing compare?',
      'فقدت سوائل مؤخرًا أو لازمت السرير فترة طويلة؟ متى بالنسبة للأعراض؟',
    ),
    L(
      'The history of fluid loss or bed rest was described as {}.',
      'ورد عن فقد السوائل أو ملازمة الفراش مؤخرًا {}.',
    ),
    { ...text, when: possible('standingTrigger', 'nearFaint') },
  ),
  related(
    'faintSequence',
    L('Before feeling faint', 'قبل الشعور بالإغماء'),
    L(
      'What were you doing, in what position, and what did you feel first?',
      'وش كنت تسوي وبأي وضعية ووش أول إحساس جاك؟',
    ),
    L(
      'Circumstances before possible faintness were described as {}.',
      'ورد عن الظروف قبل الشعور المحتمل بقرب الإغماء {}.',
    ),
    { ...text, when: possible('nearFaint') },
  ),
  related(
    'dizzyAwareness',
    L('Awareness and recovery', 'الوعي والتعافي'),
    L(
      'What do you recall, what did others notice and when did you feel back to usual, if at all?',
      'وش تذكر ووش لاحظوا اللي معك ومتى رجعت لطبيعتك إذا رجعت؟',
    ),
    L(
      'Recollection, observations and recovery were described as {}.',
      'ورد عن تذكّر الحدث والملاحظات والتعافي {}.',
    ),
    { ...text, when: possible('loss'), ref: 'blackouts' },
  ),
]

// A vertigo search alone establishes neither spinning nor a positional pattern.
const motion = group('balance', 'dizzyHistory', 'important', 'vertigo')
const position = group('triggers', 'dizzyTiming', 'important', 'vertigo')
const ear = group('associated', 'dizzyHistory', 'important', 'vertigo')
const auditory = possible('hearingLoss', 'earNoise', 'earFullness')
export const vertigoHistory = [
  motion(
    'motionType',
    L('Perceived movement', 'الحركة المحسوسة'),
    L(
      'What seemed to move, you or your surroundings? Describe any rocking or other movement too.',
      'وش حسّيت إنه يتحرك، أنت أو اللي حولك؟ صف أي تمايل أو حركة ثانية حسّيت فيها.',
    ),
    L('Perceived movement was described as {}.', 'وُصفت الحركة المحسوسة كما يلي {}.'),
    text,
  ),
  motion(
    'spinLength',
    L('Time spent spinning', 'مدة الدوران'),
    L(
      'How long did the spinning itself last, apart from any lingering unsteadiness?',
      'كم استمر الدوران نفسه من غير أي اختلال توازن بقي بعده؟',
    ),
    L('The estimated duration of possible spinning was {}.', 'المدة التقديرية للدوران المحتمل هي {}.'),
    { ...text, when: possible('spinning') },
  ),
  motion(
    'spinAfter',
    L('After the spinning', 'بعد الدوران'),
    L(
      'If the spinning stopped, what did you feel afterwards and for how long?',
      'إذا وقف الدوران، وش حسّيت بعده وكم استمر؟',
    ),
    L('The account after possible spinning was {}.', 'ورد عن الفترة التالية للدوران المحتمل {}.'),
    { ...text, when: possible('spinning') },
  ),
  position(
    'positionalSpin',
    L('Position brings on spinning', 'الوضعية تبدأ الدوران'),
    L(
      'When you were well, did changing head position bring on the spinning itself, for example rolling in bed? Do not try it now.',
      'وأنت بدون أعراض، هل بدأ الدوران نفسه مع تغيير وضعية راسك مثل التقلّب بالسرير؟ لا تجرّب الحين.',
    ),
    L(
      'spinning starting with a change of head position from a symptom-free state',
      'بدء الدوران مع تغيير وضعية الرأس بعد فترة خالية من الأعراض',
    ),
    { when: { op: 'all', terms: [is('spinning'), is('headTrigger')] }, ref: 'dizzyNeuro' },
  ),
  position(
    'spinRepeat',
    L('Consistency of the trigger', 'تكرار المحفّز'),
    L(
      'From what already happened, was it always the same direction or position? When did it differ?',
      'من اللي صار لك، هل كان مع نفس الاتجاه أو الوضعية كل مرة؟ متى اختلف؟',
    ),
    L(
      'Consistency of the possible positional trigger was described as {}.',
      'وُصف مدى تكرار المحفّز الوضعي المحتمل كما يلي {}.',
    ),
    { ...text, when: possible('positionalSpin'), ref: 'dizzyHistory' },
  ),
  ear(
    'earFullness',
    L('Ear fullness', 'امتلاء الأذن'),
    L(
      'Has either ear felt full or under pressure with these symptoms?',
      'حسّيت بأي أذن كأنها مليانة أو فيها ضغط مع الأعراض؟',
    ),
    L('ear fullness or pressure with the symptoms', 'امتلاء الأذن أو الإحساس بالضغط فيها مع الأعراض'),
  ),
  ear(
    'earSide',
    L('Side for each ear symptom', 'جهة كل عرض بالأذن'),
    L(
      'Which ear was affected by each change? Was it the same side each time?',
      'كل تغيّر كان في أي أذن؟ وهل كان بنفس الجهة كل مرة؟',
    ),
    L(
      'The side of each possible ear symptom was described as {}.',
      'وُصفت جهة كل عرض محتمل بالأذن كما يلي {}.',
    ),
    { ...text, when: auditory },
  ),
  ear(
    'earSequence',
    L('Ear symptoms and motion', 'أعراض الأذن والحركة'),
    L(
      'Which changes came before, during or after the movement sensation? What went back to usual?',
      'وش التغيّرات اللي صارت قبل الإحساس بالحركة أو معه أو بعده؟ وش رجع لطبيعته؟',
    ),
    L(
      'The course of possible ear symptoms relative to movement sensations was described as {}.',
      'وُصف مسار أعراض الأذن المحتملة بالنسبة للإحساس بالحركة كما يلي {}.',
    ),
    { ...text, when: auditory },
  ),
  ear(
    'earPain',
    L('Ear pain', 'ألم الأذن'),
    L('Has either ear hurt during this episode?', 'حسّيت بألم في أي أذن خلال هالنوبة؟'),
    L('ear pain during this episode', 'ألم الأذن خلال النوبة'),
  ),
  ear(
    'earInfection',
    L('Recent illness', 'مرض حديث'),
    L(
      'Any recent cold, flu or ear infection? If so, when relative to the movement sensation?',
      'جاك زكام أو إنفلونزا أو التهاب أذن مؤخرًا؟ متى بالنسبة للإحساس بالحركة؟',
    ),
    L('Recent illness and its timing were described as {}.', 'ورد عن المرض الحديث وتوقيته {}.'),
    { ...text, ref: 'vertigoAdvice' },
  ),
]
