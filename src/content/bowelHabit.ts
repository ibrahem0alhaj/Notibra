import { L, type Symptom } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import { is, possible } from './sources.ts'

const urgent = group('urgent', 'constipationNiddk', 'critical', 'constipation')
const stool = group('bowel', 'constipationHistory', 'important', 'constipation')
const change = group('bowel', 'habitHistory', 'important', 'bowelHabit')
const habits = group('exposures', 'constipationNiddk', 'important', 'constipation')
const both: Symptom[] = ['bowelHabit']
const transit: Symptom[] = [...both, 'distension']
const detail = { field: free }
const pattern = { also: both }
const habitDetail = { ...detail, ...pattern }

// Today's ability, last passage and the pattern over a week are different observations.
export const transitChecks = [
  urgent(
    'noGasNow',
    L('Unable to pass gas now', 'تعذّر إخراج الغازات الآن'),
    L('Are you unable to pass any gas at all right now?', 'هل يتعذّر عليك إخراج الغازات تمامًا الآن؟'),
    L('a current inability to pass any gas', 'تعذّر إخراج أي غازات حاليًا'),
    { also: transit },
  ),
  urgent(
    'noStoolNow',
    L('Unable to pass stool now', 'تعذّر التبرّز الآن'),
    L(
      'Right now, are you unable to pass any stool at all, even when you try?',
      'الآن هل يتعذّر عليك التبرّز تمامًا حتى مع المحاولة؟',
    ),
    L('a current inability to pass any stool despite trying', 'تعذّر التبرّز حاليًا رغم المحاولة'),
    { also: transit, ref: 'stomach' },
  ),
  urgent(
    'constantBellyPain',
    L('Continuous abdominal pain', 'ألم بطني متواصل'),
    L(
      'Have you had abdominal pain that does not let up during this episode?',
      'خلال هالنوبة، جاك ألم في البطن استمر بدون ما يخف؟',
    ),
    L('unremitting abdominal pain during this episode', 'ألم بطني متواصل خلال النوبة'),
    { also: transit },
  ),
  urgent(
    'visibleNow',
    L('Visible increase now', 'زيادة ظاهرة في حجم البطن الآن'),
    L(
      'Does your abdomen look larger than usual right now, whether or not you feel bloated?',
      'هل شكل بطنك أكبر من المعتاد الآن، سواء تحس بانتفاخ أو لا؟',
    ),
    L(
      'a visible increase in abdominal size now compared with usual',
      'زيادة ظاهرة في حجم البطن الآن مقارنة بالمعتاد',
    ),
    { also: transit, ref: 'gasSymptoms' },
  ),
  urgent(
    'visibleEarlier',
    L('Visible increase earlier', 'زيادة ظاهرة سابقة في حجم البطن'),
    L(
      'Earlier in this episode, did your abdomen look larger than usual at any point?',
      'في وقت سابق من هالنوبة، لاحظت إن حجم بطنك كبر عن المعتاد ولو لفترة؟',
    ),
    L(
      'an earlier visible increase in abdominal size during this episode',
      'زيادة ظاهرة سابقة في حجم البطن خلال النوبة',
    ),
    { also: transit, ref: 'gasSymptoms' },
  ),
  urgent(
    'severeDifficulty',
    L('New or worsening severe difficulty', 'صعوبة شديدة جديدة أو متزايدة'),
    L(
      'Has passing stool recently become very difficult, or has severe difficulty got worse?',
      'هل التبرّز صار صعب جدًا مؤخرًا، أو زادت صعوبة شديدة كانت موجودة؟',
    ),
    L('new or worsening severe difficulty passing stool', 'صعوبة شديدة جديدة أو متزايدة في التبرّز'),
    { ...pattern, ref: 'constipationHistory' },
  ),
  urgent(
    'lowBackBowel',
    L('Lower back pain', 'ألم أسفل الظهر'),
    L('Have you had lower back pain during this episode?', 'صار عندك ألم أسفل الظهر خلال هالنوبة؟'),
    L('lower back pain during this episode', 'ألم أسفل الظهر خلال النوبة'),
  ),
  urgent(
    'bowelNight',
    L('Woken by bowel symptoms', 'الاستيقاظ بسبب أعراض الأمعاء'),
    L(
      'Has an urge to pass stool woken you from sleep this time?',
      'هالمرة صحّتك الحاجة للتبرّز من النوم؟',
    ),
    L('waking from sleep with an urge to pass stool', 'الاستيقاظ من النوم بسبب الحاجة للتبرّز'),
    { ...pattern, ref: 'looseHistory' },
  ),
]

