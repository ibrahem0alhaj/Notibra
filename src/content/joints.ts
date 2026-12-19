import { L, type Question } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import { jointPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'jointHistory', 'critical', 'jointPain')
const joint = group('joints', 'jointHistory', 'important', 'jointPain')
const pain = group('pain', 'jointPainHistory', 'important', 'jointPain')
const swelling = group('joints', 'jointHistory', 'important', 'jointSwelling')
const stiffness = group('joints', 'jointInflammation', 'important', 'morningStiffness')
const onWaking = { when: is('jointMorning') }
const past = group('history', 'jointAssessment')
const family = group('family', 'jointAssessment')
const text = { field: free }
const severity = number(0, 10, '/ 10', 'من ١٠')
const painful = { when: is('jointAche') }
const swollen = { when: is('jointSwell') }
const shared = { relevantTo: jointPaths }
const eachEpisode = (q: Question): Question => ({
  ...q,
  also: jointPaths.filter((path) => path !== q.symptom),
})

// Elicit the current danger signs directly, even if the index complaint is uncertain.
export const jointChecks = [
  check(
    'jointHot',
    L('Hot joint now', 'سخونة المفصل الآن'),
    L(
      'Does any affected joint feel unusually hot now?',
      'فيه مفصل من هالمفاصل تحسّه حار أكثر من المعتاد الحين؟',
    ),
    L('unusual warmth of an affected joint now', 'سخونة غير معتادة في أحد المفاصل المتأثرة حاليًا'),
  ),
  check(
    'jointRed',
    L('New redness now', 'احمرار جديد الآن'),
    L(
      'Is there new redness over any affected joint now?',
      'فيه احمرار جديد على أي مفصل من المفاصل اللي تشتكي منها الحين؟',
    ),
    L('new redness over an affected joint now', 'احمرار جديد فوق أحد المفاصل المتأثرة حاليًا'),
    { ref: 'jointInfection' },
  ),
  check(
    'jointFever',
    L('Fever with joint symptoms now', 'حمّى مع أعراض المفاصل الآن'),
    L(
      'Do you feel feverish now along with these joint symptoms?',
      'مع أعراض المفاصل هذي، تحسّ إن عندك حمّى الحين؟',
    ),
    L('feeling feverish with the joint symptoms now', 'الشعور بالحمّى مع أعراض المفاصل حاليًا'),
    { ref: 'kneeHistory' },
  ),
  check(
    'jointSevere',
    L('Sudden severe pain now', 'ألم شديد مفاجئ حاليًا'),
    L(
      'Do you have severe joint pain now that came on suddenly?',
      'عندك الحين ألم شديد في مفصل بدأ فجأة؟',
    ),
    L('current severe joint pain of sudden onset', 'ألم مفصلي شديد حالي بدأ فجأة'),
  ),
  check(
    'jointBlocked',
    L('Unable to move due to pain now', 'تعذّر الحركة بسبب الألم الآن'),
    L(
      'Is pain stopping you from moving an affected joint at all now?',
      'الألم مانعك تحرّك أي مفصل من هالمفاصل نهائيًا الحين؟',
    ),
    L(
      'current inability to move an affected joint because of pain',
      'تعذّر تحريك أحد المفاصل المتأثرة حاليًا بسبب الألم',
    ),
    { ref: 'jointInfection' },
  ),
  check(
    'jointLoad',
    L('Unable to bear weight now', 'تعذّر تحميل الوزن الآن'),
    L(
      'If a leg is affected, are you now unable to put any weight on it?',
      'إذا المشكلة في رجلك، هل صرت ما تقدر تحطّ عليها أيّ وزن الحين؟',
    ),
    L(
      'current inability to bear weight on an affected leg',
      'تعذّر تحميل الوزن على الطرف السفلي المتأثر حاليًا',
    ),
    { ref: 'kneeHistory' },
  ),
  check(
    'jointShape',
    L('Joint out of position after injury', 'تغيّر وضع المفصل بعد إصابة'),
    L(
      'Does a joint look out of place now after an injury this time?',
      'بعد إصابة هالمرّة، فيه مفصل شكله الحين مو في مكانه المعتاد؟',
    ),
    L(
      'a joint appearing out of position now after injury during this episode',
      'تغيّر ظاهر في وضع مفصل حاليًا عقب إصابة خلال هذه النوبة',
    ),
    { ref: 'jointInjury' },
  ),
  check(
    'jointAche',
    L('Joint pain this episode', 'ألم المفاصل خلال النوبة'),
    L(
      'During this episode, have you had pain in or around a joint?',
      'هالمرّة، حسّيت بألم في مفصل أو حوله؟',
    ),
    L('pain in or around a joint during this episode', 'ألم في مفصل أو حوله خلال هذه النوبة'),
  ),
  check(
    'jointSwell',
    L('Swelling this episode', 'تورّم المفاصل خلال النوبة'),
    L('Have you noticed swelling around any joint this time?', 'هالمرّة، لاحظت انتفاخ حول أي مفصل؟'),
    L('swelling around a joint during this episode', 'تورّم حول مفصل خلال هذه النوبة'),
  ),
  check(
    'jointMorning',
    L('Morning stiffness this episode', 'تيبّس الصباح خلال النوبة'),
    L(
      'During this period, have your joints felt stiff when you wake up in the morning?',
      'هالفترة، إذا صحيت الصبح تحسّ إن مفاصلك متيبّسة؟',
    ),
    L('morning joint stiffness during this episode', 'تيبّس المفاصل صباحًا خلال هذه النوبة'),
    { ref: 'jointInflammation' },
  ),
].map(eachEpisode)

