import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { movementPaths, deficitPaths } from './catalog.ts'
import { is } from './sources.ts'

const urgent = group('urgent', 'neuroTiming', 'critical', 'neurologicalWeakness')
const during = group('during', 'neuroTiming', 'important', 'neurologicalWeakness')
const motor = group('function', 'muscleHistory', 'important', 'neurologicalWeakness')
const both = { also: deficitPaths.filter((path) => path !== 'neurologicalWeakness') }
const detail = { ...both, field: free }
const movement = { also: [...both.also, ...movementPaths] }
const movementDetail = { ...movement, field: free }
const side = choice({
  left: L('the left side only', 'الجهة اليسرى فقط'),
  right: L('the right side only', 'الجهة اليمنى فقط'),
  bilateral: L('both sides', 'جانبي الجسم'),
  other: L('an area without a clear side', 'موضعًا دون جهة محددة'),
})

// Safety questions are independent of the presenting label and of knowing a clock time.
export const deficitOpening = [
  urgent(
    'neuroFocal',
    L('New one-sided change', 'تغيّر جديد في جهة واحدة'),
    L(
      'This time, have you had new weakness or loss of feeling on just one side, even briefly?',
      'هالمرّة جاك ضعف جديد أو نقص بالإحساس في جهة وحدة من جسمك ولو لفترة قصيرة؟',
    ),
    L(
      'new weakness or sensory loss on one side during this episode',
      'ضعف أو نقص إحساس جديد في جهة واحدة خلال هذه النوبة',
    ),
    movement,
  ),
  urgent(
    'numbSudden',
    L('Sudden numbness', 'خدر مفاجئ'),
    L(
      'Did you suddenly lose some or all feeling anywhere this time, even if it came back?',
      'هالمرّة نقص الإحساس أو اختفى فجأة بأي مكان في جسمك حتى لو رجع؟',
    ),
    L(
      'sudden loss or reduction of sensation during this episode',
      'فقدان الإحساس أو نقصه فجأة خلال هذه النوبة',
    ),
    movement,
  ),
  urgent(
    'neuroWake',
    L('New change on waking', 'تغيّر جديد عند الاستيقاظ'),
    L(
      'Did you first notice new weakness or numbness when you woke up?',
      'أول ما انتبهت للضعف أو الخدر الجديد كان يوم صحيت من النوم؟',
    ),
    L('new weakness or numbness first noticed on waking', 'ضعف أو خدر جديد لوحظ أول مرة عند الاستيقاظ'),
    both,
  ),
]

export const deficitTiming = [
  urgent(
    'neuroLastUsual',
    L('Last usual function', 'آخر وقت للأداء المعتاد'),
    L(
      'When were you last known to be moving and feeling things as usual before this change?',
      'متى آخر مرّة كنت تتحرّك وتحسّ بالأشياء مثل عادتك قبل هالتغيّر؟',
    ),
    L('The last known time at usual function was {}.', 'آخر وقت معروف للأداء المعتاد كان {}.'),
    movementDetail,
  ),
  urgent(
    'neuroNoticed',
    L('First noticed', 'وقت ملاحظة التغيّر'),
    L(
      'When did you or someone else first notice anything different?',
      'متى لاحظت أنت أو أحد معك أول تغيّر؟',
    ),
    L('The change was first noticed {}.', 'لوحظ التغيّر أول مرة {}.'),
    movementDetail,
  ),
  urgent(
    'neuroStart',
    L('Onset if known', 'وقت البداية إن عُرف'),
    L(
      'If you know, when did the change actually start? It may have been before anyone noticed it.',
      'إذا تعرف، متى بدأ التغيّر فعلًا؟ ممكن يكون قبل ما أحد ينتبه له.',
    ),
    L('Reported symptom onset was {}.', 'بداية الأعراض بحسب الإفادة كانت {}.'),
    movementDetail,
  ),
  urgent(
    'numbRapid',
    L('Rapidly worsening numbness', 'خدر يتفاقم بسرعة'),
    L(
      'Has any numbness been getting worse or spreading quickly this time?',
      'هالمرّة فيه خدر قاعد يزيد أو ينتشر بسرعة؟',
    ),
    L(
      'rapidly worsening or spreading numbness during this episode',
      'خدر يتفاقم أو ينتشر بسرعة خلال هذه النوبة',
    ),
    { also: [...both.also, 'gaitDisturbance'], ref: 'muscleProgression' },
  ),
  urgent(
    'senseLoss',
    L('Reduced feeling this episode', 'نقص الإحساس خلال النوبة'),
    L(
      'Did any area feel less sensitive than usual or completely numb this time?',
      'هالمرّة حسّيت إن الإحساس في أي منطقة من جسمك خفّ عن المعتاد أو اختفى تمامًا؟',
    ),
    L('reduced or absent sensation during this episode', 'نقص الإحساس أو غيابه خلال هذه النوبة'),
    { ...movement, ref: 'neuroSensation' },
  ),
]