export const bowelHistory = [
  stool(
    'lastStool',
    L('Last stool', 'آخر تبرّز'),
    L(
      'When did you last pass any stool, even a small amount? What was it like?',
      'متى آخر مرة تبرّزت ولو كمية بسيطة؟ وكيف كان البراز؟',
    ),
    L('Last stool and its appearance were described as {}.', 'وصف وقت آخر تبرّز وشكل البراز {}.'),
    { ...detail, also: transit, ref: 'emesis' },
  ),
  stool(
    'lastGas',
    L('Last passage of gas', 'آخر خروج للغازات'),
    L(
      'When did you last pass gas and how has that changed from usual?',
      'متى آخر مرة طلعت غازات؟ ووش تغيّر عن عادتك؟',
    ),
    L(
      'Last passage of gas and change from usual were described as {}.',
      'الإفادة عن آخر خروج للغازات والتغيّر عن المعتاد {}.',
    ),
    { ...detail, also: transit, ref: 'emesis' },
  ),
  stool(
    'stoolsWeek',
    L('Stools in seven days', 'مرات التبرّز في سبعة أيام'),
    L(
      'How many times did you pass stool in the last seven days, including today?',
      'كم مرة تبرّزت في آخر سبعة أيام بما فيها اليوم؟',
    ),
    L(
      'The reported number of bowel movements in the past seven days was {}.',
      'عدد مرات التبرّز المذكور خلال الأيام السبعة الماضية {}.',
    ),
    { ...pattern, field: number(0, 1400, 'times', 'مرة') },
  ),
  stool(
    'frequencyChange',
    L('Frequency this episode', 'عدد المرات خلال النوبة'),
    L(
      'During this episode, how often do you go on a typical day or week? What changed compared with usual?',
      'خلال هالنوبة، كم مرة تتبرّز عادة في اليوم أو الأسبوع؟ وش تغيّر عن المعتاد؟',
    ),
    L(
      'Frequency during the episode compared with usual was described as {}.',
      'وصف عدد مرات التبرّز خلال النوبة مقارنة بالمعتاد {}.',
    ),
    habitDetail,
  ),
  stool(
    'bowelForm',
    L('Stool form this episode', 'قوام البراز خلال النوبة'),
    L(
      'Which best describes the stools you have passed during this episode?',
      'وش أقرب وصف لقوام البراز اللي خرج خلال هالنوبة؟',
    ),
    L('Stools during the episode were described as {}.', 'وُصف البراز خلال النوبة بأنه {}.'),
    {
      ...pattern,
      field: choice({
        hard: L('always hard, dry or lumpy', 'صلب أو جاف أو متكتّل طوال الوقت'),
        formed: L('consistently formed and soft', 'متماسك وليّن طوال الوقت'),
        loose: L('always loose or watery', 'رخو أو مائي طوال الوقت'),
        mixed: L('variable in consistency', 'متغيّر القوام'),
        other: L('of another consistency', 'بقوام آخر'),
      }),
    },
  ),
  stool(
    'formDetail',
    L('Variation and shape', 'اختلاف القوام والشكل'),
    L(
      'Describe the different stools. How did their form, width and amount change?',
      'صف أشكال البراز المختلفة. كيف تغيّر القوام والسماكة والكمية؟',
    ),
    L(
      'Variation in stool appearance and amount was described as {}.',
      'وصف اختلاف شكل البراز وكميته {}.',
    ),
    { ...habitDetail, when: { op: 'any', terms: [is('bowelForm', 'mixed'), is('bowelForm', 'other')] } },
  ),
  stool(
    'strain',
    L('Straining', 'الحزق'),
    L('Have you needed to strain or push hard to pass stool?', 'تحتاج تحزق أو تشد بقوة عشان تتبرّز؟'),
    L('straining to pass stool', 'الحزق أثناء التبرّز'),
    pattern,
  ),
  stool(
    'strainDetail',
    L('Effort and time', 'الجهد والوقت'),
    L(
      'How often do you strain, for how long and how is this different from usual?',
      'كم مرة تحتاج تحزق وكم يستمر؟ وش الفرق عن عادتك؟',
    ),
    L('The account of effort and time spent straining was {}.', 'الإفادة عن جهد الحزق ومدته {}.'),
    { ...habitDetail, when: is('strain') },
  ),
  stool(
    'incompleteEmptying',
    L('Incomplete emptying', 'عدم اكتمال الإخراج'),
    L(
      'After passing stool, do you feel that some stool is still left?',
      'بعد ما تخلّص، تحس إن باقي براز ما طلع؟',
    ),
    L('a sensation of incomplete emptying after passing stool', 'شعور بعدم اكتمال الإخراج بعد التبرّز'),
    pattern,
  ),
  stool(
    'emptyingDetail',
    L('Residual sensation', 'الإحساس بعد التبرّز'),
    L(
      'How often does that feeling occur, how long does it last and what happens when you try again?',
      'كم يتكرر هالشعور وكم يستمر؟ وش يصير إذا حاولت تتبرّز مرة ثانية؟',
    ),
    L(
      'The sensation after defecation and any further attempts were described as {}.',
      'وصف الإحساس بعد التبرّز وأي محاولات أخرى {}.',
    ),
    { ...habitDetail, when: is('incompleteEmptying') },
  ),
  stool(
    'manualHelp',
    L('Help with emptying · ask privately', 'المساعدة في الإخراج · يُسأل على انفراد'),
    L(
      'In private, if comfortable answering, do you ever need to use your hand to help stool pass?',
      'على انفراد وإذا يناسبك تجاوب، تحتاج أحيانًا تساعد بيدك عشان يخرج البراز؟',
    ),
    L('use of a hand to help pass stool', 'الاستعانة باليد لإخراج البراز'),
  ),
  stool(
    'painPassing',
    L('Pain on passing stool', 'ألم عند التبرّز'),
    L('Does it hurt to pass stool?', 'تحس بألم لما تتبرّز؟'),
    L('pain on passing stool', 'ألم عند التبرّز'),
    { ...pattern, ref: 'constipationNiddk' },
  ),
  stool(
    'passingDetail',
    L('Site and severity', 'موضع الألم وشدّته'),
    L(
      'Where does it hurt, how severe is it and how long does it continue afterwards?',
      'وين مكان الألم ووش شدّته؟ وكم يستمر بعد التبرّز؟',
    ),
    L('Pain with stool passage was described as {}.', 'وصف الألم المصاحب للتبرّز {}.'),
    { ...habitDetail, when: is('painPassing') },
  ),
  stool(
    'usualBowelEffort',
    L('Effort before this episode', 'الجهد قبل النوبة'),
    L(
      'Before this episode, how easy was it to pass stool and feel finished?',
      'قبل هالنوبة، كيف كانت سهولة التبرّز والإحساس إنك خلصت؟',
    ),
    L('Usual effort and emptying were described as {}.', 'وصف الجهد والإفراغ في العادة {}.'),
    detail,
  ),
  stool(
    'unsuccessfulAttempts',
    L('Unsuccessful attempts', 'محاولات دون تبرّز'),
    L(
      'Have you tried to pass stool without anything coming out during this episode?',
      'خلال هالنوبة، حاولت تتبرّز وما طلع شيء؟',
    ),
    L('attempts to pass stool without any output', 'محاولات للتبرّز دون خروج براز'),
  ),
  stool(
    'attemptPattern',
    L('Timing of attempts', 'توقيت المحاولات'),
    L(
      'How often has that happened, when was the last attempt and what did you feel at the time?',
      'كم مرة صار هذا؟ متى آخر محاولة ووش حسّيت وقتها؟',
    ),
    L(
      'Unsuccessful attempts and accompanying sensations were described as {}.',
      'وصف المحاولات دون تبرّز وما رافقها من إحساس {}.',
    ),
    { ...detail, when: is('unsuccessfulAttempts') },
  ),
  stool(
    'constipationCourse',
    L('Course of difficulty', 'مسار صعوبة التبرّز'),
    L(
      'How has the difficulty changed? Have there been similar spells, and how were you in between?',
      'كيف تغيّرت الصعوبة؟ سبق مرّت عليك فترات مشابهة؟ وكيف كنت بينها؟',
    ),
    L('The course of difficulty passing stool was described as {}.', 'الإفادة عن مسار صعوبة التبرّز {}.'),
    detail,
  ),
  change(
    'habitCourse',
    L('Persistence of change', 'استمرار التغيّر'),
    L(
      'Since this started, has the change continued, come and gone, or stopped?',
      'من بداية التغيّر، استمر أو صار يروح ويرجع أو انتهى؟',
    ),
    L('The reported bowel pattern was {}.', 'نمط التبرّز حسب الإفادة {}.'),
    {
      ref: 'bowelSymptoms',
      priority: 'critical',
      field: choice({
        persistent: L('persistently different from usual', 'مختلف عن المعتاد باستمرار'),
        intermittent: L(
          'intermittently different with returns to usual',
          'متغيّر على فترات مع عودة للمعتاد',
        ),
        ended: L('previously different but now back to usual', 'مختلف سابقًا وعاد الآن للمعتاد'),
        unchanged: L('unchanged from usual', 'دون تغيّر عن المعتاد'),
      }),
    },
  ),
  change(
    'habitGaps',
    L('Bouts and gaps', 'النوبات والفواصل'),
    L(
      'How often does the change return, how long do bouts and gaps last, and when was the most recent one?',
      'كم يتكرر التغيّر وكم تستمر النوبات والفواصل؟ ومتى كانت آخر نوبة؟',
    ),
    L('Timing of bouts and intervals was reported as {}.', 'توقيت النوبات والفواصل حسب الإفادة {}.'),
    { ...detail, when: is('habitCourse', 'intermittent') },
  ),
  change(
    'habitProgress',
    L('Progression', 'تطوّر التغيّر'),
    L(
      'What has changed since the first days, including any gradual worsening?',
      'وش تغيّر من الأيام الأولى؟ وهل زاد التغيّر بالتدريج؟',
    ),
    L('Progression of the bowel change was described as {}.', 'وصف تطوّر التغيّر في التبرّز {}.'),
    { ...detail, when: is('habitCourse', 'persistent') },
  ),
  change(
    'alternating',
    L('Alternating hard and loose stools', 'تناوب البراز الصلب والرخو'),
    L(
      'Have hard stools alternated with loose or watery stools during this episode?',
      'خلال هالنوبة، تناوب عندك البراز الصلب مع البراز الرخو أو المائي؟',
    ),
    L('alternating hard and loose stools this episode', 'تناوب البراز الصلب والرخو خلال النوبة'),
    { also: ['constipation'] },
  ),
  change(
    'alternatingDetail',
    L('Sequence of stool changes', 'ترتيب تغيّرات البراز'),
    L(
      'Which came first? How long did each phase last and how did it relate to any medicines you used?',
      'وش جاء أول؟ كم استمرت كل فترة ومتى كانت بالنسبة للأدوية اللي استخدمتها؟',
    ),
    L(
      'The sequence of stool changes and medicine use was described as {}.',
      'وصف ترتيب تغيّرات البراز وتوقيت الأدوية {}.',
    ),
    { ...detail, also: ['constipation'], when: is('alternating') },
  ),
  change(
    'calibreChange',
    L('Shape and width', 'الشكل والسماكة'),
    L(
      'Has the shape or width of your stool changed from usual?',
      'هل تغيّر شكل البراز أو سماكته عن المعتاد؟',
    ),
    L('a change in stool shape or width', 'تغيّر في شكل البراز أو سماكته'),
    { ref: 'constipationHistory', priority: 'critical' },
  ),
  change(
    'calibreDetail',
    L('Shape over time', 'الشكل مع الوقت'),
    L(
      'How does the shape compare with before? When did you first notice it and how often does it happen?',
      'كيف شكله مقارنة بأول؟ متى لاحظت الفرق وكم مرة يتكرر؟',
    ),
    L('Stool shape and timing were described as {}.', 'وصف شكل البراز وتوقيت التغيّر {}.'),
    { ...detail, when: is('calibreChange'), ref: 'constipationHistory' },
  ),
  change(
    'rushDetail',
    L('Time to reach a toilet', 'مهلة الوصول إلى الحمام'),
    L(
      'How much warning do you get and how often do you need to rush?',
      'كم يكون عندك وقت عشان تلحق الحمام؟ وكم مرة تضطر تستعجل؟',
    ),
    L(
      'The frequency and warning time for urgency were described as {}.',
      'وصف تكرار الإلحاح والمهلة قبل التبرّز {}.',
    ),
    { ...detail, also: ['constipation'], when: is('looseUrgency') },
  ),
  change(
    'leakDetail',
    L('Leakage · ask privately', 'التسرّب · يُسأل على انفراد'),
    L(
      'In private, if you wish, what leaks, how often and do you feel an urge beforehand?',
      'على انفراد وإذا يناسبك، وش اللي يتسرّب وكم مرة؟ وهل تحس بحاجة للتبرّز قبله؟',
    ),
    L('The account of leakage and any preceding urge was {}.', 'الإفادة عن التسرّب وأي إلحاح يسبقه {}.'),
    { ...detail, also: ['constipation'], when: is('looseControl') },
  ),
  change(
    'bowelNightDetail',
    L('Events after waking', 'ما يحدث بعد الاستيقاظ'),
    L(
      'How often do you wake for this, and what, if anything, do you pass at those times?',
      'كم مرة تصحى لهذا السبب؟ ووش يخرج وقتها إن خرج شيء؟',
    ),
    L(
      'Night waking and any stool passed were described as {}.',
      'وصف الاستيقاظ ليلًا وما خرج من براز إن وُجد {}.',
    ),
    { ...detail, also: ['constipation'], when: is('bowelNight'), ref: 'looseHistory' },
  ),
  change(
    'mucusDetail',
    L('Appearance and timing of mucus', 'شكل المخاط وتوقيته'),
    L(
      'When did you notice the mucus and what did it look like in relation to the stool?',
      'متى لاحظت المخاط؟ ووش كان شكله بالنسبة للبراز؟',
    ),
    L(
      'The appearance and timing of possible mucus were described as {}.',
      'وصف شكل ما قد يكون مخاطًا وتوقيت ظهوره {}.',
    ),
    { ...detail, also: ['constipation'], when: possible('stoolMucus') },
  ),
  habits(
    'fibreDiet',
    L('Diet and fibre', 'الغذاء والألياف'),
    L(
      'What do you usually eat, including sources of fibre such as fruit, vegetables and grains? What changed recently?',
      'وش تاكل عادة، بما فيه مصادر الألياف مثل الفواكه والخضار والحبوب؟ ووش تغيّر مؤخرًا؟',
    ),
    L(
      'The usual diet and recent changes were described as {}.',
      'وصف الغذاء المعتاد والتغيّرات الأخيرة {}.',
    ),
    habitDetail,
  ),
  habits(
    'usualDrinks',
    L('Usual drinks', 'السوائل المعتادة'),
    L(
      'Before this episode, what did you usually drink in a day and roughly how much?',
      'قبل هالنوبة، وش كنت تشرب عادة في اليوم وكم تقريبًا؟',
    ),
    L('Usual daily drinks were described as {}.', 'وصف السوائل اليومية المعتادة {}.'),
    habitDetail,
  ),
  habits(
    'activityRoutine',
    L('Activity and routine', 'النشاط والروتين'),
    L(
      'How active are you usually? Has travel, reduced mobility or a change of routine affected toilet access?',
      'كيف نشاطك عادة؟ هل السفر أو قلة الحركة أو تغيّر الروتين أثّر على وصولك للحمام؟',
    ),
    L(
      'Activity and access to a toilet were described as {}.',
      'وصف النشاط وإمكانية الوصول إلى الحمام {}.',
    ),
    habitDetail,
  ),
  habits(
    'deferUrge',
    L('Delaying a bowel movement', 'تأجيل التبرّز'),
    L(
      'Do you often put off going when you feel the need to pass stool?',
      'عادة تأجّل دخول الحمام لما تحس بالحاجة للتبرّز؟',
    ),
    L('often delaying a bowel movement despite an urge', 'تأجيل التبرّز كثيرًا رغم الشعور بالحاجة إليه'),
  ),
  habits(
    'opioidUse',
    L('Opioid medicines', 'أدوية أفيونية'),
    L(
      'Around the start of this episode, were you taking any opioid pain medicines, such as codeine?',
      'حول وقت بداية هالنوبة، كنت تستخدم مسكّنات أفيونية مثل الكوديين؟',
    ),
    L('opioid use around symptom onset', 'استخدام أدوية أفيونية حول بداية الأعراض'),
    { ...pattern, ref: 'constipationHistory' },
  ),
  habits(
    'opioidTiming',
    L('Opioid timing', 'توقيت الأدوية الأفيونية'),
    L(
      'Which medicine, when did you start or change it, and how did that compare with the bowel changes?',
      'وش الدواء ومتى بدأت فيه أو غيّرته بالنسبة لتغيّرات التبرّز؟',
    ),
    L(
      'The opioid history and timing were described as {}.',
      'وصف تاريخ استخدام الأدوية الأفيونية وتوقيته {}.',
    ),
    { ...habitDetail, when: possible('opioidUse'), ref: 'constipationHistory' },
  ),
  habits(
    'emptyingAids',
    L('Laxatives or enemas', 'المليّنات أو الحقن الشرجية'),
    L(
      'Have you used any laxatives or enemas around this episode?',
      'استخدمت أي مليّنات أو حقن شرجية حول وقت هالنوبة؟',
    ),
    L('use of laxatives or enemas around this episode', 'استخدام مليّنات أو حقن شرجية حول وقت النوبة'),
    { ...pattern, ref: 'constipationHistory' },
  ),
  habits(
    'aidResponse',
    L('Previous use and response', 'الاستخدام السابق والاستجابة'),
    L(
      'What did you use, how often and for how long? What happened afterwards?',
      'وش استخدمت وكم مرة ولأي مدة؟ وش صار بعدها؟',
    ),
    L(
      'Previous use and reported response were described as {}.',
      'وصف الاستخدام السابق والاستجابة حسب الإفادة {}.',
    ),
    { ...habitDetail, when: is('emptyingAids'), ref: 'constipationHistory' },
  ),
]
