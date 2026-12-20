import { L, type Symptom } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'rigorPattern', 'critical', 'rigors')
const history = group('spells', 'rigorPattern', 'important', 'rigors')
const witness = group('witness', 'shakeAwareness', 'important', 'rigors')
const both = { also: ['chills'] as Symptom[] }
const text = { field: free }
const shaking = { when: is('shakeEpisode') }
const direct = { ...both, when: is('shakeWitness'), witness: true }

// The fever interview's "rigors" answer describes teeth chattering in that episode only.
export const rigorChecks = [
  check(
    'shakeEpisode',
    L('Severe shaking this episode', 'رجفة شديدة خلال النوبة'),
    L(
      'At any point this time, did you shake so hard you could not stop it?',
      'هالمرّة، جتك رجفة شديدة لدرجة ما قدرت توقفها؟',
    ),
    L('severe uncontrollable shaking', 'رجفة شديدة تعذّر إيقافها'),
    both,
  ),
  check(
    'shakeNow',
    L('Severe shaking now', 'رجفة شديدة الآن'),
    L('Are you shaking severely and unable to stop right now?', 'الحين ترجف بشدّة وما تقدر توقف الرجفة؟'),
    L('severe uncontrollable shaking now', 'رجفة شديدة يتعذّر إيقافها حاليًا'),
    both,
  ),
  check(
    'shakeAwareness',
    L('Loss of awareness or response', 'فقدان الوعي أو انقطاع الاستجابة'),
    L(
      'At any point in this episode, did you lose awareness or stop responding to people around you?',
      'خلال هالنوبة، غاب عنك الوعي أو صرت ما تستجيب للي حولك ولو للحظات؟',
    ),
    L(
      'loss of awareness or responsiveness during this episode',
      'فقدان الوعي أو انقطاع الاستجابة خلال هذه النوبة',
    ),
    { ...both, ref: 'shakeAwareness' },
  ),
]