export const deficitHistory = [
  during(
    'neuroBaseline',
    L('Usual abilities', 'القدرات المعتادة'),
    L(
      'Before this change, what could you do normally and were there any lasting problems with movement or feeling?',
      'قبل هالتغيّر وش كنت تقدر تسوي عادةً؟ وهل كان عندك من قبل مشكلة مستمرّة بالحركة أو الإحساس؟',
    ),
    L(
      'Usual function before the change was described as {}.',
      'الأداء المعتاد قبل التغيّر بحسب الإفادة {}.',
    ),
    { field: free, also: [...both.also, 'tremor'] },
  ),
  during(
    'neuroCircumstances',
    L('First change and speed', 'أول تغيّر وسرعة تطوّره'),
    L(
      'What changed first, what were you doing and how quickly did it reach its worst?',
      'وش أول شي تغيّر؟ وش كنت تسوي وقتها وكم أخذ لين وصل لأشدّه؟',
    ),
    L(
      'The first change, circumstances and progression were described as {}.',
      'وُصفت البداية وظروفها وتطوّر الأعراض كالتالي {}.',
    ),
    movementDetail,
  ),
  during(
    'neuroCourse',
    L('Course since onset', 'المسار منذ البداية'),
    L('How have these changes been since they began?', 'كيف كانت هالتغيّرات من يوم بدت؟'),
    L('The reported course was {}.', 'وُصف مسار الأعراض بأنه {}.'),
    {
      ...movement,
      field: choice({
        resolved: L(
          'a single episode with return to usual function',
          'نوبة واحدة تلتها عودة للأداء المعتاد',
        ),
        ongoing: L('persistent symptoms', 'استمرار الأعراض'),
        spells: L('repeated episodes', 'تكرار النوبات'),
      }),
    },
  ),
  during(
    'neuroRecovery',
    L('Time back to usual', 'وقت العودة للحالة المعتادة'),
    L('When did you get back to your usual movement and feeling?', 'متى رجعت حركتك وإحساسك مثل عادتك؟'),
    L(
      'Return to usual movement and sensation was reported {}.',
      'عادت الحركة والإحساس للحالة المعتادة بحسب الإفادة {}.',
    ),
    { ...movementDetail, when: is('neuroCourse', 'resolved') },
  ),
  during(
    'neuroSpells',
    L('Pattern of episodes', 'نمط النوبات'),
    L(
      'How often, how long each time, and what was different between episodes?',
      'كم مرّة تكرّرت وكم استمرّت كل مرّة؟ وش كان يختلف بين النوبات؟',
    ),
    L('The pattern of episodes was described as {}.', 'نمط النوبات بحسب الإفادة {}.'),
    { ...movementDetail, when: is('neuroCourse', 'spells') },
  ),
  during(
    'neuroRemaining',
    L('Changes now', 'التغيّرات الآن'),
    L(
      'What, if anything, is different right now compared with your usual state?',
      'الحين وش المختلف عن حالتك المعتادة، إن كان فيه شي؟',
    ),
    L(
      'Current function compared with baseline was described as {}.',
      'الأداء الحالي مقارنة بالمعتاد بحسب الإفادة {}.',
    ),
    {
      ...movementDetail,
      when: { op: 'any', terms: [is('neuroCourse', 'ongoing'), is('neuroCourse', 'spells')] },
    },
  ),
  during(
    'neuroPrior',
    L('Similar changes before', 'تغيّرات مماثلة سابقة'),
    L(
      'Before this episode, has anything like this happened to you?',
      'قبل هالمرّة سبق وصار لك شي مشابه؟',
    ),
    L('a similar change before this episode', 'تغيّر مماثل قبل هذه النوبة'),
    movement,
  ),
  during(
    'neuroPriorDetail',
    L('Previous course and assessment', 'مسار الحالة سابقًا وتقييمها'),
    L(
      'When was that, how did it compare and what were you told after any assessment?',
      'متى كان هذا وكيف كان مقارنة بهالمرّة؟ إذا فحصوك وش قالوا لك؟',
    ),
    L(
      'The earlier episode and any assessment were described as {}.',
      'النوبة السابقة وأي تقييم لها بحسب الإفادة {}.',
    ),
    { ...movementDetail, when: is('neuroPrior') },
  ),
  during(
    'neuroIllness',
    L('Recent illness', 'مرض حديث'),
    L('Were you unwell in the weeks before this change?', 'مرضت في الأسابيع اللي سبقت هالتغيّر؟'),
    L('illness in the weeks before the change', 'مرض في الأسابيع السابقة للتغيّر'),
    { ...both, ref: 'muscleProgression' },
  ),
  during(
    'neuroIllnessDetail',
    L('Illness and interval', 'المرض والفاصل الزمني'),
    L('What happened and how long before this change was it?', 'وش صار لك وقبل هالتغيّر بكم؟'),
    L('The illness and interval were described as {}.', 'وُصف المرض والفاصل الزمني كالتالي {}.'),
    { ...detail, ref: 'muscleProgression', when: is('neuroIllness') },
  ),
  during(
    'neuroBack',
    L('New back pain', 'ألم ظهر جديد'),
    L(
      'Have you had new back pain around the time of these changes?',
      'جاك ألم جديد بالظهر حول وقت هالتغيّرات؟',
    ),
    L('new back pain around this episode', 'ألم ظهر جديد قرب وقت هذه النوبة'),
    { ...both, ref: 'spinalCompression' },
  ),
  during(
    'neuroBackDetail',
    L('Back pain and timing', 'ألم الظهر وتوقيته'),
    L(
      'Where was the pain, did it travel and when did it start compared with the other changes?',
      'وين الألم وهل امتدّ لمكان ثاني؟ ومتى بدأ بالنسبة لباقي التغيّرات؟',
    ),
    L('Back pain and its timing were described as {}.', 'ألم الظهر وتوقيته بحسب الإفادة {}.'),
    { ...detail, ref: 'backHistory', when: is('neuroBack') },
  ),
]

