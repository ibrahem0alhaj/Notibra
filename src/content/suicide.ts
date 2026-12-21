import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { safetyPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'suicideInquiry', 'critical', 'suicide')
const ask = group('suicidalThoughts', 'suicideInquiry', 'important', 'suicide')
const current = group('personalSafety', 'suicideInquiry', 'critical')
const witness = group('witness', 'selfHarmHistory', 'critical', 'suicide')
const direct = { when: is('mentalWitness'), witness: true }
const detail = { field: free }
const now = { shared: true, relevantTo: safetyPaths, field: free }

// Earlier intent, plans, preparations and actions are separate reports. None
// is a prerequisite for asking about the others or about immediate safety.
export const suicideOpening = [
  check(
    'earlierIntent',
    L('Earlier intent to die', 'نيّة الانتحار سابقًا في هذه الفترة'),
    L(
      'We can talk privately and skip any question. Earlier in this period, did you intend to end your life at any point, even briefly?',
      'نقدر نتكلّم على انفراد وتتجاوز أي سؤال. في وقت سابق من هالفترة، كان عندك نيّة تنتحر حتى لو للحظات؟',
    ),
    L('suicidal intent earlier during this period', 'نيّة سابقة للانتحار خلال هذه الفترة'),
  ),
  check(
    'earlierPlan',
    L('Earlier suicide plan', 'خطّة انتحار سابقة في هذه الفترة'),
    L(
      'Earlier in this period, did you have a plan to end your life, even if you no longer have one?',
      'في وقت سابق من هالفترة، كانت عندك خطّة للانتحار حتى لو ما عادت عندك الحين؟',
    ),
    L('a suicide plan earlier in this period', 'خطّة للانتحار في وقت سابق من هذه الفترة'),
  ),
  check(
    'suicidePreparation',
    L('Preparations during this period', 'الاستعدادات خلال هذه الفترة'),
    L(
      'During this period, have you taken any steps to prepare to end your life, even if you went no further?',
      'خلال هالفترة، سويت أي شي استعدادًا للانتحار حتى لو ما كملت؟',
    ),
    L('preparations for suicide during this period', 'استعدادات للانتحار خلال هذه الفترة'),
    { ref: 'suicideBehaviour' },
  ),
  check(
    'suicideAction',
    L('Acting on suicidal thoughts', 'الإقدام على فعل مرتبط بأفكار الانتحار'),
    L(
      'During this period, did you start to act on thoughts of ending your life, even if you stopped or someone intervened?',
      'خلال هالفترة، بديت تنفّذ فكرة الانتحار حتى لو وقفت أو تدخّل أحد؟',
    ),
    L(
      'starting to act on suicidal thoughts during this period',
      'خطوات لتنفيذ فكرة الانتحار خلال هذه الفترة',
    ),
    { ref: 'suicideBehaviour' },
  ),
]

