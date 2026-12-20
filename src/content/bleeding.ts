import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const urgent = group('urgent', 'procedureBleeding', 'critical', 'bleeding')
const blood = group('bleeding', 'bleedHistory', 'important', 'bleeding')
const episode = { when: is('bleedEpisode') }
const detail = { field: free }
const describe = { ...detail, when: possible('bleedEpisode') }

export const bleedingSafety = [
  urgent(
    'bleedProcedure',
    L('Bleeding after a recent procedure', 'نزف بعد إجراء حديث'),
    L(
      'This time, has there been unexpected bleeding after a procedure such as surgery or a tooth extraction, even after a delay?',
      'هالمرّة، صار نزيف غير متوقّع بعد إجراء مثل عملية أو خلع سن، حتى لو بدأ بعدها بفترة؟',
    ),
    L('unexpected bleeding after a recent procedure', 'نزف غير متوقّع بعد إجراء حديث'),
  ),
  urgent(
    'bleedDelay',
    L('Procedure and delay', 'الإجراء والفترة حتى النزف'),
    L(
      'Which procedure and when? How long afterwards did you first notice bleeding?',
      'وش الإجراء ومتى كان؟ وبعده بكم لاحظت النزيف أول مرّة؟',
    ),
    L(
      'The recent procedure and interval to bleeding were described as {}.',
      'الإجراء الحديث والفترة حتى بدء النزف بحسب الإفادة {}.',
    ),
    { ...detail, when: is('bleedProcedure') },
  ),
]

