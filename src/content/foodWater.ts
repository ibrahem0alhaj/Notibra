import { L, type Predicate } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'foodRisk', 'critical', 'foodWaterExposure')
const ask = group('foodWater', 'sharedSources', 'important', 'foodWaterExposure')
const food = group('foodWater', 'foodRisk', 'important', 'foodWaterExposure')
const water = group('foodWater', 'waterRisk', 'important', 'foodWaterExposure')
const meal = { when: is('foodConcern') }
const drink = { when: is('waterConcern') }
const swim = { when: is('waterRecreation') }
const anyRoute: Predicate = { op: 'any', terms: [meal.when, drink.when, swim.when] }

export const foodWaterChecks = [
  check(
    'profuseLoose',
    L('Profuse watery diarrhoea now', 'إسهال مائي غزير الآن'),
    L(
      'Are you passing large amounts of watery diarrhoea repeatedly right now?',
      'عندك الحين إسهال مثل الماء بكميات كبيرة ومتكرّرة؟',
    ),
    L('current frequent, large-volume watery diarrhoea', 'إسهال مائي غزير ومتكرّر حاليًا'),
  ),
  check(
    'intakeLosses',
    L('Intake and urine output', 'شرب السوائل وكمية البول'),
    L(
      'Since this started, how much have you managed to drink and when and how much did you last pass urine?',
      'من يوم بدأت الأعراض، كم قدرت تشرب؟ ومتى آخر مرّة تبوّلت وكم كانت الكمية؟',
    ),
    L(
      'Fluid intake and recent urine output were described as {}.',
      'كمية السوائل المتناولة والبول مؤخرًا حسب الإفادة {}.',
    ),
    { field: free, when: possible('profuseLoose') },
  ),
]

