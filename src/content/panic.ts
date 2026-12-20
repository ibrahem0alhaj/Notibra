import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const opening = group('urgent', 'panicHistory', 'important', 'panicAttacks')
const ask = group('panic', 'panicHistory', 'important', 'panicAttacks')
const timing = { field: free, when: possible('panicSurge') }

export const panicOpening = [
  opening(
    'panicSurge',
    L('Sudden fear or discomfort', 'خوف أو انزعاج مفاجئ'),
    L(
      'We can talk privately and skip any question. Did a wave of intense fear or discomfort come on suddenly?',
      'نقدر نتكلّم على انفراد وتتجاوز أي سؤال. جاك خوف أو انزعاج شديد فجأة؟',
    ),
    L('a sudden wave of intense fear or discomfort', 'نوبة مفاجئة من الخوف أو الانزعاج الشديد'),
  ),
]
export const panicHistory = [
  ask(
    'panicPeak',
    L('First change and time to peak', 'أول تغيّر ووقت الذروة'),
    L(
      'What did you notice first? How long did it take to feel at its worst?',
      'وش أول شي حسّيت فيه؟ وكم أخذ لين وصل لأشدّ درجة؟',
    ),
    L(
      'The first change and time to peak were described as {}.',
      'أول تغيّر والوقت حتى الذروة بحسب الإفادة {}.',
    ),
    timing,
  ),
  ask(
    'panicRecovery',
    L('Length of spell and recovery', 'مدّة النوبة والتعافي'),
    L(
      'How long did this spell last? What helped, and what do you still feel now?',
      'كم استمرّت هالنوبة؟ وش خفّفها، ووش باقي تحس فيه الحين؟',
    ),
    L(
      'The length of the spell and recovery were described as {}.',
      'مدّة النوبة ومسار التعافي بحسب الإفادة {}.',
    ),
    timing,
  ),
  ask(
    'panicSetting',
    L('Circumstances and exertion', 'الظروف والمجهود'),
    L(
      'What were you doing just before this started? Were you resting, asleep or active?',
      'وش كنت تسوّي قبل ما تبدأ؟ كنت مرتاح، نايم، أو تبذل مجهود؟',
    ),
    L('The circumstances just before onset were {}.', 'الظروف قبيل البداية بحسب الإفادة {}.'),
    { field: free },
  ),
  ask(
    'panicTrigger',
    L('Recognisable trigger', 'محفّز ملحوظ'),
    L('Was there anything you felt brought this on?', 'حسّيت إن فيه شي معيّن أثار هالنوبة؟'),
    L('a perceived trigger for this spell', 'محفّز محتمل للنوبة بحسب الإفادة'),
  ),
  ask(
    'triggerDetail',
    L('Possible trigger', 'تفاصيل المحفّز المحتمل'),
    L(
      'What did you notice and has it happened in similar circumstances?',
      'وش لاحظت؟ وسبق وصار لك كذا بظروف مشابهة؟',
    ),
    L(
      'The possible trigger and pattern were described as {}.',
      'المحفّز المحتمل والنمط بحسب الإفادة {}.',
    ),
    { field: free, when: possible('panicTrigger') },
  ),
  ask(
    'spellHeart',
    L('Pounding or racing heart', 'خفقان أو تسارع القلب'),
    L('Did your heart pound or race during the spell?', 'وقت النوبة حسّيت بقوّة دقّات قلبك أو تسارعها؟'),
    L('a pounding or racing heartbeat during the spell', 'خفقان أو تسارع القلب أثناء النوبة'),
  ),
  ask(
    'spellBreath',
    L('Breathing during the spell', 'التنفّس خلال النوبة'),
    L('Was it hard to breathe during the spell?', 'صعب عليك تتنفّس وقت النوبة؟'),
    L('difficulty breathing during the spell', 'صعوبة التنفّس أثناء النوبة'),
  ),
  ask(
    'spellFaint',
    L('Feeling faint', 'الشعور بقرب الإغماء'),
    L(
      'Did you feel about to pass out, even if you stayed awake?',
      'حسّيت إنك بتفقد الوعي حتى لو بقيت واعي؟',
    ),
    L('a feeling of impending faint during the spell', 'شعور بقرب الإغماء أثناء النوبة'),
  ),
  ask(
    'spellSequence',
    L('Order of physical symptoms', 'ترتيب الأعراض الجسدية'),
    L(
      'How did these sensations change, and when did they occur in relation to any fear?',
      'كيف تغيّرت هالأحاسيس ومتى بدت بالنسبة لأي شعور بالخوف؟',
    ),
    L('The sequence of physical symptoms was {}.', 'تسلسل الأعراض الجسدية بحسب الإفادة {}.'),
    {
      field: free,
      when: possible('spellHeart', 'spellBreath', 'spellFaint', 'episodePain'),
      ref: 'panicAssessment',
    },
  ),
  ask(
    'spellOther',
    L('Other sensations', 'أحاسيس أخرى'),
    L(
      'What else did you notice, if anything, such as sweating, shaking, tingling or nausea?',
      'وش حسّيت فيه غير كذا، إذا فيه شي؟ مثل تعرّق أو رجفة أو تنميل أو غثيان؟',
    ),
    L('Other sensations were described as {}.', 'الأحاسيس الأخرى بحسب الإفادة {}.'),
    { field: free },
  ),
  ask(
    'panicDying',
    L('Fear of dying', 'الخوف من الموت'),
    L('Were you afraid you might die during the spell?', 'خفت إنك تموت وقت النوبة؟'),
    L('fear of dying during the spell', 'خوف من الموت خلال النوبة'),
  ),
  ask(
    'panicControl',
    L('Feeling out of control', 'الشعور بفقدان السيطرة'),
    L('Did you feel you were losing control at the time?', 'حسّيت وقتها إنك تفقد السيطرة؟'),
    L('a sense of losing control during the spell', 'شعور بفقدان السيطرة أثناء النوبة'),
  ),
  ask(
    'panicPrevious',
    L('Similar spells', 'نوبات مشابهة'),
    L('Have you had a similar spell before?', 'سبق وجتك نوبة مشابهة؟'),
    L('previous similar spells', 'نوبات مشابهة سابقة'),
  ),
  ask(
    'panicPattern',
    L('Pattern between spells', 'النمط بين النوبات'),
    L(
      'How often do the spells happen, how have they changed and how do you feel in between?',
      'كم تتكرّر هالنوبات وكيف تغيّرت؟ وكيف تحس بينها؟',
    ),
    L('The pattern and intervals were described as {}.', 'نمط النوبات والفترات بينها بحسب الإفادة {}.'),
    { field: free, when: is('panicPrevious') },
  ),
  ask(
    'panicWorry',
    L('Fear of recurrence', 'الخوف من التكرار'),
    L('Have you been worried about having another spell?', 'صرت تشيل همّ إن النوبة تتكرّر؟'),
    L('worry about another spell', 'قلق من تكرار النوبة'),
  ),
  ask(
    'panicAvoid',
    L('Changes to prevent another spell', 'تغييرات لتجنّب نوبة أخرى'),
    L(
      'Have you changed your routine or avoided anything to try to prevent another spell?',
      'غيّرت روتينك أو تجنّبت شي عشان ما تتكرّر النوبة؟',
    ),
    L('changes in routine to avoid another spell', 'تغيير الروتين لتجنّب نوبة أخرى'),
  ),
  ask(
    'panicAvoidDetail',
    L('Activities affected', 'الأنشطة المتأثّرة'),
    L('What changed and how has that affected your day?', 'وش اللي تغيّر وكيف أثّر على يومك؟'),
    L('The change in routine and impact were {}.', 'تغيّر الروتين وأثره بحسب الإفادة {}.'),
    { field: free, when: is('panicAvoid') },
  ),
  ask(
    'panicIntake',
    L('Intake around this spell', 'ما استُخدم وقت النوبة'),
    L(
      'Near this spell, did you change your intake of caffeine, medicines or other substances?',
      'قريب من وقت النوبة، تغيّر استخدامك للكافيين أو الأدوية أو مواد ثانية؟',
    ),
    L(
      'a change in caffeine, medicines or other substances around the spell',
      'تغيّر استهلاك الكافيين أو الأدوية أو مواد أخرى قرب وقت النوبة',
    ),
    { ref: 'anxietyHistory' },
  ),
  ask(
    'panicIntakeDetail',
    L('Change and timing', 'التغيّر وتوقيته'),
    L(
      'What changed, and was it before or after the spell began?',
      'وش تغيّر؟ وكان قبل ما تبدأ النوبة أو بعدها؟',
    ),
    L('The change in use and timing were {}.', 'تغيّر الاستخدام وتوقيته بحسب الإفادة {}.'),
    { field: free, when: is('panicIntake'), ref: 'panicAssessment' },
  ),
]