export const bleedingHistory = [
  blood(
    'bleedLook',
    L('What was seen', 'وصف ما شوهد'),
    L(
      'What did you see, including the colour? What made you think it might be blood?',
      'وش شفت ووش كان لونه؟ وش خلّاك تظن إنه ممكن يكون دم؟',
    ),
    L('The appearance of the material was described as {}.', 'شكل المادة الملحوظة بحسب الإفادة {}.'),
    describe,
  ),
  blood(
    'bleedOrigin',
    L('Possible source', 'المصدر المحتمل'),
    L(
      'Where do you think it came from? What makes that clear or uncertain?',
      'من وين تتوقّع كان مصدره؟ وش اللي خلّاك تتأكّد أو تشك؟',
    ),
    L('The account of the possible source was {}.', 'الإفادة عن المصدر المحتمل {}.'),
    describe,
  ),
  blood(
    'bleedAmount',
    L('Estimated amount', 'الكمية التقديرية'),
    L(
      'Roughly how much did you see at each site? What helped you judge, such as soaked tissues or dressings?',
      'تقريبًا كم شفت بكل موضع؟ وش ساعدك تقدّر الكمية، مثل عدد المناديل أو الضمادات اللي تشبّعت؟',
    ),
    L('The estimated amount seen was {}.', 'بلغت الكمية الملحوظة تقديريًا {}.'),
    describe,
  ),
  blood(
    'bleedDuration',
    L('Length of an individual bleed', 'مدّة النزف في المرّة الواحدة'),
    L(
      'How long did the longest stretch of bleeding last, or how long has it continued so far?',
      'وش أطول مدّة استمرّ فيها النزيف بدون توقّف؟ وإذا مستمرّ، كم له إلى الحين؟',
    ),
    L('The longest continuous bleed was estimated at {}.', 'أطول مدّة متواصلة للنزف بحسب الإفادة {}.'),
    { ...episode, ...detail },
  ),
  blood(
    'bleedTrend',
    L('Rate of bleeding', 'وتيرة النزف'),
    L('While it was happening, how did the flow change?', 'وقت النزيف، كيف تغيّرت شدّته؟'),
    L('During the bleed, {}.', 'أثناء النزف، {}.'),
    {
      ...episode,
      field: choice({
        more: L('the flow increased', 'ازداد تدفّق الدم'),
        same: L('the flow stayed about the same', 'بقي تدفّق الدم على وتيرة متقاربة'),
        less: L('the flow decreased', 'خفّ تدفّق الدم'),
        varies: L('the flow varied', 'تفاوت تدفّق الدم'),
      }),
    },
  ),
  blood(
    'bleedRestart',
    L('Restarting after a pause', 'عودة النزف بعد توقّفه'),
    L('Did bleeding stop completely and then start again this time?', 'هالمرّة وقف النزيف تمامًا ثم رجع؟'),
    L('bleeding restarting after a complete pause', 'عودة النزف بعد توقّفه تمامًا'),
    episode,
  ),
  blood(
    'bleedIntervals',
    L('Frequency and intervals', 'التكرار والفترات الفاصلة'),
    L(
      'How many times did it restart? How long were the breaks, and was it at the same site?',
      'كم مرّة رجع النزيف؟ وكم كان يوقف بين المرّات؟ وهل كان بنفس المكان؟',
    ),
    L('Recurrence and intervals were described as {}.', 'تكرار النزف والفترات الفاصلة بحسب الإفادة {}.'),
    { ...detail, when: is('bleedRestart') },
  ),
  blood(
    'bleedStopped',
    L('Last bleeding and how it stopped', 'آخر نزف وكيف توقّف'),
    L(
      'When did it last stop? Did it stop by itself or was help needed?',
      'متى آخر مرّة وقف؟ وقف من نفسه أو احتجت مساعدة؟',
    ),
    L(
      'The account of when and how bleeding last stopped was {}.',
      'توقيت توقّف النزف آخر مرّة وكيفيته بحسب الإفادة {}.',
    ),
    { ...detail, when: { op: 'all', terms: [is('bleedEpisode'), is('bleedNow', false)] } },
  ),
  blood(
    'bleedInjury',
    L('Bleeding after injury', 'نزف بعد إصابة'),
    L(
      'Did any of this bleeding follow an injury, even a small cut?',
      'فيه نزيف من هالمرّات صار بعد إصابة، حتى لو جرح بسيط؟',
    ),
    L('bleeding following an injury during this episode', 'نزف عقب إصابة خلال هذه النوبة'),
    episode,
  ),
  blood(
    'bleedInjuryDetail',
    L('Injury and bleeding', 'الإصابة والنزف'),
    L(
      'In private if you prefer, what happened? How soon did the bleeding start and how did it compare with what you expected?',
      'إذا تفضّل نتكلم على انفراد، وش صار؟ بعد كم بدأ النزيف؟ وكيف كان مقارنة باللي توقّعته؟',
    ),
    L(
      'The injury and subsequent bleeding were described as {}.',
      'الإصابة والنزف بعدها بحسب الإفادة {}.',
    ),
    { ...detail, when: is('bleedInjury') },
  ),
  blood(
    'bleedSpontaneous',
    L('Bleeding without an obvious trigger', 'نزف بلا محفّز واضح'),
    L(
      'Did any bleeding start without an obvious trigger?',
      'فيه مرّة بدأ فيها النزيف بدون شي واضح قبله؟',
    ),
    L('bleeding without an apparent trigger', 'نزف دون محفّز واضح'),
    episode,
  ),
  blood(
    'bleedNose',
    L('Nosebleed', 'رعاف'),
    L('Has your nose bled at any point this time?', 'هالمرّة نزل دم من خشمك بأي وقت؟'),
    L('a nosebleed during this episode', 'رعاف خلال هذه النوبة'),
  ),
  blood(
    'bleedNoseDetail',
    L('Side and direction', 'الجهة واتجاه الدم'),
    L(
      'Which side? Did you notice blood at the front, down your throat or both?',
      'من أي جهة؟ لاحظت الدم يطلع من قدّام أو ينزل للحلق أو الاثنين؟',
    ),
    L('The nosebleed was described as {}.', 'وصف الرعاف بحسب الإفادة {}.'),
    { ...detail, when: is('bleedNose') },
  ),
  blood(
    'bleedGums',
    L('Gum bleeding', 'نزف اللثة'),
    L('Have your gums bled this time?', 'هالمرّة نزل دم من اللثة؟'),
    L('gum bleeding during this episode', 'نزف اللثة خلال هذه النوبة'),
  ),
  blood(
    'bleedGumsDetail',
    L('Circumstances of gum bleeding', 'ظروف نزف اللثة'),
    L(
      'When did that happen, for example with brushing or on its own?',
      'متى صار هالشي، مثلًا مع التفريش أو من نفسه؟',
    ),
    L('The circumstances of gum bleeding were described as {}.', 'ظروف نزف اللثة بحسب الإفادة {}.'),
    { ...detail, when: is('bleedGums') },
  ),
  blood(
    'bleedPrior',
    L('Earlier similar bleeding', 'نزف مشابه سابق'),
    L('Before this episode, had you had similar bleeding?', 'قبل هالمرّة، سبق صار لك نزيف مشابه؟'),
    L('similar bleeding before this episode', 'نزف مشابه قبل هذه النوبة'),
  ),
  blood(
    'bleedPriorDetail',
    L('Earlier sites and assessment', 'المواضع والتقييم السابق'),
    L(
      'How old were you when that first happened? Where was it, how often did it happen and what were you told?',
      'كم كان عمرك أول مرّة؟ من وين كان النزيف وكم تكرّر؟ وإذا راجعت بسببه وش قالوا لك؟',
    ),
    L(
      'Earlier bleeding and any assessment were described as {}.',
      'النزف السابق وأي تقييم له بحسب الإفادة {}.',
    ),
    { ...detail, when: is('bleedPrior') },
  ),
]
