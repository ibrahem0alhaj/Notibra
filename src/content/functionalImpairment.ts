import { L } from '../domain/model.ts'
import { free, group, number } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'functionalStatus', 'critical', 'functionalImpairment')
const ask = group('function', 'functionalStatus', 'important', 'functionalImpairment')
const witness = group('witness', 'functionalStatus', 'critical', 'functionalImpairment')
const direct = { when: is('mentalWitness'), witness: true }
const detail = { field: free }
const roles = { ref: 'functionalRoles' } as const
const access = { ref: 'accessBarriers' } as const

// A task can be harder without being lost. Ask about abrupt changes, immediate
// needs and individual domains even when no complete loss is reported.
export const functionOpening = [
  check(
    'functionLoss',
    L('Loss of a usual activity', 'تعذّر أداء نشاط معتاد'),
    L(
      'We can talk privately and skip any question. During this period, was there a daily task you could no longer do even with your usual help or equipment?',
      'نقدر نتكلّم على انفراد وتتجاوز أي سؤال. خلال هالفترة، فيه شي من مهامك اليومية ما عدت تقدر تسوّيه حتى مع المساعدة أو الأدوات اللي تعوّدت عليها؟',
    ),
    L(
      'a new inability to complete a daily task with usual support during this period',
      'تعذّر أداء مهمّة يومية رغم المساندة المعتادة خلال هذه الفترة',
    ),
    { priority: 'important' },
  ),
  check(
    'dependentNeeds',
    L('Immediate care of dependants', 'احتياجات من يعتمدون على الشخص الآن'),
    L(
      'If anyone depends on your care, are they without essential care right now? Please leave out names.',
      'إذا فيه أحد يعتمد عليك في رعايته، هل هو الحين بدون رعاية ضرورية؟ بدون أسماء.',
    ),
    L('a dependant currently without essential care', 'غياب الرعاية الضرورية حاليًا عن شخص مُعال'),
    { ref: 'essentialCare' },
  ),
  check(
    'dependentDetails',
    L('Care needed now', 'الرعاية المطلوبة الآن'),
    L(
      'What care might be missing, for how long and what help is there now? No identifying details, please.',
      'وش الرعاية اللي ممكن تكون ناقصة، ومن متى، ووش المساعدة الموجودة الحين؟ بدون تفاصيل تكشف الهوية.',
    ),
    L(
      'The account of care for a dependant and help available was {}.',
      'الرعاية المتاحة للمُعال والمساعدة الحالية بحسب الإفادة {}.',
    ),
    { ...detail, when: possible('dependentNeeds'), ref: 'essentialCare' },
  ),
]

export const functionBaseline = [
  check(
    'essentialHelp',
    L('Immediate practical needs', 'الاحتياجات العملية العاجلة'),
    L(
      'Which essentials might be out of reach right now? When did that start and what help is actually reaching you?',
      'وش الاحتياجات الأساسية اللي ممكن ما تقدر تحصل عليها الحين؟ من متى ووش المساعدة اللي توصل لك فعليًا؟',
    ),
    L(
      'Immediate practical needs, timing and help received were described as {}.',
      'الاحتياجات العملية العاجلة وتوقيتها والمساعدة التي وصلت بحسب الإفادة {}.',
    ),
    { ...detail, when: possible('basicNeeds'), ref: 'essentialCare' },
  ),
  ask(
    'functionBaseline',
    L('Usual abilities and assistance', 'القدرات والمساعدة المعتادة'),
    L(
      'Before this period, what did you usually do for yourself on a typical day? What help, reminders or equipment did you normally use?',
      'قبل هالفترة، وش كنت تسوّي بنفسك في يومك العادي؟ ووش المساعدة أو التذكير أو الأدوات اللي كنت تستخدمها عادةً؟',
    ),
    L(
      'Usual activities and assistance were described as {}.',
      'الأنشطة والمساعدة المعتادة بحسب الإفادة {}.',
    ),
    detail,
  ),
  ask(
    'lostTask',
    L('Last successful attempt', 'آخر مرّة أمكن فيها أداء المهمّة'),
    L(
      'Which task comes to mind? When could you last do it and what happened the next time you tried?',
      'وش المهمّة اللي في بالك؟ متى آخر مرّة قدرت تسوّيها ووش صار يوم حاولت بعدها؟',
    ),
    L(
      'The task and attempts to complete it were described as {}.',
      'المهمّة ومحاولات إنجازها بحسب الإفادة {}.',
    ),
    { ...detail, when: possible('functionLoss') },
  ),
  ask(
    'functionCourse',
    L('Variation and recovery', 'التفاوت واستعادة القدرة'),
    L(
      'How have things varied from day to day? What can you still do, and what have you been able to do again?',
      'كيف تختلف قدرتك من يوم ليوم؟ وش اللي ما زلت تقدر تسوّيه ووش اللي رجعت تقدر تسوّيه؟',
    ),
    L(
      'Day-to-day variation and current abilities were described as {}.',
      'التفاوت اليومي والقدرات الحالية بحسب الإفادة {}.',
    ),
    detail,
  ),
  ask(
    'functionHealth',
    L('Health and timing', 'الحالة الصحية والتوقيت'),
    L(
      'What changes, if any, did you notice in your physical health, memory or mood? How did their timing compare with any difficulties?',
      'لاحظت أي تغيّر في صحتك الجسدية أو ذاكرتك أو مزاجك؟ صار قبل الصعوبات اللي واجهتها أو معها أو بعدها؟',
    ),
    L(
      'Health, memory, mood and timing were described as {}.',
      'الحالة الصحية والذاكرة والمزاج والتوقيت بحسب الإفادة {}.',
    ),
    detail,
  ),
]

