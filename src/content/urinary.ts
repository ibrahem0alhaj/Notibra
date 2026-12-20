import { L, type Question } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import { urinaryPaths, waterPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

const initial = group('urgent', 'urinaryAdvice', 'critical', 'dysuria')
const history = group('urinary', 'dysuriaHistory', 'important', 'dysuria')
const related = group('associated', 'renalAssessment', 'important', 'dysuria')
const background = group('history', 'dysuriaHistory')
const text = { field: free }
const shared = { relevantTo: urinaryPaths }
const eachEpisode = (q: Question): Question =>
  q.scope === 'encounter'
    ? q
    : { ...q, also: [...urinaryPaths.filter((path) => path !== q.symptom), ...(q.also ?? [])] }

// Selecting a concern never answers any of these questions, including the index symptom.
export const urinaryChecks = [
  initial(
    'voidPain',
    L('Pain or burning', 'ألم أو حرقة'),
    L('This time, has it hurt or burned when you pass urine?', 'هالمرّة، حسّيت بألم أو حرقة وأنت تتبوّل؟'),
    L('pain or burning on urination during this episode', 'ألم أو حرقة عند التبوّل خلال النوبة'),
  ),
  initial(
    'voidFrequency',
    L('More frequent urination', 'زيادة عدد مرات التبوّل'),
    L(
      'During this episode, have you passed urine more often than usual?',
      'خلال هالفترة، صرت تتبوّل مرات أكثر من عادتك؟',
    ),
    L('more frequent urination than usual', 'زيادة عدد مرات التبوّل عن المعتاد'),
    { ref: 'bladderHistory', also: [...waterPaths, 'weightLoss'] },
  ),
  initial(
    'voidUrgency',
    L('Sudden urge hard to defer', 'إلحاح مفاجئ يصعب تأجيله'),
    L(
      'This time, have you suddenly needed to pee so badly it was hard to wait?',
      'هالمرّة، تجيك فجأة رغبة قوية في التبوّل ويصعب عليك تصبر؟',
    ),
    L('sudden urges to urinate that were difficult to defer', 'إلحاح بولي مفاجئ يصعب تأجيله'),
  ),
  initial(
    'urinaryOngoing',
    L('Symptoms still present', 'استمرار الأعراض'),
    L('Are any of these urinary symptoms still present?', 'باقي عندك أيّ من هالأعراض البولية؟'),
    L('ongoing urinary symptoms', 'استمرار الأعراض البولية'),
  ),
  initial(
    'possibleUrineBlood',
    L('Possible blood in urine', 'احتمال وجود دم في البول'),
    L(
      'Have you seen what looked like blood in your urine this time, even once?',
      'شفت شي يشبه الدم في البول هالمرّة، حتى لو مرّة وحدة؟',
    ),
    L(
      'possible visible blood in the urine during this episode',
      'رؤية ما يشبه الدم في البول خلال النوبة',
    ),
    { also: ['bleeding'] },
  ),
  initial(
    'flankPain',
    L('Back or side below ribs', 'الظهر أو الخاصرة أسفل الأضلاع'),
    L(
      'During this episode, have you had pain in your back or side just below the ribs?',
      'خلال هالفترة، حسّيت بألم في ظهرك أو جنبك تحت الأضلاع مباشرة؟',
    ),
    L(
      'back or side pain below the ribs during this episode',
      'ألم في الظهر أو الخاصرة أسفل الأضلاع خلال النوبة',
    ),
  ),
  initial(
    'catheterDuring',
    L('Catheter during episode · ask privately', 'قسطرة أثناء النوبة · يُسأل على انفراد'),
    L(
      'In private, if comfortable, was a tube draining urine from your bladder at any point during this episode?',
      'على انفراد وإذا يناسبك، كان فيه أنبوب يصرّف البول من المثانة في أي وقت خلال هالفترة؟',
    ),
    L('urinary catheter use during this episode', 'استعمال قسطرة بولية خلال النوبة'),
  ),
].map(eachEpisode)

export const urinaryHistory = [
  history(
    'urinaryStart',
    L('Onset of this episode', 'بداية هذه النوبة'),
    L('When did you first notice the urinary symptoms this time?', 'متى بدأت معك أعراض التبوّل هالمرّة؟'),
    L('The urinary symptoms began {}.', 'بدأت الأعراض البولية {}.'),
    text,
  ),
  history(
    'urinaryLast',
    L('Last symptoms', 'آخر ظهور للأعراض'),
    L('When did you last notice them and how did they settle?', 'متى آخر مرّة حسّيت فيها وكيف خفّت؟'),
    L(
      'The last symptoms and their course were described as {}.',
      'وُصف آخر ظهور للأعراض ومسارها كما يلي {}.',
    ),
    { ...text, when: is('urinaryOngoing', false) },
  ),
  history(
    'urinaryCourse',
    L('Sequence and course', 'تسلسل الأعراض ومسارها'),
    L(
      'What came first? Which symptoms came together, came and went or changed over time?',
      'وش بدأ أول؟ وش اللي جاء مع بعض، أو كان يروح ويرجع، أو تغيّر مع الوقت؟',
    ),
    L('The reported sequence and course were {}.', 'تسلسل الأعراض ومسارها حسب الإفادة {}.'),
    text,
  ),
  history(
    'voidVolume',
    L('Amount each time', 'الكمية في كل مرّة'),
    L(
      'Compared with usual, how much urine came out each time during this episode?',
      'مقارنة بعادتك، كيف كانت كمية البول في كل مرّة خلال هالفترة؟',
    ),
    L(
      'Compared with usual, the amount per void was {}.',
      'كانت كمية البول في كل مرّة {} مقارنة بالمعتاد.',
    ),
    {
      ref: 'bladderHistory',
      also: waterPaths,
      field: choice({
        small: L('smaller', 'أقلّ'),
        same: L('about the same', 'مماثلة تقريبًا'),
        large: L('larger', 'أكبر'),
        varies: L('variable', 'متفاوتة'),
      }),
    },
  ),
  history(
    'urinaryPrior',
    L('Similar episodes', 'نوبات مشابهة'),
    L(
      'Before this episode, have you had symptoms like these?',
      'قبل هالمرّة، سبق مرّت عليك أعراض مثل هذي؟',
    ),
    L('similar symptoms before this episode', 'أعراض مشابهة قبل هذه النوبة'),
  ),
  history(
    'urinaryPriorCourse',
    L('Previous pattern and care', 'النمط السابق والرعاية'),
    L(
      'When and how often? What happened between episodes and what assessment or care do you recall?',
      'متى وكم مرّة؟ وش صار بين النوبات؟ وش تذكر من فحوصات أو رعاية وقتها؟',
    ),
    L(
      'Previous episodes and care were recalled as {}.',
      'النوبات السابقة والرعاية آنذاك حسب الإفادة {}.',
    ),
    { ...text, when: is('urinaryPrior') },
  ),
  history(
    'urinaryImpact',
    L('Daily impact', 'الأثر اليومي'),
    L(
      'How has this affected your activities or sleep, if at all?',
      'كيف أثّر هالشي على يومك أو نومك، إن كان فيه تأثير؟',
    ),
    L('The reported impact on daily life and sleep was {}.', 'الأثر اليومي وعلى النوم حسب الإفادة {}.'),
    text,
  ),
  history(
    'voidDelay',
    L('Hesitancy', 'صعوبة بدء التبوّل'),
    L(
      'This time, has it taken a while to start passing urine once you try?',
      'هالمرّة، يتأخّر نزول البول إذا حاولت تتبوّل؟',
    ),
    L('hesitancy at the start of urination', 'صعوبة بدء التبوّل'),
  ),
  history(
    'voidDribble',
    L('Dribbling', 'تقطير البول'),
    L(
      'Have you noticed urine dribbling at the end or just after you finish this time?',
      'لاحظت تقطير في آخر التبوّل أو بعده مباشرة هالمرّة؟',
    ),
    L('dribbling at or just after the end of urination', 'تقطير في نهاية التبوّل أو بعده مباشرة'),
  ),
  history(
    'voidStream',
    L('Stream and emptying', 'تدفّق البول والإفراغ'),
    L(
      'How did the urine flow and how did your bladder feel afterwards?',
      'كيف كان تدفّق البول؟ وش حسّيت في المثانة بعد ما خلصت؟',
    ),
    L(
      'Flow and the sensation after voiding were described as {}.',
      'وُصف تدفّق البول والإحساس بعد التبوّل كما يلي {}.',
    ),
    { ...text, when: possible('voidDelay', 'voidDribble') },
  ),
  related(
    'suprapubicDiscomfort',
    L('Lower abdominal discomfort', 'انزعاج أسفل البطن'),
    L(
      'Any discomfort low down in the middle of your abdomen this time?',
      'حسّيت بانزعاج في منتصف أسفل البطن هالمرّة؟',
    ),
    L(
      'lower central abdominal discomfort during this episode',
      'انزعاج في منتصف أسفل البطن خلال النوبة',
    ),
    { ref: 'bladderHistory' },
  ),
  related(
    'bladderTiming',
    L('Discomfort and emptying', 'الانزعاج وإفراغ المثانة'),
    L(
      'How did that feeling change as your bladder filled or after you passed urine?',
      'كيف تغيّر هالإحساس مع امتلاء المثانة أو بعد التبوّل؟',
    ),
    L(
      'Discomfort in relation to filling and voiding was described as {}.',
      'وُصفت علاقة الانزعاج بامتلاء المثانة والتبوّل كما يلي {}.',
    ),
    { ...text, when: is('suprapubicDiscomfort'), ref: 'bladderPatterns' },
  ),
  related(
    'urineAppearance',
    L('Appearance and possible source', 'المظهر والمصدر المحتمل'),
    L(
      'What did you see, when and how often? Could it have come from somewhere else?',
      'وش شفت، ومتى وكم مرّة؟ ممكن يكون من مكان ثاني؟',
    ),
    L(
      'The appearance, timing and possible source were described as {}.',
      'وُصف المظهر والتوقيت والمصدر المحتمل كما يلي {}.',
    ),
    { ...text, when: possible('possibleUrineBlood') },
  ),
  related(
    'flankDetail',
    L('Side and pain pattern', 'الجهة ونمط الألم'),
    L(
      'Which side? When did it hurt, how severe was it and where did it spread, if anywhere?',
      'أيّ جهة؟ متى جاك الألم وكم كانت شدّته؟ وإذا امتدّ، لوين؟',
    ),
    L(
      'The side, course, intensity and spread of pain were described as {}.',
      'وُصفت جهة الألم ومساره وشدّته وامتداده كما يلي {}.',
    ),
    { ...text, when: possible('flankPain') },
  ),
  related(
    'urinarySystemicTiming',
    L('Timing of accompanying symptoms', 'توقيت الأعراض المصاحبة'),
    L(
      'Which symptoms occurred together? What came before or after the urinary changes and what is still happening?',
      'أيّ أعراض صارت مع بعض؟ وش جاء قبل تغيّر التبوّل أو بعده، وش اللي باقي الحين؟',
    ),
    L('Timing of accompanying symptoms was described as {}.', 'وُصف توقيت الأعراض المصاحبة كما يلي {}.'),
    { ...text, when: possible('giFever', 'giChills', 'giVomit', 'flankPain'), ref: 'bladderHistory' },
  ),
  related(
    'catheterTiming',
    L('Catheter timing and drainage · private', 'توقيت القسطرة والتصريف · على انفراد'),
    L(
      'In private, if comfortable, when was it put in, changed or removed? What did you notice about drainage?',
      'على انفراد وإذا يناسبك، متى تركّبت أو تغيّرت أو انشالت؟ وش لاحظت على تصريف البول؟',
    ),
    L(
      'Catheter timing and drainage were described as {}.',
      'وُصف توقيت القسطرة وتصريف البول كما يلي {}.',
    ),
    { ...text, when: is('catheterDuring'), ref: 'urinaryAdvice' },
  ),
  related(
    'vaginalDischarge',
    L('Vaginal discharge · ask privately', 'إفرازات مهبلية · يُسأل على انفراد'),
    L(
      'In private, only if relevant and comfortable, have you noticed unusual vaginal discharge this time?',
      'على انفراد، إذا ينطبق عليك السؤال ومناسب لك، لاحظت إفرازات مهبلية غير معتادة هالمرّة؟',
    ),
    L('unusual vaginal discharge during this episode', 'إفرازات مهبلية غير معتادة خلال النوبة'),
    { ref: 'dysuriaAlternatives' },
  ),
  related(
    'urethralDischarge',
    L('Urethral discharge · ask privately', 'إفرازات من الإحليل · يُسأل على انفراد'),
    L(
      'In private, if comfortable, have you noticed discharge from the opening where urine comes out this time?',
      'على انفراد وإذا يناسبك، لاحظت إفرازات من فتحة البول هالمرّة؟',
    ),
    L('urethral discharge during this episode', 'إفرازات من الإحليل خلال النوبة'),
    { ref: 'dysuriaHistory' },
  ),
  background(
    'stoneHistory',
    L('Urinary stones', 'حصوات المسالك البولية'),
    L(
      'Have you ever been told you had a stone in your kidney or urinary tract?',
      'سبق قال لك طبيب إن عندك حصوة في الكلى أو المسالك البولية؟',
    ),
    L('a history of urinary stones', 'تاريخ حصوات بالمسالك البولية'),
    { ...shared, ref: 'renalAssessment' },
  ),
  background(
    'urinaryProcedure',
    L('Recent urinary procedure · private', 'إجراء بولي حديث · على انفراد'),
    L(
      'In private, if comfortable, has an instrument recently been passed into your urinary tract, for example for a scope?',
      'على انفراد وإذا يناسبك، دخلوا أداة في مجرى البول مؤخرًا، مثل المنظار؟',
    ),
    L('recent urinary tract instrumentation', 'إدخال أداة في المسالك البولية مؤخرًا'),
    shared,
  ),
  background(
    'urinaryProcedureDetail',
    L('Procedure and date · private', 'الإجراء وتاريخه · على انفراد'),
    L(
      'If comfortable discussing this in private, what procedure was done and when? No names, please.',
      'إذا يناسبك على انفراد، وش الإجراء ومتى كان؟ بدون أسماء.',
    ),
    L('The reported urinary procedure and timing were {}.', 'الإجراء البولي وتوقيته حسب الإفادة {}.'),
    { ...shared, ...text, when: is('urinaryProcedure') },
  ),
  history(
    'procedureRelation',
    L('Timing relative to procedure · private', 'التوقيت بالنسبة للإجراء · على انفراد'),
    L(
      'In private, if comfortable, when did this episode start in relation to that procedure?',
      'على انفراد وإذا يناسبك، متى بدأت هالنوبة بالنسبة للإجراء؟',
    ),
    L(
      'The timing of this episode relative to instrumentation was {}.',
      'توقيت هذه النوبة بالنسبة للإجراء البولي حسب الإفادة {}.',
    ),
    { ...text, when: is('urinaryProcedure') },
  ),
  history(
    'voidNightChange',
    L('More waking to urinate', 'زيادة الاستيقاظ للتبوّل'),
    L(
      'This time, have you been waking from sleep to pass urine more often than usual?',
      'هالفترة صرت تصحى من نومك عشان تتبوّل أكثر من عادتك؟',
    ),
    L('more frequent waking to urinate during this episode', 'زيادة الاستيقاظ للتبوّل خلال النوبة'),
    { ref: 'urinaryAdvice', also: waterPaths },
  ),
  history(
    'voidNightPattern',
    L('Waking pattern', 'نمط الاستيقاظ'),
    L(
      'What wakes you first? When do you pass urine and when do you get back to sleep?',
      'وش اللي يصحّيك أول؟ متى تتبوّل ومتى ترجع تنام؟',
    ),
    L(
      'The sequence of waking, voiding and returning to sleep was {}.',
      'تسلسل الاستيقاظ والتبوّل والعودة للنوم حسب الإفادة {}.',
    ),
    { ...text, ref: 'urinaryAdvice', when: possible('voidNightChange'), also: waterPaths },
  ),
  history(
    'voidDrinks',
    L('Drinks and timing', 'المشروبات وتوقيتها'),
    L(
      'How much and when did you drink, including tea or coffee? What changed from usual?',
      'وش كنت تشرب، ومتى وكم تقريبًا، بما فيها الشاي والقهوة؟ وش تغيّر عن عادتك؟',
    ),
    L('Fluid intake and timing were described as {}.', 'وُصفت كمية السوائل وتوقيت تناولها كما يلي {}.'),
    { ...text, ref: 'bladderPatterns', also: waterPaths },
  ),
].map(eachEpisode)

const pain = group('pain', 'dysuriaHistory', 'important', 'dysuria')
const painful = { when: is('voidPain') }
const rating = number(0, 10, '/ 10', 'من ١٠')
export const dysuriaHistory = [
  pain(
    'voidPhase',
    L('Pain in relation to the stream', 'توقيت الألم مع جريان البول'),
    L('When does it hurt in relation to the flow of urine?', 'متى تحس بالألم بالنسبة لنزول البول؟'),
    L('Pain was felt {}.', 'حدث الألم {}.'),
    {
      ...painful,
      field: choice({
        start: L('at the start of urination', 'مع بداية التبوّل'),
        end: L('at the end of urination', 'مع نهاية التبوّل'),
        throughout: L('throughout urination', 'طوال التبوّل'),
        after: L('after urination', 'بعد التبوّل'),
        mixed: L('at varying times around urination', 'في أوقات متفاوتة حول التبوّل'),
      }),
    },
  ),
  pain(
    'voidQuality',
    L('Site and sensation', 'الموضع وطبيعة الإحساس'),
    L(
      'Where exactly do you feel it? What does it feel like in your own words?',
      'وين تحس فيه بالضبط؟ كيف توصف الإحساس بكلامك؟',
    ),
    L(
      'The site and character of the discomfort were described as {}.',
      'وُصف موضع الانزعاج وطبيعته كما يلي {}.',
    ),
    { ...text, ...painful },
  ),
  pain(
    'voidPainPattern',
    L('Frequency and duration of pain', 'تكرار الألم ومدته'),
    L(
      'Which times did it hurt, and how long did the discomfort last each time?',
      'متى كان يؤلمك ومتى ما فيه ألم؟ وكم يستمرّ كل مرّة؟',
    ),
    L(
      'The frequency and duration of discomfort per void were {}.',
      'تكرار الانزعاج ومدته مع كل تبوّل حسب الإفادة {}.',
    ),
    { ...text, ...painful },
  ),
  pain(
    'voidPeak',
    L('Worst pain', 'أشدّ ألم'),
    L(
      'At its worst this time, how strong was it from 0 (none) to 10 (worst imaginable)?',
      'وقت ما كان ألم التبوّل في أشدّه هالمرّة، كم تعطيه من صفر يعني ما فيه ألم، إلى عشرة يعني أشدّ ألم تتخيّله؟',
    ),
    L('Peak discomfort on urination was {}/10.', 'بلغت شدة ألم التبوّل في ذروته {} من ١٠.'),
    { field: rating, ...painful },
  ),
  pain(
    'voidLatest',
    L('Pain at last void', 'الألم في آخر تبوّل'),
    L(
      'The last time you passed urine in this episode, how much did it hurt on the same 0 to 10 scale?',
      'آخر مرّة تبوّلت فيها خلال هالفترة، كم كان الألم على نفس المقياس من صفر إلى عشرة؟',
    ),
    L(
      'Discomfort at the last void in this episode was {}/10.',
      'بلغت شدة الألم عند آخر تبوّل خلال النوبة {} من ١٠.',
    ),
    { field: rating, ...painful },
  ),
  pain(
    'voidModifiers',
    L('Aggravation and relief', 'ما يزيد الألم أو يخفّفه'),
    L('What, if anything, makes it worse or eases it?', 'وش يزيد الألم أو يخفّفه، إذا فيه شي؟'),
    L(
      'Factors affecting discomfort were described as {}.',
      'وُصفت العوامل المؤثرة في الانزعاج كما يلي {}.',
    ),
    { ...text, ...painful },
  ),
]

// Counts describe a typical waking day or night. Never infer output or apply a diagnostic cut-off.
const frequency = group('urinary', 'bladderHistory', 'important', 'urinaryFrequency')
const count = number(0, 999, 'times', 'مرّة')
export const frequencyHistory = [
  frequency(
    'usualDayVoids',
    L('Usual daytime count', 'العدد المعتاد نهارًا'),
    L(
      'Before this episode, about how many times would you pass urine while awake on a typical day?',
      'قبل هالفترة، في يوم عادي كم مرّة تقريبًا كنت تتبوّل وأنت صاحي؟',
    ),
    L(
      'The usual daytime voiding frequency was about {} per day.',
      'بلغ عدد مرّات التبوّل المعتاد أثناء اليقظة نحو {} يوميًا.',
    ),
    { field: count },
  ),
  frequency(
    'dayVoids',
    L('Daytime count this episode', 'العدد نهارًا خلال النوبة'),
    L(
      'During this episode, about how many times did you pass urine while awake on a typical day?',
      'خلال هالفترة، في يوم عادي كم مرّة تقريبًا تتبوّل وأنت صاحي؟',
    ),
    L(
      'The daytime voiding frequency was about {} per day during this episode.',
      'بلغ عدد مرّات التبوّل أثناء اليقظة نحو {} يوميًا خلال النوبة.',
    ),
    { field: count },
  ),
  frequency(
    'usualNightVoids',
    L('Usual awakenings to urinate', 'عدد مرّات الاستيقاظ المعتاد للتبوّل'),
    L(
      'Before this episode, how many times a night did you usually wake to pass urine, if at all?',
      'قبل هالفترة، كم مرّة بالليل كنت تصحى عشان تتبوّل، إذا كنت تصحى؟',
    ),
    L(
      'The usual number of awakenings to urinate was {} per night.',
      'العدد المعتاد لمرّات الاستيقاظ ليلًا للتبوّل {}.',
    ),
    { field: count, ref: 'urinaryAdvice' },
  ),
  frequency(
    'nightVoids',
    L('Awakenings this episode', 'عدد مرّات الاستيقاظ خلال النوبة'),
    L(
      'During this episode, about how many times a night did you wake to pass urine, if at all?',
      'هالفترة، كم مرّة تقريبًا بالليل تصحى عشان تتبوّل، إذا كنت تصحى؟',
    ),
    L(
      'The number of awakenings to urinate was about {} per night during this episode.',
      'عدد مرّات الاستيقاظ ليلًا للتبوّل خلال النوبة نحو {}.',
    ),
    { field: count, ref: 'urinaryAdvice' },
  ),
  frequency(
    'voidInterval',
    L('Intervals and variation', 'الفترات بين مرّات التبوّل'),
    L(
      'How long between trips? When were they closest together?',
      'كم بين المرّة والثانية؟ ومتى كانت المرّات متقاربة أكثر؟',
    ),
    L(
      'Intervals between voids and their variation were {}.',
      'الفترات بين مرّات التبوّل وتفاوتها حسب الإفادة {}.',
    ),
    { ...text, when: possible('voidFrequency') },
  ),
  frequency(
    'voidDailyAmount',
    L('Total amount over 24 hours', 'إجمالي الكمية خلال ٢٤ ساعة'),
    L(
      'Thinking about a whole day and night this time, how did the total amount compare with usual?',
      'هالفترة، كيف كانت كمية البول خلال ٢٤ ساعة كاملة، نهار وليل، مقارنة بعادتك؟',
    ),
    L(
      'Total urine volume over 24 hours was reported as {}.',
      'إجمالي كمية البول خلال ٢٤ ساعة حسب الإفادة {}.',
    ),
    {
      ref: 'renalAssessment',
      field: choice({
        less: L('less than usual', 'أقلّ من المعتاد'),
        same: L('similar to usual', 'مماثل للمعتاد'),
        more: L('more than usual', 'أكثر من المعتاد'),
        varies: L('variable', 'متفاوت'),
      }),
    },
  ),
  frequency(
    'voidEstimate',
    L('Basis for the estimate', 'أساس تقدير الكمية'),
    L(
      'How did you estimate this? If you measured it, what amount, unit and time period do you recall?',
      'كيف قدّرت كمية البول؟ وإذا قستها، كم كانت، وبأي وحدة، وعلى مدى كم ساعة أو يوم؟',
    ),
    L('The basis for the volume estimate was {}.', 'وُصف تقدير كمية البول كما يلي {}.'),
    {
      ...text,
      ref: 'renalAssessment',
      when: { op: 'state', key: 'voidDailyAmount', value: 'answered' },
    },
  ),
  frequency(
    'smallVoidDetails',
    L('Small amounts', 'الكميات القليلة'),
    L(
      'How much came out on those trips? How soon did you feel the need to go again?',
      'كم كان ينزل تقريبًا في هالمرّات؟ وبعد كم حسّيت إنك تحتاج تتبوّل مرّة ثانية؟',
    ),
    L(
      'Small voids and the return of the urge were described as {}.',
      'وُصف التبوّل بكميات قليلة وعودة الرغبة كما يلي {}.',
    ),
    { ...text, when: is('voidVolume', 'small') },
  ),
].map((q) => ({
  ...q,
  also: ['voidDailyAmount', 'voidEstimate'].includes(q.key)
    ? [...waterPaths, 'weightLoss' as const]
    : waterPaths,
}))

const urgency = group('urinary', 'bladderPatterns', 'important', 'urinaryUrgency')
const urge = { ...text, when: is('voidUrgency') }
export const urgencyHistory = [
  urgency(
    'urgePattern',
    L('Timing of urges', 'توقيت الإلحاح'),
    L(
      'How quickly did the urge build, how often did it happen and how long did it last?',
      'بأي سرعة تشتدّ الرغبة؟ كم مرّة تجيك وكم تستمرّ؟',
    ),
    L(
      'The onset, frequency and duration of urges were described as {}.',
      'وُصف بدء الإلحاح وتكراره ومدته كما يلي {}.',
    ),
    { ...urge, ref: 'urinaryAdvice' },
  ),
  urgency(
    'urgeDelay',
    L('Time able to wait', 'مدى القدرة على الانتظار'),
    L(
      'Compared with usual, how long could you wait once you felt the urge?',
      'مقارنة بعادتك، كم تقدر تصبر من وقت ما تجيك الرغبة؟',
    ),
    L(
      'The reported time the patient could wait after the urge began was {}.',
      'المدة الممكنة لتأجيل التبوّل حسب الإفادة {}.',
    ),
    { ...urge, ref: 'urinaryAdvice' },
  ),
  urgency(
    'urgeSituations',
    L('Circumstances and triggers', 'الظروف والمحفّزات'),
    L(
      'What was happening when the urge started? Have you noticed a pattern with certain drinks or activities?',
      'وش كنت تسوّي لمّا تبدأ الرغبة؟ لاحظت إنها تجيك مع مشروب أو نشاط معيّن؟',
    ),
    L('Circumstances surrounding the urges were {}.', 'الظروف المصاحبة للإلحاح حسب الإفادة {}.'),
    urge,
  ),
  urgency(
    'urgeAfter',
    L('Urge after voiding', 'الرغبة بعد التبوّل'),
    L(
      'What happened to the urge after you passed urine, and how long did that last?',
      'وش صار للرغبة بعد التبوّل وكم استمرّ هالشي؟',
    ),
    L('The sensation after voiding was described as {}.', 'وُصف الإحساس بعد التبوّل كما يلي {}.'),
    urge,
  ),
  urgency(
    'voidLeak',
    L('Leakage · ask privately', 'تسرّب البول · يُسأل على انفراد'),
    L(
      'In private, if comfortable, did any urine leak unintentionally during this episode?',
      'على انفراد وإذا يناسبك، تسرّب منك بول بدون قصد خلال هالفترة؟',
    ),
    L('involuntary urine leakage during this episode', 'تسرّب لا إرادي للبول خلال النوبة'),
  ),
  urgency(
    'urgeLeak',
    L('Leakage after an urge · private', 'تسرّب بعد الإلحاح · على انفراد'),
    L(
      'In private, if comfortable, did any leaking happen after the sudden urge but before reaching the toilet?',
      'على انفراد وإذا يناسبك، حصل تسرّب بعد الرغبة المفاجئة وقبل ما توصل للحمّام؟',
    ),
    L(
      'leakage after a sudden urge before reaching the toilet',
      'تسرّب البول بعد إلحاح مفاجئ وقبل الوصول لدورة المياه',
    ),
    { when: { op: 'all', terms: [is('voidUrgency'), is('voidLeak')] } },
  ),
  urgency(
    'leakPattern',
    L('Leakage circumstances · private', 'ظروف التسرّب · على انفراد'),
    L(
      'If comfortable in private, when did this happen, about how much leaked and how often?',
      'إذا يناسبك على انفراد، متى صار التسرّب وكم كانت الكمية تقريبًا وكم مرّة تكرّر؟',
    ),
    L(
      'The timing, amount and frequency of leakage were described as {}.',
      'وُصف توقيت التسرّب وكميته وتكراره كما يلي {}.',
    ),
    { ...text, when: is('voidLeak') },
  ),
  urgency(
    'urgeAccess',
    L('Access to a toilet', 'الوصول لدورة المياه'),
    L(
      'What helped or made it difficult to get to the toilet in time?',
      'وش سهّل أو صعّب عليك الوصول للحمّام في الوقت المناسب؟',
    ),
    L(
      'Access to a toilet in time was described as {}.',
      'وُصفت إمكانية الوصول لدورة المياه في الوقت المناسب كما يلي {}.',
    ),
    { ...text, when: possible('voidUrgency', 'voidLeak') },
  ),
]
