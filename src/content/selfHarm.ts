import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { safetyPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'harmContext', 'critical', 'selfHarm')
const ask = group('harm', 'harmContext', 'important', 'selfHarm')
const witness = group('witness', 'harmContext', 'critical', 'selfHarm')
const current = group('personalSafety', 'crisisSupport', 'critical')
const both = { also: ['suicide' as const] }
const shared = { shared: true, relevantTo: safetyPaths }
const event = { when: possible('harmEpisode'), field: free }
const direct = { when: is('mentalWitness'), witness: true }

// Separate the act, its purpose, intent at that time and concerns now.
// A denial or a skipped question must not suppress independent safety checks.
export const harmOpening = [
  check(
    'harmEpisode',
    L('Self-harm during this episode', 'إيذاء النفس في هذه الفترة'),
    L(
      'We can talk privately and skip any question. During this period, did you hurt yourself on purpose or take something to harm yourself, even if you did not want to die?',
      'نقدر نتكلّم على انفراد وتتجاوز أي سؤال. خلال هالفترة، آذيت نفسك عمدًا أو أخذت شي عشان تؤذي نفسك، حتى لو ما كنت تبي تموت؟',
    ),
    L('deliberate self-harm during this period', 'إيذاء النفس عمدًا في هذه الفترة'),
  ),
  check(
    'harmIntentThen',
    L('Intent to die at the time', 'نيّة الموت وقتها'),
    L(
      'At the time, did you intend to die, even in part or for a short time?',
      'وقتها، كان عندك نيّة تموت، حتى لو كنت متردّد أو كانت النيّة للحظات؟',
    ),
    L('intent to die at the time of the reported event', 'نيّة للموت وقت الحدث المذكور'),
    { when: possible('harmEpisode') },
  ),
  check(
    'injuryConcern',
    L('Injury needing attention now', 'إصابة تحتاج إلى رعاية الآن'),
    L(
      'Is there an injury from this time that may need medical attention now, whatever the cause?',
      'فيه إصابة من هالفترة ممكن تحتاج رعاية طبية الحين، أيًا كان السبب؟',
    ),
    L(
      'concern about an injury needing medical attention now',
      'خشية من إصابة تحتاج إلى رعاية طبية الآن',
    ),
    both,
  ),
]

export const safetySupport = [
  current(
    'actSoon',
    L('Concern about acting soon', 'خشية من الإقدام على الإيذاء قريبًا'),
    L(
      'Are you worried you might act soon on an urge to hurt yourself or end your life?',
      'تخشى إنك ممكن تقدم قريب على إيذاء نفسك أو الانتحار؟',
    ),
    L(
      'concern about acting soon on urges to self-harm or die by suicide',
      'خشية من الإقدام قريبًا على إيذاء النفس أو الانتحار',
    ),
    shared,
  ),
  current(
    'urgentSupport',
    L('Help needed right now', 'المساعدة المطلوبة الآن'),
    L(
      'What feels most urgent to you right now? What would help you stay safe while we get support?',
      'وش تحتاج الحين بشكل عاجل؟ وش يساعدك تحافظ على سلامتك لين تجيك المساعدة؟',
    ),
    L(
      'Immediate needs and help requested were described as {}.',
      'الاحتياجات العاجلة والمساعدة المطلوبة بحسب الإفادة {}.',
    ),
    { ...shared, field: free, when: possible('actSoon', 'unsafeNow') },
  ),
  current(
    'existingSafetyPlan',
    L('Existing safety plan', 'خطّة سلامة سابقة'),
    L(
      'Do you already have a plan for getting support in a crisis?',
      'عندك خطّة من قبل عشان تحصل على دعم وقت الأزمة؟',
    ),
    L('an existing plan for getting support during a crisis', 'خطّة سابقة للحصول على دعم وقت الأزمة'),
    { ...shared, priority: 'important' },
  ),
  current(
    'planAvailable',
    L('Access to planned support', 'إمكانية الحصول على الدعم المخطّط له'),
    L(
      'What parts of that plan are available now and what might get in the way? No names or contact details, please.',
      'وش المتاح لك الحين من هالخطّة ووش ممكن يعيقك؟ بدون أسماء أو بيانات تواصل.',
    ),
    L(
      'Access to planned support and barriers were described as {}.',
      'إمكانية الحصول على الدعم والعوائق بحسب الإفادة {}.',
    ),
    { ...shared, priority: 'important', when: is('existingSafetyPlan'), field: free },
  ),
]

