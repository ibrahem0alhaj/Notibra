import { L, type Question } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import { movementPaths, deficitPaths, musclePaths } from './catalog.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'muscleProgression', 'critical', 'muscleWeakness')
const strength = group('function', 'muscleHistory', 'important', 'muscleWeakness')
const pain = group('pain', 'jointPainHistory', 'important', 'musclePain')
const associated = group('associated', 'muscleHistory', 'important', 'muscleWeakness')
const exposure = group('exposures', 'muscleStatin', 'important', 'musclePain')
const medication = group('medicines', 'muscleStatin')
const text = { field: free }
const weak = { when: is('muscleLoss') }
const sore = { when: is('muscleAche') }
const rating = { ...sore, field: number(0, 10, '/ 10', 'من ١٠'), ref: 'jointAssessment' as const }
const inBoth = (q: Question): Question =>
  q.scope === 'encounter'
    ? { ...q, relevantTo: musclePaths }
    : { ...q, also: [...musclePaths.filter((path) => path !== q.symptom), ...(q.also ?? [])] }

// A complaint choice never establishes reduced strength, pain or their coincidence.
export const muscleChecks = [
  check(
    'muscleSudden',
    L('Sudden loss of strength', 'ضعف مفاجئ'),
    L(
      'Did you suddenly lose strength anywhere this time, even if it returned?',
      'هالمرّة حسّيت فجأة إن قوتك قلّت في أي جزء من جسمك حتى لو رجعت؟',
    ),
    L('sudden loss of strength during this episode', 'فقدان مفاجئ للقوة خلال هذه النوبة'),
    { ref: 'suddenDeficit', also: [...deficitPaths, ...movementPaths] },
  ),
  check(
    'muscleRapid',
    L('Rapidly worsening weakness', 'ضعف يتفاقم بسرعة'),
    L(
      'Has any weakness been getting worse quickly during this episode?',
      'هالمرّة فيه ضعف قاعد يزيد بسرعة؟',
    ),
    L('rapidly worsening weakness during this episode', 'ضعف سريع التفاقم خلال هذه النوبة'),
    { also: [...deficitPaths, 'gaitDisturbance'] },
  ),
  check(
    'muscleAscending',
    L('Weakness spreading upwards', 'ضعف يمتدّ للأعلى'),
    L(
      'Has weakness spread up from your legs during this episode?',
      'هالمرّة بدأ الضعف في رجولك وامتدّ لفوق؟',
    ),
    L('weakness spreading upwards from the legs', 'ضعف يمتدّ من الساقين إلى الأعلى'),
    { also: [...deficitPaths, 'gaitDisturbance'] },
  ),
  check(
    'muscleSwallow',
    L('New swallowing difficulty', 'صعوبة جديدة في البلع'),
    L(
      'Have you developed trouble swallowing food, liquids or saliva this time?',
      'هالمرّة صارت عندك صعوبة جديدة في بلع الأكل أو السوائل أو الريق؟',
    ),
    L('new difficulty swallowing during this episode', 'صعوبة جديدة في البلع خلال هذه النوبة'),
    { ref: 'muscleBreathing', also: deficitPaths },
  ),
  check(
    'muscleDark',
    L('Very dark urine', 'بول داكن جدًا'),
    L(
      'Has your urine become very dark this time, like tea or cola?',
      'هالمرّة صار لون البول غامق مرّة مثل الشاي أو الكولا؟',
    ),
    L('urine turning very dark during this episode', 'تغيّر لون البول إلى داكن جدًا خلال هذه النوبة'),
    { ref: 'muscleBreakdown' },
  ),
  check(
    'muscleSevere',
    L('Severe muscle pain now', 'ألم عضلي شديد حاليًا'),
    L('Do you have severe muscle pain now?', 'عندك ألم شديد في العضلات الحين؟'),
    L('severe muscle pain now', 'ألم عضلي شديد حاليًا'),
    { ref: 'muscleBreakdown' },
  ),
  check(
    'muscleLoss',
    L('Reduced strength this episode', 'نقص القوة خلال النوبة'),
    L(
      'During this episode, did your muscles feel less strong than usual, apart from feeling tired or being limited by pain?',
      'هالمرّة حسّيت إن قوة عضلاتك أقل من المعتاد، غير التعب أو إن الألم يحدّ من حركتك؟',
    ),
    L('reduced muscle strength during this episode', 'نقص قوة العضلات خلال هذه النوبة'),
    { ref: 'muscleHistory', also: [...deficitPaths, ...movementPaths] },
  ),
  check(
    'muscleAche',
    L('Muscle pain this episode', 'ألم العضلات خلال النوبة'),
    L('Have you felt pain in your muscles during this episode?', 'هالمرّة حسّيت بألم في عضلاتك؟'),
    L('muscle pain during this episode', 'ألم في العضلات خلال هذه النوبة'),
    { ref: 'muscleHistory' },
  ),
  check(
    'muscleProgress',
    L('Timing and spread of weakness', 'توقيت الضعف وامتداده'),
    L(
      'When were you last at your usual strength? Where did weakness start, how quickly did it spread and what is still affected?',
      'متى آخر مرّة كانت قوتك مثل العادة؟ وين بدأ الضعف وبأي سرعة انتشر؟ ووش اللي باقي متأثّر؟',
    ),
    L(
      'The timing and spread of weakness were described as {}.',
      'توقيت الضعف وامتداده بحسب الإفادة {}.',
    ),
    {
      ...text,
      when: { op: 'any', terms: [is('muscleSudden'), is('muscleRapid'), is('muscleAscending')] },
    },
  ),
].map(inBoth)