const power = { ...both, when: is('muscleLoss') }
export const motorHistory = [
  motor(
    'motorSide',
    L('Side of weakness', 'جهة الضعف'),
    L(
      'Which side felt weaker than usual, if you could tell?',
      'إذا قدرت تحدّد، بأي جهة حسّيت إن قوتك أقل من المعتاد؟',
    ),
    L('Reported weakness affected {}.', 'شمل الضعف بحسب الإفادة {}.'),
    { ...power, field: side, ref: 'neuroTiming' },
  ),
  motor(
    'motorSite',
    L('Areas affected by weakness', 'مواضع الضعف'),
    L(
      'Where exactly did the weakness begin, for example in the face, hand, arm or leg, and where did it spread?',
      'وين بالضبط بدأ الضعف، مثلًا بالوجه أو اليد أو الذراع أو الرجل؟ ووين امتدّ؟',
    ),
    L(
      'The distribution and spread of weakness were described as {}.',
      'مواضع الضعف وامتداده بحسب الإفادة {}.',
    ),
    { ...power, field: free, ref: 'neuroTiming' },
  ),
  motor(
    'motorTask',
    L('Movement affected', 'الحركة المتأثّرة'),
    L(
      'Which everyday tasks changed most, and what help did you need? No need to try now.',
      'وش أكثر شغلة يومية تأثّرت ووش المساعدة اللي احتجتها؟ ما يحتاج تجرّب الحين.',
    ),
    L(
      'The change in ability to move was described as {}.',
      'التغيّر في القدرة على الحركة بحسب الإفادة {}.',
    ),
    { ...power, field: free },
  ),
]