const pattern = [
  joint(
    'jointStart',
    L('First symptoms', 'بداية الأعراض'),
    L('When did you first notice these joint symptoms?', 'متى لاحظت أعراض المفاصل هذي أول مرّة؟'),
    L('The joint symptoms began {}.', 'بدأت أعراض المفاصل {}.'),
    text,
  ),
  joint(
    'jointSites',
    L('Joints and sides', 'المفاصل والجهات'),
    L(
      'Which joints and which sides are affected? Where did it start?',
      'أي مفاصل مضايقتك وفي أي جهة؟ ومن وين بدأت المشكلة؟',
    ),
    L('The joints and sides were described as {}.', 'وُصفت المفاصل المتأثرة وجهاتها كما يلي {}.'),
    text,
  ),
  joint(
    'jointMultiple',
    L('More than one joint', 'أكثر من مفصل'),
    L('Has this affected more than one joint this time?', 'هالمرّة تأثّر أكثر من مفصل؟'),
    L('more than one joint affected during this episode', 'تأثّر أكثر من مفصل خلال هذه النوبة'),
  ),
  joint(
    'jointSequence',
    L('Number and sequence', 'العدد والتتابع'),
    L(
      'How many joints? Did they bother you together, one after another, or did symptoms move between joints?',
      'كم مفصل؟ ضايقتك مع بعض، أو واحد بعد الثاني، أو كانت الأعراض تنتقل بينها؟',
    ),
    L(
      'The number and sequence of affected joints were described as {}.',
      'عدد المفاصل المتأثرة وتتابع الأعراض فيها بحسب الإفادة {}.',
    ),
    { ...text, when: is('jointMultiple') },
  ),
  joint(
    'jointSymmetry',
    L('Matching sides', 'تناظر المفاصل المتأثرة'),
    L('Were the same joints affected on both sides?', 'كانت نفس المفاصل في اليمين واليسار تتأثّر؟'),
    L('involvement of matching joints on both sides', 'تأثّر مفاصل متناظرة على الجانبين'),
    { when: is('jointMultiple') },
  ),
  joint(
    'jointOnset',
    L('Speed and circumstances', 'سرعة البدء والظروف'),
    L(
      'How quickly did this start, and what were you doing at the time?',
      'بدأت فجأة أو بالتدريج؟ وش كنت تسوي وقتها؟',
    ),
    L('The onset and circumstances were described as {}.', 'بداية الأعراض وظروفها بحسب الإفادة {}.'),
    { ...text, ref: 'jointPainHistory' },
  ),
  joint(
    'jointInjured',
    L('Injury', 'إصابة'),
    L(
      'Was there an injury just before or during this episode?',
      'صار لك أي إصابة قبل هالأعراض مباشرة أو خلالها؟',
    ),
    L('an injury just before or during this episode', 'إصابة قبيل هذه النوبة أو خلالها'),
    { ref: 'kneeHistory' },
  ),
  joint(
    'jointMechanism',
    L('Injury details', 'تفاصيل الإصابة'),
    L(
      'What happened, which joint was involved and when did the symptoms begin in relation to the injury?',
      'وش صار، وأي مفصل تأثّر، ومتى بدأت الأعراض بالنسبة للإصابة؟',
    ),
    L('The injury and timing were described as {}.', 'وُصفت الإصابة وتوقيتها كما يلي {}.'),
    { ...text, when: possible('jointInjured'), ref: 'kneeHistory' },
  ),
  joint(
    'jointCourse',
    L('Course and intervals', 'المسار والفترات بين النوبات'),
    L(
      'How have the symptoms changed? Are they always there or do they come and go?',
      'كيف تغيّرت الأعراض؟ مستمرّة أو تروح وترجع؟',
    ),
    L('The course of the joint symptoms was described as {}.', 'مسار أعراض المفاصل بحسب الإفادة {}.'),
    text,
  ),
  joint(
    'jointPrior',
    L('Similar episodes', 'نوبات مشابهة'),
    L('Have you had a similar episode before?', 'سبق مرّ عليك شيء مشابه؟'),
    L('a previous similar episode of joint symptoms', 'نوبة سابقة مشابهة من أعراض المفاصل'),
  ),
  joint(
    'jointPriorPattern',
    L('Earlier episodes and recovery', 'النوبات السابقة والتعافي'),
    L(
      'When, which joints, and how fully did you recover between episodes?',
      'متى صار هالشي وأي مفاصل تأثّرت؟ وكيف كانت حالتك بين النوبات؟',
    ),
    L(
      'Earlier episodes and recovery were described as {}.',
      'النوبات السابقة والتعافي بينها بحسب الإفادة {}.',
    ),
    { ...text, when: is('jointPrior') },
  ),
  joint(
    'jointFunction',
    L('Movement and daily tasks', 'الحركة والمهام اليومية'),
    L(
      'Compared with usual, how are walking, using your hands and doing your work or daily tasks?',
      'مقارنة بعادتك، كيف مشيك واستخدامك ليدينك وقدرتك على شغلك وأمورك اليومية؟',
    ),
    L(
      'Function compared with baseline was described as {}.',
      'القدرة على أداء المهام مقارنة بالمعتاد بحسب الإفادة {}.',
    ),
    { ...text, ref: 'jointPainHistory' },
  ),
  joint(
    'jointSkin',
    L('Skin or nail changes', 'تغيّرات الجلد أو الأظافر'),
    L(
      'Have you noticed a rash or changes in your nails during this period?',
      'هالفترة لاحظت طفح جلدي أو تغيّر في أظافرك؟',
    ),
    L('a rash or nail changes during this period', 'طفح جلدي أو تغيّرات في الأظافر خلال هذه الفترة'),
  ),
  joint(
    'jointSkinDetail',
    L('Changes and timing', 'وصف التغيّرات وتوقيتها'),
    L(
      'What changed, where, and when in relation to the joint symptoms?',
      'وش تغيّر ووين؟ ومتى بالنسبة لأعراض المفاصل؟',
    ),
    L(
      'The changes and timing were described as {}.',
      'وصف تغيّرات الجلد أو الأظافر وتوقيتها بحسب الإفادة {}.',
    ),
    { ...text, when: is('jointSkin') },
  ),
  joint(
    'jointCare',
    L('Previous assessment or care', 'التقييم أو الرعاية السابقة'),
    L(
      'Have you had any checks or tried anything for these symptoms?',
      'سبق فحصوك أو جرّبت شي لهالأعراض؟',
    ),
    L('prior assessment or care for these joint symptoms', 'تقييم أو رعاية سابقة لأعراض المفاصل هذه'),
    { ref: 'jointAssessment' },
  ),
  joint(
    'jointCareDetail',
    L('Previous care and response', 'الرعاية السابقة والاستجابة'),
    L(
      'What was checked, what were you told, and what did you try? What effect did it have?',
      'وش الفحوصات اللي سوّوها ووش قالوا لك؟ وش جرّبت وكيف كان تأثيره؟',
    ),
    L(
      'The account of previous assessment, care and response was {}.',
      'تفاصيل التقييم والرعاية السابقة والاستجابة بحسب الإفادة {}.',
    ),
    { ...text, when: is('jointCare'), ref: 'jointAssessment' },
  ),
].map(eachEpisode)