export const harmHistory = [
  ask(
    'harmTime',
    L('Event and timing', 'الحدث وتوقيته'),
    L(
      'In your own words, what happened and about when? If it happened more than once, let’s take one occasion at a time.',
      'بكلامك، وش صار ومتى تقريبًا؟ لو تكرّر، خلّنا نتكلّم عن كل مرّة لحالها.',
    ),
    L('The event and its timing were described as {}.', 'الحدث وتوقيته بحسب الإفادة {}.'),
    { ...event, priority: 'critical' },
  ),
  ask(
    'harmEffects',
    L('Physical effects and care', 'الآثار الجسدية والرعاية'),
    L(
      'What injuries or symptoms did you notice, what care did you receive and what is still bothering you?',
      'وش لاحظت من إصابات أو أعراض؟ وش الرعاية اللي تلقّيتها ووش باقي يضايقك؟',
    ),
    L(
      'Physical effects, care and persisting concerns were described as {}.',
      'الآثار الجسدية والرعاية والمخاوف المستمرّة بحسب الإفادة {}.',
    ),
    { field: free, priority: 'critical', when: possible('harmEpisode', 'injuryConcern') },
  ),
  ask(
    'harmBefore',
    L('Circumstances beforehand', 'الظروف قبل الحدث'),
    L(
      'What was happening just before this, and how were you feeling? Please leave out names.',
      'وش كان يصير قبلها مباشرة وكيف كان شعورك؟ بدون أسماء.',
    ),
    L(
      'Circumstances and feelings beforehand were described as {}.',
      'الظروف والمشاعر قبل الحدث بحسب الإفادة {}.',
    ),
    event,
  ),
  ask(
    'harmMeaning',
    L('Personal meaning', 'معنى الحدث للشخص'),
    L(
      'What did this mean to you at the time? Was there anything you wanted to change?',
      'وش كان يعني لك هالشي وقتها؟ كان فيه شي تتمنّى يتغيّر؟',
    ),
    L('The meaning of the event was described as {}.', 'معنى الحدث للشخص بحسب الإفادة {}.'),
    event,
  ),
  ask(
    'harmExpectation',
    L('Expected outcome and mixed feelings', 'النتيجة المتوقّعة والمشاعر المختلطة'),
    L(
      'What did you think might happen to you? How did you feel about living or dying at that point?',
      'وش توقّعت يصير لك؟ وكيف كان شعورك تجاه الحياة أو الموت وقتها؟',
    ),
    L(
      'Expectations and feelings about living or dying at the time were described as {}.',
      'التوقّعات والمشاعر تجاه الحياة أو الموت وقتها بحسب الإفادة {}.',
    ),
    event,
  ),
  ask(
    'harmAfter',
    L('Afterwards and reaching out', 'ما تلا الحدث وطلب المساندة'),
    L(
      'How did you feel afterwards? What made it easier or harder to tell someone or seek help?',
      'كيف كان شعورك بعدها؟ وش سهّل أو صعّب عليك إنك تكلّم أحد أو تطلب مساعدة؟',
    ),
    L(
      'Feelings and access to help afterwards were described as {}.',
      'المشاعر وإمكانية طلب المساعدة بعد الحدث بحسب الإفادة {}.',
    ),
    { ...event, ref: 'crisisSupport' },
  ),
  ask(
    'harmUrges',
    L('Urges during this period', 'الرغبة في الإيذاء خلال هذه الفترة'),
    L(
      'During this period, have you felt an urge to hurt yourself, even if you did not act on it?',
      'خلال هالفترة، حسّيت برغبة إنك تؤذي نفسك حتى لو ما سويت شي؟',
    ),
    L('urges to self-harm during this period', 'رغبة في إيذاء النفس خلال هذه الفترة'),
  ),
  ask(
    'harmUrgePattern',
    L('Urge duration, change and triggers', 'مدّة الرغبة وتغيّرها وما يثيرها'),
    L(
      'How long do the urges last? What brings them on, and have they become harder to resist?',
      'كم تستمرّ الرغبة؟ وش يثيرها وهل صار أصعب عليك تقاومها؟',
    ),
    L(
      'Duration, triggers and changes in the urges were described as {}.',
      'مدّة الرغبة وما يثيرها وتغيّرها بحسب الإفادة {}.',
    ),
    { field: free, when: is('harmUrges') },
  ),
  ask(
    'priorHarm',
    L('Self-harm before this period', 'إيذاء النفس قبل هذه الفترة'),
    L(
      'Before this period, had you ever deliberately hurt yourself, with or without wanting to die?',
      'قبل هالفترة، سبق وآذيت نفسك عمدًا، سواء كنت تبي تموت أو لا؟',
    ),
    L('deliberate self-harm before this period', 'إيذاء النفس عمدًا قبل هذه الفترة'),
  ),
  ask(
    'priorHarmCourse',
    L('Earlier events and differences', 'الأحداث السابقة وأوجه الاختلاف'),
    L(
      'When was that and how often did it happen? What was different about your intentions or the effects each time?',
      'متى كان هالشي وكم مرّة صار؟ وش اختلف في نيّتك أو في اللي صار لك كل مرّة؟',
    ),
    L(
      'Earlier self-harm, frequency and differences were described as {}.',
      'إيذاء النفس سابقًا وتكراره وأوجه الاختلاف بحسب الإفادة {}.',
    ),
    { field: free, when: is('priorHarm') },
  ),
  ask(
    'harmCoping',
    L('Coping with distress', 'التعامل مع الضيق'),
    L(
      'When things feel difficult, what helps you get through it? What support would you like?',
      'وقت الضيق، وش يساعدك تتجاوز هالوقت؟ وش الدعم اللي تتمناه؟',
    ),
    L(
      'Coping and desired support were described as {}.',
      'طرق التعامل مع الضيق والدعم المطلوب بحسب الإفادة {}.',
    ),
    { field: free, ref: 'crisisSupport' },
  ),
  witness(
    'observedInjury',
    L('Injury seen by a witness', 'إصابة لاحظها الشاهد'),
    L(
      'Did you personally see an injury from this episode that you think may need medical attention now?',
      'شفت بنفسك إصابة من هالفترة تعتقد إنها ممكن تحتاج رعاية طبية الحين؟',
    ),
    L(
      'a directly observed injury that may need medical attention now',
      'إصابة شوهدت مباشرةً وقد تحتاج إلى رعاية طبية الآن',
    ),
    { ...direct, ...both },
  ),
  witness(
    'observedHarmTime',
    L('When the witness was present', 'وقت وجود الشاهد'),
    L(
      'When were you there? What did you see of the event or its physical effects, and what help did you see given?',
      'متى كنت موجود؟ وش شفت من اللي صار أو من آثاره الجسدية؟ وش شفت من مساعدة قُدّمت؟',
    ),
    L(
      'The time present, observations and help witnessed were described as {}.',
      'وقت حضوره وما رآه من أحداث ومساعدة {}.',
    ),
    { ...direct, field: free, priority: 'important' },
  ),
]
