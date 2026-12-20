import { L, type Question } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { acuteInfectionPaths, waterPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'metabolicDanger', 'critical', 'polydipsia')
const output = group('urinary', 'outputHistory', 'important', 'polyuria')
const intake = group('intake', 'thirstHistory', 'important', 'polydipsia')
const associated = group('associated', 'diabetesSaudi', 'important', 'polydipsia')
const past = group('history', 'waterBalance')
const background = group('family', 'outputHistory')
const other = ['polyuria'] satisfies Question['also']
const overlap = { also: ['polyuria', 'weightLoss', 'urinaryFrequency'] } satisfies Pick<Question, 'also'>
const both = { also: ['polydipsia'] } satisfies Pick<Question, 'also'>
const text = { field: free }
const increased = { ...both, when: is('voidDailyAmount', 'more') }
const thirsty = { also: other, when: is('excessThirst') }

// Each complaint can elicit the associated symptom directly. Neither complaint selection
// nor a count, a per-void amount, or a free-text estimate confirms increased daily output.
export const waterChecks = [
  check(
    'excessThirst',
    L('Unusual thirst', 'عطش غير معتاد'),
    L(
      'During this episode, have you felt much thirstier than usual?',
      'هالفترة، حسّيت بعطش أكثر بكثير من عادتك؟',
    ),
    L('markedly increased thirst during this episode', 'زيادة ملحوظة في العطش خلال هذه النوبة'),
    { ...overlap, ref: 'thirstHistory' },
  ),
  check(
    'deepBreathing',
    L('Unusually deep breathing now', 'تنفّس عميق غير معتاد الآن'),
    L('Are you breathing more deeply than usual right now?', 'تحس إن نفَسك أعمق من عادتك الحين؟'),
    L('unusually deep breathing now', 'تنفّس أعمق من المعتاد حاليًا'),
    overlap,
  ),
  check(
    'fruityBreath',
    L('Fruity breath', 'رائحة فاكهة في النفَس'),
    L(
      'Have you or others noticed a sweet, fruity smell on your breath this time?',
      'لاحظت أنت أو أحد حولك إن رائحة نفَسك هالمرّة حلوة مثل الفاكهة؟',
    ),
    L('a fruity smell on the breath during this episode', 'رائحة تشبه الفاكهة في النفَس خلال النوبة'),
    overlap,
  ),
  check(
    'rapidDecline',
    L('Rapid worsening', 'تدهور سريع'),
    L('Are your symptoms getting worse quickly now?', 'الأعراض قاعدة تزيد بسرعة الحين؟'),
    L('rapid worsening of symptoms now', 'تفاقم الأعراض بسرعة حاليًا'),
    { also: [...overlap.also, 'recurrentInfections', ...acuteInfectionPaths], ref: 'diabetesUrgency' },
  ),
  check(
    'unusualSleepiness',
    L('Unusual sleepiness now', 'نعاس غير معتاد الآن'),
    L('Are you much sleepier than usual right now?', 'تحس بنعاس أكثر بكثير من المعتاد الحين؟'),
    L('unusual sleepiness now', 'نعاس غير معتاد حاليًا'),
    overlap,
  ),
]