const sensory = group('during', 'neuroSensation', 'important', 'numbness')
const sensation = { also: deficitPaths.filter((path) => path !== 'numbness') }
const loss = { ...sensation, when: is('senseLoss') }
export const sensoryHistory = [
  sensory(
    'sensorySide',
    L('Side of sensory loss', 'جهة نقص الإحساس'),
    L('Which side felt numb, if you could tell?', 'إذا قدرت تحدّد، بأي جهة حسّيت بالخدر؟'),
    L('Reported sensory loss affected {}.', 'شمل نقص الإحساس بحسب الإفادة {}.'),
    { ...loss, field: side },
  ),
  sensory(
    'sensorySite',
    L('Areas of reduced feeling', 'مواضع نقص الإحساس'),
    L(
      'Where exactly did the numbness start and where did it spread? Include any change in the face, trunk, hands or feet.',
      'وين بالضبط بدأ الخدر ووين امتدّ؟ اذكر أي تغيّر بالوجه أو الجذع أو اليدين أو القدمين.',
    ),
    L(
      'The areas of reduced sensation and spread were described as {}.',
      'مواضع نقص الإحساس وامتداده بحسب الإفادة {}.',
    ),
    { ...loss, field: free },
  ),
  sensory(
    'sensoryExtent',
    L('How much feeling was lost', 'درجة نقص الإحساس'),
    L(
      'In the affected area, was feeling reduced, completely absent or different from place to place?',
      'بالمكان المتأثّر، الإحساس خفّ أو اختفى تمامًا أو يختلف من مكان لمكان؟',
    ),
    L('The change in sensation was described as {}.', 'وُصف تغيّر الإحساس بأنه {}.'),
    {
      ...loss,
      field: choice({
        partial: L('partial loss', 'نقص جزئي'),
        complete: L('complete loss', 'فقدان تام'),
        mixed: L('varying by area', 'متفاوت حسب الموضع'),
      }),
    },
  ),
  sensory(
    'sensoryTingle',
    L('Tingling', 'الوخز'),
    L(
      'Have you felt pins and needles this time, even in places where you could still feel touch?',
      'هالمرّة حسّيت بوخز مثل الإبر حتى بأماكن ما زلت تحسّ فيها باللمس؟',
    ),
    L('tingling during this episode', 'إحساس بالوخز خلال هذه النوبة'),
    { ...sensation, ref: 'sensoryChanges' },
  ),
  sensory(
    'tinglingSite',
    L('Tingling location and timing', 'موضع الوخز وتوقيته'),
    L(
      'Where did you feel the tingling, and when compared with the other changes?',
      'وين حسّيت بالوخز؟ ومتى كان بالنسبة لباقي التغيّرات؟',
    ),
    L(
      'The location and timing of tingling were described as {}.',
      'موضع الوخز وتوقيته بحسب الإفادة {}.',
    ),
    { ...sensation, ref: 'sensoryChanges', field: free, when: is('sensoryTingle') },
  ),
  sensory(
    'feetFirst',
    L('Starting in the feet', 'البداية في القدمين'),
    L(
      'Did you first notice reduced feeling in the toes or feet?',
      'أول مكان لاحظت فيه نقص الإحساس كان أصابع رجلك أو قدمك؟',
    ),
    L('sensory loss first noticed in the toes or feet', 'نقص إحساس لوحظ أولًا في أصابع القدم أو القدم'),
    { when: is('senseLoss') },
  ),
  sensory(
    'feetSpread',
    L('Progression from the feet', 'التطوّر من القدمين'),
    L(
      'How far up each leg did it reach, if at all? Did your fingers become affected, and when?',
      'إذا امتدّ لفوق، لوين وصل بكل رجل؟ وهل تأثّرت أصابع يدك ومتى؟',
    ),
    L(
      'Changes after the feet were affected were described as {}.',
      'تطوّر الأعراض بعد تأثّر القدمين بحسب الإفادة {}.',
    ),
    { when: is('feetFirst'), field: free },
  ),
  sensory(
    'sensoryHeat',
    L('Awareness of temperature', 'الإحساس بالحرارة والبرودة'),
    L(
      'Have you noticed less ability to feel heat or cold? Please do not test it now.',
      'لاحظت إن إحساسك بالحرارة أو البرودة قلّ؟ لا تجرّب الحين.',
    ),
    L('reduced temperature sensation', 'نقص الإحساس بالحرارة أو البرودة'),
    { when: is('senseLoss') },
  ),
  sensory(
    'sensoryBurn',
    L('Burning pain', 'ألم حارق'),
    L('Have you had a burning pain in the affected area?', 'حسّيت بألم مثل الحرق في المكان المتأثّر؟'),
    L('burning pain in the affected area', 'ألم حارق في الموضع المتأثّر'),
  ),
  sensory(
    'sensoryPressure',
    L('Pressure or injury', 'ضغط أو إصابة'),
    L(
      'Was there pressure on the area or an injury before the sensation changed?',
      'قبل ما يتغيّر الإحساس، صار ضغط على المكان أو تعرّض لإصابة؟',
    ),
    L('pressure or injury before the sensory change', 'ضغط أو إصابة قبل تغيّر الإحساس'),
  ),
  sensory(
    'pressureDetail',
    L('Event and interval', 'ما حدث والفاصل الزمني'),
    L('What happened, where and how long before the change?', 'وش صار ووين؟ وقبل التغيّر بكم؟'),
    L('The event and interval were described as {}.', 'ما حدث والفاصل الزمني بحسب الإفادة {}.'),
    { when: is('sensoryPressure'), field: free },
  ),
  sensory(
    'sensoryImpact',
    L('Effect on daily activities', 'الأثر على النشاط اليومي'),
    L(
      'Has this affected handling objects or feeling the ground when walking? Have you stumbled or fallen?',
      'تأثّر مسكك للأشياء أو إحساسك بالأرض وأنت تمشي؟ تعثّرت أو طحت؟',
    ),
    L(
      'The effect on everyday tasks, including walking, was described as {}.',
      'الأثر على الأنشطة اليومية بما فيها المشي بحسب الإفادة {}.',
    ),
    { field: free },
  ),
]