const painProfile = [
  pain(
    'jointPainSite',
    L('Worst pain and spread', 'أشدّ مواضع الألم وامتداده'),
    L(
      'Where does it hurt most? Does it feel deep in the joint or around it? Where else does the pain travel, if anywhere?',
      'وين أشدّ الألم؟ تحسّه داخل المفصل أو حوله؟ ويمتدّ لمكان ثاني؟',
    ),
    L(
      'The main site and spread of pain were described as {}.',
      'الموضع الأشدّ ألمًا وامتداد الألم بحسب الإفادة {}.',
    ),
    { ...painful, ...text },
  ),
  pain(
    'jointPeak',
    L('Worst joint pain', 'أشدّ ألم مفصلي'),
    L(
      'At its worst this time, how bad was the pain from 0 to 10, where 10 is the worst imaginable?',
      'هالمرّة كم وصل الألم في أشدّه من صفر إلى عشرة، إذا عشرة أشدّ ألم تتخيّله؟',
    ),
    L('Peak joint pain was {}/10.', 'بلغت شدّة ألم المفاصل في ذروته {} من ١٠.'),
    { ...painful, field: severity, ref: 'jointAssessment' },
  ),
  pain(
    'jointCurrent',
    L('Joint pain now', 'شدّة ألم المفاصل الآن'),
    L(
      'How bad is the pain now on the same scale, with 0 for no pain?',
      'وكم الألم الحين من صفر إلى عشرة؟ صفر يعني ما فيه ألم.',
    ),
    L('Current joint pain is {}/10.', 'شدّة ألم المفاصل حاليًا {} من ١٠.'),
    { ...painful, field: severity, ref: 'jointAssessment' },
  ),
  pain(
    'jointQuality',
    L('Pain description', 'طبيعة الألم'),
    L(
      'What does the pain feel like? Describe all the sensations in your own words.',
      'كيف تحسّ بالألم؟ صف لي كل اللي تحسّ فيه بكلامك.',
    ),
    L('The joint pain was described as {}.', 'وُصف ألم المفاصل كما يلي {}.'),
    { ...painful, ...text },
  ),
  pain(
    'jointPainTiming',
    L('Timing and frequency', 'التوقيت والتكرار'),
    L(
      'At what times does it hurt, how often and for how long each time?',
      'متى يجيك الألم؟ وكم مرّة وكم يستمر كل مرّة؟',
    ),
    L(
      'Pain timing, frequency and duration were described as {}.',
      'توقيت الألم وتكراره ومدّته بحسب الإفادة {}.',
    ),
    { ...painful, ...text },
  ),
  pain(
    'jointActivity',
    L('Pain with use', 'الألم مع استعمال المفصل'),
    L('When you use the joint, how does that affect the pain?', 'إذا استخدمت المفصل وش يصير للألم؟'),
    L('With joint use, pain {}.', 'عند استعمال المفصل، {}.'),
    {
      ...painful,
      ref: 'jointHistory',
      field: choice({
        worse: L('increases', 'يزداد الألم'),
        better: L('eases', 'يخفّ الألم'),
        same: L('stays the same', 'لا يتغيّر الألم'),
        mixed: L('varies', 'يتفاوت الألم'),
      }),
    },
  ),
  pain(
    'jointRest',
    L('Rest, position and relief', 'الراحة والوضعية وما يخفّف الألم'),
    L(
      'What happens with rest or a change of position? What else makes it better or worse?',
      'وش يصير للألم إذا ارتحت أو غيّرت وضعيتك؟ وش غير كذا يخفّفه أو يزيده؟',
    ),
    L(
      'The effects of rest, position and other factors were described as {}.',
      'أثر الراحة والوضعية والعوامل الأخرى بحسب الإفادة {}.',
    ),
    { ...painful, ...text },
  ),
  pain(
    'jointSleep',
    L('Sleep disturbance', 'تأثّر النوم'),
    L('Has the joint pain disturbed your sleep?', 'ألم المفاصل أثّر على نومك؟'),
    L('sleep disturbed by joint pain', 'اضطراب النوم بسبب ألم المفاصل'),
    { ...painful, ref: 'jointAssessment' },
  ),
].map(eachEpisode)

