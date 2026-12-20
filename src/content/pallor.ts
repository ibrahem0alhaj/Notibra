import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const urgent = group('urgent', 'pallorHistory', 'critical', 'pallor')
const colour = group('colour', 'pallorHistory', 'important', 'pallor')
const text = { field: free }
const reported = { when: is('paleEpisode') }
const describe = { when: possible('paleEpisode') }

export const pallorChecks = [
  urgent(
    'paleSudden',
    L('Sudden widespread pallor', 'شحوب مفاجئ واسع الانتشار'),
    L(
      'Did the skin over much of your body suddenly look very pale this time?',
      'هالمرّة، صار لون الجلد في جزء كبير من جسمك شاحب جدًا فجأة؟',
    ),
    L('sudden widespread pallor during this episode', 'شحوب مفاجئ واسع الانتشار خلال النوبة'),
    { also: ['fatigue'], ref: 'acuteBleeding' },
  ),
  urgent(
    'paleEpisode',
    L('Paler than usual this episode', 'شحوب مقارنة بالمعتاد خلال النوبة'),
    L(
      'At any point this time, have you or others noticed any area looking paler than usual?',
      'هالمرّة، لاحظت أنت أو أحد غيرك في أي وقت إن فيه مكان لونه أشحب من المعتاد؟',
    ),
    L('unusual pallor during this episode', 'شحوب غير معتاد خلال النوبة'),
    { also: ['fatigue'] },
  ),
  urgent(
    'paleNow',
    L('Pallor now', 'شحوب حالي'),
    L('Does any area look paler than usual now?', 'فيه أي مكان لونه أشحب من المعتاد الحين؟'),
    L('current pallor', 'شحوب حالي'),
  ),
]

