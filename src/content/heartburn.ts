import { L } from '../domain/model.ts'
import { group, free, number } from './builder.ts'
import { is, possible } from './sources.ts'

const urgent = group('urgent', 'chestEmergency', 'critical', 'heartburn')
const burn = group('burning', 'burnHistory', 'important', 'heartburn')
const associated = group('associated', 'burnOverlap', 'important', 'heartburn')
const text = { field: free }
const described = { ...text, when: possible('burnEpisode') }
const scale = number(0, 10, '/ 10', 'من ١٠')

// The person may describe burning without calling it pain. Ask about both.
export const burnChecks = [
  urgent(
    'chestBurnNow',
    L('Chest burning now', 'حرقة في الصدر الآن'),
    L(
      'Is there a burning feeling in your chest right now, even if you would not call it pain?',
      'تحس الآن بحرقة في صدرك حتى لو ما تسمّيها ألم؟',
    ),
    L('a burning sensation in the chest now', 'حرقة في الصدر الآن'),
  ),
  urgent(
    'burnEarlier',
    L('Earlier chest burning', 'حرقة سابقة في الصدر'),
    L(
      'Earlier in this episode, did you feel burning in your chest, even if it settled?',
      'قبل الآن خلال هالنوبة حسّيت بحرقة في صدرك حتى لو راحت؟',
    ),
    L('chest burning earlier this episode', 'حرقة في الصدر في وقت سابق من النوبة'),
  ),
  urgent(
    'burnEpisode',
    L('Burning sensation', 'الإحساس بالحرقة'),
    L(
      'During this episode, have you felt burning anywhere in your chest, upper abdomen or throat?',
      'خلال هالنوبة، حسّيت بحرقان في الصدر أو أعلى البطن أو الحلق؟',
    ),
    L(
      'a burning sensation in the chest, upper abdomen or throat during this episode',
      'إحساس بالحرقة في الصدر أو أعلى البطن أو الحلق خلال النوبة',
    ),
    { ref: 'upperSaudi' },
  ),
  urgent(
    'burnExertion',
    L('Burning on exertion', 'حرقة مع المجهود'),
    L(
      'Has activity such as walking or climbing stairs brought on the burning?',
      'هل جاك الحرقان مع مجهود مثل المشي أو طلوع الدرج؟',
    ),
    L('burning brought on by activity', 'حرقة مع المجهود'),
    { ref: 'stable' },
  ),
  urgent(
    'burnSpread',
    L('Spread of chest discomfort', 'امتداد الانزعاج الصدري'),
    L(
      'Has any burning or discomfort in the chest spread to an arm, the jaw, neck or back?',
      'فيه حرقة أو انزعاج في الصدر امتدّ للذراع أو الفك أو الرقبة أو الظهر؟',
    ),
    L(
      'chest burning or discomfort spreading to an arm, the jaw, neck or back',
      'حرقة أو انزعاج صدري يمتد للذراع أو الفك أو الرقبة أو الظهر',
    ),
    { ref: 'acute' },
  ),
  urgent(
    'burnCompanions',
    L('Symptoms with chest discomfort', 'أعراض مع الانزعاج الصدري'),
    L(
      'With chest burning or discomfort have you had marked sweating, nausea, vomiting or shortness of breath?',
      'مع الحرقة أو الانزعاج بالصدر جاك تعرّق شديد أو غثيان أو استفراغ أو ضيق نفس؟',
    ),
    L(
      'marked sweating, nausea, vomiting or breathlessness with chest burning or discomfort',
      'تعرّق شديد أو غثيان أو قيء أو ضيق نفس مع حرقة أو انزعاج صدري',
    ),
    { ref: 'acute' },
  ),
  urgent(
    'burnCompanionDetail',
    L('Which symptoms and when', 'تحديد الأعراض وتوقيتها'),
    L(
      'Which symptoms, when in relation to the discomfort and which are present now?',
      'وش الأعراض بالتحديد؟ متى جات بالنسبة للانزعاج ووش اللي موجود الآن؟',
    ),
    L(
      'The symptoms with chest discomfort and their timing were described as {}.',
      'وُصفت الأعراض المصاحبة للانزعاج الصدري وتوقيتها على النحو الآتي {}.',
    ),
    { ...text, when: possible('burnCompanions') },
  ),
  urgent(
    'burnPersistentVomiting',
    L('Persistent vomiting', 'قيء مستمر'),
    L('Has vomiting persisted during this episode?', 'استمر معك الاستفراغ خلال هالنوبة؟'),
    L('persistent vomiting during this episode', 'قيء مستمر خلال النوبة'),
    { ref: 'burnOverlap' },
  ),
]