const swellingProfile = [
  swelling(
    'swellSites',
    L('Swollen areas', 'مواضع التورّم'),
    L(
      'Where exactly did you notice swelling? Was it centred on the joint or more widespread?',
      'وين بالضبط لاحظت الانتفاخ؟ كان حول المفصل بس أو أوسع من كذا؟',
    ),
    L('The distribution of swelling was described as {}.', 'وُصفت مواضع التورّم كما يلي {}.'),
    { ...swollen, ...text },
  ),
  swelling(
    'swellBasis',
    L('Basis of the report', 'أساس ملاحظة التورّم'),
    L(
      'What made you think there was swelling? What did you or someone else notice?',
      'وش خلّاك تقول إن فيه انتفاخ؟ وش لاحظت أنت أو اللي معك؟',
    ),
    L(
      'The basis for possible swelling was described as {}.',
      'أساس الاشتباه بوجود تورّم بحسب الإفادة {}.',
    ),
    { when: possible('jointSwell'), ...text },
  ),
  swelling(
    'swellTiming',
    L('Onset of swelling', 'بداية التورّم'),
    L(
      'How quickly did the swelling appear, and when compared with the other symptoms?',
      'بأي سرعة ظهر الانتفاخ؟ ومتى بالنسبة لباقي الأعراض؟',
    ),
    L('The onset of swelling was described as {}.', 'بداية التورّم بحسب الإفادة {}.'),
    { ...swollen, ...text },
  ),
  swelling(
    'swellPersists',
    L('Swelling still present', 'استمرار التورّم'),
    L('Is there still swelling now?', 'الانتفاخ باقي الحين؟'),
    L('swelling around a joint still present now', 'استمرار التورّم حول مفصل حاليًا'),
    swollen,
  ),
  swelling(
    'swellEnded',
    L('Last swelling', 'آخر تورّم'),
    L(
      'When did the swelling settle, and has it come back at any point?',
      'متى راح الانتفاخ؟ وهل سبق راح ورجع؟',
    ),
    L(
      'The account of resolution and recurrence of swelling was {}.',
      'زوال التورّم وتكراره بحسب الإفادة {}.',
    ),
    { ...text, when: is('swellPersists', false) },
  ),
  swelling(
    'swellRelation',
    L('Pain and swelling together', 'اجتماع الألم والتورّم'),
    L(
      'Did the same joint hurt and swell at the same time?',
      'كان الألم والانتفاخ في نفس المفصل وبنفس الوقت؟',
    ),
    L(
      'pain and swelling together in the same joint',
      'اجتماع الألم والتورّم في المفصل نفسه في الوقت ذاته',
    ),
    { when: { op: 'all', terms: [is('jointSwell'), is('jointAche')] } },
  ),
].map(eachEpisode)

