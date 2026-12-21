import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'drowsyDriving', 'critical', 'sleepDisturbance')
const ask = group('sleepPattern', 'sleepInterview', 'important', 'sleepDisturbance')
const witness = group('witness', 'saudiSleep', 'critical', 'sleepDisturbance')
const difficulty = { when: possible('sleepDifficulty'), ref: 'insomniaSymptoms' } as const
export const sleepPatternOpening = [
  check(
    'sleepHazardNow',
    L('Immediate danger from sleepiness', 'خطر فوري بسبب النعاس'),
    L(
      'We can talk privately and skip any question. Are you struggling to stay awake right now in a situation where someone could be hurt?',
      'نقدر نتكلّم على انفراد وتتجاوز أي سؤال. الحين يصعب عليك تبقى صاحي وأنت في وضع ممكن تتأذّى فيه أو يتأذّى غيرك؟',
    ),
    L(
      'current difficulty staying awake in a potentially dangerous situation',
      'صعوبة حاليّة في البقاء يقظًا في وضع قد يسبّب أذى',
    ),
  ),
]

export const sleepPatternHistory = [
  ask(
    'sleepSchedule',
    L('Bedtime, waking and shifts', 'مواعيد النوم والاستيقاظ والمناوبات'),
    L(
      'When do you usually go to bed and get up on workdays and days off? How has that changed, including with any shifts?',
      'متى تنام ومتى تقوم عادةً في أيام الدوام والإجازة؟ وش تغيّر، بما فيه أيام المناوبات إذا عندك؟',
    ),
    L('The sleep schedule and changes were described as {}.', 'مواعيد النوم وتغيّرها بحسب الإفادة {}.'),
    { field: free },
  ),
  ask(
    'sleepTiming',
    L('Frequency and course', 'التكرار والمسار'),
    L(
      'How many days or nights a week does this affect? When was the last time, and how has it changed?',
      'كم يوم أو ليلة بالأسبوع يصير لك هالشي؟ متى آخر مرّة ووش تغيّر؟',
    ),
    L(
      'The frequency and course of sleep concerns were described as {}.',
      'تكرار مشكلة النوم ومسارها بحسب الإفادة {}.',
    ),
    { field: free },
  ),
  ask(
    'sleepOpportunity',
    L('Opportunity for sleep', 'فرصة النوم'),
    L(
      'During this period, have you generally had enough time and a suitable place to sleep?',
      'خلال هالفترة، عادةً كان عندك وقت كافي ومكان مناسب للنوم؟',
    ),
    L('usually having enough time and a suitable place to sleep', 'توفّر وقت كافٍ ومكان مناسب للنوم عادةً'),
    { ref: 'sleepOpportunity' },
  ),
  ask(
    'sleepBarriers',
    L('Limits on sleep opportunity', 'ما يحدّ من فرصة النوم'),
    L(
      'What has limited your chance to sleep? When you do have the chance, how do you sleep?',
      'وش اللي قلّل فرصتك للنوم؟ وإذا توفّر الوقت والمكان كيف يكون نومك؟',
    ),
    L(
      'Limits on sleep opportunity and sleep when possible were described as {}.',
      'ما يحدّ من فرصة النوم وطبيعته عند توفّرها بحسب الإفادة {}.',
    ),
    { field: free, when: is('sleepOpportunity', false), ref: 'sleepOpportunity' },
  ),
  ask(
    'sleepInitiation',
    L('Difficulty falling asleep', 'صعوبة بدء النوم'),
    L('When you try to sleep, is it hard to fall asleep?', 'إذا حاولت تنام يصعب عليك تدخل في النوم؟'),
    L('difficulty initiating sleep', 'صعوبة بدء النوم'),
    difficulty,
  ),
  ask(
    'sleepLatency',
    L('Time to fall asleep', 'الوقت اللازم للنوم'),
    L(
      'About how long do you lie awake after trying to sleep? What seems to help or make it harder?',
      'تقريبًا كم تجلس صاحي بعد ما تحاول تنام؟ وش يسهّل النوم أو يصعّبه عليك؟',
    ),
    L(
      'Time awake before sleep and modifying factors were described as {}.',
      'مدّة اليقظة قبل النوم والعوامل المؤثّرة بحسب الإفادة {}.',
    ),
    { field: free, when: is('sleepInitiation') },
  ),
  ask(
    'sleepInterrupted',
    L('Interrupted sleep', 'تقطّع النوم'),
    L('Once asleep, do you wake up repeatedly?', 'بعد ما تنام، تصحى أكثر من مرّة؟'),
    L('repeated waking during sleep', 'تكرار الاستيقاظ أثناء النوم'),
    difficulty,
  ),
  ask(
    'sleepContinuity',
    L('Wakings and return to sleep', 'الاستيقاظ والعودة للنوم'),
    L(
      'How many times do you wake, what wakes you, and how long does it take to get back to sleep?',
      'كم مرّة تصحى، ووش يصحّيك، وكم يستغرق رجوعك للنوم؟',
    ),
    L(
      'Awakenings and return to sleep were described as {}.',
      'مرّات الاستيقاظ والعودة للنوم بحسب الإفادة {}.',
    ),
    { field: free, when: is('sleepInterrupted') },
  ),
  ask(
    'earlyWaking',
    L('Waking too early', 'الاستيقاظ المبكّر'),
    L(
      'Do you wake earlier than you want and find you cannot get back to sleep?',
      'تصحى أبكر من اللي تبيه وما تقدر ترجع تنام؟',
    ),
    L(
      'waking earlier than intended without being able to resume sleep',
      'الاستيقاظ قبل الموعد المرغوب وتعذّر العودة للنوم',
    ),
    { ref: 'insomniaSymptoms' },
  ),
  ask(
    'wakeTime',
    L('Actual and intended waking', 'الاستيقاظ الفعلي والمقصود'),
    L('When do you wake and when would you have liked to wake?', 'متى تصحى ومتى كنت ودّك تصحى؟'),
    L('Actual and intended waking times were {}.', 'وقتا الاستيقاظ الفعلي والمقصود بحسب الإفادة {}.'),
    { field: free, when: is('earlyWaking') },
  ),
  ask(
    'sleepLonger',
    L('Sleeping longer than usual', 'زيادة مدّة النوم'),
    L(
      'Have there been times when you slept much longer than usual?',
      'مرّت عليك أوقات نمت فيها أكثر بكثير من عادتك؟',
    ),
    L('periods of sleeping much longer than usual', 'فترات نوم أطول بكثير من المعتاد'),
    { ref: 'moodEpisodes' },
  ),
  ask(
    'longSleepPattern',
    L('Longer sleep and waking', 'النوم الأطول والاستيقاظ'),
    L(
      'How much extra sleep did you get? What was it like to wake up and get going?',
      'كم زاد نومك؟ وكيف كان الاستيقاظ وبداية يومك؟',
    ),
    L('Extra sleep and waking were described as {}.', 'النوم الإضافي والاستيقاظ بحسب الإفادة {}.'),
    { field: free, when: is('sleepLonger') },
  ),
  ask(
    'plannedNaps',
    L('Planned naps', 'القيلولة المقصودة'),
    L('Do you set aside time for naps?', 'تخصّص وقت للقيلولة؟'),
    L('planned naps', 'تخصيص وقت للقيلولة'),
  ),
  ask(
    'napTiming',
    L('Nap timing and effects', 'موعد القيلولة وأثرها'),
    L(
      'When and for how long do you nap? How do you feel afterwards?',
      'متى تاخذ قيلولة وكم مدّتها؟ وش تحس بعدها؟',
    ),
    L('Nap timing and effects were described as {}.', 'توقيت القيلولة وأثرها بحسب الإفادة {}.'),
    { field: free, when: is('plannedNaps') },
  ),
  ask(
    'sleepRoutine',
    L('Evening routine and stimulants', 'عادات ما قبل النوم والمنبّهات'),
    L(
      'What do you do before sleep, including screen use? When do you last use caffeine or nicotine, if at all?',
      'وش تسوّي قبل النوم، بما فيه استخدام الشاشات؟ ومتى آخر وقت تستخدم فيه كافيين أو نيكوتين إذا كنت تستخدمها؟',
    ),
    L(
      'The bedtime routine and any stimulant use were described as {}.',
      'روتين ما قبل النوم وتوقيت استخدام المنبّهات بحسب الإفادة {}.',
    ),
    { field: free },
  ),
  ask(
    'sleepHealth',
    L('Health, stress and sleep', 'الصحة والضغوط والنوم'),
    L(
      'What health changes, discomfort or worries have you noticed around the times your sleep changed?',
      'وقت ما تغيّر نومك، وش لاحظت من تغيّرات بصحّتك أو انزعاج أو هموم؟',
    ),
    L(
      'Health and circumstances around sleep changes were described as {}.',
      'الصحة والظروف المصاحبة لتغيّر النوم بحسب الإفادة {}.',
    ),
    { field: free },
  ),
  ask(
    'sleepRecurrence',
    L('Similar sleep problems before', 'مشكلات نوم مشابهة سابقًا'),
    L('Have you had a similar sleep problem before?', 'سبق وصارت لك مشكلة مشابهة بالنوم؟'),
    L('a previous similar sleep problem', 'مشكلة نوم مشابهة في السابق'),
  ),
  ask(
    'sleepIntervals',
    L('Earlier pattern and recovery', 'النمط السابق والتعافي'),
    L(
      'How did it compare and what was your sleep like in between?',
      'وش الفرق عن هالمرّة وكيف كان نومك بين المرّتين؟',
    ),
    L(
      'Earlier sleep problems and intervals were described as {}.',
      'مشكلات النوم السابقة والفترات الفاصلة بحسب الإفادة {}.',
    ),
    { field: free, when: is('sleepRecurrence') },
  ),
  witness(
    'observedBreathingChange',
    L('Pauses or gasping observed', 'توقّفات التنفّس أو اللهاث الملحوظ'),
    L(
      'While you were present during this period, did you see breathing pause or hear gasping during sleep?',
      'وقت ما كنت موجود في هالفترة، شفت التنفّس يتوقّف لحظات أو سمعت لهاث أثناء النوم؟',
    ),
    L(
      'direct observation of a breathing pause or gasping during sleep',
      'ملاحظة مباشرة لتوقّف التنفّس لحظات أو اللهاث أثناء النوم',
    ),
    { witness: true, when: is('mentalWitness') },
  ),
  witness(
    'breathingRecovery',
    L('Observed breathing and recovery', 'التنفّس والتعافي بحسب الشاهد'),
    L(
      'What exactly did you see or hear, how often, and what was breathing and responsiveness like afterwards?',
      'وش شفت أو سمعت بالضبط، وكم مرّة، وكيف كان التنفّس والتجاوب بعدها؟',
    ),
    L(
      'The events and subsequent breathing and responsiveness were described as {}.',
      'ما لوحظ من أحداث وتنفّس وتجاوب بعدها بحسب الإفادة {}.',
    ),
    { witness: true, field: free, when: is('observedBreathingChange'), priority: 'important' },
  ),
]
