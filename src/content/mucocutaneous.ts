import { L, type Symptom } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'
import { acuteInfectionPaths, nodeSweatPaths, haemPaths, rheumPaths } from './catalog.ts'

const check = group('urgent', 'skinReaction', 'critical', 'skinChanges')
const both = { also: ['oralUlcers'] as Symptom[] }
const systemic = { also: [...both.also, 'raynaud'] as Symptom[] }
const text = { field: free }
const related = group('associated', 'rheumFeatures', 'important', 'skinChanges')
const past = group('history', 'rheumFeatures')
const exposure = group('exposures', 'skinReaction', 'important', 'skinChanges')
const skin = group('skin', 'skinHistory', 'important', 'skinChanges')
const oral = group('oral', 'oralPattern', 'important', 'oralUlcers')
const skinPresent = { when: is('skinEpisode') }
const sore = { when: is('oralEpisode') }

// These questions describe this episode only, including when another symptom was selected first.
export const surfaceChecks = [
  check(
    'skinPeel',
    L('New widespread blisters or peeling', 'فقاعات أو تقشّر واسع جديد'),
    L(
      'Are large areas of skin newly blistering or peeling away now?',
      'عندك الحين فقاعات أو تسلّخات جديدة تغطّي مساحة كبيرة من جلدك؟',
    ),
    L(
      'new widespread blistering or skin peeling now',
      'فقاعات أو انسلاخ جلدي واسع النطاق حديث الظهور ومستمرّ حاليًا',
    ),
    { ...both, ref: 'skinEmergency' },
  ),
  check(
    'skinDusky',
    L('Painful or dusky rash now', 'طفح مؤلم أو داكن الآن'),
    L(
      'Do you have a new rash now that hurts or looks unusually dark compared with your usual skin?',
      'عندك الحين طفح جديد يوجعك أو لونه أغمق بشكل واضح من لون جلدك المعتاد؟',
    ),
    L('a new painful or unusually dark rash now', 'طفح جديد مؤلم أو داكن على غير المعتاد حاليًا'),
    both,
  ),
  check(
    'skinSpotsNow',
    L('Spots that do not fade', 'بقع لا تبهت'),
    L(
      'Have you already noticed new red or purple spots that do not fade with pressure? No need to test this now.',
      'سبق ولاحظت هالمرّة بقع جديدة حمراء أو بنفسجية ما يخفّ لونها مع الضغط؟ ما يحتاج تجرّب الحين.',
    ),
    L(
      'new red or purple spots that did not fade with pressure during this episode',
      'بقع جديدة حمراء أو بنفسجية لم تبهت بالضغط خلال هذه النوبة',
    ),
    { also: [...both.also, ...haemPaths], ref: 'skinSpots' },
  ),
  check(
    'surfaceEye',
    L('New painful red eye', 'ألم واحمرار جديدان في العين'),
    L('Do you have a newly painful red eye now?', 'عندك الحين احمرار جديد في العين مع ألم؟'),
    L('a new painful red eye now', 'ألم واحمرار جديدان في العين حاليًا'),
    { ...both, ref: 'mucosalEyes' },
  ),
  check(
    'surfaceVision',
    L('Sudden loss of vision', 'فقدان مفاجئ للبصر'),
    L(
      'Have you suddenly lost some or all of your vision this time?',
      'هالمرّة، فقدت جزء من نظرك أو كلّه فجأة؟',
    ),
    L(
      'sudden partial or complete loss of vision during this episode',
      'فقدان مفاجئ جزئي أو كامل للبصر خلال هذه النوبة',
    ),
    { ...both, ref: 'mucosalEyes' },
  ),
  check(
    'surfaceFever',
    L('Feverish now', 'الإحساس بالحمّى الآن'),
    L('Do you feel feverish right now?', 'تحسّ إن عندك حمّى الحين؟'),
    L('feeling feverish now', 'الشعور بالحمّى حاليًا'),
    {
      also: [...both.also, ...nodeSweatPaths, 'recurrentInfections', ...acuteInfectionPaths],
      ref: 'skinHistory',
    },
  ),
  check(
    'skinRapid',
    L('Rapid spread now', 'انتشار سريع الآن'),
    L('Is a rash spreading quickly now?', 'الحين فيه طفح ينتشر بسرعة؟'),
    L('a rapidly spreading rash now', 'طفح ينتشر بسرعة حاليًا'),
    { ...both, ref: 'skinAirway' },
  ),
  check(
    'skinEpisode',
    L('Skin changes this episode', 'تغيّرات الجلد خلال النوبة'),
    L(
      'Have you noticed a rash or another skin change during this episode?',
      'هالمرّة، لاحظت طفح أو أي تغيّر ثاني في جلدك؟',
    ),
    L('a rash or other skin change during this episode', 'طفح أو تغيّر آخر في الجلد خلال هذه النوبة'),
    { ...both, ref: 'skinHistory' },
  ),
  check(
    'oralEpisode',
    L('Mouth ulcers this episode', 'قرح الفم خلال النوبة'),
    L(
      'Have you had any ulcers inside your mouth this time, even if they did not hurt?',
      'هالمرّة، طلعت لك قرح داخل فمك حتى لو ما كانت توجعك؟',
    ),
    L('mouth ulcers during this episode', 'قرح في الفم خلال هذه النوبة'),
    { ...both, ref: 'oralPattern' },
  ),
  check(
    'oralPersistent',
    L('Sore growing or failing to heal', 'قرحة تكبر أو لا تلتئم'),
    L(
      'Is there a sore inside your mouth now that is getting bigger or failing to heal?',
      'فيه قرحة داخل فمك الحين تكبر أو ما تلتئم؟',
    ),
    L('a current mouth ulcer enlarging or failing to heal', 'قرحة فموية حاليّة تكبر أو لا تلتئم'),
    { ...both, ref: 'oralPersistence', priority: 'important' },
  ),
]