// Explore the presenting concern in more depth than the associated symptoms.
const painDetails = [
  pain(
    'jointPainBreaks',
    L('Pain-free intervals', 'فترات بلا ألم'),
    L(
      'Are there times when the joint pain goes away completely?',
      'تمرّ عليك أوقات يختفي فيها ألم المفاصل تمامًا؟',
    ),
    L('intervals completely free of joint pain', 'فترات يزول فيها ألم المفاصل تمامًا'),
    painful,
  ),
  pain(
    'jointBetween',
    L('Between bouts of pain', 'بين نوبات الألم'),
    L(
      'How long do these intervals last, and what happens to your movement then?',
      'كم تستمر هالفترات؟ وكيف تكون حركتك وقتها؟',
    ),
    L(
      'Pain-free intervals and mobility were described as {}.',
      'الفترات الخالية من الألم والقدرة على الحركة خلالها بحسب الإفادة {}.',
    ),
    { ...text, when: is('jointPainBreaks') },
  ),
  pain(
    'jointUnsteady',
    L('Joint giving way', 'عدم ثبات المفصل'),
    L('Has a painful joint felt unstable or given way?', 'حسّيت إن المفصل اللي يؤلمك مو ثابت أو يخونك؟'),
    L(
      'a painful joint feeling unstable or giving way',
      'شعور بعدم ثبات مفصل مؤلم أو خذلانه عند الاستعمال',
    ),
    { ...painful, ref: 'jointHistory' },
  ),
  pain(
    'jointUnsteadyWhen',
    L('Instability and activity', 'عدم الثبات والنشاط'),
    L('Which joint, what were you doing and what happened?', 'أي مفصل كان؟ وش كنت تسوي ووش صار؟'),
    L('The episodes of instability were described as {}.', 'نوبات عدم ثبات المفصل بحسب الإفادة {}.'),
    { ...text, when: is('jointUnsteady'), ref: 'jointHistory' },
  ),
]
const swellingDetails = [
  swelling(
    'swellTrend',
    L('Change in swelling', 'تغيّر التورّم'),
    L(
      'How has the swelling changed in size or extent since it began?',
      'من يوم بدأ الانتفاخ، كيف تغيّر حجمه أو المساحة اللي يغطيها؟',
    ),
    L('The change in swelling was described as {}.', 'تغيّر حجم التورّم أو امتداده بحسب الإفادة {}.'),
    { ...text, when: is('swellPersists') },
  ),
  swelling(
    'swellUse',
    L('Swelling and activity', 'التورّم والنشاط'),
    L(
      'When do you notice the swelling in relation to using or resting the joint?',
      'متى تلاحظ الانتفاخ بالنسبة للحركة أو الراحة؟',
    ),
    L(
      'Timing of swelling relative to activity was described as {}.',
      'توقيت التورّم بالنسبة للنشاط بحسب الإفادة {}.',
    ),
    { ...swollen, ...text, ref: 'kneeHistory' },
  ),
  swelling(
    'swellLimited',
    L('Movement during swelling', 'الحركة أثناء التورّم'),
    L(
      'Was it harder to bend or straighten the joint while it was swollen?',
      'وقت الانتفاخ، كان ثني المفصل أو فرده أصعب من المعتاد؟',
    ),
    L(
      'difficulty bending or straightening the joint during swelling',
      'صعوبة في ثني المفصل أو بسطه أثناء التورّم',
    ),
    { ...swollen, ref: 'jointInfection' },
  ),
  swelling(
    'swellLimitedDetail',
    L('Movement compared with usual', 'الحركة مقارنة بالمعتاد'),
    L(
      'Which movements changed and how much could you manage compared with usual?',
      'أي حركات تغيّرت؟ وش كنت تقدر تسوي مقارنة بعادتك؟',
    ),
    L(
      'The change in movement during swelling was described as {}.',
      'تغيّر الحركة خلال التورّم بحسب الإفادة {}.',
    ),
    { ...text, when: is('swellLimited'), ref: 'jointInfection' },
  ),
]

