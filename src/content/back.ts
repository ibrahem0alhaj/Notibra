import { deficitPaths, oncologyPaths } from './catalog.ts'
import { L } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'spinalCompression', 'critical', 'backPain')
const pain = group('pain', 'backHistory', 'important', 'backPain')
const text = { field: free }
const reported = { when: is('backEpisode') }
const rating = { ...reported, field: number(0, 10, '/ 10', 'من ١٠'), ref: 'jointAssessment' as const }

// Each safety question stands alone, including when pain itself is uncertain.
export const backChecks = [
  check(
    'backSaddle',
    L('New numbness between the legs · ask privately', 'خدر جديد بين الفخذين · يُسأل على انفراد'),
    L(
      'In private, if comfortable, have you noticed new numbness between your legs, around your genitals or around your bottom this time?',
      'إذا يناسبك نناقش هالسؤال على انفراد، هالمرّة لاحظت خدر جديد بين الفخذين أو حول الأعضاء التناسلية أو فتحة الشرج؟',
    ),
    L(
      'new numbness in the saddle area during this episode',
      'خدر جديد في منطقة العجان أو حولها خلال هذه النوبة',
    ),
    { also: [...deficitPaths, 'gaitDisturbance'] },
  ),
  check(
    'backEmpty',
    L('New difficulty passing urine', 'صعوبة جديدة في التبوّل'),
    L(
      'This time, has it become hard to start passing urine or empty your bladder?',
      'هالمرّة صار صعب عليك تبدأ التبوّل أو تفضّي المثانة؟',
    ),
    L(
      'new difficulty starting urination or emptying the bladder',
      'صعوبة جديدة في بدء التبوّل أو إفراغ المثانة',
    ),
    { ref: 'spinalBladder', also: [...deficitPaths, 'gaitDisturbance'] },
  ),
  check(
    'backUrge',
    L('Change in bladder sensation', 'تغيّر الإحساس بامتلاء المثانة'),
    L(
      'Has your sense of when you need to pass urine changed with this episode?',
      'هالمرّة تغيّر إحساسك بالحاجة للتبوّل؟',
    ),
    L(
      'a change in awareness of the need to urinate during this episode',
      'تغيّر الإحساس بالحاجة إلى التبوّل خلال هذه النوبة',
    ),
    { ref: 'spinalBladder', also: [...deficitPaths, 'gaitDisturbance'] },
  ),
  check(
    'backUrineLeak',
    L('New loss of bladder control', 'فقدان جديد للتحكم بالبول'),
    L(
      'Have you newly lost control of your urine this time?',
      'هالمرّة صار البول ينزل غصب عنك وهذا شي جديد عليك؟',
    ),
    L('new loss of bladder control', 'فقدان حديث للتحكم بالبول'),
    { also: [...deficitPaths, 'gaitDisturbance'] },
  ),
  check(
    'backBowel',
    L('New loss of bowel control · ask privately', 'فقدان جديد للتحكم بالبراز · يُسأل على انفراد'),
    L(
      'In private, if comfortable, have you newly lost control of your bowels this time?',
      'إذا يناسبك نتكلم على انفراد، هالمرّة صار البراز يطلع غصب عنك وهذا شي جديد عليك؟',
    ),
    L('new loss of bowel control', 'فقدان حديث للتحكم بالبراز'),
    { also: [...deficitPaths, 'gaitDisturbance'] },
  ),
  check(
    'backLegPower',
    L('New or worsening leg weakness', 'ضعف جديد أو متفاقم بالساقين'),
    L(
      'Have you noticed new or worsening weakness in either leg this time?',
      'هالمرّة حسّيت بضعف جديد أو ضعف يزيد في رجل وحدة أو الثنتين؟',
    ),
    L('new or worsening weakness in one or both legs', 'ضعف جديد أو متفاقم في إحدى الساقين أو كلتيهما'),
  ),
  check(
    'backLegFeeling',
    L('New leg numbness', 'خدر جديد بالساقين'),
    L(
      'Have you developed numbness in one or both legs this time?',
      'هالمرّة جاك خدر جديد في رجل وحدة أو الثنتين؟',
    ),
    L('new numbness in one or both legs', 'خدر جديد في إحدى الساقين أو كلتيهما'),
  ),
  check(
    'backWalking',
    L('New trouble walking', 'صعوبة جديدة في المشي'),
    L(
      'Have you developed difficulty walking or keeping your balance this time?',
      'هالمرّة صرت تواجه صعوبة جديدة في المشي أو التوازن؟',
    ),
    L('new difficulty walking or balancing', 'صعوبة جديدة في المشي أو التوازن'),
  ),
  check(
    'backFever',
    L('Fever with back pain', 'حمّى مع ألم الظهر'),
    L(
      'Have you felt feverish along with back pain during this episode?',
      'هالمرّة حسّيت بحمّى مع ألم الظهر؟',
    ),
    L(
      'feeling feverish with back pain during this episode',
      'الشعور بالحمّى مع ألم الظهر خلال هذه النوبة',
    ),
    { ref: 'backHistory' },
  ),
  check(
    'backTrauma',
    L('Back pain after injury', 'ألم الظهر بعد إصابة'),
    L(
      'Did back pain start after a fall, crash or other injury this time?',
      'هالمرّة بدأ ألم الظهر بعد طيحة أو حادث أو إصابة ثانية؟',
    ),
    L(
      'back pain beginning after an injury during this episode',
      'بدء ألم الظهر بعد إصابة خلال هذه النوبة',
    ),
    { ref: 'backHistory' },
  ),
  check(
    'backEpisode',
    L('Back pain this episode', 'ألم الظهر خلال النوبة'),
    L(
      'Have you had pain anywhere in your back during this episode?',
      'هالمرّة حسّيت بألم في أي مكان بظهرك؟',
    ),
    L('back pain during this episode', 'ألم في الظهر خلال هذه النوبة'),
    { ref: 'backHistory' },
  ),
  check(
    'backNeuroTime',
    L('Timing of neurological changes', 'توقيت التغيّرات العصبية'),
    L(
      'When did you first notice each change, and which are still present or getting worse?',
      'متى لاحظت كل تغيّر؟ وش اللي مستمر أو قاعد يزيد؟',
    ),
    L(
      'The timing and course of the neurological changes were described as {}.',
      'توقيت التغيّرات العصبية وتطوّرها بحسب الإفادة {}.',
    ),
    {
      ...text,
      when: {
        op: 'any',
        terms: [
          'backSaddle',
          'backEmpty',
          'backUrge',
          'backUrineLeak',
          'backBowel',
          'backLegPower',
          'backLegFeeling',
          'backWalking',
        ].map((k) => is(k)),
      },
    },
  ),
  check(
    'backInjuryDetails',
    L('Injury details', 'تفاصيل الإصابة'),
    L('What happened, when, and where did the impact land?', 'وش صار ومتى؟ ووين كانت الضربة؟'),
    L('The injury was described as {}.', 'وُصفت الإصابة كما يلي {}.'),
    { ...text, when: is('backTrauma'), ref: 'backHistory' },
  ),
]
export const backHistory = [
  pain(
    'backSites',
    L('Back location and side', 'موضع الألم وجهته في الظهر'),
    L(
      'Where exactly in your back is it? Is it central or more to one side?',
      'وين بالضبط في ظهرك؟ في النص أو على جهة أكثر؟',
    ),
    L('The site of back pain was described as {}.', 'موضع ألم الظهر بحسب الإفادة {}.'),
    { ...text, ...reported },
  ),
  pain(
    'backQuality',
    L('Character of back pain', 'طبيعة ألم الظهر'),
    L(
      'How would you describe the pain in your back? You can use several words.',
      'كيف توصف ألم ظهرك؟ ممكن توصفه بأكثر من كلمة.',
    ),
    L('The back pain was described as {}.', 'وُصف ألم الظهر كما يلي {}.'),
    { ...text, ...reported, ref: 'jointPainHistory' },
  ),
  pain(
    'backPeak',
    L('Worst back pain', 'أشدّ ألم في الظهر'),
    L(
      'At its worst this time, how bad was your back pain from 0 (none) to 10 (worst imaginable)?',
      'هالمرّة كم وصل ألم ظهرك في أشدّه من صفر بدون ألم إلى عشرة أشدّ ألم تتخيّله؟',
    ),
    L('Peak back pain was {}/10.', 'بلغت أشدّ درجة لألم الظهر {} من ١٠.'),
    rating,
  ),
  pain(
    'backCurrent',
    L('Back pain now', 'ألم الظهر الآن'),
    L('On that 0 to 10 scale, how bad is your back pain now?', 'من صفر إلى عشرة، كم ألم ظهرك الحين؟'),
    L('Current back pain is {}/10.', 'شدة ألم الظهر حاليًا {} من ١٠.'),
    rating,
  ),
  pain(
    'backLegPain',
    L('Spread into the legs', 'امتداد الألم للساقين'),
    L(
      'Has the pain travelled from your back down either leg?',
      'يمتدّ الألم من ظهرك لرجل وحدة أو الثنتين؟',
    ),
    L('pain radiating from the back into a leg', 'امتداد ألم الظهر إلى الطرف السفلي'),
    reported,
  ),
  pain(
    'backLegSide',
    L('Side of radiation', 'جهة امتداد الألم'),
    L('Which leg does the pain travel down?', 'لأي رجل يمتدّ الألم؟'),
    L('Back pain radiated down {}.', 'امتدّ ألم الظهر إلى {}.'),
    {
      field: choice({
        left: L('the left leg', 'الساق اليسرى'),
        right: L('the right leg', 'الساق اليمنى'),
        both: L('both legs', 'كلتا الساقين'),
      }),
      when: is('backLegPain'),
    },
  ),
  pain(
    'backBelowKnee',
    L('Spread below the knee', 'امتداد الألم تحت الركبة'),
    L('Does it go below the knee?', 'يوصل الألم لتحت الركبة؟'),
    L('radiation below the knee', 'امتداد الألم إلى ما تحت الركبة'),
    { when: is('backLegPain') },
  ),
  pain(
    'backLegEnd',
    L('Furthest point', 'أبعد موضع للألم'),
    L('How far down does it go on each affected side?', 'لوين يوصل الألم في كل جهة تتأثر؟'),
    L('The furthest extent of leg pain was described as {}.', 'مدى امتداد ألم الساق بحسب الإفادة {}.'),
    { ...text, when: is('backBelowKnee') },
  ),
  pain(
    'backMovement',
    L('Movement and rest', 'الحركة والراحة'),
    L(
      'What happens to the pain with activity and when you rest?',
      'وش يصير للألم مع الحركة وإذا ارتحت؟',
    ),
    L(
      'The effect of activity and rest on back pain was described as {}.',
      'أثر الحركة والراحة في ألم الظهر بحسب الإفادة {}.',
    ),
    { ...text, ...reported },
  ),
  pain(
    'backFlexion',
    L('Leaning forward', 'الانحناء للأمام'),
    L('Have you noticed it eases when you lean forward?', 'لاحظت إن الألم يخفّ إذا انحنيت لقدّام؟'),
    L('relief of back pain on leaning forward', 'تحسّن ألم الظهر عند الانحناء للأمام'),
    reported,
  ),
  pain(
    'backMorning',
    L('Back stiffness on waking', 'تيبّس الظهر عند الاستيقاظ'),
    L('Has your back felt stiff when you wake up in the morning?', 'إذا صحيت الصبح تحسّ ظهرك متيبّس؟'),
    L('back stiffness on waking in the morning', 'تيبّس الظهر عند الاستيقاظ صباحًا'),
    reported,
  ),
  pain(
    'backStiffCourse',
    L('Duration and movement', 'مدّة التيبّس والحركة'),
    L(
      'How long does the stiffness last? What happens when you move around?',
      'كم يستمرّ التيبّس؟ وش يصير له إذا تحرّكت؟',
    ),
    L(
      'The duration of back stiffness and response to movement were described as {}.',
      'مدّة تيبّس الظهر وأثر الحركة فيه بحسب الإفادة {}.',
    ),
    { ...text, when: is('backMorning') },
  ),
  pain(
    'backNight',
    L('Worse at night', 'اشتداد الألم ليلًا'),
    L('Is your back pain worse at night?', 'يزيد ألم ظهرك بالليل؟'),
    L('worsening of back pain at night', 'اشتداد ألم الظهر ليلًا'),
    { ...reported, ref: 'spinalCompression' },
  ),
  group('history', 'spinalCompression', 'critical')(
    'pastCancer',
    L('Previous cancer', 'مرض سرطاني سابق'),
    L(
      'Have you ever had a cancer that is no longer active?',
      'سبق كان عندك مرض سرطاني وقالوا لك إنه ما عاد نشط؟',
    ),
    L('a history of cancer no longer active', 'تاريخ مرض سرطاني لم يعد نشطًا'),
    { relevantTo: ['backPain', ...oncologyPaths] },
  ),
  pain(
    'backCancerDetails',
    L('Cancer history and timing', 'تفاصيل الورم وتوقيته'),
    L(
      'What do you recall about the type and timing, if known, in relation to these symptoms?',
      'وش تتذكّر عن نوع الورم وتوقيته إذا تعرف؟ ومتى بدأت هالأعراض بالنسبة له؟',
    ),
    L(
      'The cancer history in relation to these symptoms was described as {}.',
      'علاقة تاريخ الورم بتوقيت الأعراض بحسب الإفادة {}.',
    ),
    { ...text, when: possible('pastCancer', 'activeCancer'), ref: 'spinalCompression' },
  ),
]
