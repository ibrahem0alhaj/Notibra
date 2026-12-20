import { urinaryPaths } from './catalog.ts'
import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const urgent = group('urgent', 'bloatingNhs', 'critical', 'distension')
const size = group('distension', 'bloatingReview', 'important', 'distension')
const text = { field: free }
const appearance = possible('visibleNow', 'visibleEarlier')

// A sensation does not establish enlargement. Both can be explored independently.
export const distensionChecks = [
  urgent(
    'feltBloat',
    L('Feeling bloated', 'الإحساس بالانتفاخ'),
    L(
      'During this episode, have you felt full, tight or bloated in your abdomen, even if it looked the same?',
      'خلال هالنوبة، حسّيت بامتلاء أو شدّ أو انتفاخ في بطنك حتى لو شكله ما تغيّر؟',
    ),
    L(
      'a feeling of abdominal fullness, tightness or bloating',
      'إحساس بالامتلاء أو الشدّ أو الانتفاخ في البطن',
    ),
    { ref: 'gasSymptoms' },
  ),
  urgent(
    'suddenBellyPain',
    L('Sudden severe abdominal pain', 'ألم شديد مفاجئ في البطن'),
    L(
      'Have you had severe abdominal pain that came on very suddenly during this episode, even if it eased?',
      'خلال هالنوبة، جاك ألم شديد في البطن بشكل مفاجئ جدًا حتى لو خفّ بعدها؟',
    ),
    L('sudden severe abdominal pain during the episode', 'ألم شديد مفاجئ في البطن خلال النوبة'),
  ),
  urgent(
    'noUrineNow',
    L('Unable to pass urine now', 'تعذّر التبوّل الآن'),
    L('Are you unable to pass any urine at all right now?', 'هل يتعذّر عليك التبوّل تمامًا الآن؟'),
    L('a current inability to pass any urine', 'تعذّر التبوّل تمامًا الآن'),
    { also: urinaryPaths },
  ),
  urgent(
    'reportedLump',
    L('Lump noticed', 'ملاحظة كتلة'),
    L(
      'Have you noticed a distinct lump in your abdomen during this episode?',
      'لاحظت كتلة في مكان محدّد في بطنك خلال هالنوبة؟',
    ),
    L(
      'having noticed a distinct abdominal lump during this episode',
      'ملاحظة كتلة محدّدة في البطن خلال النوبة',
    ),
  ),
  urgent(
    'difficultStool',
    L('Difficulty passing stool', 'صعوبة التبرّز'),
    L('Has it been difficult to pass stool during this episode?', 'واجهت صعوبة في التبرّز خلال هالنوبة؟'),
    L('difficulty passing stool during this episode', 'صعوبة في التبرّز خلال النوبة'),
  ),
]
export const distensionHistory = [
  size(
    'bloatStart',
    L('First change', 'أول تغيّر'),
    L(
      'What changed first, when and how quickly? What was happening then?',
      'وش أول تغيّر لاحظته ومتى؟ صار بسرعة أو بالتدريج؟ ووش كان يصير وقتها؟',
    ),
    L('The first change and speed of onset were described as {}.', 'وصف أول تغيّر وسرعة بدايته {}.'),
    text,
  ),
  size(
    'bloatProgress',
    L('Course over time', 'المسار مع الوقت'),
    L(
      'How have things changed since then, including any rapid worsening or times back to usual?',
      'كيف تغيّر الوضع من وقتها؟ فيه تدهور سريع أو فترات رجع فيها الوضع مثل قبل؟',
    ),
    L('The subsequent course was described as {}.', 'وصف المسار بعد ذلك {}.'),
    text,
  ),
  size(
    'bloatSensation',
    L('Sensation and site', 'الإحساس ومكانه'),
    L(
      'What does it feel like, where do you feel it and how strong is it?',
      'وش الإحساس بالضبط ووين تحس فيه ووش شدّته؟',
    ),
    L('Abdominal sensations were described as {}.', 'وصف الإحساس في البطن {}.'),
    { ...text, when: possible('feltBloat'), ref: 'gasSymptoms' },
  ),
  size(
    'bloatCourse',
    L('Pattern of bloating', 'نمط الإحساس بالانتفاخ'),
    L(
      'Has the feeling persisted, returned in spells or gone away after one spell?',
      'الإحساس استمر أو يروح ويرجع أو اختفى بعد مرّة واحدة؟',
    ),
    L('The feeling of bloating was described as {}.', 'وُصف الإحساس بالانتفاخ بأنه {}.'),
    {
      when: is('feltBloat'),
      ref: 'bloatingNhs',
      priority: 'critical',
      field: choice({
        persistent: L('persistent', 'مستمر'),
        recurrent: L('recurrent with gaps', 'متكرّر مع فواصل'),
        single: L('a single spell that settled', 'نوبة واحدة انتهت'),
      }),
    },
  ),
  size(
    'bloatGaps',
    L('Spells and intervals', 'النوبات والفواصل'),
    L(
      'How often does it return? How long do the spells and gaps last?',
      'كم مرة يرجع؟ وكم تستمر النوبات والفواصل بينها؟',
    ),
    L('The frequency, duration and gaps were described as {}.', 'وصف التكرار والمدة والفواصل {}.'),
    { ...text, when: is('bloatCourse', 'recurrent') },
  ),
  size(
    'sizeAccount',
    L('Basis for size comparison', 'أساس مقارنة الحجم'),
    L(
      'Who noticed a possible difference and how did they compare it with usual? What made it hard to tell? Please omit names.',
      'مين لاحظ الفرق المحتمل وكيف قارنه بالمعتاد؟ وش صعّب المقارنة؟ بدون أسماء.',
    ),
    L(
      'The basis and limits of the size comparison were described as {}.',
      'وصف أساس مقارنة حجم البطن وحدودها {}.',
    ),
    { ...text, when: appearance, ref: 'gasSymptoms' },
  ),
  size(
    'sizeCourse',
    L('Visible changes over time', 'تغيّر المظهر مع الوقت'),
    L(
      'Which part looked larger? When did the visible change start and how did it progress?',
      'أي جزء كان شكله أكبر؟ متى بدأ التغيّر الظاهر وكيف تطوّر؟',
    ),
    L(
      'The location and course of the reported visible change were described as {}.',
      'وصف مكان التغيّر الظاهر المُبلّغ عنه ومساره {}.',
    ),
    { ...text, when: { op: 'any', terms: [is('visibleNow'), is('visibleEarlier')] } },
  ),
  size(
    'bloatDay',
    L('Across the day', 'خلال اليوم'),
    L(
      'How do the feeling and appearance compare on waking, later in the day and overnight?',
      'كيف يختلف الإحساس وشكل البطن لما تصحى وخلال اليوم وبالليل؟',
    ),
    L(
      'The account of daily and overnight variation was {}.',
      'الإفادة عن التغيّر خلال النهار والليل {}.',
    ),
    text,
  ),
  size(
    'mealChange',
    L('Relation to meals', 'العلاقة بالوجبات'),
    L('Does anything change with meals or drinks?', 'فيه شيء يتغيّر مع الأكل أو الشرب؟'),
    L('a change in symptoms with eating or drinking', 'تغيّر الأعراض مع الأكل أو الشرب'),
  ),
  size(
    'mealDetail',
    L('Food, amount and timing', 'نوع الطعام وكميته وتوقيته'),
    L(
      'What foods or drinks, in what amounts, and how soon afterwards? How long does the change last?',
      'وش الأكل أو الشرب وكم الكمية؟ بعد كم من الوقت يصير التغيّر وكم يستمر؟',
    ),
    L('The account of food, drinks and timing was {}.', 'الإفادة عن الأطعمة والمشروبات والتوقيت {}.'),
    { ...text, when: possible('mealChange') },
  ),
  size(
    'earlyFull',
    L('Full sooner than usual', 'الشبع أبكر من المعتاد'),
    L(
      'Do you feel full before finishing your usual amount of food?',
      'تشبع قبل ما تكمّل كمية الأكل اللي تعوّدت عليها؟',
    ),
    L('feeling full before finishing a usual meal', 'الشبع قبل إكمال الوجبة المعتادة'),
    { also: ['weightLoss'] },
  ),
  size(
    'afterStool',
    L('After passing stool', 'بعد التبرّز'),
    L(
      'If you have passed stool, what changed, if anything, in how your abdomen felt or looked afterwards?',
      'إذا تبرّزت، وش تغيّر بعدها في إحساسك أو شكل بطنك إن كان فيه فرق؟',
    ),
    L(
      'The comparison before and after stool passage was {}.',
      'المقارنة قبل التبرّز وبعده حسب الإفادة {}.',
    ),
    text,
  ),
  size(
    'afterGas',
    L('After passing gas', 'بعد خروج الغازات'),
    L(
      'If you passed gas, what difference, if any, did you notice afterwards?',
      'إذا طلعت غازات، لاحظت أي فرق بعدها؟ وش كان؟',
    ),
    L(
      'The comparison before and after passing gas was {}.',
      'المقارنة قبل خروج الغازات وبعده حسب الإفادة {}.',
    ),
    { ...text, ref: 'gasSymptoms' },
  ),
  size(
    'swellingEmesis',
    L('Vomiting and abdominal changes', 'القيء وتغيّرات البطن'),
    L(
      'When did vomiting occur relative to any change in abdominal feeling or size? What happened afterwards?',
      'متى صار الاستفراغ بالنسبة لأي تغيّر في الإحساس أو حجم البطن؟ وش صار بعده؟',
    ),
    L(
      'Vomiting in relation to abdominal symptoms was described as {}.',
      'وصف توقيت القيء بالنسبة لأعراض البطن {}.',
    ),
    { ...text, when: is('giVomit'), ref: 'abdomen' },
  ),
  size(
    'lumpAccount',
    L('Description of reported lump', 'وصف الكتلة المذكورة'),
    L('Where did you notice it, when and how has it changed?', 'وين لاحظتها ومتى وكيف تغيّرت؟'),
    L('The reported lump was described as {}.', 'وصف الكتلة حسب الإفادة {}.'),
    { ...text, when: possible('reportedLump'), ref: 'bloatingNhs' },
  ),
  size(
    'surgerySequence',
    L('Symptoms relative to surgery', 'توقيت الأعراض بالنسبة للجراحة'),
    L(
      'How did the timing of these symptoms compare with your abdominal operation or operations?',
      'متى ظهرت هالأعراض بالنسبة لعملية أو عمليات البطن السابقة؟',
    ),
    L(
      'The reported timing of symptoms relative to abdominal surgery was {}.',
      'توقيت الأعراض بالنسبة لجراحة البطن حسب الإفادة {}.',
    ),
    { ...text, when: is('giOperation') },
  ),
  size(
    'bloatPrior',
    L('Previous episodes', 'نوبات سابقة'),
    L(
      'Before this episode, did you have a similar feeling or change in size?',
      'قبل هالنوبة، مرّ عليك إحساس مشابه أو تغيّر في حجم البطن؟',
    ),
    L(
      'a similar sensation or size change on previous occasions',
      'إحساس مشابه أو تغيّر مماثل في الحجم سابقًا',
    ),
  ),
  size(
    'bloatPriorDetail',
    L('Comparison with earlier episodes', 'المقارنة بالنوبات السابقة'),
    L(
      'How was this different and what do you recall about any previous assessment?',
      'وش اختلف هالمرة؟ ووش تتذكر عن أي تقييم سابق؟',
    ),
    L(
      'Comparison with previous episodes and recalled assessments was {}.',
      'المقارنة بالنوبات السابقة وأي تقييمات سابقة حسب الإفادة {}.',
    ),
    { ...text, when: is('bloatPrior') },
  ),
]
