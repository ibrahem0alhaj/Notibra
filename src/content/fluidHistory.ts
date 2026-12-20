import {
  oncologyPaths,
  fatiguePallorPaths,
  haemPaths,
  waterPaths,
  urinaryPaths,
  stoolPaths,
  emesisPaths,
  sleepPaths,
} from './catalog.ts'
import { L, type Predicate, type Symptom } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import { is, oneLeg } from './sources.ts'

const breathing = group('urgent', 'heartNhs', 'critical', 'orthopnoea')
const sleep = group('sleep', 'chronicHF', 'important', 'orthopnoea')
const associated = group('associated', 'breathing', 'critical', 'orthopnoea')
const initial = group('urgent', 'oedema', 'critical', 'oedema')
const distribution = group('distribution', 'oedema', 'important', 'oedema')
const course = group('course', 'oedema', 'important', 'oedema')
const history = group('history', 'oedema')

// Reuse a definition only when its meaning is identical. The two sleep branches
// are independent: waking short of breath does not establish a positional trigger.
const also: Symptom[] = ['dyspnoea']
const flat = { also, when: is('flat') }
const sleepOverlap: Symptom[] = [...also, ...sleepPaths]
const waking = { also: sleepOverlap, when: is('wake') }
const side = choice({
  left: L('left only', 'اليسرى فقط'),
  right: L('right only', 'اليمنى فقط'),
  both: L('both sides', 'الجهتان'),
  neither: L('neither side', 'لا تورّم في أي جهة'),
})
const affected = (key: string): Predicate => ({
  op: 'any',
  terms: [is(key, 'left'), is(key, 'right'), is(key, 'both')],
})
const relevantTo: Symptom[] = ['orthopnoea', 'oedema', 'dyspnoea', 'sputum', 'haemoptysis', 'pleuritic']

export const oedemaInitial = [
  initial(
    'oedemaBreath',
    L('Breathlessness with swelling', 'ضيق النفس مع التورّم'),
    L(
      'Have you felt short of breath while the swelling was present?',
      'جاك ضيق نفس وقت ما كان عندك التورّم؟',
    ),
    L('breathlessness while swelling was present', 'ضيق نفس أثناء وجود التورّم'),
    { ref: 'oedemaNhs' },
  ),
  initial(
    'oedemaBreathPattern',
    L('Breathing pattern during swelling', 'نمط ضيق النفس مع التورّم'),
    L(
      'When does it happen, for example with activity, lying flat or waking from sleep? Is it still happening?',
      'متى يجيك، مثلًا مع المجهود أو إذا انسدحت أو يصحّيك من النوم؟ وهل باقي للحين؟',
    ),
    L('Breathing symptoms during swelling were described as {}.', 'وصف أعراض التنفس وقت التورّم {}.'),
    { field: free, when: is('oedemaBreath'), priority: 'important' },
  ),
  initial(
    'oedemaChest',
    L('Chest symptoms with swelling', 'أعراض الصدر مع التورّم'),
    L(
      'With the swelling, have you felt pain, tightness or heaviness in your chest?',
      'حسّيت بألم أو ضيق أو ثقل في صدرك مع التورّم؟',
    ),
    L('chest pain, tightness or heaviness with swelling', 'ألم أو ضيق أو ثقل بالصدر مع التورّم'),
    { ref: 'oedemaNhs' },
  ),
  initial(
    'oedemaNow',
    L('Swelling now', 'التورّم الآن'),
    L('Is there any swelling right now?', 'فيه تورّم الحين؟'),
    L('swelling at present', 'تورّم حاليًا'),
    { also: ['weightGain'] },
  ),
  initial(
    'oedemaSudden',
    L('Sudden onset of swelling', 'بداية مفاجئة للتورّم'),
    L('Did the swelling appear suddenly?', 'ظهر التورّم فجأة؟'),
    L('sudden onset of swelling', 'ظهور التورّم فجأة'),
  ),
  initial(
    'oedemaSevere',
    L('Severe swelling', 'تورّم شديد'),
    L('Has the swelling been severe?', 'وصل التورّم لدرجة شديدة؟'),
    L('severe swelling', 'تورّم شديد'),
    { ref: 'oedemaNhs' },
  ),
  initial(
    'oedemaPain',
    L('Pain in the swollen area', 'ألم في موضع التورّم'),
    L('Has the swollen area been painful?', 'المكان المتورّم يؤلمك؟'),
    L('pain at the site of swelling', 'ألم في موضع التورّم'),
    { ref: 'oedemaNhs' },
  ),
  initial(
    'oedemaPainDetails',
    L('Site and severity of pain', 'موضع الألم وشدته'),
    L('Where does it hurt most and how bad is the pain?', 'وين يوجعك أكثر شي وكيف شدة الألم؟'),
    L('The site and severity of pain were described as {}.', 'موضع الألم وشدته حسب الإفادة {}.'),
    { when: is('oedemaPain'), field: free, priority: 'important' },
  ),
  initial(
    'oedemaHot',
    L('Redness or heat', 'احمرار أو سخونة'),
    L(
      'Have you noticed redness or unusual warmth over the swelling?',
      'لاحظت احمرار أو سخونة غير معتادة بمكان التورّم؟',
    ),
    L('redness or warmth over the swelling', 'احمرار أو سخونة في موضع التورّم'),
    { ref: 'oedemaNhs' },
  ),
  initial(
    'oedemaFever',
    L('Fever with swelling', 'حمى مع التورّم'),
    L('Have you had a fever with the swelling?', 'جاتك حرارة مع التورّم؟'),
    L('fever with swelling', 'حمى مع التورّم'),
  ),
]

