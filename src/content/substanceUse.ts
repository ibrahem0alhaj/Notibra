import { L, type Symptom } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { safetyPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'poisoningSigns', 'critical', 'substanceUse')
const ask = group('substances', 'substanceHistory', 'important', 'substanceUse')
const witness = group('witness', 'poisoningSigns', 'critical', 'substanceUse')
const used = { when: is('useEpisode') }
const details = { ...used, field: free }
const direct = { when: is('mentalWitness'), witness: true }
const past = group('history', 'substanceHistory')
const lifetime: { relevantTo: Symptom[] } = { relevantTo: ['substanceUse'] }

// A general history, a denial or an uncertain substance name must never gate acute concerns.
export const substanceOpening = [
  check(
    'useEpisode',
    L('Use around this episode', 'الاستخدام في هذه الفترة'),
    L(
      'We can speak privately and skip any question. Around this time, did you use alcohol, a medicine differently from how it was prescribed, or another substance for its effects?',
      'نقدر نتكلّم على انفراد وتتجاوز أي سؤال. قريب من هالوقت، استخدمت كحول أو دواء بطريقة غير الموصوفة لك أو مادة ثانية عشان تأثيرها؟',
    ),
    L(
      'use of alcohol, a medicine other than as prescribed, or another substance for its effects around this time',
      'تناول الكحول أو استخدام دواء بغير الطريقة الموصوفة أو مادة أخرى لتأثيرها في هذه الفترة',
    ),
    { ref: 'substanceHistory' },
  ),
  check(
    'possiblePoison',
    L('Possible harmful exposure', 'احتمال التعرّض لمادة مؤذية'),
    L(
      'Is there a concern you may recently have taken something harmful or too much of something, even by accident or without symptoms?',
      'فيه احتمال إنك أخذت مؤخرًا شي يضرّك أو كمية زائدة، حتى لو بالغلط أو ما حسّيت بأعراض؟',
    ),
    L(
      'concern about a recent harmful exposure or excessive amount',
      'خشية من تعرّض حديث لمادة مؤذية أو تناول كمّية زائدة',
    ),
    { also: safetyPaths },
  ),
  check(
    'useBreathing',
    L('Breathing difficulty', 'صعوبة التنفّس'),
    L(
      'During this episode, was breathing unusually slow or difficult at any point, including now?',
      'خلال هالفترة، صار تنفّسك بطيء على غير عادتك أو صعب في أي وقت، حتى الحين؟',
    ),
    L(
      'unusually slow or difficult breathing during this episode',
      'بطء غير معتاد أو صعوبة في التنفّس خلال هذه الفترة',
    ),
    { also: safetyPaths, ref: 'opioidExposure' },
  ),
  check(
    'useAwareness',
    L('Loss of consciousness', 'فقد الوعي'),
    L(
      'Did you lose consciousness at any point during this episode, even briefly?',
      'خلال هالفترة، فقدت الوعي ولو للحظات؟',
    ),
    L('loss of consciousness during this episode', 'فقد الوعي خلال هذه الفترة'),
    { also: safetyPaths },
  ),
  check(
    'alcoholReduction',
    L('Recent change in regular drinking', 'تغيّر حديث في تناول الكحول بانتظام'),
    L(
      'Have you recently stopped or cut down after drinking alcohol regularly?',
      'إذا كنت تتناول الكحول بانتظام، هل وقّفت أو قلّلت الكميّة مؤخرًا؟',
    ),
    L(
      'recently stopping or reducing regular alcohol intake',
      'التوقّف عن تناول الكحول بانتظام أو تقليله مؤخرًا',
    ),
    { ref: 'alcoholChange' },
  ),
  check(
    'withdrawalSigns',
    L('Marked symptoms after a reduction', 'أعراض واضحة بعد التقليل'),
    L(
      'After stopping or cutting down on alcohol, did you shake visibly, become unusually restless or sense things others did not notice?',
      'بعد ما وقّفت الكحول أو قلّلته، صارت عندك رجفة واضحة أو تململ غير معتاد أو حسّيت بأشياء ما لاحظها غيرك؟',
    ),
    L(
      'visible shaking, unusual restlessness or altered perceptions after stopping or reducing alcohol',
      'رجفة واضحة أو تململ غير معتاد أو تغيّر الإدراك بعد إيقاف الكحول أو تقليله',
    ),
    { ref: 'alcoholChange', when: possible('alcoholReduction') },
  ),
  check(
    'medicineSymptoms',
    L('Symptoms after reducing a medicine', 'أعراض بعد تقليل دواء'),
    L(
      'Did new or different symptoms start after you recently reduced or stopped a regular medicine, such as a sleeping tablet or an opioid pain medicine?',
      'بعد ما قلّلت أو وقّفت مؤخرًا دواء تستخدمه بانتظام، مثل منوّم أو مسكّن أفيوني، ظهرت أعراض جديدة أو مختلفة؟',
    ),
    L(
      'new or different symptoms after recently reducing or stopping a regular medicine',
      'أعراض جديدة أو مختلفة بعد تقليل دواء منتظم أو إيقافه مؤخرًا',
    ),
    { ref: 'medicineReduction' },
  ),
]
export const substanceHistory = [
  ask(
    'useAgent',
    L('Substances and forms', 'المواد وأشكالها'),
    L(
      'What did you use this time? Give any names or descriptions you know, including medicines bought without a prescription.',
      'وش استخدمت هالمرّة؟ اذكر اللي تعرفه من أسماء المواد أو أوصافها، حتى الأدوية اللي أخذتها بدون وصفة.',
    ),
    L('The substances or products were described as {}.', 'وصف المواد أو المستحضرات بحسب الإفادة {}.'),
    details,
  ),
  ask(
    'lastUse',
    L('Last use of each substance', 'آخر استخدام لكل مادة'),
    L(
      'When did you last use each one? Roughly when was that compared with the start of any symptoms?',
      'متى آخر مرّة استخدمت كل مادة؟ وتقريبًا متى كان هذا بالنسبة لبداية أي أعراض؟',
    ),
    L(
      'Last use and timing relative to symptoms were described as {}.',
      'آخر استخدام وتوقيته بالنسبة للأعراض بحسب الإفادة {}.',
    ),
    details,
  ),
  ask(
    'useAmount',
    L('Most recent amount and strength', 'الكمّية والتركيز في آخر مرّة'),
    L(
      'About how much of each did you take last time? What were the units, size or strength, if known?',
      'تقريبًا كم أخذت من كل مادة آخر مرّة؟ وش الوحدة أو الحجم أو التركيز إذا تعرفه؟',
    ),
    L(
      'The last amounts and strengths were described as {}.',
      'الكميّات والتركيزات في آخر استخدام بحسب الإفادة {}.',
    ),
    details,
  ),
  ask(
    'useRoute',
    L('How each was taken', 'طريقة استخدام كل مادة'),
    L(
      'How did you take each one, for example by mouth or by inhaling it?',
      'كيف استخدمت كل مادة، مثلًا عن طريق الفم أو الاستنشاق؟',
    ),
    L('Routes of use were described as {}.', 'طرق الاستخدام بحسب الإفادة {}.'),
    details,
  ),
  ask(
    'usePattern',
    L('Usual amounts and frequency', 'الكمّيات والتكرار المعتادان'),
    L(
      'Before this episode, how much and how often did you use each one, if at all? For how long?',
      'قبل هالفترة، إذا كنت تستخدم أي مادة منها، كم كانت الكمّية وكم مرّة ومن متى؟',
    ),
    L(
      'The previous amounts, frequency and duration were described as {}.',
      'الكميّات والتكرار والمدّة قبل هذه الفترة بحسب الإفادة {}.',
    ),
    details,
  ),
  ask(
    'useShift',
    L('Change from usual use', 'تغيّر عن نمط الاستخدام المعتاد'),
    L(
      'Was there any change from that pattern, including a first use or a break?',
      'تغيّر شي عن هالنمط، مثل استخدام لأوّل مرّة أو انقطاع؟',
    ),
    L('a change from the previous pattern of use', 'تغيّر عن نمط الاستخدام السابق'),
    used,
  ),
  ask(
    'useShiftTiming',
    L('Sequence of changes', 'تسلسل التغيّرات'),
    L(
      'What changed and when? How long did the new pattern last?',
      'وش تغيّر ومتى؟ وكم استمرّ النمط الجديد؟',
    ),
    L(
      'The change in use and its course were described as {}.',
      'تغيّر الاستخدام ومساره بحسب الإفادة {}.',
    ),
    { when: is('useShift'), field: free },
  ),
  ask(
    'useOverlap',
    L('Substances used close together', 'استخدام مواد في أوقات متقاربة'),
    L(
      'Did you use more than one substance close together, including alcohol or prescribed medicines?',
      'استخدمت أكثر من مادة في أوقات متقاربة، بما فيها الكحول أو الأدوية الموصوفة؟',
    ),
    L('use of more than one substance close together', 'استخدام أكثر من مادة في أوقات متقاربة'),
    used,
  ),
  ask(
    'useOverlapTiming',
    L('Combination and order', 'المواد وترتيب استخدامها'),
    L('Which ones, in what order and how far apart?', 'وش المواد، وبأي ترتيب، وكم كان الوقت بينها؟'),
    L(
      'The substances, order and intervals were described as {}.',
      'المواد وترتيبها والفواصل بينها بحسب الإفادة {}.',
    ),
    { when: is('useOverlap'), field: free },
  ),
  ask(
    'opioidReturn',
    L('Opioids after a break', 'العودة للأفيونيات بعد انقطاع'),
    L(
      'This time, did you take an opioid, including an opioid pain medicine, after a long break from using it?',
      'هالمرّة، أخذت مادة أفيونية، حتى لو كانت مسكّن أفيوني، بعد انقطاع طويل عنها؟',
    ),
    L('opioid use after a prolonged break', 'استخدام مادة أفيونية بعد انقطاع طويل'),
    { ...used, ref: 'opioidExposure', priority: 'critical' },
  ),
  ask(
    'opioidOverlap',
    L('Opioids with alcohol or sedatives', 'الأفيونيات مع الكحول أو المهدّئات'),
    L(
      'Did you take any opioid close in time to alcohol or a sedative, such as a sleeping tablet?',
      'أخذت أي مادة أفيونية بوقت قريب من تناول كحول أو مهدّئ مثل المنوّم؟',
    ),
    L(
      'opioid use close in time to alcohol or a sedative',
      'استخدام مادة أفيونية في وقت قريب من تناول الكحول أو مهدّئ',
    ),
    { ...used, ref: 'opioidExposure', priority: 'critical' },
  ),
  ask(
    'injectedUse',
    L('Injection during this period', 'الحقن خلال هذه الفترة'),
    L(
      'If you feel comfortable telling me in private, did you inject any of these substances this time?',
      'إذا يناسبك تقول لي على انفراد، استخدمت أي مادة منها بالحقن هالمرّة؟',
    ),
    L('injection of a substance during this period', 'استخدام مادة بالحقن خلال هذه الفترة'),
    { ...used, ref: 'substanceGoals' },
  ),
  ask(
    'sharedKit',
    L('Shared injection equipment', 'مشاركة أدوات الحقن'),
    L(
      'Did you share needles, syringes or other injecting equipment with anyone this time?',
      'هالمرّة، شاركت أحد في إبر أو محاقن أو أدوات ثانية للحقن؟',
    ),
    L('sharing injection equipment during this period', 'مشاركة أدوات الحقن خلال هذه الفترة'),
    { ref: 'injectionExposure', priority: 'critical', when: is('injectedUse') },
  ),
  ask(
    'kitTiming',
    L('Equipment and last contact', 'الأدوات وآخر مشاركة'),
    L(
      'What was shared and when was the last time? No names, please.',
      'وش الأدوات اللي تشاركتوها ومتى آخر مرّة؟ بدون أسماء.',
    ),
    L(
      'The equipment and last possible exposure were described as {}.',
      'الأدوات وآخر تعرّض محتمل بحسب الإفادة {}.',
    ),
    { ref: 'injectionExposure', when: possible('sharedKit'), field: free },
  ),
  ask(
    'exposureCourse',
    L('Possible exposure and recovery', 'التعرّض المحتمل والتعافي'),
    L(
      'What might have been taken, how much and when? What happened next, what help was given and how are things now?',
      'وش ممكن تكون أخذت وكم الكمية ومتى؟ وش صار بعدها ووش المساعدة اللي تلقّيتها وكيف حالك الحين؟',
    ),
    L(
      'The possible exposure, course and care were described as {}.',
      'التعرّض المحتمل والمسار والرعاية بحسب الإفادة {}.',
    ),
    {
      ref: 'poisoningSigns',
      also: safetyPaths,
      field: free,
      when: possible('possiblePoison', 'useBreathing', 'useAwareness', 'changeSeizure'),
    },
  ),
  ask(
    'reductionTiming',
    L('Last drink and changes since', 'آخر تناول للكحول وما تلاه'),
    L(
      'When was your last drink and when did the amount change? What happened since, including any sweating, nausea or shaking?',
      'متى آخر مرّة تناولت الكحول ومتى تغيّرت الكمية؟ وش صار بعدها، مثل تعرّق أو غثيان أو رجفة؟',
    ),
    L(
      'Last alcohol intake, reduction and subsequent symptoms were described as {}.',
      'آخر تناول للكحول وتقليل الكمّية والأعراض التالية بحسب الإفادة {}.',
    ),
    { ref: 'alcoholChange', when: possible('alcoholReduction'), field: free },
  ),
  ask(
    'medicineSequence',
    L('Medicine and symptom timing', 'توقيت الدواء والأعراض'),
    L(
      'Which medicine changed, when was your last dose, and what was different from your usual symptoms?',
      'وش الدواء اللي تغيّر ومتى آخر جرعة؟ ووش اللي اختلف عن أعراضك المعتادة؟',
    ),
    L(
      'Medicine changes and symptom timing were described as {}.',
      'تغيّر الدواء وتوقيت الأعراض بحسب الإفادة {}.',
    ),
    { ref: 'medicineReduction', field: free, when: possible('medicineSymptoms') },
  ),
  ask(
    'useUrge',
    L('Strong urge', 'رغبة ملحّة'),
    L(
      'During this time, have you felt a strong urge to use anything?',
      'خلال هالفترة، حسّيت برغبة قويّة في استخدام أي مادة؟',
    ),
    L(
      'a strong urge to use a substance during this period',
      'رغبة ملحّة في استخدام مادة خلال هذه الفترة',
    ),
    { ref: 'saudiSubstances' },
  ),
  ask(
    'useControl',
    L('Difficulty controlling use', 'صعوبة التحكّم بالاستخدام'),
    L(
      'Was it difficult to keep to the amount or frequency you intended?',
      'صعب عليك تلتزم بالكمّية أو عدد المرّات اللي كنت ناوي عليها؟',
    ),
    L(
      'difficulty keeping to the intended amount or frequency',
      'صعوبة الالتزام بالكمّية أو التكرار المقصود',
    ),
    { ...used, ref: 'saudiSubstances' },
  ),
  ask(
    'useImpact',
    L('Effects and circumstances', 'الآثار والظروف'),
    L(
      'What was happening when you felt the urge or used it? What effects, wanted or unwanted, did you notice on your health, sleep or daily life?',
      'وش كان يصير وقت الرغبة أو الاستخدام؟ وش الآثار اللي لاحظتها على صحّتك أو نومك أو يومك، سواء كنت تبيها أو لا؟',
    ),
    L('The circumstances and effects were described as {}.', 'الظروف والآثار بحسب الإفادة {}.'),
    { field: free, when: possible('useEpisode', 'useUrge') },
  ),
  ask(
    'useGoals',
    L('Personal priorities', 'الأولويات الشخصية'),
    L(
      'What would you like help with, if anything? Is there anything you would like to change?',
      'وش ودّك نساعدك فيه، إذا فيه شي؟ وفيه شي ودّك تغيّره؟',
    ),
    L('Personal priorities were described as {}.', 'الأولويات الشخصية بحسب الإفادة {}.'),
    { ref: 'substanceGoals', field: free },
  ),
  past(
    'priorOverdose',
    L('Previous possible overdose', 'احتمال جرعة زائدة سابقة'),
    L(
      'On any earlier occasion, did you or someone else think you might have taken too much of a substance?',
      'سبق بوقت ثاني إنك أنت أو أحد غيرك ظنّ إنك أخذت كمّية زائدة من مادة؟',
    ),
    L('a previous concern about a possible overdose', 'خشية سابقة من احتمال تناول جرعة زائدة'),
    lifetime,
  ),
  past(
    'priorWithdrawal',
    L('Earlier complications after reducing alcohol', 'مضاعفات سابقة بعد تقليل الكحول'),
    L(
      'On any previous occasion, did you have a seizure or severe confusion after reducing or stopping alcohol?',
      'في مرّة سابقة، صار لك تشنّج أو تشوّش شديد بعد تقليل الكحول أو إيقافه؟',
    ),
    L(
      'a past seizure or severe confusion after reducing or stopping alcohol',
      'تشنّج أو تشوّش شديد سابق بعد تقليل الكحول أو إيقافه',
    ),
    { ...lifetime, ref: 'withdrawalHistory' },
  ),
  past(
    'priorUseCare',
    L('Earlier events and care', 'الأحداث السابقة والرعاية'),
    L(
      'When did each event happen and what care did you get?',
      'متى صار كل موقف ووش الرعاية اللي تلقّيتها؟',
    ),
    L('Previous events and care were described as {}.', 'الأحداث السابقة والرعاية بحسب الإفادة {}.'),
    { ...lifetime, field: free, when: possible('priorWithdrawal', 'priorOverdose') },
  ),
  witness(
    'observedPoison',
    L('Witness concern about poisoning', 'خشية الشاهد من التسمّم'),
    L(
      'From what you saw yourself, are you concerned the person recently took something harmful or too much of something?',
      'من اللي شفته بنفسك، تخشى إن الشخص أخذ مؤخرًا شي يضرّه أو كمّية زائدة؟',
    ),
    L(
      'concern about recent poisoning based on direct observation',
      'خشية من تسمّم حديث بناءً على ملاحظة مباشرة',
    ),
    { ...direct, also: safetyPaths },
  ),
  witness(
    'observedUseBreathing',
    L('Slow or difficult breathing observed', 'ملاحظة بطء أو صعوبة التنفّس'),
    L(
      'Did you personally see unusually slow or difficult breathing during this episode?',
      'لاحظت بنفسك بطء غير معتاد أو صعوبة في تنفّس الشخص خلال هالفترة؟',
    ),
    L(
      'unusually slow or difficult breathing during this episode',
      'بطء غير معتاد أو صعوبة في التنفّس خلال هذه الفترة',
    ),
    { ...direct, also: safetyPaths },
  ),
  witness(
    'observedUseTiming',
    L('What the witness saw and when', 'ما لاحظه الشاهد وتوقيته'),
    L(
      'What, if anything, did you personally see being taken, and when in relation to the changes you saw? Please leave out names.',
      'وش شفت الشخص يأخذ بنفسك، إن وُجد؟ ومتى بالنسبة للتغيّرات اللي لاحظتها؟ بدون أسماء.',
    ),
    L(
      'The direct account of possible use and timing was {}.',
      'المشاهدة المباشرة للاستخدام المحتمل وتوقيته بحسب الإفادة {}.',
    ),
    { ...direct, field: free, priority: 'important', ref: 'substanceHistory' },
  ),
]