export const burnHistory = [
  burn(
    'burnDescription',
    L('First sensation', 'الإحساس الأول'),
    L(
      'What did you feel in your own words? When and how suddenly did it start, and what were you doing?',
      'وش حسّيت بالضبط؟ متى بدأ، فجأة أو بالتدريج، ووش كنت تسوي وقتها؟',
    ),
    L(
      'The sensation, onset and circumstances were described as {}.',
      'وُصف الإحساس وبدايته وظروفه على النحو الآتي {}.',
    ),
    text,
  ),
  burn(
    'burnLocation',
    L('Location and movement', 'المكان وانتقال الإحساس'),
    L(
      'Where does the burning start? Does it move anywhere, including towards your throat?',
      'وين يبدأ الحرقان؟ ينتقل لمكان ثاني مثل الحلق؟',
    ),
    L(
      'The location and movement of the burning were described as {}.',
      'وُصف مكان الحرقة وانتقالها على النحو الآتي {}.',
    ),
    { ...described, ref: 'burnOverlap' },
  ),
  burn(
    'burnTiming',
    L('Last spell and duration', 'آخر نوبة ومدتها'),
    L(
      'When was the most recent spell, how long did it last and has it stopped?',
      'متى آخر مرة حسّيت فيها بالأعراض وكم استمرّت؟ وهل راحت؟',
    ),
    L(
      'Timing and duration of the latest symptoms were described as {}.',
      'وُصف توقيت آخر الأعراض ومدتها على النحو الآتي {}.',
    ),
    { ...text, ref: 'acute' },
  ),
  burn(
    'burnCourse',
    L('Frequency and change', 'التكرار والتغيّر'),
    L(
      'How often does it happen, at what times, and how has this changed?',
      'كم مرة تتكرّر الأعراض وفي أي وقت؟ كيف تغيّر هذا مع الوقت؟',
    ),
    L(
      'Frequency, time of day and progression were described as {}.',
      'وُصف التكرار والوقت خلال اليوم ومسار الأعراض على النحو الآتي {}.',
    ),
    text,
  ),
  burn(
    'burnPeak',
    L('Worst burning', 'أشد حرقة'),
    L(
      'How strong was the worst burning this episode, from 0 for none to 10 for the strongest imaginable?',
      'كم كانت أشد حرقة خلال هالنوبة من صفر بدون حرقة إلى عشرة أقوى حرقة تتخيّلها؟',
    ),
    L('Peak burning intensity was rated {}/10.', 'بلغت شدة الحرقة في ذروتها {} من ١٠.'),
    { field: scale, when: is('burnEpisode') },
  ),
  burn(
    'burnCurrent',
    L('Current burning intensity', 'شدّة الحرقة الآن'),
    L(
      'On the same scale of 0 to 10, how strong is the burning now?',
      'على نفس المقياس من صفر إلى عشرة، كم شدّة الحرقة الآن؟',
    ),
    L('Current burning intensity was rated {}/10.', 'قُدّرت شدة الحرقة حاليًا بـ {} من ١٠.'),
    { field: scale, when: is('burnEpisode') },
  ),
  burn(
    'burnMeal',
    L('Relation to eating', 'العلاقة بالأكل'),
    L('Have you noticed any link with eating or drinking?', 'لاحظت أي علاقة بالأكل أو الشرب؟'),
    L('a perceived link with eating or drinking', 'ارتباط ملحوظ بالأكل أو الشرب'),
  ),
  burn(
    'burnMealDetail',
    L('Meals and interval', 'الوجبات والفاصل الزمني'),
    L(
      'What did you eat or drink, how much, and when did symptoms start or change relative to the meal?',
      'وش أكلت أو شربت وكم الكمية؟ متى بدأت الأعراض أو تغيّرت بالنسبة للوجبة؟',
    ),
    L(
      'Meals and symptom timing were described as {}.',
      'وُصفت الوجبات وتوقيت الأعراض على النحو الآتي {}.',
    ),
    { ...text, when: possible('burnMeal') },
  ),
  burn(
    'burnFlat',
    L('Lying down', 'الاستلقاء'),
    L('Do symptoms get worse when you lie down?', 'تزيد الأعراض إذا تمدّدت؟'),
    L('worsening symptoms when lying down', 'زيادة الأعراض عند الاستلقاء'),
  ),
  burn(
    'burnBend',
    L('Bending forward', 'الانحناء للأمام'),
    L('Do symptoms get worse when you bend forward?', 'تزيد الأعراض إذا انحنيت للأمام؟'),
    L('worsening symptoms when bending forward', 'زيادة الأعراض عند الانحناء للأمام'),
  ),
  burn(
    'burnPosition',
    L('Timing with posture', 'توقيت الأعراض مع الوضعية'),
    L(
      'How soon after changing position do things change, and what happens when you sit up?',
      'بعد كم من تغيير وضعيتك تتغيّر الأعراض؟ ووش يصير إذا جلست باعتدال؟',
    ),
    L('Changes with position were described as {}.', 'وُصف تغيّر الأعراض مع الوضعية على النحو الآتي {}.'),
    { ...text, when: possible('burnFlat', 'burnBend') },
  ),
  burn(
    'burnNight',
    L('Night symptoms', 'الأعراض ليلًا'),
    L('Have symptoms occurred at night?', 'جاتك الأعراض بالليل؟'),
    L('symptoms at night', 'أعراض ليلية'),
  ),
  burn(
    'burnSleep',
    L('Timing during the night', 'توقيت الأعراض ليلًا'),
    L(
      'Did they wake you or were you awake already? What happened and when was the last meal?',
      'صحّتك الأعراض من النوم أو كنت صاحي؟ وش صار ومتى كانت آخر وجبة؟',
    ),
    L(
      'Night symptoms in relation to sleep and meals were described as {}.',
      'وُصفت الأعراض الليلية بالنسبة للنوم والوجبات على النحو الآتي {}.',
    ),
    { ...text, when: is('burnNight') },
  ),
  burn(
    'burnActivity',
    L('Activity and recovery', 'النشاط والتعافي'),
    L(
      'What activity, how much effort and how has that changed? What happens when you stop and how soon?',
      'أي نشاط وكم كان المجهود وكيف تغيّر؟ وش يصير إذا وقفت وبعد كم من الوقت؟',
    ),
    L(
      'Activity and changes after stopping were described as {}.',
      'وُصف النشاط والتغيّر بعد التوقف على النحو الآتي {}.',
    ),
    { ...text, ref: 'stable', when: possible('burnExertion') },
  ),
  burn(
    'burnChestComparison',
    L('Comparison with chest symptoms', 'المقارنة بأعراض الصدر'),
    L(
      'Describe the chest symptoms. Which felt the same as the burning, if any, and when did each occur?',
      'صف أعراض الصدر. أي منها كان مثل الحرقان إن وجد؟ متى حسّيت بكل واحد؟',
    ),
    L(
      'The comparison and timing of chest symptoms were described as {}.',
      'وُصفت المقارنة بين أعراض الصدر وتوقيتها على النحو الآتي {}.',
    ),
    {
      ...text,
      ref: 'acute',
      when: possible('giChest', 'now', 'chestHeavy', 'chestBurnNow', 'burnEarlier', 'effortChest'),
    },
  ),
  burn(
    'burnTaste',
    L('Sour or bitter taste', 'طعم حامض أو مرّ'),
    L('Have you noticed a sour or bitter taste in your mouth?', 'لاحظت طعم حامض أو مرّ في فمك؟'),
    L('a sour or bitter taste in the mouth', 'طعم حامض أو مرّ في الفم'),
  ),
  burn(
    'burnReturn',
    L('Return and other symptoms', 'رجوع المحتوى والأعراض الأخرى'),
    L(
      'When did anything come back up relative to the burning, position changes or sleep? How often?',
      'متى رجع الأكل أو السائل بالنسبة للحرقان أو تغيير الوضعية أو النوم؟ وكم مرة؟',
    ),
    L(
      'Timing and frequency of material returning to the mouth were described as {}.',
      'وُصف توقيت رجوع المحتوى إلى الفم وتكراره على النحو الآتي {}.',
    ),
    { ...text, ref: 'burnOverlap', when: is('regurgitation') },
  ),
  burn(
    'burnSwallow',
    L('Swallowing changes', 'تغيّرات البلع'),
    L(
      'What happened with swallowing, which foods or drinks were involved and how has this changed?',
      'وش صار وقت البلع؟ مع أي أكل أو شراب وكيف تغيّر مع الوقت؟',
    ),
    L(
      'The course of the swallowing symptoms was described as {}.',
      'وُصف مسار أعراض البلع على النحو الآتي {}.',
    ),
    { ...text, ref: 'swallowHistory', when: possible('swallowTrouble', 'swallowPain', 'foodStuckNow') },
  ),
  associated(
    'burnAppetite',
    L('Loss of appetite', 'فقدان الشهية'),
    L('Have you lost your appetite during this episode?', 'فقدت شهيتك خلال هالنوبة؟'),
    L('loss of appetite during this episode', 'فقدان الشهية خلال النوبة'),
    { priority: 'critical' },
  ),
  associated(
    'burnIntake',
    L('Food and fluid intake', 'تناول الطعام والسوائل'),
    L(
      'How much food and drink have you managed compared with usual? When was your last intake?',
      'كم قدرت تأكل وتشرب مقارنة بالمعتاد؟ ومتى آخر مرة؟',
    ),
    L(
      'Intake compared with usual was described as {}.',
      'وُصف الأكل والشرب مقارنة بالمعتاد على النحو الآتي {}.',
    ),
    { ...text, when: possible('burnAppetite', 'burnPersistentVomiting', 'weightLoss') },
  ),
  associated(
    'burnVoice',
    L('Cough or hoarseness', 'سعال أو بحّة'),
    L(
      'Have you had a persistent cough or a hoarse voice? If so, when?',
      'صار معك سعال مستمر أو بحّة بالصوت؟ إذا نعم متى؟',
    ),
    L('The account of cough or voice changes was {}.', 'الإفادة عن السعال أو تغيّر الصوت {}.'),
    text,
  ),
  burn(
    'burnPrior',
    L('Previous episodes', 'نوبات سابقة'),
    L('Have you felt something similar before?', 'سبق حسّيت بشيء مشابه قبل هالنوبة؟'),
    L('previous similar symptoms', 'أعراض مشابهة سابقة'),
  ),
  burn(
    'burnPriorDetail',
    L('Previous assessment', 'التقييم السابق'),
    L(
      'How did this compare with earlier episodes? What do you remember about any assessments?',
      'وش الفرق عن النوبات السابقة؟ وش تتذكّر من أي تقييمات سابقة؟',
    ),
    L('Previous symptoms and assessments were recalled as {}.', 'ورد عن الأعراض والتقييمات السابقة {}.'),
    { ...text, when: is('burnPrior') },
  ),
  burn(
    'burnRelief',
    L('Aggravation and relief', 'ما يزيد الأعراض أو يخفّفها'),
    L(
      'What else makes this worse or better? What have you already tried and what changed?',
      'وش غير كذا يزيد الأعراض أو يخفّفها؟ وش جرّبت ووش تغيّر؟',
    ),
    L(
      'Aggravating factors, relief and previous measures were described as {}.',
      'وُصفت عوامل زيادة الأعراض وتخفيفها وما جُرّب سابقًا على النحو الآتي {}.',
    ),
    text,
  ),
  burn(
    'burnImpact',
    L('Daily impact', 'الأثر اليومي'),
    L(
      'How do the symptoms affect your usual activities or rest?',
      'كيف تأثّرت أنشطتك اليومية أو راحتك بالأعراض؟',
    ),
    L(
      'The impact on usual activities and rest was described as {}.',
      'وُصف أثر الأعراض على النشاط المعتاد والراحة على النحو الآتي {}.',
    ),
    text,
  ),
]
