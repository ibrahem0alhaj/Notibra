import { L } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import { fatiguePallorPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

const urgent = group('urgent', 'acuteBleeding', 'critical', 'fatigue')
const energy = group('function', 'energyPattern', 'important', 'fatigue')
const sleep = group('sleep', 'energySleep', 'important', 'fatigue')
const context = group('associated', 'energyHistory', 'important', 'fatigue')
const past = group('history', 'anaemiaHistory')
const shared = { relevantTo: fatiguePallorPaths }
const both = { also: fatiguePallorPaths.filter((path) => path !== 'fatigue') }
const text = { field: free }
const tired = { when: is('haemFatigue') }

// Keep direct safety questions independent of the general account of tiredness.
export const fatigueChecks = [
  urgent(
    'fatigueRapid',
    L('Sudden severe fatigue', 'إرهاق شديد مفاجئ'),
    L('Did you suddenly feel extremely tired this time?', 'هالمرّة، جاك تعب شديد فجأة؟'),
    L('sudden severe fatigue during this episode', 'إرهاق شديد مفاجئ خلال النوبة'),
    both,
  ),
  urgent(
    'coldClammy',
    L('Cold and clammy skin', 'برودة الجلد وتعرّقه'),
    L(
      'Has your skin felt unusually cold and clammy during this episode?',
      'خلال هالنوبة، صار جلدك بارد ومعه عرق لزج بشكل غير معتاد؟',
    ),
    L(
      'unusually cold and clammy skin during this episode',
      'برودة غير معتادة في الجلد مع تعرّق لزج خلال النوبة',
    ),
    { ...both, ref: 'perfusionChanges' },
  ),
]

export const fatigueHistory = [
  energy(
    'fatigueMeaning',
    L('What tiredness means', 'وصف التعب'),
    L('How would you describe the feeling in your own words?', 'كيف توصف هالإحساس بكلامك؟'),
    L('The sensation was described as {}.', 'الإحساس بحسب الإفادة {}.'),
    { ...text, when: possible('haemFatigue') },
  ),
  energy(
    'fatigueCourse',
    L('Pattern of fatigue', 'نمط الإرهاق'),
    L(
      'Is the tiredness constant, does it come and go, or was it a single spell that ended?',
      'التعب موجود طول الوقت، أو يروح ويرجع، أو جاك مرّة وراح؟',
    ),
    L('Fatigue was described as {}.', 'وُصف الإرهاق بأنه {}.'),
    {
      ...tired,
      field: choice({
        continuous: L('continuous', 'مستمر'),
        spells: L('intermittent', 'متقطّع'),
        single: L('a single spell that has ended', 'نوبة واحدة انتهت'),
      }),
    },
  ),
  energy(
    'fatigueIntervals',
    L('Spells and recovery', 'النوبات والتعافي'),
    L(
      'How often does it happen, how long does it last and how do you feel in between?',
      'كل كم يرجع التعب وكم يستمرّ؟ وكيف تحس بين المرّات؟',
    ),
    L('The spells and intervals were described as {}.', 'النوبات والفترات بينها بحسب الإفادة {}.'),
    { ...text, when: is('fatigueCourse', 'spells') },
  ),
  energy(
    'fatigueProgress',
    L('Progression and time of day', 'تطوّر التعب وتوقيته خلال اليوم'),
    L(
      'How has it changed since it started? When in the day is it most noticeable?',
      'وش تغيّر من يوم بدأ التعب؟ ومتى يبان أكثر خلال اليوم؟',
    ),
    L(
      'The course and daily pattern were described as {}.',
      'مسار الإرهاق ونمطه اليومي بحسب الإفادة {}.',
    ),
    { ...text, ...tired },
  ),
  energy(
    'fatigueTasks',
    L('Activity compared with usual', 'النشاط مقارنة بالمعتاد'),
    L(
      'What could you do before and what have you needed to change because of the tiredness?',
      'وش كنت تقدر تسوي قبل؟ ووش اضطرّيت تغيّر بسبب التعب؟',
    ),
    L(
      'Changes to usual activities were described as {}.',
      'النشاط والتغييرات مقارنة بالمعتاد بحسب الإفادة {}.',
    ),
    { ...text, ...tired, ref: 'energyHistory' },
  ),
  energy(
    'fatigueEffort',
    L('Worse after effort', 'ازدياد التعب بعد الجهد'),
    L(
      'Does physical or mental effort make the tiredness worse, even later on?',
      'المجهود البدني أو الذهني يزيد التعب، حتى لو بعد فترة؟',
    ),
    L('worsening fatigue after physical or mental effort', 'ازدياد الإرهاق بعد الجهد البدني أو الذهني'),
    tired,
  ),
  energy(
    'fatigueRecovery',
    L('Trigger and recovery time', 'المحفّز ومدّة التعافي'),
    L(
      'What activity was it? How soon did you feel worse and how long did it take to recover, if you did?',
      'وش كان النشاط؟ وبعد كم زاد التعب؟ وكم أخذت عشان ترجع مثل قبل، إذا تحسّنت؟',
    ),
    L('The account of exertion and recovery was {}.', 'النشاط والتوقيت والتعافي بحسب الإفادة {}.'),
    { ...text, when: is('fatigueEffort') },
  ),
  energy(
    'fatigueRest',
    L('Improvement with rest', 'التحسّن بالراحة'),
    L('Does resting ease the tiredness?', 'إذا ارتحت يخفّ التعب؟'),
    L('relief of fatigue with rest', 'تحسّن الإرهاق بالراحة'),
    tired,
  ),
  energy(
    'fatigueFocus',
    L('Sustaining attention', 'استمرار التركيز'),
    L('Has it been harder to stay focused on a task?', 'صار أصعب عليك تواصل التركيز على شغلة؟'),
    L('difficulty sustaining attention', 'صعوبة في مواصلة التركيز'),
    tired,
  ),
  energy(
    'fatigueStrength',
    L('Loss of strength', 'نقص القوة'),
    L(
      'Have you noticed less strength in your muscles, for example when first lifting something familiar?',
      'لاحظت إن قوّة عضلاتك قلّت، مثلًا من أول ما ترفع شي متعوّد ترفعه؟',
    ),
    L('a reduction in muscle strength', 'نقص القوة العضلية'),
  ),
  energy(
    'fatigueWeakTasks',
    L('Tasks and muscle groups', 'المهام والعضلات المتأثّرة'),
    L(
      'Which movements are harder, and how does that change with repetition?',
      'أي حركات صارت أصعب؟ وكيف تتغيّر مع التكرار؟',
    ),
    L(
      'Movement and the effect of repetition were described as {}.',
      'الحركة وأثر التكرار بحسب الإفادة {}.',
    ),
    { ...text, when: is('fatigueStrength') },
  ),
  sleep(
    'fatigueSleepHours',
    L('Hours slept in the last 24 hours', 'ساعات النوم في آخر ٢٤ ساعة'),
    L(
      'To the nearest hour, how much did you sleep in the last 24 hours, including naps?',
      'كم ساعة نمت خلال آخر ٢٤ ساعة بما فيها القيلولة، لأقرب ساعة؟',
    ),
    L('Estimated sleep in the last 24 hours was {} h.', 'قُدّر عدد ساعات النوم خلال آخر ٢٤ ساعة بنحو {}.'),
    { field: number(0, 24, 'h', 'ساعة') },
  ),
  sleep(
    'fatigueSleepPattern',
    L('Sleep routine and interruptions', 'مواعيد النوم وتقطّعه'),
    L(
      'What are your usual sleep times? What interrupts your sleep, including any shift work?',
      'عادةً متى تنام وتصحى؟ وش يقطع نومك؟ وهل للدوام أو المناوبات تأثير؟',
    ),
    L('The sleep routine and interruptions were described as {}.', 'نمط النوم وتقطّعه بحسب الإفادة {}.'),
    { ...text, ref: 'energyHistory' },
  ),
  context(
    'fatigueMood',
    L('Mood and pressures, if comfortable', 'المزاج والضغوط إن كان السؤال مناسبًا'),
    L(
      'In private, if comfortable, how have your mood and any pressures at home or work changed?',
      'على انفراد وإذا يناسبك، كيف كان مزاجك هالفترة؟ وش تغيّر في ضغوط البيت أو العمل؟',
    ),
    L('Mood and recent pressures were described as {}.', 'المزاج والضغوط الأخيرة بحسب الإفادة {}.'),
    { ...text, priority: 'optional' },
  ),
  context(
    'fatiguePrior',
    L('Previous similar fatigue', 'إرهاق مماثل سابق'),
    L('Before this, have you had a similar spell of tiredness?', 'قبل هالمرّة، سبق جاك تعب مثله؟'),
    L('a previous similar episode of fatigue', 'نوبة إرهاق مماثلة سابقة'),
    tired,
  ),
  context(
    'fatiguePriorDetail',
    L('Previous course and care', 'المسار والرعاية سابقًا'),
    L(
      'When was that, what checks or care did you have and what changed afterwards?',
      'متى كان؟ ووش الفحوصات أو الرعاية اللي تلقّيتها؟ ووش تغيّر بعدها؟',
    ),
    L('Previous fatigue and care were described as {}.', 'الإرهاق السابق والرعاية بحسب الإفادة {}.'),
    { ...text, when: is('fatiguePrior') },
  ),
  context(
    'effortBreathChange',
    L('Change in breathing with activity', 'تغيّر التنفّس مع النشاط'),
    L(
      'What activity brings this on now and how does that compare with before?',
      'أي مجهود يسبّب ضيق النفس الحين؟ وكيف كان قبل؟',
    ),
    L(
      'Activity associated with breathlessness compared with baseline was described as {}.',
      'المجهود المصحوب بضيق النفس مقارنة بالمعتاد بحسب الإفادة {}.',
    ),
    { ...both, ...text, ref: 'anaemiaHistory', when: is('breathEffort') },
  ),
  context(
    'bloodDiet',
    L('Food intake and restrictions', 'الغذاء والقيود الغذائية'),
    L(
      'What do you usually eat? What foods have you cut back on or had trouble eating lately?',
      'وش تاكل عادةً؟ فيه أكلات قلّلت منها أو صعب عليك تاكلها مؤخرًا؟',
    ),
    L(
      'Usual diet and recent changes were described as {}.',
      'النظام الغذائي المعتاد وتغيّراته الأخيرة بحسب الإفادة {}.',
    ),
    { ...both, ...text, ref: 'anaemiaHistory' },
  ),
  context(
    'bloodAssessment',
    L('Assessment of this episode', 'تقييم هذه النوبة'),
    L(
      'What checks or care have you had for this episode, if any? What were you told?',
      'وش الفحوصات أو الرعاية اللي تلقّيتها هالمرّة إن وجدت؟ ووش قالوا لك؟',
    ),
    L(
      'The account of assessment and care this time was {}.',
      'التقييم والرعاية خلال هذه النوبة بحسب الإفادة {}.',
    ),
    { ...both, ...text, ref: 'anaemiaHistory' },
  ),
  past(
    'priorAnaemia',
    L('Previous diagnosis of anaemia', 'تشخيص سابق بفقر الدم'),
    L('Has a clinician ever told you that you had anaemia?', 'سبق قال لك طبيب إن عندك فقر دم؟'),
    L('a previous diagnosis of anaemia', 'تشخيص سابق بفقر الدم'),
    shared,
  ),
  past(
    'anaemiaDetail',
    L('Recalled anaemia history', 'تاريخ فقر الدم بحسب الإفادة'),
    L(
      'When was that? What were you told about the cause, blood tests and follow-up?',
      'متى كان؟ وش قالوا لك عن السبب وتحاليل الدم والمتابعة؟',
    ),
    L(
      'The previous assessment of anaemia was described as {}.',
      'تقييم فقر الدم سابقًا بحسب الإفادة {}.',
    ),
    { ...shared, ...text, when: is('priorAnaemia') },
  ),
  past(
    'priorIron',
    L('Previous iron deficiency', 'نقص الحديد سابقًا'),
    L('Has a clinician ever told you that your iron was low?', 'سبق قال لك طبيب إن عندك نقص حديد؟'),
    L('previously reported iron deficiency', 'إفادة سابقة بنقص الحديد'),
    { ...shared, ref: 'energyHistory' },
  ),
  past(
    'bloodAbsorption',
    L('Stomach surgery or malabsorption', 'جراحة المعدة أو سوء الامتصاص'),
    L(
      'Have you had surgery on your stomach or been told you have difficulty absorbing nutrients?',
      'سبق سويت عملية في المعدة أو قالوا لك إن عندك صعوبة في امتصاص الغذاء؟',
    ),
    L(
      'past gastric surgery or a reported problem with nutrient absorption',
      'جراحة سابقة في المعدة أو مشكلة مذكورة في امتصاص الغذاء',
    ),
    { ...shared, ref: 'bloodContext' },
  ),
  past(
    'absorptionDetail',
    L('Procedure or condition and timing', 'الإجراء أو الحالة وتوقيتها'),
    L('What operation or problem was it, and when?', 'وش كانت العملية أو المشكلة ومتى كانت؟'),
    L(
      'The procedure or absorption problem was described as {}.',
      'الإجراء أو مشكلة الامتصاص بحسب الإفادة {}.',
    ),
    { ...shared, ...text, ref: 'bloodContext', when: is('bloodAbsorption') },
  ),
]
