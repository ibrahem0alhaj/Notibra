import { L, type Symptom } from '../domain/model.ts'
import { group, choice, free } from './builder.ts'
import {
  nodeSweatPaths,
  fatiguePallorPaths,
  waterPaths,
  upperPaths,
  habitPaths,
  transitPaths,
  bowelPaths,
  stoolPaths,
} from './catalog.ts'
import { is, possible } from './sources.ts'

const dark = group('urgent', 'stoolNhs', 'critical', 'melaena')
const red = group('urgent', 'stoolNhs', 'critical', 'rectalBleeding')
const stool = group('bowel', 'giBleeding', 'important', 'melaena')
const exposure = group('exposures', 'stoolNhs', 'important', 'melaena')
const blood = group('bleeding', 'giBleeding', 'important', 'rectalBleeding')
const related = group('associated', 'stoolNhs', 'important', 'rectalBleeding')
const context = group('history', 'lowerBleeding')
const withRed: Symptom[] = ['rectalBleeding']
const withDark: Symptom[] = ['melaena']
const redOverlap = [...withDark, ...transitPaths]
const darkOverlap: Symptom[] = [...withRed, 'diarrhoea', ...transitPaths]
const text = { field: free }
const colour = { also: withRed, when: possible('blackNow', 'blackEarlier', 'tarStool', 'stickyStool') }
const material = {
  also: withDark,
  when: {
    op: 'any' as const,
    terms: [
      possible('rectalNow', 'rectalEarlier', 'rectalUnclear', 'rectalHeavy', 'rectalOngoing'),
      ...['large', 'small', 'sizeUnknown'].map((v) => is('rectalClots', v)),
    ],
  },
}
const describe = { ...material, ...text }