const morningProfile = [
  stiffness(
    'stiffSites',
    L('Stiff joints on waking', 'المفاصل المتيبّسة عند الاستيقاظ'),
    L(
      'Which joints feel stiff in the morning? Include any affected fingers or toes and the side.',
      'أي مفاصل تحسّ فيها بالتيبّس الصبح؟ حتى أصابع اليدين أو الرجلين إذا تأثّرت، وفي أي جهة؟',
    ),
    L('Morning stiffness affected {}.', 'شمل التيبّس الصباحي {}.'),
    { ...text, ...onWaking },
  ),
  stiffness(
    'stiffLength',
    L('Time until stiffness eases', 'المدّة حتى يخفّ التيبّس'),
    L(
      'After waking, how long does the stiffness usually take to ease?',
      'بعد ما تصحى، عادة كم يقعد التيبّس لين يخفّ؟',
    ),
    L('Morning stiffness {}.', 'التيبّس الصباحي {}.'),
    {
      ...onWaking,
      field: choice({
        brief: L('eases in less than a minute', 'يخفّ خلال أقلّ من دقيقة'),
        timed: L('eases after a minute or more', 'يخفّ بعد دقيقة أو أكثر'),
        persists: L('lasts all day', 'يستمرّ طوال اليوم'),
        variable: L('varies in duration', 'يتفاوت في مدّته'),
      }),
    },
  ),
  stiffness(
    'stiffMinutes',
    L('Minutes until it eases', 'الدقائق حتى يخفّ التيبّس'),
    L('About how many minutes from waking until it eases?', 'من وقت ما تصحى لين يخفّ، كم دقيقة تقريبًا؟'),
    L('Morning stiffness eases after about {} min.', 'يخفّ التيبّس الصباحي بعد نحو {} دقيقة.'),
    { field: number(1, 1440, 'min', 'دقيقة'), when: is('stiffLength', 'timed') },
  ),
  stiffness(
    'stiffRange',
    L('Shorter and longer mornings', 'تفاوت مدّة التيبّس'),
    L(
      'How long on a better morning and on a worse one?',
      'كم يستمر في الأيام اللي يكون فيها أخفّ، وكم يستمر إذا كان أشدّ؟',
    ),
    L(
      'The range of morning stiffness duration was reported as {}.',
      'تفاوت مدّة التيبّس الصباحي بحسب الإفادة {}.',
    ),
    { ...text, when: is('stiffLength', 'variable') },
  ),
  stiffness(
    'stiffOverlap',
    L('Stiffness and swelling in the same joints', 'التيبّس والتورّم في المفاصل نفسها'),
    L(
      'Were any joints that felt stiff in the morning also swollen then?',
      'فيه مفاصل كانت متيبّسة الصبح ومنتفخة بنفس الوقت؟',
    ),
    L(
      'morning stiffness and swelling together in the same joint',
      'اجتماع التيبّس الصباحي والتورّم في المفصل نفسه',
    ),
    { when: { op: 'all', terms: [is('jointMorning'), is('jointSwell')] } },
  ),
  stiffness(
    'jointFatigue',
    L('Fatigue during this period', 'الإرهاق خلال هذه الفترة'),
    L('Have you felt more tired than usual during this period?', 'هالفترة، حسّيت بتعب أكثر من عادتك؟'),
    L('more fatigue than usual during this period', 'إرهاق أكثر من المعتاد خلال هذه الفترة'),
  ),
].map(eachEpisode)

