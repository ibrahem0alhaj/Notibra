import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'blackoutContext', 'critical', 'lossOfConsciousness')
const before = group('before', 'blackoutContext', 'important', 'lossOfConsciousness')
const during = group('during', 'blackoutContext', 'important', 'lossOfConsciousness')
const witness = group('witness', 'blackoutContext', 'important', 'lossOfConsciousness')
const after = group('recovery', 'blackoutContext', 'important', 'lossOfConsciousness')
const direct = { witness: true, when: is('eventPermission') }

// A fall, a memory gap and a period without response are separate observations.
// Keep their histories open when loss itself is uncertain or denied.
export const blackoutHistory = [
  check(
    'blackoutBleeding',
    L('Bleeding near the event', 'نزف قرب وقت النوبة'),
    L(
      'Was there heavy bleeding just before or around this episode?',
      'صار نزيف غزير قبل النوبة مباشرة أو حول وقتها؟',
    ),
    L('heavy bleeding around the episode', 'نزف غزير قرب وقت النوبة'),
    { ref: 'bloodFaint' },
  ),
  check(
    'blackoutBleedDetail',
    L('Site, timing and ongoing bleeding', 'موضع النزف وتوقيته واستمراره'),
    L(
      'Where was the bleeding, how much, and is it still happening?',
      'من وين كان النزيف وكم الكمية؟ للحين مستمرّ؟',
    ),
    L('Bleeding around the event was described as {}.', 'تفاصيل النزف قرب وقت النوبة {}.'),
    { field: free, when: possible('blackoutBleeding'), ref: 'bloodFaint', priority: 'important' },
  ),
  before(
    'positionShift',
    L('Recent change of posture', 'تغيّر الوضعية قبيل النوبة'),
    L(
      'Had you just changed position, for example stood up after sitting or lying down?',
      'كنت توّك مغيّر وضعيتك، مثلًا قمت من الجلوس أو من السرير؟',
    ),
    L('a change in posture just before the event', 'تغيّر وضعية الجسم قبيل النوبة'),
  ),
  before(
    'shiftInterval',
    L('Position and interval', 'الوضعية والفاصل الزمني'),
    L(
      'What position did you move from and to? How soon did symptoms start?',
      'من أي وضعية غيّرت ولأي وضعية؟ وبعد كم بدأت الأعراض؟',
    ),
    L(
      'The postural change and interval were described as {}.',
      'تغيّر الوضعية والفاصل حتى بدء الأعراض بحسب الإفادة {}.',
    ),
    { field: free, when: is('positionShift') },
  ),
  before(
    'blackoutContextChanges',
    L('Fluid losses and other changes', 'فقد السوائل وتغيّرات أخرى'),
    L(
      'In private, if comfortable, what else was happening beforehand, such as fluid loss, low sugar, alcohol or other substance use?',
      'على انفراد وإذا يناسبك، وش صار قبلها غير كذا؟ مثل فقد سوائل أو هبوط سكّر أو استخدام كحول أو مواد ثانية؟',
    ),
    L('Other circumstances preceding the event were {}.', 'الظروف الأخرى السابقة للنوبة {}.'),
    { field: free },
  ),
  before(
    'priorLossCourse',
    L('Earlier blackouts and assessment', 'النوبات السابقة وتقييمها'),
    L(
      'How did earlier episodes and recovery compare with this one? What were you told about any assessment or care?',
      'وش الفرق بين هالنوبة واللي قبلها في اللي صار والتعافي؟ وش قالوا لك عن أي تقييم أو رعاية سابقة؟',
    ),
    L(
      'The comparison with earlier blackouts and reported care was {}.',
      'المقارنة بنوبات فقدان الوعي السابقة والرعاية المذكورة {}.',
    ),
    { when: is('priorLoss'), field: free },
  ),
  during(
    'memoryGap',
    L('Gap in memory', 'فجوة في الذاكرة'),
    L('Is there part of the episode you cannot remember?', 'فيه جزء من اللي صار ما تقدر تتذكّره؟'),
    L('a gap in recall during the episode', 'فجوة في الذاكرة أثناء النوبة'),
  ),
  during(
    'lossBasis',
    L('Basis for the account', 'أساس الإفادة'),
    L(
      'What makes you think you may have lost consciousness? Which parts were you told about afterwards?',
      'وش اللي خلاك تظنّ إنك فقدت الوعي؟ وأي تفاصيل قالوها لك بعدين؟',
    ),
    L(
      'The basis for possible loss of consciousness was described as {}.',
      'أساس الاشتباه بفقدان الوعي بحسب الإفادة {}.',
    ),
    { when: possible('loss'), field: free },
  ),
  during(
    'blackoutFall',
    L('Fall or slump', 'سقوط أو تهدّل الجسم'),
    L('Did you fall or slump during the episode?', 'طحت أو ارتخى جسمك وقت النوبة؟'),
    L('a fall or slump during the episode', 'سقوط أو تهدّل الجسم أثناء النوبة'),
  ),
  witness(
    'observedFall',
    L('Fall or slump seen', 'سقوط أو تهدّل بحسب الشاهد'),
    L('Did you see the person fall or slump?', 'شفت الشخص يطيح أو يرتخي جسمه؟'),
    L('a fall or slump during the episode', 'سقوط أو تهدّل الجسم أثناء النوبة'),
    direct,
  ),
  witness(
    'fallSequence',
    L('Sequence of the fall', 'تسلسل السقوط'),
    L(
      'How did the person go down? What did you see immediately before and after that?',
      'كيف طاح الشخص أو ارتخى جسمه؟ وش شفت قبلها وبعدها مباشرة؟',
    ),
    L(
      'The observed sequence around the fall or slump was {}.',
      'تسلسل ما شوهد عند السقوط أو التهدّل {}.',
    ),
    { witness: true, when: is('observedFall'), field: free },
  ),
  after(
    'lossTimingBasis',
    L('Estimate of time unconscious', 'تقدير مدة فقدان الوعي'),
    L(
      'How was the time unconscious estimated? Was it timed, or is it an impression?',
      'كيف تقدّرت مدّة فقدان الوعي؟ أحد حسب الوقت أو هو مجرّد تقدير؟',
    ),
    L('The basis for the estimated time unconscious was {}.', 'أساس تقدير مدّة فقدان الوعي {}.'),
    { field: free, when: is('loss') },
  ),
  after(
    'wakingCourse',
    L('Return of consciousness', 'عودة الوعي'),
    L(
      'How did you come round and what help, if any, did you receive?',
      'كيف رجع لك الوعي؟ وإذا أحد ساعدك، وش المساعدة اللي تلقّيتها؟',
    ),
    L(
      'Return of consciousness and any help received were described as {}.',
      'عودة الوعي وما قُدّم من مساعدة بحسب الإفادة {}.',
    ),
    { field: free, when: is('loss') },
  ),
  after(
    'orientationAfter',
    L('Awareness on recovery', 'الإدراك عند الإفاقة'),
    L(
      'When you came round, how soon did you recognise where you were and what had happened?',
      'لما أفقت، كم أخذت وقت عشان تعرف وين أنت ووش صار؟',
    ),
    L('The return of orientation was described as {}.', 'عودة إدراك المكان وما حدث بحسب الإفادة {}.'),
    { field: free, when: is('loss') },
  ),
]
