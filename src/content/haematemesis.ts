import { fatiguePallorPaths, haemPaths, upperPaths, bowelPaths, stoolPaths } from './catalog.ts'
import { L, type Symptom } from '../domain/model.ts'
import { group, choice, free } from './builder.ts'
import { is, possible } from './sources.ts'

const urgent = group('urgent', 'vomitingBlood', 'critical', 'haematemesis')
const blood = group('bleeding', 'giBleeding', 'important', 'haematemesis')
const related = group('associated', 'giBleeding', 'important', 'haematemesis')
const exposure = group('exposures', 'upperBleeding', 'important', 'haematemesis')
const history = group('history', 'giBleeding')
const medicines = group('medicines', 'upperBleeding')
const relevantTo: Symptom[] = ['haematemesis', ...stoolPaths]
const text = { field: free }
// Uncertainty invites description, never a positive trigger or a source assignment.
const material = { when: possible('haemNow', 'haemEarlier', 'haemUnclear') }
const describe = { ...material, ...text }

export const haematemesisChecks = [
  urgent(
    'haemNow',
    L('Possible blood in vomit now', 'دم محتمل في القيء الآن'),
    L(
      'Right now, are you vomiting anything that looks like blood or coffee grounds?',
      'هل تستفرغ الآن شيء يشبه الدم أو تفل القهوة؟',
    ),
    L(
      'possible blood or coffee-ground material in vomit now',
      'ما يشبه الدم أو تفل القهوة في القيء الآن',
    ),
    { also: [...bowelPaths, ...upperPaths] },
  ),
  urgent(
    'haemEarlier',
    L('Possible blood in earlier vomit', 'دم محتمل في قيء سابق خلال النوبة'),
    L(
      'Earlier in this episode, did you vomit anything like blood or coffee grounds, even once?',
      'في وقت سابق من هالنوبة استفرغت شيء يشبه الدم أو تفل القهوة، ولو مرة؟',
    ),
    L(
      'possible blood or coffee-ground material in vomit earlier this episode',
      'ما يشبه الدم أو تفل القهوة في قيء سابق خلال النوبة',
    ),
    { also: [...bowelPaths, ...upperPaths] },
  ),
  urgent(
    'haemUnclear',
    L('Possible blood with unclear origin', 'دم محتمل مجهول المصدر'),
    L(
      'Has anything like blood come out of your mouth this time without it being clear how it came up?',
      'خلال هالنوبة طلع من فمك شيء يشبه الدم وما كان واضح كيف طلع؟',
    ),
    L(
      'possible blood from the mouth with an unclear origin',
      'خروج ما يشبه الدم من الفم دون وضوح المصدر',
    ),
    { ref: 'bloodReview' },
  ),
  urgent(
    'haemFaint',
    L('Faintness or dizziness', 'شعور بالإغماء أو الدوخة'),
    L('Have you felt faint or dizzy during this episode?', 'حسّيت بدوخة أو إنك بتغمى عليك خلال هالنوبة؟'),
    L('faintness or dizziness during this episode', 'شعور بقرب الإغماء أو دوخة خلال النوبة'),
    { also: [...stoolPaths, ...haemPaths, ...fatiguePallorPaths] },
  ),
  urgent(
    'haemLoss',
    L('Loss of consciousness', 'فقدان الوعي'),
    L('Did you pass out, even briefly, during this episode?', 'فقدت الوعي ولو للحظات خلال هالنوبة؟'),
    L('loss of consciousness during this episode', 'فقدان الوعي خلال النوبة'),
    { ref: 'giBleeding', also: [...bowelPaths, ...haemPaths, ...fatiguePallorPaths] },
  ),
  urgent(
    'haemSkin',
    L('Cold, clammy or pale skin', 'برودة أو تعرّق أو شحوب الجلد'),
    L(
      'Has your skin felt unusually cold or clammy, or looked paler than usual during this episode?',
      'خلال هالنوبة، حسّيت ببرودة أو عرق لزج على الجلد أو لاحظت شحوب أكثر من العادة؟',
    ),
    L(
      'unusual skin coldness, clamminess or pallor during this episode',
      'برودة أو تعرّق لزج أو شحوب غير معتاد في الجلد خلال النوبة',
    ),
    { also: [...stoolPaths, ...haemPaths] },
  ),
  urgent(
    'haemUnwell',
    L('Feeling generally unwell', 'توعّك عام'),
    L('Have you felt generally unwell during this episode?', 'حسّيت بتوعّك عام خلال هالنوبة؟'),
    L('feeling generally unwell during this episode', 'شعور بتوعّك عام خلال النوبة'),
  ),
  urgent(
    'haemBlack',
    L('Black stool', 'براز أسود'),
    L('Have you noticed black stool during this episode?', 'لاحظت براز أسود في هالنوبة؟'),
    L('black stool during this episode', 'براز أسود خلال النوبة'),
    { also: [...upperPaths, 'bleeding'], ref: 'giBleeding' },
  ),
  urgent(
    'haemRectal',
    L('Blood from the rectum', 'خروج دم من الشرج'),
    L(
      'Have you passed any red blood from the rectum during this episode?',
      'لاحظت نزول دم أحمر من الشرج خلال هالنوبة؟',
    ),
    L('red blood passed from the rectum during this episode', 'خروج دم أحمر من الشرج خلال النوبة'),
    { ref: 'giBleeding', also: [...upperPaths, 'bleeding'] },
  ),
  urgent(
    'haemCough',
    L('Possible blood with earlier coughing', 'دم محتمل مع سعال سابق'),
    L(
      'Did you cough up anything like blood earlier this episode?',
      'في وقت سابق من هالنوبة طلع مع الكحة شيء يشبه الدم؟',
    ),
    L(
      'coughing up possible blood earlier this episode',
      'خروج ما يشبه الدم مع السعال في وقت سابق من النوبة',
    ),
    { ref: 'bloodNhs', also: ['bleeding'] },
  ),
  urgent(
    'haemIncreasing',
    L('Large or increasing amount', 'كمية كبيرة أو متزايدة'),
    L(
      'Has there been a large or increasing amount of material that could be blood?',
      'هل كمية الشيء اللي يشبه الدم كانت كبيرة أو صارت تزيد؟',
    ),
    L(
      'a large or increasing amount of material resembling blood',
      'كمية كبيرة أو متزايدة مما يشبه الدم',
    ),
    { ...material, ref: 'giBleeding' },
  ),
]

