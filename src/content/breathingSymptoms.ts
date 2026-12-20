import { surfacePaths, upperPaths, sleepPaths } from './catalog.ts'
import { L, type Symptom } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const airway = group('urgent', 'wheezing', 'critical', 'wheeze')
const sound = group('respiratory', 'wheezing', 'important', 'wheeze')
const exposures = group('exposures', 'wheezing', 'important', 'wheeze')
const related = group('associated', 'wheezing', 'important', 'wheeze')
const pain = group('pain', 'pleuriticHistory', 'important', 'pleuritic')
const urgentPain = group('urgent', 'embolism', 'critical', 'pleuritic')
const text = { field: free }
const pleuriticAlso: Symptom[] = ['pleuritic']
const sleepAlso: Symptom[] = [...pleuriticAlso, ...sleepPaths]
const wheezeOnly: Symptom[] = ['wheeze']
const possibleWhistle = possible('wheezeNow', 'wheezeEarlier')

// Do not wait for the person to identify the noise or attribute it to an exposure.
export const airwayChecks = [
  airway(
    'throatChange',
    L('Throat tightness or difficulty swallowing now', 'ضيق الحلق أو صعوبة البلع الآن'),
    L(
      'Does your throat feel tight or are you struggling to swallow now?',
      'تحس بضيق في حلقك أو تواجه صعوبة في البلع الآن؟',
    ),
    L('current throat tightness or difficulty swallowing', 'ضيق في الحلق أو صعوبة في البلع حاليًا'),
    { ref: 'allergicEmergency' },
  ),
  airway(
    'mouthSwelling',
    L('Sudden mouth or throat swelling', 'تورّم مفاجئ في الفم أو الحلق'),
    L(
      'Have your lips, mouth, tongue or throat suddenly swollen during this episode?',
      'خلال هالنوبة هل تورّمت فجأة شفايفك أو فمك أو لسانك أو حلقك؟',
    ),
    L(
      'sudden swelling of the lips, mouth, tongue or throat during this episode',
      'تورّم مفاجئ في الشفتين أو الفم أو اللسان أو الحلق خلال النوبة',
    ),
    { ref: 'allergicEmergency', also: surfacePaths },
  ),
  airway(
    'breathingTired',
    L('Exhaustion from breathing now', 'إجهاد التنفس الآن'),
    L(
      'Right now, do you feel too tired to keep up the effort of breathing?',
      'الحين تحس إنك منهك لدرجة يصعب عليك تواصل التنفس؟',
    ),
    L('exhaustion making it hard to keep breathing now', 'إنهاك يصعّب مواصلة التنفس حاليًا'),
    { also: sleepAlso },
  ),
  airway(
    'alertnessChange',
    L('Sudden confusion or drowsiness', 'تشوّش أو نعاس مفاجئ'),
    L(
      'Has there been sudden confusion or unusual drowsiness during this episode?',
      'صار فيه تشوّش مفاجئ أو نعاس مفاجئ غير معتاد خلال هالنوبة؟',
    ),
    L(
      'sudden confusion or unusual drowsiness during this episode',
      'تشوّش مفاجئ أو نعاس مفاجئ غير معتاد خلال النوبة',
    ),
    { also: sleepAlso, ref: 'allergicEmergency' },
  ),
  airway(
    'chestHeavy',
    L('Chest tightness or heaviness now', 'ضيق أو ثقل في الصدر الآن'),
    L('Does your chest feel tight or heavy right now?', 'هل تحس الآن بضيق أو ثقل في صدرك؟'),
    L('current chest tightness or heaviness', 'ضيق أو ثقل في الصدر حاليًا'),
    { also: [...sleepAlso, ...upperPaths, 'abdomen'], ref: 'breathing' },
  ),
  airway(
    'wheezeNow',
    L('Whistling now', 'صفير الآن'),
    L('Is there a whistling sound as you breathe right now?', 'فيه صوت صفير مع النفس الآن؟'),
    L('a whistling sound with breathing now', 'صوت صفير مع التنفس حاليًا'),
  ),
  airway(
    'wheezeEarlier',
    L('Earlier whistling this episode', 'صفير سابق خلال النوبة'),
    L(
      'Was a whistle noticed earlier in this episode, even if it has stopped?',
      'انسمع صفير مع النفس في وقت سابق من هالنوبة حتى لو وقف؟',
    ),
    L('a whistling sound earlier in this episode', 'صوت صفير في وقت سابق من هذه النوبة'),
    { priority: 'important' },
  ),
  airway(
    'chokingOnset',
    L('Choking at onset', 'شرقة عند البداية'),
    L(
      'Did this start with choking or something going down the wrong way?',
      'بدأت المشكلة مع شرقة أو حسّيت إن شيء دخل مجرى النفس؟',
    ),
    L(
      'choking or a sensation of something entering the airway at onset',
      'شرقة أو إحساس بدخول شيء في مجرى التنفس عند البداية',
    ),
  ),
  urgentPain(
    'suddenDysp',
    L('Sudden breathlessness this episode', 'ضيق نفس مفاجئ خلال النوبة'),
    L(
      'Did you suddenly become short of breath at any point this time?',
      'في أي وقت خلال هالنوبة، جاك ضيق نفس فجأة؟',
    ),
    L('sudden breathlessness during this episode', 'ضيق نفس مفاجئ خلال النوبة'),
    { also: [...wheezeOnly, ...sleepPaths] },
  ),
  urgentPain(
    'veryFastHeart',
    L('Very fast heartbeat now', 'تسارع شديد للنبض الآن'),
    L('Is your heart beating very fast right now?', 'تحس إن قلبك يدق بسرعة شديدة الآن؟'),
    L('a very fast heartbeat now', 'تسارع شديد في ضربات القلب حاليًا'),
  ),
]

