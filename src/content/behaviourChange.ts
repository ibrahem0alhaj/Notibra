import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'behaviourSigns', 'critical', 'behaviourChange')
const ask = group('behaviour', 'behaviourHistory', 'important', 'behaviourChange')
const witness = group('witness', 'acuteConfusion', 'critical', 'behaviourChange')
const direct = { when: is('mentalWitness'), witness: true }
const detail = { field: free }
const recent = { ref: 'acuteConfusion' } as const

// A person may notice no change themselves. Ask about specific dangers, quieter
// changes and first-hand observations independently of the opening answer.
export const behaviourOpening = [
  check(
    'behaviourEpisode',
    L('Behaviour compared with usual', 'السلوك مقارنة بالمعتاد'),
    L(
      'We can talk privately and skip any question. During this period, did you behave differently from your usual self?',
      'نقدر نتكلّم على انفراد وتتجاوز أي سؤال. خلال هالفترة، صارت تصرّفاتك تختلف عن عادتك؟',
    ),
    L('a change from usual behaviour during this period', 'تغيّر السلوك عن المعتاد خلال هذه الفترة'),
  ),
  check(
    'suddenBehaviour',
    L('Sudden change in behaviour', 'تغيّر مفاجئ في السلوك'),
    L(
      'Was there a sudden change in how you behaved this time, even if it passed?',
      'هالمرّة، تغيّرت تصرّفاتك بشكل مفاجئ حتى لو رجعت بعدها لطبيعتك؟',
    ),
    L('a sudden change in behaviour during this episode', 'تغيّر مفاجئ في السلوك خلال هذه الفترة'),
  ),
  check(
    'slowerResponses',
    L('New slowing of responses', 'بطء حديث في الاستجابة'),
    L(
      'Over hours or days around this time, did you become much slower than usual to respond when spoken to?',
      'خلال ساعات أو أيام قريب من هالوقت، صرت أبطأ بكثير من عادتك في الردّ إذا أحد كلّمك؟',
    ),
    L('marked slowing of responses over hours or days', 'بطء واضح في الاستجابة ظهر خلال ساعات أو أيام'),
    recent,
  ),
  check(
    'quietChange',
    L('New withdrawal from others', 'انعزال حديث عن الآخرين'),
    L(
      'Over hours or days, did you become unusually quiet and stop joining in with people as you usually would?',
      'خلال ساعات أو أيام، صرت ساكت على غير عادتك وما تشارك اللي حولك مثل قبل؟',
    ),
    L(
      'new quietness and reduced interaction over hours or days',
      'هدوء غير معتاد وقلّة تفاعل ظهرا خلال ساعات أو أيام',
    ),
    recent,
  ),
  check(
    'behaviourNeuro',
    L('New problems walking, speaking or seeing', 'صعوبة حديثة في المشي أو الكلام أو الرؤية'),
    L(
      'Did you develop new difficulty walking, keeping your balance, speaking clearly or seeing around this time?',
      'قريب من هالوقت، ظهرت عندك صعوبة جديدة في المشي أو التوازن أو وضوح الكلام أو النظر؟',
    ),
    L(
      'new difficulty with walking, balance, speech or vision',
      'صعوبة حديثة في المشي أو التوازن أو الكلام أو الرؤية',
    ),
  ),
  check(
    'behaviourThreat',
    L('Threats or attempts to harm', 'تهديد أو محاولة إيذاء'),
    L(
      'In private, during this time have you threatened or tried to hurt yourself or someone else?',
      'إذا يناسبك نتكلّم على انفراد، خلال هالفترة هدّدت أو حاولت إنك تؤذي نفسك أو شخص ثاني؟',
    ),
    L(
      'a threat or attempt to harm self or others during this period',
      'تهديد أو محاولة لإيذاء النفس أو الآخرين خلال هذه الفترة',
    ),
  ),
]
export const behaviourHistory = [
  ask(
    'behaviourBaseline',
    L('Usual routine and communication', 'الروتين والتواصل المعتادان'),
    L(
      'Before this period, what was a usual day like for you? How did you normally communicate and make decisions?',
      'قبل هالفترة، كيف كنت تقضي يومك عادةً؟ وكيف كنت تتواصل مع الناس وتتّخذ قراراتك؟',
    ),
    L(
      'Usual routines, communication and decisions were described as {}.',
      'الروتين المعتاد والتواصل واتّخاذ القرارات بحسب الإفادة {}.',
    ),
    detail,
  ),
  ask(
    'lastUsual',
    L('Last time as usual', 'آخر وقت كالمعتاد'),
    L(
      'When were things last as usual for you, as best you can recall? What was happening then?',
      'على قدّ ما تتذكّر، متى آخر وقت كنت فيه على طبيعتك؟ وش كان يصير وقتها؟',
    ),
    L(
      'The last time as usual and circumstances were described as {}.',
      'آخر وقت على الحال المعتادة والظروف حينها بحسب الإفادة {}.',
    ),
    detail,
  ),
  ask(
    'behaviourExample',
    L('What changed first', 'أوّل تغيّر'),
    L(
      'What was different first? Can you describe a specific example in your own words without names?',
      'وش أوّل شي اختلف؟ ممكن توصف لي مثال بكلامك بدون أسماء؟',
    ),
    L('The first difference was described as {}.', 'أوّل اختلاف بحسب الإفادة {}.'),
    { ...detail, when: possible('behaviourEpisode', 'suddenBehaviour') },
  ),
  ask(
    'behaviourCourse',
    L('Progression and return to usual', 'مسار التغيّر والعودة للمعتاد'),
    L(
      'How quickly did things change? What has continued, and how are things now compared with your usual self?',
      'بأي سرعة تغيّرت الأمور؟ وش اللي استمرّ وكيف حالك الحين مقارنة بعادتك؟',
    ),
    L(
      'The course and current comparison with usual were described as {}.',
      'المسار والحالة الحالية مقارنة بالمعتاد بحسب الإفادة {}.',
    ),
    {
      ...detail,
      when: possible('behaviourEpisode', 'suddenBehaviour', 'slowerResponses', 'quietChange'),
    },
  ),
  ask(
    'behaviourVaries',
    L('Variation during the day', 'التفاوت خلال اليوم'),
    L(
      'Over hours or days, did your behaviour or responses start to vary noticeably within the same day?',
      'خلال ساعات أو أيام، صارت تصرّفاتك أو استجابتك تختلف بشكل ملحوظ من وقت لوقت في نفس اليوم؟',
    ),
    L(
      'new fluctuations in behaviour or responses within a day',
      'تقلّب حديث في السلوك أو الاستجابة خلال اليوم',
    ),
    { ...recent, priority: 'critical' },
  ),
  ask(
    'variationDetail',
    L('Timing and intervals', 'التوقيت والفترات الفاصلة'),
    L(
      'When did that happen, how long did it last each time and what were you like in between?',
      'متى صار هالشي وكم استمرّ كل مرّة؟ وكيف كنت بين المرّات؟',
    ),
    L(
      'The timing, duration and intervals were described as {}.',
      'التوقيت والمدّة والفترات الفاصلة بحسب الإفادة {}.',
    ),
    { ...recent, ...detail, when: is('behaviourVaries') },
  ),
  ask(
    'lessMovement',
    L('Less movement than usual', 'قلّة الحركة عن المعتاد'),
    L(
      'Have you been moving about less than usual during this time?',
      'خلال هالفترة، صارت حركتك أقلّ من عادتك؟',
    ),
    L('less movement than usual during this period', 'قلّة الحركة عن المعتاد خلال هذه الفترة'),
    recent,
  ),
  ask(
    'movementContext',
    L('Movement and activity changes', 'تغيّر الحركة والنشاط'),
    L(
      'When did that start and what has made it harder to move around?',
      'متى بدأ هالشي ووش اللي صعّب عليك الحركة؟',
    ),
    L(
      'The onset and circumstances of reduced movement were described as {}.',
      'بداية قلّة الحركة وظروفها بحسب الإفادة {}.',
    ),
    { ...detail, ...recent, when: is('lessMovement') },
  ),
  ask(
    'conversationChange',
    L('Keeping track of a conversation', 'متابعة موضوع الحديث'),
    L(
      'Have you found yourself switching topics so much that it was hard for others to follow what you meant?',
      'صرت تنتقل من موضوع لموضوع لدرجة يصعب على غيرك يتابع وش تقصد؟',
    ),
    L(
      'frequent changes of topic that others found hard to follow',
      'كثرة الانتقال بين المواضيع بما يصعب على الآخرين متابعته',
    ),
    { ref: 'behaviourSigns' },
  ),
  ask(
    'communicationDetail',
    L('Examples of communication', 'أمثلة على التواصل'),
    L(
      'Can you give an example? How did this differ from your usual way of speaking?',
      'ممكن تعطيني مثال؟ وش اختلف عن أسلوبك المعتاد بالكلام؟',
    ),
    L(
      'The contrast with usual communication was described as {}.',
      'الفرق عن التواصل المعتاد بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'behaviourSigns', when: possible('conversationChange', 'slowerResponses') },
  ),
  ask(
    'behaviourSetting',
    L('Circumstances and meaning', 'الظروف ومعنى التصرّف'),
    L(
      'What was happening at home, work or elsewhere at the time? What seems out of the ordinary to you, if anything?',
      'وش كان يصير بالبيت أو العمل أو غيرها وقتها؟ وش تشوفه خارج عن المعتاد بالنسبة لك، إن وُجد؟',
    ),
    L(
      'The circumstances and personal perspective were described as {}.',
      'الظروف ووجهة النظر الشخصية بحسب الإفادة {}.',
    ),
    detail,
  ),
  ask(
    'behaviourHealth',
    L('Changes in physical health', 'تغيّر الصحة الجسدية'),
    L(
      'What illnesses or physical changes have you had around this time? How did they relate in time to any change in behaviour?',
      'وش الأمراض أو التغيّرات الجسدية اللي صارت لك قريب من هالوقت؟ ومتى صارت بالنسبة لأي تغيّر بتصرّفاتك؟',
    ),
    L(
      'Physical health and the sequence of changes were described as {}.',
      'الصحة الجسدية وتسلسل التغيّرات بحسب الإفادة {}.',
    ),
    detail,
  ),
  ask(
    'behaviourSafetyDetail',
    L('Event and continuing danger', 'ما حدث والخطر المستمر'),
    L(
      'If you are comfortable talking privately, what happened and when? Is anyone still in danger? Please leave out identifying details.',
      'إذا يناسبك نتكلّم على انفراد، وش صار ومتى؟ فيه أحد باقي معرّض للخطر؟ بدون تفاصيل تكشف الهوية.',
    ),
    L(
      'The event and outstanding safety concerns were described as {}.',
      'الحدث والمخاوف المستمرّة على السلامة بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'behaviourSigns', when: possible('behaviourThreat', 'activityDanger') },
  ),
  witness(
    'observedSudden',
    L('Sudden behaviour change observed', 'تغيّر مفاجئ لاحظه الشاهد'),
    L(
      'Did you personally see the person’s behaviour change suddenly this time, even if it returned to normal?',
      'هالمرّة، شفت بنفسك تصرّفات الشخص تتغيّر فجأة حتى لو رجع بعدها لطبيعته؟',
    ),
    L('a sudden change in behaviour during this episode', 'تغيّر مفاجئ في السلوك خلال هذه الفترة'),
    { ...direct, ref: 'behaviourSigns' },
  ),
  witness(
    'observedSlowing',
    L('Slower responses observed', 'بطء استجابة لاحظه الشاهد'),
    L(
      'Over hours or days, did you personally notice the person taking much longer than usual to respond when spoken to?',
      'خلال ساعات أو أيام، لاحظت بنفسك إن الشخص صار يأخذ وقت أطول بكثير من عادته عشان يردّ إذا أحد كلّمه؟',
    ),
    L('marked slowing of responses over hours or days', 'بطء واضح في الاستجابة ظهر خلال ساعات أو أيام'),
    direct,
  ),
  witness(
    'observedBaseline',
    L('Witness knowledge of usual behaviour', 'معرفة الشاهد بالسلوك المعتاد'),
    L(
      'How familiar are you with the person’s usual behaviour? When did you last see them acting as usual? No names, please.',
      'قد إيش تعرف تصرّفات الشخص المعتادة؟ ومتى آخر مرّة شفته على طبيعته؟ بدون أسماء.',
    ),
    L(
      'Familiarity with usual behaviour and the last observation at baseline were described as {}.',
      'مدى معرفة السلوك المعتاد وآخر مشاهدة له بحسب الإفادة {}.',
    ),
    { ...direct, ...detail, priority: 'important' },
  ),
]
