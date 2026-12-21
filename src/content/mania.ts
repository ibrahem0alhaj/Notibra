import { L } from '../domain/model.ts'
import { free, group, number } from './builder.ts'
import { moodSleepPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'activityHistory', 'critical', 'mania')
const ask = group('activity', 'moodEpisodes', 'important', 'mania')
const witness = group('witness', 'activityHistory', 'critical', 'mania')
const both = { also: moodSleepPaths.filter((p) => p !== 'mania') }
const withBehaviour = { also: [...both.also, 'behaviourChange' as const] }
const detail = { field: free, ref: 'activityHistory' } as const

// These are separate reports within one period. Neither the lifetime history nor
// a short night can establish increased energy, reduced need or difficulty sleeping.
export const maniaOpening = [
  check(
    'energyRise',
    L('Higher energy this period', 'زيادة الطاقة خلال هذه الفترة'),
    L(
      'We can speak privately and skip any question. During this period, have you had much more energy than usual?',
      'نقدر نتكلّم على انفراد وتتجاوز أي سؤال. خلال هالفترة، حسّيت إن طاقتك أكثر بكثير من عادتك؟',
    ),
    L('unusually high energy during this period', 'زيادة ملحوظة في الطاقة خلال هذه الفترة'),
    { ...both, ref: 'moodEpisodes' },
  ),
  check(
    'overactivity',
    L('Marked increase in activity', 'زيادة كبيرة في النشاط'),
    L(
      'During this period, have you been so much more active than usual that it was hard to slow down?',
      'خلال هالفترة، زاد نشاطك عن عادتك لدرجة صار صعب عليك تهدأ؟',
    ),
    L(
      'a marked increase in activity with difficulty slowing down',
      'زيادة كبيرة في النشاط مع صعوبة التهدئة',
    ),
    both,
  ),
  check(
    'sleepNeed',
    L('Feeling rested on less sleep', 'الشعور بالراحة مع نوم أقلّ'),
    L(
      'At any point in this period, did you feel rested on much less sleep than usual and feel you needed no more?',
      'في أي وقت خلال هالفترة، نمت أقلّ بكثير من عادتك ومع هذا حسّيت إنك مرتاح وما تحتاج تنام أكثر؟',
    ),
    L(
      'feeling rested with much less need for sleep during this period',
      'الشعور بالراحة مع قلّة الحاجة للنوم خلال هذه الفترة',
    ),
    { ...both, ref: 'moodEpisodes' },
  ),
  check(
    'sleepDifficulty',
    L('Difficulty sleeping when wanted', 'صعوبة النوم رغم الرغبة فيه'),
    L(
      'During this period, were there times when you wanted to sleep but had trouble falling asleep or staying asleep?',
      'خلال هالفترة، مرّت عليك أوقات ودّك تنام بس صعب عليك تنام أو تواصل نومك؟',
    ),
    L(
      'difficulty falling or staying asleep despite wanting to sleep',
      'صعوبة بدء النوم أو مواصلته رغم الرغبة فيه',
    ),
    { ...both, ref: 'sleepOpportunity', priority: 'important' },
  ),
  check(
    'elevatedMood',
    L('Unusually high mood', 'ارتفاع المزاج على غير العادة'),
    L(
      'Have you felt unusually elated or excited compared with your usual self during this time?',
      'خلال هالفترة، حسّيت بفرحة أو حماس أكثر بكثير من عادتك؟',
    ),
    L('an unusually elevated mood during this period', 'ارتفاع المزاج على غير العادة خلال هذه الفترة'),
    { ...both, ref: 'moodEpisodes' },
  ),
  check(
    'irritable',
    L('Marked irritability', 'سرعة الانفعال'),
    L(
      'Have you been much more easily irritated than usual during this time?',
      'خلال هالفترة، صرت تنفعل من أشياء ما كانت تضايقك عادةً؟',
    ),
    L('marked irritability compared with usual', 'زيادة واضحة في سرعة الانفعال'),
    { ...both, ref: 'moodEpisodes' },
  ),
  check(
    'activityDanger',
    L('Immediate danger from an action', 'خطر فوري من تصرّف'),
    L(
      'Is anything you are doing or about to do putting you or someone else in immediate danger, for example on the road?',
      'فيه شي تسوّيه الحين أو ناوي تسوّيه قريب ممكن يعرّضك أو يعرّض غيرك لخطر فوري، مثلًا أثناء القيادة؟',
    ),
    L(
      'possible immediate danger from a current or imminent action',
      'احتمال خطر فوري من تصرّف حالي أو وشيك',
    ),
    { also: ['behaviourChange', 'functionalImpairment'] },
  ),
  check(
    'basicNeeds',
    L('Unable to meet basic needs now', 'تعذّر تلبية الاحتياجات الأساسية الآن'),
    L(
      'Right now, are you unable to meet basic needs such as getting enough food or water?',
      'الحين، هل فيه احتياجات أساسية ما تقدر تلبّيها مثل الأكل أو شرب الماء بكمية كافية؟',
    ),
    L('current inability to meet basic needs', 'تعذّر تلبية الاحتياجات الأساسية حاليًا'),
    { also: ['behaviourChange', 'functionalImpairment'] },
  ),
  check(
    'exploitationConcern',
    L('Current pressure or exploitation', 'ضغط أو استغلال حالي'),
    L(
      'Only if you feel comfortable speaking in private, are you concerned someone is taking advantage of you financially or sexually now?',
      'إذا يناسبك نتكلّم على انفراد، هل تخشى إن أحد يستغلّك ماديًا أو جنسيًا الحين؟',
    ),
    L('concern about current financial or sexual exploitation', 'خشية من استغلال مالي أو جنسي حالي'),
    { also: ['behaviourChange', 'functionalImpairment'] },
  ),
  check(
    'activityPerception',
    L('Changes in perception while awake', 'تغيّر الإدراك أثناء اليقظة'),
    L(
      'While fully awake during this time, have you heard or seen things that others around you did not seem to notice?',
      'خلال هالفترة وأنت صاحي تمامًا، سمعت أو شفت أشياء حسّيت إن اللي حولك ما لاحظوها؟',
    ),
    L(
      'perceptions while fully awake apparently unshared by others',
      'تجارب حسّية أثناء اليقظة التامة لم يبدُ أن الآخرين لاحظوها',
    ),
    { ...withBehaviour, ref: 'saudiMood' },
  ),
  check(
    'postnatalActivity',
    L('Sudden change after childbirth', 'تغيّر مفاجئ بعد الولادة'),
    L(
      'Only if relevant and you wish to answer, did a sudden surge in activity or a change in what you saw or heard start soon after you gave birth?',
      'إذا السؤال يخصّك ويناسبك تجاوبين، بعد ولادتك بفترة قصيرة زاد نشاطك فجأة أو تغيّر فجأة اللي تشوفينه أو تسمعينه؟',
    ),
    L(
      'a sudden increase in activity or change in perception soon after giving birth',
      'زيادة مفاجئة في النشاط أو تغيّر مفاجئ في الإدراك بعد الولادة بفترة قصيرة',
    ),
    { ...withBehaviour, ref: 'afterBirth' },
  ),
]