export const haematemesisHistory = [
  blood(
    'haemSequence',
    L('What happened first', 'بداية خروج المادة'),
    L(
      'How did the material first come up? Describe any nausea, heaving, coughing or throat clearing just before it.',
      'كيف طلع الشيء أول مرة؟ هل سبقه غثيان أو محاولة استفراغ أو كحّة أو تنحنح؟',
    ),
    L(
      'Events just before the material appeared were described as {}.',
      'وصف ما سبق خروج المادة مباشرة {}.',
    ),
    { ...describe, ref: 'bloodReview' },
  ),
  blood(
    'haemOrder',
    L('Relation to the first vomit', 'العلاقة بأول مرة قيء'),
    L(
      'Did the material appear with the first vomit or after vomiting without visible blood?',
      'ظهر الشيء مع أول مرة استفرغت أو بعد استفراغ ما شفت فيه دم؟',
    ),
    L('The reported sequence was {}.', 'التسلسل حسب الإفادة {}.'),
    {
      when: { op: 'any', terms: [is('haemNow'), is('haemEarlier')] },
      field: choice({
        first: L('possible blood with the first vomit', 'دم محتمل مع أول قيء'),
        later: L(
          'possible blood after earlier vomit without visible blood',
          'دم محتمل بعد قيء سابق دون دم ظاهر',
        ),
        unclear: L('unclear whether it came with vomiting', 'عدم وضوح ما إذا كان خروج المادة مع القيء'),
      }),
    },
  ),
  blood(
    'haemLook',
    L('Appearance of the material', 'مظهر المادة'),
    L(
      'Which best describes what you saw, even if you are unsure it was blood?',
      'أي وصف أقرب للي شفته حتى لو مو متأكد إنه دم؟',
    ),
    L('The material was described as {}.', 'وُصفت المادة بأنها {}.'),
    {
      ...material,
      ref: 'vomitingBlood',
      field: choice({
        red: L('bright red', 'حمراء فاتحة'),
        dark: L('dark red', 'حمراء داكنة'),
        grounds: L('granular like coffee grounds', 'حبيبات تشبه تفل القهوة'),
        brown: L('brown or black', 'بنية أو سوداء'),
        mixed: L('mixed or changing in appearance', 'مختلطة أو متغيّرة المظهر'),
        other: L('another or indistinct appearance', 'ذات مظهر آخر أو غير واضح'),
      }),
    },
  ),
  blood(
    'haemMixture',
    L('Mixture and changes', 'ما اختلط بها وتغيّراتها'),
    L(
      'What was mixed in, such as food, froth or phlegm? How did it change?',
      'وش كان مخلوط معها مثل الأكل أو الرغوة أو البلغم؟ وكيف تغيّرت؟',
    ),
    L('The mixture and changes were described as {}.', 'وصف ما اختلط بالمادة وتغيّراتها {}.'),
    { ...describe, ref: 'bloodReview' },
  ),
  blood(
    'haemClots',
    L('Possible clots', 'كتل تشبه الدم المتخثر'),
    L('Did you see anything like clots among the material?', 'شفت بين اللي طلع كتل تشبه الدم المتخثّر؟'),
    L('material resembling clots', 'كتل تشبه الدم المتخثّر'),
    material,
  ),
  blood(
    'haemAmount',
    L('Amount resembling blood', 'كمية ما يشبه الدم'),
    L(
      'How much looked like blood each time, apart from food or other liquid? Describe only what you could tell, without guessing.',
      'كم كانت كمية اللي يشبه الدم كل مرة من غير الأكل والسوائل الأخرى؟ صف اللي قدرت تميّزه دون تخمين.',
    ),
    L(
      'The estimated amount resembling blood on each occasion was {}.',
      'الكمية التقديرية لما يشبه الدم في كل مرة {}.',
    ),
    describe,
  ),
  blood(
    'haemLimits',
    L('Limits of the account', 'حدود الوصف والتقدير'),
    L(
      'How sure are you about what you saw? What made the appearance or amount hard to judge?',
      'وش مدى تأكّدك من اللي شفته؟ وش صعّب عليك تمييز شكله أو تقدير كميته؟',
    ),
    L(
      'Uncertainty about the appearance or estimate was described as {}.',
      'وصف حدود التأكد من المظهر أو تقدير الكمية {}.',
    ),
    describe,
  ),
  blood(
    'haemTiming',
    L('First and latest appearance', 'أول وآخر ظهور'),
    L(
      'When did you first and last see the material? How long did it last each time?',
      'متى أول وآخر مرة شفت المادة؟ وكم استمر خروجها كل مرة؟',
    ),
    L(
      'The timing of the material resembling blood was described as {}.',
      'وصف توقيت خروج ما يشبه الدم {}.',
    ),
    describe,
  ),
  blood(
    'haemRepeat',
    L('Recurrence within this episode', 'التكرار خلال هذه النوبة'),
    L(
      'Did the material that might be blood come up more than once this episode?',
      'تكرر خروج الشيء اللي قد يكون دم أكثر من مرة في هالنوبة؟',
    ),
    L(
      'repeated appearance of material resembling blood during this episode',
      'تكرار ظهور ما يشبه الدم خلال النوبة',
    ),
    material,
  ),
  blood(
    'haemTrend',
    L('Number and spacing', 'عدد المرات والفواصل'),
    L(
      'How many times, how far apart and with what change in amount?',
      'كم مرة وكم بينها وكيف تغيّرت الكمية؟',
    ),
    L(
      'The number of occurrences, intervals and trend were described as {}.',
      'وصف عدد المرات والفواصل والتغيّر في الكمية {}.',
    ),
    { ...text, when: is('haemRepeat') },
  ),
  blood(
    'haemSwallowed',
    L('Possible swallowed blood', 'احتمال ابتلاع دم'),
    L(
      'Could you have swallowed blood, for example from your nose, gums or mouth, before this happened?',
      'ممكن تكون بلعت دم قبلها، مثل دم من الأنف أو اللثة أو الفم؟',
    ),
    L('possibly swallowing blood beforehand', 'احتمال ابتلاع دم قبل النوبة'),
    { ref: 'vomitingBlood' },
  ),
  blood(
    'haemDrainage',
    L('Nose, mouth and throat history', 'أعراض الأنف والفم والحلق'),
    L(
      'What did you notice, where and when, including anything running down your throat?',
      'وش لاحظت ووين ومتى؟ وهل حسّيت بشيء ينزل خلف الحلق؟',
    ),
    L(
      'The account of possible swallowed blood and timing was {}.',
      'الإفادة عن احتمال ابتلاع دم وتوقيته {}.',
    ),
    { ...text, ref: 'bloodHistory', when: possible('haemSwallowed') },
  ),
  related(
    'haemStool',
    L('Stool appearance and timing', 'مظهر البراز وتوقيته'),
    L(
      'When was this, what was the colour and consistency of the stool, and how much blood, if any, did you see?',
      'كيف كان شكل البراز وقوامه ومتى؟ وكم كمية الدم الظاهر إن وجد؟',
    ),
    L('The stool and any visible blood were described as {}.', 'وصف البراز وأي دم ظاهر {}.'),
    { ...text, also: upperPaths, when: possible('haemBlack', 'haemRectal') },
  ),
  related(
    'haemWeak',
    L('New weakness or fatigue', 'ضعف أو تعب جديد'),
    L(
      'Have you felt unusually weak or tired since this began?',
      'حسّيت بضعف أو تعب غير معتاد من بداية هالفترة؟',
    ),
    L('new weakness or fatigue', 'ضعف أو تعب جديد'),
    { also: stoolPaths },
  ),
  related(
    'haemSwallowing',
    L('Difficulty swallowing', 'صعوبة البلع'),
    L('Have you had any trouble swallowing recently?', 'واجهت صعوبة في البلع مؤخرًا؟'),
    L('recent difficulty swallowing', 'صعوبة البلع مؤخرًا'),
  ),
  history(
    'priorGiBleed',
    L('Previous digestive bleeding', 'نزف هضمي سابق'),
    L(
      'Have you ever been told you had bleeding in the digestive tract?',
      'سبق قال لك طبيب إنه صار عندك نزف في الجهاز الهضمي؟',
    ),
    L('a reported history of digestive tract bleeding', 'تاريخ مُبلّغ عنه لنزف الجهاز الهضمي'),
    { relevantTo },
  ),
  history(
    'priorUlcer',
    L('Ulcer history', 'تاريخ القرحة'),
    L(
      'Has a clinician ever told you that you had an ulcer in the stomach or duodenum?',
      'سبق قال لك طبيب عندك قرحة في المعدة أو الاثني عشر؟',
    ),
    L('a history of a diagnosed stomach or duodenal ulcer', 'تاريخ تشخيص قرحة في المعدة أو الاثني عشر'),
    { relevantTo },
  ),
  history(
    'priorScope',
    L('Previous upper endoscopy', 'تنظير علوي سابق'),
    L(
      'Have you had an endoscopy through the mouth to examine your food pipe or stomach?',
      'سبق أجريت منظار عن طريق الفم لفحص المريء أو المعدة؟',
    ),
    L('previous upper endoscopy', 'تنظير علوي سابق'),
    { relevantTo },
  ),
  history(
    'scopeAccount',
    L('Recollection of endoscopy', 'ما يُذكر عن التنظير'),
    L(
      'When was that, why was it done and what were you told?',
      'متى كان وليش أجريته ووش قالوا لك وقتها؟',
    ),
    L('The recalled endoscopy history was {}.', 'الإفادة عن التنظير السابق {}.'),
    { relevantTo, ...text, when: is('priorScope') },
  ),
  medicines(
    'giNsaid',
    L('Aspirin and anti-inflammatory painkillers', 'الأسبرين ومسكّنات الالتهاب'),
    L(
      'Have you used aspirin or anti-inflammatory painkillers like ibuprofen recently, including without a prescription?',
      'استخدمت مؤخرًا أسبرين أو مسكّنات مضادة للالتهاب مثل الإيبوبروفين حتى بدون وصفة؟',
    ),
    L(
      'recent aspirin or anti-inflammatory painkiller use',
      'استخدام الأسبرين أو مسكّنات مضادة للالتهاب مؤخرًا',
    ),
    { relevantTo: [...relevantTo, ...haemPaths] },
  ),
  medicines(
    'giSsri',
    L('SSRI medicines', 'مثبّطات استرداد السيروتونين الانتقائية'),
    L(
      'In private, if comfortable, have you taken a medicine from the group called SSRIs recently?',
      'على انفراد وإذا يناسبك، استخدمت مؤخرًا دواء من مجموعة مثبّطات استرداد السيروتونين الانتقائية؟',
    ),
    L('recent SSRI use', 'استخدام أحد مثبّطات استرداد السيروتونين الانتقائية مؤخرًا'),
    { relevantTo },
  ),
  exposure(
    'giNsaidTiming',
    L('Painkiller or aspirin timing', 'توقيت المسكّن أو الأسبرين'),
    L(
      'Which medicine, how much and how often? When did you last take it relative to this episode?',
      'وش الدواء والكمية وكم مرة؟ ومتى آخر جرعة بالنسبة لهالنوبة؟',
    ),
    L(
      'Reported aspirin or painkiller use around this episode was {}.',
      'الإفادة عن تناول الأسبرين أو المسكّن حول وقت النوبة {}.',
    ),
    { ...text, also: [...stoolPaths, ...haemPaths], when: is('giNsaid') },
  ),
  exposure(
    'giSsriTiming',
    L('SSRI timing', 'توقيت دواء السيروتونين'),
    L(
      'Which one, when in relation to this episode and what recent changes, if any?',
      'وش اسم الدواء ومتى أخذته بالنسبة لهالنوبة؟ وهل تغيّر شيء مؤخرًا؟',
    ),
    L(
      'Reported SSRI use around this episode was {}.',
      'الإفادة عن استخدام مثبّط استرداد السيروتونين حول وقت النوبة {}.',
    ),
    { ...text, also: stoolPaths, when: is('giSsri') },
  ),
  group('social', 'upperBleeding')(
    'giAlcohol',
    L('Alcohol history · ask privately', 'تاريخ تناول الكحول · يُسأل على انفراد'),
    L(
      'In private, if comfortable, have you used alcohol? If so, how much, how often and when most recently?',
      'على انفراد وإذا يناسبك، هل سبق تناولت الكحول؟ إذا نعم، كم الكمية وكم مرة ومتى آخر مرة؟',
    ),
    L('The reported alcohol history was {}.', 'الإفادة عن تناول الكحول {}.'),
    { relevantTo: [...relevantTo, 'jaundice'], ...text, priority: 'optional' },
  ),
]
