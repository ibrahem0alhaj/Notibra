import { neuroEvents, sleepPaths, safetyPaths } from './catalog.ts'
import { L, type Symptom } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const relevantTo = sleepPaths
const also: Symptom[] = ['sleepBreathing']
const allSleep: Symptom[] = [...also, 'sleepDisturbance']
const sharedSleep: Symptom[] = [...sleepPaths, 'sleepDisturbance']
const urgent = group('urgent', 'response', 'critical', 'snoring')
const sleep = group('sleep', 'sleepHistory', 'important', 'snoring')
const sound = group('sleep', 'snoringHistory', 'important', 'snoring')
const breathing = group('respiratory', 'sleepNhs', 'important', 'sleepBreathing')
const witness = group('witness', 'snoringHistory', 'important', 'snoring')
const day = group('function', 'sleepHistory', 'important', 'snoring')
const direct = { also, when: is('sleepWitness'), witness: true }
const snoring = { also, when: is('snoreReport') }
const pauses = { also, when: is('pauseReport') }
const text = { also, field: free }

// Current danger is independent of earlier sleep events and of access to a witness.
export const sleepChecks = [
  urgent(
    'unresponsiveNow',
    L('Unresponsive now', 'عدم الاستجابة الآن'),
    L(
      'Is the person unresponsive to voice or touch right now?',
      'هل الشخص الآن ما يستجيب للصوت أو اللمس؟',
    ),
    L('current unresponsiveness to voice or touch', 'عدم استجابة للصوت أو اللمس حاليًا'),
    {
      also: [...allSleep, 'substanceUse', 'behaviourChange', ...safetyPaths, ...neuroEvents],
      observerOnly: true,
    },
  ),
  urgent(
    'breathingStoppedNow',
    L('Breathing stopped now', 'توقّف التنفس الآن'),
    L('Does the person appear to have stopped breathing right now?', 'هل يبدو أن التنفس متوقف الآن؟'),
    L('an apparent stop in breathing right now', 'توقّف ظاهر للتنفس حاليًا'),
    { also: [...allSleep, 'substanceUse', 'behaviourChange', ...safetyPaths], observerOnly: true },
  ),
]

