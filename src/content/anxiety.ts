import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const opening = group('urgent', 'anxietyHistory', 'important', 'anxiety')
const ask = group('anxiety', 'anxietyHistory', 'important', 'anxiety')
export const anxietyOpening = [
  opening(
    'anxious',
    L('Anxiety or tension', 'القلق أو التوتّر'),
    L(
      'We can talk in private and skip any question. During this period, have you felt anxious or on edge?',
      'نقدر نتكلّم على انفراد وتتجاوز أي سؤال. خلال هالفترة، حسّيت بقلق أو توتّر؟',
    ),
    L('anxiety or tension during this period', 'قلق أو توتّر خلال هذه الفترة'),
  ),
  opening(
    'worry',
    L('Frequent worry', 'كثرة الانشغال بالهموم'),
    L(
      'During this period, have you spent a lot of time worrying?',
      'خلال هالفترة، صرت تشيل همّ لوقت طويل من يومك؟',
    ),
    L('frequent worry during this period', 'كثرة الانشغال بالهموم خلال هذه الفترة'),
  ),
]
export const anxietyHistory = [
  ask(
    'worryTopics',
    L('What the worries involve', 'موضوع القلق'),
    L(
      'What tends to be on your mind? Is it one concern or several? No names, please.',
      'وش اللي عادةً تشيل همّه؟ شي واحد أو أكثر؟ بدون أسماء.',
    ),
    L('The reported concerns were {}.', 'مواضيع القلق بحسب الإفادة {}.'),
    { field: free, when: possible('worry') },
  ),
  ask(
    'worryControl',
    L('Difficulty setting worries aside', 'صعوبة صرف التفكير عن الهموم'),
    L(
      'When you worry, is it hard to stop or turn your attention to something else?',
      'إذا شلت همّ، يصعب عليك توقف التفكير فيه أو تنشغل بشي ثاني؟',
    ),
    L('difficulty setting worries aside', 'صعوبة صرف التفكير عن الهموم'),
    { when: is('worry') },
  ),
  ask(
    'worryRelief',
    L('What affects the worry', 'ما يؤثّر في القلق'),
    L(
      'What makes the worry harder to manage and what helps you shift your focus?',
      'وش يزيد عليك الهمّ، ووش يساعدك تصرف تفكيرك عنه؟',
    ),
    L('Factors affecting the worry were described as {}.', 'العوامل المؤثّرة في القلق بحسب الإفادة {}.'),
    { field: free, when: is('worryControl') },
  ),
  ask(
    'anxietyCourse',
    L('Frequency and course', 'التكرار والمسار'),
    L(
      'How often does this happen, how long does it last each time and how has it changed?',
      'كم مرّة يصير لك كذا، وكم يستمر كل مرّة، وكيف تغيّر مع الوقت؟',
    ),
    L('The frequency and course were described as {}.', 'تكرار الأعراض ومسارها بحسب الإفادة {}.'),
    { field: free, when: possible('anxious', 'worry') },
  ),
  ask(
    'specificFear',
    L('Fear in specific situations', 'الخوف في مواقف معيّنة'),
    L(
      'Are there places, situations or things that bring on strong fear?',
      'فيه أماكن أو مواقف أو أشياء تسبّب لك خوف شديد؟',
    ),
    L('strong fear linked to specific circumstances', 'خوف شديد مرتبط بظروف معيّنة'),
  ),
  ask(
    'fearSetting',
    L('Situation and anticipation', 'الموقف وما يسبقه'),
    L(
      'What situations bring this on, and how do you feel before and during them?',
      'وش المواقف اللي يحصل فيها هالشي، وكيف تحس قبلها ووقتها؟',
    ),
    L(
      'The situations and anticipation were described as {}.',
      'المواقف وما يسبقها من شعور بحسب الإفادة {}.',
    ),
    { field: free, when: possible('specificFear') },
  ),
  ask(
    'avoidance',
    L('Avoidance', 'التجنّب'),
    L(
      'Have you avoided things you would usually do because you felt worried or afraid?',
      'صرت تتجنّب أشياء كنت تسوّيها عادةً بسبب القلق أو الخوف؟',
    ),
    L('avoidance of usual activities because of worry or fear', 'تجنّب أنشطة معتادة بسبب القلق أو الخوف'),
  ),
  ask(
    'avoidedActivities',
    L('Activities avoided', 'الأنشطة التي جرى تجنّبها'),
    L(
      'What have you avoided and what difference has that made to your day?',
      'وش صرت تتجنّب وكيف أثّر هالشي على يومك؟',
    ),
    L(
      'The activities avoided and their impact were described as {}.',
      'وُصفت الأنشطة التي جرى تجنّبها وأثر ذلك كما يلي {}.',
    ),
    { field: free, when: is('avoidance') },
  ),
  ask(
    'fearSurge',
    L('Sudden intense fear', 'خوف شديد مفاجئ'),
    L(
      'Have there been sudden spells of intense fear during this period?',
      'خلال هالفترة، مرّت عليك لحظات جاك فيها خوف شديد فجأة؟',
    ),
    L('sudden episodes of intense fear', 'نوبات مفاجئة من الخوف الشديد'),
  ),
  ask(
    'surgeTiming',
    L('Timing of intense fear', 'توقيت الخوف الشديد'),
    L(
      'What happened just before, how quickly did the fear build and how long did it take to settle?',
      'وش صار قبلها، وبأي سرعة زاد الخوف، وكم أخذ لين خفّ؟',
    ),
    L('The course of intense fear was described as {}.', 'مسار الخوف الشديد بحسب الإفادة {}.'),
    { field: free, when: is('fearSurge') },
  ),
  ask(
    'bodyChanges',
    L('Physical sensations', 'الأحاسيس الجسدية'),
    L(
      'During this period, have you noticed physical changes such as a racing heart, sweating or shaking?',
      'خلال هالفترة، لاحظت تغيّرات بجسمك مثل تسارع دقّات القلب أو التعرّق أو الرجفة؟',
    ),
    L('physical changes during this period', 'تغيّرات جسدية خلال هذه الفترة'),
  ),
  ask(
    'bodySequence',
    L('Sensations and sequence', 'الأحاسيس وترتيبها'),
    L(
      'What did you notice in your body? What came first and what persisted?',
      'وش حسّيت فيه بجسمك؟ وش بدأ أول ووش استمر؟',
    ),
    L(
      'The physical symptoms and their sequence were described as {}.',
      'الأعراض الجسدية وترتيبها بحسب الإفادة {}.',
    ),
    { field: free, when: possible('bodyChanges') },
  ),
  ask(
    'anxietyRestless',
    L('Restlessness', 'التململ'),
    L(
      'Have you found it hard to sit still or relax during this period?',
      'خلال هالفترة، صعب عليك تجلس بهدوء أو تسترخي؟',
    ),
    L('difficulty sitting still or relaxing', 'صعوبة الجلوس بهدوء أو الاسترخاء'),
  ),
  ask(
    'anxietyTension',
    L('Muscle tension', 'شدّ العضلات'),
    L('Have your muscles felt tense during this period?', 'خلال هالفترة، حسّيت بشدّ في عضلاتك؟'),
    L('muscle tension', 'شدّ في العضلات'),
  ),
  ask(
    'irritability',
    L('Irritability', 'سرعة الانفعال'),
    L('Have you been getting irritated more easily than usual?', 'صرت تنزعج أو تعصّب أسرع من عادتك؟'),
    L('increased irritability', 'زيادة سرعة الانفعال'),
  ),
  ask(
    'anxietyEnergy',
    L('Tiring easily', 'سرعة التعب'),
    L(
      'Have you tired more easily than usual during this period?',
      'خلال هالفترة، صرت تتعب أسرع من عادتك؟',
    ),
    L('more rapid fatigue than usual', 'سرعة التعب مقارنة بالمعتاد'),
  ),
  ask(
    'anxietyFocus',
    L('Trouble focusing', 'صعوبة التركيز'),
    L(
      'During this period, has it been harder than usual to concentrate?',
      'خلال هالفترة، صار أصعب عليك تركّز؟',
    ),
    L('difficulty concentrating during this period', 'صعوبة التركيز خلال هذه الفترة'),
  ),
  ask(
    'anxietySleep',
    L('Difficulty sleeping', 'صعوبة النوم'),
    L('Have you had trouble sleeping during this period?', 'واجهت صعوبة في النوم خلال هالفترة؟'),
    L('difficulty sleeping during this period', 'صعوبة النوم خلال هذه الفترة'),
  ),
  ask(
    'anxietySleepPattern',
    L('Sleep and waking', 'النوم والاستيقاظ'),
    L(
      'What happens when you try to sleep and when you wake? How rested do you feel?',
      'وش يصير لما تحاول تنام ولما تصحى؟ تحس إنك أخذت كفايتك من الراحة؟',
    ),
    L('Sleep and waking were described as {}.', 'النوم والاستيقاظ بحسب الإفادة {}.'),
    { field: free, when: is('anxietySleep') },
  ),
  ask(
    'anxietyLowMood',
    L('Low mood during this period', 'انخفاض المزاج خلال هذه الفترة'),
    L('Have you felt down or sad during this period?', 'حسّيت بحزن أو إن نفسيتك تعبانة خلال هالفترة؟'),
    L('low mood during this period', 'انخفاض المزاج خلال هذه الفترة'),
  ),
  ask(
    'anxietyMoodTiming',
    L('Timing of low mood', 'توقيت انخفاض المزاج'),
    L(
      'How did this feeling relate in time to the other changes?',
      'متى جاك هالشعور بالنسبة للتغيّرات الثانية؟',
    ),
    L('The timing of low mood was described as {}.', 'توقيت انخفاض المزاج بحسب الإفادة {}.'),
    { field: free, when: is('anxietyLowMood') },
  ),
  ask(
    'anxietyIntake',
    L('Changes around onset', 'التغيّرات عند البداية'),
    L(
      'Around the time this started, did anything change in your use of caffeine, medicines or other substances?',
      'وقت ما بدأت الأعراض، تغيّر شي في استهلاكك للكافيين أو استخدام الأدوية أو مواد ثانية؟',
    ),
    L(
      'a change in caffeine, medicine or substance use around onset',
      'تغيّر استهلاك الكافيين أو استخدام الأدوية أو مواد أخرى عند البداية',
    ),
    { ref: 'mentalHistory' },
  ),
  ask(
    'anxietyIntakeTiming',
    L('Sequence of changes', 'ترتيب التغيّرات'),
    L('What changed, and when in relation to your symptoms?', 'وش اللي تغيّر ومتى بالنسبة للأعراض؟'),
    L('The reported change in use and timing was {}.', 'التغيّر في الاستخدام وتوقيته بحسب الإفادة {}.'),
    { field: free, when: is('anxietyIntake'), ref: 'mentalHistory' },
  ),
  ask(
    'priorAnxiety',
    L('Similar symptoms before', 'أعراض مشابهة سابقة'),
    L(
      'Have you had a separate period with similar feelings before?',
      'سبق ومرّت عليك فترة ثانية فيها مشاعر مشابهة؟',
    ),
    L('a previous period with similar feelings', 'فترة سابقة بمشاعر مشابهة'),
  ),
  ask(
    'priorAnxietyCourse',
    L('Earlier pattern', 'النمط السابق'),
    L(
      'When was that, how did it compare with this period, and what was it like in between?',
      'متى كانت، وش الفرق بينها وبين هالفترة، وكيف كنت بين الفترتين؟',
    ),
    L(
      'The earlier pattern and interval were described as {}.',
      'النمط السابق والفترة الفاصلة بحسب الإفادة {}.',
    ),
    { field: free, when: is('priorAnxiety') },
  ),
]
