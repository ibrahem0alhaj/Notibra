import { L, type Symptom } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import {
  acuteInfectionPaths,
  nodeSweatPaths,
  surfacePaths,
  movementPaths,
  deficitPaths,
  musclePaths,
  dizzyPaths,
  swallowPaths,
} from './catalog.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'swallowHistory', 'critical', 'dysphagia')
const swallow = group('swallowing', 'swallowHistory', 'important', 'dysphagia')
const pain = group('pain', 'painfulSwallow', 'important', 'odynophagia')
const oral = group('associated', 'painfulSwallow', 'important', 'odynophagia')
const background = group('history', 'pillHistory')
const intake = group('intake', 'swallowReview', 'important', 'dysphagia')
const both = { also: ['odynophagia'] as Symptom[] }
const neurological = { also: [...both.also, ...dizzyPaths, ...musclePaths] }
const focalChange = {
  also: [...neurological.also, ...deficitPaths, ...movementPaths],
  ref: 'suddenNeuro' as const,
}
const upper = { also: ['odynophagia', 'heartburn'] as Symptom[] }
const immunePaths: Symptom[] = [
  ...swallowPaths,
  ...surfacePaths,
  ...nodeSweatPaths,
  'recurrentInfections',
  ...acuteInfectionPaths,
]
const oralIntake = { also: [...upper.also, 'oralUlcers'] as Symptom[] }
const overlap = { also: ['dysphagia'] as Symptom[] }
const text = { field: free }
const detail = { ...both, ...text }
const painful = { ...overlap, when: possible('swallowPain') }
const scale = number(0, 10, '/ 10', 'من ١٠')