export const waterHistory = [
  output(
    'waterStart',
    L('First symptom and onset', 'العَرَض الأول وبدايته'),
    L(
      'When did you first notice anything different this time?',
      'متى بدأت تلاحظ إن فيه شي مختلف هالمرّة؟',
    ),
    L('Symptoms first appeared {}.', 'بدأت الأعراض {}.'),
    { ...both, ...text },
  ),
  output(
    'waterCourse',
    L('Sequence and course', 'التسلسل والمسار'),
    L(
      'What came first? How did thirst, drinking and urination compare over time, and what is still happening?',
      'وش لاحظت أول شي؟ وكيف تغيّر عطشك وشربك وتبوّلك مع الوقت؟ وش باقي منها للحين؟',
    ),
    L('The sequence and course were described as {}.', 'وُصف تسلسل الأعراض ومسارها كما يلي {}.'),
    { ...both, ...text },
  ),
  output(
    'outputAbrupt',
    L('Sudden increase in output', 'زيادة مفاجئة في كمية البول'),
    L(
      'Did the increase in your total urine amount start suddenly?',
      'الزيادة في مجموع كمية البول، بدأت فجأة؟',
    ),
    L('abrupt onset of the increase in total urine output', 'زيادة مفاجئة في إجمالي كمية البول'),
    { ...increased, priority: 'critical' },
  ),
  output(
    'outputContext',
    L('Events around onset', 'أحداث وقت البداية'),
    L(
      'What happened around that time, such as an illness, hospital stay, IV fluids or relief of a urinary blockage?',
      'وش صار وقتها، مثل مرض أو تنويم أو سوائل بالوريد أو زوال انسداد في مجرى البول؟',
    ),
    L(
      'Events around the increase in urine volume were {}.',
      'الأحداث وقت زيادة كمية البول حسب الإفادة {}.',
    ),
    { ...increased, ...text },
  ),
  output(
    'outputColour',
    L('Colour of the urine', 'لون البول'),
    L('What colour was the urine? How did that compare with usual?', 'وش كان لون البول مقارنة بعادتك؟'),
    L(
      'Urine colour compared with usual was described as {}.',
      'وُصف لون البول مقارنة بالمعتاد كما يلي {}.',
    ),
    { ...both, ...text, ref: 'waterBalance' },
  ),
  output(
    'outputDistribution',
    L('Day and night volumes', 'كمية البول نهارًا وليلًا'),
    L(
      'When are the amounts largest? How do daytime and night-time volumes compare?',
      'متى تكون كمية البول أكبر؟ وكيف تختلف الكمية بين النهار والليل؟',
    ),
    L(
      'The day and night distribution of urine output was {}.',
      'توزيع كمية البول بين النهار والليل حسب الإفادة {}.',
    ),
    { ...text, when: is('voidDailyAmount', 'more'), ref: 'waterBalance' },
  ),
  output(
    'outputImpact',
    L('Impact of urination', 'أثر التبوّل'),
    L(
      'What effect has passing urine had on sleep, work or daily activities?',
      'وش أثر التبوّل على نومك أو شغلك أو يومك؟',
    ),
    L('The effect of urination on daily life was {}.', 'أثر التبوّل على الحياة اليومية حسب الإفادة {}.'),
    text,
  ),
  output(
    'outputPrior',
    L('Previous high output', 'زيادة سابقة في كمية البول'),
    L(
      'Before this period, had you ever passed unusually large amounts of urine?',
      'قبل هالفترة، سبق كانت كمية البول عندك كبيرة بشكل غير معتاد؟',
    ),
    L('previous episodes of unusually high urine output', 'نوبات سابقة من زيادة كمية البول عن المعتاد'),
  ),
  output(
    'outputPriorCourse',
    L('Earlier episodes and assessment', 'النوبات السابقة وتقييمها'),
    L(
      'How old were you when it first happened? What happened between episodes and what assessments do you recall?',
      'كم كان عمرك أول مرّة؟ وش كان يصير بين النوبات ووش تذكر من فحوصات؟',
    ),
    L(
      'The history of previous increases in output was {}.',
      'تاريخ الزيادة السابقة في كمية البول حسب الإفادة {}.',
    ),
    { ...text, when: is('outputPrior') },
  ),
  past(
    'headOrPituitary',
    L('Head injury or brain surgery', 'إصابة الرأس أو جراحة الدماغ'),
    L(
      'Have you had a significant head injury or surgery on the brain or pituitary gland?',
      'سبق صار لك إصابة قوية بالرأس أو عملية في الدماغ أو الغدّة النخامية؟',
    ),
    L(
      'a history of significant head injury or brain or pituitary surgery',
      'تاريخ إصابة شديدة بالرأس أو جراحة في الدماغ أو الغدّة النخامية',
    ),
    { relevantTo: waterPaths },
  ),
  output(
    'headEventRelation',
    L('Timing relative to that event', 'التوقيت بالنسبة للحدث'),
    L('What happened and when was it in relation to this episode?', 'وش صار ومتى كان بالنسبة لهالنوبة؟'),
    L(
      'The event and its timing relative to this episode were {}.',
      'الحدث وتوقيته بالنسبة لهذه النوبة حسب الإفادة {}.',
    ),
    { ...both, ...text, when: is('headOrPituitary') },
  ),
  output(
    'outputMedicines',
    L('Medicines during this episode', 'الأدوية خلال النوبة'),
    L(
      'Which medicines were you taking at the time, including water tablets or lithium if relevant? What changed and when?',
      'وش الأدوية اللي كنت تستخدمها وقتها، بما فيها مدرّات البول أو الليثيوم إذا كنت تستخدمها؟ وش تغيّر ومتى؟',
    ),
    L(
      'Medicine use and changes during this episode were {}.',
      'الأدوية وتغييراتها خلال النوبة حسب الإفادة {}.',
    ),
    { ...both, ...text },
  ),
  background(
    'familyOutput',
    L('Similar family history', 'تاريخ عائلي لأعراض مشابهة'),
    L(
      'Does anyone in your family pass unusually large amounts of urine or need to drink very large amounts?',
      'في أحد بالعائلة عنده زيادة كبيرة في كمية البول أو يحتاج يشرب كميات كبيرة جدًا؟',
    ),
    L(
      'a family history of unusually high urine output or fluid intake',
      'تاريخ عائلي لزيادة كبيرة في كمية البول أو السوائل المتناولة',
    ),
    { relevantTo: waterPaths },
  ),
  intake(
    'drinkingMore',
    L('Increased drinking', 'زيادة شرب السوائل'),
    L(
      'Have you actually been drinking more than usual during this period?',
      'خلال هالفترة، صرت تشرب سوائل أكثر من عادتك؟',
    ),
    L('drinking more than usual during this period', 'شرب سوائل أكثر من المعتاد خلال هذه الفترة'),
    { also: other },
  ),
  intake(
    'thirstPattern',
    L('Thirst over the day', 'نمط العطش خلال اليوم'),
    L(
      'How quickly did the thirst develop? When is it strongest, including at night?',
      'بأي سرعة بدأ العطش؟ متى يشتد عليك، حتى بالليل؟',
    ),
    L('The onset and pattern of thirst were {}.', 'بداية العطش ونمطه حسب الإفادة {}.'),
    { ...thirsty, ...text },
  ),
  intake(
    'thirstRelief',
    L('Response to drinking', 'أثر الشرب في العطش'),
    L('How does drinking affect the thirst?', 'إذا شربت، وش يصير للعطش؟'),
    L('After drinking, thirst {}.', 'بعد الشرب {}.'),
    {
      ...thirsty,
      ref: 'dryMouth',
      field: choice({
        settles: L('settles', 'يزول العطش'),
        transient: L('returns quickly', 'يعود العطش بسرعة'),
        persists: L('persists', 'يستمر العطش'),
      }),
    },
  ),
  intake(
    'fluidAccess',
    L('Access to fluids', 'توفّر السوائل'),
    L(
      'Have you had trouble getting enough to drink when thirsty?',
      'كان صعب عليك تحصل على كفايتك من السوائل إذا عطشت؟',
    ),
    L('difficulty getting enough to drink when thirsty', 'صعوبة الحصول على ما يكفي للشرب عند العطش'),
    { ...thirsty, ref: 'waterBalance' },
  ),
  intake(
    'mouthDry',
    L('Dry mouth', 'جفاف الفم'),
    L(
      'Has your mouth felt dry, whether or not you felt thirsty?',
      'حسّيت بجفاف في فمك، سواء كنت عطشان أو لا؟',
    ),
    L('a dry mouth during this episode', 'جفاف الفم خلال النوبة'),
    { also: other, ref: 'dryMouth' },
  ),
  intake(
    'mouthEffects',
    L('Mouth symptoms', 'أعراض الفم'),
    L(
      'What have you noticed about soreness, taste, speech or eating?',
      'وش لاحظت من ألم أو تغيّر في الطعم أو صعوبة بالكلام أو الأكل؟',
    ),
    L('Mouth symptoms and their effects were {}.', 'أعراض الفم وأثرها حسب الإفادة {}.'),
    { ...text, also: other, when: possible('mouthDry'), ref: 'dryMouth' },
  ),
  intake(
    'thirstDrinkingPattern',
    L('Reasons for drinking', 'دوافع الشرب'),
    L(
      'What prompts you to drink more? How does that relate to when you feel thirsty?',
      'وش يخلّيك تشرب أكثر؟ وكيف يرتبط هذا بالوقت اللي تعطش فيه؟',
    ),
    L(
      'The reasons and timing given for drinking more were {}.',
      'دوافع زيادة الشرب وتوقيتها حسب الإفادة {}.',
    ),
    { ...text, when: is('drinkingMore'), ref: 'waterBalance' },
  ),
  intake(
    'thirstWaking',
    L('Waking to drink', 'الاستيقاظ للشرب'),
    L('Does thirst wake you from sleep to drink?', 'العطش يصحّيك من النوم عشان تشرب؟'),
    L('waking from sleep to drink because of thirst', 'الاستيقاظ من النوم للشرب بسبب العطش'),
    { when: is('excessThirst') },
  ),
  intake(
    'thirstTriggers',
    L('Diet, activity and losses', 'الغذاء والنشاط وفقد السوائل'),
    L(
      'What changed in your diet, salt intake, activity or sweating around that time?',
      'وش تغيّر وقتها في أكلك أو كمية الملح أو نشاطك أو تعرّقك؟',
    ),
    L('Diet, activity and sweating were described as {}.', 'وُصف الغذاء والنشاط والتعرّق كما يلي {}.'),
    text,
  ),
  intake(
    'thirstPrevious',
    L('Earlier thirst and impact', 'العطش سابقًا وأثره'),
    L(
      'Have you felt this way before? How has this affected sleep and everyday activities?',
      'سبق حسّيت بنفس الشي؟ وش أثره على نومك ويومك؟',
    ),
    L(
      'Previous symptoms and impact on daily life were {}.',
      'الأعراض السابقة وأثرها على الحياة اليومية حسب الإفادة {}.',
    ),
    text,
  ),
  associated(
    'waterFatigue',
    L('Unusual fatigue', 'تعب غير معتاد'),
    L('Have you felt much more tired than usual this time?', 'هالمرّة حسّيت بتعب أكثر بكثير من عادتك؟'),
    L('unusual fatigue during this episode', 'تعب غير معتاد خلال النوبة'),
    overlap,
  ),
  associated(
    'waterVision',
    L('Blurred vision', 'تشوش الرؤية'),
    L('Has your vision been blurry during this period?', 'صار عندك غباش في النظر هالفترة؟'),
    L('blurred vision during this period', 'تشوش الرؤية خلال هذه الفترة'),
    { also: other },
  ),
  associated(
    'waterHunger',
    L('Increased hunger', 'زيادة الجوع'),
    L('Have you been feeling hungrier than usual?', 'صرت تحس بجوع أكثر من عادتك؟'),
    L('increased hunger', 'زيادة الشعور بالجوع'),
    { also: other },
  ),
]