export const functionHistory = [
  ask(
    'careTasks',
    L(
      'Help with washing, dressing or using the toilet',
      'المساعدة في الاغتسال أو اللبس أو استخدام الحمّام',
    ),
    L(
      'If you are comfortable talking privately, have you needed more help than usual to wash, dress or use the toilet during this period?',
      'إذا يناسبك نتكلّم على انفراد، احتجت مساعدة أكثر من المعتاد عشان تستحم أو تلبس أو تستخدم الحمّام خلال هالفترة؟',
    ),
    L(
      'a greater need for help with washing, dressing or toileting',
      'زيادة الحاجة إلى المساعدة في الاغتسال أو اللبس أو استخدام الحمّام',
    ),
  ),
  ask(
    'careAssistance',
    L('Change in personal assistance', 'التغيّر في المساعدة الشخصية'),
    L(
      'Which part of the task needs extra help? Is a reminder enough or does someone need to help you physically?',
      'أي جزء من المهمّة يحتاج مساعدة زيادة؟ يكفي أحد يذكّرك أو تحتاج أحد يساعدك بيده؟',
    ),
    L(
      'The additional personal assistance was described as {}.',
      'المساعدة الشخصية الإضافية بحسب الإفادة {}.',
    ),
    { ...detail, when: is('careTasks') },
  ),
  ask(
    'homeTasks',
    L('Managing practical tasks', 'تدبير المهام اليومية'),
    L(
      'Have you had trouble managing things like shopping, preparing meals, keeping track of medicines or paying bills during this period?',
      'خلال هالفترة، واجهت صعوبة في أشياء مثل المقاضي أو تجهيز الأكل أو متابعة مواعيد الأدوية أو تسديد الفواتير؟',
    ),
    L(
      'difficulty managing practical tasks during this period',
      'صعوبة تدبير المهام اليومية خلال هذه الفترة',
    ),
  ),
  ask(
    'homeTaskDetail',
    L('Tasks affected and arrangements', 'المهام المتأثرة والترتيبات'),
    L(
      'Which tasks have been affected? What has gone undone and what arrangements have you made, if any?',
      'وش المهام اللي تأثّرت؟ وش اللي ما تمّ منها ووش الترتيبات اللي سويتها إن وجدت؟',
    ),
    L(
      'Practical difficulties and arrangements were described as {}.',
      'الصعوبات العملية والترتيبات بحسب الإفادة {}.',
    ),
    { ...detail, when: possible('homeTasks') },
  ),
  ask(
    'workImpact',
    L('Work or study difficulties', 'صعوبات العمل أو الدراسة'),
    L(
      'If you work or study, has it been harder to attend or keep up with your usual workload during this period?',
      'إذا تشتغل أو تدرس، صار أصعب عليك تحضر أو تنجز المطلوب منك كالمعتاد خلال هالفترة؟',
    ),
    L(
      'greater difficulty attending or keeping up with work or study during this period',
      'صعوبة متزايدة في الحضور أو إنجاز مهام العمل أو الدراسة خلال هذه الفترة',
    ),
    roles,
  ),
  ask(
    'workDetail',
    L('Performance and adjustments', 'الأداء والتعديلات'),
    L(
      'What changed in your hours, concentration or ability to finish tasks? What adjustments helped, if any? No workplace or school names, please.',
      'وش تغيّر في ساعات دوامك أو تركيزك أو قدرتك تخلّص مهامك؟ فيه تعديل ساعدك؟ بدون اسم جهة العمل أو الدراسة.',
    ),
    L(
      'Work or study performance and adjustments were described as {}.',
      'الأداء في العمل أو الدراسة والتعديلات بحسب الإفادة {}.',
    ),
    { ...roles, ...detail, when: possible('workImpact') },
  ),
  ask(
    'daysMissed',
    L('Days missed in a typical week', 'أيام الغياب في أسبوع معتاد'),
    L(
      'In a typical week during this period, how many scheduled days of work or study did you miss? Count each day once. It can be zero.',
      'في أسبوع عادي خلال هالفترة، كم يوم غبت من أيام دوامك أو دراستك؟ احسب اليوم مرّة وحدة، وممكن يكون الجواب صفر.',
    ),
    L(
      'The reported number of work or study days missed in a typical week was {}.',
      'عدد أيام الغياب عن العمل أو الدراسة في أسبوع معتاد بحسب الإفادة {}.',
    ),
    { ...roles, field: number(0, 7, 'days', 'أيام'), when: is('workImpact') },
  ),
  ask(
    'socialImpact',
    L('Effect on close relationships', 'الأثر على العلاقات القريبة'),
    L(
      'If you wish to discuss this privately, how has that affected closeness, disagreements or feeling isolated? No names, please.',
      'إذا ودّك نتكلّم على انفراد، وش أثر هالتغيّر على قربك من الناس أو الخلافات أو إحساسك بالعزلة؟ بدون أسماء.',
    ),
    L(
      'The effect on close relationships was described as {}.',
      'الأثر على العلاقات القريبة بحسب الإفادة {}.',
    ),
    { ...detail, ...roles, when: is('socialChange') },
  ),
  ask(
    'participation',
    L('Family and community activities', 'الأنشطة العائلية والاجتماعية'),
    L(
      'During this period, have you had to cut back on family responsibilities, hobbies or community activities that matter to you?',
      'خلال هالفترة، اضطرّيت تقلّل من مسؤولياتك العائلية أو هواياتك أو مشاركاتك الاجتماعية اللي تهمّك؟',
    ),
    L(
      'reduced participation in valued roles or activities',
      'تراجع المشاركة في أدوار أو أنشطة مهمّة للشخص',
    ),
    roles,
  ),
  ask(
    'participationDetail',
    L('Activities missed', 'الأنشطة التي فاتت'),
    L(
      'Which activities did you cut back on? What got in the way of taking part?',
      'وش الأنشطة اللي قلّلت منها؟ ووش اللي صعّب عليك المشاركة؟',
    ),
    L('Changes in participation were described as {}.', 'التغيّر في المشاركة بحسب الإفادة {}.'),
    { ...detail, ...roles, when: is('participation') },
  ),
  ask(
    'functionBarriers',
    L('Access and surroundings', 'سهولة الوصول والبيئة المحيطة'),
    L(
      'Have things like transport, stairs, cost or difficulty communicating made daily activities harder during this period?',
      'خلال هالفترة، صعّبت عليك أشياء مثل المواصلات أو الدرج أو التكلفة أو صعوبة التواصل إنك تنجز مهامك اليومية؟',
    ),
    L(
      'practical barriers to everyday activities during this period',
      'عوائق عملية أمام الأنشطة اليومية خلال هذه الفترة',
    ),
    access,
  ),
  ask(
    'barrierDetail',
    L('Barriers and what helps', 'العوائق وما يساعد على تجاوزها'),
    L(
      'What was getting in the way? How does the same task go when that barrier is removed?',
      'وش اللي كان يعطّلك؟ وكيف يكون أداء نفس المهمّة إذا زال هالعائق؟',
    ),
    L(
      'The barriers and comparison across settings were described as {}.',
      'العوائق والمقارنة بين الظروف المختلفة بحسب الإفادة {}.',
    ),
    { ...detail, ...access, when: possible('functionBarriers') },
  ),
  ask(
    'supportGap',
    L('Gaps in practical help', 'نقص المساعدة العملية'),
    L(
      'During this period, were there times you needed practical help but could not get it, even if someone was available at other times?',
      'خلال هالفترة، مرّت عليك أوقات احتجت فيها مساعدة في مهامك وما لقيتها، حتى لو كانت متوفّرة بأوقات ثانية؟',
    ),
    L('periods without needed practical help', 'فترات لم تتوفّر فيها المساعدة العملية المطلوبة'),
    { ref: 'crisisSupport' },
  ),
  ask(
    'supportDetail',
    L('When help was missing', 'وقت غياب المساندة'),
    L(
      'What help was missing, when and for how long? What other support could you draw on? No names, please.',
      'وش المساعدة اللي ما لقيتها، ومتى وكم استمرّ هالشي؟ وش البدائل المتوفّرة لك؟ بدون أسماء.',
    ),
    L(
      'Gaps in help and alternative support were described as {}.',
      'فترات غياب المساعدة وبدائل الدعم بحسب الإفادة {}.',
    ),
    { ...detail, when: possible('supportGap'), ref: 'crisisSupport' },
  ),
  ask(
    'functionGoals',
    L('Priorities for support', 'أولويات المساندة'),
    L(
      'Which activity matters most to you right now, and what kind of help, if any, would you welcome?',
      'وش أكثر نشاط يهمّك الحين؟ وإذا ودّك بمساعدة، وش النوع اللي يناسبك؟',
    ),
    L(
      'The person’s priorities for activity and support were described as {}.',
      'أولويات الشخص في النشاط والدعم بحسب الإفادة {}.',
    ),
    { ...detail, ...access },
  ),
  witness(
    'observedDrop',
    L('Abrupt decline observed', 'تراجع مفاجئ لاحظه الشاهد'),
    L(
      'Did you personally see a sudden drop in the person’s ability to do everyday tasks during this period?',
      'خلال هالفترة، شفت بنفسك تراجع مفاجئ في قدرة الشخص على أداء مهامه اليومية؟',
    ),
    L(
      'a sudden decline in daily function during this period',
      'تراجع مفاجئ في القدرة على أداء المهام اليومية خلال هذه الفترة',
    ),
    { ...direct, ref: 'functionalChange' },
  ),
  witness(
    'observedNeeds',
    L('Unmet basic needs observed now', 'احتياجات أساسية لاحظ الشاهد تعذّر تلبيتها الآن'),
    L(
      'Have you seen for yourself that the person is currently unable to meet basic needs such as getting enough food or water?',
      'شفت بنفسك إن الشخص الحين ما يقدر يلبّي احتياجاته الأساسية مثل الحصول على كفايته من الأكل أو الماء؟',
    ),
    L('current inability to meet basic needs', 'تعذّر تلبية الاحتياجات الأساسية حاليًا'),
    { ...direct, ref: 'essentialCare' },
  ),
  witness(
    'observedFunction',
    L('First-hand comparison of a task', 'مقارنة أداء مهمّة من واقع المشاهدة'),
    L(
      'Which task did you see the person do before and during this period? When did you see it and what help did you see them use each time? No names, please.',
      'وش المهمّة اللي شفت الشخص يسوّيها قبل هالفترة وخلالها؟ متى شفتها ووش المساعدة اللي لاحظتها كل مرّة؟ بدون أسماء.',
    ),
    L(
      'Observed performance and assistance over time were described as {}.',
      'كان أداء المهمّة والمساعدة الملحوظة في كلّ مرّة على النحو الآتي {}.',
    ),
    { ...direct, ...detail, priority: 'important' },
  ),
]