export const suicideHistory = [
  current(
    'currentThoughtCourse',
    L('Course of current thoughts', 'مسار الأفكار الحالية'),
    L(
      'When did these current thoughts start? How often do they come, how long do they last and how hard are they to put aside?',
      'متى بدأت الأفكار الحالية؟ كم مرّة تجيك، وكم تستمرّ، وقد إيش يصعب عليك تبعدها عن بالك؟',
    ),
    L(
      'The onset, frequency, duration and persistence of current suicidal thoughts were described as {}.',
      'بداية أفكار الانتحار الحالية وتكرارها ومدّتها ومدى إلحاحها بحسب الإفادة {}.',
    ),
    { ...now, when: is('suicideNow') },
  ),
  current(
    'currentPlanTiming',
    L('Timeframe of any current plan', 'توقيت أي خطّة حالية'),
    L(
      'Do you have a time in mind? How close do you feel to acting on the plan now?',
      'في بالك وقت معيّن؟ قد إيش تحس إنك قريب من تنفيذ الخطّة الحين؟',
    ),
    L(
      'The reported timeframe and proximity to acting on a current plan were {}.',
      'التوقيت ومدى القرب من تنفيذ الخطّة الحالية بحسب الإفادة {}.',
    ),
    { ...now, when: is('suicidePlan') },
  ),
  current(
    'accessContext',
    L('Immediacy of access', 'مدى سهولة الوصول حاليًا'),
    L(
      'How easy would it be to reach what you have in mind now? Has that changed recently?',
      'قد إيش يسهل عليك توصل الحين للي في بالك؟ تغيّر هالشي مؤخرًا؟',
    ),
    L(
      'Immediacy of access and recent changes were described as {}.',
      'مدى سهولة الوصول والتغيّرات الأخيرة بحسب الإفادة {}.',
    ),
    { ...now, ref: 'selfHarmHistory', when: is('harmAccess') },
  ),
  ask(
    'intentCourse',
    L('Intent then and since', 'النيّة وقتها وما تغيّر بعدها'),
    L(
      'When did you feel that way? What changed in how strongly you wanted to live or die?',
      'متى حسّيت بهالشعور؟ وش تغيّر في قوّة رغبتك في الحياة أو الموت؟',
    ),
    L(
      'Timing and changes in feelings about living or dying were described as {}.',
      'توقيت المشاعر تجاه الحياة أو الموت وتغيّرها بحسب الإفادة {}.',
    ),
    { ...detail, when: possible('earlierIntent') },
  ),
  ask(
    'earlierPlanTiming',
    L('Timing and access at the time', 'التوقيت وإمكانية الوصول وقتها'),
    L(
      'When did you have that plan? Did you have access then to what you were considering? What has changed since?',
      'متى كانت عندك هالخطّة؟ وقتها كنت تقدر توصل للي في بالك؟ وش تغيّر بعدها؟',
    ),
    L(
      'The earlier plan, timing and access at the time were described as {}.',
      'الخطّة السابقة وتوقيتها وإمكانية الوصول وقتها بحسب الإفادة {}.',
    ),
    { ...detail, when: is('earlierPlan') },
  ),
  ask(
    'preparationTime',
    L('Timing of preparations', 'توقيت الاستعدادات'),
    L(
      'When did you start preparing? When was the most recent step, and is anything still in place?',
      'متى بديت تستعد؟ متى كانت آخر خطوة وهل باقي شي من هالاستعدادات؟',
    ),
    L(
      'Timing of preparations and what remains in place were described as {}.',
      'توقيت الاستعدادات وما بقي منها بحسب الإفادة {}.',
    ),
    { ...detail, priority: 'critical', ref: 'suicideBehaviour', when: is('suicidePreparation') },
  ),
  ask(
    'actionTime',
    L('Sequence, interruption and timing', 'تسلسل الفعل وتوقّفه وتوقيته'),
    L(
      'What happened and when, as best you remember? What brought it to a stop, if it stopped?',
      'على قدّ ما تتذكّر، وش صار ومتى؟ وإذا توقّف، وش اللي وقّفه؟',
    ),
    L(
      'The sequence, timing and any interruption were described as {}.',
      'التسلسل والتوقيت وأي توقّف بحسب الإفادة {}.',
    ),
    { ...detail, priority: 'critical', ref: 'suicideBehaviour', when: possible('suicideAction') },
  ),
  ask(
    'actionOutcome',
    L('Intent, effects and care at the time', 'النيّة والآثار والرعاية وقت الفعل'),
    L(
      'What did you intend or expect at that point? How were you affected physically, and what help did you receive?',
      'وش كانت نيّتك ووش توقّعت وقتها؟ وش صار لك جسديًا ووش المساعدة اللي تلقّيتها؟',
    ),
    L(
      'Intent, expected outcome, physical effects and help at the time were described as {}.',
      'النيّة والنتيجة المتوقّعة والآثار الجسدية والمساعدة وقتها بحسب الإفادة {}.',
    ),
    { ...detail, priority: 'critical', ref: 'suicideBehaviour', when: possible('suicideAction') },
  ),
  ask(
    'suicideStress',
    L('Pressures and distress', 'الضغوط والضيق'),
    L(
      'What has been especially hard during this period? Have there been times when you felt trapped or like a burden to others?',
      'وش كان صعب عليك بشكل خاص خلال هالفترة؟ مرّت عليك أوقات حسّيت إن ما فيه مخرج أو إنك عبء على غيرك؟',
    ),
    L(
      'Pressures and feelings during this period were described as {}.',
      'الضغوط والمشاعر خلال هذه الفترة بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'selfHarmHistory' },
  ),
  ask(
    'suicideOverlap',
    L('Alcohol or other substance use at the time', 'استخدام الكحول أو مواد أخرى وقتها'),
    L(
      'If you are comfortable answering privately, did you use alcohol or other substances around the time of these concerns?',
      'إذا يناسبك تجاوب على انفراد، استخدمت كحول أو مواد ثانية قريب من الوقت اللي نتكلّم عنه؟',
    ),
    L(
      'alcohol or other substance use around the time of these concerns',
      'استخدام الكحول أو مواد أخرى في الفترة المحيطة بهذه المخاوف',
    ),
    { ref: 'selfHarmHistory' },
  ),
  ask(
    'overlapSequence',
    L('Sequence of use and distress', 'تسلسل الاستخدام والضيق'),
    L(
      'What did you use and when? What did you notice about your thoughts or actions before and afterwards?',
      'وش استخدمت ومتى؟ وش لاحظت على أفكارك أو تصرّفاتك قبلها وبعدها؟',
    ),
    L(
      'Substance use and the sequence of thoughts and actions were described as {}.',
      'استخدام المواد وتسلسل الأفكار والأفعال بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'selfHarmHistory', when: is('suicideOverlap') },
  ),
  ask(
    'reasonsToLive',
    L('Reasons for living and sources of support', 'دوافع الاستمرار في الحياة ومصادر الدعم'),
    L(
      'What matters to you or helps you keep going, if anything? What might make it hard to reach out?',
      'وش يهمّك أو يساعدك تستمرّ، إذا فيه شي؟ وش ممكن يصعّب عليك طلب المساعدة؟',
    ),
    L(
      'Reasons for living and barriers to seeking help were described as {}.',
      'دوافع الاستمرار في الحياة وعوائق طلب المساعدة بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'crisisSupport' },
  ),
  ask(
    'spokeOfSuicide',
    L('Telling someone about suicidal thoughts', 'التحدّث مع أحد عن أفكار الانتحار'),
    L(
      'During this period, did you tell anyone you were thinking of ending your life? No names, please.',
      'خلال هالفترة، قلت لأحد إنك تفكّر في الانتحار؟ بدون أسماء.',
    ),
    L(
      'telling someone about thoughts of suicide during this period',
      'إخبار شخص بأفكار الانتحار خلال هذه الفترة',
    ),
    { priority: 'critical', ref: 'selfHarmHistory' },
  ),
  witness(
    'heardSuicide',
    L('Suicidal thoughts mentioned to a witness', 'أفكار انتحار ذُكرت للشاهد'),
    L(
      'During this period, did the person tell you directly that they were thinking of ending their life?',
      'خلال هالفترة، قال لك الشخص بنفسه إنه يفكّر في الانتحار؟',
    ),
    L(
      'hearing directly from the person about suicidal thoughts during this period',
      'حديث مباشر من الشخص عن أفكار الانتحار خلال هذه الفترة',
    ),
    direct,
  ),
  witness(
    'heardTiming',
    L('Words heard and timing', 'ما سمعه الشاهد وتوقيته'),
    L(
      'What did you hear directly and when? Please leave out names and identifying details.',
      'وش سمعت بنفسك ومتى؟ بدون أسماء أو تفاصيل تكشف الهوية.',
    ),
    L('The words heard directly and their timing were described as {}.', 'ما سمعه مباشرةً وتوقيته {}.'),
    { ...direct, field: free, when: { op: 'all', terms: [is('mentalWitness'), is('heardSuicide')] } },
  ),
]
