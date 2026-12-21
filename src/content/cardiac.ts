import { neuroEvents, dizzyPaths, sleepPaths } from './catalog.ts'
import { L, type Predicate, type Symptom } from '../domain/model.ts'
import { group, choice, free } from './builder.ts'
import { is } from './sources.ts'

const pal = group('urgent', 'palpitations', 'critical', 'palpitations')
const rhythm = group('rhythm', 'palpitations', 'important', 'palpitations')
const associated = group('associated', 'palpitations', 'important', 'palpitations')
const event = group('urgent', 'blackouts', 'critical', 'syncope')
const before = group('before', 'syncope', 'important', 'syncope')
const witness = group('witness', 'blackouts', 'important', 'syncope')
const recovery = group('recovery', 'blackouts', 'important', 'syncope')
const history = group('history', 'palpitations')
const family = group('family', 'blackouts', 'critical')

// Reuse wording, never the episode answers. An uncertain blackout still warrants
// asking about observations. Only explicit loss opens the unconscious interval.
const also: Symptom[] = ['palpitations']
const eventPaths = [...also, ...neuroEvents]
const possibleLoss: Predicate = {
  op: 'any',
  terms: [
    is('loss'),
    { op: 'state', key: 'loss', value: 'unknown' },
    { op: 'state', key: 'loss', value: 'unsure' },
  ],
}
const direct = { also, witness: true, when: is('witnessAvailable') }
const relevantTo: Symptom[] = ['palpitations', 'syncope', ...neuroEvents]

