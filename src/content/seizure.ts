import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'eventSequence', 'critical', 'seizure')
const before = group('before', 'eventSequence', 'important', 'seizure')
const during = group('during', 'seizureFeatures', 'important', 'seizure')
const witness = group('witness', 'seizureFeatures', 'important', 'seizure')
const direct = { witness: true, when: is('eventPermission') }
const recovery = group('recovery', 'eventSequence', 'important', 'seizure')
const detail = { field: free }

export const seizureHistory = [
  check(
    'firstSuspected',
    L('First suspected seizure', 'أول اشتباه بنوبة صرعية'),
    L(
      'Is this the first time you or someone else thought an episode might be a seizure?',
      'هذي أول مرة تظنّ أنت أو أحد غيرك إن اللي صار ممكن يكون نوبة صرعية؟',
    ),
    L('a first suspected seizure', 'اشتباه بنوبة صرعية للمرة الأولى'),
  ),
  check(
    'seizureFever',
    L('Fever around the event', 'حمّى قرب وقت النوبة'),
    L('Did you have a fever around the time of this episode?', 'جاتك حرارة قريب من وقت هالنوبة؟'),
    L('fever around the event', 'حمّى قرب وقت النوبة'),
    { ref: 'seizureFeatures' },
  ),
  before(
    'fromSleep',
    L('Onset during sleep', 'بداية النوبة أثناء النوم'),
    L(
      'As far as you know, did this start while you were asleep?',
      'على حدّ علمك، بدأت النوبة وأنت نايم؟',
    ),
    L('onset during sleep', 'بداية النوبة أثناء النوم'),
  ),
  before(
    'sensoryWarning',
    L('Unusual sensation at onset', 'إحساس غير معتاد عند البداية'),
    L(
      'Just before or as this started, did you notice an unusual sensation such as a strange smell or taste?',
      'قبلها مباشرة أو مع بدايتها، حسّيت بشي مو معتاد مثل ريحة أو طعم غريب؟',
    ),
    L('an unusual sensation just before or at onset', 'إحساس غير معتاد قبيل النوبة أو عند بدايتها'),
    { ref: 'seizureFeatures' },
  ),
  before(
    'sensorySequence',
    L('Sensation and timing', 'الإحساس وتوقيته'),
    L(
      'What was it like, how long did it last and what came next?',
      'كيف كان الإحساس وكم استمرّ ووش صار بعده؟',
    ),
    L('The sensation and its timing were described as {}.', 'وصف الإحساس وتوقيته بحسب الإفادة {}.'),
    { ...detail, when: is('sensoryWarning'), ref: 'seizureFeatures' },
  ),
  before(
    'seizureMedicine',
    L('Medicines to prevent seizures', 'أدوية الوقاية من النوبات'),
    L(
      'At the time, were you prescribed any medicine to prevent seizures?',
      'وقتها كان موصوف لك دواء للوقاية من النوبات الصرعية؟',
    ),
    L(
      'a prescription for seizure prevention at the time',
      'وصفة دوائية للوقاية من النوبات الصرعية وقتها',
    ),
  ),
  before(
    'seizureDoses',
    L('Recent doses and interruptions', 'الجرعات الأخيرة والانقطاعات'),
    L(
      'When were your last doses? Were any changed, missed or hard to get?',
      'متى أخذت آخر الجرعات؟ فيه جرعات تغيّرت أو فاتتك أو صعب عليك توفّرها؟',
    ),
    L(
      'Recent use of seizure medication was described as {}.',
      'الاستخدام الأخير لأدوية النوبات بحسب الإفادة {}.',
    ),
    { ...detail, when: is('seizureMedicine') },
  ),
  before(
    'seizureContext',
    L('Recent changes or illness', 'تغيّرات أو مرض مؤخرًا'),
    L(
      'In private, if comfortable, what changed beforehand, such as illness, blood sugar changes, stress or cutting down alcohol or sedatives?',
      'على انفراد وإذا يناسبك، وش تغيّر قبلها؟ مثل مرض أو تغيّر في السكّر أو ضغوط أو تقليل الكحول أو المهدّئات؟',
    ),
    L('Changes before the episode were described as {}.', 'التغيّرات السابقة للنوبة بحسب الإفادة {}.'),
    detail,
  ),
  during(
    'eventMovement',
    L('Movements recalled', 'حركات يتذكّرها الشخص'),
    L('Do you remember any part of your body moving on its own?', 'تذكر إن جزء من جسمك تحرّك من نفسه؟'),
    L('recall of involuntary movement during this episode', 'تذكّر حركة لا إرادية أثناء هذه النوبة'),
  ),
  during(
    'movementRecall',
    L('First movement and spread', 'بداية الحركة وانتشارها'),
    L(
      'Where did it start, what did it feel like and what happened next?',
      'وين بدأت الحركة وكيف حسّيت فيها ووش صار بعدها؟',
    ),
    L('The recalled movement and sequence were {}.', 'وصف الحركة المتذكّرة وتسلسلها {}.'),
    { ...detail, when: is('eventMovement') },
  ),
  witness(
    'observedStare',
    L('Staring or repeated blinking', 'تحديق أو رمش متكرّر'),
    L('Did you see a blank stare or repeated blinking?', 'لاحظت تحديق أو رمش متكرّر؟'),
    L('staring or repeated blinking during the episode', 'تحديق أو رمش متكرّر أثناء النوبة'),
    direct,
  ),
  witness(
    'observedTurn',
    L('Head turning to one side', 'التفات الرأس إلى جانب واحد'),
    L('Did you see the head turn to one side?', 'شفت الرأس يلتفت لجهة وحدة؟'),
    L('head turning to one side during the episode', 'التفات الرأس إلى جانب واحد أثناء النوبة'),
    { ...direct, ref: 'blackouts' },
  ),
  witness(
    'observedBehaviour',
    L('Other behaviour and timing', 'تصرّفات أخرى وتوقيتها'),
    L(
      'What else did the person do or say? How did the episode end?',
      'وش سوّى الشخص أو قال غير كذا؟ وكيف انتهت النوبة؟',
    ),
    L(
      'Other behaviour and the end of the episode were described as {}.',
      'التصرّفات الأخرى ونهاية النوبة {}.',
    ),
    { ...direct, ...detail, ref: 'eventSequence' },
  ),
  recovery(
    'priorSpell',
    L('Similar events before', 'نوبات مشابهة سابقة'),
    L(
      'Have you had similar episodes before, whether or not anyone identified a cause?',
      'سبق صار لك شي مشابه، سواء عرفتوا السبب أو لا؟',
    ),
    L('previous similar episodes', 'نوبات مشابهة سابقة'),
  ),
  recovery(
    'spellPattern',
    L('Frequency and comparison', 'التكرار والمقارنة'),
    L(
      'How often, when was the last one and how did the sequence and recovery compare?',
      'كم مرّة تتكرّر ومتى كانت آخر وحدة؟ وش الفرق في تسلسل اللي صار والتعافي؟',
    ),
    L(
      'The frequency and comparison with previous events were {}.',
      'تكرار النوبات والمقارنة بما سبق بحسب الإفادة {}.',
    ),
    { ...detail, when: is('priorSpell') },
  ),
  recovery(
    'spellAssessment',
    L('Previous assessment', 'تقييم سابق'),
    L(
      'What were you told about previous episodes, tests or care?',
      'وش قالوا لك عن النوبات السابقة أو الفحوصات أو الرعاية اللي تلقّيتها؟',
    ),
    L(
      'The account of earlier assessment or care was {}.',
      'إفادة الشخص عن التقييم أو الرعاية السابقة {}.',
    ),
    { ...detail, when: possible('priorSpell') },
  ),
]