export const pallorHistory = [
  colour(
    'paleObserver',
    L('Who noticed the possible change', 'من لاحظ التغيّر المحتمل'),
    L(
      'Who noticed the possible change first? No names, please.',
      'مين أول من لاحظ احتمال تغيّر اللون؟ بدون أسماء.',
    ),
    L('The possible change was first noticed by {}.', 'أول من لاحظ التغيّر المحتمل هو {}.'),
    {
      ...describe,
      field: choice({
        self: L('the patient', 'المريض'),
        other: L('someone else', 'شخص آخر'),
        both: L('the patient and another person together', 'المريض وشخص آخر معًا'),
      }),
    },
  ),
  colour(
    'paleSites',
    L('Sites and sides', 'المواضع والجهات'),
    L('Where did the colour seem different? Which side or sides?', 'وين بان اختلاف اللون؟ في أي جهة؟'),
    L(
      'Sites of a possible colour change were described as {}.',
      'لوحظ تغيّر محتمل في اللون في المواضع الآتية {}.',
    ),
    { ...describe, ...text },
  ),
  colour(
    'paleAppearance',
    L('Usual colour and visibility', 'اللون المعتاد ووضوح التغيّر'),
    L(
      'What looked different from the usual colour? What made it hard to tell, if anything?',
      'وش اختلف عن اللون المعتاد؟ فيه شي صعّب ملاحظة الفرق؟',
    ),
    L(
      'The appearance compared with usual was described as {}.',
      'المظهر مقارنة بالمعتاد بحسب الإفادة {}.',
    ),
    { ...describe, ...text },
  ),
  colour(
    'paleLids',
    L('Earlier observation inside the eyelids', 'ما لوحظ سابقًا داخل الجفون'),
    L(
      'Without checking now, had anyone already noticed the inside of the eyelids looking paler than usual this time?',
      'بدون ما تفحص الحين، هالمرّة سبق لاحظ أحد إن داخل الجفون أشحب من المعتاد؟',
    ),
    L(
      'the inside of the eyelids appearing paler than usual this time',
      'ظهور باطن الجفون بلون أشحب من المعتاد خلال النوبة',
    ),
    { ...describe, ref: 'pallorSites' },
  ),
  colour(
    'paleExtent',
    L('Distribution of pallor', 'توزّع الشحوب'),
    L(
      'At its most extensive, was the paleness in one area, in several separate areas or widespread?',
      'لما كان الشحوب بأوسع امتداد له، كان في مكان واحد أو في أماكن متفرّقة أو منتشر على الجسم؟',
    ),
    L('The distribution of pallor was described as {}.', 'وُصف توزّع الشحوب بأنه {}.'),
    {
      ...reported,
      field: choice({
        local: L('limited to one area', 'محدود بموضع واحد'),
        several: L('in several separate areas', 'في مواضع متفرّقة'),
        general: L('widespread', 'واسع الانتشار'),
      }),
    },
  ),
  colour(
    'paleLocal',
    L('Changes in that area', 'التغيّرات في ذلك الموضع'),
    L(
      'What else changed in that area, for example its colour over time, warmth or feeling?',
      'وش تغيّر بعد في هالمكان، مثل تدرّج اللون أو الحرارة أو الإحساس؟',
    ),
    L('Local changes were described as {}.', 'التغيّرات الموضعية بحسب الإفادة {}.'),
    { ...text, when: is('paleExtent', 'local') },
  ),
  colour(
    'pallorCourse',
    L('Course of pallor', 'مسار الشحوب'),
    L('How has the paleness changed since it was first noticed?', 'كيف تغيّر الشحوب من أول ما لاحظتوه؟'),
    L('The course of pallor was described as {}.', 'مسار الشحوب بحسب الإفادة {}.'),
    { ...text, ...reported },
  ),
  colour(
    'paleSpells',
    L('Pallor that comes and goes', 'شحوب متقطّع'),
    L(
      'Has the paleness gone away and then come back during this episode?',
      'خلال هالفترة، راح الشحوب ورجع مرّة ثانية؟',
    ),
    L('recurrent pallor with intervening recovery', 'زوال الشحوب وعودته خلال النوبة'),
    reported,
  ),
  colour(
    'paleIntervals',
    L('Triggers and time between spells', 'المحفّزات والفترات بين النوبات'),
    L(
      'What was happening each time? How long did the change last and when did the usual colour return?',
      'وش كان يصير كل مرّة؟ وكم استمرّ التغيّر ومتى رجع اللون لطبيعته؟',
    ),
    L(
      'Circumstances, duration and return of usual colour were described as {}.',
      'الظروف والمدّة وعودة اللون المعتاد بحسب الإفادة {}.',
    ),
    { ...text, when: is('paleSpells') },
  ),
  colour(
    'palePrior',
    L('Previous similar pallor', 'شحوب مماثل سابق'),
    L(
      'Before this episode, had anyone noticed similar paleness?',
      'قبل هالمرّة، سبق لاحظت أنت أو أحد غيرك شحوب مثله؟',
    ),
    L('a previous similar episode of pallor', 'نوبة شحوب مماثلة سابقة'),
    reported,
  ),
  colour(
    'palePriorDetail',
    L('Previous timing and assessment', 'التوقيت والتقييم السابقان'),
    L(
      'When was that? What were you told at the time, if anything?',
      'متى كان؟ ووش قالوا لك وقتها، إن وُجد؟',
    ),
    L('Previous pallor and assessment were described as {}.', 'الشحوب السابق وتقييمه بحسب الإفادة {}.'),
    { ...text, ref: 'anaemiaHistory', when: is('palePrior') },
  ),
  colour(
    'paleFunction',
    L('Activity during the colour change', 'النشاط وقت تغيّر اللون'),
    L(
      'When you looked pale, how did your ability to do your usual activities change, if at all?',
      'وقت الشحوب، وش تغيّر في قدرتك على نشاطك المعتاد إن كان فيه تغيّر؟',
    ),
    L('Activity during pallor was described as {}.', 'النشاط وقت الشحوب بحسب الإفادة {}.'),
    { ...text, ...reported, ref: 'anaemiaHistory' },
  ),
  colour(
    'paleTogether',
    L('Overlap of fatigue and pallor', 'تزامن الإرهاق والشحوب'),
    L(
      'Did the unusual tiredness and paleness happen at the same time?',
      'التعب غير المعتاد والشحوب صاروا في نفس الوقت؟',
    ),
    L('concurrent fatigue and pallor', 'تزامن الإرهاق والشحوب'),
    {
      also: ['fatigue'],
      ref: 'anaemiaHistory',
      when: { op: 'all', terms: [is('haemFatigue'), is('paleEpisode')] },
    },
  ),
]
