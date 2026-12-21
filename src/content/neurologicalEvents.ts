import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { movementPaths, deficitPaths, neuroEvents } from './catalog.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'seizureEmergency', 'critical', 'seizure')
const during = group('during', 'eventSequence', 'important', 'seizure')
const witness = group('witness', 'eventSequence', 'important', 'seizure')
const recovery = group('recovery', 'eventSequence', 'important', 'seizure')
const history = group('history', 'eventSequence')
const both = { also: neuroEvents.filter((path) => path !== 'seizure') }
const observer = { ...both, observerOnly: true }
const direct = { ...both, witness: true, when: is('eventPermission') }
const movements = {
  ...direct,
  field: free,
  when: { op: 'any' as const, terms: [is('observedJerks'), is('observedStiff')] },
}
const detail = { ...both, field: free }

// Current observations must be reachable even if the person cannot give a history.
// Neither reported loss nor the availability of a separate witness gates these checks.
export const eventChecks = [
  check(
    'eventBreathing',
    L('Breathing concern now', 'مشكلة في التنفّس الآن'),
    L(
      'For the observer or student, is breathing absent or abnormal now?',
      'لمن يشاهد الحالة الآن، هل التنفّس متوقّف أو غير طبيعي الحين؟',
    ),
    L('absent or abnormal breathing now', 'توقّف التنفّس أو اضطرابه حاليًا'),
    observer,
  ),
  check(
    'convulsingNow',
    L('Convulsions continuing now', 'استمرار التشنّجات الآن'),
    L(
      'For the observer or student, are convulsions still happening?',
      'لمن يشاهد الحالة الآن، هل التشنّجات مستمرّة إلى الآن؟',
    ),
    L('ongoing convulsions', 'استمرار التشنّجات حاليًا'),
    observer,
  ),
  check(
    'longConvulsions',
    L('Convulsions lasting five minutes or more', 'تشنّجات لخمس دقائق أو أكثر'),
    L(
      'Did a single stretch of convulsions last at least five minutes? Do not wait to find out.',
      'هل استمرّ التشنّج خمس دقايق أو أكثر بدون توقّف؟ لا تنتظر عشان تتأكّد من المدّة.',
    ),
    L('continuous convulsions for at least five minutes', 'تشنّجات متواصلة لخمس دقائق على الأقل'),
    both,
  ),
  check(
    'repeatWithoutRecovery',
    L('Another event before recovery', 'تكرار النوبة قبل التعافي'),
    L(
      'Did another episode start before you were back to your usual self?',
      'بدأت نوبة ثانية قبل ما ترجع لطبيعتك؟',
    ),
    L('another episode before full recovery', 'تكرار النوبة قبل اكتمال التعافي'),
    both,
  ),
  check(
    'eventRecovered',
    L('Back to usual now', 'العودة للحالة المعتادة الآن'),
    L('Are you completely back to your usual self now?', 'رجعت لطبيعتك تمامًا الحين؟'),
    L('full recovery from this episode', 'التعافي التام من هذه النوبة'),
    both,
  ),
  check(
    'eventDeficit',
    L('New weakness or speech change', 'ضعف جديد أو تغيّر في الكلام'),
    L(
      'During or after this episode, was there sudden weakness on one side, facial drooping or trouble speaking, even briefly?',
      'وقت هالنوبة أو بعدها، صار فجأة ضعف بجهة واحدة أو ميلان بالفم أو صعوبة بالكلام ولو لفترة قصيرة؟',
    ),
    L(
      'sudden one-sided weakness, facial droop or speech difficulty during or after the episode',
      'ضعف مفاجئ في جهة واحدة أو ميلان الفم أو صعوبة الكلام أثناء النوبة أو بعدها',
    ),
    { ...both, ref: 'suddenDeficit' },
  ),
  check(
    'eventLastUsual',
    L('Last usual function and first change', 'آخر وقت للحالة المعتادة وأول تغيّر'),
    L(
      'When were things last as usual? What changed and when was it first noticed?',
      'متى آخر مرة كنت على طبيعتك؟ وش اللي تغيّر ومتى لاحظتوا التغيّر أول مرة؟',
    ),
    L(
      'The last usual state and first change were described as {}.',
      'آخر وقت للحالة المعتادة وأول تغيّر بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'suddenDeficit', when: possible('eventDeficit'), priority: 'important' },
  ),
  check(
    'eventHurt',
    L('Injury around this event', 'إصابة قرب وقت النوبة'),
    L(
      'Were you injured just before or during this episode, including a blow to the head?',
      'تعرّضت لإصابة قبل النوبة مباشرة أو خلالها، مثل ضربة على الرأس؟',
    ),
    L('injury just before or during the episode', 'إصابة قبيل النوبة أو أثناءها'),
    { ...both, ref: 'seizureFeatures' },
  ),
  check(
    'eventHurtDetails',
    L('Injury and sequence', 'تفاصيل الإصابة وتوقيتها'),
    L(
      'Where and how badly were you hurt? What happened first?',
      'وين كانت الإصابة ووش شدّتها؟ وش صار أول؟',
    ),
    L('The injury and sequence were described as {}.', 'وصف الإصابة وتسلسل الأحداث بحسب الإفادة {}.'),
    { ...detail, ref: 'seizureFeatures', when: possible('eventHurt'), priority: 'important' },
  ),
]

export const eventAccounts = [
  during(
    'eventOnsetCourse',
    L('Speed of onset and offset', 'سرعة بداية النوبة وانتهائها'),
    L(
      'Did the change happen suddenly or build up gradually? If it stopped, how did it end?',
      'صار التغيّر فجأة أو زاد بالتدريج؟ وإذا انتهت النوبة، كيف انتهت؟',
    ),
    L(
      'The onset and course of the event were described as {}.',
      'بداية النوبة ومسارها بحسب الإفادة {}.',
    ),
    detail,
  ),
  during(
    'spellDuration',
    L('Duration of the event', 'مدّة النوبة'),
    L(
      'About how long did the event itself last, apart from the time it took to recover? Include the units.',
      'كم استمرّت النوبة نفسها تقريبًا بدون فترة التعافي؟ حدّد إذا كانت بالثواني أو الدقايق أو غيرها.',
    ),
    L('The event itself reportedly lasted {}.', 'مدّة النوبة نفسها بحسب الإفادة {}.'),
    detail,
  ),
  during(
    'eventRecall',
    L('Personal account', 'وصف ما تتذكّره'),
    L(
      'What is the last thing you remember before this, what do you recall during it and what is your first memory afterwards?',
      'وش آخر شي تذكره قبلها، ووش تتذكّر وقتها، وأول شي تذكره بعدها؟',
    ),
    L(
      'Recall before, during and after the event was described as {}.',
      'ما يتذكّره الشخص قبل النوبة وأثناءها وبعدها هو {}.',
    ),
    detail,
  ),
  during(
    'awarenessChange',
    L('Change in awareness', 'تغيّر إدراك المحيط'),
    L(
      'Did your awareness of what was going on around you change at any point?',
      'تغيّر إحساسك باللي يصير حولك في أي لحظة؟',
    ),
    L('a change in awareness during the episode', 'تغيّر إدراك المحيط أثناء النوبة'),
    both,
  ),
  during(
    'awarenessDetail',
    L('What could be heard or understood', 'السمع والفهم وقت النوبة'),
    L('What could you hear or understand? Could you respond?', 'وش كنت تسمع أو تفهم؟ قدرت تردّ؟'),
    L(
      'Awareness and ability to respond were described as {}.',
      'الإدراك والقدرة على الاستجابة بحسب الإفادة {}.',
    ),
    { ...detail, when: possible('awarenessChange') },
  ),
  during(
    'eventBite',
    L('Tongue injury', 'إصابة اللسان'),
    L('Did you notice a bite on your tongue?', 'لاحظت عضّة في لسانك؟'),
    L('a tongue bite around the event', 'عضّة في اللسان قرب وقت النوبة'),
    { ...both, ref: 'blackouts' },
  ),
  during(
    'eventBiteSite',
    L('Bite location', 'موضع العضّة'),
    L(
      'Where was it, for example along the side or at the tip?',
      'وين العضّة، مثلًا على جنب اللسان أو طرفه؟',
    ),
    L('The reported bite site was {}.', 'موضع العضّة بحسب الإفادة {}.'),
    { ...detail, ref: 'blackouts', when: is('eventBite') },
  ),
  during(
    'eventLeak',
    L('Urine leakage', 'تسرّب البول'),
    L(
      'In private, if comfortable, did any urine leak during the episode?',
      'على انفراد وإذا يناسبك، تسرّب منك بول وقت النوبة؟',
    ),
    L('urine leakage during the event', 'تسرّب البول أثناء النوبة'),
    both,
  ),
  witness(
    'eventWitness',
    L('Direct witness available', 'توفّر شاهد مباشر'),
    L(
      'Is someone who saw this event available? Please leave out names.',
      'فيه أحد متاح شاف هالنوبة بنفسه؟ من غير أسماء.',
    ),
    L('an available eyewitness to this episode', 'توفّر شاهد مباشر على هذه النوبة'),
    both,
  ),
  witness(
    'eventPermission',
    L('Agreement to hear the witness', 'الموافقة على سماع الشاهد'),
    L(
      'May we hear separately from that person without recording any identifying details?',
      'تسمح لنا نسمع منه على انفراد بدون ما نسجّل أي بيانات تكشف الهوية؟',
    ),
    L('agreement to hear the eyewitness separately', 'الموافقة على سماع الشاهد على انفراد'),
    { ...both, when: is('eventWitness') },
  ),
  witness(
    'observedBefore',
    L('First change seen', 'أول تغيّر شوهد'),
    L(
      'What was the person doing before the event and what changed first? No names, please.',
      'وش كان الشخص يسوّي قبل النوبة ووش أول تغيّر شفته؟ بدون أسماء.',
    ),
    L('The start of the event was described as {}.', 'وصف النشاط قبل النوبة وأول تغيّر ملحوظ هو {}.'),
    { ...direct, field: free },
  ),
  witness(
    'observedResponse',
    L('Observed loss of response', 'انقطاع الاستجابة بحسب الشاهد'),
    L(
      'Did you see a period when the person did not respond to you?',
      'مرّت فترة ما كان الشخص يردّ عليك فيها؟',
    ),
    L('a period without response during the episode', 'فترة دون استجابة أثناء النوبة'),
    direct,
  ),
  witness(
    'responseInterval',
    L('Time without response', 'مدّة انقطاع الاستجابة'),
    L(
      'About how long was there no response? How did you time it and what response came first?',
      'كم تقريبًا استمرّ عدم الاستجابة؟ كيف قدّرت المدّة ووش كانت أول استجابة؟',
    ),
    L(
      'The interval without response, timing method and first response were described as {}.',
      'مدّة انقطاع الاستجابة وطريقة تقديرها وأول استجابة {}.',
    ),
    { ...direct, when: is('observedResponse'), field: free },
  ),
  witness(
    'observedAppearance',
    L('Eyes, colour and breathing', 'العينان واللون والتنفّس'),
    L(
      'What did you see in the eyes, skin colour and breathing during the event?',
      'وش لاحظت على العيون ولون الجلد والتنفّس وقت النوبة؟',
    ),
    L('Eye appearance, colour and breathing were described as {}.', 'مظهر العينين واللون والتنفّس {}.'),
    { ...direct, ref: 'blackouts', field: free },
  ),
  witness(
    'observedStiff',
    L('Stiffening seen', 'تيبّس ملحوظ'),
    L('Did you see any part of the body stiffen?', 'شفت أي جزء من الجسم يتيبّس؟'),
    L('stiffening during the event', 'تيبّس أثناء النوبة'),
    { ...direct, ref: 'seizureFeatures' },
  ),
  witness(
    'observedJerks',
    L('Jerking seen', 'نفضات ملحوظة'),
    L('Did you see any jerking movements?', 'شفت أي نفضات في الجسم؟'),
    L('jerking during the event', 'نفضات أثناء النوبة'),
    direct,
  ),
  witness(
    'movementSequence',
    L('Location, spread and sequence', 'موضع الحركة وانتشارها وتسلسلها'),
    L(
      'Where did the movements start, which side was involved and how did they spread or stop? When did they occur relative to any fall?',
      'وين بدأت الحركات وفي أي جهة؟ كيف انتشرت أو وقفت؟ وإذا طاح الشخص، متى صارت الحركات بالنسبة للطيحة؟',
    ),
    L('The distribution and sequence of movements were described as {}.', 'توزّع الحركات وتسلسلها {}.'),
    { ...movements, ref: 'seizureFeatures' },
  ),
  witness(
    'observedLength',
    L('Duration of movements', 'مدّة الحركات'),
    L(
      'How long did the stiffening or jerking last? Give units and say whether you timed it.',
      'كم استمرّ التيبّس أو النفضات؟ بالثواني أو الدقايق؟ وهل حسبت الوقت؟',
    ),
    L('The duration of movements was described as {}.', 'مدّة الحركات {}.'),
    movements,
  ),
  witness(
    'observedAfter',
    L('Recovery seen', 'التعافي بحسب الشاهد'),
    L(
      'What happened afterwards? How did alertness, speech and behaviour change over time?',
      'وش صار بعدها؟ كيف تغيّر الانتباه والكلام والتصرّف مع الوقت؟',
    ),
    L('The observed course of recovery was {}.', 'مسار التعافي الملحوظ {}.'),
    { ...direct, field: free },
  ),
  witness(
    'witnessRecovered',
    L('Full recovery seen', 'التعافي التام بحسب الشاهد'),
    L('Has the person returned completely to their usual self now?', 'رجع الشخص لطبيعته تمامًا الحين؟'),
    L('full recovery from this episode', 'التعافي التام من هذه النوبة'),
    { ...direct, priority: 'critical', ref: 'seizureEmergency' },
  ),
  recovery(
    'backToUsualTime',
    L('Time to full recovery', 'المدّة حتى التعافي التام'),
    L('How long did it take to feel completely back to usual?', 'كم أخذت وقت لين رجعت لطبيعتك تمامًا؟'),
    L('Time to full recovery was reported as {}.', 'مدّة العودة للحالة المعتادة بحسب الإفادة {}.'),
    { ...detail, when: is('eventRecovered') },
  ),
  recovery(
    'eventResidual',
    L('Changes still present', 'التغيّرات المتبقّية'),
    L('What still feels different now?', 'وش اللي باقي مختلف الحين؟'),
    L('The persisting changes were described as {}.', 'التغيّرات المستمرّة بحسب الإفادة {}.'),
    { ...detail, when: is('eventRecovered', false) },
  ),
  recovery(
    'eventConfusion',
    L('Confusion afterwards', 'تشوّش بعد النوبة'),
    L(
      'After the episode, was there any confusion about where you were or what was happening?',
      'بعد النوبة، تلخبطت في وين كنت أو وش اللي يصير؟',
    ),
    L('confusion after the event', 'تشوّش بعد النوبة'),
    { ...both, ref: 'blackouts' },
  ),
  recovery(
    'eventConfusionCourse',
    L('Course of confusion', 'مسار التشوّش'),
    L('How long did that last, and what is it like now?', 'كم استمرّ التشوّش وكيف الوضع الحين؟'),
    L('The course of confusion was described as {}.', 'مسار التشوّش بحسب الإفادة {}.'),
    { ...detail, when: is('eventConfusion'), ref: 'blackouts' },
  ),
  history(
    'brainHistory',
    L('Previous neurological illness or injury', 'مرض عصبي أو إصابة سابقة'),
    L(
      'Have you had a serious head injury, a stroke or a condition such as meningitis, encephalitis or a brain tumour?',
      'سبق صار لك إصابة قوية بالرأس أو جلطة دماغية أو مرض مثل التهاب السحايا أو التهاب الدماغ أو ورم في الدماغ؟',
    ),
    L(
      'a previous serious head injury, stroke or other neurological illness',
      'إصابة سابقة شديدة في الرأس أو سكتة دماغية أو مرض عصبي آخر',
    ),
    { relevantTo: [...neuroEvents, ...deficitPaths, ...movementPaths] },
  ),
  history(
    'brainHistoryDetail',
    L('Condition and timing', 'الحالة وتوقيتها'),
    L(
      'What were you told, when was it and what effects lasted?',
      'وش قالوا لك وقتها، ومتى صار هذا، ووش الآثار اللي استمرّت؟',
    ),
    L('The earlier neurological history was described as {}.', 'التاريخ العصبي السابق بحسب الإفادة {}.'),
    {
      relevantTo: [...neuroEvents, ...deficitPaths, ...movementPaths],
      field: free,
      when: possible('brainHistory'),
    },
  ),
]