export const breathingPain = [
  // Ordinary breaths, deep inspiration, coughing and avoiding a breath are distinct histories.
  pain(
    'painPhase',
    L('Pain with ordinary breaths', 'الألم مع التنفس المعتاد'),
    L(
      'With ordinary breaths, when does the pain get worse, if at all?',
      'مع التنفس العادي، متى يزيد الألم إذا كان يزيد؟',
    ),
    L('The account described {} with ordinary breaths.', 'نمط الألم مع التنفس المعتاد حسب الإفادة {}.'),
    {
      priority: 'critical',
      field: choice({
        in: L('more pain breathing in', 'زيادة مع الشهيق'),
        out: L('more pain breathing out', 'زيادة مع الزفير'),
        both: L('more pain both ways', 'زيادة مع الشهيق والزفير'),
        neither: L('no worsening in either phase', 'دون زيادة في أي من المرحلتين'),
        unclear: L('no clear pattern', 'نمط غير واضح'),
      }),
    },
  ),
  pain(
    'inspirationDetail',
    L('Relation to a deep breath', 'العلاقة بالنفس العميق'),
    L(
      'From what you have already noticed, how does pain change as you breathe more deeply? What is uncertain?',
      'من اللي لاحظته من قبل، كيف يتغيّر الألم مع زيادة عمق النفس؟ وش اللي مو واضح لك؟',
    ),
    L(
      'The possible relation to a deeper breath was described as {}.',
      'وصف العلاقة المحتملة بزيادة عمق النفس {}.',
    ),
    { ...text, when: possible('pleuritic') },
  ),
  pain(
    'avoidBreath',
    L('Avoiding a deep breath', 'تجنّب النفس العميق'),
    L('Have you been taking smaller breaths to avoid pain?', 'صرت تاخذ أنفاس أقصر عشان تتجنّب الألم؟'),
    L('taking shallower breaths to avoid pain', 'تقليل عمق النفس لتجنّب الألم'),
  ),
  pain(
    'painCough',
    L('Pain on coughing', 'الألم مع السعال'),
    L(
      'Have you noticed the pain start or get worse with coughing?',
      'لاحظت إن الألم يبدأ أو يزيد مع الكحة؟',
    ),
    L('pain starting or worsening with coughing', 'بدء الألم أو زيادته مع السعال'),
    { priority: 'critical', ref: 'pleurisy' },
  ),
  pain(
    'painMovement',
    L('Sneezing or moving', 'العطاس أو الحركة'),
    L(
      'How, if at all, do sneezing, laughing or moving affect the pain?',
      'كيف يتأثر الألم بالعطاس أو الضحك أو الحركة، إذا كان يتغيّر؟',
    ),
    L(
      'The effect of sneezing, laughing or moving was described as {}.',
      'وصف أثر العطاس أو الضحك أو الحركة على الألم {}.',
    ),
    text,
  ),
]

