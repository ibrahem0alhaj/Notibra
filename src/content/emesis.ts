import { L, type Symptom } from '../domain/model.ts'
import {
  acuteInfectionPaths,
  spellPaths,
  perceptionPaths,
  nodeSweatPaths,
  fatiguePallorPaths,
  haemPaths,
  musclePaths,
  weightPaths,
  metabolicPaths,
  waterPaths,
  urinaryPaths,
  dizzyPaths,
  upperPaths,
  swallowPaths,
  transitPaths,
  bowelPaths,
  stoolPaths,
  emesisPaths,
} from './catalog.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const urgent = group('urgent', 'vomitNhs', 'critical', 'vomiting')
const nausea = group('digestive', 'emesisReview', 'important', 'nausea')
const vomiting = group('digestive', 'emesis', 'important', 'vomiting')
const intake = group('intake', 'fluidLoss', 'important', 'vomiting')
const related = group('associated', 'emesis', 'important', 'vomiting')
const exposure = group('exposures', 'emesis', 'important', 'vomiting')
const also: Symptom[] = ['nausea']
const both = { also }
const withBleeding: Symptom[] = [...also, 'haematemesis']
const withStool: Symptom[] = [...also, ...stoolPaths, ...transitPaths]
const withBowel: Symptom[] = [...withBleeding, ...bowelPaths]
const withLoose: Symptom[] = [...also, 'diarrhoea', ...transitPaths]
const detail = { also, field: free }
const vomitingPath: Symptom[] = ['vomiting']
const withNausea = { also: vomitingPath, when: is('giNausea') }
const withVomiting = { also, when: is('giVomit') }