export const muscleHistory = [
  check(
    'muscleUrineDetails',
    L('Urine changes and timing', 'تغيّرات البول وتوقيتها'),
    L(
      'When did your urine change? What colour and how much are you passing compared with usual?',
      'متى تغيّر البول؟ وش لونه وكم كميّته مقارنة بالمعتاد؟',
    ),
    L('Urine changes and timing were described as {}.', 'تغيّرات البول وتوقيتها بحسب الإفادة {}.'),
    { ...text, when: possible('muscleDark', 'lessUrine'), ref: 'muscleKidney' },
  ),
  strength(
    'muscleLimit',
    L('What limits activity', 'ما يحدّ النشاط'),
    L(
      'Think of a task you usually do. What gets in the way now, for example pain, tiredness or a lack of strength?',
      'فكّر في شي تسوّيه بالعادة. وش اللي يصعّبه عليك الحين، مثل الألم أو التعب أو نقص القوة؟',
    ),
    L(
      'The limitation during a usual task was described as {}.',
      'ما يحدّ من أداء مهمة معتادة بحسب الإفادة {}.',
    ),
    text,
  ),
  strength(
    'weakSites',
    L('Areas of weakness', 'مواضع الضعف'),
    L(
      'Where have you noticed less strength? Which side is affected?',
      'بأي جزء من جسمك حسّيت إن قوتك قلّت؟ وفي أي جهة؟',
    ),
    L('The distribution of weakness was described as {}.', 'وُصف توزّع الضعف كما يلي {}.'),
    { ...text, ...weak },
  ),
  strength(
    'weakSymmetry',
    L('Weakness on matching sides', 'تناظر الضعف'),
    L(
      'Are the same areas affected about equally on both sides?',
      'الضعف بنفس الأماكن وتقريبًا بنفس الدرجة في الجهتين؟',
    ),
    L(
      'similar weakness in corresponding areas on both sides',
      'ضعف متقارب الشدّة في مواضع متناظرة على الجانبين',
    ),
    weak,
  ),
  strength(
    'weakChair',
    L('Getting up from a chair', 'القيام من الكرسي'),
    L(
      'Have you found it harder to get up from a chair because of weakness? No need to try now.',
      'صار أصعب عليك تقوم من الكرسي بسبب الضعف؟ ما يحتاج تجرّب الحين.',
    ),
    L('difficulty rising from a chair because of weakness', 'صعوبة القيام من الكرسي بسبب الضعف'),
    { ...weak, also: ['neurologicalWeakness'] },
  ),
  strength(
    'weakReach',
    L('Raising the arms', 'رفع الذراعين'),
    L('Has weakness made it hard to reach above your head?', 'الضعف صعّب عليك ترفع يدينك فوق راسك؟'),
    L('difficulty reaching overhead because of weakness', 'صعوبة رفع الذراعين فوق الرأس بسبب الضعف'),
    { ...weak, also: ['neurologicalWeakness'] },
  ),
  strength(
    'weakGrip',
    L('Grip and fingers', 'القبضة والأصابع'),
    L(
      'Has your grip become weaker, for instance when holding a cup?',
      'ضعفت قبضة يدك، مثلًا إذا مسكت كوب؟',
    ),
    L('weaker grip', 'ضعف قبضة اليد'),
    { ...weak, also: ['neurologicalWeakness'] },
  ),
  strength(
    'weakUse',
    L('Repeated use', 'تكرار الحركة'),
    L('What happens to your strength when you repeat a movement?', 'وش يصير لقوتك إذا كرّرت نفس الحركة؟'),
    L('With repeated movement, the reported strength {}.', 'عند تكرار الحركة، {}.'),
    {
      also: ['neurologicalWeakness'],
      ...weak,
      ref: 'muscleBreathing',
      field: choice({
        falls: L('declines', 'تقلّ القوة'),
        rises: L('improves', 'تتحسّن القوة'),
        same: L('stays the same', 'لا تتغيّر القوة'),
        varies: L('varies', 'تتفاوت القوة'),
      }),
    },
  ),
  strength(
    'weakRest',
    L('Recovery after activity', 'التعافي بعد النشاط'),
    L('What happens after you rest, and how long does it take?', 'وش يصير إذا ارتحت؟ وكم يأخذ وقت؟'),
    L('The response to rest was described as {}.', 'الاستجابة للراحة بحسب الإفادة {}.'),
    { also: ['neurologicalWeakness'], ...text, when: is('weakUse', 'falls'), ref: 'muscleBreathing' },
  ),
  strength(
    'weakSensation',
    L('Numbness with weakness', 'خدر مصاحب للضعف'),
    L('Have you noticed numbness or tingling along with the weakness?', 'حسّيت بخدر أو تنميل مع الضعف؟'),
    L('numbness or tingling accompanying weakness', 'خدر أو تنميل مصاحب للضعف'),
    { ...weak, ref: 'muscleProgression' },
  ),
  strength(
    'weakSensorySites',
    L('Sensory distribution', 'توزّع تغيّر الإحساس'),
    L(
      'Where did the change in feeling start, and where did it spread?',
      'وين بدأ تغيّر الإحساس ولوين امتدّ؟',
    ),
    L(
      'The distribution of altered sensation was described as {}.',
      'توزّع تغيّر الإحساس بحسب الإفادة {}.',
    ),
    { ...text, when: is('weakSensation'), ref: 'muscleProgression' },
  ),
  strength(
    'weakLids',
    L('Drooping eyelids', 'تدلّي الجفن'),
    L(
      'Have you noticed either eyelid drooping this time?',
      'هالمرّة لاحظت إن جفن عينك ينزل، في عين وحدة أو الثنتين؟',
    ),
    L('eyelid drooping during this episode', 'تدلّي الجفن خلال هذه النوبة'),
    { also: ['neurologicalWeakness'], ref: 'muscleBreathing' },
  ),
  strength(
    'weakVision',
    L('Eye symptoms with repeated use', 'أعراض العين مع تكرار النشاط'),
    L(
      'How does the drooping change through the day and with activity?',
      'كيف يتغيّر نزول الجفن خلال اليوم ومع النشاط؟',
    ),
    L('The course of eye symptoms was described as {}.', 'مسار أعراض العين بحسب الإفادة {}.'),
    { also: ['neurologicalWeakness'], ...text, when: is('weakLids'), ref: 'muscleBreathing' },
  ),
  pain(
    'muscleSites',
    L('Painful muscles', 'العضلات المؤلمة'),
    L(
      'Which muscles hurt? Where did the pain start and which side hurts?',
      'أي عضلات تعوّرك؟ وين بدأ الألم وفي أي جهة؟',
    ),
    L('The sites of muscle pain were described as {}.', 'وُصفت مواضع ألم العضلات كما يلي {}.'),
    { ...text, ...sore },
  ),
  pain(
    'muscleBoth',
    L('Pain on both sides', 'الألم في الجانبين'),
    L('Do the same muscles hurt on both sides?', 'نفس العضلات تعوّرك في الجهتين؟'),
    L('pain in matching muscles on both sides', 'ألم في عضلات متناظرة على الجانبين'),
    { ...sore, ref: 'muscleStatin' },
  ),
  pain(
    'muscleQuality',
    L('Quality of muscle pain', 'طبيعة ألم العضلات'),
    L(
      'What does the muscle pain feel like? You can describe it in more than one way.',
      'كيف توصف ألم العضلات؟ ممكن توصفه بأكثر من طريقة.',
    ),
    L('Muscle pain was described as {}.', 'وُصف ألم العضلات كما يلي {}.'),
    { ...sore, ...text },
  ),
  pain(
    'musclePeak',
    L('Worst muscle pain', 'أشدّ ألم عضلي'),
    L(
      'How bad was the muscle pain at its worst this time, from 0 (none) to 10 (worst imaginable)?',
      'هالمرّة كم وصل ألم العضلات في أشدّه من صفر بدون ألم إلى عشرة أشدّ ألم تتخيّله؟',
    ),
    L('Peak muscle pain was {}/10.', 'بلغت أشدّ درجة لألم العضلات {} من ١٠.'),
    rating,
  ),
  pain(
    'muscleCurrent',
    L('Muscle pain now', 'ألم العضلات الآن'),
    L(
      'On that 0 to 10 scale, how bad is your muscle pain now?',
      'من صفر إلى عشرة، كم ألم العضلات الحين؟',
    ),
    L('Current muscle pain is {}/10.', 'شدة ألم العضلات حاليًا {} من ١٠.'),
    rating,
  ),
  pain(
    'muscleSpread',
    L('Spread of muscle pain', 'انتشار ألم العضلات'),
    L(
      'Has the muscle pain spread beyond where it started?',
      'انتشر ألم العضلات لأماكن ثانية غير اللي بدأ فيها؟',
    ),
    L('spread of muscle pain beyond the initial site', 'انتشار ألم العضلات خارج موضع بدايته'),
    sore,
  ),
  pain(
    'muscleSpreadSites',
    L('Sequence of painful sites', 'ترتيب مواضع الألم'),
    L('Where did the pain go next and in what order?', 'لوين انتقل الألم وبأي ترتيب؟'),
    L('The spread of muscle pain was described as {}.', 'انتشار ألم العضلات بحسب الإفادة {}.'),
    { ...text, when: is('muscleSpread') },
  ),
  pain(
    'muscleActivity',
    L('Activity, position and relief', 'النشاط والوضعية والتحسّن'),
    L(
      'How do activity, position and rest affect the pain? What else makes it better or worse?',
      'وش أثر المجهود والوضعية والراحة على الألم؟ وش بعد يخفّفه أو يزيده؟',
    ),
    L(
      'Factors affecting the muscle pain were described as {}.',
      'العوامل المؤثّرة في ألم العضلات بحسب الإفادة {}.',
    ),
    { ...text, ...sore },
  ),
  pain(
    'muscleOverlap',
    L('Pain and weakness together', 'تزامن الألم والضعف'),
    L(
      'Did the same muscles feel painful and weak at the same time?',
      'حسّيت بالألم والضعف بنفس العضلات وفي نفس الوقت؟',
    ),
    L('pain and weakness together in the same muscles', 'تزامن الألم والضعف في العضلات نفسها'),
    { ref: 'muscleHistory', when: { op: 'all', terms: [is('muscleAche'), is('muscleLoss')] } },
  ),
  associated(
    'muscleRash',
    L('New rash', 'طفح جديد'),
    L('Have you noticed a new rash around this time?', 'لاحظت طفح جديد على الجلد هالفترة؟'),
    L('a new rash around this episode', 'طفح جلدي جديد في فترة هذه النوبة'),
  ),
  associated(
    'muscleRashSites',
    L('Rash sites and timing', 'مواضع الطفح وتوقيته'),
    L(
      'Where did the rash appear? When was that compared with the muscle symptoms?',
      'وين طلع الطفح؟ ومتى طلع بالنسبة لأعراض العضلات؟',
    ),
    L('Sites and timing of the rash were described as {}.', 'مواضع الطفح وتوقيته بحسب الإفادة {}.'),
    { ...text, when: is('muscleRash') },
  ),
  associated(
    'muscleJoints',
    L('Joint symptoms', 'أعراض المفاصل'),
    L(
      'Have any joints hurt or swollen during this episode?',
      'هالمرّة صار فيه ألم أو انتفاخ في أي مفصل؟',
    ),
    L('joint pain or swelling during this episode', 'ألم أو تورّم مفصلي خلال هذه النوبة'),
  ),
  associated(
    'muscleFever',
    L('Fever with muscle symptoms', 'حمّى مع أعراض العضلات'),
    L('Did you feel feverish with these muscle symptoms?', 'حسّيت بحمّى مع أعراض العضلات هذي؟'),
    L('feeling feverish with the muscle symptoms', 'الشعور بالحمّى مع أعراض العضلات'),
  ),
  exposure(
    'muscleIllness',
    L('Preceding illness', 'مرض سابق للأعراض'),
    L('Were you ill in the weeks before this began?', 'مرضت في الأسابيع اللي سبقت هالمشكلة؟'),
    L('illness in the weeks before onset', 'مرض في الأسابيع السابقة لبداية الأعراض'),
    { ref: 'muscleProgression' },
  ),
  exposure(
    'muscleIllnessTime',
    L('Illness and interval', 'المرض والفاصل الزمني'),
    L(
      'What symptoms did you have and how long before this started?',
      'وش كانت الأعراض وقبل هالمشكلة بكم؟',
    ),
    L(
      'The preceding illness and interval were described as {}.',
      'المرض السابق والفاصل الزمني بحسب الإفادة {}.',
    ),
    { ...text, when: is('muscleIllness'), ref: 'muscleProgression' },
  ),
  exposure(
    'muscleHeatExposure',
    L('Heat exposure', 'التعرّض للحرارة'),
    L(
      'Were you in very hot conditions around the time this started?',
      'وقت ما بدأت المشكلة، كنت في مكان حرّه شديد؟',
    ),
    L('exposure to intense heat around onset', 'التعرّض لحرارة شديدة قرب بداية الأعراض'),
    { ref: 'muscleHeat' },
  ),
  exposure(
    'muscleEffort',
    L('Unusually strenuous activity', 'مجهود شديد غير معتاد'),
    L(
      'Did you do anything more strenuous than usual before this started?',
      'سويت مجهود أشدّ من المعتاد قبل ما تبدأ الأعراض؟',
    ),
    L('unusually strenuous activity before onset', 'مجهود شديد غير معتاد قبل بدء الأعراض'),
    { ref: 'muscleHeat' },
  ),
  exposure(
    'muscleExposureTime',
    L('Duration and timing', 'مدّة التعرّض وتوقيته'),
    L(
      'What were you doing and for how long? When did symptoms start in relation to that?',
      'وش كنت تسوي وكم استمرّيت؟ ومتى بدأت الأعراض بالنسبة لهالشي؟',
    ),
    L('Activity, duration and timing were described as {}.', 'النشاط ومدّته وتوقيته بحسب الإفادة {}.'),
    {
      ...text,
      ref: 'muscleHeat',
      when: { op: 'any', terms: [is('muscleHeatExposure'), is('muscleEffort')] },
    },
  ),
  medication(
    'statinUse',
    L('Statin history', 'استعمال الستاتين'),
    L(
      'Have you ever taken a cholesterol medicine from the statin group, such as atorvastatin?',
      'سبق استخدمت دواء للكوليسترول من مجموعة الستاتين، مثل أتورفاستاتين؟',
    ),
    L('current or previous statin use', 'استعمال أحد أدوية الستاتين حاليًا أو سابقًا'),
  ),
  medication(
    'statinDetails',
    L('Medicine and dates', 'الدواء والتواريخ'),
    L(
      'Which one? When did you start it, change the dose or stop it, if applicable?',
      'وش اسم الدواء؟ ومتى بدأت فيه أو تغيّرت الجرعة أو وقّفته إذا صار هالشي؟',
    ),
    L('The statin history was described as {}.', 'تفاصيل استعمال الستاتين بحسب الإفادة {}.'),
    { ...text, when: is('statinUse') },
  ),
  exposure(
    'statinDuring',
    L('Statin use around onset', 'استعمال الستاتين قرب بداية الأعراض'),
    L(
      'Were you taking a statin around the time these symptoms started?',
      'كنت تستخدم دواء من مجموعة الستاتين وقت ما بدأت هالأعراض؟',
    ),
    L('statin use around the onset of these symptoms', 'استعمال الستاتين قرب بداية هذه الأعراض'),
    { when: is('statinUse'), priority: 'critical' },
  ),
  exposure(
    'statinTiming',
    L('Symptoms relative to statin use', 'توقيت الأعراض بالنسبة لاستعمال الستاتين'),
    L(
      'How did the timing of these symptoms compare with starting the medicine or changing its dose?',
      'متى بدأت هالأعراض بالنسبة لبداية الدواء أو تغيير جرعته؟',
    ),
    L(
      'Timing relative to statin use was described as {}.',
      'توقيت الأعراض بالنسبة لاستعمال الستاتين بحسب الإفادة {}.',
    ),
    { ...text, when: is('statinDuring') },
  ),
].map(inBoth)

