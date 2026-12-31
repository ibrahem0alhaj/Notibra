import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { movementPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'movementTypes', 'critical', 'tremor')
const ask = group('during', 'movementTypes', 'important', 'tremor')
const associated = group('associated', 'movementHistory', 'important', 'tremor')
const reported = { when: is('tremorEpisode') }
const detail = { ...reported, field: free }
const both = { also: movementPaths.filter((path) => path !== 'tremor') }

// Ask about danger even if the movement has stopped or its description is disputed.
export const tremorChecks = [
  check(
    'tremorSudden',
    L('Sudden shaking', 'رجفة مفاجئة'),
    L(
      'Did the shaking start suddenly this time, even if it stopped?',
      'هالمرّة بدأت الرجفة فجأة حتى لو راحت؟',
    ),
    L('a sudden onset of shaking this time', 'بداية مفاجئة للرجفة هذه المرّة'),
    { ref: 'neuroTiming' },
  ),
  check(
    'tremorRapid',
    L('Rapidly worsening shaking', 'رجفة تتفاقم بسرعة'),
    L('Has the shaking been getting worse quickly?', 'الرجفة قاعدة تزيد بسرعة؟'),
    L('rapid worsening of the shaking', 'تفاقم الرجفة بسرعة'),
  ),
  check(
    'tremorAwareness',
    L('Change in awareness', 'تغيّر الوعي'),
    L(
      'Did you lose awareness or stop responding at any point this time, even briefly?',
      'هالمرّة غبت عن اللي حولك أو توقّفت عن الاستجابة ولو للحظات؟',
    ),
    L(
      'loss of awareness or responsiveness during this episode',
      'فقدان الوعي أو توقّف الاستجابة خلال هذه النوبة',
    ),
    { ref: 'eventSequence' },
  ),
  check(
    'tremorLow',
    L('Reported low glucose now', 'انخفاض السكر حسب الإفادة الآن'),
    L(
      'Have you or someone with you noticed a low blood sugar reading right now?',
      'أنت أو أحد معك لاحظ إن قراءة السكر منخفضة الحين؟',
    ),
    L('a low blood glucose reading now', 'قراءة منخفضة لسكر الدم حاليًا'),
    { ref: 'tremorGlucose' },
  ),
  check(
    'tremorReading',
    L('Recalled reading and timing', 'القراءة ووقتها حسب الذاكرة'),
    L(
      'If known, what reading and units were reported, and when?',
      'إذا تعرف، كم كانت القراءة وبأي وحدة ومتى؟',
    ),
    L('The recalled glucose reading and timing were {}.', 'قراءة السكر وتوقيتها بحسب الإفادة {}.'),
    { field: free, when: possible('tremorLow'), ref: 'tremorGlucose' },
  ),
  check(
    'tremorAfterReduction',
    L('Shaking after cutting down · ask privately', 'رجفة بعد تقليل الكحول · يُسأل على انفراد'),
    L(
      'In private, if comfortable, did shaking start after recently reducing or stopping regular alcohol use?',
      'إذا يناسبك نتكلّم على انفراد، هل بدأت الرجفة بعد ما قلّلت أو وقّفت مؤخرًا تناول الكحول اللي كنت تستخدمه بانتظام؟',
    ),
    L(
      'shaking after recently reducing or stopping regular alcohol use',
      'رجفة بعد تقليل تناول الكحول المنتظم أو إيقافه مؤخرًا',
    ),
    { ref: 'tremorWithdrawal' },
  ),
  check(
    'tremorReductionTime',
    L('Last use and symptom sequence', 'آخر استخدام وتسلسل الأعراض'),
    L(
      'If comfortable, when was the last drink, what changed and what symptoms followed?',
      'إذا يناسبك، متى كانت آخر مرّة شربت فيها؟ وش تغيّر ووش الأعراض اللي صارت بعدها؟',
    ),
    L(
      'The account of last alcohol use and subsequent symptoms was {}.',
      'آخر تناول للكحول والأعراض اللاحقة بحسب الإفادة {}.',
    ),
    { field: free, when: possible('tremorAfterReduction'), ref: 'tremorWithdrawal' },
  ),
  check(
    'tremorEpisode',
    L('Involuntary shaking', 'رجفة لا إرادية'),
    L(
      'Have you noticed any part of your body shaking on its own this time? You don’t need to demonstrate it.',
      'هالمرّة لاحظت إن جزء من جسمك يرجف من غير ما تتحكّم فيه؟ ما يحتاج تورّيني.',
    ),
    L('involuntary shaking during this episode', 'رجفة لا إرادية خلال هذه النوبة'),
    both,
  ),
]