// Direct danger questions remain available even if the event is poorly recalled or disputed.
export const emesisChecks = [
  urgent(
    'giAlertness',
    L('New confusion or hard to wake', 'تشوّش جديد أو صعوبة الإيقاظ'),
    L(
      'During this episode, has there been new confusion or difficulty waking up?',
      'خلال هالنوبة، صار فيه تشوّش جديد أو صعوبة في الإيقاظ؟',
    ),
    L(
      'new confusion or difficulty waking during this episode',
      'تشوّش جديد أو صعوبة في الإيقاظ خلال النوبة',
    ),
    {
      also: [
        ...withBowel,
        'jaundice',
        'abdomen',
        ...urinaryPaths,
        ...weightPaths,
        ...waterPaths,
        ...haemPaths,
        ...fatiguePallorPaths,
        'recurrentInfections',
        ...acuteInfectionPaths,
      ],
    },
  ),
  urgent(
    'giBreathing',
    L('Breathing changes now', 'تغيّر التنفس الآن'),
    L(
      'Is breathing very difficult, fast or shallow right now?',
      'هل التنفس الآن صعب جدًا أو سريع أو سطحي؟',
    ),
    L(
      'severe breathing difficulty or rapid or shallow breathing now',
      'صعوبة شديدة في التنفس أو تنفس سريع أو سطحي الآن',
    ),
    {
      also: [
        ...withBowel,
        'jaundice',
        'abdomen',
        ...urinaryPaths,
        ...weightPaths,
        ...waterPaths,
        ...haemPaths,
        ...fatiguePallorPaths,
        'recurrentInfections',
        ...acuteInfectionPaths,
      ],
    },
  ),
]
export const emesisSafety = [
  urgent(
    'greenVomit',
    L('Green vomit', 'قيء أخضر'),
    L(
      'Has any vomit looked green during this episode?',
      'هل كان لون القيء أخضر في أي مرة خلال هالنوبة؟',
    ),
    L('green vomit during this episode', 'قيء أخضر خلال النوبة'),
    { also: withLoose },
  ),
  urgent(
    'cannotRetain',
    L('Unable to keep fluids down', 'تعذّر الاحتفاظ بالسوائل'),
    L(
      'Are you unable to keep down any fluids, even small sips?',
      'هل كل ما تشرب ترجع السوائل حتى لو كانت رشفات صغيرة؟',
    ),
    L('inability to keep even small sips down', 'تعذّر الاحتفاظ حتى برشفات صغيرة من السوائل'),
    { also: ['foodWaterExposure', ...withLoose, ...waterPaths] },
  ),
  urgent(
    'bloodyLoose',
    L('Blood with diarrhoea', 'دم مع الإسهال'),
    L('Have you noticed blood with diarrhoea during this illness?', 'لاحظت دم مع الإسهال خلال هالفترة؟'),
    L('blood with diarrhoea', 'دم مع الإسهال'),
    { also: ['foodWaterExposure', ...also, ...bowelPaths] },
  ),
  urgent(
    'lessUrine',
    L('Less urine than usual', 'نقص البول عن المعتاد'),
    L(
      'Are you passing less urine than usual, or none at all?',
      'هل كمية البول أقل من عادتك أو انقطع البول تمامًا؟',
    ),
    L('reduced or absent urine output', 'قلّة البول أو انقطاعه'),
    { also: [...withBowel, ...urinaryPaths, ...waterPaths, ...musclePaths], ref: 'fluidLoss' },
  ),
  urgent(
    'standingDizzy',
    L('Persistent dizziness on standing', 'دوخة مستمرة عند الوقوف'),
    L('When you stand up, do you get dizzy and stay dizzy?', 'إذا وقفت، تجيك دوخة وتستمر معك؟'),
    L('persistent dizziness on standing', 'استمرار الدوخة عند الوقوف'),
    { also: [...withLoose, ...waterPaths], ref: 'fluidLoss' },
  ),
  urgent(
    'giChest',
    L('Chest symptoms this episode', 'أعراض الصدر خلال النوبة'),
    L(
      'Have you had any pain, pressure or tightness in your chest during this episode?',
      'خلال هالنوبة حسّيت بأي ألم أو ضغط أو ضيق في صدرك؟',
    ),
    L('chest pain, pressure or tightness during this episode', 'ألم أو ضغط أو ضيق في الصدر خلال النوبة'),
    { also: [...also, ...upperPaths, 'abdomen'], ref: 'acute' },
  ),
  urgent(
    'giHeadache',
    L('Headache this episode', 'صداع خلال النوبة'),
    L('Have you had a headache during this episode?', 'جاك صداع خلال هالنوبة؟'),
    L('headache during this episode', 'صداع خلال النوبة'),
    { also: [...also, ...dizzyPaths], ref: 'emesis' },
  ),
  urgent(
    'giHeadTiming',
    L('Headache onset and severity', 'بداية الصداع وشدته'),
    L(
      'How quickly did it start, how severe was it and did light hurt your eyes?',
      'بأي سرعة بدأ الصداع وكم كانت شدته؟ وهل الضوء آلم عيونك؟',
    ),
    L(
      'Headache onset, severity and response to light were described as {}.',
      'وصف بداية الصداع وشدته وتأثير الضوء {}.',
    ),
    { also: [...also, ...dizzyPaths], field: free, when: is('giHeadache') },
  ),
  urgent(
    'giStiffNeck',
    L('Stiff neck', 'تيبّس الرقبة'),
    L('Has your neck felt stiff during this illness?', 'حسّيت بتيبّس في رقبتك خلال هالفترة؟'),
    L('neck stiffness during this illness', 'تيبّس الرقبة خلال هذه الفترة'),
    { also, ref: 'emesis' },
  ),
  urgent(
    'vomitAfterInjury',
    L('Vomiting after head injury', 'قيء بعد إصابة الرأس'),
    L(
      'Have you vomited during this episode after a recent head injury?',
      'خلال هالنوبة، هل استفرغت بعد إصابة حديثة في الرأس؟',
    ),
    L('vomiting after a recent head injury', 'قيء بعد إصابة حديثة في الرأس'),
    { also, ref: 'headInjury' },
  ),
  urgent(
    'injuryCourse',
    L('Injury and symptom timing', 'توقيت الإصابة والأعراض'),
    L('When did you hurt your head and what happened afterwards?', 'متى أصبت في رأسك ووش صار بعدها؟'),
    L('The head injury and subsequent symptoms were described as {}.', 'وصف إصابة الرأس وما تلاها {}.'),
    { ...detail, when: is('vomitAfterInjury'), ref: 'headInjury' },
  ),
  urgent(
    'abdNow',
    L('Abdominal pain now', 'ألم البطن الآن'),
    L('Do you have any abdominal pain right now?', 'هل عندك أي ألم في البطن الآن؟'),
    L('abdominal pain now', 'ألم في البطن الآن'),
    { also: [...withBowel, 'abdomen', 'jaundice'], ref: 'abdomen', priority: 'important' },
  ),
]

