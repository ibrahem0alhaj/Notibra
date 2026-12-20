import { L } from '../domain/model.ts'
import { free, group, number } from './builder.ts'
import { is, possible } from './sources.ts'

const sleep = group('sleep', 'nightHistory', 'important', 'nightSweats')
const associated = group('associated', 'nightHistory', 'important', 'nightSweats')
const text = { field: free }
const reported = { when: is('nightSweats') }

// Characterise sweating without assuming it soaked the bed, woke the sleeper or happened in a cool room.
export const sweatHistory = [
  sleep(
    'sweatDescription',
    L('What was noticed overnight', 'ما لوحظ أثناء الليل'),
    L(
      'What did you or someone else notice overnight, and when in relation to sleep?',
      'وش لاحظت أنت أو غيرك بالليل؟ ومتى بالنسبة لوقت النوم؟',
    ),
    L('Overnight observations were described as {}.', 'ما لوحظ ليلًا بحسب الإفادة {}.'),
    { ...text, when: possible('nightSweats') },
  ),
  sleep(
    'sweatSoaked',
    L('Soaked clothes or bedding', 'ابتلال الملابس أو الفراش بالكامل'),
    L(
      'Has sweat soaked through your nightclothes or bedding?',
      'وصل العرق لدرجة إنه بلّل ملابس النوم أو الفراش بالكامل؟',
    ),
    L('sweat soaking through nightclothes or bedding', 'ابتلال ملابس النوم أو الفراش بالكامل من التعرّق'),
    { ...reported, also: ['lymphadenopathy', 'weightLoss', 'recurrentInfections'], ref: 'nightAdvice' },
  ),
  sleep(
    'sweatChange',
    L('Clothing or bedding changes', 'تبديل الملابس أو الفراش'),
    L(
      'What needed changing, if anything, and how often during the night?',
      'وش احتجت تغيّر، إن وُجد؟ وكم مرّة بالليلة؟',
    ),
    L('Changes of clothes or bedding were described as {}.', 'تبديل الملابس أو الفراش بحسب الإفادة {}.'),
    { ...text, when: is('sweatSoaked'), ref: 'nightAdvice' },
  ),
  sleep(
    'sweatCool',
    L('Sweating in a cool setting', 'التعرّق في جو بارد نسبيًا'),
    L(
      'Has it happened even when the room was cool and the covers were light?',
      'صار معك حتى يوم كانت الغرفة باردة والغطا خفيف؟',
    ),
    L('night sweating in a cool room with light bedding', 'تعرّق ليلي في غرفة باردة مع غطاء خفيف'),
    { ...reported, ref: 'nightAdvice' },
  ),
  sleep(
    'sweatEnvironment',
    L('Room, clothing and covers', 'الغرفة والملابس والأغطية'),
    L(
      'What were the room, clothing and covers like? What difference did any changes make?',
      'كيف كان جو الغرفة ووش كنت لابس ومتغطّي فيه؟ وش اختلف إذا تغيّر شي منها؟',
    ),
    L(
      'Sleeping conditions and any changes were described as {}.',
      'ظروف النوم وأي تغيّرات فيها بحسب الإفادة {}.',
    ),
    { ...text, ...reported },
  ),
  sleep(
    'sweatNights',
    L('Nights affected in the past week', 'عدد الليالي خلال الأسبوع الماضي'),
    L(
      'On how many of the last seven nights did you notice sweating?',
      'من آخر سبع ليالٍ، كم ليلة لاحظت فيها تعرّق؟',
    ),
    L('Sweating affected {} of the last seven nights.', 'عدد ليالي التعرّق في الأسبوع الماضي {}.'),
    { ...reported, field: number(0, 7, '/ 7', 'من ٧') },
  ),
  sleep(
    'sweatRegular',
    L('Regular night sweating', 'تكرّر التعرّق الليلي بانتظام'),
    L('Has this been happening regularly at night?', 'يتكرّر معك التعرّق بالليل بشكل منتظم؟'),
    L('regular episodes of night sweating', 'تكرّر التعرّق الليلي بانتظام'),
    { ...reported, priority: 'critical', ref: 'nightAdvice' },
  ),
  sleep(
    'sweatPattern',
    L('Frequency, duration and course', 'التكرار والمدّة والمسار'),
    L(
      'How often does it happen, how long does a spell last and how has that changed?',
      'كم مرّة يتكرّر؟ كم تستمرّ المرّة الوحدة ووش تغيّر مع الوقت؟',
    ),
    L(
      'The frequency, duration and course of sweating were described as {}.',
      'تكرار التعرّق ومدّته ومساره بحسب الإفادة {}.',
    ),
    { ...reported, ...text },
  ),
  sleep(
    'sweatWakes',
    L('Waking because of sweating', 'الاستيقاظ بسبب التعرّق'),
    L('Has the sweating itself woken you up?', 'التعرّق نفسه صحّاك من النوم؟'),
    L('being woken by sweating', 'الاستيقاظ بسبب التعرّق'),
    { ...reported, priority: 'critical', ref: 'nightAdvice' },
  ),
  sleep(
    'sweatSleep',
    L('Returning to sleep', 'العودة إلى النوم'),
    L(
      'How often did you wake and how easy was it to get back to sleep?',
      'كم مرّة صحيت؟ وكيف كانت رجعتك للنوم؟',
    ),
    L(
      'Sleep interruption and return to sleep were described as {}.',
      'انقطاع النوم والعودة إليه بحسب الإفادة {}.',
    ),
    { ...text, when: is('sweatWakes') },
  ),
  sleep(
    'sweatWorry',
    L('Concern about night sweats', 'القلق من التعرّق الليلي'),
    L('Are these night sweats worrying you?', 'التعرّق بالليل مقلقك؟'),
    L('concern about night sweats', 'القلق من التعرّق الليلي'),
    { ...reported, priority: 'critical', ref: 'nightAdvice' },
  ),
  sleep(
    'sweatPrior',
    L('Earlier spells', 'نوبات سابقة'),
    L(
      'Before this episode, had you ever had similar night sweats?',
      'قبل هالفترة، سبق جاك تعرّق بالليل مثل كذا؟',
    ),
    L('previous similar night sweats', 'نوبات سابقة مماثلة من التعرّق الليلي'),
    reported,
  ),
  sleep(
    'sweatPriorDetail',
    L('Earlier pattern and assessment', 'النمط والتقييم السابقان'),
    L(
      'When was that, how did it settle and what were you told about any checks?',
      'متى كان؟ كيف خفّ ووش قالوا لك عن أي فحوصات وقتها؟',
    ),
    L(
      'Earlier sweating and any assessment were described as {}.',
      'التعرّق السابق وأي تقييم له بحسب الإفادة {}.',
    ),
    { ...text, when: is('sweatPrior') },
  ),
  associated(
    'sweatDay',
    L('Daytime sweating', 'التعرّق نهارًا'),
    L(
      'Around this time, have you also been sweating more than usual during the day?',
      'هالفترة، صرت تتعرّق بالنهار أكثر من المعتاد؟',
    ),
    L('increased daytime sweating', 'زيادة التعرّق نهارًا'),
  ),
  associated(
    'sweatDayDetail',
    L('Sites and triggers by day', 'مواضع التعرّق ومحفّزاته نهارًا'),
    L(
      'Where do you sweat during the day and what tends to bring it on?',
      'وين يجيك التعرّق بالنهار ووش عادةً يسبّبه؟',
    ),
    L(
      'Daytime sites and triggers were described as {}.',
      'مواضع التعرّق نهارًا ومحفّزاته بحسب الإفادة {}.',
    ),
    { ...text, when: is('sweatDay') },
  ),
  associated(
    'sweatFlush',
    L('Hot flushes', 'هبّات الحرارة'),
    L('Have you had sudden waves of heat?', 'تجيك هبّات حرارة فجأة؟'),
    L('hot flushes', 'هبّات حرارة'),
  ),
  associated(
    'sweatFlushTiming',
    L('Timing of hot flushes', 'توقيت هبّات الحرارة'),
    L(
      'When do they happen, how long do they last and what else do you notice?',
      'متى تجيك وكم تستمر ووش تلاحظ معها؟',
    ),
    L(
      'The timing and features of hot flushes were described as {}.',
      'توقيت هبّات الحرارة وصفاتها بحسب الإفادة {}.',
    ),
    { ...text, when: is('sweatFlush') },
  ),
  associated(
    'sweatCycle',
    L('Menstrual changes if relevant', 'تغيّرات الدورة الشهرية إن انطبق ذلك'),
    L(
      'In private, if relevant and comfortable, what changes, if any, have you noticed in your periods?',
      'على انفراد، إذا ينطبق عليك ويناسبك تجاوب، وش لاحظت من تغيّر في الدورة الشهرية إن وُجد؟',
    ),
    L(
      'Menstrual history around this time was described as {}.',
      'تاريخ الدورة الشهرية خلال هذه الفترة بحسب الإفادة {}.',
    ),
    { ...text, priority: 'optional' },
  ),
  associated(
    'sweatSugar',
    L('Reported low overnight glucose', 'إفادة بانخفاض السكّر ليلًا'),
    L(
      'Has a low blood sugar reading been noticed overnight during this period?',
      'هالفترة، سبق لاحظتوا قراءة منخفضة للسكّر بالليل؟',
    ),
    L('a low overnight glucose reading', 'قراءة منخفضة للسكّر ليلًا'),
    { priority: 'critical', ref: 'lowOvernight' },
  ),
  associated(
    'sweatReading',
    L('Recalled reading and timing', 'القراءة المتذكّرة وتوقيتها'),
    L(
      'What was the reading and unit, when was it taken and how did you feel then?',
      'كم كانت القراءة وبأي وحدة؟ متى قستوا ووش كنت تحسّ فيه وقتها؟',
    ),
    L(
      'The recalled glucose reading, timing and symptoms were {}.',
      'قراءة السكّر وتوقيتها والأعراض بحسب الإفادة {}.',
    ),
    { ...text, when: is('sweatSugar'), ref: 'lowOvernight' },
  ),
  associated(
    'sweatCough',
    L('Cough duration and course', 'مدّة السعال ومساره'),
    L(
      'When did the cough start, how long has it lasted and how has it changed?',
      'متى بدأت الكحّة وكم لها ووش تغيّر فيها؟',
    ),
    L('The duration and course of cough were described as {}.', 'مدّة السعال ومساره بحسب الإفادة {}.'),
    { ...text, when: is('cough'), ref: 'tbSaudi' },
  ),
]
