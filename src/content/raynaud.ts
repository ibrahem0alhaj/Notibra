import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'digitDanger', 'critical', 'raynaud')
const colour = group('colour', 'rayHistory', 'important', 'raynaud')
const episode = { when: is('rayEpisode') }
const text = { field: free }

// Do not require a particular sequence of colours, a cold trigger or an existing diagnosis.
export const rayChecks = [
  check(
    'rayPersistent',
    L('Persistent pale or blue digit now', 'استمرار شحوب الإصبع أو ازرقاقه الآن'),
    L(
      'Is a finger or toe staying unusually pale or blue now without returning to its usual colour?',
      'فيه إصبع من يدك أو رجلك الحين باقي شاحب أو أزرق بشكل غير معتاد وما رجع للونه الطبيعي؟',
    ),
    L(
      'persistent unusual pallor or blue colour of a finger or toe now',
      'استمرار شحوب غير معتاد أو ازرقاق في إصبع يد أو قدم حاليًا',
    ),
  ),
  check(
    'raySevere',
    L('Severe digit pain now', 'ألم شديد في الأصابع الآن'),
    L(
      'Do you have severe pain in a finger or toe right now?',
      'عندك ألم شديد في أي إصبع من يدك أو رجلك الحين؟',
    ),
    L('severe finger or toe pain now', 'ألم شديد في إصبع يد أو قدم حاليًا'),
  ),
  check(
    'rayFeeling',
    L('New loss of sensation now', 'فقدان جديد للإحساس الآن'),
    L(
      'Is there any finger or toe where you recently lost feeling and still cannot feel anything?',
      'فقدت الإحساس مؤخرًا في أي إصبع من يدك أو رجلك وللحين ما تحسّ فيه؟',
    ),
    L(
      'new loss of sensation still present in a finger or toe',
      'فقدان حديث ومستمرّ للإحساس في إصبع يد أو قدم',
    ),
  ),
  check(
    'rayPower',
    L('New inability to move a digit', 'تعذّر تحريك إصبع مؤخرًا'),
    L(
      'Are you newly unable to move a finger or toe now? No need to try.',
      'صار فيه إصبع من يدك أو رجلك ما تقدر تحرّكه الحين؟ ما يحتاج تجرّب.',
    ),
    L('new inability to move a finger or toe now', 'تعذّر حديث لتحريك إصبع يد أو قدم حاليًا'),
  ),
  check(
    'rayUlcer',
    L('Open sore at a fingertip or toe', 'قرحة مفتوحة بطرف الإصبع'),
    L(
      'Do you have an open sore at the tip of any finger or toe now?',
      'فيه قرحة مفتوحة بطرف أي إصبع من يدك أو رجلك الحين؟',
    ),
    L('a current open sore at the tip of a finger or toe', 'قرحة مفتوحة بطرف إصبع يد أو قدم حاليًا'),
  ),
  check(
    'rayEpisode',
    L('Finger or toe colour changes', 'تغيّر لون الأصابع'),
    L(
      'During this episode, have any fingers or toes changed colour compared with usual?',
      'هالمرّة، تغيّر لون أي إصبع من يدك أو رجلك عن المعتاد؟',
    ),
    L(
      'a change in finger or toe colour during this episode',
      'تغيّر لون أصابع اليدين أو القدمين خلال هذه النوبة',
    ),
    { ref: 'rayHistory' },
  ),
  check(
    'rayLastUsual',
    L(
      'Last usual colour, sensation and movement',
      'آخر وقت كان فيه لون الأصابع وإحساسها وحركتها كالمعتاد',
    ),
    L(
      'Which fingers or toes are affected now? When did they last look, feel and move as usual?',
      'أي أصابع متأثّرة الحين؟ متى آخر مرّة كان لونها وإحساسها وحركتها مثل المعتاد؟',
    ),
    L(
      'Affected digits and last usual appearance, sensation and movement were described as {}.',
      'الأصابع المتأثّرة وآخر وقت كان فيه اللون والإحساس والحركة كالمعتاد بحسب الإفادة {}.',
    ),
    {
      ...text,
      when: {
        op: 'any',
        terms: [is('rayPersistent'), is('raySevere'), is('rayFeeling'), is('rayPower')],
      },
    },
  ),
  check(
    'rayUlcerDetail',
    L('Sore site and progression', 'موضع القرحة وتطوّرها'),
    L(
      'Which tip, when did the sore appear and how has it changed?',
      'طرف أي إصبع؟ متى طلعت القرحة وكيف تغيّرت؟',
    ),
    L(
      'The site and course of the digital sore were described as {}.',
      'موضع قرحة الإصبع ومسارها بحسب الإفادة {}.',
    ),
    { ...text, when: is('rayUlcer') },
  ),
]
export const rayHistory = [
  colour(
    'raySites',
    L('Digits and sides', 'الأصابع والجهات'),
    L(
      'Which fingers or toes and which sides looked different, if any? Were the thumbs involved?',
      'أي أصابع من اليدين أو الرجلين لاحظت تغيّر فيها إن وجد، وفي أي جهة؟ الإبهام تغيّر بعد؟',
    ),
    L('The affected fingers or toes were described as {}.', 'توزّع التغيّر على الأصابع بحسب الإفادة {}.'),
    { ...text, when: possible('rayEpisode') },
  ),
  colour(
    'rayColours',
    L('Colours and sequence', 'الألوان وتسلسلها'),
    L(
      'What colours did you or someone else see, and in what order? There may have been only one change.',
      'وش الألوان اللي لاحظتها أنت أو اللي معك وبأي ترتيب؟ ممكن يكون تغيّر واحد بس.',
    ),
    L('The observed colours and sequence were described as {}.', 'وُصفت الألوان وتسلسلها كما يلي {}.'),
    { ...text, when: possible('rayEpisode') },
  ),
  colour(
    'raySides',
    L('Sides affected', 'الجهات المتأثّرة'),
    L('Was the change on one side or both?', 'التغيّر كان بجهة وحدة أو الجهتين؟'),
    L('The colour change affected {}.', 'شمل تغيّر اللون {}.'),
    {
      ...episode,
      field: choice({
        one: L('one side only', 'جهة واحدة فقط'),
        both: L('both sides', 'الجهتين'),
        varies: L('different sides at different times', 'جهات مختلفة في أوقات متفرّقة'),
      }),
    },
  ),
  colour(
    'raySymmetry',
    L('Matching digits', 'تناظر الأصابع'),
    L(
      'Did matching fingers or toes change at the same time?',
      'تغيّر لون نفس الأصابع في اليمين واليسار بنفس الوقت؟',
    ),
    L('simultaneous colour change in matching digits', 'تغيّر لون أصابع متناظرة في الوقت نفسه'),
    { when: is('raySides', 'both') },
  ),
  colour(
    'rayDuration',
    L('Duration of a single change', 'مدّة تغيّر اللون في المرّة الواحدة'),
    L(
      'How long did a single colour change last, or how long has it lasted so far?',
      'كم قعد اللون متغيّر في المرّة الواحدة؟ وإذا مستمرّ، كم له للحين؟',
    ),
    L(
      'Duration of an individual colour change was reported as {}.',
      'مدّة تغيّر اللون في المرّة الواحدة بحسب الإفادة {}.',
    ),
    { ...text, ...episode },
  ),
  colour(
    'rayRecurs',
    L('Repeated spells', 'تكرار النوبات'),
    L('Has the colour changed on more than one occasion?', 'تكرّر تغيّر اللون أكثر من مرّة؟'),
    L('repeated spells of finger or toe colour change', 'تكرار نوبات تغيّر لون الأصابع'),
    episode,
  ),
  colour(
    'rayFrequency',
    L('First spell and frequency', 'أول نوبة والتكرار'),
    L(
      'When was the first time? How often does this happen and how has it changed over time?',
      'متى أول مرّة؟ كل كم يصير وكيف اختلف مع الوقت؟',
    ),
    L(
      'The first spell, frequency and course were described as {}.',
      'بداية النوبات وتكرارها ومسارها بحسب الإفادة {}.',
    ),
    { ...text, when: is('rayRecurs') },
  ),
  colour(
    'rayBetween',
    L('Between spells', 'بين النوبات'),
    L(
      'Do colour and sensation return completely to normal for you between spells?',
      'بين النوبات، يرجع اللون والإحساس مثل المعتاد تمامًا؟',
    ),
    L(
      'full return of usual colour and sensation between spells',
      'عودة اللون والإحساس تمامًا إلى المعتاد بين النوبات',
    ),
    { when: is('rayRecurs') },
  ),
  colour(
    'rayCold',
    L('Cold exposure', 'التعرّض للبرد'),
    L('Have you noticed a colour change after exposure to cold?', 'لاحظت تغيّر اللون بعد التعرّض للبرد؟'),
    L('a colour change after cold exposure', 'تغيّر اللون بعد التعرّض للبرد'),
    episode,
  ),
  colour(
    'rayWarm',
    L('Course after cold exposure', 'المسار بعد التعرّض للبرد'),
    L(
      'From previous experience only, what happened after leaving the cold or warming up?',
      'من اللي صار قبل فقط، وش لاحظت بعد ما ابتعدت عن البرد أو تدفّيت؟',
    ),
    L('The course after cold exposure was described as {}.', 'المسار بعد التعرّض للبرد بحسب الإفادة {}.'),
    { ...text, when: is('rayCold') },
  ),
  colour(
    'rayStress',
    L('Emotional stress', 'التوتّر النفسي'),
    L(
      'Have you noticed the colour change when feeling stressed or upset?',
      'لاحظت تغيّر اللون وقت التوتّر أو الزعل؟',
    ),
    L('a colour change during emotional stress', 'تغيّر اللون مع التوتّر النفسي'),
    episode,
  ),
  colour(
    'rayOther',
    L('Other circumstances', 'ظروف أخرى'),
    L(
      'What else have you noticed around these changes, including at work or after a medicine change?',
      'وش لاحظت بعد حول وقت تغيّر اللون، مثلًا في العمل أو بعد تغيير دواء؟',
    ),
    L(
      'Other circumstances around the colour change were described as {}.',
      'الظروف الأخرى المصاحبة لتغيّر اللون بحسب الإفادة {}.',
    ),
    { ...text, ...episode, ref: 'skinHistory' },
  ),
  colour(
    'rayPain',
    L('Pain during colour change', 'الألم أثناء تغيّر اللون'),
    L(
      'Did any of the affected fingers or toes hurt while the colour was different?',
      'وقت تغيّر اللون، وجعك أي إصبع من الأصابع اللي تغيّر لونها؟',
    ),
    L('pain in affected digits during colour change', 'ألم في الأصابع المتأثّرة أثناء تغيّر اللون'),
    episode,
  ),
  colour(
    'rayPainDetail',
    L('Timing and severity of pain', 'توقيت الألم وشدّته'),
    L(
      'What did the pain feel like, how bad was it and when did it start and ease relative to the colour change?',
      'وش طبيعة الألم وشدّته؟ متى بدأ ومتى خفّ بالنسبة لتغيّر اللون؟',
    ),
    L('The pain and its timing were described as {}.', 'الألم وتوقيته بحسب الإفادة {}.'),
    { ...text, when: is('rayPain') },
  ),
  colour(
    'raySensation',
    L('Altered sensation during colour change', 'تغيّر الإحساس أثناء تغيّر اللون'),
    L(
      'Did you have tingling or numbness during the colour change?',
      'حسّيت بتنميل أو خدر وقت تغيّر اللون؟',
    ),
    L('tingling or numbness during colour change', 'تنميل أو خدر أثناء تغيّر اللون'),
    { ...episode, ref: 'digitDanger' },
  ),
  colour(
    'rayRecovery',
    L('Return of sensation', 'عودة الإحساس'),
    L(
      'How did sensation change as time passed? What do you still feel now?',
      'كيف تغيّر الإحساس مع الوقت؟ وش باقي تحسّ فيه الحين؟',
    ),
    L('The course of altered sensation was described as {}.', 'مسار تغيّر الإحساس بحسب الإفادة {}.'),
    { ...text, when: is('raySensation'), ref: 'digitDanger' },
  ),
  colour(
    'rayPriorSores',
    L('Past sores on the digits', 'قرح سابقة في الأصابع'),
    L(
      'Have you had sores on your fingers or toes before this episode?',
      'سبق طلعت لك قرح في أصابع يدك أو رجلك قبل هالمرّة؟',
    ),
    L('prior finger or toe sores', 'قرح سابقة في أصابع اليدين أو القدمين'),
    { ref: 'skinTightness' },
  ),
  colour(
    'rayHealing',
    L('Previous healing', 'التئام القرح السابقة'),
    L(
      'Where were they, how long did they take to heal and what marks remained?',
      'وين كانت، كم أخذت لين التأمت ووش بقي مكانها؟',
    ),
    L(
      'The course of prior digital sores was described as {}.',
      'مسار قرح الأصابع السابقة بحسب الإفادة {}.',
    ),
    { ...text, when: is('rayPriorSores'), ref: 'digitDanger' },
  ),
]