export const foodWaterHistory = [
  food(
    'foodConcern',
    L('Food or meal of concern', 'طعام أو وجبة محلّ القلق'),
    L(
      'Is there a particular food or meal you ate that you’re concerned about?',
      'فيه أكل أو وجبة معيّنة أكلتها وشاغلة بالك؟',
    ),
    L('concern about a food or meal consumed', 'قلق بشأن طعام أو وجبة جرى تناولها'),
  ),
  food(
    'foodMeal',
    L('Foods eaten and setting', 'الأطعمة ومكان تناولها'),
    L(
      'What did you eat and in what setting, such as at home or at a gathering? No names, please.',
      'وش أكلت ووين، مثلًا في البيت أو في مناسبة؟ بدون أسماء.',
    ),
    L('The foods and setting were described as {}.', 'الأطعمة ومكان تناولها بحسب الإفادة {}.'),
    { field: free, when: possible('foodConcern') },
  ),
  food(
    'foodTime',
    L('Meal timing', 'توقيت الوجبة'),
    L('When did you eat it, and was it on more than one occasion?', 'متى أكلته؟ وهل أكلته أكثر من مرّة؟'),
    L('Timing of the food intake was recalled as {}.', 'توقيت تناول الطعام حسب الذاكرة {}.'),
    { ...meal, field: free },
  ),
  food(
    'foodRaw',
    L('Raw or undercooked items', 'طعام نيّئ أو غير مكتمل الطهي'),
    L(
      'Did you eat any raw or partly cooked meat, poultry, eggs or seafood at that meal?',
      'أكلت في هالوجبة لحم أو دجاج أو بيض أو مأكولات بحرية نيّة أو ما استوت تمام؟',
    ),
    L(
      'eating raw or undercooked meat, poultry, eggs or seafood at the meal',
      'تناول لحوم أو دواجن أو بيض أو مأكولات بحرية نيّئة أو غير مكتملة الطهي في الوجبة',
    ),
    meal,
  ),
  food(
    'foodRawDetail',
    L('Item and preparation', 'الصنف وطريقة تحضيره'),
    L(
      'Which item, and what do you remember about how it was prepared?',
      'وش الصنف؟ ووش تتذكّر عن طريقة تحضيره؟',
    ),
    L('The item and preparation were described as {}.', 'الصنف وطريقة تحضيره حسب الإفادة {}.'),
    { field: free, when: possible('foodRaw') },
  ),
  food(
    'foodDairy',
    L('Unpasteurised milk or dairy', 'حليب أو ألبان غير مبسترة'),
    L(
      'Did you have unpasteurised milk or anything made from it with that meal?',
      'شربت مع هالوجبة حليب غير مبستر أو أكلت شي مصنوع منه؟',
    ),
    L('having unpasteurised milk or dairy with the meal', 'تناول حليب أو ألبان غير مبسترة مع الوجبة'),
    { ...meal, ref: 'entericHistory' },
  ),
  food(
    'foodStorage',
    L('Storage and handling', 'الحفظ والتعامل مع الطعام'),
    L(
      'What do you know about how the food was handled, cooled, stored or reheated?',
      'وش تعرف عن طريقة التعامل مع الأكل وتبريده وحفظه أو تسخينه مرّة ثانية؟',
    ),
    L(
      'Food handling and storage were described as {}.',
      'طريقة التعامل مع الطعام وحفظه حسب الإفادة {}.',
    ),
    { ...meal, field: free },
  ),
  water(
    'waterConcern',
    L('Drinking water or ice of concern', 'مياه شرب أو ثلج محلّ القلق'),
    L(
      'Is there any water you drank or ice you had that you’re concerned about?',
      'فيه ماء شربته أو ثلج استخدمته في مشروب وشاغل بالك؟',
    ),
    L('concern about water or ice consumed', 'قلق بشأن مياه أو ثلج جرى تناوله'),
  ),
  water(
    'waterSource',
    L('Source of water or ice', 'مصدر الماء أو الثلج'),
    L(
      'Where did the water or ice come from? Describe the source without an address.',
      'من وين كان الماء أو الثلج؟ صف المصدر بدون عنوان.',
    ),
    L('The source of water or ice was described as {}.', 'مصدر الماء أو الثلج حسب الإفادة {}.'),
    { field: free, when: possible('waterConcern') },
  ),
  water(
    'waterTime',
    L('Timing and duration of use', 'توقيت الاستعمال ومدّته'),
    L(
      'When did you first and last use it, and are you still using the same source?',
      'متى أول وآخر مرّة استخدمته؟ وللحين تستخدم نفس المصدر؟',
    ),
    L(
      'The timing and duration of water use were described as {}.',
      'توقيت استعمال الماء ومدّته حسب الإفادة {}.',
    ),
    { ...drink, field: free },
  ),
  water(
    'waterTreated',
    L('Water treatment', 'معالجة المياه'),
    L('Was the water treated before use?', 'هل تمّت معالجة الماء قبل ما تستخدمه؟'),
    L('treatment of the water before use', 'معالجة الماء قبل استعماله'),
    drink,
  ),
  water(
    'waterMethod',
    L('Treatment method', 'طريقة المعالجة'),
    L('What was done to the water, and how did you learn about it?', 'وش سوّوا للماء؟ وكيف عرفت؟'),
    L(
      'The reported water treatment method and source of information were {}.',
      'طريقة معالجة المياه ومصدر المعلومة بحسب الإفادة {}.',
    ),
    { field: free, when: is('waterTreated') },
  ),
  water(
    'waterRecreation',
    L('Swimming or playing in water', 'السباحة أو اللعب في الماء'),
    L(
      'During this period did you swim or play in water, even if you drank different water?',
      'خلال هالفترة سبحت أو لعبت في الماء حتى لو كان ماء الشرب من مصدر ثاني؟',
    ),
    L('swimming or playing in water during this period', 'السباحة أو اللعب في الماء خلال هذه الفترة'),
  ),
  water(
    'waterSetting',
    L('Type of water', 'نوع المياه'),
    L('Which setting was involved most often?', 'وش نوع المكان اللي كنت فيه غالبًا؟'),
    L('The main recreational water setting was {}.', 'المكان الرئيسي للنشاط المائي {}.'),
    {
      ...swim,
      field: choice({
        pool: L('a pool or water park', 'مسبح أو مدينة ألعاب مائية'),
        fresh: L('a lake or river', 'بحيرة أو نهر'),
        sea: L('the sea', 'البحر'),
        other: L('another setting', 'مكان آخر'),
      }),
    },
  ),
  water(
    'waterActivity',
    L('Activity and date', 'النشاط وتاريخه'),
    L(
      'What did you do and when? Please leave out specific locations.',
      'وش سويت ومتى؟ بدون تحديد الموقع بالضبط.',
    ),
    L(
      'The water activity and its timing were described as {}.',
      'النشاط المائي وتوقيته بحسب الإفادة {}.',
    ),
    { ...swim, field: free },
  ),
  water(
    'waterSwallowed',
    L('Swallowing water during activity', 'ابتلاع الماء أثناء النشاط'),
    L('Did you swallow any water while there?', 'بلعت شي من الماء وأنت هناك؟'),
    L('swallowing water during the activity', 'ابتلاع ماء أثناء النشاط'),
    swim,
  ),
  ask(
    'intakeTiming',
    L('Personal symptoms and timing', 'الأعراض الشخصية وتوقيتها'),
    L(
      'Did you notice any symptoms yourself? If so, when did they start relative to each meal or water contact?',
      'لاحظت على نفسك أي أعراض؟ إذا فيه، متى بدأت بالنسبة لكل وجبة أو تعرّض للماء؟',
    ),
    L(
      'Personal symptoms in relation to food or water were described as {}.',
      'الأعراض الشخصية وتوقيتها بالنسبة للطعام أو الماء بحسب الإفادة {}.',
    ),
    { field: free, when: anyRoute },
  ),
  ask(
    'intakeShared',
    L('Shared food or water', 'طعام أو ماء مشترك'),
    L(
      'Did anyone else eat the same food or use the same water?',
      'فيه أحد غيرك أكل من نفس الأكل أو استخدم نفس الماء؟',
    ),
    L(
      'others eating the same food or using the same water',
      'مشاركة آخرين في تناول الطعام نفسه أو استعمال الماء نفسه',
    ),
    { when: anyRoute },
  ),
  ask(
    'intakeOthersIll',
    L('Illness in others', 'مرض لدى آخرين'),
    L('Did any of those people become ill?', 'أحد منهم تعب؟'),
    L('illness in others sharing the food or water', 'مرض لدى آخرين شاركوا الطعام أو الماء'),
    { when: is('intakeShared') },
  ),
  ask(
    'intakeOthersDetail',
    L('What others shared and when they became ill', 'ما تشاركه الآخرون وتوقيت مرضهم'),
    L(
      'How many became ill, what did they share and when did their symptoms start? No names, please.',
      'كم شخص تعب؟ ووش تشاركوا ومتى بدأت أعراضهم؟ بدون أسماء.',
    ),
    L('The account of illness in others was {}.', 'ما ذُكر عن مرض الآخرين {}.'),
    { field: free, when: is('intakeOthersIll') },
  ),
  ask(
    'intakeCare',
    L('Previous assessment of digestive symptoms', 'تقييم سابق للأعراض الهضمية'),
    L(
      'Have you sought care for these symptoms? If so, when, what were you told and how have the symptoms changed?',
      'راجعت جهة صحية عشان هالأعراض؟ إذا راجعت، متى ووش قالوا لك وكيف تغيّرت الأعراض؟',
    ),
    L(
      'The account of previous care and symptom course was {}.',
      'ما ذُكر عن الرعاية السابقة ومسار الأعراض {}.',
    ),
    { field: free, when: possible('giLoose', 'giVomit'), ref: 'entericHistory' },
  ),
  ask(
    'intakeAlert',
    L('Food recall or water notice', 'استدعاء غذاء أو تنبيه بشأن المياه'),
    L(
      'Have you heard of a food recall or water safety notice relevant to this period?',
      'سمعت عن استدعاء منتج غذائي أو تنبيه بخصوص سلامة الماء في هالفترة؟',
    ),
    L(
      'hearing of a food recall or water safety notice',
      'سماع خبر عن استدعاء غذاء أو تنبيه بشأن سلامة المياه',
    ),
  ),
  ask(
    'intakeAlertDetail',
    L('Notice and follow-up', 'التنبيه والمتابعة'),
    L(
      'What did the notice cover and when? What follow-up have you had? Leave out personal and business names.',
      'وش كان التنبيه ومتى؟ ووش صار من متابعة؟ بدون أسماء أشخاص أو محلات.',
    ),
    L('The notice and follow-up were described as {}.', 'التنبيه والمتابعة بحسب الإفادة {}.'),
    { field: free, when: is('intakeAlert') },
  ),
]