// Keep urgent observations independent of how the presenting problem was named.
export const swallowChecks = [
  check(
    'salivaBlocked',
    L('Unable to swallow saliva now', 'تعذّر بلع الريق الآن'),
    L(
      'Are you unable to swallow your own saliva right now? Please do not try to show me.',
      'الحين، هل يتعذّر عليك تبلع ريقك؟ لا تحاول تبلع عشان تورّيني.',
    ),
    L('being unable to swallow saliva now', 'تعذّر بلع الريق حاليًا'),
    oralIntake,
  ),
  check(
    'droolNow',
    L('Drooling now', 'سيلان اللعاب الآن'),
    L('Is saliva running out of your mouth now?', 'هل يسيل اللعاب من فمك الآن؟'),
    L('current drooling', 'سيلان اللعاب حاليًا'),
    { ...upper, ref: 'swallowAirway' },
  ),
  check(
    'highBreath',
    L('High-pitched breathing now', 'صوت حاد مع التنفس الآن'),
    L('Is there a high-pitched sound when you breathe right now?', 'هل فيه صوت حاد مع التنفّس الآن؟'),
    L('a high-pitched sound with breathing now', 'صوت حاد مع التنفس حاليًا'),
    { ...both, ref: 'swallowAirway' },
  ),
  check(
    'foodStuckNow',
    L('Food still feels stuck', 'إحساس بأن الطعام ما زال عالقًا'),
    L(
      'Does food still feel stuck right now after you swallowed it?',
      'تحسّ إن فيه لقمة بلعتها ولسّه عالقة الحين؟',
    ),
    L('a feeling that swallowed food is still stuck now', 'إحساس بأن الطعام المبلوع ما زال عالقًا الآن'),
    { ...upper, ref: 'pillHistory' },
  ),
  check(
    'suddenFace',
    L('Sudden facial change', 'تغيّر مفاجئ في الوجه'),
    L(
      'Has one side of your face suddenly drooped this episode, even briefly?',
      'خلال هالنوبة، ارتخى جانب من وجهك فجأة ولو لفترة قصيرة؟',
    ),
    L(
      'sudden drooping on one side of the face during the episode',
      'ارتخاء مفاجئ في جانب من الوجه خلال النوبة',
    ),
    focalChange,
  ),
  check(
    'suddenSide',
    L('Sudden one-sided weakness or numbness', 'ضعف أو خدر مفاجئ في جهة واحدة'),
    L(
      'Has one side of your body suddenly felt weak or numb this episode, even if it passed?',
      'حسّيت فجأة بضعف أو خدر في جهة واحدة من جسمك خلال هالنوبة حتى لو راح؟',
    ),
    L(
      'sudden weakness or numbness on one side during the episode',
      'ضعف أو خدر مفاجئ في جهة واحدة خلال النوبة',
    ),
    { ...neurological, ref: 'suddenNeuro' },
  ),
  check(
    'suddenSpeech',
    L('Sudden speech change', 'تغيّر مفاجئ في الكلام'),
    L(
      'During this episode did words suddenly become slurred or hard to find, even if this stopped?',
      'خلال هالنوبة، ثقل لسانك فجأة أو صار صعب تلقى الكلمات حتى لو تحسّن الكلام؟',
    ),
    L(
      'sudden slurring or difficulty finding words during the episode',
      'ثقل مفاجئ في الكلام أو صعوبة مفاجئة في إيجاد الكلمات خلال النوبة',
    ),
    focalChange,
  ),
  check(
    'neuroTiming',
    L('Onset and recovery', 'البداية والتحسّن'),
    L(
      'When were you last as usual? When did each change start and what is still happening?',
      'متى آخر مرة كنت فيها كالمعتاد؟ متى بدأ كل تغيّر ووش المستمر للحين؟',
    ),
    L(
      'Timing and persistence of the sudden changes were described as {}.',
      'وُصف توقيت التغيّرات المفاجئة واستمرارها على النحو الآتي {}.',
    ),
    {
      ...neurological,
      field: free,
      ref: 'suddenNeuro',
      when: { op: 'any', terms: [is('suddenFace'), is('suddenSide'), is('suddenSpeech')] },
    },
  ),
  check(
    'swallowTrouble',
    L('Difficulty swallowing', 'صعوبة البلع'),
    L(
      'During this episode, has it been hard to start a swallow or get things down, apart from any pain?',
      'هالمرّة، صعب عليك تبدأ تبلع أو تحسّ إن اللي تبلعه ينزل بصعوبة، سواء فيه ألم أو لا؟',
    ),
    L('difficulty swallowing during this episode', 'صعوبة البلع خلال النوبة'),
    { also: [...upper.also, 'weightLoss'] },
  ),
  check(
    'swallowPain',
    L('Pain on swallowing', 'ألم عند البلع'),
    L(
      'Has it hurt to swallow during this episode, even if things went down easily?',
      'خلال هالنوبة، حسّيت بألم لما تبلع حتى لو كان البلع سهل؟',
    ),
    L('pain on swallowing during this episode', 'ألم عند البلع خلال النوبة'),
    { ...upper, ref: 'painfulSwallow' },
  ),
  check(
    'swallowRapid',
    L('Rapid worsening', 'تفاقم سريع'),
    L('Have the swallowing symptoms become worse quickly?', 'هل ساءت أعراض البلع بسرعة؟'),
    L('rapidly worsening swallowing symptoms', 'تفاقم سريع لأعراض البلع'),
    { ...both, ref: 'swallowReview' },
  ),
  check(
    'noDrinksNow',
    L('Unable to swallow liquids now', 'تعذّر بلع السوائل الآن'),
    L(
      'From what has already happened, are you unable to swallow any liquids now? Do not try a drink.',
      'حسب اللي صار معك، هل يتعذّر عليك الحين تبلع أي سوائل حتى لو بكمية بسيطة؟ لا تجرّب تشرب.',
    ),
    L('an inability to swallow any liquid now', 'تعذّر بلع أي سائل الآن'),
    oralIntake,
  ),
  check(
    'mealBreath',
    L('Breathing after intake', 'التنفّس بعد الأكل أو الشرب'),
    L(
      'Have you felt short of breath soon after eating or drinking this time?',
      'حسّيت بضيق نفس بعد الأكل أو الشرب بوقت قصير خلال هالنوبة؟',
    ),
    L('breathlessness soon after eating or drinking', 'ضيق نفس بعد الأكل أو الشرب بوقت قصير'),
    { ...both, ref: 'swallowNhs' },
  ),
  check(
    'mealCough',
    L('Cough with swallowing', 'سعال مع البلع'),
    L(
      'Have you coughed during or just after swallowing food or a drink?',
      'كحّيت وأنت تبلع الأكل أو الشرب أو بعده مباشرة؟',
    ),
    L('coughing during or just after swallowing', 'سعال مع البلع أو بعده مباشرة'),
    both,
  ),
  check(
    'mealChoke',
    L('Choking with intake', 'شرقة مع الأكل أو الشرب'),
    L(
      'Have you choked while eating or drinking during this episode?',
      'شرقت مع الأكل أو الشرب خلال هالنوبة؟',
    ),
    L('choking while eating or drinking', 'شرقة مع الأكل أو الشرب'),
    both,
  ),
]

