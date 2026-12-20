import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { nodeSweatPaths, oncologyPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'swollenGlands', 'critical', 'lymphadenopathy')
const nodes = group('distribution', 'nodeHistory', 'important', 'lymphadenopathy')
const exposure = group('exposures', 'nodeFeatures', 'important', 'lymphadenopathy')
const associated = group('associated', 'nodeReview', 'important', 'lymphadenopathy')
const both = { also: nodeSweatPaths.filter((p) => p !== 'lymphadenopathy') }
const text = { field: free }
const reported = { ...both, when: is('nodeEpisode') }

// Ask directly about danger even when the nature of a lump is unclear.
export const nodeChecks = [
  check(
    'nodeSwallow',
    L('Very difficult swallowing now', 'صعوبة شديدة في البلع حاليًا'),
    L(
      'Is it very hard to swallow right now? Please do not try to show me.',
      'البلع صعب عليك جدًا الحين؟ ما يحتاج تجرّب قدّامي.',
    ),
    L('severe difficulty swallowing now', 'صعوبة شديدة في البلع حاليًا'),
    both,
  ),
  check(
    'nodeEpisode',
    L('Possible swollen glands this episode', 'احتمال تورّم العقد اللمفاوية خلال النوبة'),
    L(
      'This time, have you noticed or been told about a lump that might be a swollen lymph gland?',
      'هالمرّة، لاحظت كتلة أو قالوا لك عن كتلة ممكن تكون غدّة لمفاوية منتفخة؟',
    ),
    L(
      'a lump described as a possible swollen lymph node during this episode',
      'كتلة قد تكون عقدة لمفاوية متورّمة خلال النوبة',
    ),
    { also: [...both.also, ...oncologyPaths] },
  ),
  check(
    'nodeCollar',
    L('Lump near the collarbone', 'كتلة قرب الترقوة'),
    L(
      'This time, have you noticed a possible swollen gland just above or below either collarbone?',
      'هالمرّة، لاحظت كتلة ممكن تكون غدّة منتفخة فوق عظمة الترقوة أو تحتها مباشرة في أي جهة؟',
    ),
    L(
      'a lump just above or below a collarbone this episode',
      'كتلة فوق الترقوة أو تحتها مباشرة خلال النوبة',
    ),
    both,
  ),
  check(
    'nodeGrowing',
    L('Enlarging lump', 'كتلة يزداد حجمها'),
    L(
      'Has a lump that might be a swollen gland been getting bigger this time?',
      'هالفترة، لاحظت إن فيه كتلة ممكن تكون غدّة منتفخة وقاعدة تكبر؟',
    ),
    L('a lump increasing in size during this episode', 'ازدياد حجم كتلة خلال النوبة'),
    both,
  ),
]

