import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { experiencePaths, mentalPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

export const interviewReminder = L(
  'Ask in private. Explain confidentiality limits and the right to skip. Follow local consent and safeguarding procedures.',
  'اسأل على انفراد. اشرح حدود السرّية وحقّ تجاوز أي سؤال. اتّبع الإجراءات المحلية للموافقة والحماية.',
)
const current = group('personalSafety', 'safetyInquiry', 'critical')
const episode = group('personalSafety', 'mentalHistory', 'critical', 'depressiveSymptoms')
const shared = { shared: true, relevantTo: mentalPaths }
const perEpisode = { also: mentalPaths.filter((path) => path !== 'depressiveSymptoms') }
const background = group('history', 'mentalHistory')
const course = group('function', 'mentalFunction', 'important', 'depressiveSymptoms')

// Do not gate direct questions on a symptom, a death wish or an earlier denial.
// Current concerns belong to the encounter, even when discussing a remote episode.
export const personalSafety = [
  current(
    'suicideNow',
    L('Suicidal thoughts now', 'أفكار انتحارية الآن'),
    L('Are you thinking about ending your life right now?', 'هل تفكّر الحين في الانتحار؟'),
    L('current thoughts of suicide', 'أفكار انتحارية حاليًا'),
    shared,
  ),
  current(
    'harmNow',
    L('Self-harm thoughts now', 'أفكار إيذاء النفس الآن'),
    L(
      'Are you thinking about hurting yourself on purpose right now, even without wanting to die?',
      'هل تفكّر الحين إنك تؤذي نفسك عمدًا، حتى لو ما تبي تموت؟',
    ),
    L('current thoughts of deliberate self-harm', 'أفكار بإيذاء النفس عمدًا حاليًا'),
    { ...shared, ref: 'selfHarmHistory' },
  ),
  current(
    'suicidePlan',
    L('Current suicide plan', 'خطّة انتحار حالية'),
    L('Do you currently have a plan to end your life?', 'عندك حاليًا خطّة للانتحار؟'),
    L('a current plan for suicide', 'خطّة حالية للانتحار'),
    shared,
  ),
  current(
    'suicideIntent',
    L('Current suicidal intent', 'نيّة الانتحار حاليًا'),
    L('Do you currently intend to end your life?', 'هل تنوي الانتحار حاليًا؟'),
    L('current intent to die by suicide', 'نيّة الانتحار حاليًا'),
    shared,
  ),
  current(
    'harmAccess',
    L('Access to means now', 'توفّر وسيلة للإيذاء الآن'),
    L(
      'Can you get to anything now that you have considered using to hurt yourself?',
      'تقدر توصل الحين لشي فكّرت تستخدمه عشان تؤذي نفسك؟',
    ),
    L(
      'current access to a means considered for self-harm',
      'إمكانية الوصول الآن إلى وسيلة سبق التفكير في استخدامها لإيذاء النفس',
    ),
    { ...shared, ref: 'selfHarmHistory' },
  ),
  current(
    'unsafeNow',
    L('Concern about staying safe', 'خشية على السلامة الآن'),
    L(
      'Are you worried you might be unable to keep yourself safe right now?',
      'تخشى إنك ما تقدر تحافظ على سلامتك الحين؟',
    ),
    L('concern about being unable to stay safe now', 'خشية من تعذّر الحفاظ على السلامة الآن'),
    shared,
  ),
  current(
    'harmOthersNow',
    L('Concern about harming others now', 'خشية من إيذاء الآخرين الآن'),
    L('Are you concerned you might hurt someone else right now?', 'تخشى إنك ممكن تؤذي شخص ثاني الحين؟'),
    L('concern about harming someone else now', 'خشية من إيذاء شخص آخر حاليًا'),
    { ...shared, ref: 'othersSafety' },
  ),
  current(
    'recentHarm',
    L('Recent self-harm', 'إيذاء النفس مؤخرًا'),
    L(
      'Have you deliberately hurt yourself recently, including today?',
      'مؤخرًا، بما فيه اليوم، هل آذيت نفسك عمدًا؟',
    ),
    L('recent deliberate self-harm', 'إيذاء النفس عمدًا في الفترة الأخيرة'),
    { ...shared, ref: 'selfHarmHistory' },
  ),
  current(
    'pastAttempt',
    L('Previous suicide attempt', 'محاولة انتحار سابقة'),
    L('Have you ever tried to end your life?', 'سبق وحاولت الانتحار؟'),
    L('a history of attempted suicide', 'محاولة انتحار سابقة'),
    { ...shared, ref: 'selfHarmHistory' },
  ),
  current(
    'recentHarmTime',
    L('Timing and care after possible self-harm', 'توقيت الإيذاء المحتمل والرعاية بعده'),
    L(
      'When might that have happened and what medical help have you had since?',
      'متى ممكن صار هالشي وش الرعاية الطبية اللي تلقّيتها بعده؟',
    ),
    L(
      'Timing and care after possible recent self-harm were described as {}.',
      'التوقيت والرعاية بعد إيذاء النفس المحتمل مؤخرًا بحسب الإفادة {}.',
    ),
    { ...shared, field: free, when: possible('recentHarm'), ref: 'selfHarmHistory' },
  ),
  current(
    'attemptTime',
    L('Most recent attempt and care', 'آخر محاولة والرعاية بعدها'),
    L(
      'When was the last attempt and what support or care did you receive?',
      'متى كانت آخر محاولة وش الدعم أو الرعاية اللي تلقّيتها؟',
    ),
    L(
      'The last attempt and subsequent care were described as {}.',
      'تفاصيل آخر محاولة والرعاية اللاحقة بحسب الإفادة {}.',
    ),
    { ...shared, field: free, when: is('pastAttempt'), ref: 'selfHarmHistory', priority: 'important' },
  ),
  current(
    'supportNow',
    L('Support available now', 'الدعم المتاح الآن'),
    L(
      'Is there someone you trust who could support you right now? No names, please.',
      'فيه أحد تثق فيه يقدر يساندك الحين؟ بدون أسماء.',
    ),
    L('a trusted person available for support now', 'شخص موثوق متاح للدعم حاليًا'),
    { ...shared, priority: 'important' },
  ),
  current(
    'supportKind',
    L('Help available', 'نوع المساندة'),
    L(
      'How could they help right now? Please leave out names and contact details.',
      'كيف يقدر يساندك الحين؟ بدون أسماء أو بيانات تواصل.',
    ),
    L('Available support was described as {}.', 'الدعم المتاح بحسب الإفادة {}.'),
    { ...shared, priority: 'important', field: free, when: is('supportNow') },
  ),
  current(
    'dangerNow',
    L('Immediate danger from others', 'خطر فوري من الآخرين'),
    L(
      'If we can speak privately, are you worried someone may hurt you right now?',
      'إذا يناسبك نتكلّم على انفراد، هل تخشى إن أحد يؤذيك الحين؟',
    ),
    L('concern about immediate harm from another person', 'خشية من أذى فوري من شخص آخر'),
    { shared: true, relevantTo: experiencePaths, ref: 'privateSafety' },
  ),
  episode(
    'deathWish',
    L('Wish to die during this period', 'تمنّي الموت خلال هذه الفترة'),
    L(
      'During this period, have you wished you were dead or would not wake up?',
      'خلال هالفترة، تمنّيت الموت أو إنك تنام وما تصحى؟',
    ),
    L('a wish to die during this period', 'تمنّي الموت خلال هذه الفترة'),
    perEpisode,
  ),
  episode(
    'suicideEarlier',
    L('Earlier suicidal thoughts', 'أفكار انتحارية سابقة'),
    L(
      'Earlier in this period, did you think about ending your life?',
      'في وقت سابق من هالفترة، فكّرت في الانتحار؟',
    ),
    L('suicidal thoughts earlier in this period', 'أفكار انتحارية في وقت سابق من هذه الفترة'),
    perEpisode,
  ),
  episode(
    'harmEarlier',
    L('Earlier self-harm thoughts', 'أفكار سابقة بإيذاء النفس'),
    L(
      'Earlier in this period, did you think about hurting yourself on purpose, even without wanting to die?',
      'في وقت سابق من هالفترة، فكّرت تؤذي نفسك عمدًا حتى لو ما كنت تبي تموت؟',
    ),
    L(
      'thoughts of deliberate self-harm earlier in this period',
      'أفكار بإيذاء النفس عمدًا في وقت سابق من هذه الفترة',
    ),
    { ...perEpisode, ref: 'selfHarmHistory' },
  ),
  episode(
    'thoughtTiming',
    L('Timing and change in these thoughts', 'توقيت هذه الأفكار وتغيّرها'),
    L(
      'When did these thoughts last come up, how often, and how have they changed?',
      'متى آخر مرّة جتك هالأفكار، وكم تتكرّر وكيف تغيّرت؟',
    ),
    L(
      'The reported timing and course of these thoughts were {}.',
      'توقيت هذه الأفكار ومسارها بحسب الإفادة {}.',
    ),
    {
      ...perEpisode,
      field: free,
      when: { op: 'any', terms: ['deathWish', 'suicideEarlier', 'harmEarlier'].map((k) => is(k)) },
    },
  ),
]

export const mentalHistory = [
  course(
    'dailyLimit',
    L('Change in daily function', 'تغيّر القدرة على أداء المهام'),
    L(
      'Compared with usual, has it been harder to manage daily tasks, work or studies during this period?',
      'مقارنة بالمعتاد، صار أصعب عليك تنجز أمورك اليومية أو شغلك أو دراستك خلال هالفترة؟',
    ),
    L(
      'difficulty with usual responsibilities during this period',
      'صعوبة أداء المسؤوليات المعتادة خلال هذه الفترة',
    ),
    perEpisode,
  ),
  course(
    'dailyTasks',
    L('Tasks and help needed', 'المهام والمساعدة المطلوبة'),
    L(
      'What could you do before, and what do you miss or need help with now?',
      'وش كنت تقدر تسوّي قبل، ووش صرت تفوّت أو تحتاج مساعدة فيه الحين؟',
    ),
    L(
      'The change in usual activities was described as {}.',
      'التغيّر في الأنشطة المعتادة بحسب الإفادة {}.',
    ),
    { ...perEpisode, field: free, when: possible('dailyLimit') },
  ),
  course(
    'selfCareChange',
    L('Difficulty with personal care', 'صعوبة العناية بالنفس'),
    L(
      'During this period, has looking after yourself, such as eating or washing, been difficult?',
      'خلال هالفترة، صعب عليك تعتني بنفسك مثل الأكل أو الاستحمام؟',
    ),
    L('difficulty with personal care during this period', 'صعوبة العناية بالنفس خلال هذه الفترة'),
    perEpisode,
  ),
  course(
    'selfCareNeeds',
    L('Personal care needs', 'احتياجات العناية بالنفس'),
    L(
      'Which needs are you finding hard to meet and what help do you have?',
      'وش الأشياء اللي صعب عليك تقوم فيها وش المساعدة المتوفّرة لك؟',
    ),
    L(
      'Personal care needs and help were described as {}.',
      'احتياجات العناية بالنفس والمساعدة بحسب الإفادة {}.',
    ),
    { ...perEpisode, field: free, when: possible('selfCareChange') },
  ),
  course(
    'socialChange',
    L('Relationships and social contact', 'العلاقات والتواصل الاجتماعي'),
    L(
      'Has anything changed in your relationships or time with others during this period?',
      'خلال هالفترة، تغيّر شي في علاقاتك أو الوقت اللي تقضيه مع الناس؟',
    ),
    L(
      'a change in relationships or social contact during this period',
      'تغيّر العلاقات أو التواصل الاجتماعي خلال هذه الفترة',
    ),
    perEpisode,
  ),
  course(
    'socialDetail',
    L('Nature of the social change', 'طبيعة التغيّر الاجتماعي'),
    L('What has changed? Please leave out names.', 'وش اللي تغيّر؟ بدون أسماء.'),
    L('The reported social change was {}.', 'التغيّر الاجتماعي المذكور هو {}.'),
    { ...perEpisode, field: free, when: is('socialChange') },
  ),
  course(
    'mentalCare',
    L('Previous help for these symptoms', 'مساعدة سابقة لهذه الأعراض'),
    L('Have you sought help for symptoms like these before?', 'سبق وطلبت مساعدة لأعراض مثل هذي؟'),
    L('previous help sought for similar symptoms', 'طلب المساعدة سابقًا لأعراض مشابهة'),
    { ...perEpisode, ref: 'mentalHistory' },
  ),
  course(
    'mentalCareDetail',
    L('Previous assessment, care and response', 'التقييم والرعاية السابقة والاستجابة'),
    L(
      'What assessment or care did you have, when, and what difference did it make?',
      'وش التقييم أو الرعاية اللي تلقّيتها، ومتى، وش اللي تغيّر بعدها؟',
    ),
    L(
      'Prior assessment, care and response were described as {}.',
      'التقييم والرعاية السابقة والاستجابة بحسب الإفادة {}.',
    ),
    { ...perEpisode, field: free, when: is('mentalCare'), ref: 'mentalHistory' },
  ),
  background(
    'mentalAdmission',
    L('Past mental health admission', 'تنويم سابق للصحة النفسية'),
    L(
      'Have you ever stayed in hospital for your mental health?',
      'سبق وتنوّمت في المستشفى عشان صحتك النفسية؟',
    ),
    L('a previous mental health admission', 'التنويم سابقًا لأسباب نفسية'),
    shared,
  ),
  background(
    'admissionContext',
    L('Timing and reason for admission', 'توقيت التنويم وسببه'),
    L('When was that and what was happening then?', 'متى كان التنويم وش كانت الظروف وقتها؟'),
    L('The admission was described as {}.', 'تفاصيل التنويم بحسب الإفادة {}.'),
    { ...shared, field: free, when: is('mentalAdmission') },
  ),
  background(
    'highEnergy',
    L('Unusually high energy', 'نشاط زائد على غير العادة'),
    L(
      'Have you ever had a stretch of unusually high energy or activity for you?',
      'سبق ومرّت عليك فترة كانت طاقتك أو حركتك فيها أكثر بكثير من عادتك؟',
    ),
    L(
      'a period of unusually increased energy or activity',
      'فترة من زيادة الطاقة أو النشاط على غير العادة',
    ),
    { ...shared, ref: 'moodHistory' },
  ),
  background(
    'lessSleepNeed',
    L('Reduced need for sleep', 'قلّة الحاجة للنوم'),
    L(
      'At that time, did you need much less sleep than usual and still feel rested?',
      'وقتها كنت تحتاج نوم أقل بكثير من المعتاد ومع هذا تصحى مرتاح؟',
    ),
    L('less need for sleep during a period of increased energy', 'قلّة الحاجة للنوم خلال فترة نشاط زائد'),
    { ...shared, when: is('highEnergy') },
  ),
  background(
    'mentalSubstances',
    L('Alcohol and other substances', 'الكحول ومواد أخرى'),
    L(
      'If you are comfortable discussing this in private, have you used alcohol or other substances that could affect how you feel?',
      'إذا يناسبك نتكلّم على انفراد، سبق واستخدمت كحول أو مواد ثانية ممكن تأثّر على شعورك؟',
    ),
    L(
      'use of alcohol or other substances that could affect mood',
      'استخدام الكحول أو مواد أخرى قد تؤثّر في المزاج',
    ),
    shared,
  ),
  background(
    'substancePattern',
    L('Use and recent changes', 'نمط الاستخدام والتغيّرات الأخيرة'),
    L(
      'What have you used, how often, and when did you last use it or change the amount?',
      'وش استخدمت، وكم مرّة، ومتى آخر استخدام أو تغيير في الكمية؟',
    ),
    L('The reported pattern of use was {}.', 'نمط الاستخدام بحسب الإفادة {}.'),
    { ...shared, field: free, when: is('mentalSubstances') },
  ),
  group('family', 'mentalHistory')(
    'mentalFamily',
    L('Family mental health history', 'التاريخ النفسي للعائلة'),
    L(
      'To your knowledge, has anyone in your family had difficulties with mood or anxiety?',
      'على حدّ علمك، أحد من العائلة واجه صعوبات مع المزاج أو القلق؟',
    ),
    L('a family history of mood or anxiety difficulties', 'تاريخ عائلي لصعوبات في المزاج أو القلق'),
    shared,
  ),
  group('family', 'mentalHistory')(
    'mentalRelative',
    L('Family relationship and concern', 'صلة القرابة وطبيعة المشكلة'),
    L(
      'What was the relationship and what did they experience? No names, please.',
      'وش صلة القرابة وش كانت المشكلة؟ بدون أسماء.',
    ),
    L('The family account was {}.', 'تفاصيل التاريخ العائلي بحسب الإفادة {}.'),
    { ...shared, field: free, when: is('mentalFamily') },
  ),
]

// Permission and the account belong to this event, independently of the person's own description.
const collateral = group('witness', 'privateSafety', 'important', 'panicAttacks')
const also = experiencePaths.filter((p) => p !== 'panicAttacks')
const direct = { also, witness: true, when: is('mentalWitness') }
export const mentalWitness = [
  collateral(
    'mentalWitness',
    L('Permission and available witness', 'الموافقة وتوفّر شاهد'),
    L(
      'Would you like us to hear separately from someone available who saw what happened? We do not need names.',
      'ودّك نسمع على انفراد من أحد موجود شاف اللي صار؟ ما نحتاج أسماء.',
    ),
    L('agreement to hear from an available witness', 'الموافقة على سماع إفادة شاهد متاح'),
    { also },
  ),
  collateral(
    'observedDanger',
    L('Immediate concern reported by witness', 'قلق فوري لدى الشاهد'),
    L(
      'Have you seen or heard anything yourself that makes you concerned someone may be hurt right now?',
      'شفت أو سمعت بنفسك شي يخليك تخشى إن أحد يتأذّى الحين؟',
    ),
    L(
      'a concern about immediate harm based on direct observation',
      'خشية من أذى فوري بناءً على ملاحظة مباشرة',
    ),
    { ...direct, priority: 'critical' },
  ),
  collateral(
    'observedCourse',
    L('First-hand account', 'مشاهدات مباشرة'),
    L(
      'What did you notice yourself before, during and after this? How did that differ from usual? Please leave out names.',
      'وش لاحظت بنفسك قبل اللي صار وأثناءه وبعده؟ وش اختلف عن المعتاد؟ بدون أسماء.',
    ),
    L('The observations and sequence were described as {}.', 'المشاهدات وتسلسلها بحسب الإفادة {}.'),
    { ...direct, field: free },
  ),
]