export const swallowingHistory = [
  swallow(
    'swallowStart',
    L('First swallowing change', 'أول تغيّر في البلع'),
    L(
      'When and how suddenly did this begin? What was happening and which change came first?',
      'متى بدأت المشكلة؟ كانت فجأة أو بالتدريج؟ وش كنت تسوي وقتها ووش أول تغيّر؟',
    ),
    L(
      'The first swallowing change and speed of onset were described as {}.',
      'وُصف أول تغيّر في البلع وسرعة بدايته على النحو الآتي {}.',
    ),
    detail,
  ),
  swallow(
    'swallowPattern',
    L('Pattern between swallows', 'النمط بين مرات البلع'),
    L(
      'Is swallowing difficult every time, only at times, or was it a single event?',
      'البلع صعب كل مرة أو أحيانًا بس أو صارت الصعوبة مرة واحدة؟',
    ),
    L('Difficulty swallowing was described as {}.', 'وُصفت صعوبة البلع بأنها {}.'),
    {
      ...both,
      ref: 'swallowReview',
      when: is('swallowTrouble'),
      field: choice({
        every: L('present with every swallow', 'مع كل بلعة'),
        intermittent: L('intermittent', 'متقطّعة'),
        once: L('a single event', 'حدثت مرة واحدة'),
      }),
    },
  ),
  swallow(
    'swallowGaps',
    L('Spells and intervals', 'النوبات والفواصل'),
    L(
      'How often does it happen and how long does it last? How is swallowing between spells?',
      'كم مرة تصير وكم تستمر؟ وكيف البلع بين النوبات؟',
    ),
    L(
      'The spells and swallowing between them were described as {}.',
      'وُصفت النوبات والبلع بينها على النحو الآتي {}.',
    ),
    { ...detail, when: is('swallowPattern', 'intermittent'), ref: 'swallowReview' },
  ),
  swallow(
    'swallowBegin',
    L('Starting a swallow', 'بدء البلع'),
    L(
      'Has it been difficult to start swallowing once food or drink is in your mouth?',
      'صعب عليك تبدأ تبلع بعد ما يصير الأكل أو الشرب في فمك؟',
    ),
    L('difficulty initiating a swallow', 'صعوبة بدء البلع'),
    both,
  ),
  swallow(
    'swallowChew',
    L('Chewing or repeated swallows', 'المضغ أو تكرار البلع'),
    L(
      'How has chewing been? Have you needed several swallows for a mouthful?',
      'كيف المضغ معك؟ احتجت تبلع أكثر من مرة عشان تنزل اللقمة؟',
    ),
    L(
      'Chewing and the number of swallows needed were described as {}.',
      'وُصف المضغ وعدد مرات البلع اللازمة على النحو الآتي {}.',
    ),
    { ...detail, ref: 'swallowReview' },
  ),
  swallow(
    'stuckEarlier',
    L('Earlier sticking sensation', 'إحساس سابق بأن شيئًا عالق'),
    L(
      'Earlier this episode, did anything feel stuck after swallowing, even if it went down later?',
      'في وقت سابق من هالنوبة، حسّيت بشيء عالق بعد البلع حتى لو نزل بعدها؟',
    ),
    L('an earlier sensation of sticking after swallowing', 'إحساس سابق بأن شيئًا عالق بعد البلع'),
    both,
  ),
  swallow(
    'stuckSite',
    L('Where it felt stuck', 'موضع الإحساس بالتعلّق'),
    L(
      'Where did it feel stuck? What had you swallowed and how long did the feeling last?',
      'وين حسّيت إن الشيء عالق؟ وش بلعت وكم استمر الإحساس؟',
    ),
    L(
      'The perceived location, material and duration of sticking were described as {}.',
      'وُصف موضع الإحساس بالتعلّق والمادة والمدة على النحو الآتي {}.',
    ),
    { ...detail, when: possible('foodStuckNow', 'stuckEarlier') },
  ),
  swallow(
    'solidTrouble',
    L('Difficulty with solids', 'صعوبة بلع الطعام الصلب'),
    L(
      'From previous attempts, have solid foods been hard to swallow?',
      'من تجربتك السابقة، كان صعب تبلع الأكل الصلب؟',
    ),
    L('difficulty swallowing solid food', 'صعوبة بلع الطعام الصلب'),
    both,
  ),
  swallow(
    'liquidTrouble',
    L('Difficulty with drinks', 'صعوبة بلع المشروبات'),
    L(
      'During this episode have liquids been difficult to swallow, even occasionally?',
      'خلال هالنوبة صعب عليك تبلع السوائل ولو أحيانًا؟',
    ),
    L('difficulty swallowing liquids', 'صعوبة بلع السوائل'),
    both,
  ),
  swallow(
    'pillTrouble',
    L('Difficulty with tablets', 'صعوبة بلع الحبوب'),
    L(
      'If you took tablets or capsules, were they difficult to swallow?',
      'إذا أخذت حبوب أو كبسولات، كان صعب تبلعها؟',
    ),
    L('difficulty swallowing tablets or capsules', 'صعوبة بلع الحبوب أو الكبسولات'),
    { ...both, ref: 'pillHistory' },
  ),
  swallow(
    'swallowSequence',
    L('Progression across textures', 'تغيّر الصعوبة مع القوام'),
    L(
      'What was difficult at first and what is difficult now? Which textures or amounts made a difference?',
      'وش كان صعب في البداية ووش الصعب الآن؟ يفرق قوام الأكل أو الكمية؟',
    ),
    L(
      'The change in swallowing with time, texture and amount was described as {}.',
      'وُصف تغيّر البلع مع الوقت والقوام والكمية على النحو الآتي {}.',
    ),
    { ...detail, when: possible('swallowTrouble', 'solidTrouble', 'liquidTrouble', 'pillTrouble') },
  ),
  swallow(
    'solidDetail',
    L('Which solids', 'أنواع الطعام الصلب'),
    L(
      'Which solids were difficult, and how did chewing, texture or bite size affect this?',
      'أي أنواع من الأكل الصلب صعب عليك بلعها؟ وش الفرق مع المضغ أو القوام أو حجم اللقمة؟',
    ),
    L('The account of solid foods and bite size was {}.', 'الإفادة عن الطعام الصلب وحجم اللقمة {}.'),
    { ...text, when: possible('solidTrouble') },
  ),
  swallow(
    'liquidDetail',
    L('Which drinks', 'أنواع المشروبات'),
    L(
      'Which drinks have been difficult? What difference, if any, did thickness or sip size make?',
      'أي مشروبات صعب عليك بلعها؟ وش الفرق مع كثافة السائل أو حجم الرشفة إن وجد؟',
    ),
    L(
      'The account of liquid consistency and sip size was {}.',
      'الإفادة عن قوام السوائل وحجم الرشفة {}.',
    ),
    { ...text, when: possible('liquidTrouble') },
  ),
  swallow(
    'pillDetail',
    L('Which tablets', 'أنواع الحبوب'),
    L(
      'Which tablets or capsules were difficult? What did you notice about their size and shape?',
      'أي حبوب أو كبسولات صعب عليك بلعها؟ وش لاحظت عن حجمها وشكلها؟',
    ),
    L(
      'Tablets or capsules and their shape were described as {}.',
      'وُصفت الحبوب أو الكبسولات وشكلها على النحو الآتي {}.',
    ),
    { ...text, ref: 'pillHistory', when: possible('pillTrouble') },
  ),
  swallow(
    'swallowFatigue',
    L('Change over a meal', 'التغيّر أثناء الوجبة'),
    L(
      'How do the first and last mouthfuls compare? Do you tire easily when chewing or swallowing?',
      'وش الفرق بين أول لقمة وآخر لقمة؟ تتعب بسرعة مع المضغ أو البلع؟',
    ),
    L(
      'Changes in effort through a meal were described as {}.',
      'وُصف تغيّر الجهد خلال الوجبة على النحو الآتي {}.',
    ),
    text,
  ),
  swallow(
    'swallowBalance',
    L('Movement and balance', 'الحركة والتوازن'),
    L(
      'Have you noticed changes in walking, balance or shaking? When did these start?',
      'لاحظت تغيّر بالمشي أو التوازن أو رجفة؟ متى بدأت؟',
    ),
    L('The account of walking, balance and tremor was {}.', 'الإفادة عن المشي والتوازن والرجفة {}.'),
    text,
  ),
  swallow(
    'nasalReturn',
    L('Return through the nose', 'رجوع الطعام من الأنف'),
    L('Has any food or liquid come back through your nose?', 'رجع شيء من الأكل أو الشرب من أنفك؟'),
    L('food or liquid coming back through the nose', 'رجوع طعام أو سوائل عبر الأنف'),
    both,
  ),
  swallow(
    'wetVoice',
    L('Voice after swallowing', 'الصوت بعد البلع'),
    L(
      'Has your voice sounded wet or gurgly after swallowing?',
      'صار صوتك كأن فيه سوائل أو غرغرة بعد البلع؟',
    ),
    L('a wet or gurgling voice after swallowing', 'صوت فيه غرغرة أو كأنه رطب بعد البلع'),
    { ...both, ref: 'swallowNhs' },
  ),
  swallow(
    'airwayTiming',
    L('Sequence around intake', 'تسلسل الأعراض مع الأكل والشرب'),
    L(
      'What did you eat or drink? What happened before, during and afterwards, and what has settled?',
      'وش أكلت أو شربت؟ وش صار قبل البلع وأثناءه وبعده؟ وش اللي خفّ؟',
    ),
    L(
      'Symptoms around eating or drinking were described as {}.',
      'وُصفت الأعراض حول وقت الأكل أو الشرب على النحو الآتي {}.',
    ),
    { ...detail, ref: 'swallowNhs', when: possible('mealCough', 'mealChoke', 'mealBreath', 'wetVoice') },
  ),
  swallow(
    'recentChestInfections',
    L('Recent recurrences', 'تكرّر الالتهابات مؤخرًا'),
    L(
      'Have these chest infections recurred recently, around the time of the swallowing symptoms?',
      'تكرّرت هالالتهابات مؤخرًا حول وقت أعراض البلع؟',
    ),
    L(
      'repeated chest infections around the time of swallowing symptoms',
      'تكرّر التهابات الصدر حول وقت أعراض البلع',
    ),
    { ...both, ref: 'swallowNhs', priority: 'critical', when: is('chestInfections') },
  ),

  // A pain history does not depend on a positive difficulty history.
  pain(
    'swallowPainTime',
    L('Timing of pain', 'توقيت الألم'),
    L(
      'When did the pain begin? At what point during or after a swallow does it hurt, and for how long?',
      'متى بدأ الألم؟ في أي لحظة خلال البلع أو بعده تحس فيه وكم يستمر؟',
    ),
    L(
      'Timing and duration of pain in relation to swallowing were described as {}.',
      'وُصف توقيت الألم بالنسبة للبلع ومدته على النحو الآتي {}.',
    ),
    { ...text, ...painful },
  ),
  pain(
    'swallowPainSite',
    L('Pain location and spread', 'مكان الألم وامتداده'),
    L(
      'Where exactly do you feel the pain? Does it spread anywhere else?',
      'وين تحس بالألم بالضبط؟ يمتد لمكان ثاني؟',
    ),
    L(
      'The perceived site and spread of pain with swallowing were described as {}.',
      'وُصف مكان ألم البلع وامتداده حسب الإحساس على النحو الآتي {}.',
    ),
    { ...text, ...painful },
  ),
  pain(
    'swallowQuality',
    L('Pain description', 'وصف الألم'),
    L(
      'How would you describe the pain in your own words, for example burning or squeezing?',
      'كيف توصف الألم بكلامك، مثل حرقان أو عصر؟',
    ),
    L('Pain with swallowing was described as {}.', 'وُصف الألم مع البلع بأنه {}.'),
    { ...text, ...painful },
  ),
  pain(
    'swallowPeak',
    L('Worst swallowing pain', 'أشد ألم مع البلع'),
    L(
      'At its worst, how painful was swallowing from 0 for no pain to 10 for the worst imaginable?',
      'كم كان أشد ألم مع البلع من صفر بدون ألم إلى عشرة أشد ألم تتخيّله؟',
    ),
    L('Peak pain with swallowing was rated {}/10.', 'بلغت شدة ألم البلع في ذروته {} من ١٠.'),
    { ...overlap, when: is('swallowPain'), field: scale },
  ),
  pain(
    'swallowLatest',
    L('Pain at last swallow', 'الألم في آخر بلعة'),
    L(
      'At the last swallow, how strong was the pain from 0 to 10? Please do not try again.',
      'في آخر مرة بلعت فيها، كم كانت شدة الألم من صفر إلى عشرة؟ لا تجرّب مرة ثانية.',
    ),
    L('Pain at the last swallow was rated {}/10.', 'قُدّرت شدة الألم في آخر بلعة بـ {} من ١٠.'),
    { ...overlap, when: is('swallowPain'), field: scale },
  ),
  pain(
    'painBetween',
    L('Pain between swallows', 'الألم بين مرات البلع'),
    L('Does the pain also occur between swallows?', 'يجيك الألم بين مرات البلع أيضًا؟'),
    L('pain between swallows', 'ألم بين مرات البلع'),
    painful,
  ),
  pain(
    'painVariation',
    L('Course and relief', 'مسار الألم وما يخفّفه'),
    L(
      'Is the pain constant or intermittent? How has it changed, and what makes it worse or eases it?',
      'الألم مستمر أو يروح ويرجع؟ كيف تغيّر ووش يزيده أو يخفّفه؟',
    ),
    L(
      'The pattern of pain and factors affecting it were described as {}.',
      'وُصف نمط الألم وما يؤثر فيه على النحو الآتي {}.',
    ),
    { ...text, ...painful },
  ),
  pain(
    'painSolids',
    L('Pain with solid food', 'الألم مع الطعام الصلب'),
    L('Has swallowing solid food hurt?', 'تألّمت عند بلع الأكل الصلب؟'),
    L('pain when swallowing solid food', 'ألم عند بلع الطعام الصلب'),
    painful,
  ),
  pain(
    'painDrinks',
    L('Pain with liquids', 'الألم مع السوائل'),
    L('Has swallowing liquids hurt?', 'تألّمت عند بلع السوائل؟'),
    L('pain when swallowing liquids', 'ألم عند بلع السوائل'),
    painful,
  ),
  pain(
    'painSaliva',
    L('Pain with saliva', 'الألم مع بلع الريق'),
    L('Has it hurt even to swallow saliva?', 'حسّيت بألم حتى لما بلعت ريقك؟'),
    L('pain on swallowing saliva', 'ألم مع بلع الريق'),
    painful,
  ),
  pain(
    'painTemperature',
    L('Food and drink temperature', 'حرارة الطعام والشراب'),
    L(
      'Based on what you already ate or drank, did temperature affect the pain? How?',
      'من اللي أكلته أو شربته قبل، هل درجة حرارته أثّرت على الألم؟ كيف؟',
    ),
    L(
      'The reported effect of food or drink temperature on pain was {}.',
      'أثر حرارة الطعام أو الشراب على الألم حسب الإفادة {}.',
    ),
    { ...text, when: possible('swallowPain') },
  ),
  oral(
    'throatSore',
    L('Sore throat', 'ألم الحلق'),
    L('Have you had a sore throat during this episode?', 'حسّيت بوجع في حلقك خلال هالنوبة؟'),
    L('a sore throat during this episode', 'ألم في الحلق خلال النوبة'),
  ),
  oral(
    'throatLump',
    L('Lump sensation', 'إحساس بكتلة'),
    L(
      'Do you feel as if there is a lump in your throat even between swallows?',
      'تحس كأن فيه كتلة في حلقك حتى بين مرات البلع؟',
    ),
    L('a lump sensation in the throat between swallows', 'إحساس بكتلة في الحلق بين مرات البلع'),
  ),
  oral(
    'throatCourse',
    L('Throat symptoms over time', 'تغيّر أعراض الحلق'),
    L(
      'When did you first notice this? How does it change with swallowing and at other times?',
      'متى لاحظت هالإحساس أول مرة؟ كيف يتغيّر مع البلع وفي الأوقات الثانية؟',
    ),
    L('The course of throat symptoms was described as {}.', 'وُصف مسار أعراض الحلق على النحو الآتي {}.'),
    { ...text, when: possible('throatSore', 'throatLump') },
  ),
  oral(
    'mouthPain',
    L('Mouth or throat pain with food', 'ألم الفم أو الحلق مع الأكل'),
    L(
      'Has your mouth or throat hurt while eating during this episode?',
      'حسّيت بألم في فمك أو حلقك وأنت تأكل خلال هالنوبة؟',
    ),
    L('mouth or throat pain when eating', 'ألم في الفم أو الحلق عند الأكل'),
    { ...overlap, priority: 'critical', ref: 'pillHistory' },
  ),
  oral(
    'mouthChanges',
    L('Mouth changes', 'تغيّرات الفم'),
    L(
      'Have you noticed sores, white patches or a change in taste?',
      'لاحظت تقرّحات أو بقع بيضاء في فمك أو تغيّر في التذوّق؟',
    ),
    L(
      'sores, white patches in the mouth or a change in taste',
      'تقرّحات أو بقع بيضاء في الفم أو تغيّر التذوّق',
    ),
    { ...overlap, ref: 'oralChanges' },
  ),
  oral(
    'mouthAccount',
    L('Oral symptoms and timing', 'أعراض الفم وتوقيتها'),
    L(
      'What exactly did you notice, where and when? How did it change?',
      'وش لاحظت بالضبط ووين ومتى؟ كيف تغيّر؟',
    ),
    L(
      'The oral or throat symptoms and their course were described as {}.',
      'وُصفت أعراض الفم أو الحلق ومسارها على النحو الآتي {}.',
    ),
    { ...overlap, ...text, when: possible('mouthChanges', 'mouthPain') },
  ),
  oral(
    'pillUse',
    L('Tablets near onset', 'حبوب وقت بداية الأعراض'),
    L(
      'Did you take tablets or capsules around the time this started, including antibiotics or pain medicines?',
      'أخذت حبوب أو كبسولات حول وقت بداية الأعراض مثل مضاد حيوي أو مسكّن؟',
    ),
    L('tablet or capsule use around onset', 'استخدام حبوب أو كبسولات حول بداية الأعراض'),
    { ...overlap, ref: 'pillHistory' },
  ),
  oral(
    'pillSequence',
    L('How tablets were taken', 'طريقة تناول الحبوب'),
    L(
      'Which ones, when and with how much water? How soon afterwards did you lie down, and when did the symptoms occur?',
      'وش الحبوب ومتى أخذتها ومع كمّية موية قد إيش؟ بعد كم تمدّدت ومتى حسّيت بالأعراض؟',
    ),
    L(
      'Tablet use, fluids, posture and symptom timing were described as {}.',
      'وُصف تناول الحبوب والسوائل ووضعية الجسم وتوقيت الأعراض على النحو الآتي {}.',
    ),
    { ...overlap, ...text, ref: 'pillHistory', when: possible('pillUse') },
  ),
  oral(
    'swallowLightheaded',
    L('Light-headedness', 'الإحساس بقرب الإغماء'),
    L(
      'Have you felt light-headed or close to fainting during this episode?',
      'حسّيت بدوخة أو إنك على وشك الإغماء خلال هالنوبة؟',
    ),
    L('light-headedness or near fainting during the episode', 'دوخة أو شعور بقرب الإغماء خلال النوبة'),
    { ...overlap, priority: 'critical' },
  ),

  intake(
    'intakeLimited',
    L('Eating or drinking less', 'قلّة الأكل أو الشرب'),
    L(
      'Have you been eating or drinking less than usual during this episode?',
      'صار أكلك أو شربك أقل من المعتاد خلال هالنوبة؟',
    ),
    L(
      'eating or drinking less than usual during the episode',
      'قلّة الأكل أو الشرب عن المعتاد خلال النوبة',
    ),
    { ...both, priority: 'critical', ref: 'pillHistory' },
  ),
  intake(
    'lastIntake',
    L('Last food and drink', 'آخر طعام وشراب'),
    L(
      'What did you last manage to eat and drink, how much and when? Only describe what has already happened.',
      'وش آخر شيء قدرت تأكله وتشربه وكم الكمية ومتى؟ اذكر اللي صار بس.',
    ),
    L(
      'The last reported food and fluid intake was {}.',
      'آخر ما تم تناوله من طعام وسوائل حسب الإفادة {}.',
    ),
    detail,
  ),
  intake(
    'swallowAdapt',
    L('Changes to meals', 'تغييرات الوجبات'),
    L(
      'Which foods, drinks or medicines have you avoided or changed? What has made eating harder?',
      'وش الأكل أو الشرب أو الأدوية اللي تجنّبتها أو غيّرتها؟ وش صعّب الأكل عليك؟',
    ),
    L(
      'Reported changes to intake and barriers to eating were {}.',
      'التغيّرات في تناول الطعام والعوائق حسب الإفادة {}.',
    ),
    { ...detail, when: possible('intakeLimited') },
  ),
  swallow(
    'swallowImpact',
    L('Effect on daily life', 'الأثر على الحياة اليومية'),
    L(
      'How has this affected meals with others, everyday activities or sleep?',
      'كيف أثّر هذا على الأكل مع الناس أو نشاطك اليومي أو نومك؟',
    ),
    L(
      'The impact on meals, daily life and sleep was described as {}.',
      'وُصف الأثر على الوجبات والحياة اليومية والنوم على النحو الآتي {}.',
    ),
    { ...detail, ref: 'swallowReview' },
  ),
  swallow(
    'priorSwallow',
    L('Previous swallowing symptoms', 'أعراض بلع سابقة'),
    L('Have you had swallowing problems before this episode?', 'مرّت عليك مشاكل في البلع قبل هالنوبة؟'),
    L('previous swallowing problems', 'مشاكل سابقة في البلع'),
    both,
  ),
  swallow(
    'swallowPriorCare',
    L('Previous course and care', 'المسار والرعاية سابقًا'),
    L(
      'How did those episodes compare? What assessments or treatments do you remember and what happened afterwards?',
      'وش الفرق عن النوبات السابقة؟ وش تتذكر من فحوصات أو علاج ووش صار بعدها؟',
    ),
    L('Earlier episodes and care were recalled as {}.', 'ورد عن النوبات السابقة والرعاية آنذاك {}.'),
    { ...detail, when: is('priorSwallow'), ref: 'swallowNhs' },
  ),
  background(
    'immuneHistory',
    L('History of reduced immunity', 'تاريخ ضعف المناعة'),
    L(
      'In private, if comfortable, have you been told that a condition or treatment has weakened your immune system?',
      'على انفراد وإذا يناسبك، قال لك طبيب إن مرض أو علاج أضعف مناعتك؟',
    ),
    L(
      'having been told of reduced immunity related to an illness or treatment',
      'إبلاغ المريض بضعف المناعة المرتبط بمرض أو علاج',
    ),
    { relevantTo: immunePaths },
  ),
  background(
    'immuneDetails',
    L('Immune history details', 'تفاصيل تاريخ المناعة'),
    L(
      'If comfortable, what were you told, and when? Please leave out names.',
      'إذا يناسبك، وش قالوا لك ومتى؟ بدون أسماء.',
    ),
    L(
      'The history of reduced immunity was described as {}.',
      'وُصف تاريخ ضعف المناعة على النحو الآتي {}.',
    ),
    { ...text, relevantTo: immunePaths, when: is('immuneHistory') },
  ),
  swallow(
    'immuneTiming',
    L('Timing relative to immune history', 'التوقيت بالنسبة لتاريخ المناعة'),
    L(
      'How did this episode relate in time to that illness or treatment?',
      'متى بدأت هالنوبة بالنسبة لذاك المرض أو العلاج؟',
    ),
    L(
      'The timing of this episode relative to the reported immune history was {}.',
      'توقيت النوبة بالنسبة لتاريخ المناعة حسب الإفادة {}.',
    ),
    { ...detail, ref: 'pillHistory', when: is('immuneHistory') },
  ),
  background(
    'swallowBackground',
    L('Relevant conditions and procedures', 'أمراض وإجراءات سابقة'),
    L(
      'Have you had a nerve or muscle condition, head or neck treatment, or surgery affecting swallowing? What do you remember?',
      'سبق صار لك مرض بالأعصاب أو العضلات، أو علاج للرأس أو الرقبة، أو عملية أثّرت على البلع؟ وش تتذكر؟',
    ),
    L(
      'The account of relevant conditions and prior procedures was {}.',
      'الإفادة عن الأمراض والإجراءات السابقة ذات الصلة {}.',
    ),
    { ...text, relevantTo: swallowPaths, ref: 'swallowHistory' },
  ),
]