export const fluidHistory = [
  breathing(
    'pinkFroth',
    L('Pink frothy sputum', 'بلغم وردي رغوي'),
    L(
      'Have you coughed up pink, frothy phlegm during this episode?',
      'طلع معك بلغم وردي فيه رغوة مع هالنوبة؟',
    ),
    L('pink frothy sputum during the episode', 'بلغم وردي رغوي أثناء النوبة'),
    { also: [...also, 'sputum', 'haemoptysis'] },
  ),
  breathing(
    'colourChange',
    L('Marked colour change', 'تغيّر واضح في اللون'),
    L(
      'Are your lips or skin turning very pale, blue or grey now?',
      'هل لون الشفايف أو الجلد يتغيّر الآن لشحوب شديد أو زرقة أو لون رمادي؟',
    ),
    L(
      'a current change to very pale, blue or grey lips or skin',
      'شحوب شديد أو زرقة أو لون رمادي ظهر حاليًا في الشفتين أو الجلد',
    ),
    { also, ref: 'breathing' },
  ),
  breathing(
    'suddenGain',
    L('Sudden weight gain', 'زيادة مفاجئة في الوزن'),
    L(
      'Have you noticed a sudden increase in weight with this problem?',
      'لاحظت زيادة مفاجئة في وزنك مع هالمشكلة؟',
    ),
    L('sudden weight gain during this illness', 'زيادة مفاجئة في الوزن مع الشكوى'),
    { also: [...also, 'oedema', 'weightGain'] },
  ),
  breathing(
    'gainDetails',
    L('Amount and interval', 'مقدار الزيادة ومدتها'),
    L(
      'About how much did you gain, in what units and over how long?',
      'تقريبًا كم زاد وزنك وبأي وحدة وخلال كم من الوقت؟',
    ),
    L('The reported weight change and interval were {}.', 'مقدار تغيّر الوزن ومدته حسب الإفادة {}.'),
    { also: [...also, 'oedema'], when: is('suddenGain'), field: free, priority: 'important' },
  ),
  group('respiratory', 'heartNhs', 'critical', 'orthopnoea')(
    'flatWorse',
    L('New or worsening symptoms lying flat', 'ضيق جديد أو متزايد عند الاستلقاء'),
    L(
      'Is this trouble breathing when you lie down new or getting worse?',
      'ضيق النفس إذا انسدحت جديد عليك أو قاعد يزيد؟',
    ),
    L('new or worsening breathlessness when lying flat', 'ضيق نفس جديد أو متفاقم عند الاستلقاء'),
    { ...flat, also: sleepOverlap },
  ),
  sleep(
    'sleepPosition',
    L('Usual sleeping position', 'وضعية النوم المعتادة'),
    L(
      'What position do you usually sleep in, and has that changed?',
      'وش وضعية نومك المعتادة؟ وهل تغيّرت؟',
    ),
    L('The account of sleeping position was {}.', 'وضعية النوم حسب الإفادة {}.'),
    { field: free, ref: 'sleepSupport', also: sleepPaths },
  ),
  sleep(
    'flatDelay',
    L('Time from lying down', 'المدة بعد الاستلقاء'),
    L(
      'How soon after you lie flat does breathing get harder?',
      'إذا انسدحت، كم يمرّ من الوقت لين يبدأ يضيق نفسك؟',
    ),
    L(
      'The interval from lying flat to breathing difficulty was {}.',
      'المدة من الاستلقاء إلى بدء ضيق النفس {}.',
    ),
    { ...flat, field: free },
  ),
  sleep(
    'sitRelief',
    L('Relief on sitting up', 'التحسن بالجلوس'),
    L(
      'When this happens while lying flat, does sitting up help?',
      'إذا ضاق نفسك وأنت منسدح، يخف إذا جلست؟',
    ),
    L(
      'relief of positional breathlessness on sitting up',
      'تحسّن ضيق النفس المرتبط بالاستلقاء عند الجلوس',
    ),
    flat,
  ),
  sleep(
    'sitDelay',
    L('Time to relief upright', 'المدة حتى التحسن بالجلوس'),
    L(
      'How long after sitting up does your breathing start to ease?',
      'بعد ما تجلس، كم ياخذ وقت لين يبدأ نفسك يتحسّن؟',
    ),
    L('Breathing began to ease after sitting up for {}.', 'بدأ ضيق النفس يخف بعد الجلوس لمدة {}.'),
    { also, when: is('sitRelief'), field: free },
  ),
  sleep(
    'usualPillows',
    L('Previous pillow count for breathing', 'عدد الوسائد سابقًا لتسهيل التنفس'),
    L(
      'Before this episode, how many pillows did you need to breathe comfortably?',
      'قبل هالنوبة، كم مخدة كنت تحتاج عشان تتنفس براحة؟',
    ),
    L('The previous pillow count for breathing comfort was {}.', 'عدد الوسائد سابقًا لتسهيل التنفس {}.'),
    { when: is('flat'), field: number(0, 30, 'pillows', 'وسادة'), ref: 'sleepSupport' },
  ),
  sleep(
    'sleepUpright',
    L('Need to sleep upright', 'الحاجة للنوم جالسًا'),
    L(
      'Have you had to sleep sitting up because of your breathing?',
      'اضطرّيت تنام وأنت جالس عشان تقدر تتنفس؟',
    ),
    L('needing to sleep sitting up because of breathlessness', 'الحاجة إلى النوم جلوسًا بسبب ضيق النفس'),
    { when: is('flat') },
  ),
  sleep(
    'raisedBed',
    L('Raising the head of the bed', 'رفع رأس السرير'),
    L('Have you raised the head of the bed to help you breathe?', 'رفعت رأس السرير عشان تتنفس براحة؟'),
    L('raising the head of the bed to breathe more easily', 'رفع رأس السرير لتسهيل التنفس'),
    { when: is('flat'), ref: 'sleepSupport' },
  ),
  sleep(
    'wakeDelay',
    L('Time asleep before waking', 'مدة النوم قبل الاستيقاظ'),
    L(
      'Roughly how long have you been asleep when breathlessness wakes you?',
      'تقريبًا كم تكون نمت قبل ما يصحّيك ضيق النفس؟',
    ),
    L(
      'Reported time asleep before waking breathless was {}.',
      'مدة النوم قبل الاستيقاظ على ضيق النفس حسب الإفادة {}.',
    ),
    { ...waking, field: free },
  ),
  sleep(
    'wakeFrequency',
    L('Frequency of breathless awakenings', 'تكرار الاستيقاظ بسبب ضيق النفس'),
    L(
      'How often does breathlessness wake you, and when was the last time?',
      'كم مرة يصحّيك ضيق النفس ومتى كانت آخر مرة؟',
    ),
    L(
      'The pattern of waking breathless was described as {}.',
      'نمط الاستيقاظ بسبب ضيق النفس حسب الإفادة {}.',
    ),
    { ...waking, field: free },
  ),
  sleep(
    'wakeGasping',
    L('Gasping on waking', 'اللهاث عند الاستيقاظ'),
    L(
      'When you woke short of breath, were you gasping for air?',
      'يوم صحيت على ضيق النفس، كنت تلهث وتحاول تاخذ نفس؟',
    ),
    L('gasping for air on waking', 'لهاث عند الاستيقاظ'),
    { also: sleepPaths, when: is('wake'), ref: 'breathing', priority: 'critical' },
  ),
  sleep(
    'wakeRelief',
    L('Sitting up after waking', 'الجلوس بعد الاستيقاظ'),
    L('After you wake short of breath, does sitting up ease it?', 'إذا صحيت على ضيق نفس، يخف إذا جلست؟'),
    L('relief on sitting up after waking breathless', 'تحسّن بالجلوس بعد الاستيقاظ على ضيق النفس'),
    waking,
  ),
  sleep(
    'wakeRecovery',
    L('Recovery after waking', 'التحسن بعد الاستيقاظ'),
    L(
      'After waking, how long do you sit up before you can breathe comfortably again?',
      'بعد ما تصحى، كم تجلس لين يرجع نفسك مريح؟',
    ),
    L(
      'After waking, comfortable breathing returned after sitting up for {}.',
      'بعد الاستيقاظ عاد التنفس مريحًا بعد الجلوس لمدة {}.',
    ),
    { also: waking.also, when: is('wakeRelief'), field: free },
  ),
  group('associated', 'chronicHF', 'important', 'orthopnoea')(
    'nightCough',
    L('Night cough', 'السعال الليلي'),
    L('Does this cough also happen at night?', 'هل تجيك هالكحة في الليل؟'),
    L('cough at night', 'سعال ليلي'),
    { when: is('cough') },
  ),
  sleep(
    'sleepImpact',
    L('Effect on sleep', 'الأثر على النوم'),
    L(
      'How, if at all, has your breathing affected your sleep or where you sleep?',
      'هل تغيّر نومك أو مكان نومك بسبب التنفس؟ كيف؟',
    ),
    L('The effect on sleep was described as {}.', 'الأثر على النوم حسب الإفادة {}.'),
    { field: free },
  ),
  associated(
    'singleLeg',
    L('Swelling limited to one leg', 'تورّم في ساق واحدة فقط'),
    L('Has the swelling been in just one leg?', 'التورّم في ساق وحدة بس؟'),
    L('swelling confined to one leg', 'تورّم يقتصر على ساق واحدة'),
    { also, when: is('swelling') },
  ),
  distribution(
    'legSide',
    L('Feet, ankles and legs', 'القدمان والكاحلان والساقان'),
    L(
      'Which foot, ankle or leg has been swollen, if either?',
      'التورّم في القدم أو الكاحل أو الساق بأي جهة، إذا فيه؟',
    ),
    L('Reported lower limb swelling — {}.', 'توزّع التورّم في الطرفين السفليين حسب الإفادة — {}.'),
    { field: side, ref: 'peripheral', priority: 'critical' },
  ),
  distribution(
    'legTender',
    L('Tenderness in the swollen leg', 'الإيلام في الساق المتورّمة'),
    L(
      'Have you noticed soreness when the swollen leg is touched?',
      'لاحظت إن الساق المتورّمة توجعك إذا أحد لمسها؟',
    ),
    L('tenderness to touch in the swollen leg', 'ألم عند لمس الساق المتورّمة'),
    { when: oneLeg, priority: 'critical' },
  ),
  distribution(
    'legUnexplained',
    L('Unexplained one-sided swelling', 'تورّم بجهة واحدة دون سبب معروف'),
    L('Is the reason for this one-sided swelling unclear to you?', 'سبب التورّم بهالجهة غير واضح لك؟'),
    L('uncertainty about the cause of one-sided swelling', 'عدم وضوح سبب التورّم في جهة واحدة'),
    { when: oneLeg, priority: 'critical', ref: 'oedemaNhs' },
  ),
  distribution(
    'legDifference',
    L('Comparison between legs', 'المقارنة بين الساقين'),
    L(
      'Is one side more swollen, or are they about the same?',
      'جهة متورّمة أكثر من الثانية أو تقريبًا مثل بعض؟',
    ),
    L('Swelling of both lower limbs was described as {}.', 'وُصف تورّم الطرفين السفليين بأنه {}.'),
    {
      when: is('legSide', 'both'),
      field: choice({
        equal: L('similar on both sides', 'متقارب في الجهتين'),
        left: L('greater on the left', 'أشد في الجهة اليسرى'),
        right: L('greater on the right', 'أشد في الجهة اليمنى'),
      }),
    },
  ),
  distribution(
    'legExtent',
    L('Extent up the leg', 'امتداد التورّم في الساق'),
    L(
      'Which parts are swollen and how far up does it go on each affected side?',
      'أي أجزاء متورّمة ولوين يوصل التورّم في كل جهة؟',
    ),
    L('The lower limb distribution was described as {}.', 'وصف امتداد التورّم في الأطراف السفلية {}.'),
    { when: affected('legSide'), field: free },
  ),
  distribution(
    'armSide',
    L('Hands and arms', 'اليدان والذراعان'),
    L('Which hand or arm has been swollen, if either?', 'التورّم في اليد أو الذراع بأي جهة، إذا فيه؟'),
    L('Reported upper limb swelling — {}.', 'توزّع التورّم في الطرفين العلويين حسب الإفادة — {}.'),
    { field: side },
  ),
  distribution(
    'armExtent',
    L('Extent in the arm', 'امتداد التورّم في الذراع'),
    L(
      'Where in each affected hand or arm have you noticed swelling?',
      'وين بالضبط لاحظت التورّم في اليد أو الذراع بكل جهة متأثرة؟',
    ),
    L('The upper limb distribution was described as {}.', 'وصف امتداد التورّم في الأطراف العلوية {}.'),
    { when: affected('armSide'), field: free },
  ),
  distribution(
    'extraSwelling',
    L('Swelling elsewhere', 'تورّم في مناطق أخرى'),
    L(
      'Have you noticed swelling elsewhere too, such as the face or abdomen?',
      'لاحظت تورّم بمكان ثاني مثل الوجه أو البطن؟',
    ),
    L('swelling beyond the limbs', 'تورّم في مناطق غير الأطراف'),
    { ref: 'oedemaNhs', priority: 'critical' },
  ),
  distribution(
    'extraSites',
    L('Other sites and spread', 'المواضع الأخرى والانتشار'),
    L('Where else, and how has the swelling spread?', 'وين بعد؟ وكيف انتشر التورّم؟'),
    L('Other sites and spread were described as {}.', 'المواضع الأخرى وانتشار التورّم حسب الإفادة {}.'),
    { when: is('extraSwelling'), field: free },
  ),
  distribution(
    'skinChanges',
    L('Skin changes', 'تغيّرات الجلد'),
    L(
      'Have you noticed tight skin, colour changes or marks left by socks or clothing? Please describe.',
      'لاحظت شدّ بالجلد أو تغيّر لونه أو آثار من الشراب أو الملابس؟ صف لي اللي لاحظته.',
    ),
    L('The account of skin changes was {}.', 'وصف التغيّرات الجلدية حسب الإفادة {}.'),
    { field: free, ref: 'oedemaNhs' },
  ),
  course(
    'oedemaStart',
    L('First appearance', 'بداية التورّم'),
    L('When and where did you first notice the swelling?', 'متى ووين لاحظت التورّم أول مرة؟'),
    L('The onset and initial site were described as {}.', 'بداية التورّم وموضعه الأول حسب الإفادة {}.'),
    { field: free },
  ),
  course(
    'oedemaCourse',
    L('Progression', 'تطوّر التورّم'),
    L('How has the swelling changed since it began?', 'كيف تغيّر التورّم من يوم بدأ؟'),
    L('The swelling has been {}.', 'مسار التورّم {}.'),
    {
      field: choice({
        worse: L('getting worse', 'في ازدياد'),
        same: L('unchanged', 'ثابت'),
        better: L('improving', 'في تحسّن'),
        variable: L('fluctuating', 'متقلّب'),
      }),
    },
  ),
  course(
    'oedemaIntervals',
    L('Periods without swelling', 'فترات اختفاء التورّم'),
    L('Does the swelling go away completely between episodes?', 'هل يختفي التورّم تمامًا بين المرات؟'),
    L('intervals when swelling disappears completely', 'فترات يختفي فيها التورّم تمامًا'),
    { when: is('oedemaCourse', 'variable') },
  ),
  course(
    'oedemaFrequency',
    L('Recurrence and episode length', 'التكرار ومدة كل نوبة'),
    L('How often does it return and how long does it last each time?', 'كل كم يرجع وكم يستمر كل مرة؟'),
    L(
      'The frequency and length of swelling episodes were described as {}.',
      'تكرار نوبات التورّم ومدتها حسب الإفادة {}.',
    ),
    { when: is('oedemaIntervals'), field: free },
  ),
  course(
    'dailyPattern',
    L('Morning and evening pattern', 'النمط صباحًا ومساءً'),
    L(
      'How does the swelling compare on waking and at the end of the day?',
      'كيف يكون التورّم أول ما تصحى مقارنة بآخر اليوم؟',
    ),
    L('The daily pattern of swelling was described as {}.', 'نمط التورّم خلال اليوم حسب الإفادة {}.'),
    { field: free },
  ),
  course(
    'dependent',
    L('Prolonged standing', 'الوقوف لفترة طويلة'),
    L(
      'Does the swelling in your legs or feet get worse after standing for a long time?',
      'يزيد تورّم الساق أو القدم إذا وقفت فترة طويلة؟',
    ),
    L(
      'increased lower limb swelling with prolonged standing',
      'زيادة تورّم الأطراف السفلية مع طول الوقوف',
    ),
    { when: affected('legSide'), ref: 'peripheral' },
  ),
  course(
    'elevation',
    L('Effect of elevation', 'أثر رفع الطرف'),
    L(
      'If you have raised the swollen limb, what difference did it make?',
      'إذا سبق ورفعت الطرف المتورّم، وش لاحظت على التورّم؟',
    ),
    L('The reported effect of raising the limb was {}.', 'أثر رفع الطرف حسب الإفادة {}.'),
    { field: free, ref: 'oedemaNhs' },
  ),
  course(
    'limbInjury',
    L('Preceding injury', 'إصابة سابقة للتورّم'),
    L(
      'Was there an injury to this area before the swelling started?',
      'صار لك إصابة بهالمكان قبل ما يبدأ التورّم؟',
    ),
    L('injury to the area before swelling began', 'إصابة في الموضع قبل بدء التورّم'),
  ),
  course(
    'injuryTiming',
    L('Injury and timing', 'نوع الإصابة وتوقيتها'),
    L(
      'What happened and how long afterwards did the swelling begin?',
      'وش صار وكم مرّ من الوقت بعدها لين بدأ التورّم؟',
    ),
    L(
      'The injury and interval to swelling were described as {}.',
      'وصف الإصابة والفترة حتى ظهور التورّم {}.',
    ),
    { when: is('limbInjury'), field: free },
  ),
  course(
    'limbProcedure',
    L('Surgery or radiotherapy in the area', 'جراحة أو علاج إشعاعي في المنطقة'),
    L(
      'Have you had surgery or radiation treatment in the affected area?',
      'سبق وسويت عملية أو أخذت علاج إشعاعي في المنطقة المتورّمة؟',
    ),
    L(
      'previous surgery or radiotherapy in the affected area',
      'جراحة أو علاج إشعاعي سابق في المنطقة المتأثرة',
    ),
    { ref: 'peripheral' },
  ),
  course(
    'medicineTiming',
    L('Medicines around onset', 'الأدوية وقت البداية'),
    L(
      'Which medicines, if any, were started or changed just before the swelling, including blood pressure medicines, hormones or pain relievers?',
      'وش الأدوية اللي بدأت فيها أو تغيّرت قبل التورّم مباشرة، إن وجدت؟ مثل أدوية الضغط أو الهرمونات أو المسكّنات.',
    ),
    L(
      'Medication changes around onset of swelling were described as {}.',
      'تغيّرات الأدوية وقت ظهور التورّم حسب الإفادة {}.',
    ),
    { field: free, ref: 'peripheral' },
  ),
  history(
    'sleepApnoea',
    L('Sleep apnoea history', 'تاريخ انقطاع النفس أثناء النوم'),
    L(
      'Has a clinician ever told you that you have sleep apnoea?',
      'سبق قال لك طبيب إن عندك انقطاع نفس أثناء النوم؟',
    ),
    L('a history of sleep apnoea', 'تاريخ مرضي لانقطاع النفس أثناء النوم'),
    { relevantTo: ['orthopnoea', 'dyspnoea', ...sleepPaths], ref: 'chronicHF' },
  ),
  history(
    'kidneyDisease',
    L('Kidney disease', 'أمراض الكلى'),
    L('Has a clinician ever diagnosed you with kidney disease?', 'سبق شخّص لك طبيب مرض في الكلى؟'),
    L('a history of kidney disease', 'تاريخ مرضي لأمراض الكلى'),
    {
      relevantTo: [
        'orthopnoea',
        'oedema',
        'weightGain',
        'claudication',
        'exercise',
        ...emesisPaths,
        ...urinaryPaths,
        ...waterPaths,
        ...haemPaths,
        ...fatiguePallorPaths,
      ],
    },
  ),
  history(
    'liverDisease',
    L('Liver disease', 'أمراض الكبد'),
    L('Has a clinician ever diagnosed you with liver disease?', 'سبق شخّص لك طبيب مرض في الكبد؟'),
    L('a history of liver disease', 'تاريخ مرضي لأمراض الكبد'),
    {
      relevantTo: [
        'oedema',
        'jaundice',
        ...emesisPaths,
        'haematemesis',
        ...stoolPaths,
        ...haemPaths,
        ...fatiguePallorPaths,
      ],
    },
  ),
  history(
    'activeCancer',
    L('Active cancer', 'سرطان نشط'),
    L(
      'Do you currently have cancer or receive treatment for it?',
      'هل عندك حاليًا مرض سرطاني أو تتلقى علاج له؟',
    ),
    L('current cancer or cancer treatment', 'مرض سرطاني حالي أو علاج له'),
    { relevantTo: [...relevantTo, 'backPain', ...oncologyPaths], ref: 'peripheral' },
  ),
]
