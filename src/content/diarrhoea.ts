import { habitPaths, transitPaths } from './catalog.ts'
import { L } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import { is, possible } from './sources.ts'

const urgent = group('urgent', 'diarrhoeaNiddk', 'critical', 'diarrhoea')
const bowel = group('bowel', 'looseHistory', 'important', 'diarrhoea')
const longCourse = group('bowel', 'chronicDiarrhoea', 'important', 'diarrhoea')
const related = group('associated', 'looseHistory', 'important', 'diarrhoea')
const exposure = group('exposures', 'acuteDiarrhoea', 'important', 'diarrhoea')
const text = { field: free }
const loose = { when: possible('looseEpisode') }
const chronic = { when: is('looseDuration', 'overFourWeeks'), ...text }

// Independent safety evidence remains accessible even if the complaint is disputed.
export const looseChecks = [
  urgent(
    'looseEpisode',
    L('Loose or watery stool', 'براز رخو أو مائي'),
    L(
      'Have you passed loose or watery stool during this episode, even if you usually go often?',
      'خلال هالنوبة، تبرّزت براز رخو أو مائي حتى لو عادتك تروح الحمام كثير؟',
    ),
    L('loose or watery stool during this episode', 'براز رخو أو مائي خلال النوبة'),
  ),
  urgent(
    'looseCount',
    L('Loose stools in 24 hours', 'عدد مرات البراز الرخو في ٢٤ ساعة'),
    L(
      'In the past 24 hours, how many times did you pass loose or watery stool as part of this episode?',
      'خلال آخر ٢٤ ساعة كم مرة تبرّزت براز رخو أو مائي ضمن هالنوبة؟',
    ),
    L(
      'The reported number of loose or watery stools in the past 24 hours was {}.',
      'عدد مرات البراز الرخو أو المائي خلال آخر ٢٤ ساعة حسب الإفادة {}.',
    ),
    { field: number(0, 200, 'stools', 'مرة') },
  ),
  urgent(
    'looseDuration',
    L('Duration of loose stools', 'مدة البراز الرخو'),
    L(
      'About how long have the loose stools lasted this time, including any gaps?',
      'تقريبًا كم استمرت فترة البراز الرخو هالمرة بما فيها الفواصل؟',
    ),
    L('The reported span of loose stools was {}.', 'المدة المذكورة للبراز الرخو هي {}.'),
    {
      ...loose,
      field: choice({
        short: L('up to two days', 'يومان أو أقل'),
        days: L('over two days but under a week', 'أكثر من يومين وأقل من أسبوع'),
        weeks: L('one to four weeks', 'من أسبوع إلى أربعة أسابيع'),
        overFourWeeks: L('over four weeks', 'أكثر من أربعة أسابيع'),
      }),
    },
  ),
  urgent(
    'looseNight',
    L('Night symptoms', 'أعراض ليلية'),
    L(
      'During this episode, have you passed loose stool at night, including after waking from sleep?',
      'في هالنوبة، تبرّزت براز رخو بالليل، بما فيه بعد ما صحيت من النوم؟',
    ),
    L('loose stools at night', 'براز رخو ليلًا'),
    { ref: 'looseHistory' },
  ),
  urgent(
    'loosePus',
    L('Material resembling pus', 'مادة تشبه الصديد'),
    L('Have you seen anything resembling pus in your stool?', 'شفت في البراز شيء يشبه الصديد؟'),
    L('material resembling pus in the stool', 'مادة تشبه الصديد في البراز'),
  ),
  urgent(
    'severeRectalPain',
    L('Severe rectal pain', 'ألم شديد في المستقيم'),
    L(
      'Have you had severe pain in or around your back passage during this episode?',
      'حسّيت بألم شديد داخل الشرج أو حوله خلال هالنوبة؟',
    ),
    L(
      'severe pain in or around the anus during this episode',
      'ألم شديد داخل الشرج أو حوله خلال النوبة',
    ),
  ),
  urgent(
    'frequentVomiting',
    L('Frequent vomiting', 'قيء متكرّر'),
    L('Have you been vomiting frequently during this episode?', 'هل تكرر الاستفراغ كثير خلال هالنوبة؟'),
    L('frequent vomiting during this episode', 'قيء متكرّر خلال النوبة'),
  ),
]