export const emesisHistory = [
  nausea(
    'giNausea',
    L('Urge to vomit', 'الرغبة في القيء'),
    L(
      'Have you felt sick to your stomach, as if you might throw up, during this episode?',
      'خلال هالنوبة، حسّيت بغثيان كأنك بتستفرغ؟',
    ),
    L('nausea during this episode', 'غثيان خلال النوبة'),
    { also: [...vomitingPath, 'jaundice', 'abdomen', ...dizzyPaths, ...urinaryPaths] },
  ),
  nausea(
    'nauseaPattern',
    L('Pattern of nausea', 'نمط الغثيان'),
    L('How has the feeling of nausea come and gone?', 'كيف يجيك الغثيان ويروح؟'),
    L('The reported pattern of nausea was {}.', 'نمط الغثيان حسب الإفادة {}.'),
    {
      ...withNausea,
      field: choice({
        continuous: L('continuous', 'مستمر'),
        spells: L('in spells', 'على نوبات'),
        once: L('a single spell', 'نوبة واحدة'),
        variable: L('variable or hard to describe', 'متغيّر أو يصعب وصفه'),
      }),
    },
  ),
  nausea(
    'nauseaSpells',
    L('Frequency and length of spells', 'تكرار النوبات ومدتها'),
    L(
      'How often does the nausea come and how long does each spell last?',
      'كم مرة يجيك الغثيان وكم تستمر كل نوبة؟',
    ),
    L(
      'Frequency and duration of nausea spells were described as {}.',
      'وصف تكرار نوبات الغثيان ومدّتها {}.',
    ),
    { also: vomitingPath, field: free, when: is('nauseaPattern', 'spells') },
  ),
  nausea(
    'nauseaImpact',
    L('Effect of nausea', 'تأثير الغثيان'),
    L(
      'How strong is the nausea? How has it affected eating or daily activities?',
      'وش شدة الغثيان؟ وكيف أثّر على أكلك أو نشاطك اليومي؟',
    ),
    L('Nausea severity and impact were described as {}.', 'وصف شدة الغثيان وتأثيره {}.'),
    { ...withNausea, field: free },
  ),
  nausea(
    'nauseaRelief',
    L('What changes the nausea', 'ما يزيد الغثيان أو يخفّفه'),
    L(
      'What makes the nausea worse or better, including anything already tried?',
      'وش يزيد الغثيان أو يخففه؟ وهل جرّبت شيء أثّر عليه؟',
    ),
    L('The account of factors affecting nausea was {}.', 'الإفادة عن العوامل المؤثرة في الغثيان {}.'),
    { when: is('giNausea'), field: free },
  ),
  nausea(
    'nauseaFood',
    L('Nausea before eating', 'الغثيان قبل الأكل'),
    L(
      'Does the sight or thought of food bring on the nausea before you eat?',
      'هل يجيك الغثيان من شوفة الأكل أو التفكير فيه قبل ما تأكل؟',
    ),
    L('nausea at the sight or thought of food', 'غثيان عند رؤية الطعام أو التفكير فيه'),
    { when: is('giNausea'), ref: 'emesis' },
  ),
  nausea(
    'nauseaFoodDetail',
    L('Food triggers', 'ما يثير الغثيان من الطعام'),
    L(
      'Which foods, and does the feeling change once you start eating?',
      'أي أطعمة؟ وهل يتغيّر الإحساس إذا بدأت تأكل؟',
    ),
    L(
      'Food triggers and the course with eating were described as {}.',
      'وصف الأطعمة المثيرة للغثيان وتغيّره مع الأكل {}.',
    ),
    { when: is('nauseaFood'), field: free },
  ),
  nausea(
    'nauseaWithoutEmesis',
    L('Nausea without vomiting', 'غثيان دون قيء'),
    L(
      'Have you had spells of nausea that passed without vomiting?',
      'صار لك غثيان وراح بدون ما تستفرغ؟',
    ),
    L('nausea that passed without vomiting', 'غثيان زال دون قيء'),
    { when: is('giNausea'), ref: 'emesis' },
  ),
  vomiting(
    'dryHeaves',
    L('Retching without output', 'محاولة القيء دون خروج شيء'),
    L(
      'Have you had heaving contractions like trying to vomit but with nothing coming out?',
      'صارت لك تقلّصات كأنك بتستفرغ لكن ما طلع شيء؟',
    ),
    L('retching without bringing anything up', 'محاولات قيء دون خروج شيء'),
    { also: withBleeding, ref: 'retch' },
  ),
  vomiting(
    'heaveTiming',
    L('Timing of dry heaves', 'توقيت محاولات القيء'),
    L(
      'When and how often did that happen, and what happened next?',
      'متى وكم مرة صارت هالتقلّصات ووش صار بعدها؟',
    ),
    L(
      'The sequence and frequency of dry heaves were described as {}.',
      'وصف تسلسل محاولات القيء وتكرارها {}.',
    ),
    { field: free, also: withBleeding, ref: 'retch', when: is('dryHeaves') },
  ),
  vomiting(
    'regurgitation',
    L('Effortless return of food or liquid', 'رجوع الطعام أو السوائل دون جهد'),
    L(
      'Has food or liquid come back into your mouth without heaving or straining?',
      'رجع الأكل أو السائل لفمك بسهولة، بدون تقلّصات أو جهد؟',
    ),
    L('effortless return of food or liquid to the mouth', 'رجوع طعام أو سائل إلى الفم دون جهد'),
    { also: [...also, ...upperPaths] },
  ),
  vomiting(
    'returnDetail',
    L('What returned and when', 'ما رجع إلى الفم وتوقيته'),
    L(
      'What came back up, how long after eating, and was there nausea?',
      'وش رجع لفمك وبعد كم من الأكل؟ وهل كان معه غثيان؟',
    ),
    L('Effortless return of material was described as {}.', 'وصف رجوع المحتوى دون جهد {}.'),
    { field: free, also: [...also, ...upperPaths], when: is('regurgitation') },
  ),
  vomiting(
    'giVomit',
    L('Vomiting this episode', 'القيء خلال النوبة'),
    L(
      'During this episode, have you vomited, with stomach contents coming out forcefully?',
      'خلال هالنوبة، هل استفرغت فعلًا وطلع محتوى المعدة بقوة؟',
    ),
    L('vomiting during this episode', 'قيء خلال النوبة'),
    {
      also: [
        'foodWaterExposure',
        ...withBowel,
        'jaundice',
        ...dizzyPaths,
        ...urinaryPaths,
        ...waterPaths,
        'weightLoss',
      ],
    },
  ),
  vomiting(
    'emesisDescription',
    L('Account of possible vomiting', 'وصف ما قد يكون قيئًا'),
    L(
      'What happened, in your own words? What did you notice about the effort or what came up?',
      'وش صار بكلامك أنت؟ وش لاحظت عن الجهد أو الشيء اللي طلع؟',
    ),
    L('The event in question was described as {}.', 'وصف ما حدث حسب الإفادة {}.'),
    { field: free, also: withBleeding, when: possible('giVomit') },
  ),
  vomiting(
    'vomitFrequency',
    L('Frequency and last vomit', 'عدد مرات القيء وآخر مرة'),
    L(
      'Roughly how many times did you vomit, over what period, and when was the last time?',
      'تقريبًا كم مرة استفرغت وخلال كم من الوقت؟ ومتى آخر مرة؟',
    ),
    L(
      'Reported vomiting frequency, interval and last occurrence were {}.',
      'الإفادة عن تكرار القيء والفترة وآخر مرة {}.',
    ),
    { when: is('giVomit'), also: ['foodWaterExposure', ...withLoose, 'jaundice'], field: free },
  ),
  vomiting(
    'prolongedVomit',
    L('Vomiting over two days', 'قيء لأكثر من يومين'),
    L('Has the vomiting lasted more than two days?', 'هل استمر القيء أكثر من يومين؟'),
    L('vomiting lasting more than two days', 'استمرار القيء لأكثر من يومين'),
    { ...withVomiting, ref: 'vomitNhs' },
  ),
  vomiting(
    'vomitContents',
    L('Appearance and contents', 'شكل القيء ومحتواه'),
    L(
      'What did the vomit look like each time, including colour, fluid and any recognisable food?',
      'كيف كان شكل القيء كل مرة من ناحية اللون والسوائل وبقايا الأكل اللي تقدر تميّزها؟',
    ),
    L('Vomit contents and appearance were described as {}.', 'وصف محتوى القيء ومظهره {}.'),
    { ...withVomiting, field: free },
  ),
  vomiting(
    'vomitAmount',
    L('Amount lost each time', 'الكمية في كل مرة'),
    L(
      'How much came up each time, as best you can tell without guessing?',
      'كم كانت الكمية كل مرة على قدر اللي تقدر تحدده دون تخمين؟',
    ),
    L('The estimated amount vomited each time was {}.', 'الكمية التقديرية للقيء في كل مرة {}.'),
    { when: is('giVomit'), also: withLoose, field: free, ref: 'fluidLoss' },
  ),
  vomiting(
    'vomitPrelude',
    L('Just before vomiting', 'قبل القيء مباشرة'),
    L(
      'What, if anything, did you feel just before vomiting, such as nausea, heaving or pain?',
      'وش حسّيت قبل القيء مباشرة، مثل غثيان أو تقلّصات أو ألم، إن وجد؟',
    ),
    L('The account immediately before vomiting was {}.', 'وصف ما سبق القيء مباشرة {}.'),
    { when: is('giVomit'), field: free, ref: 'emesisReview' },
  ),
  vomiting(
    'vomitFood',
    L('Food still recognisable', 'بقايا طعام يمكن تمييزها'),
    L('Could you recognise food in the vomit?', 'قدرت تميّز بقايا الأكل في القيء؟'),
    L('recognisable food in vomit', 'بقايا طعام يمكن تمييزها في القيء'),
    { when: is('giVomit'), ref: 'emesisHistory' },
  ),
  vomiting(
    'vomitMealGap',
    L('Interval since that food', 'الوقت منذ تناول ذلك الطعام'),
    L(
      'How long before vomiting had you eaten that food, as far as you can tell?',
      'كم كان بين أكل هالطعام والقيء على قدر ما تذكر؟',
    ),
    L(
      'The reported interval between that food and vomiting was {}.',
      'الفترة المذكورة بين تناول ذلك الطعام والقيء {}.',
    ),
    { when: is('vomitFood'), field: free },
  ),
  vomiting(
    'vomitRecovery',
    L('Between bouts of vomiting', 'بين مرات القيء'),
    L(
      'What changed after vomiting and how did you feel between bouts, if it happened again?',
      'وش تغيّر بعد الاستفراغ؟ وإذا تكرر، كيف كان شعورك بين المرات؟',
    ),
    L('The course after vomiting was described as {}.', 'وصف الأعراض بعد القيء {}.'),
    { when: is('giVomit'), field: free, ref: 'emesisReview' },
  ),
  vomiting(
    'giOnset',
    L('First symptom and evolution', 'أول عرض وتطوره'),
    L(
      'What began first, when and how quickly? What has changed since?',
      'وش بدأ أول ومتى وبأي سرعة؟ ووش تغيّر من وقتها؟',
    ),
    L('The onset and course were described as {}.', 'وصف بداية الأعراض ومسارها {}.'),
    detail,
  ),
  vomiting(
    'mealTiming',
    L('Timing in relation to meals', 'العلاقة بالوجبات'),
    L(
      'When do symptoms occur relative to meals, drinks or an empty stomach?',
      'متى تجيك الأعراض بالنسبة للأكل أو الشرب أو لما تكون معدتك فاضية؟',
    ),
    L('Timing in relation to meals was described as {}.', 'وصف التوقيت بالنسبة للوجبات {}.'),
    { ...detail, ref: 'emesisHistory' },
  ),
  vomiting(
    'giPrior',
    L('Similar episodes before', 'نوبات مشابهة سابقًا'),
    L('Has anything like this happened before this episode?', 'صار لك شيء مشابه قبل هالنوبة؟'),
    L('previous similar episodes', 'نوبات سابقة مشابهة'),
    both,
  ),
  vomiting(
    'giPriorCourse',
    L('Prior pattern and care', 'النمط السابق والرعاية السابقة'),
    L(
      'How often, how were you between episodes and what assessments or treatments did you have? What changed?',
      'كم تكررت وكيف كنت بين النوبات؟ وش الفحوصات أو العلاجات اللي صارت وقتها ووش تغيّر؟',
    ),
    L(
      'The account of prior episodes, assessment and response was {}.',
      'الإفادة عن النوبات السابقة والتقييم والاستجابة {}.',
    ),
    { ...detail, when: is('giPrior') },
  ),
  intake(
    'retentionTime',
    L('Time without retaining fluids', 'مدة تعذّر الاحتفاظ بالسوائل'),
    L(
      'How long has this lasted and when did you last keep a drink down?',
      'من متى وأنت كذا؟ ومتى آخر مرة شربت وما استفرغت بعدها؟',
    ),
    L('The period without retaining fluids was described as {}.', 'وصف فترة تعذّر الاحتفاظ بالسوائل {}.'),
    { field: free, also: ['foodWaterExposure', ...withLoose], when: is('cannotRetain') },
  ),
  intake(
    'fluidIntake',
    L('Drinks and food retained', 'ما بقي من الشراب والطعام'),
    L(
      'Since this began, what and roughly how much have you eaten or drunk and kept down compared with usual?',
      'من بداية الأعراض، وش أكلت وشربت وكم تقريبًا بقي في معدتك مقارنة بالمعتاد؟',
    ),
    L(
      'Reported food and fluid intake and retention were {}.',
      'الإفادة عن تناول الطعام والسوائل وما بقي منهما {}.',
    ),
    { field: free, also: withLoose },
  ),
  intake(
    'lastUrine',
    L('Last urine and appearance', 'آخر تبول ومظهر البول'),
    L(
      'When did you last pass urine and what was its colour and approximate amount?',
      'متى آخر مرة تبولت؟ وش كان لون البول وكميته تقريبًا؟',
    ),
    L('Last urination was described as {}.', 'وصف آخر تبول {}.'),
    { field: free, also: [...withLoose, ...urinaryPaths], ref: 'emesisHistory' },
  ),
  intake(
    'giThirst',
    L('Thirst or dry mouth', 'عطش أو جفاف الفم'),
    L(
      'Have you noticed more thirst than usual or a dry mouth?',
      'لاحظت عطش أكثر من العادة أو جفاف في الفم؟',
    ),
    L('increased thirst or a dry mouth', 'زيادة العطش أو جفاف الفم'),
    { also: withLoose },
  ),
  intake(
    'giLoose',
    L('Diarrhoea', 'إسهال'),
    L('Have you had diarrhoea during this episode?', 'صار عندك إسهال خلال هالنوبة؟'),
    L('diarrhoea during this episode', 'إسهال خلال النوبة'),
    { also: ['foodWaterExposure', ...withStool, 'nightSweats'] },
  ),
  intake(
    'giLooseCourse',
    L('Stool losses', 'الفقد مع الإسهال'),
    L('When did it begin, how often and how much each time?', 'متى بدأ وكم مرة وكم الكمية في كل مرة؟'),
    L(
      'The timing and extent of diarrhoea were described as {}.',
      'وصف توقيت الإسهال وكميته وتكراره {}.',
    ),
    { field: free, also: ['foodWaterExposure', ...withStool, 'nightSweats'], when: is('giLoose') },
  ),
  intake(
    'giBowel',
    L('Last stool and gas', 'آخر تبرز وخروج الغازات'),
    L(
      'When did you last pass stool? When did you last pass gas?',
      'متى آخر مرة تبرزت؟ ومتى آخر مرة طلعت غازات؟',
    ),
    L('The last passage of stool and gas was described as {}.', 'وصف توقيت آخر تبرز وخروج الغازات {}.'),
    { ...detail, ref: 'emesis' },
  ),
  related(
    'giPain',
    L('Abdominal pain this episode', 'ألم البطن خلال النوبة'),
    L(
      'Have you had any pain in your abdomen at any time during this episode, including now?',
      'حسّيت بأي ألم في بطنك في أي وقت من هالنوبة، بما فيه الآن؟',
    ),
    L('abdominal pain during this episode', 'ألم في البطن خلال النوبة'),
    { also: [...withBowel, 'jaundice', ...metabolicPaths] },
  ),
  related(
    'giPainTiming',
    L('Pain and digestive symptoms', 'الألم وأعراض الجهاز الهضمي'),
    L(
      'Where was the pain, and how did its onset and course compare with the other symptoms?',
      'وين كان الألم؟ وكيف كان توقيت بدايته وتطوّره بالنسبة لباقي الأعراض؟',
    ),
    L(
      'Abdominal pain location and sequence were described as {}.',
      'وصف موضع ألم البطن وتسلسل الأعراض {}.',
    ),
    { field: free, also: [...withBowel, 'jaundice'], ref: 'abdomen', when: is('giPain') },
  ),
  related(
    'giSpinning',
    L('Spinning sensation', 'إحساس بالدوران'),
    L(
      'Have you felt as if you or your surroundings were spinning?',
      'حسّيت إنك تدور أو إن المكان يدور حولك؟',
    ),
    L('a spinning sensation', 'إحساس بالدوران'),
    both,
  ),
  related(
    'giFever',
    L('Fever this episode', 'حمّى خلال النوبة'),
    L('Have you felt feverish during this episode?', 'حسّيت بحرارة خلال هالنوبة؟'),
    L('feeling feverish during this episode', 'إحساس بالحمّى خلال النوبة'),
    {
      also: [
        ...also,
        ...bowelPaths,
        ...swallowPaths,
        'jaundice',
        'abdomen',
        ...dizzyPaths,
        ...urinaryPaths,
        ...haemPaths,
        ...fatiguePallorPaths,
        'recurrentInfections',
        ...spellPaths,
        ...nodeSweatPaths,
        ...perceptionPaths,
        'behaviourChange',
        'weightLoss',
      ],
      ref: 'emesisHistory',
    },
  ),
  exposure(
    'giMeal',
    L('Food and others affected', 'الطعام ومرض آخرين'),
    L(
      'What had you eaten recently, and did anyone sharing a meal develop similar symptoms?',
      'وش أكلت مؤخرًا؟ وهل أحد شاركك الوجبة وجاته أعراض مشابهة؟',
    ),
    L('The recent food and shared meal history was {}.', 'الإفادة عن الطعام مؤخرًا ومشاركة الوجبات {}.'),
    { ...detail, ref: 'emesisHistory' },
  ),
  exposure(
    'giTravel',
    L('Travel and motion', 'السفر والحركة'),
    L(
      'Any recent travel or link to motion, such as riding in a car or boat?',
      'سافرت مؤخرًا؟ أو لاحظت علاقة بالحركة مثل ركوب السيارة أو القارب؟',
    ),
    L('The account of travel and motion was {}.', 'الإفادة عن السفر والحركة {}.'),
    { ...detail, ref: 'emesisHistory' },
  ),
  exposure(
    'giDrugTiming',
    L('Recent medicines and substances', 'الأدوية والمواد مؤخرًا'),
    L(
      'In private, if comfortable, what medicines, supplements or other substances did you use around onset? Any changes or recent cancer treatment?',
      'على انفراد وإذا يناسبك، وش استخدمت من أدوية أو مكمّلات أو مواد أخرى حول بداية الأعراض؟ هل فيه تغيير أو علاج حديث للأورام؟',
    ),
    L(
      'Reported exposures and treatment timing around onset were {}.',
      'الإفادة عن التعرّضات وتوقيت العلاج حول بداية الأعراض {}.',
    ),
    {
      field: free,
      also: [...withLoose, ...upperPaths, 'jaundice', 'abdomen', ...nodeSweatPaths, ...spellPaths],
    },
  ),
  group('history', 'emesis')(
    'giOperation',
    L('Past abdominal surgery', 'جراحة سابقة في البطن'),
    L('Have you ever had an operation on your abdomen?', 'سبق أجريت عملية في البطن؟'),
    L('prior abdominal surgery', 'جراحة سابقة في البطن'),
    { relevantTo: [...emesisPaths, 'abdomen', 'jaundice', 'diarrhoea', ...transitPaths] },
  ),
  group('history', 'emesis')(
    'giOperationDetails',
    L('Abdominal procedures and dates', 'عمليات البطن وتواريخها'),
    L('What operation or operations and roughly when?', 'وش كانت العمليات ومتى تقريبًا؟'),
    L('The abdominal operation history was described as {}.', 'وصف تاريخ عمليات البطن {}.'),
    {
      field: free,
      when: is('giOperation'),
      relevantTo: [...emesisPaths, 'abdomen', 'jaundice', 'diarrhoea', ...transitPaths],
    },
  ),
]