export const surfaceHistory = [
  check(
    'immuneDuring',
    L('Immunity during this episode', 'المناعة خلال النوبة'),
    L(
      'If comfortable answering privately, did that period of reduced immunity overlap with this episode?',
      'على انفراد وإذا يناسبك، فترة ضعف المناعة كانت وقت هالأعراض؟',
    ),
    L('reported reduced immunity overlapping this episode', 'تزامن ضعف المناعة المذكور مع هذه النوبة'),
    {
      also: [...both.also, ...nodeSweatPaths, 'recurrentInfections', ...acuteInfectionPaths],
      ref: 'oralIntake',
      when: is('immuneHistory'),
    },
  ),
  past(
    'connectiveHistory',
    L('Connective tissue disease history', 'تاريخ أمراض النسيج الضام'),
    L(
      'Has a clinician ever diagnosed a connective tissue disease such as lupus or systemic sclerosis?',
      'سبق طبيب شخّص عندك مرض في النسيج الضام مثل الذئبة الحمراء أو تصلّب الجلد الجهازي؟',
    ),
    L(
      'a previous diagnosis of a connective tissue disease',
      'إصابة بمرض في النسيج الضام وفق تشخيص سابق',
    ),
    { relevantTo: rheumPaths },
  ),
  past(
    'connectiveDetails',
    L('Diagnosis and care', 'التشخيص والمتابعة'),
    L(
      'What were you told, when was it diagnosed and how has it been managed?',
      'وش قالوا لك عن المرض، ومتى تشخّص وكيف كانت متابعته وعلاجه؟',
    ),
    L('The reported diagnosis and follow-up were {}.', 'التشخيص والمتابعة بحسب الإفادة {}.'),
    { relevantTo: rheumPaths, ...text, when: is('connectiveHistory') },
  ),
  related(
    'connectiveTiming',
    L('Timing relative to past illness', 'التوقيت بالنسبة للمرض السابق'),
    L(
      'When did this episode start in relation to that illness or its treatment?',
      'متى بدأت هالأعراض بالنسبة لذاك المرض أو علاجه؟',
    ),
    L(
      'Timing relative to the reported connective tissue disease or its treatment was {}.',
      'توقيت الأعراض بالنسبة لمرض النسيج الضام المذكور أو علاجه {}.',
    ),
    { ...systemic, ...text, when: is('connectiveHistory') },
  ),
  related(
    'surfaceJoint',
    L('Joint symptoms', 'أعراض المفاصل'),
    L('Have any joints hurt or swollen around this time?', 'هالفترة، حسّيت بألم أو انتفاخ في أي مفصل؟'),
    L('joint pain or swelling around this episode', 'ألم أو تورّم في المفاصل في فترة هذه النوبة'),
    systemic,
  ),
  related(
    'surfaceJointDetail',
    L('Joint pattern and timing', 'نمط أعراض المفاصل وتوقيتها'),
    L(
      'Which joints and sides? What happened there, and when compared with the other changes?',
      'أي مفاصل وفي أي جهة؟ وش لاحظت فيها ومتى بالنسبة لباقي التغيّرات؟',
    ),
    L('Joint symptoms and timing were described as {}.', 'أعراض المفاصل وتوقيتها بحسب الإفادة {}.'),
    { ...systemic, ...text, when: is('surfaceJoint') },
  ),
  related(
    'surfaceOverlap',
    L('Mouth and skin timing', 'توقيت أعراض الفم والجلد'),
    L(
      'Were the mouth ulcers and skin changes present at the same time?',
      'قرح الفم وتغيّر الجلد كانوا موجودين بنفس الوقت؟',
    ),
    L('overlap of mouth ulcers and skin changes', 'تزامن قرح الفم وتغيّرات الجلد'),
    {
      ...both,
      priority: 'critical',
      when: { op: 'all', terms: [is('skinEpisode'), is('oralEpisode')] },
      ref: 'skinReaction',
    },
  ),
  related(
    'surfaceNose',
    L('Nasal sores', 'تقرّحات الأنف'),
    L('Have you noticed sores inside your nose this time?', 'هالمرّة، لاحظت تقرّحات داخل أنفك؟'),
    L('nasal sores during this episode', 'تقرّحات أنفية خلال هذه النوبة'),
    both,
  ),
  exposure(
    'surfaceDrug',
    L('Medicine near onset', 'دواء قرب بداية الأعراض'),
    L(
      'Had you started or changed a medicine shortly before this began, including creams or non-prescription products?',
      'قبل ما تبدأ المشكلة بفترة قصيرة، بديت دواء أو غيّرته؟ حتى لو كريم أو شي بدون وصفة؟',
    ),
    L(
      'a new or changed medicine shortly before onset',
      'بدء دواء أو تغييره قبل ظهور الأعراض بفترة قصيرة',
    ),
    { ...both, priority: 'critical' },
  ),
  exposure(
    'surfaceDrugDetail',
    L('Medicine and interval', 'الدواء والفاصل الزمني'),
    L(
      'Which medicine, what changed and how long afterwards did you notice symptoms?',
      'أي دواء، وش تغيّر وبعد كم لاحظت الأعراض؟',
    ),
    L(
      'The medicine change and interval were described as {}.',
      'التغيير الدوائي والفاصل الزمني بحسب الإفادة {}.',
    ),
    { ...both, ...text, when: is('surfaceDrug') },
  ),
  related(
    'surfaceCare',
    L('Earlier care this episode', 'الرعاية السابقة لهذه النوبة'),
    L(
      'Have you already had any assessment or tried anything for these symptoms?',
      'سبق راجعت أحد أو جرّبت شي لهالأعراض هالمرّة؟',
    ),
    L(
      'prior assessment or attempts to relieve this episode',
      'تقييم سابق أو محاولات لتخفيف أعراض هذه النوبة',
    ),
    { ...systemic, ref: 'skinHistory' },
  ),
  related(
    'surfaceCareDetail',
    L('Assessment and response', 'التقييم والاستجابة'),
    L(
      'What was checked, what were you told and what helped or made things worse?',
      'وش فحصوا، وش قالوا لك، وش اللي خفّف الأعراض أو زادها؟',
    ),
    L(
      'The account of prior assessment and response was {}.',
      'التقييم السابق والاستجابة بحسب الإفادة {}.',
    ),
    { ...systemic, ...text, ref: 'skinHistory', when: is('surfaceCare') },
  ),
  related(
    'surfaceImpact',
    L('Function and sleep', 'النشاط والنوم'),
    L(
      'How has this affected your usual activities and sleep?',
      'كيف أثّرت هالمشكلة على أمورك اليومية ونومك؟',
    ),
    L(
      'The impact on daily life and sleep was described as {}.',
      'الأثر في الحياة اليومية والنوم بحسب الإفادة {}.',
    ),
    { ...systemic, ...text, ref: 'skinHistory' },
  ),
  skin(
    'skinSites',
    L('Sites and spread', 'المواضع والانتشار'),
    L(
      'Where did the change first appear and where else did it occur? Were both sides affected alike?',
      'وين ظهر التغيّر أول شي ووين ظهر بعدين؟ كان متشابه في الجهتين؟',
    ),
    L(
      'Skin distribution and spread were described as {}.',
      'توزّع التغيّرات الجلدية وانتشارها بحسب الإفادة {}.',
    ),
    { ...text, when: possible('skinEpisode') },
  ),
  skin(
    'skinAppearance',
    L('Appearance compared with usual', 'المظهر مقارنة بالمعتاد'),
    L(
      'Compared with your usual skin, what did you notice about colour, shape, size and texture?',
      'مقارنة بلون جلدك وشكله المعتاد، وش لاحظت في اللون والشكل والحجم والملمس؟',
    ),
    L('The skin changes were described as {}.', 'وصف التغيّرات الجلدية بحسب الإفادة {}.'),
    { ...text, when: possible('skinEpisode') },
  ),
  skin(
    'skinEvolution',
    L('Evolution of individual areas', 'تطوّر كل موضع'),
    L(
      'How quickly did each area change? How long does it last and what remains afterwards?',
      'كل بقعة كيف تتغيّر وبأي سرعة؟ كم تقعد وش يبقى مكانها؟',
    ),
    L('Evolution of individual areas was described as {}.', 'تطوّر كل موضع بحسب الإفادة {}.'),
    { ...text, ...skinPresent },
  ),
  skin(
    'skinItch',
    L('Itch', 'الحكّة'),
    L('Has the affected skin been itchy?', 'حسّيت بحكّة في الجلد بالمكان اللي تغيّر؟'),
    L('itching in the affected skin', 'حكّة في الجلد المتأثّر'),
    skinPresent,
  ),
  skin(
    'skinItchDetail',
    L('Itch pattern', 'نمط الحكّة'),
    L(
      'When is the itch worst, what brings it on and what relieves it?',
      'متى تزيد الحكّة، وش يهيّجها ووش يخفّفها؟',
    ),
    L('Itch pattern and relief were described as {}.', 'نمط الحكّة وما يخفّفها بحسب الإفادة {}.'),
    { ...text, when: is('skinItch') },
  ),
  skin(
    'skinPain',
    L('Pain or tenderness', 'الألم أو الإيلام'),
    L('Has the affected skin hurt, even to light touch?', 'الجلد المتغيّر كان يوجعك ولو مع لمسة خفيفة؟'),
    L('pain or tenderness in the affected skin', 'ألم أو إيلام في الجلد المتأثّر'),
    skinPresent,
  ),
  skin(
    'skinPainDetail',
    L('Skin pain pattern', 'نمط ألم الجلد'),
    L(
      'Where was the pain, how did it feel and how severe was it? When was it worst?',
      'وين كان الألم، وش طبيعته وشدّته؟ ومتى كان أشدّ شي؟',
    ),
    L('Skin pain was described as {}.', 'وصف ألم الجلد بحسب الإفادة {}.'),
    { ...text, when: is('skinPain') },
  ),
  skin(
    'skinSun',
    L('Sun exposure', 'التعرّض للشمس'),
    L(
      'Did the skin changes appear or worsen after being in the sun?',
      'لاحظت إن التغيّر ظهر أو زاد بعد ما تعرّضت للشمس؟',
    ),
    L(
      'skin changes appearing or worsening after sun exposure',
      'ظهور التغيّرات الجلدية أو تفاقمها بعد التعرّض للشمس',
    ),
    { ...skinPresent, ref: 'rheumFeatures' },
  ),
  skin(
    'skinSunDetail',
    L('Exposed and covered areas', 'المناطق المكشوفة والمغطّاة'),
    L(
      'How soon afterwards? What did you notice on exposed skin and under clothing?',
      'بعد كم من التعرّض للشمس؟ وش لاحظت على الجلد المكشوف واللي تحت الملابس؟',
    ),
    L(
      'Timing and distribution after sun exposure were described as {}.',
      'التوقيت والتوزّع بعد التعرّض للشمس بحسب الإفادة {}.',
    ),
    { ...text, when: is('skinSun') },
  ),
  skin(
    'skinContact',
    L('Contact exposures', 'ملامسة مواد أو مستحضرات'),
    L(
      'Any new contact with products, jewellery or materials at home or work before this began?',
      'قبل ما تبدأ المشكلة، لامس جلدك مستحضر أو حُلي أو مادة جديدة في البيت أو الشغل؟',
    ),
    L('new skin contact exposures before onset', 'ملامسة الجلد لمواد جديدة قبل بدء الأعراض'),
  ),
  skin(
    'skinContactDetail',
    L('Products and timing', 'المواد والتوقيت'),
    L(
      'What touched the skin, where and how long before the changes?',
      'وش لامس الجلد ووين وقبل التغيّر بكم؟',
    ),
    L(
      'Contact sites and timing were described as {}.',
      'مواد التلامس ومواضعها وتوقيتها بحسب الإفادة {}.',
    ),
    { ...text, when: is('skinContact') },
  ),
  skin(
    'skinTight',
    L('Tight or thick skin', 'شدّ الجلد أو زيادة سماكته'),
    L(
      'Has any skin felt tighter or thicker than usual this time?',
      'هالمرّة، حسّيت إن جلدك بأي مكان مشدود أو أسمك من المعتاد؟',
    ),
    L(
      'skin feeling tighter or thicker than usual during this episode',
      'الإحساس بشدّ الجلد أو زيادة سماكته خلال هذه النوبة',
    ),
    { also: ['raynaud'], ref: 'skinTightness' },
  ),
  skin(
    'skinTightDetail',
    L('Sites and movement', 'المواضع والحركة'),
    L(
      'Where, and how has that affected using your fingers or opening your mouth?',
      'وين؟ وكيف أثّر على استخدام أصابعك أو فتح فمك؟',
    ),
    L(
      'Sites and effects of skin tightness were described as {}.',
      'مواضع شدّ الجلد وآثاره بحسب الإفادة {}.',
    ),
    { also: ['raynaud'], ...text, when: is('skinTight'), ref: 'skinTightness' },
  ),
  skin(
    'skinAppendages',
    L('Hair and nail changes', 'تغيّرات الشعر والأظافر'),
    L(
      'Have you noticed hair loss or changes in your nails around this time?',
      'هالفترة، لاحظت تساقط في الشعر أو تغيّر في الأظافر؟',
    ),
    L(
      'hair loss or nail changes around this episode',
      'تساقط الشعر أو تغيّرات الأظافر في فترة هذه النوبة',
    ),
  ),
  skin(
    'skinAppendageDetail',
    L('Pattern of hair or nail changes', 'نمط تغيّرات الشعر أو الأظافر'),
    L(
      'What changed, where and when compared with the skin problem?',
      'وش تغيّر ووين ومتى بالنسبة لمشكلة الجلد؟',
    ),
    L('Hair or nail changes were described as {}.', 'تغيّرات الشعر أو الأظافر بحسب الإفادة {}.'),
    { ...text, when: is('skinAppendages') },
  ),
  skin(
    'skinPrior',
    L('Similar changes before', 'تغيّرات سابقة مشابهة'),
    L('Have you had similar skin changes before?', 'سبق صار لك تغيّر في الجلد مثل هذا؟'),
    L('previous similar skin changes', 'تغيّرات جلدية سابقة مشابهة'),
  ),
  skin(
    'skinPriorDetail',
    L('Earlier pattern', 'النمط السابق'),
    L('When, how often and what happened between episodes?', 'متى وكم مرّة؟ وش كان يصير بين المرّات؟'),
    L('Prior skin episodes were described as {}.', 'النوبات الجلدية السابقة بحسب الإفادة {}.'),
    { ...text, when: is('skinPrior') },
  ),
  skin(
    'skinOralDetail',
    L('Mouth sores and timing', 'قرح الفم وتوقيتها'),
    L(
      'Where in your mouth were the ulcers? When did they appear and how have they changed?',
      'وين كانت القرح في فمك؟ متى ظهرت وكيف تغيّرت؟',
    ),
    L('Oral sites and course were described as {}.', 'مواضع قرح الفم ومسارها بحسب الإفادة {}.'),
    { ...text, when: is('oralEpisode'), ref: 'oralPattern' },
  ),
]