const morningDetails = [
  stiffness(
    'stiffDays',
    L('Mornings in the last week', 'عدد مرات التيبّس صباحًا في آخر أسبوع'),
    L(
      'In the last seven days, on how many mornings did you wake with stiff joints?',
      'آخر سبعة أيام، كم صباح صحيت ومفاصلك متيبّسة؟',
    ),
    L(
      'Morning stiffness occurred on {} of the past 7 days.',
      'بلغ عدد أيام التيبّس الصباحي خلال الأسبوع الماضي {} من ٧.',
    ),
    { ...onWaking, field: number(0, 7, 'mornings', 'مرّات') },
  ),
  stiffness(
    'stiffMovement',
    L('Effect of movement', 'أثر الحركة'),
    L('What happens to the stiffness once you start moving?', 'وش يصير للتيبّس إذا بدأت تتحرّك؟'),
    L('With movement, morning stiffness {}.', 'عند الحركة، {}.'),
    {
      ...onWaking,
      ref: 'jointHistory',
      field: choice({
        better: L('eases', 'يخفّ التيبّس الصباحي'),
        worse: L('worsens', 'يزداد التيبّس الصباحي'),
        same: L('is unchanged', 'لا يتغيّر التيبّس الصباحي'),
        varies: L('varies', 'يتفاوت التيبّس الصباحي'),
      }),
    },
  ),
  stiffness(
    'stiffTasks',
    L('First activities of the day', 'أول أنشطة اليوم'),
    L(
      'What is harder than usual on waking, such as dressing or taking your first steps?',
      'إذا صحيت، وش يصير أصعب من عادتك، مثل لبس الملابس أو أول كم خطوة؟',
    ),
    L(
      'Ability to manage morning tasks was described as {}.',
      'القدرة على أداء المهام الصباحية بحسب الإفادة {}.',
    ),
    { ...text, ...onWaking, ref: 'jointPainHistory' },
  ),
  stiffness(
    'stiffAfterRest',
    L('Stiffness after daytime rest', 'التيبّس بعد الراحة نهارًا'),
    L(
      'During the day, do your joints feel stiff after sitting or resting?',
      'خلال النهار، إذا جلست أو ارتحت فترة تحسّ بتيبّس في مفاصلك بعدها؟',
    ),
    L('joint stiffness after daytime rest', 'تيبّس المفاصل بعد الراحة نهارًا'),
    { ref: 'jointHistory' },
  ),
  stiffness(
    'daytimePattern',
    L('Daytime pattern', 'النمط خلال النهار'),
    L(
      'Which joints, how long does it last and what changes it?',
      'أي مفاصل تتأثّر؟ وكم يستمر ووش يغيّره؟',
    ),
    L('Stiffness after daytime rest was described as {}.', 'وُصف التيبّس بعد الراحة نهارًا كما يلي {}.'),
    { ...text, when: is('stiffAfterRest'), ref: 'jointHistory' },
  ),
]