export const nodeHistory = [
  nodes(
    'nodeSites',
    L('Possible lump sites and sides', 'مواضع الكتل المحتملة والجهات'),
    L(
      'Where might there be a lump? Which side or sides, for example in the neck, armpit or groin?',
      'وين ممكن تكون الكتلة؟ في أي جهة، مثلًا بالرقبة أو تحت الإبط أو أعلى الفخذ؟',
    ),
    L('Possible lump sites were described as {}.', 'حُدّدت مواضع الكتل المحتملة كما يلي {}.'),
    { also: [...both.also, ...oncologyPaths], ...text, when: possible('nodeEpisode') },
  ),
  nodes(
    'nodeBasis',
    L('How the lump came to attention', 'كيف لوحظت الكتلة'),
    L('How did you first find out about it?', 'كيف عرفت عن الكتلة أول مرّة؟'),
    L('The lump first came to attention through {}.', 'لوحظت الكتلة أولًا عن طريق {}.'),
    {
      ...reported,
      field: choice({
        self: L('the patient’s own observation', 'ملاحظة المريض لها'),
        other: L('someone else noticing it', 'ملاحظة شخص آخر لها'),
        care: L('a clinical assessment', 'تقييم طبي'),
      }),
    },
  ),
  nodes(
    'nodeMultiple',
    L('Separate body regions', 'مناطق مختلفة من الجسم'),
    L(
      'Have there been lumps in more than one region, for example both the neck and the armpit?',
      'لاحظت كتل في أكثر من منطقة، مثل الرقبة والإبط مع بعض؟',
    ),
    L('lumps in separate body regions', 'كتل في مناطق مختلفة من الجسم'),
    { ...reported, priority: 'critical' },
  ),
  nodes(
    'nodeSequence',
    L('Order of sites', 'ترتيب ظهور الكتل'),
    L(
      'Where did you first notice them and when did the other areas change?',
      'وين لاحظتها أول شي ومتى تغيّرت باقي المناطق؟',
    ),
    L('The sequence of affected areas was described as {}.', 'ترتيب تأثّر المناطق بحسب الإفادة {}.'),
    { ...both, ...text, when: is('nodeMultiple') },
  ),
  nodes(
    'nodeSize',
    L('Reported size and course', 'الحجم والمسار بحسب الإفادة'),
    L(
      'Without checking now, about how large was each lump at first and how has it changed?',
      'بدون ما تفحص الحين، تقريبًا كم كان حجم كل كتلة في البداية ووش تغيّر؟',
    ),
    L(
      'The initial size and course were described as {}.',
      'الحجم الأولي والتغيّر مع الوقت بحسب الإفادة {}.',
    ),
    { ...reported, ...text },
  ),
  nodes(
    'nodePersistent',
    L('No decrease after a week', 'عدم تراجع الحجم بعد أسبوع'),
    L(
      'Has any lump stayed for a week or more without getting smaller?',
      'فيه كتلة مرّ عليها أسبوع أو أكثر من غير ما تصغر؟',
    ),
    L(
      'a lump persisting for at least a week without shrinking',
      'استمرار كتلة أسبوعًا على الأقل دون أن تصغر',
    ),
    { ...reported, ref: 'swollenGlands', priority: 'critical' },
  ),
  nodes(
    'nodeFirm',
    L('Hard or fixed lump reported', 'إفادة بوجود كتلة صلبة أو ثابتة'),
    L(
      'From what you already know, did any lump seem hard or fixed in place? No need to press on it.',
      'حسب اللي لاحظته من قبل، فيه كتلة حسّيتها قاسية أو ثابتة بمكانها؟ ما يحتاج تضغط عليها.',
    ),
    L('a lump described as hard or fixed', 'كتلة وُصفت بأنها صلبة أو ثابتة'),
    { ...reported, ref: 'swollenGlands', priority: 'critical' },
  ),
  nodes(
    'nodeTender',
    L('Pain or tenderness', 'ألم أو إيلام'),
    L(
      'Has any lump hurt on its own or been sore to touch?',
      'فيه كتلة توجعك من نفسها أو سبق حسّيت بألم إذا لمستها؟',
    ),
    L('pain or tenderness at a lump', 'ألم أو إيلام في موضع كتلة'),
    { ...reported, ref: 'nodeFeatures' },
  ),
  nodes(
    'nodePainDetail',
    L('Pain pattern', 'نمط الألم'),
    L(
      'Where and when did it hurt, how bad was it and what changed the pain?',
      'وين ومتى جاك الألم؟ وش كانت شدّته ووش يزيده أو يخفّفه؟',
    ),
    L('Pain at the lump was described as {}.', 'وصف الألم في موضع الكتلة {}.'),
    { ...both, ...text, when: is('nodeTender'), ref: 'nodeFeatures' },
  ),
  nodes(
    'nodeSkin',
    L('Skin over the lump', 'الجلد فوق الكتلة'),
    L(
      'What changes, if any, did you notice in the skin over it, such as redness or warmth?',
      'وش لاحظت على الجلد فوقها، مثل احمرار أو حرارة، إن كان فيه تغيّر؟',
    ),
    L('The overlying skin was described as {}.', 'وصف الجلد فوق الكتلة {}.'),
    { ...reported, ...text, ref: 'nodeFeatures' },
  ),
  nodes(
    'nodeAssessed',
    L('Prior assessment of this lump', 'تقييم سابق لهذه الكتلة'),
    L('Has a clinician already assessed this lump?', 'سبق قيّم طبيب هالكتلة؟'),
    L('a prior clinical assessment of this lump', 'تقييم طبي سابق لهذه الكتلة'),
    reported,
  ),
  nodes(
    'nodeUnexplained',
    L('Cause remains unclear after assessment', 'بقاء السبب غير واضح بعد التقييم'),
    L(
      'After a medical assessment, were you told that the cause was still unclear?',
      'بعد تقييم طبي، قالوا لك إن السبب للحين مو واضح؟',
    ),
    L(
      'being told that the cause of the lump remained unclear after assessment',
      'إفادة بأن سبب الكتلة بقي غير واضح بعد التقييم الطبي',
    ),
    { ...both, when: is('nodeAssessed'), ref: 'nodeReview', priority: 'critical' },
  ),
  nodes(
    'nodePrior',
    L('Previous similar lumps', 'كتل مماثلة سابقة'),
    L('Before this episode, had you ever noticed similar lumps?', 'قبل هالمرّة، سبق لاحظت كتل مثلها؟'),
    L('similar lumps before this episode', 'كتل مماثلة قبل هذه النوبة'),
    { when: is('nodeEpisode') },
  ),
  nodes(
    'nodePriorDetail',
    L('Previous course and assessment', 'المسار والتقييم السابقان'),
    L(
      'Where and when? Did they go away completely and what were you told at the time?',
      'وين ومتى؟ راحت بالكامل؟ ووش قالوا لك عنها وقتها؟',
    ),
    L(
      'The earlier lumps and any assessment were described as {}.',
      'الكتل السابقة وأي تقييم لها بحسب الإفادة {}.',
    ),
    { ...text, when: is('nodePrior') },
  ),
  associated(
    'nodeInfection',
    L('Recent local illness or injury', 'مرض أو إصابة موضعية مؤخرًا'),
    L(
      'Around the time the lump appeared, did you have a nearby sore, injury or infection such as a sore throat?',
      'حول وقت ظهور الكتلة، كان عندك جرح أو إصابة أو التهاب قريب منها، مثل التهاب الحلق؟',
    ),
    L(
      'a nearby sore, injury or infection around the onset of swelling',
      'جرح أو إصابة أو التهاب قريب من موضع التورّم عند بدايته',
    ),
    { when: is('nodeEpisode'), ref: 'nodeFeatures' },
  ),
  associated(
    'nodeInfectionDetail',
    L('Nearby symptoms and sequence', 'الأعراض القريبة وتسلسلها'),
    L(
      'What happened, where and when in relation to the lump?',
      'وش صار ووين؟ ومتى بالنسبة لظهور الكتلة؟',
    ),
    L(
      'Nearby symptoms and their timing were described as {}.',
      'الأعراض الموضعية وتوقيتها بحسب الإفادة {}.',
    ),
    { ...text, when: is('nodeInfection'), ref: 'nodeFeatures' },
  ),
  associated(
    'nodeSweatOverlap',
    L('Overlap with night sweats', 'التزامن مع التعرّق الليلي'),
    L(
      'Were you having night sweats while the lump was present?',
      'كان يجيك تعرّق بالليل وقت وجود الكتلة؟',
    ),
    L('night sweats while the lump was present', 'تعرّق ليلي أثناء وجود الكتلة'),
    { ...both, when: { op: 'all', terms: [is('nodeEpisode'), is('nightSweats')] } },
  ),
  exposure(
    'nodeVaccine',
    L('Recent vaccination', 'تطعيم حديث'),
    L(
      'Did you have any vaccinations shortly before this started?',
      'أخذت أي تطعيم قبل بداية المشكلة بفترة قصيرة؟',
    ),
    L('recent vaccination before symptom onset', 'تطعيم حديث قبل بدء الأعراض'),
  ),
  exposure(
    'nodeVaccineDetail',
    L('Vaccine, site and timing', 'اللقاح والموضع والتوقيت'),
    L(
      'Which vaccine, where on your body and how long before these symptoms started?',
      'وش التطعيم ووين أخذته في جسمك وقبل بداية هالأعراض بكم؟',
    ),
    L('Vaccination details and timing were described as {}.', 'تفاصيل التطعيم وتوقيته بحسب الإفادة {}.'),
    { ...text, when: is('nodeVaccine') },
  ),
  exposure(
    'nodeAnimal',
    L('Animal exposure', 'مخالطة الحيوانات'),
    L(
      'Have you had recent contact with animals, including any scratches or bites?',
      'خالطت حيوانات مؤخرًا أو تعرّضت لخدش أو عضّة منها؟',
    ),
    L('recent animal contact', 'مخالطة حيوانات مؤخرًا'),
  ),
  exposure(
    'nodeAnimalDetail',
    L('Contact and any injury', 'المخالطة وأي إصابة'),
    L(
      'Which animal, when, and where on your body was any injury?',
      'أي حيوان ومتى؟ وإذا صارت إصابة وين كانت؟',
    ),
    L(
      'Animal contact and any injury were described as {}.',
      'مخالطة الحيوانات وأي إصابة بحسب الإفادة {}.',
    ),
    { ...text, when: is('nodeAnimal') },
  ),
  exposure(
    'nodeSensitive',
    L('Sexual health context', 'سياق الصحة الجنسية'),
    L(
      'In private, only if comfortable, any recent sexual contact you are concerned about or genital sores? No names, please.',
      'على انفراد وإذا يناسبك تجاوب، فيه تواصل جنسي مؤخرًا مقلقك أو تقرّحات بالمنطقة التناسلية؟ بدون أسماء.',
    ),
    L(
      'a recent sexual contact of concern or genital sores',
      'مخالطة جنسية مثيرة للقلق مؤخرًا أو تقرّحات تناسلية',
    ),
    { priority: 'optional' },
  ),
  exposure(
    'tbEpisodeTiming',
    L('Contact relative to this episode', 'توقيت المخالطة بالنسبة للنوبة'),
    L(
      'Was that possible contact with tuberculosis before these symptoms started?',
      'المخالطة المحتملة لمصاب بالدرن كانت قبل بداية هالأعراض؟',
    ),
    L('possible tuberculosis contact before this episode', 'مخالطة محتملة لمصاب بالسل قبل هذه النوبة'),
    { ...both, when: is('tbContact'), ref: 'tbSaudi' },
  ),
]