// Ask directly even when the person cannot judge colour, amount or origin.
export const stoolChecks = [
  dark(
    'blackNow',
    L('Black stool now', 'براز أسود الآن'),
    L(
      'Are you passing black stool right now, as distinct from dark brown?',
      'هل يخرج معك الآن براز أسود، مختلف عن البني الغامق؟',
    ),
    L('black stool being passed now', 'خروج براز أسود الآن'),
    { also: darkOverlap },
  ),
  red(
    'rectalNow',
    L('Possible rectal bleeding now', 'احتمال نزف شرجي الآن'),
    L(
      'Right now, is anything that looks like blood coming from your bottom?',
      'هل ينزل الآن من فتحة الشرج شيء يشبه الدم؟',
    ),
    L('possible blood passing from the anus now', 'خروج ما يشبه الدم من الشرج الآن'),
    { also: redOverlap },
  ),
  red(
    'rectalOngoing',
    L('Non-stop passage now', 'نزول مستمر الآن'),
    L(
      'Is anything resembling blood coming from your bottom continuously without stopping now?',
      'هل ينزل الآن من الشرج شيء يشبه الدم باستمرار دون توقّف؟',
    ),
    L(
      'continuous passage of possible blood from the anus now',
      'استمرار خروج ما يشبه الدم من الشرج الآن دون توقّف',
    ),
    { also: redOverlap },
  ),
  red(
    'rectalHeavy',
    L('Large amount', 'كمية كبيرة'),
    L(
      'At any point this episode, did you see a lot of what looked like blood when using the toilet?',
      'في أي وقت من هالنوبة شفت كمية كبيرة تشبه الدم لما استخدمت الحمام؟',
    ),
    L(
      'a large amount resembling blood when using the toilet during this episode',
      'كمية كبيرة تشبه الدم عند استخدام الحمام خلال النوبة',
    ),
    { also: redOverlap },
  ),
  red(
    'rectalClots',
    L('Possible clots', 'كتل تشبه الدم المتخثّر'),
    L(
      'Did you see anything like blood clots in the stool or toilet this episode? How large did they look?',
      'شفت في البراز أو الحمام خلال هالنوبة كتل تشبه الدم المتخثّر؟ كيف كان حجمها؟',
    ),
    L(
      'The account of possible clots in the stool or toilet was {}.',
      'الإفادة عن الكتل التي قد تشبه الدم المتخثّر في البراز أو المرحاض هي {}.',
    ),
    {
      also: redOverlap,
      field: choice({
        large: L('large clot-like pieces', 'كتل كبيرة تشبه الدم المتخثّر'),
        small: L('small clot-like pieces only', 'كتل صغيرة فقط تشبه الدم المتخثّر'),
        sizeUnknown: L('clot-like pieces of uncertain size', 'كتل تشبه الدم المتخثّر بحجم غير واضح'),
        none: L('none seen', 'لم تُشاهد كتل'),
      }),
    },
  ),
  dark(
    'blackEarlier',
    L('Black stool earlier', 'براز أسود في وقت سابق'),
    L(
      'Earlier in this episode, was any stool black rather than dark brown, even once?',
      'في وقت سابق من هالنوبة، كان البراز أسود ومختلف عن البني الغامق ولو مرة؟',
    ),
    L('black stool earlier this episode', 'براز أسود في وقت سابق من النوبة'),
    { also: darkOverlap },
  ),
  dark(
    'tarStool',
    L('Tar-like appearance', 'مظهر شبيه بالقطران'),
    L(
      'Has any stool looked like tar during this episode?',
      'هل كان شكل البراز مثل القطران في أي مرة خلال هالنوبة؟',
    ),
    L('tar-like stool during this episode', 'براز شبيه بالقطران خلال النوبة'),
    { also: darkOverlap, ref: 'giBleeding' },
  ),
  dark(
    'stickyStool',
    L('Stickiness', 'لزوجة البراز'),
    L(
      'Was any stool unusually sticky during this episode?',
      'هل كان البراز لزج أكثر من المعتاد خلال هالنوبة؟',
    ),
    L('unusually sticky stool during this episode', 'لزوجة غير معتادة للبراز خلال النوبة'),
    { also: withRed, ref: 'stomach', priority: 'important' },
  ),
  red(
    'rectalEarlier',
    L('Possible rectal bleeding earlier', 'احتمال نزف شرجي سابق خلال النوبة'),
    L(
      'Earlier in this episode, did anything like blood come from your bottom, even once?',
      'في وقت سابق من هالنوبة، نزل من الشرج شيء يشبه الدم ولو مرة؟',
    ),
    L(
      'possible blood from the anus earlier this episode',
      'خروج ما يشبه الدم من الشرج في وقت سابق من النوبة',
    ),
    { also: redOverlap },
  ),
  red(
    'rectalUnclear',
    L('Uncertain origin', 'مصدر غير واضح'),
    L(
      'During this episode, did you notice what looked like blood in the toilet without knowing its source?',
      'شفت شيء يشبه الدم في الحمام خلال هالنوبة وما عرفت من وين طلع؟',
    ),
    L(
      'possible blood of unclear origin when using the toilet',
      'ما يشبه الدم من مصدر غير واضح عند استخدام الحمام',
    ),
    { also: redOverlap },
  ),
  dark(
    'darkRedStool',
    L('Dark red stool', 'براز أحمر داكن'),
    L(
      'During this episode, was any stool dark red or maroon?',
      'خلال هالنوبة، كان البراز أحمر غامق أو عنّابي في أي مرة؟',
    ),
    L('dark red or maroon stool during this episode', 'براز أحمر داكن أو عنّابي خلال النوبة'),
    { also: darkOverlap },
  ),
]

