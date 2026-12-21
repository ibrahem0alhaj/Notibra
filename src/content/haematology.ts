import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { safetyPaths, oncologyPaths, nodeSweatPaths, haemPaths, fatiguePallorPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

const initial = group('urgent', 'bloodLoss', 'critical', 'easyBruising')
const sites = group('bleeding', 'bleedHistory', 'important', 'bleeding')
const related = group('associated', 'bleedingPatterns', 'important', 'easyBruising')
const past = group('history', 'bleedingPatterns')
const family = group('family', 'bleedingPatterns')
const shared = { relevantTo: haemPaths }
const detail = { field: free }
const both = { also: haemPaths.filter((path) => path !== 'easyBruising') }

const extended = { also: [...both.also, ...fatiguePallorPaths, 'recurrentInfections' as const] }
const severeLoss = { also: [...extended.also, ...safetyPaths] }
const periodHistory = { relevantTo: [...haemPaths, ...fatiguePallorPaths], ref: 'bleedHistory' as const }

// A direct danger report must remain available even if the presenting concern is uncertain.
export const haemChecks = [
  initial(
    'bleedUncontrolled',
    L('Bleeding that will not stop', 'نزف لا يتوقّف'),
    L('Is there bleeding you cannot stop right now?', 'فيه نزيف الحين ما قدرت توقفه؟'),
    L('current bleeding that will not stop', 'نزف مستمر حاليًا يتعذّر إيقافه'),
    severeLoss,
  ),
  initial(
    'bleedHeavy',
    L('Heavy blood loss', 'فقد دم غزير'),
    L(
      'At any point this time, was there a lot of bleeding, even if it stopped?',
      'هالمرّة، صار فيه نزيف غزير بأي وقت، حتى لو وقف؟',
    ),
    L('heavy bleeding during this episode', 'نزف غزير خلال هذه النوبة'),
    severeLoss,
  ),
  initial(
    'bleedDeep',
    L('Rapidly enlarging painful swelling', 'تورّم مؤلم يكبر بسرعة'),
    L(
      'Is there a painful swelling growing quickly in a muscle or around a joint now?',
      'فيه تورّم مؤلم يكبر بسرعة الحين في عضلة أو حول مفصل؟',
    ),
    L(
      'a painful, rapidly enlarging muscle or joint-area swelling now',
      'تورّم مؤلم يتزايد بسرعة حاليًا في عضلة أو حول مفصل',
    ),
    { ...both, ref: 'bleedingPatterns' },
  ),
  initial(
    'bleedDeepDetail',
    L('Site and progression of swelling', 'موضع التورّم وتطوّره'),
    L(
      'Where is it, when did it start and how has movement or feeling changed?',
      'وين التورّم ومتى بدأ؟ وش تغيّر بالحركة أو الإحساس؟',
    ),
    L('The swelling and its course were described as {}.', 'التورّم ومساره بحسب الإفادة {}.'),
    { ...both, ...detail, when: is('bleedDeep') },
  ),
  initial(
    'bleedNow',
    L('Bleeding now', 'نزف حالي'),
    L(
      'Apart from bruises, are you bleeding from anywhere right now?',
      'غير الكدمات، فيه نزيف من أي مكان الحين؟',
    ),
    L('active bleeding now apart from bruising', 'نزف حالي غير الكدمات'),
    both,
  ),
  initial(
    'bleedEpisode',
    L('Bleeding at any time this episode', 'نزف في أي وقت خلال هذه النوبة'),
    L(
      'Apart from bruises, have you noticed bleeding anywhere this time, including now?',
      'غير الكدمات، لاحظت نزيف من أي مكان هالمرّة، بما فيه الحين؟',
    ),
    L('bleeding apart from bruising during this episode', 'نزف غير الكدمات خلال هذه النوبة'),
    { ...extended, ref: 'bleedHistory' },
  ),
  initial(
    'bruiseEasy',
    L('Bruising easily', 'سهولة ظهور الكدمات'),
    L('This time, have you noticed that you bruise easily?', 'هالمرّة، لاحظت إن الكدمات تطلع لك بسهولة؟'),
    L('easy bruising during this episode', 'سهولة ظهور الكدمات خلال هذه النوبة'),
    { ...extended, ref: 'bruiseHistory' },
  ),
]

export const haemHistory = [
  sites(
    'bleedSites',
    L('Where blood was noticed', 'مواضع ملاحظة الدم'),
    L(
      'Where did you notice what might be blood? Which sites are you unsure about?',
      'وين لاحظت الشي اللي ممكن يكون دم؟ وأي مواضع مو متأكّد منها؟',
    ),
    L('Possible bleeding sites were described as {}.', 'المواضع المحتملة للنزف بحسب الإفادة {}.'),
    {
      also: ['easyBruising', ...fatiguePallorPaths, 'recurrentInfections'],
      ...detail,
      when: possible('bleedEpisode'),
    },
  ),
  related(
    'haemTogether',
    L('Timing of bruises and bleeding', 'توقيت الكدمات والنزف'),
    L(
      'Did bruises and bleeding occur at the same time during this episode?',
      'هالمرّة، تزامن ظهور الكدمات مع النزيف؟',
    ),
    L('bruising and bleeding at the same time', 'تزامن الكدمات والنزف'),
    {
      ...both,
      when: {
        op: 'all',
        terms: [is('bleedEpisode'), { op: 'any', terms: [is('bruiseEasy'), is('newBruises')] }],
      },
    },
  ),
  related(
    'haemSpots',
    L('Tiny red or purple spots', 'نقاط صغيرة حمراء أو بنفسجية'),
    L(
      'Have you noticed new pinhead-sized red or purple spots apart from any larger marks?',
      'لاحظت نقاط جديدة حمراء أو بنفسجية قدّ رأس الدبوس غير أي علامات أكبر؟',
    ),
    L('new pinpoint red or purple spots', 'نقاط جديدة حمراء أو بنفسجية بحجم رأس الدبوس'),
    { ...both, ref: 'bruiseHistory' },
  ),
  related(
    'haemSpotDetail',
    L('Distribution and spread of spots', 'توزّع النقاط وانتشارها'),
    L(
      'Where did they appear, how fast did they spread and what else did you notice?',
      'وين طلعت النقاط؟ وبأي سرعة انتشرت؟ وش لاحظت معها؟',
    ),
    L(
      'The distribution and course of the spots were described as {}.',
      'توزّع النقاط ومسارها بحسب الإفادة {}.',
    ),
    { ...both, ...detail, when: is('haemSpots'), ref: 'bruiseHistory' },
  ),
  related(
    'haemFatigue',
    L('Unusual tiredness', 'تعب غير معتاد'),
    L('Have you been more tired than usual around this time?', 'حسّيت بتعب أكثر من المعتاد هالفترة؟'),
    L('unusual tiredness around this episode', 'تعب غير معتاد خلال هذه الفترة'),
    { also: [...extended.also, ...nodeSweatPaths], ref: 'bloodChanges' },
  ),
  related(
    'haemInfections',
    L('Recent repeated infections', 'عدوى متكرّرة مؤخرًا'),
    L('Have you had repeated infections recently?', 'تكرّرت عندك التهابات بسبب عدوى مؤخرًا؟'),
    L('recent recurrent infections', 'عدوى متكرّرة مؤخرًا'),
    { also: [...extended.also, 'weightLoss'], ref: 'bloodChanges' },
  ),
  related(
    'haemImpact',
    L('Daily life and prior care', 'الحياة اليومية والرعاية السابقة'),
    L(
      'How has this affected your day? What care, if any, have you already received this time?',
      'كيف أثّر هالشي على يومك؟ وش الرعاية اللي تلقّيتها هالمرّة إن وجدت؟',
    ),
    L(
      'The impact on daily life and any care so far were described as {}.',
      'الأثر على الحياة اليومية وأي رعاية حتى الآن بحسب الإفادة {}.',
    ),
    { also: [...both.also, ...nodeSweatPaths, ...oncologyPaths], ...detail, ref: 'bleedHistory' },
  ),
  past(
    'haemDisorder',
    L('Diagnosed bleeding disorder', 'اضطراب نزف مشخّص'),
    L(
      'Has a clinician ever diagnosed you with a bleeding disorder?',
      'سبق شخّص لك طبيب اضطراب يسبّب نزيف؟',
    ),
    L('a previous diagnosis of a bleeding disorder', 'تشخيص سابق باضطراب نزفي'),
    shared,
  ),
  past(
    'haemDiagnosis',
    L('Recalled diagnosis', 'التشخيص بحسب الإفادة'),
    L(
      'What were you told, at what age, and what follow-up have you had?',
      'وش قالوا لك وقتها؟ كم كان عمرك؟ وكيف كانت المتابعة؟',
    ),
    L('The recalled diagnosis and follow-up were {}.', 'التشخيص والمتابعة بحسب الإفادة {}.'),
    { ...shared, ...detail, when: is('haemDisorder') },
  ),
  past(
    'haemProcedure',
    L('Previous surgery or dental extraction', 'جراحة أو خلع أسنان سابق'),
    L('Have you ever had an operation or a tooth removed?', 'سبق سويت عملية أو خلعت سن؟'),
    L('prior surgery or dental extraction', 'جراحة سابقة أو خلع سن'),
    { ...shared, ref: 'procedureBleeding' },
  ),
  past(
    'haemAfter',
    L('Bleeding after these procedures', 'النزف بعد هذه الإجراءات'),
    L(
      'Did bleeding last longer than expected or start again after any of those procedures?',
      'بعد أي إجراء منها، استمرّ النزيف أكثر من المتوقّع أو رجع بعد ما وقف؟',
    ),
    L(
      'prolonged or recurrent bleeding after surgery or dental extraction',
      'نزف مطوّل أو متكرّر بعد جراحة أو خلع سن',
    ),
    { ...shared, ref: 'procedureBleeding', when: is('haemProcedure') },
  ),
  past(
    'haemAfterDetail',
    L('Procedure and timing', 'الإجراء وتوقيت النزف'),
    L(
      'Which procedure? When did bleeding start, how long did it last and what help did you need?',
      'بعد أي إجراء؟ متى بدأ النزيف وكم استمرّ؟ وش المساعدة اللي احتجتها؟',
    ),
    L(
      'The procedure and subsequent bleeding were described as {}.',
      'الإجراء والنزف اللاحق بحسب الإفادة {}.',
    ),
    { ...shared, ...detail, ref: 'procedureBleeding', when: is('haemAfter') },
  ),
  past(
    'haemCuts',
    L('Bleeding from small cuts', 'نزف الجروح البسيطة'),
    L(
      'Have small cuts ever bled more or for longer than expected?',
      'سبق نزفت من جرح بسيط أكثر أو أطول من المتوقّع؟',
    ),
    L('excessive or prolonged bleeding from small cuts', 'نزف غزير أو مطوّل من جروح بسيطة'),
    { ...shared, ref: 'bleedHistory' },
  ),
  past(
    'haemTransfusion',
    L('Transfusion for bleeding', 'نقل دم بسبب نزف'),
    L('Have you ever needed a blood transfusion because of bleeding?', 'سبق احتجت نقل دم بسبب نزيف؟'),
    L('a prior blood transfusion for bleeding', 'نقل دم سابق بسبب نزف'),
    { ...shared, ref: 'bleedHistory' },
  ),
  past(
    'haemTransfusionDetail',
    L('Circumstances of transfusion', 'ظروف نقل الدم'),
    L('When was this, and what led to the transfusion?', 'متى كان هالشي؟ ووش اللي خلّى نقل الدم ضروري؟'),
    L('The circumstances of transfusion were described as {}.', 'ظروف نقل الدم بحسب الإفادة {}.'),
    { ...shared, ...detail, ref: 'bleedHistory', when: is('haemTransfusion') },
  ),
  past(
    'haemPeriods',
    L('Heavy or prolonged periods if relevant', 'غزارة الدورة أو طولها إن انطبق'),
    L(
      'In private, only if relevant and comfortable, have periods ever been unusually heavy or long?',
      'على انفراد وفقط إذا كان السؤال ينطبق عليك ومناسب لك، سبق كانت الدورة غزيرة أو طويلة بشكل غير معتاد؟',
    ),
    L(
      'a history of unusually heavy or prolonged periods',
      'تاريخ من غزارة الدورة الشهرية أو طولها على غير المعتاد',
    ),
    { ...periodHistory, priority: 'optional' },
  ),
  past(
    'haemPeriodDetail',
    L('Menstrual pattern and impact', 'نمط الدورة وأثرها'),
    L(
      'If comfortable, how long did that bleeding last, how often did you need to change protection and how did it affect your day?',
      'إذا يناسبك، كم يوم استمرّ النزيف؟ وكل كم كان يلزم تغيير الفوطة أو بديلها؟ وكيف أثّر على يومك؟',
    ),
    L(
      'The menstrual pattern and its impact were described as {}.',
      'نمط الدورة الشهرية وأثرها بحسب الإفادة {}.',
    ),
    { ...periodHistory, ...detail, when: is('haemPeriods') },
  ),
  family(
    'haemFamily',
    L('Bleeding or easy bruising in relatives', 'النزف أو سهولة التكدّم لدى الأقارب'),
    L(
      'Does anyone in your family bruise easily, bleed unusually or have a known bleeding disorder?',
      'فيه أحد في العائلة تطلع له كدمات بسهولة أو يصير له نزيف غير معتاد أو عنده اضطراب نزف معروف؟',
    ),
    L(
      'a family history of easy bruising, unusual bleeding or a bleeding disorder',
      'تاريخ عائلي لسهولة التكدّم أو النزف غير المعتاد أو اضطراب نزفي',
    ),
    shared,
  ),
  family(
    'haemRelative',
    L('Relationship and history', 'صلة القرابة والتاريخ المرضي'),
    L(
      'Without names, what is the relationship, what happened and at what age? Was a diagnosis given?',
      'بدون أسماء، وش صلة القرابة؟ وش صار وفي أي عمر؟ وهل فيه تشخيص معروف؟',
    ),
    L(
      'The affected relative’s history was described as {}.',
      'تاريخ الحالة لدى القريب بحسب الإفادة {}.',
    ),
    { ...shared, ...detail, when: is('haemFamily') },
  ),
]