export const looseHistory = [
  bowel(
    'usualFrequency',
    L('Usual bowel frequency', 'عدد مرات التبرّز المعتاد'),
    L(
      'Before this change, how often did you usually pass stool in a day or week?',
      'قبل هالتغيّر، كم مرة كنت تتبرّز عادة في اليوم أو الأسبوع؟',
    ),
    L('Usual bowel frequency was described as {}.', 'عدد مرات التبرّز المعتاد حسب الإفادة {}.'),
    { ...text, also: habitPaths },
  ),
  bowel(
    'usualForm',
    L('Usual stool form', 'قوام البراز المعتاد'),
    L(
      'Before this episode, what was your stool usually like?',
      'قبل هالنوبة، كيف كان قوام البراز عادة؟',
    ),
    L('The usual stool consistency was described as {}.', 'وصف قوام البراز المعتاد {}.'),
    { ...text, also: habitPaths },
  ),
  bowel(
    'looseOnset',
    L('Onset and speed of change', 'البداية وسرعة التغيّر'),
    L(
      'When did your bowel habits change, how quickly and what else was happening then?',
      'متى تغيّرت عادتك في التبرّز وبأي سرعة؟ ووش كان يصير وقتها؟',
    ),
    L('The onset and circumstances were described as {}.', 'وصف بداية التغيّر وظروفه {}.'),
    { ...text, also: habitPaths },
  ),
  bowel(
    'looseForm',
    L('Stool consistency this time', 'قوام البراز هذه المرة'),
    L('Which best describes the stool during this episode?', 'أي وصف أقرب لقوام البراز خلال هالنوبة؟'),
    L('Stool during this episode was described as {}.', 'وُصف البراز خلال النوبة بأنه {}.'),
    {
      field: choice({
        water: L('watery', 'مائي'),
        soft: L('soft or mushy', 'ليّن أو عجيني'),
        formed: L('formed throughout', 'متماسك طوال الفترة'),
        varies: L('variable', 'متغيّر القوام'),
        other: L('of another consistency', 'بقوام آخر'),
      }),
    },
  ),
  bowel(
    'looseOutput',
    L('Amount and pattern', 'الكمية والنمط'),
    L(
      'How much passes each time? When was the last loose stool, and how have amount and frequency changed?',
      'كم الكمية كل مرة؟ متى آخر مرة كان البراز رخو، وكيف تغيّرت الكمية وعدد المرات؟',
    ),
    L(
      'The account of stool amounts, frequency and last loose stool was {}.',
      'الإفادة عن الكميات وعدد المرات وآخر براز رخو {}.',
    ),
    { ...loose, ...text },
  ),
  bowel(
    'loosePattern',
    L('Continuity', 'استمرارية الأعراض'),
    L(
      'Have there been days back to your usual stool pattern between bouts?',
      'فيه أيام رجع فيها التبرّز لعادتك بين النوبات؟',
    ),
    L(
      'intervals with the usual bowel pattern between bouts',
      'فترات عاد فيها التبرّز إلى النمط المعتاد بين النوبات',
    ),
    loose,
  ),
  bowel(
    'looseIntervals',
    L('Bouts and intervals', 'النوبات والفواصل'),
    L(
      'How long are the bouts and gaps? What changes when symptoms return?',
      'كم تستمر النوبات والفواصل؟ وش يتغيّر إذا رجعت الأعراض؟',
    ),
    L('The bouts and intervening periods were described as {}.', 'وصف النوبات والفترات بينها {}.'),
    { ...text, when: is('loosePattern') },
  ),
  bowel(
    'looseEarly',
    L('First days', 'الأيام الأولى'),
    L(
      'What happened in the hours before this began and how have symptoms changed since the first day?',
      'وش صار في الساعات اللي سبقت البداية؟ وكيف تغيّرت الأعراض من أول يوم؟',
    ),
    L(
      'The events before onset and early course were described as {}.',
      'وصف ما سبق البداية والمسار في الأيام الأولى {}.',
    ),
    {
      ...text,
      ref: 'acuteDiarrhoea',
      when: { op: 'any', terms: [is('looseDuration', 'short'), is('looseDuration', 'days')] },
    },
  ),
  longCourse(
    'looseLong',
    L('Pattern over weeks', 'النمط خلال الأسابيع'),
    L(
      'How has this varied from week to week? What was different on the worst days?',
      'كيف اختلفت الأعراض من أسبوع للثاني؟ وش كان مختلف في أسوأ الأيام؟',
    ),
    L('The reported course over successive weeks was {}.', 'المسار المذكور خلال الأسابيع المتتالية {}.'),
    chronic,
  ),
  longCourse(
    'looseFasting',
    L('Periods without eating', 'فترات دون أكل'),
    L(
      'If there have already been times without eating, what happened to the loose stools then?',
      'إذا سبق ومرّت عليك فترات بدون أكل، وش صار للبراز الرخو وقتها؟',
    ),
    L(
      'The account of symptoms during previous periods without food was {}.',
      'الإفادة عن الأعراض خلال فترات سابقة دون طعام {}.',
    ),
    chronic,
  ),
  longCourse(
    'looseWorkup',
    L('Previous assessment', 'تقييم سابق'),
    L(
      'What assessments have you had for this and what do you recall being told?',
      'وش التقييمات اللي صارت لك بخصوص هالموضوع؟ ووش تتذكر قالوا لك؟',
    ),
    L('The recalled assessment history was {}.', 'الإفادة عمّا يُذكر من التقييمات السابقة {}.'),
    chronic,
  ),
  longCourse(
    'looseNightDetail',
    L('Waking and timing', 'الاستيقاظ والتوقيت'),
    L(
      'Did the need to pass stool wake you, or were you already awake? How often?',
      'الحاجة للتبرّز صحّتك من النوم أو كنت صاحي؟ وكم مرة؟',
    ),
    L(
      'The timing of night symptoms relative to sleep was described as {}.',
      'وصف توقيت الأعراض الليلية بالنسبة للنوم {}.',
    ),
    { ...text, when: is('looseNight') },
  ),
  bowel(
    'looseUrgency',
    L('Urgent need to go', 'إلحاح للتبرّز'),
    L('Do you suddenly need to rush to the toilet?', 'تجيك فجأة حاجة ملحّة تروح الحمام؟'),
    L('an urgent need to pass stool', 'حاجة ملحّة للتبرّز'),
    { also: habitPaths },
  ),
  bowel(
    'looseTenesmus',
    L('Urge after passing stool', 'استمرار الحاجة بعد التبرّز'),
    L(
      'Does the urge remain even after you have passed stool?',
      'تبقى عندك رغبة في التبرّز حتى بعد ما تخلّص؟',
    ),
    L('a persistent urge after passing stool', 'استمرار الرغبة بعد التبرّز'),
    { also: habitPaths },
  ),
  bowel(
    'looseControl',
    L('Bowel control · ask privately', 'التحكم بالتبرّز · يُسأل على انفراد'),
    L(
      'In private, if comfortable answering, have you had any unintended leakage of stool?',
      'على انفراد وإذا يناسبك تجاوب، صار معك تسرّب براز بدون قصد؟',
    ),
    L('unintended stool leakage', 'تسرّب براز دون قصد'),
    { also: habitPaths },
  ),
  bowel(
    'looseAppearance',
    L('Other stool features', 'صفات أخرى للبراز'),
    L(
      'What colour and smell did you notice? Any oily film, greasy appearance or other changes?',
      'وش اللون والرائحة اللي لاحظتها؟ فيه طبقة زيتية أو شكل دهني أو تغيّرات ثانية؟',
    ),
    L('Stool appearance and odour were described as {}.', 'وصف مظهر البراز ورائحته {}.'),
    text,
  ),
  bowel(
    'looseBloodDetail',
    L('Possible blood and loose stool', 'ما يشبه الدم مع البراز الرخو'),
    L(
      'What did you see, how much, how often and was it mixed in, on the surface or separate?',
      'وش شفت وكم الكمية وكم مرة؟ كان مخلوط بالبراز أو على سطحه أو منفصل؟',
    ),
    L(
      'The account of possible blood with diarrhoea was {}.',
      'الإفادة عن احتمال وجود دم مع الإسهال {}.',
    ),
    { ...text, ref: 'giBleeding', when: possible('bloodyLoose') },
  ),
  related(
    'looseWeight',
    L('Weight compared with usual', 'الوزن مقارنة بالمعتاد'),
    L(
      'How does your weight compare with usual? Include any gain, loss or fluctuation and whether you measured it.',
      'كيف وزنك مقارنة بعادتك؟ هل زاد أو نقص أو تذبذب؟ وهل قسته؟',
    ),
    L(
      'The reported weight comparison and basis were {}.',
      'الإفادة عن مقارنة الوزن بالمعتاد وأساسها {}.',
    ),
    { ...text, also: habitPaths },
  ),
  related(
    'looseAppetite',
    L('Appetite', 'الشهية'),
    L('How has your appetite changed since this began?', 'كيف تغيّرت شهيّتك من بداية هالفترة؟'),
    L('Appetite was described as {}.', 'وصف الشهية {}.'),
    text,
  ),
  related(
    'looseFeverDetail',
    L('Fever and timing', 'الحمّى وتوقيتها'),
    L(
      'When did you feel feverish, for how long and what temperature, if any, do you recall measuring?',
      'متى حسّيت بالحرارة وكم استمرت؟ إذا قستها كم تتذكر كانت؟',
    ),
    L(
      'Reported fever timing and any recalled measurement were {}.',
      'الإفادة عن توقيت الحمّى وأي قياس يُذكر {}.',
    ),
    { ...text, also: transitPaths, when: is('giFever'), ref: 'acuteDiarrhoea' },
  ),
  related(
    'loosePainRelation',
    L('Pain and bowel movements', 'الألم والتبرّز'),
    L(
      'How did pain change before, during or after a bowel movement?',
      'كيف تغيّر الألم قبل التبرّز أو أثناءه أو بعده؟',
    ),
    L('Pain in relation to bowel movements was described as {}.', 'وصف علاقة الألم بالتبرّز {}.'),
    { ...text, also: transitPaths, when: is('giPain') },
  ),
  related(
    'looseImpact',
    L('Daily impact', 'الأثر اليومي'),
    L(
      'How has this affected your daily routine and ability to leave home?',
      'كيف أثّر هالشيء على يومك وقدرتك تطلع من البيت؟',
    ),
    L('The impact on daily life was described as {}.', 'وصف التأثير على الحياة اليومية {}.'),
    { ...text, also: transitPaths, ref: 'chronicDiarrhoea' },
  ),
  related(
    'looseJoints',
    L('Associated joint symptoms', 'أعراض المفاصل المصاحبة'),
    L('Have you had joint pains during this period?', 'حسّيت بألم في المفاصل خلال هالفترة؟'),
    L('joint pains during this period', 'آلام المفاصل خلال هذه الفترة'),
    { priority: 'optional' },
  ),
  exposure(
    'looseFood',
    L('Food and shared meals', 'الطعام والوجبات المشتركة'),
    L(
      'What did you eat before this started, including undercooked food or shared meals?',
      'وش أكلت قبل البداية، بما فيه أكل ما استوى تمام أو وجبات مشتركة؟',
    ),
    L('Recent food exposures were described as {}.', 'وصف التعرّضات الغذائية الأخيرة {}.'),
    text,
  ),
  exposure(
    'looseWater',
    L('Drinking and recreational water', 'مياه الشرب والسباحة'),
    L(
      'What water did you drink and where did you swim, if anywhere? Leave out specific locations.',
      'وش مصدر مياه الشرب؟ وإذا سبحت وش نوع الماء؟ بدون تحديد أماكن.',
    ),
    L('Reported water exposures were {}.', 'الإفادة عن التعرّض للمياه {}.'),
    text,
  ),
  exposure(
    'looseTravel',
    L('Recent travel', 'سفر حديث'),
    L('Have you travelled recently?', 'سافرت مؤخرًا؟'),
    L('recent travel', 'سفر حديث'),
  ),
  exposure(
    'looseTrip',
    L('Travel and symptom timing', 'السفر وتوقيت الأعراض'),
    L(
      'Which broad region and when in relation to symptoms? Please leave out exact locations.',
      'أي منطقة بشكل عام ومتى بالنسبة للأعراض؟ بدون مواقع محدّدة.',
    ),
    L('The region and timing of travel were reported as {}.', 'منطقة السفر وتوقيته حسب الإفادة {}.'),
    { ...text, when: is('looseTravel') },
  ),
  exposure(
    'looseContacts',
    L('Others with similar illness', 'أعراض مشابهة عند آخرين'),
    L(
      'Has anyone in close contact with you had similar symptoms around the same time?',
      'أحد خالطك عن قرب صار له شيء مشابه بنفس الفترة؟',
    ),
    L(
      'similar illness among close contacts around the same time',
      'أعراض مشابهة لدى مخالطين في الفترة نفسها',
    ),
  ),
  exposure(
    'looseSetting',
    L('Work and living setting', 'بيئة العمل والسكن'),
    L(
      'Is there contact with food preparation, care settings or shared accommodation? Please omit names.',
      'فيه ارتباط بتحضير الطعام أو أماكن الرعاية أو سكن مشترك؟ بدون ذكر أسماء.',
    ),
    L('Work or living exposures were described as {}.', 'وصف التعرّضات في العمل أو السكن {}.'),
    text,
  ),
  exposure(
    'looseAdmission',
    L('Recent hospital stay', 'تنويم حديث'),
    L('Have you been in hospital as an inpatient recently?', 'تنوّمت في مستشفى مؤخرًا؟'),
    L('a recent hospital stay', 'تنويم حديث في المستشفى'),
  ),
  exposure(
    'looseAntibiotic',
    L('Antibiotics within three months', 'مضادات حيوية خلال ثلاثة أشهر'),
    L(
      'Have you taken any antibiotics in the past three months, including any you are taking now?',
      'أخذت أي مضادات حيوية خلال آخر ثلاثة أشهر، بما فيها اللي تستخدمها الآن؟',
    ),
    L('antibiotic use in the past three months', 'استخدام مضادات حيوية خلال الأشهر الثلاثة الماضية'),
    { ref: 'looseHistory' },
  ),
  exposure(
    'looseAntibioticTiming',
    L('Antibiotic course', 'مدة المضاد الحيوي'),
    L(
      'Which antibiotic, when did you start or stop it and how did that compare with symptom onset?',
      'وش المضاد ومتى بدأت فيه أو وقفته بالنسبة لبداية الأعراض؟',
    ),
    L(
      'Antibiotic history and timing were described as {}.',
      'وصف تاريخ المضاد الحيوي وتوقيت استخدامه {}.',
    ),
    { ...text, when: possible('looseAntibiotic'), ref: 'looseHistory' },
  ),
  exposure(
    'looseLaxative',
    L('Laxatives or magnesium products', 'مليّنات أو مستحضرات المغنيسيوم'),
    L(
      'Have you used laxatives or products containing magnesium around this episode?',
      'استخدمت مليّنات أو مستحضرات فيها مغنيسيوم حول وقت هالنوبة؟',
    ),
    L(
      'use of laxatives or magnesium products around this episode',
      'استخدام مليّنات أو مستحضرات المغنيسيوم حول وقت النوبة',
    ),
    { ref: 'looseHistory' },
  ),
  exposure(
    'looseTriggers',
    L('Food triggers', 'الارتباط بأطعمة معيّنة'),
    L(
      'Have symptoms followed particular foods or drinks repeatedly? Which ones and after how long?',
      'تكررت الأعراض بعد أطعمة أو مشروبات معيّنة؟ وش هي وبعد كم من الوقت؟',
    ),
    L(
      'The account of food or drink triggers was {}.',
      'الإفادة عن ارتباط الأعراض بأطعمة أو مشروبات {}.',
    ),
    { ...text, also: habitPaths, ref: 'chronicDiarrhoea' },
  ),
  group('family', 'bowelFamily')(
    'familyDigestive',
    L('Family digestive conditions', 'أمراض هضمية في العائلة'),
    L(
      'Any digestive disorders or food intolerances in your family, such as coeliac disease? Please omit names.',
      'فيه أمراض هضمية أو عدم تحمّل أطعمة في العائلة، مثل السيلياك؟ بدون ذكر أسماء.',
    ),
    L('Family digestive history was described as {}.', 'وصف التاريخ العائلي للأمراض الهضمية {}.'),
    { ...text, relevantTo: ['diarrhoea'] },
  ),
]