export const cardiac = [
  pal(
    'palNow',
    L('Palpitations now', 'الخفقان الآن'),
    L('Do you feel the unusual heartbeat right now?', 'تحس بالخفقان الحين؟'),
    L('current palpitations', 'خفقان حالي'),
    { also: ['panicAttacks'], ref: 'palpitationsNhs' },
  ),
  pal(
    'palPersistent',
    L('Persistent palpitations', 'خفقان مستمر'),
    L('Has this episode continued without settling?', 'من يوم بدأ الخفقان، استمر معك بدون ما يهدأ؟'),
    L('palpitations that have not settled', 'استمرار الخفقان دون أن يهدأ'),
    { also: ['panicAttacks'], ref: 'palpitationsNhs', when: is('palNow') },
  ),
  pal(
    'palBreath',
    L('Breathlessness with palpitations', 'ضيق النفس مع الخفقان'),
    L('Did you feel short of breath with the palpitations?', 'جاك ضيق نفس مع الخفقان؟'),
    L('breathlessness with palpitations', 'ضيق نفس مع الخفقان'),
  ),
  pal(
    'palFaint',
    L('Feeling faint', 'الشعور بقرب الإغماء'),
    L(
      'With the palpitations, did you feel light-headed or close to passing out?',
      'مع الخفقان حسّيت بدوخة أو إنك بتفقد الوعي؟',
    ),
    L(
      'light-headedness or a feeling of impending faint with palpitations',
      'دوخة أو شعور بقرب الإغماء مع الخفقان',
    ),
  ),
  event(
    'loss',
    L('Loss of consciousness', 'فقدان الوعي'),
    L('Did you lose consciousness at any point in this episode?', 'فقدت الوعي ولو للحظات خلال هالنوبة؟'),
    L('loss of consciousness during the episode', 'فقدان الوعي أثناء النوبة'),
    { also: [...eventPaths, ...dizzyPaths, 'panicAttacks'] },
  ),
  event(
    'recoveryState',
    L('Recovery so far', 'حالة التعافي الآن'),
    L(
      'Are you fully back to your usual self now, or are there still changes?',
      'رجعت لوضعك المعتاد تمامًا الحين أو باقي فيه تغيّر؟',
    ),
    L('Recovery is described as {}.', 'وُصف التعافي بأنه {}.'),
    {
      also: [...also, 'panicAttacks'],
      when: possibleLoss,
      field: choice({ full: L('complete', 'كامل'), incomplete: L('incomplete', 'غير مكتمل') }),
    },
  ),
  event(
    'injury',
    L('Injury during the episode', 'إصابة أثناء النوبة'),
    L('Were you hurt during the episode?', 'تعرّضت لإصابة وقت النوبة؟'),
    L('injury during the episode', 'إصابة أثناء النوبة'),
    { also, when: possibleLoss },
  ),
  event(
    'injuryDetails',
    L('Site and extent of injury', 'موضع الإصابة وشدتها'),
    L('Where were you hurt and how badly?', 'وين كانت الإصابة وكيف كانت شدتها؟'),
    L('The reported injury was {}.', 'تفاصيل الإصابة حسب الإفادة {}.'),
    { also, when: is('injury'), field: free, priority: 'important' },
  ),
  event(
    'episodePain',
    L('Chest pain around the event', 'ألم الصدر قبيل النوبة أو خلالها أو بعدها مباشرة'),
    L(
      'Was there chest pain just before, during or just after this episode?',
      'حسّيت بألم بالصدر قبل النوبة مباشرة أو خلالها أو بعدها مباشرة؟',
    ),
    L('chest pain around the episode', 'ألم في الصدر قبل النوبة مباشرة أو خلالها أو بعدها مباشرة'),
    { also: [...eventPaths, 'panicAttacks'], ref: 'syncope' },
  ),
  event(
    'episodeExercise',
    L('Timing relative to exercise', 'توقيت النوبة بالنسبة للمجهود'),
    L(
      'Did the episode start during exercise, just after stopping, or neither?',
      'بدأت النوبة وأنت تبذل مجهود، بعد ما وقفت مباشرة، أو في وقت ثاني؟',
    ),
    L('The episode began {}.', 'بدأت النوبة {}.'),
    {
      also: eventPaths,
      field: choice({
        during: L('during exercise', 'أثناء المجهود'),
        after: L('just after stopping exercise', 'بعد التوقف عن المجهود مباشرة'),
        neither: L('at another time', 'في وقت آخر'),
      }),
    },
  ),
  event(
    'episodeActivity',
    L('Exertion at onset', 'نوع المجهود'),
    L('What activity were you doing and how strenuous was it?', 'وش كنت تسوي وكم كان المجهود شديد؟'),
    L('Activity at onset was described as {}.', 'النشاط عند بداية النوبة حسب الإفادة {}.'),
    {
      also: eventPaths,
      ref: 'syncope',
      when: is('episodeExercise', 'during'),
      field: free,
      priority: 'important',
    },
  ),
  event(
    'eventPalpitations',
    L('Palpitations before the event', 'الخفقان قبل النوبة'),
    L(
      'Did you feel pounding, fluttering or irregular beats just beforehand?',
      'حسيت بخفقان أو رفرفة أو لخبطة في النبض قبلها مباشرة؟',
    ),
    L('palpitations immediately before the episode', 'خفقان قبل النوبة مباشرة'),
    { also: neuroEvents, ref: 'syncope' },
  ),
  event(
    'newBreath',
    L('New or unexplained breathlessness', 'ضيق نفس جديد أو غير مفسّر'),
    L(
      'Have you had new breathlessness or shortness of breath you cannot explain?',
      'صار عندك ضيق نفس جديد أو ما تعرف له سبب؟',
    ),
    L('new or unexplained breathlessness', 'ضيق نفس جديد أو غير مفسّر'),
    { also: neuroEvents },
  ),
  event(
    'episodeWhen',
    L('Episode timing', 'وقت النوبة'),
    L('Roughly when did this episode start?', 'متى تقريبًا بدأت هالنوبة؟'),
    L('Reported time of onset was {}.', 'وقت بداية النوبة حسب الإفادة {}.'),
    { also: eventPaths, priority: 'important', field: free, ref: 'syncope' },
  ),
  rhythm(
    'palDuration',
    L('Length of this episode', 'مدة نوبة الخفقان'),
    L(
      'How long did the palpitations last, or how long have they lasted so far?',
      'كم استمر الخفقان أو كم صار له إلى الآن؟',
    ),
    L('Reported duration of this episode was {}.', 'مدة نوبة الخفقان حسب الإفادة {}.'),
    { field: free },
  ),
  rhythm(
    'palStart',
    L('Onset of palpitations', 'بداية الخفقان'),
    L(
      'Did the change in heartbeat start suddenly or build up gradually?',
      'تغيرت دقات القلب فجأة أو بالتدريج؟',
    ),
    L('Palpitations began {}.', 'بدأ الخفقان {}.'),
    { field: choice({ sudden: L('suddenly', 'فجأة'), gradual: L('gradually', 'بالتدريج') }) },
  ),
  rhythm(
    'palEnd',
    L('How it stopped', 'كيف توقف الخفقان'),
    L('Did the palpitations stop suddenly or gradually ease off?', 'وقف الخفقان فجأة أو خف شوي شوي؟'),
    L('Palpitations stopped {}.', 'توقف الخفقان {}.'),
    {
      when: is('palNow', false),
      field: choice({ sudden: L('suddenly', 'فجأة'), gradual: L('gradually', 'بالتدريج') }),
    },
  ),
  rhythm(
    'palSensation',
    L('Heartbeat sensation', 'وصف الدقات'),
    L(
      'How did it feel, for example racing, pounding, fluttering or missed beats?',
      'كيف كانت الدقات؟ مثلًا سريعة، قوية، فيها رفرفة أو كأنها تفوّت دقّة؟',
    ),
    L('The heartbeat felt like {}.', 'وصف الإحساس بالدقات هو {}.'),
    { field: free, ref: 'palpitationsNhs' },
  ),
  rhythm(
    'palCadence',
    L('Perceived rhythm', 'انتظام النبض حسب الإحساس'),
    L(
      'Could you tap out the beats? Did they feel regular or irregular?',
      'ممكن تنقر بإصبعك مثل الدقات؟ حسّيتها منتظمة أو ملخبطة؟',
    ),
    L('The heartbeat felt {}.', 'حسب الإفادة كانت الدقات {}.'),
    {
      field: choice({
        regular: L('regular', 'منتظمة'),
        irregular: L('irregular', 'غير منتظمة'),
        varying: L('variable', 'متفاوتة الانتظام'),
      }),
    },
  ),
  rhythm(
    'palPrior',
    L('Previous palpitations', 'خفقان سابق'),
    L('Have you had similar palpitations before?', 'سبق جاك خفقان مثل هذا؟'),
    L('previous similar palpitations', 'نوبات خفقان مشابهة سابقة'),
  ),
  rhythm(
    'palFrequency',
    L('Frequency and course', 'تكرار الخفقان وتطوره'),
    L('How often do they happen and has that changed?', 'كم مرة تتكرر وهل تغير عدد المرات؟'),
    L(
      'Reported frequency and change over time were {}.',
      'تكرار الخفقان وتغيّره مع الوقت حسب الإفادة {}.',
    ),
    { field: free, when: is('palPrior') },
  ),
  rhythm(
    'palTriggers',
    L('Other circumstances', 'ظروف أخرى'),
    L(
      'What else was happening, such as stress or lack of sleep?',
      'وش كان يصير وقتها؟ مثلًا توتر أو قلة نوم؟',
    ),
    L(
      'Other circumstances reported around the palpitations were {}.',
      'ظروف أخرى رافقت الخفقان حسب الإفادة {}.',
    ),
    { field: free, ref: 'palpitationsNhs' },
  ),
  rhythm(
    'palCaffeine',
    L('Caffeine before onset', 'الكافيين قبل الخفقان'),
    L(
      'Did you have caffeine, such as coffee, tea or an energy drink, beforehand?',
      'قبل الخفقان شربت قهوة أو شاي أو مشروب طاقة أو شي فيه كافيين؟',
    ),
    L('caffeine intake before the palpitations', 'تناول الكافيين قبل الخفقان'),
  ),
  rhythm(
    'palCaffeineDetails',
    L('Amount and timing', 'الكمية والتوقيت'),
    L(
      'What did you have, how much and how long before the symptoms?',
      'وش شربت وكم الكمية وقبل الخفقان بكم؟',
    ),
    L('Reported caffeine intake and timing were {}.', 'كمية الكافيين وتوقيته حسب الإفادة {}.'),
    { field: free, when: is('palCaffeine') },
  ),
  rhythm(
    'palSubstances',
    L('Medicines and other exposures', 'الأدوية والمواد الأخرى'),
    L(
      'In private, if comfortable, what did you take around that time, including cold remedies, supplements, nicotine, alcohol or other substances?',
      'على انفراد وإذا يناسبك، وش استخدمت وقتها من أدوية الزكام أو المكملات أو النيكوتين أو الكحول أو مواد ثانية؟',
    ),
    L(
      'Reported exposures around the palpitations were {}.',
      'الأدوية أو المواد المستخدمة حول وقت الخفقان حسب الإفادة {}.',
    ),
    { field: free },
  ),
  associated(
    'palHeat',
    L('Heat intolerance', 'عدم تحمّل الحر'),
    L('Has it become harder to tolerate heat?', 'صرت ما تتحمل الحر مثل أول؟'),
    L('reduced tolerance of heat', 'تراجع تحمّل الحر'),
  ),
  associated(
    'palTremor',
    L('Tremor', 'الرجفة'),
    L('Have you noticed trembling in your hands?', 'لاحظت رجفة في يديك؟'),
    L('hand tremor', 'رجفة اليدين'),
  ),
  associated(
    'palWeight',
    L('Weight loss', 'نقص الوزن'),
    L('Have you lost weight recently?', 'نقص وزنك مؤخرًا؟'),
    L('recent weight loss', 'نقص الوزن مؤخرًا'),
  ),
  associated(
    'palFatigue',
    L('Fatigue', 'الإرهاق'),
    L('Have you felt unusually tired?', 'حسّيت بتعب أكثر من المعتاد؟'),
    L('unusual fatigue', 'إرهاق غير معتاد'),
  ),
  before(
    'eventContext',
    L('Circumstances', 'ظروف النوبة'),
    L(
      'What was happening just before this, such as pain, a procedure, coughing or straining?',
      'وش كان يصير قبلها مباشرة؟ مثلًا ألم أو إجراء طبي أو كحة أو شدّ؟',
    ),
    L(
      'Immediately beforehand the reported circumstances were {}.',
      'الظروف قبل النوبة مباشرة حسب الإفادة {}.',
    ),
    { also: neuroEvents, ref: 'blackouts', field: free },
  ),
  before(
    'eventPosture',
    L('Posture before the event', 'الوضعية قبل النوبة'),
    L(
      'Were you lying down, sitting, standing or in another position just before this?',
      'قبلها مباشرة كنت مستلقي أو جالس أو واقف أو في وضعية ثانية؟',
    ),
    L('The patient was {} just before the event.', 'كان وضع الجسم قبل النوبة مباشرة {}.'),
    {
      also: neuroEvents,
      priority: 'critical',
      field: choice({
        lying: L('lying down', 'الاستلقاء'),
        sitting: L('sitting', 'الجلوس'),
        standing: L('standing', 'الوقوف'),
        other: L('in another position', 'وضعية أخرى'),
      }),
    },
  ),
  before(
    'standingTime',
    L('Time standing', 'مدة الوقوف'),
    L('How long had you been standing?', 'كم صار لك واقف وقتها؟'),
    L('Reported time standing was {}.', 'مدة الوقوف حسب الإفادة {}.'),
    { also: neuroEvents, when: is('eventPosture', 'standing'), field: free },
  ),
  before(
    'prodrome',
    L('Warning symptoms', 'أعراض منذرة'),
    L('Did you notice any warning before the event?', 'حسّيت بأي علامة تنبّهك قبل النوبة؟'),
    L('warning symptoms before the event', 'أعراض منذرة قبل النوبة'),
    { also: neuroEvents, priority: 'critical', ref: 'blackouts' },
  ),
  before(
    'prodromeDetails',
    L('Symptoms and sequence', 'الأعراض وترتيبها'),
    L(
      'What did you feel first and what followed, for example warmth, sweating, nausea or dimming vision?',
      'بإيش حسّيت أول شي ووش جاء بعده؟ مثلًا حرارة أو عرق أو غثيان أو سواد بالنظر؟',
    ),
    L('Warning symptoms were described as {}.', 'وُصفت الأعراض المنذرة بأنها {}.'),
    { also: neuroEvents, field: free, when: is('prodrome') },
  ),
  before(
    'priorLoss',
    L('Previous blackouts', 'فقدان وعي سابق'),
    L('Have you ever lost consciousness before this episode?', 'سبق فقدت الوعي قبل هالنوبة؟'),
    L('previous loss of consciousness', 'فقدان وعي سابق'),
    { also: ['lossOfConsciousness'], ref: 'blackouts' },
  ),
  before(
    'priorFrequency',
    L('Number and frequency', 'العدد والتكرار'),
    L('Roughly how many times, and how far apart?', 'كم مرة تقريبًا وكم كان بينها؟'),
    L(
      'The number and spacing of previous blackouts were reported as {}.',
      'عدد نوبات فقدان الوعي السابقة والفاصل بينها حسب الإفادة {}.',
    ),
    { also: ['lossOfConsciousness'], ref: 'blackouts', field: free, when: is('priorLoss') },
  ),
  before(
    'closeRecurrences',
    L('Repeated blackouts in a short time', 'تكرر فقدان الوعي خلال فترة قصيرة'),
    L(
      'Has loss of consciousness recurred several times in a short period?',
      'تكرر فقدان الوعي عدة مرات خلال فترة قصيرة؟',
    ),
    L('several blackouts in a short period', 'تكرر فقدان الوعي عدة مرات خلال فترة قصيرة'),
    { also: ['lossOfConsciousness'], priority: 'critical', when: is('priorLoss') },
  ),
  before(
    'eventMedicines',
    L('Medicines at the time', 'الأدوية وقت النوبة'),
    L(
      'What medicines were you taking then and what has changed since?',
      'وش الأدوية اللي كنت تستخدمها وقتها ووش تغير بعدها؟',
    ),
    L(
      'Reported medication use at the time and subsequent changes were {}.',
      'الأدوية وقت النوبة وما طرأ عليها من تغييرات حسب الإفادة {}.',
    ),
    { also: neuroEvents, field: free, ref: 'blackouts' },
  ),
  history(
    'seizureHistory',
    L('Previous seizure diagnosis', 'تشخيص سابق بنوبات صرعية'),
    L('Has a clinician ever diagnosed a seizure disorder?', 'سبق شخّص لك طبيب اضطراب يسبب نوبات صرعية؟'),
    L('a previous diagnosis of a seizure disorder', 'تشخيص سابق باضطراب يسبب نوبات صرعية'),
    { ref: 'syncope', relevantTo: ['syncope', ...neuroEvents] },
  ),
  witness(
    'witnessed',
    L('Witness present', 'وجود شاهد'),
    L('Did anyone see what happened? No names, please.', 'فيه أحد شاف اللي صار؟ من غير أسماء.'),
    L('a witness to the episode', 'شاهد على النوبة'),
    { also, when: possibleLoss },
  ),
  witness(
    'witnessAvailable',
    L('Witness account available', 'توفر إفادة الشاهد'),
    L(
      'Can we hear directly from a witness, without recording their identity?',
      'نقدر نسمع من الشاهد نفسه من غير ما نسجل بياناته؟',
    ),
    L('an available first-hand witness account', 'إفادة مباشرة متاحة من الشاهد'),
    { also, when: is('witnessed') },
  ),
  witness(
    'witnessStory',
    L('Witness description', 'وصف الشاهد'),
    L(
      'What did you see before, during and after the event? Please omit names.',
      'وش شفت قبل النوبة وأثناءها وبعدها؟ من غير أسماء.',
    ),
    L('The witness description was {}.', 'وصف الشاهد للنوبة هو {}.'),
    { ...direct, field: free },
  ),
  witness(
    'witnessAppearance',
    L('Colour and eyes', 'اللون وحالة العينين'),
    L(
      'What colour did the person look and were their eyes open or closed?',
      'كيف كان لون الشخص وهل كانت عيونه مفتوحة أو مغمضة؟',
    ),
    L('Colour and eye appearance were described as {}.', 'اللون وحالة العينين حسب الإفادة {}.'),
    { ...direct, field: free },
  ),
  witness(
    'headTurn',
    L('Head turning to one side', 'التفات الرأس إلى جانب واحد'),
    L(
      'Did you see the head turn to one side during the episode?',
      'شفت الرأس يلتفت لجهة وحدة وقت النوبة؟',
    ),
    L('turning of the head to one side during the episode', 'التفات الرأس إلى جانب واحد أثناء النوبة'),
    { ...direct, priority: 'critical' },
  ),
  witness(
    'jerking',
    L('Limb jerking', 'نفضات الأطراف'),
    L('Did you see jerking of the arms or legs?', 'شفت نفضات في الذراعين أو الرجلين؟'),
    L('jerking of the limbs during the episode', 'نفضات في الأطراف أثناء النوبة'),
    { ...direct, priority: 'critical' },
  ),
  witness(
    'jerkDuration',
    L('Duration of jerking', 'مدة النفضات'),
    L('About how long did the jerking last?', 'كم استمرت النفضات تقريبًا؟'),
    L('Jerking reportedly lasted {}.', 'مدة النفضات حسب الإفادة {}.'),
    { ...direct, when: is('jerking'), field: free },
  ),
  recovery(
    'lossDuration',
    L('Time unconscious', 'مدة فقدان الوعي'),
    L(
      'About how long was it from losing consciousness to waking up, if known?',
      'إذا تعرف، كم مرّ من وقت فقدان الوعي إلى الإفاقة تقريبًا؟',
    ),
    L('The estimated time unconscious was {}.', 'مدة فقدان الوعي التقديرية {}.'),
    { also: eventPaths, when: is('loss'), field: free },
  ),
  recovery(
    'recoveryTime',
    L('Time to usual state', 'الوقت حتى التعافي'),
    L(
      'How long did it take to feel completely back to usual?',
      'كم استغرق الوقت لين رجعت لطبيعتك تمامًا؟',
    ),
    L('The reported time to full recovery was {}.', 'الوقت حتى التعافي التام حسب الإفادة {}.'),
    { also, ref: 'syncope', when: is('recoveryState', 'full'), field: free },
  ),
  recovery(
    'residual',
    L('Remaining changes', 'التغيّرات المستمرة'),
    L('What is still different from usual?', 'وش اللي إلى الآن مو مثل المعتاد؟'),
    L('Changes still present were described as {}.', 'التغيّرات المستمرة حسب الإفادة {}.'),
    { also, when: is('recoveryState', 'incomplete'), field: free },
  ),
  recovery(
    'weaknessAfter',
    L('One-sided weakness after the event', 'ضعف في جهة واحدة بعد النوبة'),
    L(
      'Was there weakness on one side of the body after the episode?',
      'صار فيه ضعف بجهة وحدة من الجسم بعد النوبة؟',
    ),
    L('one-sided weakness after the episode', 'ضعف في جانب واحد من الجسم بعد النوبة'),
    { also, when: possibleLoss, priority: 'critical' },
  ),
  recovery(
    'confusionAfter',
    L('Confusion during recovery', 'التشوش أثناء التعافي'),
    L('Was there any confusion after the episode?', 'صار فيه تشوش أو لخبطة بعد النوبة؟'),
    L('confusion during recovery', 'تشوش أثناء التعافي'),
    { also, when: possibleLoss, priority: 'critical' },
  ),
  recovery(
    'confusionTime',
    L('Course of confusion', 'تطور التشوش'),
    L(
      'How long did the confusion last or is it still present?',
      'كم استمر التشوش أو هل هو مستمر للحين؟',
    ),
    L('The course of confusion was described as {}.', 'تطور التشوش حسب الإفادة {}.'),
    { also, when: is('confusionAfter'), field: free },
  ),
  recovery(
    'tongueBite',
    L('Tongue biting', 'عض اللسان'),
    L('Was the tongue bitten during the episode?', 'صار فيه عض للسان وقت النوبة؟'),
    L('tongue biting during the episode', 'عض اللسان أثناء النوبة'),
    { also, when: possibleLoss, priority: 'critical' },
  ),
  recovery(
    'biteSite',
    L('Site of tongue bite', 'موضع عض اللسان'),
    L(
      'Where was the bite, for example on the side or the tip?',
      'وين كانت العضّة، مثلًا على الجنب أو الطرف؟',
    ),
    L('The site of the tongue bite was {}.', 'موضع عض اللسان حسب الإفادة {}.'),
    { also, when: is('tongueBite'), field: free },
  ),
  history(
    'heartFailure',
    L('Heart failure history', 'تاريخ قصور القلب'),
    L(
      'Has a clinician ever told you that you have heart failure?',
      'سبق قال لك طبيب إن عندك قصور في القلب؟',
    ),
    L('a history of heart failure', 'تاريخ مرضي لقصور القلب'),
    {
      relevantTo: [
        ...relevantTo,
        'dyspnoea',
        'orthopnoea',
        'oedema',
        'claudication',
        'exercise',
        'cyanosis',
        'sputum',
        'haemoptysis',
        'wheeze',
        ...sleepPaths,
      ],
      ref: 'chronicHF',
    },
  ),
  history(
    'knownRhythm',
    L('Prior rhythm diagnosis', 'تشخيص سابق باضطراب النظم'),
    L(
      'Has a clinician previously diagnosed a heart rhythm problem?',
      'سبق شخّص لك طبيب اضطراب في نظم القلب؟',
    ),
    L('a previous diagnosis of a heart rhythm disorder', 'تشخيص سابق باضطراب نظم القلب'),
    { relevantTo: [...relevantTo, ...sleepPaths] },
  ),
  history(
    'rhythmDetails',
    L('Reported rhythm history', 'تفاصيل اضطراب النظم'),
    L('What were you told about the rhythm problem?', 'وش قالوا لك عن اضطراب النظم؟'),
    L('The previous rhythm problem was described as {}.', 'تفاصيل اضطراب النظم السابق حسب الإفادة {}.'),
    { relevantTo: [...relevantTo, ...sleepPaths], when: is('knownRhythm'), field: free },
  ),
  history(
    'thyroidHistory',
    L('Thyroid disease', 'أمراض الغدة الدرقية'),
    L('Have you ever been diagnosed with a thyroid condition?', 'سبق شخّصوا عندك مرض بالغدة الدرقية؟'),
    L('a history of thyroid disease', 'مرض سابق في الغدة الدرقية'),
    { relevantTo: ['palpitations', 'fatigue'] },
  ),
  family(
    'suddenDeath',
    L('Sudden death in the family', 'وفاة مفاجئة في العائلة'),
    L(
      'Has anyone in your family died suddenly? No names, please.',
      'هل توفّى أحد في العائلة فجأة؟ من غير أسماء.',
    ),
    L('a family history of sudden death', 'وفاة مفاجئة في العائلة'),
    { relevantTo, ref: 'palpitations' },
  ),
  family(
    'youngCardiacDeath',
    L('Sudden cardiac death under 40', 'وفاة قلبية مفاجئة قبل سن الأربعين'),
    L(
      'Was there a sudden cardiac death in your family before age 40?',
      'هل حصلت وفاة قلبية مفاجئة في العائلة قبل عمر الأربعين؟',
    ),
    L(
      'sudden cardiac death before age 40 in the family',
      'وفاة قلبية مفاجئة في العائلة قبل سن الأربعين',
    ),
    { relevantTo, when: is('suddenDeath') },
  ),
  family(
    'inheritedHeart',
    L('Inherited heart disease in family', 'مرض قلبي وراثي في العائلة'),
    L(
      'Has anyone in the family been diagnosed with an inherited heart condition?',
      'شخّصوا عند أحد في العائلة مرض قلب وراثي؟',
    ),
    L('a family history of inherited heart disease', 'تاريخ عائلي لمرض قلبي وراثي'),
    { relevantTo },
  ),
  family(
    'familyFaints',
    L('Recurrent fainting in family', 'تكرر الإغماء في العائلة'),
    L(
      'Has anyone in the family had repeated fainting episodes?',
      'هل فيه أحد في العائلة تكرر عنده الإغماء؟',
    ),
    L('a family history of recurrent fainting', 'تاريخ عائلي لإغماء متكرر'),
    { relevantTo, ref: 'palpitations' },
  ),
]