export const maniaHistory = [
  ask(
    'activityCourse',
    L('Course and return to usual activity', 'مسار النشاط والعودة للمعتاد'),
    L(
      'What changed first, how much of each day did it last, and how are things now compared with usual?',
      'وش تغيّر أول، وكم استمرّ من يومك، وكيف حالك الحين مقارنة بعادتك؟',
    ),
    L(
      'The course and current state compared with usual were described as {}.',
      'مسار التغيّر والحالة الحالية مقارنة بالمعتاد بحسب الإفادة {}.',
    ),
    { ...both, ...detail, when: possible('energyRise', 'overactivity', 'elevatedMood', 'irritable') },
  ),
  ask(
    'sampleSleep',
    L('Sleep in one day and night', 'النوم خلال يوم وليلة'),
    L(
      'Think of a typical 24 hours in this period. About how many hours did you actually sleep, including naps, to the nearest hour?',
      'لو أخذنا يوم وليلة من هالفترة، كم ساعة نمت فعليًا مع القيلولة خلال ٢٤ ساعة؟ قرّب لأقرب ساعة.',
    ),
    L(
      'The estimated number of hours asleep in a typical day and night, including naps, was {}.',
      'بلغ عدد ساعات النوم المقدّر خلال يوم وليلة بما فيه القيلولة {}.',
    ),
    { ...both, field: number(0, 24, 'hours', 'ساعة'), ref: 'sleepInterview' },
  ),
  ask(
    'sleepComparison',
    L('Usual sleep and changes in energy', 'النوم المعتاد وتغيّر الطاقة'),
    L(
      'How long did you usually sleep before this? When did sleep, energy and mood change in relation to each other?',
      'قبل هالفترة كم كنت تنام عادةً؟ ومتى تغيّر نومك وطاقتك ومزاجك بالنسبة لبعض؟',
    ),
    L(
      'Usual sleep and the sequence of changes were described as {}.',
      'النوم المعتاد وتسلسل التغيّرات بحسب الإفادة {}.',
    ),
    { ...both, field: free, when: possible('sleepNeed', 'sleepDifficulty', 'energyRise') },
  ),
  ask(
    'restedCourse',
    L('Course of reduced sleep need', 'مسار قلّة الحاجة للنوم'),
    L(
      'How many nights did that last? What could you do the next day and when, if at all, did you feel tired?',
      'كم ليلة استمرّ هالشي؟ وش قدرت تسوّي اليوم اللي بعده ومتى حسّيت بتعب إذا تعبت؟',
    ),
    L(
      'Duration and daytime experience on less sleep were described as {}.',
      'مدّة قلّة الحاجة للنوم والحالة نهارًا بحسب الإفادة {}.',
    ),
    { ...both, field: free, when: is('sleepNeed') },
  ),
  ask(
    'activityLow',
    L('Low mood during this period', 'انخفاض المزاج خلال الفترة'),
    L(
      'Did you also have times of feeling very low or hopeless during this period?',
      'خلال هالفترة، مرّت عليك أوقات حسّيت فيها بضيق شديد أو يأس؟',
    ),
    L('periods of very low mood or hopelessness', 'فترات من انخفاض شديد في المزاج أو اليأس'),
    { ...both, ref: 'saudiMood' },
  ),
  ask(
    'lowSequence',
    L('Timing of low mood', 'توقيت انخفاض المزاج'),
    L(
      'When did you feel low in relation to the other changes? Did any happen at the same time?',
      'متى حسّيت بالضيق بالنسبة لباقي التغيّرات؟ صار شي منها بنفس الوقت؟',
    ),
    L('The timing of low mood was described as {}.', 'توقيت انخفاض المزاج بحسب الإفادة {}.'),
    { ...both, field: free, when: is('activityLow') },
  ),
  ask(
    'racingThoughts',
    L('Racing thoughts', 'تسارع الأفكار'),
    L('Were your thoughts moving much faster than usual?', 'حسّيت إن أفكارك تتسابق أسرع من عادتك؟'),
    L('thoughts racing faster than usual', 'تسارع الأفكار مقارنة بالمعتاد'),
  ),
  ask(
    'rapidSpeech',
    L('Faster speech', 'سرعة الكلام'),
    L('Were you talking much faster than usual?', 'صرت تتكلّم أسرع بكثير من عادتك؟'),
    L('speaking much faster than usual', 'زيادة واضحة في سرعة الكلام'),
  ),
  ask(
    'newPlans',
    L('Projects and plans', 'المشاريع والخطط'),
    L(
      'Did you take on many more plans or projects than usual?',
      'بدأت بخطط أو مشاريع أكثر بكثير من عادتك؟',
    ),
    L('taking on unusually many plans or projects', 'البدء بخطط أو مشاريع كثيرة على غير العادة'),
    { ref: 'saudiMood' },
  ),
  ask(
    'specialAbilities',
    L('Sense of ability', 'الشعور بالقدرات'),
    L(
      'Did you feel much more powerful or talented than you normally do?',
      'حسّيت إن عندك قوّة أو قدرات أكبر بكثير من اللي تعوّدت عليها؟',
    ),
    L('feeling unusually powerful or talented', 'الشعور بقوّة أو قدرات غير معتادة'),
  ),
  ask(
    'activityExamples',
    L('Examples and consequences', 'أمثلة ونتائج'),
    L(
      'Can you give an example and describe what happened afterwards? No names, please.',
      'ممكن تعطيني مثال وتشرح وش صار بعدها؟ بدون أسماء.',
    ),
    L('Examples and consequences were described as {}.', 'الأمثلة والنتائج بحسب الإفادة {}.'),
    { field: free, when: possible('rapidSpeech', 'racingThoughts', 'newPlans', 'specialAbilities') },
  ),
  ask(
    'unusualSpending',
    L('Spending compared with usual', 'الإنفاق مقارنة بالمعتاد'),
    L(
      'Have you spent or committed much more money than you normally would?',
      'صرفت أو التزمت بمبالغ أكبر بكثير من عادتك؟',
    ),
    L('unusually high spending or financial commitments', 'إنفاق أو التزامات مالية أكبر من المعتاد'),
    { ref: 'activityHistory', priority: 'critical' },
  ),
  ask(
    'disinhibition',
    L('Acting outside usual limits', 'تجاوز الحدود المعتادة في التصرّف'),
    L(
      'If you are comfortable talking privately, have you done things you would usually hold back from, including in close relationships?',
      'إذا يناسبك نتكلّم على انفراد، سويت أشياء عادةً تتردّد تسوّيها، حتى في علاقاتك الخاصة؟',
    ),
    L('acting outside usual personal limits', 'تصرّفات تتجاوز الحدود الشخصية المعتادة'),
    { ref: 'activityHistory', priority: 'critical' },
  ),
  ask(
    'choicesImpact',
    L('Effects and ongoing concerns', 'الآثار والمخاوف المستمرّة'),
    L(
      'What effects have you noticed and what still concerns you? Please leave out identifying details.',
      'وش الآثار اللي لاحظتها ووش باقي يقلقك؟ بدون تفاصيل تكشف الهوية.',
    ),
    L(
      'Effects of decisions and ongoing concerns were described as {}.',
      'آثار القرارات والمخاوف المستمرّة بحسب الإفادة {}.',
    ),
    { ...detail, when: possible('unusualSpending', 'disinhibition') },
  ),
  ask(
    'activityContext',
    L('Health and circumstances', 'الصحة والظروف'),
    L(
      'What was happening with your physical health, including any thyroid problems, and in your life around the start of this period?',
      'لما بدأت هالفترة، كيف كانت صحّتك، بما فيها أي مشاكل بالغدة الدرقية، ووش كان يصير بحياتك؟',
    ),
    L(
      'Physical health and circumstances at onset were described as {}.',
      'الحالة الصحية والظروف عند البداية بحسب الإفادة {}.',
    ),
    detail,
  ),
  ask(
    'activityPrevious',
    L('Similar periods', 'فترات مشابهة'),
    L(
      'Have you had a similar change in mood or activity on another occasion?',
      'سبق وتغيّر مزاجك أو نشاطك بشكل مشابه بوقت ثاني؟',
    ),
    L('a similar change in mood or activity on another occasion', 'تغيّر مشابه سابق في المزاج أو النشاط'),
    { ref: 'activityHistory' },
  ),
  ask(
    'activityInterval',
    L('Recurrence and intervals', 'التكرار والفترات الفاصلة'),
    L(
      'How often has that happened, what preceded it, and how were you between times?',
      'كم مرّة صار هالشي، ووش سبقه، وكيف كنت بين المرّات؟',
    ),
    L(
      'Recurrence, preceding events and intervals were described as {}.',
      'التكرار والأحداث السابقة والفترات الفاصلة بحسب الإفادة {}.',
    ),
    { ...detail, when: is('activityPrevious') },
  ),
  witness(
    'observedActivity',
    L('Marked overactivity observed', 'زيادة كبيرة لاحظها الشاهد في النشاط'),
    L(
      'Did you personally see such an increase in activity during this period that the person had trouble slowing down?',
      'لاحظت بنفسك خلال هالفترة إن نشاط الشخص زاد لدرجة صعب عليه يهدأ؟',
    ),
    L(
      'a marked increase in activity with difficulty slowing down during this period',
      'زيادة كبيرة في النشاط مع صعوبة التهدئة خلال هذه الفترة',
    ),
    { ...both, witness: true, when: is('mentalWitness') },
  ),
  witness(
    'observedNights',
    L('Observed sleep and wakefulness', 'ملاحظة النوم واليقظة'),
    L(
      'When were you there to observe sleep or wakefulness yourself? What did you notice then and the following day?',
      'متى كنت موجود وشفت بنفسك وقت النوم أو اليقظة؟ وش لاحظت وقتها واليوم اللي بعده؟',
    ),
    L(
      'The observation window, sleep and next day were described as {}.',
      'فترة الملاحظة والنوم واليوم التالي بحسب الإفادة {}.',
    ),
    {
      ...both,
      witness: true,
      when: is('mentalWitness'),
      field: free,
      priority: 'important',
      ref: 'sleepInterview',
    },
  ),
]