// The operation belongs to the encounter. Involvement of that joint belongs to one episode.
export const jointHistory = [
  ...pattern,
  ...morningProfile,
  ...morningDetails,
  ...painProfile,
  ...swellingProfile,
  ...painDetails,
  ...swellingDetails,
  past(
    'replacedJoint',
    L('Joint replacement', 'استبدال مفصل'),
    L('Have you ever had a joint replaced?', 'سبق ركّبوا لك مفصل صناعي؟'),
    L('a previous joint replacement', 'استبدال مفصل سابقًا'),
    { ...shared, ref: 'jointImplant' },
  ),
  past(
    'replacementSite',
    L('Joint and operation date', 'المفصل وتاريخ العملية'),
    L(
      'Which joint and side, when, and were there any problems afterwards?',
      'أي مفصل وفي أي جهة، ومتى كانت العملية؟ وصارت لك مشاكل بعدها؟',
    ),
    L('The replacement history was described as {}.', 'تفاصيل استبدال المفصل بحسب الإفادة {}.'),
    { ...shared, ...text, when: is('replacedJoint') },
  ),
  eachEpisode(
    check(
      'implantChange',
      L('New symptoms in replaced joint', 'أعراض جديدة في مفصل اصطناعي'),
      L(
        'This time, are there new or worsening symptoms in a joint that was replaced?',
        'هالمرّة، ظهرت أعراض جديدة أو زادت الأعراض في مفصل سبق استبداله؟',
      ),
      L(
        'new or worsening symptoms in a replaced joint during this episode',
        'أعراض جديدة أو متفاقمة في مفصل اصطناعي خلال هذه النوبة',
      ),
      { when: is('replacedJoint'), ref: 'jointImplant' },
    ),
  ),
  past(
    'jointDisease',
    L('Previous joint diagnosis', 'تشخيص مفصلي سابق'),
    L('Has a clinician previously diagnosed a joint condition?', 'سبق شخّص لك طبيب مرض في المفاصل؟'),
    L('a previously diagnosed joint condition', 'تشخيص سابق بمرض مفصلي'),
    shared,
  ),
  past(
    'jointDiseaseDetail',
    L('Diagnosis and course', 'التشخيص والمسار'),
    L(
      'What were you told, when, and how has it affected you since?',
      'وش قالوا لك ومتى؟ وكيف أثّر عليك من وقتها؟',
    ),
    L(
      'The previous joint diagnosis and course were reported as {}.',
      'التشخيص المفصلي السابق ومساره بحسب الإفادة {}.',
    ),
    { ...shared, ...text, when: is('jointDisease') },
  ),
  family(
    'jointFamily',
    L('Joint disease in the family', 'أمراض المفاصل في العائلة'),
    L(
      'Has anyone in your family had a long-term joint condition?',
      'فيه أحد بالعائلة عنده مرض مزمن في المفاصل؟',
    ),
    L('a family history of chronic joint disease', 'تاريخ عائلي لمرض مفصلي مزمن'),
    shared,
  ),
  family(
    'jointRelative',
    L('Condition and relationship', 'الحالة وصلة القرابة'),
    L(
      'What condition and how are you related? No names, please.',
      'وش المرض وش صلة القرابة؟ ما نحتاج أسماء.',
    ),
    L(
      'The familial condition and relationship were reported as {}.',
      'المرض العائلي وصلة القرابة بحسب الإفادة {}.',
    ),
    { ...shared, ...text, when: is('jointFamily') },
  ),
]