export const rigorHistory = [
  history(
    'shakeDescription',
    L('Description of the movement', 'وصف الحركة'),
    L(
      'What happened to your body? What could you control, if anything?',
      'وش صار لجسمك؟ وش قدرت تتحكّم فيه من الحركات؟',
    ),
    L('The movement was described as {}.', 'وُصفت الحركة كما يلي {}.'),
    { ...both, ...text, when: possible('shakeEpisode') },
  ),
  history(
    'shakeLength',
    L('Length of severe shaking', 'مدّة الرجفة الشديدة'),
    L(
      'How long did the severe shaking last each time, or how long has it continued so far?',
      'كم استمرّت الرجفة الشديدة كل مرّة؟ وإذا ما وقفت، من متى وهي مستمرّة؟',
    ),
    L('The reported duration of severe shaking was {}.', 'مدّة الرجفة الشديدة بحسب الإفادة {}.'),
    { ...both, ...shaking, ...text },
  ),
  history(
    'shakeOverlap',
    L('Shaking and cold at the same time', 'تزامن الرجفة والبرد'),
    L(
      'Did the severe shaking and the sudden feeling of cold ever happen at the same time?',
      'صارت الرجفة الشديدة وإحساس البرد المفاجئ مع بعض ولو مرّة؟',
    ),
    L(
      'severe shaking coinciding with the sudden cold sensation',
      'تزامن الرجفة الشديدة مع الإحساس المفاجئ بالبرد',
    ),
    { ...both, when: { op: 'all', terms: [is('shakeEpisode'), is('chillEpisode')] } },
  ),
  history(
    'shakeSequence',
    L('Order of symptoms', 'ترتيب الأعراض'),
    L(
      'Which started first when they occurred together, or did the order vary?',
      'يوم صارت مع بعض، وش بدأ أول؟ أو يختلف الترتيب من مرّة لمرّة؟',
    ),
    L('Onset of the two symptoms was described as {}.', 'وُصف ترتيب بدء العرضين كما يلي {}.'),
    {
      when: is('shakeOverlap'),
      field: choice({
        cold: L('cold first', 'الإحساس بالبرد أولًا'),
        shaking: L('shaking first', 'الرجفة أولًا'),
        same: L('simultaneous', 'بدء العرضين معًا'),
        varies: L('variable in order', 'تفاوت الترتيب بين النوبات'),
      }),
    },
  ),
  history(
    'shakeDistribution',
    L('Extent of shaking', 'مدى انتشار الرجفة'),
    L(
      'Did your whole body shake, only part of it, or did that vary?',
      'كان جسمك كله يرجف، أو جزء منه بس، أو يختلف من مرّة لمرّة؟',
    ),
    L('The reported distribution of shaking was {}.', 'توزّع الرجفة بحسب الإفادة {}.'),
    {
      ...shaking,
      ref: 'shakeAwareness',
      field: choice({
        whole: L('the whole body', 'الجسم بأكمله'),
        part: L('part of the body', 'جزء من الجسم'),
        varies: L('different areas at different times', 'مواضع مختلفة في أوقات مختلفة'),
      }),
    },
  ),
  history(
    'shakeSites',
    L('Areas and spread', 'المواضع والامتداد'),
    L(
      'Which areas and which side? Did the shaking spread?',
      'أي أماكن وأي جهة؟ وهل انتقلت الرجفة لمكان ثاني؟',
    ),
    L(
      'The areas involved and any spread were described as {}.',
      'وُصفت مواضع الرجفة وامتدادها كما يلي {}.',
    ),
    {
      ...text,
      ref: 'shakeAwareness',
      when: { op: 'any', terms: [is('shakeDistribution', 'part'), is('shakeDistribution', 'varies')] },
    },
  ),
  history(
    'shakeTeeth',
    L('Chattering teeth', 'اصطكاك الأسنان'),
    L('Did your teeth chatter during the severe shaking?', 'وقت الرجفة الشديدة، كانت أسنانك تضرب ببعض؟'),
    L('teeth chattering during severe shaking', 'اصطكاك الأسنان وقت الرجفة الشديدة'),
    shaking,
  ),
  history(
    'shakeRepeated',
    L('Separate bouts of shaking', 'تكرّر نوبات الرجفة'),
    L('Did the severe shaking stop completely and then return?', 'وقفت الرجفة الشديدة تمامًا ثم رجعت؟'),
    L('separate bouts of severe shaking', 'نوبات منفصلة من الرجفة الشديدة'),
    shaking,
  ),
  history(
    'shakeFrequency',
    L('Number and timing of bouts', 'عدد النوبات وتوقيتها'),
    L(
      'How many bouts, how far apart and when was the most recent one?',
      'كم مرّة جتك؟ كم بين المرّة والثانية ومتى كانت آخر مرّة؟',
    ),
    L(
      'The number and timing of shaking spells were recalled as {}.',
      'عدد نوبات الرجفة وتوقيتها بحسب الإفادة {}.',
    ),
    { ...text, when: is('shakeRepeated') },
  ),
  history(
    'shakeRecovery',
    L('Return to usual state', 'العودة إلى الحالة المعتادة'),
    L(
      'After the last shaking spell stopped, did you feel completely back to normal?',
      'بعد ما وقفت آخر رجفة، حسّيت إنك رجعت لطبيعتك تمامًا؟',
    ),
    L(
      'a full return to the usual state after the last shaking spell',
      'عودة كاملة إلى الحالة المعتادة بعد آخر نوبة رجفة',
    ),
    { ref: 'shakeAwareness', when: { op: 'all', terms: [is('shakeEpisode'), is('shakeNow', false)] } },
  ),
  history(
    'shakeResidual',
    L('Symptoms after shaking', 'الأعراض بعد الرجفة'),
    L(
      'What felt different afterwards and what is still bothering you now?',
      'وش كان مختلف بعدها؟ ووش للحين يضايقك؟',
    ),
    L('Symptoms after the shaking were described as {}.', 'وُصفت الأعراض بعد الرجفة كما يلي {}.'),
    { ...text, ref: 'shakeAwareness', when: is('shakeRecovery', false) },
  ),
  history(
    'shakeAwarenessDetail',
    L('Awareness and recovery', 'الوعي والتعافي'),
    L(
      'What do you remember just before and afterwards? How long was your awareness or response affected?',
      'وش تتذكّر قبلها مباشرة وبعدها؟ وكم استمرّ تغيّر الوعي أو الاستجابة؟',
    ),
    L('The account of awareness and recovery was {}.', 'ورد عن الوعي والتعافي {}.'),
    { ...both, ...text, ref: 'shakeAwareness', when: possible('shakeAwareness') },
  ),
  history(
    'shakeWitness',
    L('Direct witness available', 'توفّر شاهد مباشر'),
    L(
      'With your permission, is someone available to describe what they saw during the spell?',
      'بإذنك، فيه أحد شاف النوبة ويقدر يوصفها بنفسه؟',
    ),
    L('availability of a direct witness to the spell', 'توفّر شاهد مباشر على النوبة'),
    { ...both, ref: 'shakeAwareness' },
  ),
  witness(
    'shakeAccount',
    L('Observed movements and timing', 'الحركات الملحوظة وتوقيتها'),
    L(
      'What did you see yourself from the start until the spell ended? Which parts moved and for how long? No names, please.',
      'وش شفت بنفسك من بداية النوبة لنهايتها؟ وش الأجزاء اللي تحرّكت وكم استمرّت الحركة؟ بدون أسماء.',
    ),
    L('The movements and timing were described as {}.', 'وُصفت الحركات وتوقيتها كما يلي {}.'),
    { ...direct, ...text },
  ),
  witness(
    'shakeUnresponsive',
    L('Observed lack of response', 'انقطاع الاستجابة بحسب الشاهد'),
    L(
      'Did you see a time when the person did not respond to you speaking to them?',
      'لاحظت في أي وقت إن الشخص ما استجاب لك لمّا كلّمته؟',
    ),
    L(
      'a period without response to speech during the spell',
      'فترة انقطاع الاستجابة للكلام خلال النوبة',
    ),
    { ...direct, priority: 'critical' },
  ),
  witness(
    'shakeWitnessRecovery',
    L('Observed return of response', 'استعادة الاستجابة بحسب الشاهد'),
    L(
      'How long did this last and how did the person respond afterwards?',
      'كم استمرّ هالشي؟ وكيف كانت استجابة الشخص بعدها؟',
    ),
    L(
      'The duration and subsequent response were described as {}.',
      'وُصفت المدّة والاستجابة اللاحقة كما يلي {}.',
    ),
    { ...both, ...text, witness: true, when: is('shakeUnresponsive') },
  ),
]
