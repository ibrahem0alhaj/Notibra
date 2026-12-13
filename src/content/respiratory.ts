import { sleepPaths } from './catalog.ts'
import { L, type Symptom } from '../domain/model.ts'
import { group, number, free, choice } from './builder.ts'
import { is } from './sources.ts'

// The same question may be asked about a different breathing episode.
const positional: Symptom[] = ['orthopnoea']
const breathingChecks: Symptom[] = [
  ...positional,
  'claudication',
  'exercise',
  'cyanosis',
  'sputum',
  'haemoptysis',
  'wheeze',
  'pleuritic',
  ...sleepPaths,
]
const dy = group('urgent', 'dyspnoea', 'critical', 'dyspnoea'),
  breath = group('respiratory', 'dyspnoea', 'important', 'dyspnoea'),
  cough = group('urgent', 'cough', 'important', 'cough'),
  sputum = group('sputum', 'cough', 'important', 'cough'),
  fever = group('urgent', 'fever', 'critical', 'fever'),
  infection = group('infection', 'fever', 'important', 'fever')
const phlegm = { field: free, when: { op: 'not', term: is('coughType', 'dry') } } as const
export const respiratory = [
  dy(
    'speech',
    L('Unable to speak from breathlessness', 'تعذّر الكلام بسبب ضيق النفس'),
    L('Is breathing so difficult you cannot get words out?', 'هل النفس صعب لدرجة ما تقدر تتكلم؟'),
    L('breathlessness preventing speech', 'ضيق نفس يمنع الكلام'),
    { ref: 'breathing', also: breathingChecks },
  ),
  dy(
    'dyspNow',
    L('Current breathlessness', 'ضيق النفس الحالي'),
    L('Are you short of breath right now?', 'هل نفسك ضيق الآن؟'),
    L('current breathlessness', 'ضيق نفس حاليًا'),
    { also: breathingChecks },
  ),
  dy(
    'dyspRest',
    L('Breathless at rest now', 'ضيق النفس في الراحة الآن'),
    L('Are you short of breath even at rest now?', 'هل يضيق نفسك الآن حتى وأنت مرتاح؟'),
    L('current breathlessness at rest', 'ضيق نفس حالي أثناء الراحة'),
    { when: is('dyspNow'), also: breathingChecks },
  ),
  dy(
    'dyspPain',
    L('Chest discomfort with dyspnoea', 'ألم الصدر مع ضيق النفس'),
    L('Do you get pain or pressure in your chest with this?', 'هل مع ضيق النفس ألم أو ضغط بالصدر؟'),
    L('chest discomfort with breathlessness', 'انزعاج في الصدر مع ضيق النفس'),
    { also: positional },
  ),
  dy(
    'respOnset',
    L('Onset and progression', 'البداية والتطور'),
    L('When and how did this start and how has it changed?', 'متى وكيف بدأت المشكلة وكيف تغيّرت؟'),
    L('Reported onset and course were {}.', 'بداية الشكوى ومسارها حسب الإفادة {}.'),
    {
      field: free,
      also: ['cough', 'fever', ...positional, 'sputum', 'haemoptysis', 'wheeze', ...sleepPaths],
      priority: 'important',
    },
  ),
  breath(
    'abruptBreath',
    L('Sudden breathlessness', 'ضيق نفس مفاجئ'),
    L('Did the breathlessness come on suddenly?', 'هل بدأ ضيق النفس فجأة؟'),
    L('sudden onset of breathlessness', 'بدء ضيق النفس فجأة'),
    { also: positional },
  ),
  breath(
    'breathEffort',
    L('Exertional dyspnoea', 'ضيق النفس عند المجهود'),
    L('Does activity bring on breathlessness?', 'هل يضيق نفسك مع المجهود؟'),
    L('exertional breathlessness', 'ضيق نفس عند المجهود'),
    { also: positional },
  ),
  breath(
    'usualEffort',
    L('Usual exercise tolerance', 'تحمل المجهود المعتاد'),
    L('What activity could you manage before this?', 'وش كان المجهود اللي تقدر تسويه قبل؟'),
    L('Usual exercise tolerance was {}.', 'القدرة المعتادة على المجهود {}.'),
    { field: free, also: positional },
  ),
  breath(
    'limitedEffort',
    L('Current exercise tolerance', 'تحمل المجهود الحالي'),
    L(
      'What now makes you stop for breath, for example walking or stairs?',
      'وش المجهود اللي يخليك توقف عشان تتنفس، مثل المشي أو الدرج؟',
    ),
    L('Breathlessness now limits activity at {}.', 'يحدّ ضيق النفس من النشاط الآن عند {}.'),
    { field: free, when: is('breathEffort'), also: positional },
  ),
  breath(
    'flat',
    L('Breathing lying flat', 'التنفس عند الاستلقاء'),
    L('Is breathing harder when you lie flat?', 'هل يزيد ضيق النفس إذا انسدحت على ظهرك؟'),
    L('worse breathing when lying flat', 'زيادة ضيق النفس عند الاستلقاء'),
    { ref: 'chronicHF', also: [...positional, ...sleepPaths], priority: 'critical' },
  ),
  breath(
    'pillows',
    L('Pillows for breathing', 'وسائد لتسهيل التنفس'),
    L(
      'How many pillows do you need to help you breathe lying down?',
      'كم مخدة تحتاج عشان تتنفس وأنت مستلقي؟',
    ),
    L('Pillow count for breathing comfort was {}.', 'عدد الوسائد لتسهيل التنفس {}.'),
    {
      field: number(0, 30, 'pillows', 'وسادة'),
      when: is('flat'),
      ref: 'sleepSupport',
      also: [...positional, ...sleepPaths],
    },
  ),
  breath(
    'wake',
    L('Waking breathless', 'استيقاظ بسبب ضيق النفس'),
    L('Do you wake up from sleep short of breath?', 'تصحى من النوم على ضيق نفس؟'),
    L('waking from sleep breathless', 'استيقاظ من النوم بسبب ضيق النفس'),
    { ref: 'chronicHF', also: [...positional, ...sleepPaths] },
  ),
  group('associated', 'dyspnoea', 'important', 'dyspnoea')(
    'wheeze',
    L('Wheeze', 'صفير'),
    L('Have you heard a whistling sound when breathing?', 'هل تسمع صفير مع النفس؟'),
    L('wheezing', 'صفير مع التنفس'),
    {
      also: ['cough', ...positional, 'sputum', 'haemoptysis', 'pleuritic', ...sleepPaths],
    },
  ),
  breath(
    'breathTriggers',
    L('Triggers and relief', 'المحفزات وما يخفف الأعراض'),
    L('What else brings it on or helps it settle?', 'وش الأشياء الثانية اللي تزيد ضيق النفس أو تخففه؟'),
    L('Reported triggers and relief were {}.', 'المحفزات وما يخفف الأعراض حسب الإفادة {}.'),
    { field: free, also: positional },
  ),
  cough(
    'coughBreath',
    L('Breathlessness with cough', 'ضيق النفس مع السعال'),
    L('Are you also short of breath with this cough?', 'هل عندك ضيق نفس مع هالكحة؟'),
    L('breathlessness with cough', 'ضيق نفس مع السعال'),
    { priority: 'critical' },
  ),
  cough(
    'coughPain',
    L('Chest pain with cough', 'ألم الصدر مع السعال'),
    L('Do you have chest pain with the cough?', 'هل مع الكحة ألم في الصدر؟'),
    L('chest pain with cough', 'ألم في الصدر مع السعال'),
  ),
  cough(
    'coughType',
    L('Cough pattern', 'نوع السعال'),
    L(
      'Is the cough dry, bringing up phlegm, or a mixture?',
      'الكحة ناشفة أو معها بلغم أو أحيانًا كذا وأحيانًا كذا؟',
    ),
    L('The cough is {}.', 'السعال {}.'),
    {
      field: choice({
        dry: L('dry', 'جاف'),
        wet: L('productive', 'مصحوب ببلغم'),
        mixed: L('sometimes productive', 'مصحوب ببلغم أحيانًا'),
      }),
    },
  ),
  sputum(
    'colour',
    L('Sputum colour', 'لون البلغم'),
    L('What colour is the phlegm?', 'وش لون البلغم؟'),
    L('Reported sputum colour was {}.', 'لون البلغم المذكور {}.'),
    phlegm,
  ),
  sputum(
    'amount',
    L('Sputum volume', 'كمية البلغم'),
    L('Roughly how much comes up each day?', 'تقريبًا كم كمية البلغم في اليوم؟'),
    L('Estimated daily sputum amount was {}.', 'كمية البلغم اليومية المقدرة {}.'),
    { ...phlegm, ref: 'phlegmChanges' },
  ),
  sputum(
    'texture',
    L('Sputum consistency', 'قوام البلغم'),
    L('How thick or thin is it?', 'كيف قوام البلغم، ثقيل أو خفيف؟'),
    L('Sputum consistency was described as {}.', 'قوام البلغم حسب الوصف {}.'),
    phlegm,
  ),
  sputum(
    'odour',
    L('Sputum odour', 'رائحة البلغم'),
    L('Have you noticed an unusual smell?', 'هل لاحظت رائحة غير معتادة للبلغم؟'),
    L('unusual sputum odour', 'رائحة غير معتادة للبلغم'),
    { when: phlegm.when, ref: 'odour' },
  ),
  sputum(
    'sputumChange',
    L('Sputum timing and changes', 'توقيت البلغم وتغيّره'),
    L('When do you bring it up, and what has changed?', 'متى يطلع البلغم وكيف تغيّر؟'),
    L('Sputum timing and course were {}.', 'توقيت البلغم وتغيره {}.'),
    { ...phlegm, ref: 'phlegmChanges' },
  ),
  sputum(
    'coughTiming',
    L('Timing and triggers', 'التوقيت والمحفزات'),
    L('When is the cough worst and what sets it off?', 'متى تزيد الكحة ووش يثيرها؟'),
    L('Cough timing and triggers were {}.', 'توقيت السعال ومحفزاته {}.'),
    { field: free },
  ),
  sputum(
    'choking',
    L('Choking during meals', 'الشرقة عند الأكل'),
    L('Do you choke when eating or drinking?', 'هل تشرق مع الأكل أو الشرب؟'),
    L('choking when eating or drinking', 'شرقة عند الأكل أو الشرب'),
  ),
  sputum(
    'upper',
    L('Nose and throat symptoms', 'أعراض الأنف والحلق'),
    L(
      'Any runny nose, drainage down the throat or sore throat?',
      'هل عندك رشح أو إفرازات خلف الأنف أو ألم بالحلق؟',
    ),
    L('nasal or throat symptoms', 'أعراض في الأنف أو الحلق'),
  ),
  sputum(
    'ace',
    L('ACE inhibitor use', 'استخدام مثبطات الإنزيم المحول للأنجيوتنسين'),
    L(
      'Do you know if any of your medicines are ACE inhibitors?',
      'هل تعرف إذا في أدويتك مثبط للإنزيم المحول للأنجيوتنسين؟',
    ),
    L('reported ACE inhibitor use', 'استخدام مثبط للإنزيم المحول للأنجيوتنسين حسب الإفادة'),
  ),
  fever(
    'feverConfusion',
    L('New confusion', 'تشوش جديد'),
    L('Has there been new confusion with this fever?', 'هل حصل تشوش جديد مع الحرارة؟'),
    L('new confusion with fever', 'تشوش جديد مع الحمى'),
  ),
  fever(
    'feverNeck',
    L('Neck stiffness with fever', 'تيبس الرقبة مع الحمى'),
    L('Has your neck felt stiff with the fever?', 'هل مع الحرارة تيبس في الرقبة؟'),
    L('neck stiffness with fever', 'تيبس الرقبة مع الحمى'),
  ),
  fever(
    'feverHead',
    L('Headache with fever', 'صداع مع الحمى'),
    L('Have you had a headache with this fever?', 'هل مع الحرارة صداع؟'),
    L('headache with fever', 'صداع مع الحمى'),
  ),
  fever(
    'feverBreath',
    L('Breathing difficulty with fever', 'صعوبة التنفس مع الحمى'),
    L('Have you had trouble breathing with the fever?', 'واجهت صعوبة في التنفس مع الحرارة؟'),
    L('difficulty breathing with fever', 'صعوبة التنفس مع الحمى'),
  ),
  fever(
    'feverImmune',
    L('Recent immunosuppressants', 'مثبطات المناعة مؤخرًا'),
    L(
      'Have you recently taken medicine that lowers immunity, including chemotherapy?',
      'هل استخدمت مؤخرًا دواء يضعف المناعة مثل العلاج الكيميائي؟',
    ),
    L('recent immunosuppressant use', 'استعمال حديث لمثبطات المناعة'),
    { also: ['diarrhoea'] },
  ),
  infection(
    'measured',
    L('Temperature measured', 'قياس الحرارة'),
    L('Did you measure your temperature?', 'هل قست الحرارة؟'),
    L('having measured the temperature', 'قياس للحرارة'),
  ),
  infection(
    'temperature',
    L('Reported reading and unit', 'القراءة والوحدة حسب الإفادة'),
    L('What was the highest reading and in what unit?', 'كم أعلى قراءة وبأي وحدة؟'),
    L('The highest temperature recalled was {}.', 'أعلى قراءة حرارة مذكورة {}.'),
    { when: is('measured'), field: free },
  ),
  infection(
    'method',
    L('Measurement method', 'طريقة القياس'),
    L('How and where did you measure it?', 'كيف ووين قست الحرارة؟'),
    L('Measurement method reported as {}.', 'طريقة القياس المذكورة {}.'),
    { when: is('measured'), field: free },
  ),
  infection(
    'rigors',
    L('Shaking chills', 'رجفة شديدة'),
    L('Did you shiver so hard your teeth chattered?', 'هل رجفت لدرجة إن أسنانك تضرب ببعض؟'),
    L('rigors', 'رجفة شديدة'),
  ),
  infection(
    'focal',
    L('Localising symptoms', 'أعراض موضعية'),
    L(
      'Any pain, rash, diarrhoea or urinary symptoms? Please describe.',
      'هل عندك ألم أو طفح أو إسهال أو أعراض مع البول؟ صفها لي.',
    ),
    L('Other symptoms described were {}.', 'الأعراض الأخرى حسب الوصف {}.'),
    { field: free },
  ),
  infection(
    'contact',
    L('Ill contacts', 'مخالطة مرضى'),
    L('Have you been around anyone unwell recently?', 'خالطت أحد تعبان مؤخرًا؟'),
    L('recent contact with someone unwell', 'مخالطة شخص مريض مؤخرًا'),
  ),
  infection(
    'travel',
    L('Recent travel', 'السفر مؤخرًا'),
    L('Have you travelled recently?', 'هل سافرت مؤخرًا؟'),
    L('recent travel', 'سفر مؤخرًا'),
  ),
  infection(
    'travelInfo',
    L('Travel and exposures', 'السفر والتعرضات'),
    L(
      'Which region, when did you return, and any insect bites or food or water concerns?',
      'أي منطقة ومتى رجعت وهل تعرضت للدغات أو اشتبهت بأكل أو ماء؟',
    ),
    L('Travel and exposure details were {}.', 'تفاصيل السفر والتعرضات {}.'),
    { field: free, when: is('travel') },
  ),
]