export const ulcerHistory = [
  oral(
    'oralSites',
    L('Ulcer sites', 'مواضع القرح'),
    L(
      'Where inside the mouth have you noticed sores, for example on the tongue, cheeks or roof of the mouth?',
      'وين داخل فمك لاحظت القرح، مثل اللسان أو داخل الخدّ أو سقف الفم؟',
    ),
    L('Mouth ulcer sites were described as {}.', 'مواضع قرح الفم بحسب الإفادة {}.'),
    { ...text, when: possible('oralEpisode') },
  ),
  oral(
    'oralAppearance',
    L('Number and appearance', 'العدد والمظهر'),
    L(
      'How many sores appeared together? How big were they and what did they look like?',
      'كم قرحة طلعت مع بعض؟ وش حجمها وشكلها؟',
    ),
    L(
      'The number, size and appearance of the sores were described as {}.',
      'عدد القرح وحجمها ومظهرها بحسب الإفادة {}.',
    ),
    { ...text, ...sore },
  ),
  oral(
    'oralPain',
    L('Pain in the sores', 'ألم القرح'),
    L('Have the ulcers themselves been painful?', 'القرح نفسها كانت توجعك؟'),
    L('pain in the mouth ulcers', 'ألم في قرح الفم'),
    sore,
  ),
  oral(
    'oralPainDetail',
    L('Pain and aggravating factors', 'طبيعة الألم وما يزيده'),
    L(
      'What did the pain feel like, how bad was it and what made it worse or better?',
      'وش طبيعة الألم وشدّته؟ وش يزيده ووش يخفّفه؟',
    ),
    L(
      'Ulcer pain and modifying factors were described as {}.',
      'ألم القرح وما يزيده أو يخفّفه بحسب الإفادة {}.',
    ),
    { ...text, when: is('oralPain') },
  ),
  oral(
    'oralCourse',
    L('Course of individual ulcers', 'مسار القرح'),
    L('How have individual sores changed during this episode?', 'هالمرّة، كيف تغيّرت كل قرحة مع الوقت؟'),
    L('During this episode, {}.', 'خلال هذه النوبة، {}.'),
    {
      ...sore,
      field: choice({
        same: L('the same mouth ulcer or ulcers remained', 'استمرّت قرحة الفم نفسها أو القرح ذاتها'),
        healed: L('all the mouth ulcers healed', 'التأمت قرح الفم كلّها'),
        more: L('new mouth ulcers appeared', 'ظهرت قرح فموية جديدة'),
      }),
    },
  ),
  oral(
    'oralLongest',
    L('Longest-lasting sore', 'أطول قرحة بقاءً'),
    L(
      'Where is the longest-lasting sore and how long has it been there without a break?',
      'وين القرحة اللي قعدت أطول فترة؟ وكم لها من غير ما تلتئم؟',
    ),
    L(
      'The site and continuous duration of the longest-lasting ulcer were described as {}.',
      'موضع أطول القرح بقاءً ومدّتها المتّصلة بحسب الإفادة {}.',
    ),
    {
      ...text,
      ref: 'oralPersistence',
      when: { op: 'any', terms: [is('oralPersistent'), is('oralCourse', 'same')] },
    },
  ),
  oral(
    'oralHealing',
    L('Healing and scars', 'الالتئام والندبات'),
    L(
      'How long did the ulcers take to heal? What, if anything, did they leave behind?',
      'كم أخذت القرح لين التأمت؟ بقى مكانها أي أثر؟',
    ),
    L('Healing and residual changes were described as {}.', 'الالتئام وأي آثار متبقية بحسب الإفادة {}.'),
    { ...text, when: is('oralCourse', 'healed') },
  ),
  oral(
    'oralIntervals',
    L('Intervals between new sores', 'الفترات بين ظهور القرح'),
    L(
      'Did the earlier ulcers heal fully before new ones appeared this time?',
      'هالمرّة، التأمت القرح القديمة تمامًا قبل ما تظهر الجديدة؟',
    ),
    L(
      'complete healing before new mouth ulcers appeared in this episode',
      'التئام القرح تمامًا قبل ظهور قرح فموية جديدة خلال هذه النوبة',
    ),
    { when: is('oralCourse', 'more') },
  ),
  oral(
    'oralPrior',
    L('Earlier episodes', 'نوبات سابقة'),
    L('Have you had mouth ulcers before this episode?', 'سبق طلعت لك قرح في الفم قبل هالمرّة؟'),
    L('previous episodes of mouth ulcers', 'نوبات سابقة من قرح الفم'),
  ),
  oral(
    'oralRecurrence',
    L('Frequency and recovery', 'التكرار والتعافي'),
    L(
      'When was the first time? How often have they returned and do they leave scars?',
      'متى طلعت أول مرّة؟ كل كم ترجع وهل تترك ندبات؟',
    ),
    L(
      'Prior frequency and recovery were described as {}.',
      'تكرار القرح سابقًا والتعافي منها بحسب الإفادة {}.',
    ),
    { ...text, when: is('oralPrior') },
  ),
  oral(
    'oralIntakeChange',
    L('Eating and drinking', 'الأكل والشرب'),
    L(
      'Have you eaten or drunk less than usual during this episode?',
      'هالمرّة، قلّ أكلك أو شربك عن المعتاد؟',
    ),
    L('reduced food or fluid intake during this episode', 'نقص تناول الطعام أو السوائل خلال هذه النوبة'),
    { ref: 'oralIntake' },
  ),
  oral(
    'oralIntakeDetail',
    L('Last food and drink', 'آخر طعام وشراب'),
    L(
      'What have you managed to eat and drink, how much and when was the last time?',
      'وش قدرت تاكل وتشرب وكم الكمية؟ ومتى كانت آخر مرّة؟',
    ),
    L('Recent oral intake was described as {}.', 'الطعام والسوائل المتناولة مؤخرًا بحسب الإفادة {}.'),
    { ...text, when: is('oralIntakeChange'), ref: 'oralIntake' },
  ),
  oral(
    'oralContact',
    L('Local injury or rubbing', 'إصابة موضعية أو احتكاك'),
    L(
      'Before this started, was there a bite, dental work or rubbing from a tooth or denture?',
      'قبل ما تبدأ المشكلة، عضّيت داخل فمك أو سويت علاج أسنان أو صار احتكاك من سنّ أو طقم؟',
    ),
    L(
      'local injury, dental work or rubbing before onset',
      'إصابة موضعية أو إجراء سنّي أو احتكاك قبل بدء الأعراض',
    ),
    { ref: 'oralHistory' },
  ),
  oral(
    'oralContactSite',
    L('Site and timing of contact', 'موضع الاحتكاك أو الإصابة وتوقيته'),
    L(
      'Where did that happen and when compared with the mouth symptoms?',
      'وين صار هالشي ومتى بالنسبة لأعراض الفم؟',
    ),
    L('The local event and timing were described as {}.', 'الحدث الموضعي وتوقيته بحسب الإفادة {}.'),
    { ...text, ref: 'oralHistory', when: is('oralContact') },
  ),
  oral(
    'oralSkinDetail',
    L('Skin sites and timing', 'مواضع تغيّر الجلد وتوقيته'),
    L(
      'What changed on the skin, where and when compared with the mouth symptoms?',
      'وش تغيّر في الجلد ووين ومتى بالنسبة لأعراض الفم؟',
    ),
    L('Skin changes and timing were described as {}.', 'تغيّرات الجلد وتوقيتها بحسب الإفادة {}.'),
    { ...text, when: is('skinEpisode'), ref: 'skinHistory' },
  ),
  oral(
    'otherSores',
    L('Other ulcers, if comfortable', 'قرح أخرى إن ناسبك السؤال'),
    L(
      'In private and only if comfortable answering, have you also had sores in the genital area?',
      'على انفراد، وإذا يناسبك تجاوب، سبق طلعت لك قرح في المنطقة التناسلية أيضًا؟',
    ),
    L('a history of genital sores', 'تاريخ قرح في المنطقة التناسلية'),
    { when: is('oralPrior'), ref: 'mucosalPattern' },
  ),
  oral(
    'otherSoreTiming',
    L('Timing, if comfortable', 'التوقيت إن ناسبك السؤال'),
    L(
      'Only if comfortable, when did they occur in relation to the mouth ulcers?',
      'إذا يناسبك تجاوب، متى ظهرت بالنسبة لقرح الفم؟',
    ),
    L(
      'Timing of the other sores relative to the oral ulcers was described as {}.',
      'توقيت القرح الأخرى بالنسبة لقرح الفم بحسب الإفادة {}.',
    ),
    { ...text, when: is('otherSores'), ref: 'mucosalPattern' },
  ),
]
