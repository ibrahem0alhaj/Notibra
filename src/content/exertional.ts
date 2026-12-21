import { L, type Symptom } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import { is, suddenLimbChange } from './sources.ts'

const limb = group('urgent', 'acuteLimb', 'critical', 'claudication')
const pain = group('pain', 'artery', 'important', 'claudication')
const leg = group('effort', 'artery', 'important', 'claudication')
const initial = group('urgent', 'heartNhs', 'critical', 'exercise')
const daily = group('function', 'activity', 'important', 'exercise')
const effort = group('effort', 'fatigue', 'important', 'exercise')
const recovery = group('recovery', 'fatigue', 'important', 'exercise')
const associated = group('associated', 'activity', 'important', 'exercise')
const history = group('history', 'limbReview')

// Common prompts still describe one episode. In particular, stopping distance
// and the first appearance of leg symptoms have different endpoints.
const also: Symptom[] = ['claudication']
const metres = number(0, 100000, 'm', 'متر')
const walking = { also, when: is('walkingLimit'), field: metres }
const legTrigger = { when: is('legEffort') }
const severity = number(0, 10, '/ 10', 'من ١٠')
const text = { field: free }
const both = { also, ...text }
const activityChanges: Symptom[] = [...also, 'functionalImpairment']
const exertionalChest: Symptom[] = [...also, 'heartburn']