export const sleepHistory = [
  sleep(
    'sleepBaseline',
    L('Usual sleep before this change', 'النوم المعتاد قبل التغيّر'),
    L(
      'Before this concern, how long and how well did you usually sleep? What was your breathing like?',
      'قبل هالمشكلة، كم كنت تنام عادة وكيف كان نومك وتنفسك؟',
    ),
    L('Usual sleep and breathing were described as {}.', 'وصف النوم والتنفس المعتادين {}.'),
    text,
  ),
  sleep(
    'nightPattern',
    L('Timing and variation', 'التوقيت والتفاوت'),
    L(
      'When was this last noticed, how often does it happen and does it vary through the night or with naps?',
      'متى آخر مرة لاحظتوا المشكلة وكم تتكرر؟ وهل تختلف خلال الليل أو مع القيلولة؟',
    ),
    L(
      'The timing and variation during sleep were described as {}.',
      'توقيت المشكلة وتفاوتها أثناء النوم حسب الإفادة {}.',
    ),
    text,
  ),
  sleep(
    'positionEffect',
    L('Change with sleep position', 'التغيّر مع وضعية النوم'),
    L(
      'How do the sounds or breathing during sleep compare on the back and on the side?',
      'كيف يختلف الصوت أو التنفس أثناء النوم على الظهر مقارنة بالجنب؟',
    ),
    L('The reported pattern during sleep was {}.', 'النمط أثناء النوم حسب الإفادة {}.'),
    {
      also,
      ref: 'snoringHistory',
      field: choice({
        back: L('more noticeable on the back', 'أوضح على الظهر'),
        side: L('more noticeable on the side', 'أوضح على الجنب'),
        same: L('similar on the back and side', 'متشابه على الظهر والجنب'),
        other: L('different in another position', 'مختلف في وضعية أخرى'),
        unseen: L('not observed in both positions', 'لم تتوفر ملاحظة في الوضعيتين'),
      }),
    },
  ),
  sleep(
    'otherPosition',
    L('Other position', 'وضعية أخرى'),
    L('In which position, and what changes?', 'في أي وضعية ووش يتغيّر؟'),
    L('The other position and change were described as {}.', 'وصف الوضعية الأخرى والتغيّر {}.'),
    { ...text, when: is('positionEffect', 'other'), ref: 'snoringHistory' },
  ),
  sound(
    'sleepSource',
    L('How the concern came to light', 'كيف لوحظت المشكلة'),
    L(
      'What did you notice yourself and what did others tell you, if anything? Please leave out names.',
      'وش لاحظت بنفسك ووش قالوا لك الآخرين إن وُجد؟ بدون أسماء.',
    ),
    L('The concern came to light as follows: {}.', 'تفاصيل ملاحظة المشكلة حسب الإفادة {}.'),
    text,
  ),
  sound(
    'sleepLimits',
    L('Limits of observation', 'حدود الملاحظة'),
    L(
      'What is hard to tell, for example because you sleep alone or no one saw the whole event?',
      'وش اللي يصعب التأكد منه، مثلًا لأنك تنام لحالك أو ما شاف أحد النوبة كاملة؟',
    ),
    L('Limits on observing sleep were described as {}.', 'حدود ملاحظة النوم حسب الإفادة {}.'),
    text,
  ),
  sound(
    'snoreReport',
    L('Reported snoring', 'الشخير حسب الإفادة'),
    L('Has the sound during sleep been described as snoring?', 'هل أحد وصف صوت النوم بأنه شخير؟'),
    L('a sleep-related sound described as snoring', 'صوت وُصف بالشخير أثناء النوم'),
    { also: allSleep },
  ),
  sound(
    'snoreSound',
    L('Description of the sound', 'وصف الصوت'),
    L(
      'How would you describe the sound, even if you are unsure what it is?',
      'كيف توصف الصوت حتى لو مو متأكد وش هو؟',
    ),
    L('The sound during sleep was described as {}.', 'وصف الصوت أثناء النوم {}.'),
    { ...text, when: possible('snoreReport') },
  ),
  sound(
    'snoreVolume',
    L('Snoring loudness', 'علو الشخير'),
    L(
      'How loud is the snoring, for example can it be heard from another room?',
      'كم يوصل صوت الشخير؟ مثلًا ينسمع من غرفة ثانية؟',
    ),
    L('Reported snoring loudness was {}.', 'علو الشخير حسب الإفادة {}.'),
    {
      ...snoring,
      field: choice({
        quiet: L('quiet', 'منخفض'),
        loud: L('loud', 'مرتفع'),
        veryLoud: L('very loud', 'مرتفع جدًا'),
        varies: L('variable', 'متفاوت'),
      }),
    },
  ),
  sound(
    'snoreContinuity',
    L('Continuity of snoring', 'استمرار الشخير'),
    L('Is the snoring constant or does it come and go?', 'الشخير مستمر أو يجي ويروح؟'),
    L('Snoring was described as {}.', 'وُصف الشخير بأنه {}.'),
    {
      ...snoring,
      field: choice({
        constant: L('constant', 'مستمر'),
        intermittent: L('intermittent', 'متقطع'),
        variable: L('variable across nights', 'متفاوت من ليلة لأخرى'),
      }),
    },
  ),
  sound(
    'snoreChange',
    L('Change from usual snoring', 'التغيّر عن الشخير المعتاد'),
    L(
      'How do the loudness and number of nights with snoring compare with before?',
      'كيف تغيّر علو الشخير وعدد الليالي اللي تشخر فيها عن أول؟',
    ),
    L('Comparison with previous snoring was reported as {}.', 'مقارنة الشخير بالسابق حسب الإفادة {}.'),
    { field: free, when: is('snoreReport') },
  ),
  sound(
    'snoreWakes',
    L('Waking to own snoring', 'الاستيقاظ على صوت الشخير'),
    L('Does the sound of your own snoring wake you?', 'تصحى على صوت شخيرك؟'),
    L('waking to the sound of one’s own snoring', 'استيقاظ بسبب صوت الشخير نفسه'),
    { when: is('snoreReport') },
  ),
  sound(
    'snoreDisruption',
    L('Effect on others', 'التأثير على الآخرين'),
    L('Has the snoring disturbed anyone else’s sleep?', 'هل الشخير أثّر على نوم أحد غيرك؟'),
    L('snoring disturbing someone else’s sleep', 'شخير يزعج الآخرين أثناء نومهم'),
    { when: is('snoreReport') },
  ),
  sound(
    'snoreImpact',
    L('Effect on sleeping arrangements', 'تأثير الشخير على ترتيبات النوم'),
    L(
      'What has changed for those affected, including where they sleep?',
      'وش تغيّر للي تأثر نومهم، بما فيه مكان النوم؟',
    ),
    L('Effects on others were described as {}.', 'التأثير على الآخرين حسب الإفادة {}.'),
    { field: free, when: is('snoreDisruption') },
  ),
  sound(
    'nasalBlock',
    L('Nasal blockage', 'انسداد الأنف'),
    L('Does your nose often feel blocked?', 'هل غالبًا تحس أن أنفك مسدود؟'),
    L('frequent nasal blockage', 'انسداد متكرر في الأنف'),
    { also },
  ),
  sound(
    'nasalTiming',
    L('Timing of nasal symptoms', 'توقيت أعراض الأنف'),
    L(
      'When is it blocked and how does this relate in time to the sleep concern?',
      'متى ينسد الأنف وكيف يتزامن مع مشكلة النوم؟',
    ),
    L('The timing of nasal blockage was described as {}.', 'توقيت انسداد الأنف حسب الإفادة {}.'),
    { ...text, when: is('nasalBlock') },
  ),
  // A relayed history and a first-hand observation answer different questions.
  sleep(
    'pauseReport',
    L('Reports of pauses in sleep', 'إفادة عن توقفات التنفس أثناء النوم'),
    L(
      'Has anyone told you that your breathing seemed to pause during sleep?',
      'قال لك أحد إن تنفسك كأنه يتوقف لحظات وأنت نايم؟',
    ),
    L(
      'having been told of apparent pauses in breathing during sleep',
      'إفادة من آخرين عن توقّفات ظاهرية للتنفس أثناء النوم',
    ),
    { also: allSleep, ref: 'sleepSymptoms' },
  ),
  sleep(
    'pauseDescription',
    L('What was said about breathing', 'ما قيل عن التنفس'),
    L(
      'What exactly were you told, including anything uncertain?',
      'وش قالوا لك بالضبط؟ وهل فيه شيء غير مؤكد؟',
    ),
    L('The relayed breathing account was {}.', 'الوصف المنقول للتنفس {}.'),
    { field: free, also: allSleep, when: possible('pauseReport') },
  ),
  sleep(
    'pausePattern',
    L('Pattern of reported pauses', 'نمط التوقفات المنقولة'),
    L(
      'How often were pauses mentioned and when was the most recent one?',
      'كم تتكرر التوقفات حسب اللي قالوه لك ومتى آخر مرة؟',
    ),
    L('The reported pattern of apparent pauses was {}.', 'نمط التوقفات الظاهرية حسب الإفادة {}.'),
    { ...pauses, field: free },
  ),
  sleep(
    'sleepWitness',
    L('Direct sleep observer available', 'توفر شاهد مباشر على النوم'),
    L(
      'Is someone who saw or heard this during sleep available to describe it directly, with permission?',
      'بإذن منك، فيه أحد شاف أو سمع اللي صار أثناء النوم ويقدر يوصفه بنفسه؟',
    ),
    L(
      'availability of a direct account from someone who observed sleep',
      'إمكانية أخذ إفادة مباشرة ممن لاحظ النوم',
    ),
    { also, ref: 'snoringHistory' },
  ),
  witness(
    'observedSleep',
    L('What the observer noticed', 'ما لاحظه الشاهد'),
    L(
      'What did you personally see or hear, and for how much of the night were you there? No names.',
      'وش شفت أو سمعت بنفسك وكم من الليل كنت موجود؟ بدون أسماء.',
    ),
    L(
      'Direct observations and their limits were described as {}.',
      'وصف المشاهدات المباشرة وحدودها {}.',
    ),
    { ...direct, field: free },
  ),
  witness(
    'heardSnore',
    L('Snoring heard directly', 'سماع الشخير مباشرة'),
    L('Did you personally hear what sounded like snoring?', 'هل سمعت بنفسك صوت يشبه الشخير؟'),
    L('personally hearing a sound like snoring', 'سماع صوت يشبه الشخير مباشرة'),
    direct,
  ),
  witness(
    'sawPause',
    L('Pause seen during sleep', 'توقّف ملحوظ أثناء النوم'),
    L(
      'Did you personally see breathing seem to stop briefly during sleep?',
      'هل شفت بنفسك التنفس كأنه وقف لحظات أثناء النوم؟',
    ),
    L(
      'personally seeing an apparent breathing pause during sleep',
      'ملاحظة توقّف ظاهري للتنفس أثناء النوم مباشرة',
    ),
    direct,
  ),
  witness(
    'pauseSequence',
    L('Observed sequence and estimated length', 'تسلسل ما شوهد والمدة التقريبية'),
    L(
      'What did you notice before and after the pause? About how long did it seem to last, if you can tell?',
      'وش لاحظت قبل التوقف وبعده؟ وكم بدا لك طوله تقريبًا إذا تقدر تحدد؟',
    ),
    L(
      'The observed sequence and estimated timing were described as {}.',
      'وصف تسلسل ما لوحظ والتوقيت التقديري {}.',
    ),
    { also, witness: true, when: is('sawPause'), field: free },
  ),
  witness(
    'sawChoking',
    L('Choking or gasping during sleep', 'اختناق أو لهاث أثناء النوم'),
    L(
      'Did you notice choking or gasping during sleep, even without seeing a pause?',
      'لاحظت اختناق أو لهاث أثناء النوم حتى لو ما شفت توقف؟',
    ),
    L('observing choking or gasping during sleep', 'ملاحظة اختناق أو لهاث أثناء النوم'),
    direct,
  ),
  witness(
    'observedRecovery',
    L('Breathing afterwards', 'التنفس بعدها'),
    L('How did breathing and responsiveness change afterwards?', 'كيف تغيّر التنفس والتجاوب بعدها؟'),
    L(
      'Breathing and responsiveness afterwards were described as {}.',
      'وصف التنفس والاستجابة لاحقًا {}.',
    ),
    { also, witness: true, field: free, when: { op: 'any', terms: [is('sawPause'), is('sawChoking')] } },
  ),
  breathing(
    'nightBreathing',
    L('Breathing pattern in sleep', 'نمط التنفس أثناء النوم'),
    L(
      'Apart from any snoring, what changes in the effort, rhythm or sound of breathing have been noticed?',
      'غير الشخير، وش التغيّر الملحوظ في مجهود التنفس أو انتظامه أو صوته؟',
    ),
    L('Breathing during sleep was described as {}.', 'وصف التنفس أثناء النوم {}.'),
    { field: free },
  ),
  breathing(
    'wakingChoke',
    L('Waking with a choking sensation', 'الاستيقاظ مع إحساس بالاختناق'),
    L('Have you woken with the feeling of choking?', 'صحيت وأنت تحس باختناق؟'),
    L('waking with a choking sensation', 'استيقاظ مع إحساس بالاختناق'),
    { also: ['sleepDisturbance'], priority: 'critical' },
  ),
  breathing(
    'chokeCourse',
    L('Course after waking', 'المسار بعد الاستيقاظ'),
    L(
      'What happens after you wake choking and how long does it last?',
      'وش يصير بعد ما تصحى على إحساس الاختناق وكم يستمر؟',
    ),
    L(
      'The course after waking with a choking sensation was {}.',
      'المسار بعد الاستيقاظ مع إحساس بالاختناق {}.',
    ),
    { also: ['sleepDisturbance'], field: free, when: is('wakingChoke') },
  ),
  breathing(
    'nightChest',
    L('Chest discomfort during sleep', 'انزعاج الصدر أثناء النوم'),
    L('Has chest pain or pressure woken you from sleep?', 'صحّاك من النوم ألم أو ضغط في الصدر؟'),
    L('waking with chest pain or pressure', 'استيقاظ بسبب ألم أو ضغط في الصدر'),
    { ref: 'sleepHistory', priority: 'critical' },
  ),
  breathing(
    'nightChestTiming',
    L('Last nocturnal chest symptoms', 'آخر أعراض صدرية ليلية'),
    L(
      'When did this last happen and how long did the discomfort last?',
      'متى آخر مرة وكم استمر الانزعاج؟',
    ),
    L(
      'Timing of chest symptoms on waking was described as {}.',
      'توقيت أعراض الصدر عند الاستيقاظ حسب الإفادة {}.',
    ),
    { field: free, when: is('nightChest'), ref: 'acute' },
  ),
  sleep(
    'frequentWaking',
    L('Repeated waking', 'تكرّر الاستيقاظ'),
    L('Do you wake repeatedly during sleep?', 'هل يتكرر استيقاظك من النوم؟'),
    L('repeated waking during sleep', 'استيقاظ متكرر أثناء النوم'),
    { also },
  ),
  sleep(
    'wakeCount',
    L('Number and reasons for awakenings', 'عدد مرات الاستيقاظ وأسبابه'),
    L(
      'Roughly how many times, what wakes you and how easily do you get back to sleep?',
      'تقريبًا كم مرة؟ وش يصحّيك وهل ترجع تنام بسهولة؟',
    ),
    L('Awakenings and return to sleep were described as {}.', 'وصف الاستيقاظ والعودة للنوم {}.'),
    { ...text, when: is('frequentWaking') },
  ),
  sleep(
    'nightUrination',
    L('Waking to pass urine', 'الاستيقاظ للتبوّل'),
    L('Do you wake from sleep to pass urine?', 'تصحى من النوم عشان تتبوّل؟'),
    L('waking to pass urine', 'استيقاظ للتبوّل'),
    { also },
  ),
  sleep(
    'morningHeadache',
    L('Headache on waking', 'صداع عند الاستيقاظ'),
    L('Do you have a headache when you wake up?', 'تحس بصداع أول ما تصحى؟'),
    L('headache on waking', 'صداع عند الاستيقاظ'),
    { also },
  ),
  sleep(
    'morningDry',
    L('Dry mouth on waking', 'جفاف الفم عند الاستيقاظ'),
    L('Is your mouth dry when you wake?', 'يكون فمك جاف لما تصحى؟'),
    L('dry mouth on waking', 'جفاف الفم عند الاستيقاظ'),
    { also, ref: 'sleepSymptoms' },
  ),
  sleep(
    'unrefreshed',
    L('Unrefreshing sleep', 'نوم غير مريح'),
    L('Do you still feel unrested when you wake up?', 'تصحى من النوم وأنت ما ارتحت؟'),
    L('unrefreshing sleep', 'نوم غير مريح'),
    { also: [...allSleep, 'fatigue'] },
  ),
  day(
    'sleepyDay',
    L('Daytime sleepiness', 'النعاس نهارًا'),
    L('Do you struggle to stay awake during the day?', 'يصعب عليك البقاء صاحي في النهار؟'),
    L('difficulty staying awake during the day', 'صعوبة في البقاء يقظًا نهارًا'),
    { also: [...allSleep, 'fatigue'] },
  ),
  day(
    'daySleepPattern',
    L('When sleepiness occurs', 'توقيت النعاس'),
    L(
      'When is it worst, and how has that changed from your usual level of alertness?',
      'متى يزيد النعاس وكيف يختلف عن يقظتك المعتادة؟',
    ),
    L(
      'Daytime alertness compared with usual was described as {}.',
      'اليقظة نهارًا مقارنة بالمعتاد حسب الإفادة {}.',
    ),
    { ...text, also: [...allSleep, 'fatigue'], when: is('sleepyDay') },
  ),
  day(
    'dayFatigue',
    L('Daytime fatigue', 'التعب نهارًا'),
    L(
      'Do you feel tired or low in energy during the day, even if you are not sleepy?',
      'تحس بتعب أو قلة طاقة خلال اليوم حتى لو ما فيك نعاس؟',
    ),
    L('daytime fatigue', 'تعب نهاري'),
    { also: allSleep },
  ),
  day(
    'dozing',
    L('Unintended sleep', 'الغفوة دون قصد'),
    L(
      'Have you fallen asleep without meaning to during everyday activities?',
      'غفيت من غير قصد خلال أنشطتك اليومية؟',
    ),
    L('unintended sleep during everyday activities', 'غفوة دون قصد خلال الأنشطة اليومية'),
    { also: allSleep, ref: 'sleepDriving' },
  ),
  day(
    'dozePattern',
    L('Circumstances of dozing', 'ظروف الغفوة'),
    L(
      'What were you doing, how often has it happened and when was the last time?',
      'وش كنت تسوي وكم تتكرر ومتى آخر مرة؟',
    ),
    L('Unintended sleep episodes were described as {}.', 'وصف نوبات الغفوة غير المقصودة {}.'),
    { field: free, also: allSleep, when: is('dozing'), ref: 'sleepDriving' },
  ),
  day(
    'dayFocus',
    L('Concentration or memory', 'التركيز أو الذاكرة'),
    L(
      'Have you noticed problems concentrating or remembering things?',
      'لاحظت صعوبة في التركيز أو التذكّر؟',
    ),
    L('difficulty concentrating or remembering things', 'صعوبة في التركيز أو التذكّر'),
    { also },
  ),
  day(
    'dayImpact',
    L('Daytime effects', 'التأثير خلال اليوم'),
    L(
      'How has this affected your work, studies, relationships or usual tasks?',
      'كيف أثّر هذا على عملك أو دراستك أو علاقاتك أو مهامك المعتادة؟',
    ),
    L(
      'Effects on daily activities were described as {}.',
      'التأثير على الأنشطة اليومية حسب الإفادة {}.',
    ),
    {
      ...text,
      when: { op: 'any', terms: ['dayFocus', 'dayFatigue', 'sleepyDay', 'dozing'].map((k) => is(k)) },
    },
  ),
  // Do not suppress a concrete incident because general sleepiness was denied.
  day(
    'unsafeSleepiness',
    L('Sleepiness during a hazardous task', 'نعاس أثناء مهمة تتطلب الانتباه'),
    L(
      'Have you struggled to stay awake while driving, using machinery or doing anything where a lapse could harm someone?',
      'صعب عليك تبقى صاحي وأنت تسوق أو تشغّل آلة أو تسوي شيء الغفلة فيه ممكن تضر أحد؟',
    ),
    L(
      'difficulty staying awake during driving or another safety-sensitive task',
      'صعوبة في البقاء يقظًا أثناء القيادة أو مهمة تتطلب الانتباه للسلامة',
    ),
    { also: allSleep, ref: 'sleepDriving' },
  ),
  day(
    'unsafeTask',
    L('Activity and timing', 'النشاط والتوقيت'),
    L(
      'What were you doing, when did it happen and when will you next do this task?',
      'وش كنت تسوي ومتى صار هذا ومتى بتقوم بنفس المهمة مرة ثانية؟',
    ),
    L('The task and timing were described as {}.', 'تفاصيل المهمة وتوقيتها حسب الإفادة {}.'),
    { field: free, also: allSleep, when: is('unsafeSleepiness'), ref: 'sleepDriving' },
  ),
  day(
    'drivingIncident',
    L('Recent crash or near miss', 'حادث أو شبه حادث مؤخرًا'),
    L(
      'Was there a recent crash or near miss while driving that you think involved sleepiness, fatigue or loss of attention?',
      'صار لك مؤخرًا حادث أو كدت تسوي حادث وأنت تسوق وتعتقد إن للنعاس أو التعب أو تشتت الانتباه دور فيه؟',
    ),
    L(
      'a recent driving incident or near miss possibly involving sleepiness, fatigue or inattention',
      'حادث أو شبه حادث أثناء القيادة مؤخرًا ربما ارتبط بالنعاس أو التعب أو تشتت الانتباه',
    ),
    { also: allSleep, ref: 'sleepDriving' },
  ),
  day(
    'incidentHistory',
    L('Incident account', 'وصف الحادثة'),
    L(
      'When was it, and what happened just before and afterwards? Please leave out identifying details.',
      'متى صار ووش حصل قبله وبعده؟ بدون تفاصيل تكشف الهوية.',
    ),
    L('The driving incident was described as {}.', 'وصف حادثة القيادة {}.'),
    { field: free, also: allSleep, when: is('drivingIncident'), ref: 'sleepDriving' },
  ),
  group('social', 'sleepHistory')(
    'vigilanceWork',
    L('Work requiring alertness for safety', 'عمل يتطلب اليقظة للسلامة'),
    L(
      'Does your job involve professional driving or depend on constant alertness for safety?',
      'هل عملك يتضمن القيادة كمهنة أو يتطلب يقظة مستمرة للسلامة؟',
    ),
    L(
      'work involving professional driving or safety-critical vigilance',
      'عمل يتضمن القيادة كمهنة أو يتطلب يقظة مستمرة للسلامة',
    ),
    { relevantTo: sharedSleep },
  ),
  group('medicines', 'snoringHistory')(
    'sleepSedative',
    L('Medicines causing sleepiness', 'أدوية تسبب النعاس'),
    L(
      'Do you take anything that makes you sleepy or relaxes your muscles?',
      'تستخدم أي شيء يسبب لك نعاس أو يرخي العضلات؟',
    ),
    L('use of something sedating or muscle-relaxing', 'استخدام مادة مهدئة أو مرخية للعضلات'),
    { relevantTo },
  ),
  group('medicines', 'snoringHistory')(
    'sleepSedativeTiming',
    L('Timing of sedating substances', 'توقيت المواد المهدئة'),
    L(
      'What do you take, when in relation to sleep and has that changed?',
      'وش تستخدم ومتى بالنسبة لنومك وهل تغيّر هذا؟',
    ),
    L('Reported use in relation to sleep was {}.', 'تفاصيل الاستخدام بالنسبة للنوم {}.'),
    { relevantTo, field: free, when: is('sleepSedative') },
  ),
  group('social', 'snoringHistory', 'optional')(
    'sleepAlcohol',
    L('Alcohol and bedtime', 'الكحول ووقت النوم'),
    L(
      'In private, if comfortable, what alcohol, if any, do you drink, how much and how close to sleep?',
      'على انفراد وإذا يناسبك، هل تشرب الكحول؟ إذا نعم، وش النوع والكمية وكم بينه وبين النوم؟',
    ),
    L('The account of alcohol in relation to sleep was {}.', 'الإفادة عن الكحول وعلاقته بوقت النوم {}.'),
    { relevantTo, field: free },
  ),
  group('history', 'sleepNhs')(
    'sleepStudy',
    L('Previous sleep study', 'دراسة نوم سابقة'),
    L(
      'Have you had a sleep study at home or in a sleep centre?',
      'سبق سويت دراسة للنوم في البيت أو في مركز نوم؟',
    ),
    L('a previous sleep study', 'دراسة نوم سابقة'),
    { relevantTo: sharedSleep },
  ),
  group('history', 'sleepNhs')(
    'studyAccount',
    L('Reported sleep study history', 'إفادة عن دراسة النوم'),
    L('When was the study and what were you told about it?', 'متى كانت الدراسة ووش قالوا لك عنها؟'),
    L('The recollection of the sleep study was {}.', 'ما ذُكر عن دراسة النوم {}.'),
    { relevantTo: sharedSleep, field: free, when: is('sleepStudy') },
  ),
]
