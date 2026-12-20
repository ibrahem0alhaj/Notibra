import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const opening = group('urgent', 'moodHistory', 'important', 'depressiveSymptoms')
const ask = group('mood', 'moodHistory', 'important', 'depressiveSymptoms')
export const moodOpening = [
  opening(
    'lowMood',
    L('Low mood', 'انخفاض المزاج'),
    L(
      'We can talk in private and skip any question. During this period, have you felt down, sad or empty?',
      'نقدر نتكلّم على انفراد وتتجاوز أي سؤال. خلال هالفترة، حسّيت بحزن أو ضيق في نفسك أو فراغ؟',
    ),
    L(
      'low mood, sadness or emptiness during this period',
      'انخفاض المزاج أو الحزن أو الشعور بالفراغ خلال هذه الفترة',
    ),
  ),
  opening(
    'lostInterest',
    L('Less interest or enjoyment', 'قلّة الاهتمام أو المتعة'),
    L(
      'Have you had less interest or pleasure in things you usually enjoy during this period?',
      'خلال هالفترة، قلّ اهتمامك أو استمتاعك بالأشياء اللي عادةً تستمتع فيها؟',
    ),
    L('reduced interest or enjoyment during this period', 'قلّة الاهتمام أو الاستمتاع خلال هذه الفترة'),
  ),
]
export const moodHistory = [
  ask(
    'moodPattern',
    L('Frequency and time of day', 'التكرار والوقت من اليوم'),
    L(
      'How often have you felt this way, for how much of the day, and when is it most noticeable?',
      'كم مرّة تحس بهالشعور، وكم يستمر من يومك، ومتى تحس فيه أكثر؟',
    ),
    L('The pattern of low mood was described as {}.', 'نمط انخفاض المزاج بحسب الإفادة {}.'),
    { field: free, when: is('lowMood') },
  ),
  ask(
    'interestExamples',
    L('Activities and enjoyment', 'الأنشطة والاستمتاع'),
    L(
      'What do you enjoy less, and what still brings you pleasure?',
      'وش الأشياء اللي صرت تستمتع فيها أقل، ووش اللي للحين يفرحك؟',
    ),
    L('Changes in enjoyment were described as {}.', 'التغيّرات في الاستمتاع بحسب الإفادة {}.'),
    { field: free, when: is('lostInterest') },
  ),
  ask(
    'moodCourse',
    L('Course of these changes', 'مسار التغيّرات'),
    L(
      'How have these changes developed? Have there been times when you felt like yourself again?',
      'كيف تغيّر شعورك مع الوقت؟ مرّت عليك أوقات حسّيت فيها إنك رجعت لطبيعتك؟',
    ),
    L('The reported course was {}.', 'مسار الأعراض بحسب الإفادة {}.'),
    { field: free, when: possible('lowMood', 'lostInterest') },
  ),
  ask(
    'moodContext',
    L('Circumstances at onset', 'الظروف عند البداية'),
    L(
      'If you are comfortable sharing, what was going on in your life around that time? No names, please.',
      'إذا يناسبك، وش كان يصير في حياتك وقتها؟ بدون أسماء.',
    ),
    L('Circumstances around onset were described as {}.', 'الظروف عند البداية بحسب الإفادة {}.'),
    { field: free },
  ),
  ask(
    'moodSleep',
    L('Change in sleep', 'تغيّر النوم'),
    L('Has your sleep changed during this period?', 'تغيّر نومك خلال هالفترة؟'),
    L('a change in sleep during this period', 'تغيّر النوم خلال هذه الفترة'),
  ),
  ask(
    'moodSleepDetail',
    L('Sleep pattern', 'نمط النوم'),
    L(
      'Compared with usual, how long do you sleep, and when is it difficult to sleep or wake up?',
      'مقارنة بعادتك، كم تنام ومتى يصعب عليك تنام أو تصحى؟',
    ),
    L('The sleep pattern was described as {}.', 'نمط النوم بحسب الإفادة {}.'),
    { field: free, when: possible('moodSleep') },
  ),
  ask(
    'moodAppetite',
    L('Appetite compared with usual', 'الشهيّة مقارنة بالمعتاد'),
    L('How has your appetite been compared with usual?', 'كيف شهيّتك مقارنة بعادتك؟'),
    L('Appetite was {}.', 'كانت الشهيّة {}.'),
    {
      field: choice({
        less: L('lower than usual', 'أقلّ من المعتاد'),
        same: L('unchanged', 'كالمعتاد'),
        more: L('greater than usual', 'أكثر من المعتاد'),
        varied: L('variable', 'متقلّبة'),
      }),
    },
  ),
  ask(
    'moodWeight',
    L('Weight change', 'تغيّر الوزن'),
    L('Has your weight changed during this period?', 'تغيّر وزنك خلال هالفترة؟'),
    L('weight change during this period', 'تغيّر الوزن خلال هذه الفترة'),
  ),
  ask(
    'moodWeightDetail',
    L('Amount and timing of weight change', 'مقدار تغيّر الوزن وتوقيته'),
    L(
      'How much did you gain or lose, over what time, and was it intentional?',
      'كم زاد أو نقص وزنك وخلال كم، وهل كان عن قصد؟',
    ),
    L('The weight change was described as {}.', 'تفاصيل تغيّر الوزن بحسب الإفادة {}.'),
    { field: free, when: is('moodWeight') },
  ),
  ask(
    'moodEnergy',
    L('Low energy', 'قلّة الطاقة'),
    L(
      'Have you had less energy than usual during this period?',
      'حسّيت إن طاقتك أقل من عادتك خلال هالفترة؟',
    ),
    L('less energy than usual', 'قلّة الطاقة مقارنة بالمعتاد'),
  ),
  ask(
    'moodFocus',
    L('Concentration and decisions', 'التركيز واتخاذ القرارات'),
    L(
      'Has it been harder than usual to concentrate or make decisions?',
      'صار أصعب عليك تركّز أو تتّخذ قرارات؟',
    ),
    L('difficulty concentrating or making decisions', 'صعوبة التركيز أو اتخاذ القرارات'),
  ),
  ask(
    'moodMovement',
    L('Change in movement or speech', 'تغيّر الحركة أو الكلام'),
    L(
      'Have you or others noticed a change in how fast you move or speak, or how easy it is to sit still?',
      'لاحظت أنت أو اللي حولك تغيّر في سرعة حركتك أو كلامك، أو صرت ما تقدر تجلس بهدوء؟',
    ),
    L('a change in movement or speech', 'تغيّر الحركة أو الكلام'),
  ),
  ask(
    'movementExample',
    L('Change noticed and by whom', 'التغيّر ومن لاحظه'),
    L('What changed and who noticed it? Please omit names.', 'وش اللي تغيّر ومين لاحظه؟ بدون أسماء.'),
    L('The change and who noticed it were described as {}.', 'وصف التغيّر ومن لاحظه بحسب الإفادة {}.'),
    { field: free, when: is('moodMovement') },
  ),
  ask(
    'moodWorth',
    L('Feelings of worthlessness', 'الشعور بانعدام القيمة'),
    L('During this time, have you felt that you have no worth?', 'خلال هالفترة، حسّيت إن ما لك قيمة؟'),
    L('feelings of worthlessness', 'شعور بانعدام القيمة'),
  ),
  ask(
    'moodGuilt',
    L('Self-blame', 'لوم النفس'),
    L('Have you been blaming yourself more than usual?', 'صرت تلوم نفسك أكثر من عادتك؟'),
    L('more self-blame than usual', 'زيادة لوم النفس عن المعتاد'),
  ),
  ask(
    'hopelessness',
    L('Loss of hope', 'فقدان الأمل'),
    L('Have you felt that things will not get better?', 'حسّيت إن الأمور ما راح تتحسّن؟'),
    L('a sense of hopelessness', 'شعور بفقدان الأمل'),
  ),
  ask(
    'moodWorry',
    L('Anxiety during this period', 'القلق خلال هذه الفترة'),
    L(
      'Have you also felt anxious or on edge during this period?',
      'خلال هالفترة، حسّيت بعد بقلق أو توتّر؟',
    ),
    L('anxiety during this period', 'قلق خلال هذه الفترة'),
  ),
  ask(
    'moodWorryTiming',
    L('Relative timing of anxiety', 'توقيت القلق بالنسبة للأعراض'),
    L(
      'When did the anxiety occur in relation to the other changes?',
      'متى جاك القلق بالنسبة للتغيّرات الثانية؟',
    ),
    L('Anxiety timing was described as {}.', 'توقيت القلق بحسب الإفادة {}.'),
    { field: free, when: is('moodWorry') },
  ),
  ask(
    'priorMood',
    L('Previous similar period', 'فترة مشابهة سابقة'),
    L('Have you had a separate period like this before?', 'سبق ومرّت عليك فترة ثانية تشبه هذي؟'),
    L('a previous similar period', 'فترة سابقة مشابهة'),
  ),
  ask(
    'priorMoodCourse',
    L('Earlier course and recovery', 'المسار السابق والتعافي'),
    L(
      'When was that, how long did it last and how did you feel in between?',
      'متى كانت وكم استمرّت وكيف كان شعورك بين الفترتين؟',
    ),
    L(
      'The previous period and interval were described as {}.',
      'تفاصيل الفترة السابقة وما تلاها بحسب الإفادة {}.',
    ),
    { field: free, when: is('priorMood') },
  ),
]