// A detailed baseline for weakness and the context of a painful injury belong
// to their respective presenting histories. Keep the safety screen in both.
export const weaknessHistory = [
  strength(
    'weakWalking',
    L('Change in walking ability', 'تغيّر القدرة على المشي'),
    L(
      'Has weakness changed how you walk or whether you can walk at all? Please do not try it now.',
      'غيّر الضعف طريقة مشيك أو قدرتك على المشي؟ ما يحتاج تجرّب الحين.',
    ),
    L('a change in walking ability because of weakness', 'تغيّر القدرة على المشي بسبب الضعف'),
    { also: ['neurologicalWeakness'], ...weak, ref: 'jointAssessment' },
  ),
  strength(
    'weakWalkingChange',
    L('Walking before and now', 'المشي سابقًا وحاليًا'),
    L(
      'How far could you walk before, and how far now? Any change in the support you need?',
      'كم كنت تقدر تمشي قبل وكم الحين؟ تغيّرت حاجتك لمساعدة وقت المشي؟',
    ),
    L(
      'Baseline and current walking ability were described as {}.',
      'القدرة على المشي سابقًا وحاليًا بحسب الإفادة {}.',
    ),
    { also: ['neurologicalWeakness'], ...text, when: is('weakWalking'), ref: 'jointAssessment' },
  ),
  strength(
    'weakSpread',
    L('Other muscles affected later', 'تأثّر عضلات أخرى لاحقًا'),
    L('Did other muscles become weak after the first ones?', 'بعد ما بدأ الضعف، ضعفت عضلات ثانية؟'),
    L('subsequent weakness in other muscles', 'ظهور ضعف لاحق في عضلات أخرى'),
    weak,
  ),
  strength(
    'weakSequence',
    L('Sequence and recovery', 'التتابع والتعافي'),
    L(
      'Which muscles were affected in turn? Which, if any, regained strength?',
      'وش العضلات اللي تأثّرت بالترتيب؟ وفيه عضلات رجعت لها قوّتها؟',
    ),
    L(
      'The sequence of involvement and recovery was described as {}.',
      'تتابع تأثّر العضلات والتعافي بحسب الإفادة {}.',
    ),
    { ...text, when: is('weakSpread') },
  ),
]
export const musclePainHistory = [
  pain(
    'muscleInjuryHistory',
    L('Pain after injury', 'ألم بعد إصابة'),
    L('Did the muscle pain begin after a specific injury?', 'بدأ ألم العضلات بعد إصابة معيّنة؟'),
    L('muscle pain beginning after an injury', 'بدء ألم العضلات بعد إصابة'),
    sore,
  ),
  pain(
    'muscleMechanism',
    L('Injury and use of the area', 'الإصابة واستعمال الجزء المصاب'),
    L(
      'What happened? How soon did it hurt and how well could you use the area afterwards?',
      'وش صار؟ بعد كم بدأ الألم؟ وكيف كنت تقدر تستخدم الجزء المصاب بعدها؟',
    ),
    L(
      'The injury, onset of pain and subsequent function were described as {}.',
      'الإصابة وبدء الألم والقدرة على الحركة بعدها بحسب الإفادة {}.',
    ),
    { ...text, when: is('muscleInjuryHistory') },
  ),
  pain(
    'muscleLoad',
    L('Pain during or after exertion', 'الألم أثناء المجهود أو بعده'),
    L(
      'When do you notice the pain in relation to physical effort?',
      'متى تحسّ بالألم بالنسبة للمجهود البدني؟',
    ),
    L('In relation to exertion, muscle pain occurs {}.', 'بالنسبة للمجهود البدني، يظهر ألم العضلات {}.'),
    {
      ...sore,
      field: choice({
        during: L('during activity only', 'أثناء النشاط فقط'),
        after: L('after activity only', 'بعد النشاط فقط'),
        both: L('both during and after activity', 'أثناء النشاط وبعده'),
        unrelated: L('without a clear pattern', 'دون نمط واضح'),
      }),
    },
  ),
  pain(
    'muscleRecovery',
    L('Time to relief after exertion', 'وقت التحسّن بعد المجهود'),
    L(
      'After stopping, how long does the pain last? Does it fully settle?',
      'بعد ما توقف المجهود، كم يستمرّ الألم؟ وهل يروح تمامًا؟',
    ),
    L('Recovery after exertion was described as {}.', 'التعافي بعد المجهود بحسب الإفادة {}.'),
    { ...text, when: { op: 'any', terms: [is('muscleLoad', 'after'), is('muscleLoad', 'both')] } },
  ),
]