export const breathingSymptoms = [
  sound(
    'noiseDescription',
    L('Sound in your words', 'وصف الصوت بكلماتك'),
    L(
      'What, if anything, did you or someone else hear? Where did it seem to come from?',
      'وش الصوت اللي سمعته أنت أو غيرك إن وُجد؟ ومن وين بدا لك إنه يطلع؟',
    ),
    L(
      'The account of any sound and its perceived location was {}.',
      'وصف الصوت المحتمل وموضعه حسب الإفادة {}.',
    ),
    { ...text, ref: 'asthmaHistory' },
  ),
  sound(
    'soundCertainty',
    L('Certainty about whistling', 'مدى التأكد من الصفير'),
    L(
      'How clear was it that this was a whistle rather than another sound?',
      'إلى أي درجة كان واضح إن الصوت صفير أو صوت ثاني؟',
    ),
    L('The impression of the sound was {}.', 'الانطباع عن الصوت حسب الإفادة {}.'),
    {
      when: possibleWhistle,
      field: choice({
        distinct: L('a distinct whistle', 'صفير واضح'),
        mixed: L('possibly a whistle among other sounds', 'احتمال وجود صفير مع أصوات أخرى'),
        unclear: L('difficult to identify', 'صوت يصعب تحديده'),
      }),
    },
  ),
  sound(
    'soundLimits',
    L('What was unclear', 'سبب عدم الوضوح'),
    L('What made it hard to tell?', 'وش اللي صعّب عليك تمييز الصوت؟'),
    L('Limits on identifying the sound were described as {}.', 'صعوبة تمييز الصوت حسب الإفادة {}.'),
    {
      ...text,
      when: { op: 'any', terms: [is('soundCertainty', 'mixed'), is('soundCertainty', 'unclear')] },
    },
  ),
  sound(
    'soundPhase',
    L('Part of the breath', 'مرحلة التنفس'),
    L(
      'When did you notice the possible whistle, breathing in, out or both?',
      'متى لاحظت الصوت اللي يشبه الصفير، مع الشهيق أو الزفير أو الاثنين؟',
    ),
    L('The possible whistle was described as {}.', 'وُصف الصوت الذي يشبه الصفير بأنه {}.'),
    {
      when: possibleWhistle,
      priority: 'critical',
      field: choice({
        in: L('on breathing in', 'مع الشهيق'),
        out: L('on breathing out', 'مع الزفير'),
        both: L('on breathing in and out', 'مع الشهيق والزفير'),
        unclear: L('of unclear timing within the breath', 'غير واضح التوقيت مع النفس'),
      }),
    },
  ),
  sound(
    'soundContinuous',
    L('Continuous sound', 'استمرار الصوت'),
    L(
      'Was the possible whistle there with every breath without a break during the spell?',
      'خلال النوبة كان الصوت اللي يشبه الصفير موجود مع كل نفس دون انقطاع؟',
    ),
    L(
      'a possible whistle with every breath throughout the spell',
      'صوت يشبه الصفير مع كل نفس طوال النوبة',
    ),
    { when: possibleWhistle, priority: 'critical' },
  ),
  sound(
    'soundAbrupt',
    L('Sudden onset of the sound', 'ظهور الصوت فجأة'),
    L('Did the possible whistle begin suddenly?', 'بدأ الصوت اللي يشبه الصفير فجأة؟'),
    L('sudden onset of a possible whistling sound', 'بداية مفاجئة لصوت يشبه الصفير'),
    { when: possibleWhistle, priority: 'critical' },
  ),
  sound(
    'soundLast',
    L('Last noticed', 'آخر مرة لوحظ فيها الصوت'),
    L(
      'When was the possible whistle last noticed and how long did it last?',
      'متى آخر مرة انسمع الصوت اللي يشبه الصفير وكم استمر؟',
    ),
    L(
      'The most recent possible whistle and its duration were described as {}.',
      'توقيت آخر صوت يشبه الصفير ومدته حسب الإفادة {}.',
    ),
    { ...text, when: is('wheezeEarlier') },
  ),
  sound(
    'soundBefore',
    L('Previous similar sounds', 'أصوات مشابهة سابقة'),
    L(
      'Before this episode, had you ever noticed a similar breathing sound?',
      'قبل هالنوبة سبق ولاحظت صوت مشابه مع النفس؟',
    ),
    L('similar breathing sounds before this episode', 'أصوات مشابهة مع التنفس قبل هذه النوبة'),
  ),
  sound(
    'soundBaseline',
    L('Previous pattern and change', 'النمط السابق والتغيّر'),
    L(
      'How often did it happen and how long did it last? How were you between spells? What is different now?',
      'كم مرة كان يتكرر وكم يستمر؟ كيف كنت بين النوبات ووش اختلف هالمرة؟',
    ),
    L(
      'The previous sound pattern, intervals and comparison were described as {}.',
      'وصف النمط السابق للصوت والفترات بين النوبات والمقارنة بالحالي {}.',
    ),
    { ...text, when: is('soundBefore') },
  ),
  sound(
    'priorAssessment',
    L('Prior assessment and response', 'تقييم سابق والاستجابة'),
    L(
      'What were you told after any checks? What, if anything, was tried and how did you respond?',
      'وش قالوا لك بعد أي فحوصات سابقة؟ وش جرّبت إن وُجد وكيف كانت الاستجابة؟',
    ),
    L(
      'Previous assessments and response to any measures were recalled as {}.',
      'ما ذُكر عن التقييمات السابقة والاستجابة لأي تدابير {}.',
    ),
    { ...text, when: is('soundBefore') },
  ),
  sound(
    'soundTiming',
    L('Variation and sleep', 'تغيّر الأعراض والنوم'),
    L(
      'How often does this happen? What changes at night, early in the morning or with the seasons? Does it wake you?',
      'كم مرة يصير هالشي؟ وش يتغيّر بالليل أو أول الصباح أو مع الفصول؟ يصحّيك من النوم؟',
    ),
    L(
      'Frequency, variation and effects on sleep were described as {}.',
      'وصف التكرار وتغيّر الأعراض وأثرها على النوم {}.',
    ),
    { ...text, ref: 'asthmaSymptoms' },
  ),
  sound(
    'noiseWitness',
    L('Someone else who heard it', 'شخص آخر سمع الصوت'),
    L(
      'Is someone who heard your breathing available to describe it directly?',
      'فيه أحد سمع تنفسك ويقدر يوصفه لنا بنفسه؟',
    ),
    L('availability of someone who heard the breathing', 'توفّر شخص سمع التنفس'),
    { ref: 'observer' },
  ),
  group('witness', 'observer', 'important', 'wheeze')(
    'heardSound',
    L('Direct account of breathing', 'وصف مباشر للتنفس'),
    L(
      'What did you hear yourself, at what time, and how sure are you about the sound?',
      'وش سمعت بنفسك ومتى؟ وإلى أي درجة أنت متأكد من الصوت؟',
    ),
    L(
      'The breathing sound, timing and uncertainty were described as {}.',
      'وصف صوت التنفس وتوقيته ومدى التأكد منه {}.',
    ),
    { ...text, when: is('noiseWitness'), witness: true },
  ),
  exposures(
    'exerciseNoise',
    L('Activity and breathing sound', 'النشاط وصوت التنفس'),
    L('Do you notice the sound during or after physical activity?', 'تلاحظ الصوت وقت المجهود أو بعده؟'),
    L('a breathing sound during or after physical activity', 'صوت مع التنفس وقت المجهود أو بعده'),
  ),
  exposures(
    'exerciseNoiseTiming',
    L('Activity threshold and recovery', 'مقدار المجهود والتعافي'),
    L(
      'What activity, when in relation to it, and how long to settle?',
      'وش نوع المجهود ومتى يجي الصوت بالنسبة له وكم يأخذ عشان يهدأ؟',
    ),
    L('Activity, timing and recovery were described as {}.', 'وصف المجهود والتوقيت والتعافي {}.'),
    { ...text, when: is('exerciseNoise') },
  ),
  exposures(
    'noiseTriggers',
    L('Other triggers and relief', 'محفزات أخرى وما يخفف الأعراض'),
    L(
      'What else brings this on or eases it? Any link with cold air, strong smells, animals or a recent cold?',
      'وش غير كذا يثير الأعراض أو يخففها؟ لها علاقة بهواء بارد أو روائح قوية أو حيوانات أو زكام قريب؟',
    ),
    L(
      'Other reported triggers and relieving factors were {}.',
      'محفزات أخرى وما يخفف الأعراض حسب الإفادة {}.',
    ),
    { ...text, ref: 'asthmaSymptoms' },
  ),
  exposures(
    'allergenTiming',
    L('Food, medicines or stings', 'طعام أو أدوية أو لسعات'),
    L(
      'Did symptoms begin soon after food, a medicine or an insect sting?',
      'بدأت الأعراض بعد أكل أو دواء أو لسعة حشرة بوقت قصير؟',
    ),
    L(
      'onset soon after food, medication or an insect sting',
      'بدء الأعراض بعد طعام أو دواء أو لسعة حشرة بوقت قصير',
    ),
    { ref: 'allergicEmergency' },
  ),
  exposures(
    'exposureSequence',
    L('Exposure and sequence', 'التعرّض وتسلسل الأعراض'),
    L(
      'What was the exposure, how soon did symptoms follow and what changed first?',
      'وش كان التعرّض وبعد كم بدأت الأعراض ووش أول شيء تغيّر؟',
    ),
    L('The exposure and sequence of symptoms were described as {}.', 'وصف التعرّض وتسلسل الأعراض {}.'),
    { ...text, when: is('allergenTiming'), ref: 'allergicEmergency' },
  ),
  exposures(
    'workVariation',
    L('Time away from work', 'فترات الانقطاع عن العمل'),
    L(
      'If you work, how do symptoms compare on work days, days off and longer breaks?',
      'إذا كنت تشتغل، كيف تقارن الأعراض في أيام العمل وأيام الراحة والإجازات الطويلة؟',
    ),
    L('The comparison during work and time away was {}.', 'مقارنة الأعراض أثناء العمل وخارجه {}.'),
    { ...text, ref: 'asthmaHistory' },
  ),
  related(
    'noiseBreath',
    L('Breathlessness with sound', 'ضيق النفس مع الصوت'),
    L('Was it hard to breathe when you noticed the sound?', 'كان التنفس صعب وقت ما لاحظت الصوت؟'),
    L('difficulty breathing when the sound was noticed', 'صعوبة التنفس وقت ملاحظة الصوت'),
    { when: possibleWhistle, priority: 'critical' },
  ),
  related(
    'rashWithNoise',
    L('Raised itchy rash', 'طفح بارز مع حكة'),
    L('Did a raised itchy rash appear during this episode?', 'طلع لك طفح بارز مع حكة خلال هالنوبة؟'),
    L('a raised itchy rash during this episode', 'طفح بارز مع حكة أثناء النوبة'),
    { ref: 'allergicEmergency' },
  ),
  related(
    'inhalerUse',
    L('Inhaler use this time', 'استعمال بخاخ هذه المرة'),
    L('Have you used an inhaler for this episode?', 'استخدمت بخاخ لهالنوبة؟'),
    L('inhaler use during this episode', 'استعمال بخاخ أثناء النوبة'),
    { ref: 'asthmaHistory' },
  ),
  related(
    'inhalerChange',
    L('Use and response compared with usual', 'الاستخدام والاستجابة مقارنة بالمعتاد'),
    L(
      'Which inhaler, how often compared with usual, and what effect did you notice?',
      'أي بخاخ وكم مرة مقارنة بالمعتاد ووش التأثير اللي لاحظته؟',
    ),
    L(
      'Inhaler use and perceived response were described as {}.',
      'وصف استخدام البخاخ والاستجابة الملحوظة {}.',
    ),
    { ...text, when: is('inhalerUse'), ref: 'asthmaSymptoms' },
  ),
  group('social', 'copdSaudi')(
    'passiveSmoke',
    L('Secondhand smoke', 'التدخين السلبي'),
    L('Are you regularly around other people’s tobacco smoke?', 'تتعرّض عادةً لدخان تدخين غيرك؟'),
    L('regular exposure to secondhand smoke', 'تعرّض معتاد للتدخين السلبي'),
    { relevantTo: ['wheeze', 'pleuritic'] },
  ),
  group('family', 'asthmaHistory')(
    'familyAirways',
    L('Family asthma or nasal allergy', 'الربو أو حساسية الأنف في العائلة'),
    L(
      'Has anyone in your family had asthma or nasal allergies?',
      'فيه أحد بالعائلة عنده ربو أو حساسية أنف؟',
    ),
    L('a family history of asthma or allergic rhinitis', 'تاريخ عائلي للربو أو حساسية الأنف'),
    { relevantTo: wheezeOnly },
  ),
  group('history', 'wheezing')(
    'priorBreathingCare',
    L('Previous urgent breathing care', 'رعاية عاجلة سابقة للتنفس'),
    L(
      'Have breathing problems ever led to emergency care, hospital or intensive care admission or a breathing tube?',
      'سبق احتجت بسبب التنفس تراجع الطوارئ أو تتنوّم بالمستشفى أو العناية المركزة أو يركّبون لك أنبوب تنفس؟',
    ),
    L(
      'prior urgent or hospital care or a breathing tube for breathing problems',
      'رعاية عاجلة أو تنويم أو أنبوب تنفس سابق بسبب مشاكل التنفس',
    ),
    { relevantTo: wheezeOnly },
  ),
  group('history', 'wheezing')(
    'breathingCareDetail',
    L('Previous care and timing', 'نوع الرعاية السابقة وتوقيتها'),
    L(
      'What care did you need, how often and when was the last time?',
      'وش الرعاية اللي احتجتها وكم مرة ومتى آخر مرة؟',
    ),
    L(
      'The type, frequency and timing of previous breathing care were described as {}.',
      'وصف الرعاية التنفسية السابقة وتكرارها وتوقيتها {}.',
    ),
    { ...text, relevantTo: wheezeOnly, when: is('priorBreathingCare') },
  ),
  group('function', 'wheezing', 'important', 'wheeze')(
    'breathingBaseline',
    L('Usual breathing and activity', 'التنفس والنشاط المعتادان'),
    L(
      'Before this began, how was your breathing at rest and during everyday activity?',
      'قبل ما تبدأ المشكلة كيف كان تنفسك وقت الراحة ومع نشاطك اليومي؟',
    ),
    L(
      'Usual breathing at rest and with activity was described as {}.',
      'وصف التنفس المعتاد في الراحة ومع النشاط {}.',
    ),
    { ...text, also: pleuriticAlso },
  ),
  group('function', 'asthmaSymptoms', 'important', 'wheeze')(
    'respImpact',
    L('Changes in daily life', 'التغيّرات في الحياة اليومية'),
    L(
      'How have these symptoms affected your usual activities, sleep and quality of life?',
      'كيف أثرت هالأعراض على نشاطك المعتاد ونومك وحياتك اليومية؟',
    ),
    L(
      'The impact on daily life and sleep was described as {}.',
      'وصف أثر الأعراض على الحياة اليومية والنوم {}.',
    ),
    { ...text, also: pleuriticAlso },
  ),
  pain(
    'painPosture',
    L('Positions and pain', 'الوضعيات والألم'),
    L(
      'Which positions help or worsen it, for example lying flat, sitting up or leaning forward?',
      'أي وضعية تخففه أو تزيده، مثل الاستلقاء على الظهر أو الجلوس أو الميل للأمام؟',
    ),
    L('Positional changes in pain were described as {}.', 'وصف تغيّر الألم مع الوضعية {}.'),
    { ...text, when: is('position') },
  ),
  pain(
    'painShoulder',
    L('Spread to the shoulder', 'الانتشار إلى الكتف'),
    L('Does the pain spread to either shoulder?', 'يمتد الألم لأي من الكتفين؟'),
    L('spread of pain to a shoulder', 'امتداد الألم إلى الكتف'),
    { ref: 'pleurisy' },
  ),
  pain(
    'painPeakOnset',
    L('Worst at onset', 'أقصى شدة عند البداية'),
    L('Was the pain at its worst the moment it started?', 'كان الألم بأشد درجة من أول لحظة بدأ فيها؟'),
    L('pain maximal at onset', 'بلوغ الألم أقصى شدته عند البداية'),
    { priority: 'critical' },
  ),
  pain(
    'painTiming',
    L('Timing and duration of bouts', 'توقيت النوبات ومدتها'),
    L(
      'At what times of day does it occur and how long does each bout last?',
      'في أي وقت من اليوم يجيك الألم وكم تستمر كل نوبة؟',
    ),
    L('Timing and duration of pain bouts were described as {}.', 'وصف توقيت نوبات الألم ومدتها {}.'),
    { ...text, when: is('course', 'intermittent'), ref: 'msd' },
  ),
  pain(
    'painWords',
    L('Other details of site or character', 'تفاصيل أخرى لموضع الألم أو طبيعته'),
    L(
      'How else would you describe the exact spot and what the pain feels like?',
      'كيف توصف بكلماتك مكان الألم بالضبط وطبيعته؟',
    ),
    L('Further description of site and character was {}.', 'تفاصيل موضع الألم وطبيعته حسب الإفادة {}.'),
    { ...text, ref: 'msd' },
  ),
  pain(
    'painBefore',
    L('Previous similar chest pain', 'ألم صدر مشابه سابقًا'),
    L('Have you had a similar pain before this episode?', 'سبق وجاك ألم مشابه قبل هالنوبة؟'),
    L('similar chest pain before this episode', 'ألم صدر مشابه قبل هذه النوبة'),
    { ref: 'msd' },
  ),
  pain(
    'painComparison',
    L('Earlier episodes and comparison', 'النوبات السابقة والمقارنة'),
    L(
      'How often, how long and in what circumstances? What has changed compared with before?',
      'كم مرة وكم تستمر وفي أي ظروف؟ وش تغيّر عن قبل؟',
    ),
    L(
      'Previous pain episodes and comparison were described as {}.',
      'وصف نوبات الألم السابقة والمقارنة بها {}.',
    ),
    { ...text, when: is('painBefore'), ref: 'msd' },
  ),
  pain(
    'painPriorCare',
    L('Prior checks and response', 'الفحوصات السابقة والاستجابة'),
    L(
      'What were you told about previous tests for this pain? What was tried and how did you respond?',
      'وش قالوا لك عن أي فحوصات سابقة لهالألم؟ وش جرّبت وكيف كانت الاستجابة؟',
    ),
    L(
      'Prior checks and response to any measures were recalled as {}.',
      'ما ذُكر عن الفحوصات السابقة والاستجابة لأي تدابير {}.',
    ),
    { ...text, when: is('painBefore'), ref: 'msd' },
  ),
  group('exposures', 'msd', 'important', 'pleuritic')(
    'chestInjury',
    L('Recent chest injury or strain', 'إصابة حديثة أو إجهاد للصدر'),
    L(
      'Was there a recent blow, injury or unusual strain involving your chest?',
      'تعرّضت مؤخرًا لضربة أو إصابة أو إجهاد غير معتاد في الصدر؟',
    ),
    L('a recent chest injury or strain', 'إصابة حديثة أو إجهاد في الصدر'),
  ),
  group('exposures', 'msd', 'important', 'pleuritic')(
    'injurySequence',
    L('Event and pain onset', 'الحدث وبداية الألم'),
    L(
      'What happened and when did the pain start in relation to it?',
      'وش صار ومتى بدأ الألم بالنسبة له؟',
    ),
    L(
      'The event and timing relative to pain were described as {}.',
      'وصف الحدث وتوقيته بالنسبة للألم {}.',
    ),
    { ...text, when: is('chestInjury') },
  ),
  group('associated', 'pleuriticHistory', 'important', 'pleuritic')(
    'oneLegChange',
    L('One-sided leg swelling', 'تورّم ساق واحدة'),
    L(
      'During this episode has one leg become swollen without the other?',
      'خلال هالنوبة تورّمت ساق وحدة دون الثانية؟',
    ),
    L('swelling of one leg only during this episode', 'تورّم ساق واحدة فقط خلال النوبة'),
    { priority: 'critical', when: is('legSymptoms') },
  ),
]