export const tremorHistory = [
  ask(
    'tremorSite',
    L('First area and spread', 'أول موضع والانتشار'),
    L(
      'Where did it start and where else have you noticed it, including your head, voice or legs?',
      'وين بدأت الرجفة ووين لاحظتها بعد؟ مثل الرأس أو الصوت أو الرجلين.',
    ),
    L(
      'The sites and spread of shaking were described as {}.',
      'مواضع الرجفة وانتشارها بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'movementHistory' },
  ),
  ask(
    'tremorSide',
    L('Side most affected', 'الجهة الأكثر تأثّرًا'),
    L('Is the shaking more noticeable on one side?', 'الرجفة أوضح في جهة معيّنة؟'),
    L('The shaking was described as {}.', 'وُصفت الرجفة بأنها {}.'),
    {
      ...reported,
      field: choice({
        left: L('more noticeable on the left', 'أوضح في الجهة اليسرى'),
        right: L('more noticeable on the right', 'أوضح في الجهة اليمنى'),
        equal: L('similar on both sides', 'متشابهة في الجهتين'),
        central: L('without a clear side', 'دون جهة محدّدة'),
      }),
      ref: 'movementFunction',
    },
  ),
  ask(
    'tremorPattern',
    L('Rhythm and size', 'الإيقاع ومدى الحركة'),
    L(
      'How would you describe it, for example a steady back-and-forth movement or separate jerks? How large are the movements?',
      'كيف توصفها؟ مثل حركة رايحة جاية بانتظام أو نفضات متفرّقة؟ وقد إيش تتحرّك المنطقة؟',
    ),
    L('The movement was described as {}.', 'وُصفت الحركة بأنها {}.'),
    detail,
  ),
  ask(
    'tremorRest',
    L('Shaking at rest', 'الرجفة وقت الراحة'),
    L(
      'Have you noticed the shaking when the affected part is relaxed and supported, for example with your hand resting in your lap?',
      'لاحظت الرجفة والجزء المصاب مرتاح ومسنود، مثل يدك وهي على فخذك؟',
    ),
    L('shaking at rest with the affected area supported', 'رجفة وقت الراحة مع إسناد الجزء المصاب'),
    reported,
  ),
  ask(
    'tremorRestDetail',
    L('Transition from rest', 'الانتقال من الراحة إلى الحركة'),
    L('What happens to that shaking when you start moving?', 'وش يصير للرجفة إذا بدأت تتحرّك؟'),
    L(
      'The change in shaking on starting to move was described as {}.',
      'تغيّر الرجفة عند بدء الحركة بحسب الإفادة {}.',
    ),
    { field: free, when: is('tremorRest') },
  ),
  ask(
    'tremorPosture',
    L('Holding a position', 'تثبيت وضعية'),
    L(
      'Have you noticed shaking while holding a position against gravity, such as keeping a hand raised?',
      'لاحظت رجفة وأنت مثبّت جزء من جسمك بوضعية معيّنة، مثل يوم تكون يدك مرفوعة؟',
    ),
    L('shaking while maintaining a posture against gravity', 'رجفة عند الحفاظ على وضعية عكس الجاذبية'),
    reported,
  ),
  ask(
    'tremorPostureDetail',
    L('Position and delay', 'الوضعية ووقت ظهور الرجفة'),
    L(
      'In which positions and how soon after taking the position?',
      'بأي وضعيات؟ وبعد كم من الوقت تبدأ الرجفة؟',
    ),
    L(
      'The positions and delay before shaking were described as {}.',
      'الوضعيات والمدة قبل ظهور الرجفة بحسب الإفادة {}.',
    ),
    { field: free, when: is('tremorPosture') },
  ),
  ask(
    'tremorAction',
    L('Shaking during movement', 'الرجفة أثناء الحركة'),
    L(
      'Do you notice shaking during purposeful movement, such as writing, pouring or reaching for something?',
      'تلاحظ رجفة وأنت تسوي حركة مقصودة مثل الكتابة أو صبّ القهوة أو مدّ يدك لشيء؟',
    ),
    L('shaking during purposeful movement', 'رجفة أثناء الحركة المقصودة'),
    reported,
  ),
  ask(
    'tremorTask',
    L('Activities affected', 'الأنشطة التي تظهر فيها الرجفة'),
    L(
      'Which movements bring it out? Does it happen only during a particular task?',
      'مع أي حركات تظهر؟ وهل تصير بس مع شغلة معيّنة؟',
    ),
    L(
      'Activities associated with shaking were described as {}.',
      'الأنشطة المصاحبة للرجفة بحسب الإفادة {}.',
    ),
    { field: free, when: is('tremorAction') },
  ),
  ask(
    'tremorTarget',
    L('Approaching a target', 'عند الاقتراب من الهدف'),
    L(
      'Have you noticed the shaking increasing as you get closer to what you’re reaching for?',
      'لاحظت الرجفة تزيد كل ما قرّبت يدك من الشي اللي تبي توصله؟',
    ),
    L('increasing shaking when approaching a target', 'زيادة الرجفة عند الاقتراب من الهدف'),
    { when: is('tremorAction') },
  ),
  ask(
    'tremorModifiers',
    L('Variation through the day', 'تفاوت الرجفة خلال اليوم'),
    L(
      'What makes it better or worse? How does it vary with sleep, stress, tiredness or caffeine?',
      'وش يخفّف الرجفة أو يزيدها؟ وكيف تتغيّر مع النوم أو التوتّر أو التعب أو الكافيين؟',
    ),
    L(
      'Variation in shaking and possible modifiers were described as {}.',
      'تفاوت الرجفة والعوامل التي قد تؤثّر فيها بحسب الإفادة {}.',
    ),
    detail,
  ),
  ask(
    'tremorImpact',
    L('Effect on everyday tasks', 'تأثير الرجفة على المهام اليومية'),
    L(
      'How does it affect eating, dressing, work or other things you do, if at all?',
      'وش تأثيرها إن وُجد على الأكل أو اللبس أو العمل أو غيرها من شغلاتك اليومية؟',
    ),
    L(
      'The effect of shaking on daily activities was described as {}.',
      'تأثير الرجفة على الأنشطة اليومية بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'movementHistory' },
  ),
  ask(
    'tremorFamily',
    L('Similar shaking in relatives', 'رجفة مشابهة لدى الأقارب'),
    L(
      'Has a relative had similar shaking? If so, who and at what age did it start? No names, please.',
      'أحد من أقاربك عنده رجفة مشابهة؟ إذا فيه وش صلة القرابة وكم كان عمره يوم بدأت؟ بدون أسماء.',
    ),
    L('The family account of similar shaking was {}.', 'التاريخ العائلي لرجفة مشابهة بحسب الإفادة {}.'),
    { ...detail, ref: 'movementHistory' },
  ),
  associated(
    'tremorPalpitations',
    L('Pounding heartbeat', 'خفقان القلب'),
    L(
      'Have you noticed a racing or pounding heartbeat around this time?',
      'بهالفترة لاحظت إن قلبك يدق بسرعة أو بقوّة؟',
    ),
    L('a racing or pounding heartbeat around this episode', 'تسارع ضربات القلب أو خفقان قرب وقت النوبة'),
    { ref: 'tremorAssociated' },
  ),
  associated(
    'tremorHeat',
    L('Heat tolerance and weight', 'تحمّل الحرّ والوزن'),
    L(
      'How has your tolerance of heat been? Have you noticed any change in weight?',
      'كيف تحمّلك للحرّ؟ ولاحظت أي تغيّر بوزنك؟',
    ),
    L('Heat tolerance and weight were described as {}.', 'تحمّل الحرّ والوزن بحسب الإفادة {}.'),
    { ref: 'tremorAssociated', field: free },
  ),
  associated(
    'tremorMeals',
    L('Meals and glucose medicines', 'الوجبات وأدوية السكري'),
    L(
      'How did the timing compare with meals or any medicines for diabetes?',
      'متى صارت الأعراض بالنسبة للوجبات أو أدوية السكري إذا كنت تستخدمها؟',
    ),
    L(
      'Timing relative to meals or glucose medicines was described as {}.',
      'التوقيت بالنسبة للوجبات أو أدوية السكري بحسب الإفادة {}.',
    ),
    { ref: 'tremorGlucose', field: free },
  ),
]

export const movementAssociations = [
  associated(
    'movementSlow',
    L('Slowness of movement', 'بطء الحركة'),
    L(
      'Have everyday movements become slower, even when you’re not in pain?',
      'صارت حركاتك اليومية أبطأ حتى يوم ما عندك ألم؟',
    ),
    L('slowing of everyday movements apart from pain', 'بطء الحركات اليومية بمعزل عن الألم'),
    both,
  ),
  associated(
    'movementStiff',
    L('Stiffness', 'التيبّس'),
    L(
      'Have your arms, legs or trunk felt unusually stiff?',
      'حسّيت بتيبّس غير معتاد بذراعيك أو رجولك أو جذعك؟',
    ),
    L('unusual stiffness in the limbs or trunk', 'تيبّس غير معتاد في الأطراف أو الجذع'),
    both,
  ),
  associated(
    'movementFine',
    L('Changes in fine movements', 'تغيّر الحركات الدقيقة'),
    L(
      'Have you noticed any change in your handwriting or in doing up buttons?',
      'لاحظت تغيّر بخطّك أو بطريقة تزرير ملابسك؟',
    ),
    L('a change in handwriting or fastening buttons', 'تغيّر الخط أو القدرة على تزرير الملابس'),
    both,
  ),
  associated(
    'movementFineDetail',
    L('What changed and when', 'طبيعة التغيّر وتوقيته'),
    L(
      'What changed and when did that start compared with the other symptoms?',
      'وش اللي تغيّر ومتى بدأ مقارنة بباقي الأعراض؟',
    ),
    L(
      'Fine movement changes and their timing were described as {}.',
      'تغيّرات الحركات الدقيقة وتوقيتها بحسب الإفادة {}.',
    ),
    { ...both, field: free, when: is('movementFine') },
  ),
  associated(
    'movementLimits',
    L('Power and sensation', 'القوة والإحساس'),
    L(
      'Where did you notice a change in strength or feeling, and how did it develop?',
      'وين لاحظت تغيّر القوة أو الإحساس؟ وكيف تطوّر؟',
    ),
    L(
      'Changes in strength or sensation were described as {}.',
      'تغيّرات القوة أو الإحساس بحسب الإفادة {}.',
    ),
    { ...both, ref: 'neuroTiming', field: free, when: possible('muscleLoss', 'senseLoss') },
  ),
  associated(
    'movementMedicine',
    L('Medicine timing this episode', 'توقيت الأدوية في هذه النوبة'),
    L(
      'How did these symptoms relate in time to starting, changing, missing or stopping any medicine?',
      'متى ظهرت هالأعراض بالنسبة لبدء أي دواء أو تغيير جرعته أو تفويتها أو إيقافه؟',
    ),
    L(
      'The timing of symptoms relative to medicines was described as {}.',
      'توقيت الأعراض بالنسبة للأدوية بحسب الإفادة {}.',
    ),
    { ...both, field: free },
  ),
  associated(
    'movementCare',
    L('Assessment and changes since', 'التقييم وما تلاه'),
    L(
      'Has anyone assessed this episode? What were you told, what have you tried and how have things changed?',
      'أحد قيّم هالمشكلة هالمرّة؟ وش قال لك ووش جرّبت وكيف تغيّرت الأعراض؟',
    ),
    L(
      'The account of assessment and subsequent course was {}.',
      'التقييم ومسار الأعراض بعده بحسب الإفادة {}.',
    ),
    { ...both, field: free },
  ),
]