export const stoolHistory = [
  stool(
    'stoolUsual',
    L('Usual stool', 'البراز المعتاد'),
    L(
      'What colour and consistency is your stool usually? How did it differ this time?',
      'عادة وش لون البراز وقوامه؟ وكيف اختلف هالمرة؟',
    ),
    L('Usual stool and any change were described as {}.', 'وصف البراز المعتاد وأي تغيّر فيه {}.'),
    { ...text, also: withRed },
  ),
  stool(
    'otherStoolColour',
    L('Other colour changes', 'تغيّرات أخرى في اللون'),
    L(
      'Have you seen other colour changes, such as dark brown or green, during this episode?',
      'لاحظت تغيّر للون آخر مثل البني الغامق أو الأخضر خلال هالنوبة؟',
    ),
    L('other changes in stool colour', 'تغيّرات أخرى في لون البراز'),
    { also: withRed },
  ),
  stool(
    'otherColourDetail',
    L('Colour and timing', 'اللون والتوقيت'),
    L('Which colours did you notice and on which occasions?', 'وش الألوان اللي لاحظتها وفي أي مرات؟'),
    L('Other colours and their timing were described as {}.', 'وصف الألوان الأخرى وتوقيتها {}.'),
    { ...text, also: withRed, when: possible('otherStoolColour') },
  ),
  stool(
    'darkLook',
    L('Colour and texture together', 'اللون والقوام معًا'),
    L(
      'What did you see on each occasion? Which stools, if any, were both black and sticky or tar-like?',
      'وش شفت في كل مرة؟ وهل كان البراز أسود ولزج أو مثل القطران في نفس المرة؟',
    ),
    L('The account of colour and texture on each occasion was {}.', 'وصف اللون والقوام في كل مرة {}.'),
    { ...colour, ...text },
  ),
  stool(
    'darkTiming',
    L('Timing of unusual stool', 'توقيت البراز المختلف'),
    L(
      'When did you first and last notice this appearance? How much stool looked different?',
      'متى أول وآخر مرة لاحظت هالشكل؟ وكم من البراز كان شكله مختلف؟',
    ),
    L(
      'Timing and extent of the unusual stool appearance were described as {}.',
      'وصف توقيت تغيّر مظهر البراز ومداه {}.',
    ),
    { ...colour, ...text },
  ),
  stool(
    'darkRepeat',
    L('Repeated change', 'تكرار التغيّر'),
    L(
      'Did you see this appearance more than once in this episode?',
      'شفت هالشكل أكثر من مرة خلال هالنوبة؟',
    ),
    L('repeated unusual stool appearance this episode', 'تكرّر المظهر المختلف للبراز خلال النوبة'),
    colour,
  ),
  stool(
    'darkIntervals',
    L('Stools between changes', 'البراز بين المرات'),
    L(
      'How many times did this happen, how far apart and what was the stool like in between?',
      'كم مرة وكم بينها؟ وكيف كان البراز بين المرات؟',
    ),
    L(
      'The frequency, spacing and intervening stools were described as {}.',
      'وصف عدد المرات والفواصل والبراز بينها {}.',
    ),
    { ...text, also: withRed, when: is('darkRepeat') },
  ),
  stool(
    'darkLimits',
    L('Visibility and uncertainty', 'وضوح الرؤية ومدى التأكّد'),
    L(
      'How clearly could you see the stool? What made its colour or texture hard to judge?',
      'كيف كانت رؤيتك للبراز؟ وش صعّب عليك تمييز اللون أو القوام؟',
    ),
    L(
      'Visibility and uncertainty about stool appearance were described as {}.',
      'وصف وضوح الرؤية وحدود التأكّد من مظهر البراز {}.',
    ),
    text,
  ),
  stool(
    'darkRelation',
    L('Distribution of dark colour', 'توزّع اللون الداكن'),
    L(
      'Was the dark colour throughout the stool, on its surface or separate from it?',
      'اللون الداكن كان في كامل البراز أو على سطحه أو منفصل عنه؟',
    ),
    L('The distribution of the dark colour was described as {}.', 'وصف توزّع اللون الداكن {}.'),
    { ...text, when: possible('blackNow', 'blackEarlier', 'tarStool') },
  ),
  stool(
    'darkVomitSequence',
    L('Stool and vomit timing', 'توقيت البراز والقيء'),
    L(
      'When did you notice the material in vomit compared with the stool change?',
      'متى لاحظت المادة في القيء بالنسبة لتغيّر البراز؟',
    ),
    L(
      'The sequence of the reported vomit and stool changes was {}.',
      'تسلسل التغيّرات المذكورة في القيء والبراز {}.',
    ),
    { ...text, when: possible('haemNow', 'haemEarlier') },
  ),
  stool(
    'darkPainMeals',
    L('Upper abdominal discomfort and meals', 'انزعاج أعلى البطن والوجبات'),
    L(
      'If you had upper abdominal discomfort, how did it relate to eating or anything you tried?',
      'إذا حسّيت بانزعاج أعلى البطن، وش علاقته بالأكل أو بأي شيء جربته؟',
    ),
    L(
      'The account of upper abdominal symptoms and meals was {}.',
      'الإفادة عن أعراض أعلى البطن والوجبات {}.',
    ),
    { ...text, when: is('giPain') },
  ),
  exposure(
    'stoolFoods',
    L('Dark or strongly coloured foods', 'أطعمة داكنة أو شديدة اللون'),
    L(
      'Before the change, did you eat dark or deeply coloured foods such as liquorice or beetroot?',
      'قبل التغيّر، أكلت أطعمة داكنة أو قوية اللون مثل عرق السوس أو الشمندر؟',
    ),
    L(
      'dark or strongly coloured food intake before the change',
      'تناول أطعمة داكنة أو قوية اللون قبل التغيّر',
    ),
    { also: withRed },
  ),
  exposure(
    'foodColourTiming',
    L('Foods and timing', 'الأطعمة وتوقيتها'),
    L(
      'Which foods, how much and when in relation to the change?',
      'وش الأطعمة وكم الكمية ومتى أكلتها بالنسبة للتغيّر؟',
    ),
    L('Reported foods and timing were {}.', 'الأطعمة المذكورة وتوقيت تناولها {}.'),
    { ...text, also: withRed, when: possible('stoolFoods') },
  ),
  exposure(
    'stoolIron',
    L('Iron supplements', 'مكمّلات الحديد'),
    L(
      'Have you taken iron tablets or supplements containing iron around this episode?',
      'أخذت حبوب حديد أو مكمّلات فيها حديد حول وقت هالنوبة؟',
    ),
    L('iron supplement use around this episode', 'استخدام مكمّلات الحديد حول وقت النوبة'),
    { also: [...withRed, ...habitPaths] },
  ),
  exposure(
    'ironTiming',
    L('Iron and timing', 'الحديد وتوقيته'),
    L(
      'What iron product did you take and when did you start or change it relative to the stool change?',
      'وش نوع الحديد ومتى بدأت فيه أو غيّرته بالنسبة لتغيّر البراز؟',
    ),
    L('The iron product and timing were described as {}.', 'وصف مستحضر الحديد وتوقيت استخدامه {}.'),
    { ...text, also: [...withRed, ...habitPaths], when: possible('stoolIron') },
  ),
  exposure(
    'stoolOtherMeds',
    L('Other medicines including bismuth', 'أدوية أخرى منها البزموت'),
    L(
      'Apart from iron, have you used other medicines, including stomach remedies containing bismuth, around this episode?',
      'غير الحديد، استخدمت أدوية أخرى حول وقت هالنوبة، ومنها أدوية للمعدة فيها بزموت؟',
    ),
    L(
      'other medicine use apart from iron around this episode',
      'استخدام أدوية أخرى غير الحديد حول وقت النوبة',
    ),
    { also: withRed, ref: 'giBleeding' },
  ),
  exposure(
    'otherMedsTiming',
    L('Other products and timing', 'المستحضرات الأخرى وتوقيتها'),
    L(
      'Which products, including any bought without a prescription? When did you take them?',
      'وش المستحضرات، بما فيها اللي بدون وصفة؟ ومتى أخذتها؟',
    ),
    L('Other reported products and timing were {}.', 'المستحضرات الأخرى المذكورة وتوقيت استخدامها {}.'),
    { ...text, also: withRed, ref: 'giBleeding', when: possible('stoolOtherMeds') },
  ),
  blood(
    'rectalAppearance',
    L('Appearance of possible blood', 'مظهر ما يشبه الدم'),
    L(
      'What did it look like, even if you are unsure it was blood?',
      'كيف كان شكله حتى لو مو متأكد إنه دم؟',
    ),
    L(
      'The material noticed when using the toilet was described as {}.',
      'وُصفت المادة الملاحظة عند استخدام الحمام بأنها {}.',
    ),
    {
      ...material,
      also: redOverlap,
      priority: 'critical',
      ref: 'stoolNhs',
      field: choice({
        bright: L('bright red', 'حمراء فاتحة'),
        dark: L('dark red or maroon', 'حمراء داكنة أو عنّابية'),
        pink: L('pink discolouration in the water', 'تلوّن وردي في الماء'),
        mixed: L('mixed or changing colours', 'متعدّدة الألوان أو متغيّرة'),
        other: L('another or indistinct appearance', 'ذات مظهر آخر أو غير واضح'),
      }),
    },
  ),
  blood(
    'rectalAmount',
    L('Estimated amount each time', 'الكمية التقديرية في كل مرة'),
    L(
      'How much seemed like blood each time, apart from stool or water? Describe only what you could tell.',
      'كم كانت كمية ما يشبه الدم كل مرة من غير البراز والماء؟ صف اللي قدرت تميّزه فقط.',
    ),
    L(
      'The estimated amount resembling blood on each visit to the toilet was {}.',
      'الكمية التقديرية لما يشبه الدم في كل زيارة للحمام {}.',
    ),
    { ...describe, also: redOverlap },
  ),
  blood(
    'rectalLimits',
    L('Uncertainty about the observation', 'مدى التأكّد من الملاحظة'),
    L(
      'What makes you think it was blood? What made the amount or where it came from hard to tell?',
      'وش خلاك تظن إنه دم؟ وش صعّب عليك تقدير الكمية أو معرفة مصدره؟',
    ),
    L(
      'Uncertainty about the material, amount or origin was described as {}.',
      'وصف حدود التأكّد من المادة أو كميتها أو مصدرها {}.',
    ),
    describe,
  ),
  blood(
    'rectalRelation',
    L('Relation to stool', 'العلاقة بالبراز'),
    L('Where did you see it in relation to the stool?', 'وين شفته بالنسبة للبراز؟'),
    L(
      'The position of the material relative to the stool was described as {}.',
      'وُصف موضع المادة بالنسبة للبراز بأنه {}.',
    ),
    {
      ...material,
      also: redOverlap,
      field: choice({
        paper: L('on wiping only', 'على المنديل فقط'),
        surface: L('on the stool surface', 'على سطح البراز'),
        mixed: L('mixed into stool', 'مختلط بالبراز'),
        separate: L('separate from stool', 'منفصل عن البراز'),
        alone: L('passed without stool', 'خروج المادة دون براز'),
        varies: L('varied or unclear', 'متغيّرة أو غير واضحة'),
      }),
    },
  ),
  blood(
    'rectalSequence',
    L('Timing around a bowel movement', 'التوقيت بالنسبة للتبرّز'),
    L(
      'When did it appear relative to passing stool? Describe any changes from one time to another.',
      'متى ظهر بالنسبة للتبرّز؟ وكيف اختلف من مرة للثانية؟',
    ),
    L('Timing in relation to bowel movements was described as {}.', 'وصف التوقيت بالنسبة للتبرّز {}.'),
    describe,
  ),
  blood(
    'rectalTiming',
    L('First and latest occurrence', 'أول وآخر مرة'),
    L(
      'When did you first and last see it? How long did it last each time?',
      'متى أول وآخر مرة شفته؟ وكم استمر كل مرة؟',
    ),
    L(
      'The timing and duration of possible blood at the toilet were described as {}.',
      'وصف توقيت ظهور ما يشبه الدم في الحمام ومدته {}.',
    ),
    describe,
  ),
  blood(
    'rectalRepeat',
    L('Repeated episodes this time', 'التكرار خلال هذه النوبة'),
    L('Did you see this more than once during this episode?', 'شفت هالشيء أكثر من مرة خلال هالنوبة؟'),
    L(
      'repeated passage of possible blood at the toilet this episode',
      'تكرّر خروج ما يشبه الدم في الحمام خلال النوبة',
    ),
    material,
  ),
  blood(
    'rectalTrend',
    L('Frequency and change in amount', 'التكرار وتغيّر الكمية'),
    L(
      'How often and how far apart? Was it with every bowel movement, and did the amount change?',
      'كم مرة وكم بينها؟ كان مع كل تبرّز؟ وهل تغيّرت الكمية؟',
    ),
    L(
      'The frequency, spacing and change in amount were described as {}.',
      'وصف عدد المرات والفواصل وتغيّر الكمية {}.',
    ),
    { ...text, also: withDark, when: is('rectalRepeat') },
  ),
  blood(
    'clotDescription',
    L('Clot-like pieces', 'وصف الكتل'),
    L(
      'What did the pieces look like? About how many and how large, if you could tell?',
      'كيف كان شكل الكتل؟ كم عددها وحجمها تقريبًا إذا قدرت تميّز؟',
    ),
    L('The account of the clot-like pieces was {}.', 'وصف الكتل التي تشبه الدم المتخثّر {}.'),
    {
      ...text,
      also: withDark,
      when: { op: 'any', terms: ['large', 'small', 'sizeUnknown'].map((v) => is('rectalClots', v)) },
    },
  ),
  exposure(
    'bloodyExposure',
    L('Recent food and travel', 'طعام وسفر مؤخرًا'),
    L(
      'Around the start of the diarrhoea, was there recent travel or a possible food or water exposure?',
      'حول وقت بداية الإسهال، سافرت أو كان فيه تعرّض محتمل عن طريق الأكل أو الماء؟',
    ),
    L(
      'Reported travel, food and water exposures were {}.',
      'الإفادة عن السفر والتعرّض عبر الطعام والماء {}.',
    ),
    { ...text, also: withRed, when: is('bloodyLoose'), ref: 'lowerBleeding' },
  ),
  related(
    'analPain',
    L('Pain around the anus', 'ألم حول الشرج'),
    L(
      'Have you had pain around the anus, including when passing stool?',
      'حسّيت بألم حول فتحة الشرج، بما فيه وقت التبرّز؟',
    ),
    L('pain around the anus', 'ألم حول الشرج'),
    { also: withDark },
  ),
  related(
    'analPainDetail',
    L('Pain and stool passage', 'الألم وخروج البراز'),
    L(
      'Where, how severe and how long? How did the pain relate to passing stool or seeing possible blood?',
      'وين الألم وكم شدته وكم استمر؟ وش علاقته بالتبرّز أو بظهور ما يشبه الدم؟',
    ),
    L('Anal pain and timing were described as {}.', 'وصف الألم حول الشرج وتوقيته {}.'),
    { ...text, also: withDark, when: is('analPain') },
  ),
  related(
    'analChanges',
    L('Itching or lumps', 'حكّة أو كتل'),
    L('Have you noticed itching or a lump around the anus?', 'لاحظت حكّة أو كتلة حول فتحة الشرج؟'),
    L('itching or a lump around the anus', 'حكّة أو كتلة حول الشرج'),
  ),
  related(
    'hardStool',
    L('Constipation or hard stools', 'إمساك أو براز صلب'),
    L('Have you recently had constipation or passed hard stool?', 'صار معك مؤخرًا إمساك أو براز قاسي؟'),
    L('recent constipation or hard stool', 'إمساك أو براز صلب مؤخرًا'),
  ),
  related(
    'rectalInjury',
    L('Recent injury · ask privately', 'إصابة حديثة · يُسأل على انفراد'),
    L(
      'In private, if comfortable answering, has there been any injury around the anus recently?',
      'على انفراد وإذا يناسبك تجاوب، صارت إصابة حول فتحة الشرج مؤخرًا؟',
    ),
    L('recent injury around the anus', 'إصابة حديثة حول الشرج'),
    { priority: 'optional' },
  ),
  related(
    'recentBiopsy',
    L('Recent bowel biopsy or polyp removal', 'خزعة أو استئصال سليلة من الأمعاء مؤخرًا'),
    L(
      'In the past 30 days, did you have a bowel biopsy or a polyp removed during a scope?',
      'خلال آخر ثلاثين يوم، أخذوا خزعة من الأمعاء أو أزالوا سليلة أثناء المنظار؟',
    ),
    L(
      'a reported bowel biopsy or polyp removal within the past 30 days',
      'خزعة من الأمعاء أو استئصال سليلة حسب الإفادة خلال الثلاثين يومًا الماضية',
    ),
    { ref: 'lowerBleeding', priority: 'critical' },
  ),
  related(
    'bowelProcedureTiming',
    L('Procedure and timing', 'الإجراء وتوقيته'),
    L(
      'What procedure did you have and how did the timing compare with your symptoms?',
      'وش الإجراء ومتى صار بالنسبة للأعراض؟',
    ),
    L('The procedure and timing were described as {}.', 'وصف الإجراء وتوقيته {}.'),
    { ...text, ref: 'lowerBleeding', when: is('recentBiopsy') },
  ),
  related(
    'stoolMucus',
    L('Mucus with stool', 'مخاط مع البراز'),
    L('Have you noticed mucus or slime with your stool?', 'لاحظت مخاط أو مادة هلامية مع البراز؟'),
    L('mucus with stool', 'مخاط مع البراز'),
    { also: [...withDark, 'diarrhoea', ...habitPaths] },
  ),
  related(
    'bowelPattern',
    L('Change in bowel habits', 'تغيّر عادات التبرّز'),
    L(
      'What has changed in how often you pass stool or in its shape, and for how long?',
      'وش تغيّر في عدد مرات التبرّز أو شكل البراز ومن متى؟',
    ),
    L('The account of bowel habits and timing was {}.', 'الإفادة عن عادات التبرّز وتوقيت تغيّرها {}.'),
    { ...text, also: withDark },
  ),
  related(
    'weightLossDetail',
    L('Amount and timing of weight loss', 'مقدار نقص الوزن وتوقيته'),
    L(
      'How much weight have you lost, over what period, and how did you notice?',
      'كم نقص وزنك وخلال كم من الوقت؟ وكيف لاحظت؟',
    ),
    L('Reported weight loss and timing were {}.', 'الإفادة عن مقدار نقص الوزن وتوقيته {}.'),
    {
      ...text,
      also: [
        ...withDark,
        'diarrhoea',
        ...transitPaths,
        ...upperPaths,
        'jaundice',
        ...waterPaths,
        ...nodeSweatPaths,
        'recurrentInfections',
        ...fatiguePallorPaths,
      ],
      when: is('weightLoss'),
    },
  ),
  related(
    'stoolPrior',
    L('Previous similar changes', 'تغيّرات مماثلة سابقة'),
    L('Before this episode, had you ever noticed anything similar?', 'سبق لاحظت شيء مشابه قبل هالنوبة؟'),
    L('similar changes on earlier occasions', 'تغيّرات مشابهة في مرات سابقة'),
    { also: withDark, ref: 'giBleeding' },
  ),
  related(
    'stoolPriorDetail',
    L('Earlier course and evaluation', 'المسار والتقييم السابقان'),
    L(
      'When did that happen, how often and what were you told after any checks?',
      'متى صار وكم مرة؟ وإذا سويت فحوصات وش قالوا لك؟',
    ),
    L(
      'The earlier course and recalled assessments were {}.',
      'الإفادة عن المسار السابق وما يُذكر عن التقييم {}.',
    ),
    { ...text, also: withDark, ref: 'giBleeding', when: is('stoolPrior') },
  ),
  context(
    'knownIbd',
    L('Inflammatory bowel disease history', 'تاريخ مرض الأمعاء الالتهابي'),
    L(
      'Has a clinician told you that you have inflammatory bowel disease such as Crohn’s disease or ulcerative colitis?',
      'سبق قال لك طبيب عندك مرض التهاب الأمعاء مثل داء كرون أو التهاب القولون التقرّحي؟',
    ),
    L('a reported history of inflammatory bowel disease', 'تاريخ مُبلّغ عنه لمرض الأمعاء الالتهابي'),
    { relevantTo: bowelPaths, ref: 'giBleeding' },
  ),
  group('family', 'lowerBleeding')(
    'familyBowelCancer',
    L('Bowel cancer in the family', 'سرطان الأمعاء في العائلة'),
    L(
      'Has anyone in your family had bowel cancer? Please leave out names.',
      'سبق صار عند أحد في العائلة سرطان الأمعاء؟ بدون ذكر أسماء.',
    ),
    L('a family history of bowel cancer', 'تاريخ عائلي لسرطان الأمعاء'),
    { relevantTo: [...stoolPaths, ...transitPaths] },
  ),
]
