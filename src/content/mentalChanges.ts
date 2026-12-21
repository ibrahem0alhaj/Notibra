import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { safetyPaths, moodSleepPaths, perceptionPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

// Assess acute changes even when the person is unsure how to describe the experience.
const check = group('urgent', 'psychosisHistory', 'critical', 'hallucinations')
const ask = group('associated', 'thoughtChanges', 'important', 'hallucinations')
const witness = group('witness', 'acuteConfusion', 'critical', 'hallucinations')
const perceptionOnly = { also: perceptionPaths.filter((p) => p !== 'hallucinations') }
const changes = { also: [...perceptionOnly.also, 'behaviourChange' as const] }
const intake = { also: [...changes.also, ...moodSleepPaths] }
const acrossChanges = { also: [...intake.also, 'substanceUse' as const] }
const attention = { also: [...acrossChanges.also, 'functionalImpairment' as const] }
const intakeHistory = { also: [...intake.also, 'functionalImpairment' as const] }
export const changeChecks = [
  check(
    'attentionChange',
    L('New fluctuations in attention', 'تقلّب حديث في الانتباه'),
    L(
      'Over hours or days around this change, did your ability to follow a conversation start to come and go?',
      'خلال ساعات أو أيام حول هالتغيّر، صرت أحيانًا تقدر تتابع الكلام وأحيانًا يصعب عليك على غير عادتك؟',
    ),
    L('new fluctuations in attention over hours or days', 'تقلّب حديث في الانتباه خلال ساعات أو أيام'),
    { ...attention, ref: 'acuteConfusion' },
  ),
  check(
    'changeInjury',
    L('Recent head injury', 'إصابة حديثة بالرأس'),
    L(
      'Was there a recent injury to your head around this time?',
      'قريب من هالوقت، تعرّضت لإصابة بالرأس؟',
    ),
    L('a recent head injury around this time', 'إصابة حديثة بالرأس في هذه الفترة'),
    changes,
  ),
  check(
    'changeSeizure',
    L('Possible seizure', 'احتمال حدوث تشنّج'),
    L(
      'Around this time did you have what you or someone else thought might be a seizure?',
      'قريب من هالوقت، صار لك شي حسّيت أنت أو أحد غيرك إنه ممكن يكون نوبة تشنّج؟',
    ),
    L('a possible seizure around this time', 'احتمال حدوث نوبة تشنّج في هذه الفترة'),
    { also: [...changes.also, 'substanceUse', ...safetyPaths] },
  ),
  check(
    'changeHeadache',
    L('New or worsening headache', 'صداع جديد أو متفاقم'),
    L(
      'Have you had a new or worsening headache with this change?',
      'مع هالتغيّر جاك صداع جديد أو زاد الصداع اللي عندك؟',
    ),
    L('a new or worsening headache with this change', 'صداع جديد أو متفاقم مع هذا التغيّر'),
    changes,
  ),
  check(
    'postnatalOnset',
    L('Sudden change after giving birth', 'تغيّر مفاجئ بعد الولادة'),
    L(
      'Only if relevant and you feel comfortable answering, did this change begin suddenly soon after you gave birth?',
      'إذا السؤال يخصّك ويناسبك تجاوبين، هل بدأ هالتغيّر فجأة بعد ولادتك بفترة قصيرة؟',
    ),
    L('a sudden change soon after giving birth', 'تغيّر مفاجئ بعد الولادة بفترة قصيرة'),
    { ...perceptionOnly, ref: 'postnatalChange' },
  ),
  check(
    'severeAgitation',
    L('Severe agitation', 'هياج شديد'),
    L(
      'Has there been intense agitation or extreme restlessness during this time?',
      'خلال هالفترة صار فيه هياج شديد أو تململ شديد جدًا؟',
    ),
    L(
      'severe agitation or extreme restlessness during this period',
      'هياج أو تململ شديد خلال هذه الفترة',
    ),
    { ...acrossChanges, ref: 'sensoryChanges' },
  ),
]
export const changeHistory = [
  ask(
    'changeMedicalCourse',
    L('Timing of physical changes', 'توقيت التغيّرات الجسدية'),
    L(
      'Which change came first? What has persisted, and what assessment have you had so far?',
      'وش التغيّر اللي بدأ أول؟ وش اللي استمر، ووش التقييم اللي صار لك إلى الآن؟',
    ),
    L(
      'The physical changes and assessment were described as {}.',
      'التغيّرات الجسدية والتقييم بحسب الإفادة {}.',
    ),
    {
      ...changes,
      ref: 'psychosisHistory',
      field: free,
      when: possible(
        'attentionChange',
        'dizzyConfusion',
        'giFever',
        'changeInjury',
        'changeSeizure',
        'changeHeadache',
      ),
    },
  ),
  ask(
    'changeSleep',
    L('Recent sleep loss', 'نقص النوم مؤخرًا'),
    L('Have you slept less than usual around this time?', 'قريب من هالوقت، صار نومك أقل من عادتك؟'),
    L('less sleep than usual around this time', 'نوم أقل من المعتاد في هذه الفترة'),
    changes,
  ),
  ask(
    'changeSleepTiming',
    L('Sleep and timing', 'النوم وتوقيته'),
    L(
      'How much have you slept, and when did that change in relation to these experiences?',
      'كم ساعة صرت تنام ومتى تغيّر نومك بالنسبة للي صار؟',
    ),
    L('Sleep and timing were described as {}.', 'النوم وتوقيته بحسب الإفادة {}.'),
    { ...changes, field: free, when: is('changeSleep') },
  ),
  ask(
    'changeIntake',
    L('Medicines and substance changes', 'تغيّرات الأدوية والمواد'),
    L(
      'In private, did you start, stop or change a medicine, alcohol or another substance around this time?',
      'إذا يناسبك نتكلّم على انفراد، بديت أو وقّفت أو غيّرت استخدام دواء أو كحول أو مادة ثانية قريب من هالوقت؟',
    ),
    L(
      'a change in medicine, alcohol or other substance use around this time',
      'تغيّر استخدام الأدوية أو الكحول أو مواد أخرى في هذه الفترة',
    ),
    intakeHistory,
  ),
  ask(
    'changeIntakeTiming',
    L('Nature and order of changes', 'طبيعة التغيّرات وترتيبها'),
    L(
      'What changed, and when was the last use in relation to the start of this experience?',
      'وش تغيّر ومتى كان آخر استخدام بالنسبة لبداية هالتجربة؟',
    ),
    L('The change in use and timing were {}.', 'تغيّر الاستخدام وتوقيته بحسب الإفادة {}.'),
    { ...intakeHistory, field: free, when: possible('changeIntake') },
  ),
  ask(
    'changeMood',
    L('Mood around this time', 'المزاج في هذه الفترة'),
    L(
      'Has your mood been different from usual during this time?',
      'خلال هالفترة، تغيّر مزاجك عن المعتاد؟',
    ),
    L('a change in mood during this period', 'تغيّر المزاج في هذه الفترة'),
    changes,
  ),
  ask(
    'changeMoodTiming',
    L('Mood and sequence', 'المزاج وتسلسل التغيّرات'),
    L(
      'How did your mood change? Which experiences also happened when your mood was as usual?',
      'كيف تغيّر مزاجك؟ ووش من هالتجارب صار لك حتى لما كان مزاجك كالمعتاد؟',
    ),
    L('Mood and sequence were described as {}.', 'المزاج وتسلسل التغيّرات بحسب الإفادة {}.'),
    { ...changes, field: free, when: is('changeMood') },
  ),
  ask(
    'changePrior',
    L('Similar experience before', 'تجربة مشابهة سابقة'),
    L('Has anything like this happened on another occasion?', 'سبق وصار لك شي مشابه بوقت ثاني؟'),
    L('a similar experience on a previous occasion', 'تجربة مشابهة في وقت سابق'),
    { ...changes, ref: 'psychosisHistory' },
  ),
  ask(
    'changePriorCourse',
    L('Previous course and interval', 'المسار السابق والفترة الفاصلة'),
    L(
      'How did that compare, and how were things in between?',
      'وش الفرق عن هالمرّة، وكيف كنت بين المرّتين؟',
    ),
    L('The comparison and interval were described as {}.', 'المقارنة والفترة الفاصلة بحسب الإفادة {}.'),
    { ...changes, ref: 'psychosisHistory', field: free, when: is('changePrior') },
  ),
  witness(
    'observedConfusion',
    L('Sudden confusion observed', 'تشوّش مفاجئ لاحظه الشاهد'),
    L(
      'Did you notice the person suddenly become confused this time, even if it passed?',
      'لاحظت بنفسك إن الشخص صار عنده تشوّش مفاجئ بالتفكير هالمرّة حتى لو راح؟',
    ),
    L('sudden confusion during this episode', 'تشوّش مفاجئ خلال النوبة'),
    { ...attention, witness: true, when: is('mentalWitness') },
  ),
]