export const limbChecks = [
  limb(
    'suddenLegPain',
    L('Sudden severe limb pain', 'ألم مفاجئ شديد في الطرف'),
    L('Has severe pain come on suddenly in a leg or foot?', 'جاك فجأة ألم شديد في رجلك أو قدمك؟'),
    L('sudden severe leg or foot pain', 'ألم شديد مفاجئ في الطرف السفلي أو القدم'),
  ),
  limb(
    'legCold',
    L('Suddenly cold limb', 'برودة مفاجئة في الطرف'),
    L('Has a leg or foot suddenly felt unusually cold?', 'حسّيت ببرودة غير معتادة فجأة في رجلك أو قدمك؟'),
    L('sudden unusual coldness in a leg or foot', 'برودة غير معتادة ومفاجئة في الطرف السفلي أو القدم'),
  ),
  limb(
    'legPale',
    L('Sudden pallor', 'شحوب مفاجئ'),
    L(
      'Has a leg or foot suddenly looked much paler than usual?',
      'لاحظت شحوب واضح ومفاجئ في لون رجلك أو قدمك؟',
    ),
    L('sudden pallor of a leg or foot', 'شحوب مفاجئ في الطرف السفلي أو القدم'),
  ),
  limb(
    'legNumb',
    L('Sudden loss of sensation', 'فقدان مفاجئ للإحساس'),
    L(
      'Have you suddenly lost some or all feeling in a leg or foot?',
      'فجأة خفّ أو راح الإحساس في رجلك أو قدمك؟',
    ),
    L(
      'a sudden reduction or loss of feeling in a leg or foot',
      'نقص أو فقدان مفاجئ للإحساس في الطرف السفلي أو القدم',
    ),
  ),
  limb(
    'legWeak',
    L('Sudden movement difficulty', 'صعوبة حركة مفاجئة'),
    L(
      'Has it suddenly become hard to move a leg, foot or toes?',
      'صار صعب عليك فجأة تحرّك رجلك أو قدمك أو أصابعها؟',
    ),
    L(
      'sudden difficulty moving a leg, foot or toes',
      'صعوبة مفاجئة في تحريك الطرف السفلي أو القدم أو أصابعها',
    ),
  ),
  limb(
    'limbChangeTime',
    L('Timing and side of sudden changes', 'توقيت التغيّر المفاجئ وجهته'),
    L(
      'Which side changed, when was it last as usual and what is still happening now?',
      'أي جهة تغيّرت ومتى كانت آخر مرة مثل المعتاد؟ وش اللي مستمر للحين؟',
    ),
    L(
      'The side, timing and course of sudden limb changes were described as {}.',
      'وصف جهة التغيّرات المفاجئة وتوقيتها ومسارها {}.',
    ),
    { ...text, when: suddenLimbChange },
  ),
  limb(
    'legRestPain',
    L('Pain at rest', 'ألم أثناء الراحة'),
    L(
      'Do you get pain in a leg or foot even at rest, apart from just after activity?',
      'يجيك ألم في رجلك أو قدمك وأنت مرتاح، حتى إذا ما بذلت مجهود قبلها؟',
    ),
    L(
      'leg or foot pain at rest apart from recent activity',
      'ألم في الطرف السفلي أو القدم أثناء الراحة دون مجهود سابق مباشرة',
    ),
    { ref: 'limbReview' },
  ),
  limb(
    'legWound',
    L('Non-healing wound', 'جرح لا يلتئم'),
    L(
      'Is there a sore or wound on a leg or foot that is not healing?',
      'فيه قرحة أو جرح في رجلك أو قدمك ما يلتئم؟',
    ),
    L('a non-healing leg or foot wound', 'جرح لا يلتئم في الطرف السفلي أو القدم'),
    { ref: 'limbReview' },
  ),
  limb(
    'legWoundHistory',
    L('Wound site and course', 'موضع الجرح ومساره'),
    L(
      'Where is it, how long has it been there and how has it changed?',
      'وين الجرح ومن متى وهو موجود وكيف تغيّر؟',
    ),
    L('The wound history was described as {}.', 'قصة الجرح حسب الإفادة {}.'),
    { ...text, when: is('legWound'), ref: 'limbReview', priority: 'important' },
  ),
]
export const exertional = [
  initial(
    'activityDrop',
    L('Abrupt loss of function', 'تراجع مفاجئ في القدرة على النشاط'),
    L('Did your ability to do everyday tasks drop suddenly?', 'تراجعت قدرتك على أعمالك اليومية فجأة؟'),
    L(
      'an abrupt reduction in ability to perform daily activities',
      'تراجع مفاجئ في القدرة على أداء الأعمال اليومية',
    ),
    { also: activityChanges, ref: 'dyspnoea' },
  ),
  initial(
    'dropDetails',
    L('Last usual activity', 'آخر نشاط بالمستوى المعتاد'),
    L(
      'When were you last able to do your usual tasks and what changed first?',
      'متى آخر مرة قدرت تسوي شغلك المعتاد ووش أول شي تغيّر؟',
    ),
    L(
      'The last usual activity and first change were described as {}.',
      'وصف آخر نشاط بالمستوى المعتاد وأول تغيّر {}.',
    ),
    { ...text, also: activityChanges, when: is('activityDrop'), ref: 'dyspnoea' },
  ),
  initial(
    'effortChest',
    L('Chest symptoms on activity', 'أعراض الصدر مع المجهود'),
    L(
      'With activity during this episode, have you felt pain, pressure or tightness in your chest?',
      'مع المجهود خلال هالفترة حسّيت بألم أو ضغط أو ضيق في صدرك؟',
    ),
    L('chest pain, pressure or tightness on activity', 'ألم أو ضغط أو ضيق في الصدر مع المجهود'),
    { also: exertionalChest, ref: 'stable' },
  ),
  initial(
    'effortChestChange',
    L('Chest symptoms with less effort', 'أعراض الصدر مع جهد أقل'),
    L(
      'Does it now take less activity to bring on those chest symptoms?',
      'صارت أعراض الصدر تجيك مع مجهود أقل من قبل؟',
    ),
    L('chest symptoms with less activity than before', 'أعراض صدرية مع جهد أقل من السابق'),
    { also: exertionalChest, when: is('effortChest'), ref: 'acute' },
  ),
  initial(
    'effortChestDetails',
    L('Last chest symptoms', 'آخر مرة ظهرت فيها أعراض الصدر'),
    L(
      'When was the last time, how long did it last and what effect did stopping have?',
      'متى آخر مرة وكم استمرّت الأعراض ووش صار لما وقفت المجهود؟',
    ),
    L('The account of the last exertional chest symptoms was {}.', 'وصف آخر أعراض صدرية مع المجهود {}.'),
    { ...text, also: exertionalChest, when: is('effortChest'), ref: 'acute', priority: 'important' },
  ),
  initial(
    'effortBlackout',
    L('Blackout during activity', 'فقدان الوعي أثناء المجهود'),
    L('Did you pass out while you were still exercising?', 'فقدت الوعي وأنت تبذل مجهود؟'),
    L('loss of consciousness during exertion', 'فقدان الوعي أثناء المجهود'),
    { also, ref: 'fainting' },
  ),
  initial(
    'dailyBreath',
    L('Breathlessness doing everyday tasks', 'ضيق النفس مع الأعمال اليومية'),
    L(
      'Have ordinary tasks like washing or dressing been making you short of breath?',
      'يضيق نفسك مع أعمالك العادية مثل الاستحمام أو لبس الملابس؟',
    ),
    L('breathlessness with everyday tasks', 'ضيق النفس مع الأعمال اليومية'),
    { also },
  ),
  initial(
    'moreBreath',
    L('More breathless than usual', 'ضيق النفس أكثر من المعتاد'),
    L('Are you more short of breath than usual?', 'ضيق النفس عندك أكثر من المعتاد؟'),
    L('more breathlessness than usual', 'ضيق نفس أكثر من المعتاد'),
    { also, ref: 'breathing' },
  ),

  pain(
    'legSideSymptoms',
    L('Affected side', 'الجهة المتأثرة'),
    L('Which side do you feel the leg symptoms on?', 'بأي جهة تحس بأعراض الرجل؟'),
    L('Reported side of lower limb symptoms — {}.', 'جهة أعراض الطرف السفلي حسب الإفادة — {}.'),
    {
      field: choice({
        left: L('left only', 'اليسرى فقط'),
        right: L('right only', 'اليمنى فقط'),
        both: L('both sides', 'الجهتان'),
      }),
      ref: 'legNhs',
    },
  ),
  pain(
    'legComparison',
    L('Difference between sides', 'الفرق بين الجهتين'),
    L('Which side is worse, or are they about the same?', 'أي جهة أشد أو تقريبًا مثل بعض؟'),
    L('Symptoms on the two sides were described as {}.', 'وصف الأعراض في الجهتين {}.'),
    {
      when: is('legSideSymptoms', 'both'),
      ref: 'legNhs',
      field: choice({
        left: L('worse on the left', 'أشد في اليسار'),
        right: L('worse on the right', 'أشد في اليمين'),
        same: L('similar', 'متقاربة'),
      }),
    },
  ),
  pain(
    'legSite',
    L('Exact site and spread', 'الموضع الدقيق والامتداد'),
    L(
      'Where exactly do symptoms start and spread on each side, for example the calf, thigh, buttock or foot?',
      'وين بالضبط تبدأ الأعراض ووين تمتد بكل جهة، مثل بطة الساق أو الفخذ أو الأرداف أو القدم؟',
    ),
    L(
      'The sites and spread of limb symptoms were described as {}.',
      'وصف مواضع أعراض الطرف السفلي وامتدادها {}.',
    ),
    {
      ...text,
      when: { op: 'any', terms: ['left', 'right', 'both'].map((side) => is('legSideSymptoms', side)) },
    },
  ),
  pain(
    'legQuality',
    L('Feeling in the limb', 'طبيعة الإحساس في الطرف'),
    L(
      'How does it feel, for example cramping, aching, burning, tiredness or something else?',
      'وش تحس بالضبط؟ شد أو وجع أو حرقان أو تعب أو شي ثاني؟',
    ),
    L('The limb symptoms were described as {}.', 'وصف أعراض الطرف السفلي {}.'),
    text,
  ),
  pain(
    'legPeak',
    L('Worst leg pain', 'أشد ألم في الرجل'),
    L(
      'From zero to ten, how bad was the leg pain at its worst?',
      'من صفر لعشرة كم وصل ألم الرجل في أسوأ وقت؟',
    ),
    L('Peak leg pain was {}/10.', 'أقصى شدة لألم الطرف السفلي {} من ١٠.'),
    { field: severity },
  ),
  pain(
    'legCurrent',
    L('Leg pain now', 'ألم الرجل الآن'),
    L(
      'How bad is the leg pain right now, from zero for no pain to ten for the worst?',
      'كم ألم الرجل الحين، من صفر بدون ألم لعشرة لأشد ألم؟',
    ),
    L('Current leg pain is {}/10.', 'شدة ألم الطرف السفلي الآن {} من ١٠.'),
    { field: severity },
  ),
  pain(
    'legNight',
    L('Pain at night', 'الألم ليلًا'),
    L('Does this resting pain wake you at night?', 'يصحّيك هالألم وقت الراحة من النوم بالليل؟'),
    L('waking at night with resting limb pain', 'الاستيقاظ ليلًا بألم الطرف أثناء الراحة'),
    { when: is('legRestPain') },
  ),
  pain(
    'legPosition',
    L('Position and resting pain', 'الوضعية والألم أثناء الراحة'),
    L(
      'What effect, if any, have you noticed from raising or lowering your foot?',
      'إذا سبق ورفعت قدمك أو نزّلتها، لاحظت أي فرق بالألم؟',
    ),
    L(
      'The effect of position on resting limb pain was described as {}.',
      'أثر الوضعية في ألم الطرف أثناء الراحة حسب الإفادة {}.',
    ),
    { ...text, when: is('legRestPain') },
  ),
  pain(
    'legSkin',
    L('Skin and foot changes', 'تغيّرات الجلد والقدم'),
    L(
      'What changes, if any, have you noticed in skin colour, hair or nails on your legs or feet?',
      'لاحظت أي تغيّر في لون الجلد أو الشعر أو الأظافر في رجولك أو قدميك؟ صفه لي.',
    ),
    L('The account of skin, hair or nail changes was {}.', 'وصف تغيّرات الجلد أو الشعر أو الأظافر {}.'),
    { ...text, ref: 'legNhs' },
  ),

  daily(
    'activityStart',
    L('Onset and course', 'البداية والتطور'),
    L(
      'When did you first notice this, what were you doing and how has it changed?',
      'متى أول مرة لاحظت المشكلة ووش كنت تسوي وكيف تغيّرت؟',
    ),
    L(
      'The onset, circumstances and course were described as {}.',
      'البداية والظروف والمسار حسب الإفادة {}.',
    ),
    { ...both, ref: 'fatigue' },
  ),
  daily(
    'activityBefore',
    L('Usual activities before onset', 'النشاط المعتاد قبل البداية'),
    L(
      'Before this started, what could you usually do and for how long?',
      'قبل ما تبدأ هالمشكلة وش كنت تقدر تسوي عادة ولأي مدة؟',
    ),
    L('Previous activity and endurance were described as {}.', 'النشاط والتحمّل سابقًا حسب الإفادة {}.'),
    both,
  ),
  daily(
    'activityNow',
    L('Current ability', 'القدرة الحالية'),
    L(
      'How much of the same activity can you manage now and for how long?',
      'كم تقدر تسوي من نفس النشاط الحين ولأي مدة؟',
    ),
    L('Current activity and endurance were described as {}.', 'النشاط والتحمّل حاليًا حسب الإفادة {}.'),
    both,
  ),
  daily(
    'activityLimit',
    L('What limits activity', 'ما يحدّ النشاط'),
    L(
      'What makes you slow down or stop first, if anything?',
      'وش أول شي يخليك تخفّف سرعتك أو توقف، إذا فيه؟',
    ),
    L('The account of what limits activity was {}.', 'وصف ما يحدّ النشاط {}.'),
    { ...both, ref: 'fatigue' },
  ),
  daily(
    'walkingLimit',
    L('Walking limited', 'محدودية المشي'),
    L(
      'Does this problem limit how far you can walk on level ground?',
      'هالمشكلة تحدّ من مسافة مشيك على أرض مستوية؟',
    ),
    L('limited walking distance on level ground', 'محدودية مسافة المشي على أرض مستوية'),
    { also },
  ),
  daily(
    'walkBefore',
    L('Previous distance to a stop', 'المسافة قبل التوقف سابقًا'),
    L(
      'Before this problem, about how many metres could you walk on level ground before needing to stop?',
      'قبل المشكلة تقريبًا كم متر كنت تمشي على أرض مستوية قبل ما تحتاج توقف؟',
    ),
    L(
      'Previous level walking distance before stopping was about {} m.',
      'مسافة المشي سابقًا على أرض مستوية قبل التوقف نحو {} متر.',
    ),
    walking,
  ),
  daily(
    'walkNow',
    L('Current distance to a stop', 'المسافة قبل التوقف حاليًا'),
    L(
      'At the same pace on level ground, about how many metres can you walk now before needing to stop?',
      'بنفس السرعة وعلى أرض مستوية، كم متر تقريبًا تقدر تمشي الحين قبل ما تحتاج توقف؟',
    ),
    L(
      'Current level walking distance before stopping is about {} m.',
      'مسافة المشي حاليًا على أرض مستوية قبل التوقف نحو {} متر.',
    ),
    walking,
  ),
  daily(
    'walkingContext',
    L('Pace and walking time', 'السرعة ومدة المشي'),
    L(
      'How fast do you walk and about how long can you walk at that pace?',
      'وش سرعة مشيك وكم تقدر تمشي من الوقت بهالسرعة؟',
    ),
    L('Walking pace and estimated time were described as {}.', 'وصف سرعة المشي والمدة التقريبية {}.'),
    { ...both, when: is('walkingLimit') },
  ),
  daily(
    'stairsLimit',
    L('Stair climbing limited', 'محدودية صعود الدرج'),
    L('Does this affect your ability to climb stairs?', 'هالمشكلة تأثر على قدرتك على طلوع الدرج؟'),
    L('difficulty climbing stairs due to this problem', 'صعوبة صعود الدرج مع هذه الشكوى'),
    { also },
  ),
  daily(
    'stairsChange',
    L('Steps before and now', 'عدد الدرجات سابقًا وحاليًا'),
    L(
      'How many steps could you climb without a break before, and how many now?',
      'كم درجة كنت تقدر تطلع بدون راحة قبل وكم الحين؟',
    ),
    L('Stair climbing before and now was described as {}.', 'وصف صعود الدرج سابقًا وحاليًا {}.'),
    { ...both, when: is('stairsLimit') },
  ),
  daily(
    'dailyImpact',
    L('Changes in daily life', 'التغيّر في الحياة اليومية'),
    L(
      'Which activities have you changed, stopped or needed help with, if any?',
      'وش الأنشطة اللي غيّرتها أو تركتها أو احتجت مساعدة فيها، إن وجدت؟',
    ),
    L('The impact on daily activities was described as {}.', 'الأثر في الأنشطة اليومية حسب الإفادة {}.'),
    both,
  ),

  leg(
    'legEffort',
    L('Leg symptoms on exertion', 'أعراض الرجل مع المجهود'),
    L('Does physical activity bring on the leg symptoms?', 'تجيك أعراض الرجل مع المجهود؟'),
    L('leg symptoms brought on by activity', 'أعراض في الطرف السفلي يثيرها المجهود'),
  ),
  leg(
    'legActivity',
    L('Triggering activity', 'النشاط المحفّز'),
    L(
      'What activity brings it on, and what difference do speed or hills make?',
      'وش النشاط اللي يسببها؟ وش الفرق إذا زدت السرعة أو مشيت في طلعة؟',
    ),
    L(
      'Activities and effort provoking limb symptoms were described as {}.',
      'الأنشطة والجهد المحفّز لأعراض الطرف حسب الإفادة {}.',
    ),
    { ...text, ...legTrigger },
  ),
  leg(
    'legWalking',
    L('Symptoms while walking', 'الأعراض أثناء المشي'),
    L('Do symptoms come on when walking on level ground?', 'تبدأ الأعراض إذا مشيت على أرض مستوية؟'),
    L('leg symptoms on walking on level ground', 'أعراض في الطرف السفلي مع المشي على أرض مستوية'),
    legTrigger,
  ),
  leg(
    'legDistance',
    L('Distance to first symptoms', 'المسافة حتى بدء الأعراض'),
    L(
      'Roughly how many metres do you walk on the flat before you first feel it, even if you keep going?',
      'تقريبًا بعد كم متر على أرض مستوية تبدأ تحس بالأعراض حتى لو كمّلت المشي؟',
    ),
    L(
      'Leg symptoms begin after about {} m of level walking.',
      'تبدأ أعراض الطرف السفلي بعد مشي نحو {} متر على أرض مستوية.',
    ),
    { when: is('legWalking'), field: metres },
  ),
  leg(
    'legRepeat',
    L('Consistency of walking threshold', 'ثبات مسافة بدء الأعراض'),
    L(
      'At the same pace, do symptoms usually start after about the same distance?',
      'بنفس السرعة تبدأ الأعراض عادة بعد نفس المسافة تقريبًا؟',
    ),
    L(
      'a consistent walking distance to onset at the same pace',
      'ثبات مسافة المشي حتى بدء الأعراض بنفس السرعة',
    ),
    { when: is('legWalking'), ref: 'limbReview' },
  ),
  leg(
    'legEarlier',
    L('Shorter distance to onset', 'مسافة أقصر حتى بدء الأعراض'),
    L(
      'Are symptoms starting after a shorter walk than before?',
      'صارت الأعراض تبدأ بعد مسافة مشي أقصر من قبل؟',
    ),
    L(
      'leg symptoms after a shorter walk than previously',
      'بدء أعراض الطرف بعد مسافة مشي أقصر من السابق',
    ),
    { when: is('legWalking') },
  ),
  leg(
    'legPattern',
    L('Frequency and duration', 'التكرار والمدة'),
    L(
      'How often does it happen and how long does each episode last?',
      'كل كم تجيك الأعراض وكم تستمر كل مرة؟',
    ),
    L(
      'Frequency and duration of leg symptoms were described as {}.',
      'تكرار أعراض الطرف ومدتها حسب الإفادة {}.',
    ),
    text,
  ),
  leg(
    'legRelief',
    L('Relief on stopping', 'التحسن عند التوقف'),
    L(
      'Do the leg symptoms ease when you stop the activity to rest?',
      'إذا وقفت النشاط وارتحت تخف أعراض الرجل؟',
    ),
    L('relief of exertional leg symptoms with rest', 'تحسّن أعراض الطرف المرتبطة بالمجهود عند الراحة'),
    legTrigger,
  ),
  leg(
    'legReliefTime',
    L('Time to relief', 'الوقت حتى التحسن'),
    L(
      'About how long after stopping do symptoms start to ease?',
      'تقريبًا كم يمر من الوقت بعد التوقف لين تبدأ الأعراض تخف؟',
    ),
    L(
      'Time to initial relief of leg symptoms with rest was {}.',
      'المدة حتى بدء تحسّن أعراض الطرف بالراحة {}.',
    ),
    { ...text, when: is('legRelief') },
  ),
  leg(
    'legSit',
    L('Need to sit down', 'الحاجة للجلوس'),
    L(
      'Is sitting down necessary for relief even after you stop the activity?',
      'حتى بعد ما توقف المجهود، تحتاج تجلس عشان تخف الأعراض؟',
    ),
    L('a need to sit for relief of leg symptoms', 'الحاجة للجلوس لتخفيف أعراض الطرف'),
    { when: is('legRelief') },
  ),
  leg(
    'legResume',
    L('Resuming activity', 'استئناف النشاط'),
    L(
      'After resting, can you start again and what happens if you do?',
      'بعد الراحة تقدر ترجع للنشاط؟ وإذا رجعت وش يصير؟',
    ),
    L(
      'The account of resuming activity after leg symptoms was {}.',
      'وصف استئناف النشاط بعد أعراض الطرف {}.',
    ),
    { ...text, ...legTrigger },
  ),
  leg(
    'legPersistent',
    L('Symptoms persisting after stopping', 'استمرار الأعراض بعد التوقف'),
    L(
      'How long do they persist and does anything else help?',
      'كم تستمر الأعراض ووش اللي يخفّفها إن وجد؟',
    ),
    L(
      'Persistent leg symptoms after stopping were described as {}.',
      'وصف استمرار أعراض الطرف بعد التوقف {}.',
    ),
    { ...text, when: is('legRelief', false) },
  ),

  effort(
    'effortPattern',
    L('Activity and timing', 'النشاط والتوقيت'),
    L(
      'What activity brings this on, how often and how soon after starting?',
      'وش النشاط اللي يسبب المشكلة وكم تتكرر وبعد كم من بدايته تظهر؟',
    ),
    L(
      'Triggering activity, frequency and timing were described as {}.',
      'النشاط المحفّز والتكرار والتوقيت حسب الإفادة {}.',
    ),
    text,
  ),
  effort(
    'effortEnergy',
    L('Lack of energy', 'نقص الطاقة'),
    L(
      'Is a lack of energy making it hard to start or keep going?',
      'تحس إن ما عندك طاقة عشان تبدأ النشاط أو تكمّله؟',
    ),
    L('lack of energy limiting activity', 'نقص طاقة يحدّ النشاط'),
  ),
  effort(
    'energySleep',
    L('Sleep and energy', 'النوم والطاقة'),
    L(
      'How have you been sleeping and what difference does sleep make to your energy?',
      'كيف نومك ووش أثر النوم على طاقتك؟',
    ),
    L('Sleep and its effect on energy were described as {}.', 'وصف النوم وأثره في الطاقة {}.'),
    { ...text, when: is('effortEnergy') },
  ),
  effort(
    'effortWeakness',
    L('Muscle weakness', 'ضعف العضلات'),
    L(
      'Do your muscles feel too weak for tasks you used to manage?',
      'تحس بضعف في عضلاتك يمنعك تسوي أشياء كنت تقدر عليها قبل؟',
    ),
    L('muscle weakness limiting previously possible activities', 'ضعف عضلي يحدّ أنشطة كانت ممكنة سابقًا'),
    { priority: 'critical' },
  ),
  effort(
    'weaknessDetails',
    L('Distribution and timing of weakness', 'توزيع الضعف وتوقيته'),
    L(
      'Where is the weakness, when did it begin and what movements are affected?',
      'وين الضعف ومتى بدأ وأي حركات تأثرت؟',
    ),
    L('The pattern of weakness was described as {}.', 'وصف نمط الضعف {}.'),
    { ...text, when: is('effortWeakness') },
  ),
  effort(
    'effortLeg',
    L('Leg symptoms limiting activity', 'أعراض الرجل التي تحدّ النشاط'),
    L(
      'Does pain, cramp or heaviness in your legs limit what you can do?',
      'يحدّك ألم أو شد أو ثقل في رجولك عن النشاط؟',
    ),
    L('leg pain, cramp or heaviness limiting activity', 'ألم أو شد أو ثقل في الطرف السفلي يحدّ النشاط'),
    { ref: 'artery' },
  ),
  effort(
    'effortLegDetails',
    L('Location and recovery of leg symptoms', 'موضع أعراض الرجل وتحسّنها'),
    L(
      'Where and on which side do you feel it, and what happens when you stop?',
      'وين تحس فيها وبأي جهة ووش يصير إذا وقفت؟',
    ),
    L(
      'Location, side and course of limiting leg symptoms were described as {}.',
      'موضع أعراض الطرف التي تحدّ النشاط وجهتها ومسارها حسب الإفادة {}.',
    ),
    { ...text, ref: 'artery', when: is('effortLeg') },
  ),
  recovery(
    'activityRest',
    L('Response to rest', 'الاستجابة للراحة'),
    L('When you pause to rest, do you feel any better?', 'إذا وقفت عشان ترتاح تحس بأي تحسّن؟'),
    L('improvement with a break from activity', 'تحسّن عند أخذ استراحة من النشاط'),
  ),
  recovery(
    'activityRestTime',
    L('Time to improvement', 'المدة حتى التحسّن'),
    L('How long after stopping do you start to feel better?', 'بعد كم من التوقف تبدأ تحس بتحسّن؟'),
    L('Time to initial improvement after stopping was {}.', 'المدة حتى بدء التحسّن بعد التوقف {}.'),
    { ...text, when: is('activityRest') },
  ),
  recovery(
    'activityRecovered',
    L('Return to usual state', 'العودة للحالة المعتادة'),
    L(
      'After activity, do you get completely back to how you felt before starting?',
      'بعد المجهود ترجع تمامًا لنفس حالتك قبل ما تبدأ؟',
    ),
    L('full return to the pre-activity state', 'العودة التامة للحالة قبل النشاط'),
  ),
  recovery(
    'activityRecoveryTime',
    L('Time to full recovery', 'المدة حتى التعافي الكامل'),
    L('How long does it take to feel back to usual?', 'كم ياخذ وقت لين ترجع مثل ما كنت؟'),
    L(
      'Reported time to full recovery after activity was {}.',
      'مدة التعافي الكامل بعد النشاط حسب الإفادة {}.',
    ),
    { ...text, when: is('activityRecovered') },
  ),
  recovery(
    'activityResidual',
    L('Remaining symptoms', 'الأعراض المتبقية'),
    L('What persists and for how long after activity?', 'وش اللي يستمر وكم مدته بعد المجهود؟'),
    L('Symptoms persisting after activity were described as {}.', 'وصف الأعراض المستمرة بعد النشاط {}.'),
    { ...text, when: is('activityRecovered', false) },
  ),
  recovery(
    'activityLater',
    L('Delayed worsening', 'تفاقم متأخر'),
    L(
      'Do you feel worse later, even after the activity is over?',
      'تحس إن حالتك تسوء بعد فترة من انتهاء المجهود؟',
    ),
    L('delayed worsening after activity', 'تفاقم متأخر بعد النشاط'),
  ),
  recovery(
    'laterTiming',
    L('Delay and duration', 'الفاصل الزمني والمدة'),
    L(
      'What gets worse, how long afterwards and for how long?',
      'وش اللي يزيد وبعد كم من المجهود وكم يستمر؟',
    ),
    L('Delayed symptoms and timing were described as {}.', 'وصف الأعراض المتأخرة وتوقيتها {}.'),
    { ...text, when: is('activityLater') },
  ),

  associated(
    'activityBreath',
    L('Breathlessness limiting activity', 'ضيق النفس الذي يحدّ النشاط'),
    L(
      'Has breathlessness made you slow down or stop during activity?',
      'ضيق النفس خلّاك تخفّف سرعتك أو توقف أثناء المجهود؟',
    ),
    L('breathlessness limiting activity', 'ضيق نفس يحدّ النشاط'),
    { also, ref: 'dyspnoea' },
  ),
  associated(
    'breathLevel',
    L('Activity at onset of breathlessness', 'النشاط عند بدء ضيق النفس'),
    L(
      'What level of activity brings it on, and what eases it?',
      'مع أي مقدار من المجهود يبدأ ضيق النفس ووش يخفّفه؟',
    ),
    L(
      'The threshold and relief of exertional breathlessness were described as {}.',
      'عتبة ضيق النفس مع المجهود وما يخففه حسب الإفادة {}.',
    ),
    { ...both, when: is('activityBreath'), ref: 'dyspnoea' },
  ),
  associated(
    'activitySwelling',
    L('Leg swelling in this period', 'تورّم الرجل في هذه الفترة'),
    L(
      'Have you noticed swelling in either leg or foot during this period?',
      'لاحظت تورّم بأي رجل أو قدم خلال هالفترة؟',
    ),
    L('leg or foot swelling during this period', 'تورّم في الطرف السفلي أو القدم خلال هذه الفترة'),
    { also, ref: 'oedemaNhs', priority: 'critical' },
  ),
  associated(
    'activitySwellingSide',
    L('Side and timing of swelling', 'جهة التورّم وتوقيته'),
    L(
      'Where is the swelling, on which side and when did you notice it?',
      'وين التورّم وبأي جهة ومتى لاحظته؟',
    ),
    L(
      'The location and timing of swelling were described as {}.',
      'موضع التورّم وتوقيته حسب الإفادة {}.',
    ),
    { ...both, when: is('activitySwelling'), ref: 'oedemaNhs' },
  ),
  associated(
    'swollenBreath',
    L('Breathlessness while swollen', 'ضيق النفس أثناء التورّم'),
    L('Did you feel short of breath while the swelling was present?', 'ضاق نفسك وقت ما كان فيه تورّم؟'),
    L('breathlessness while the leg or foot was swollen', 'ضيق نفس أثناء تورّم الطرف السفلي أو القدم'),
    { also, when: is('activitySwelling'), ref: 'oedemaNhs', priority: 'critical' },
  ),
  associated(
    'swollenChest',
    L('Chest symptoms while swollen', 'أعراض الصدر أثناء التورّم'),
    L(
      'While the swelling was present, did you have chest pain, tightness or heaviness?',
      'وقت ما كان فيه تورّم حسّيت بألم أو ضيق أو ثقل في صدرك؟',
    ),
    L(
      'chest pain, tightness or heaviness while the leg or foot was swollen',
      'ألم أو ضيق أو ثقل في الصدر أثناء تورّم الطرف السفلي أو القدم',
    ),
    { also, when: is('activitySwelling'), ref: 'oedemaNhs', priority: 'critical' },
  ),
  associated(
    'activityPalpitations',
    L('Palpitations with activity', 'الخفقان مع المجهود'),
    L(
      'Have you felt your heart race or flutter during activity?',
      'حسّيت بتسارع أو رفرفة في دقات قلبك مع المجهود؟',
    ),
    L('palpitations during activity', 'خفقان أثناء المجهود'),
    { ref: 'palpitations', priority: 'critical' },
  ),
  associated(
    'activityDizzy',
    L('Light-headedness on effort', 'الدوخة مع المجهود'),
    L('Do you feel light-headed with activity?', 'تحس بدوخة مع المجهود؟'),
    L('light-headedness on activity', 'دوخة مع المجهود'),
    { ref: 'heartNhs' },
  ),

  history(
    'legArteryHistory',
    L('Prior leg artery disease', 'تاريخ مرض شرايين الطرف السفلي'),
    L(
      'Has a clinician ever told you that an artery in your leg was narrowed or blocked?',
      'سبق قال لك طبيب إن عندك تضيق أو انسداد في شريان الرجل؟',
    ),
    L(
      'a previous diagnosis of narrowing or blockage of a leg artery',
      'تشخيص سابق بتضيّق أو انسداد شريان الطرف السفلي',
    ),
    { relevantTo: ['claudication', 'exercise'] },
  ),
  history(
    'legProcedures',
    L('Previous leg artery procedures', 'إجراءات سابقة لشرايين الطرف السفلي'),
    L(
      'What procedures, if any, have you had on those arteries, on which side and when?',
      'وش الإجراءات اللي صارت على هالشرايين إن وجدت، وبأي جهة ومتى؟',
    ),
    L(
      'The reported history of leg artery procedures was {}.',
      'قصة إجراءات شرايين الطرف السفلي حسب الإفادة {}.',
    ),
    { ...text, relevantTo: ['claudication', 'exercise'], when: is('legArteryHistory'), ref: 'legNhs' },
  ),
]
