import { L } from '../domain/model.ts'
import { group, free } from './builder.ts'
import { is, possible, sensoryKeys, commandKeys } from './sources.ts'

const check = group('urgent', 'sensoryChanges', 'critical', 'hallucinations')
const ask = group('perceptions', 'sensoryChanges', 'important', 'hallucinations')
const sense = group('perceptions', 'sensoryChanges', 'critical', 'hallucinations')
const voices = { field: free, when: possible('hearVoices') }
const sensory = { field: free, when: possible(...sensoryKeys) }

export const perceptionsOpening = [
  check(
    'hearVoices',
    L('Hearing voices', 'سماع أصوات تتكلّم'),
    L(
      'We can talk in private and skip any question. Have you heard a voice speaking that others did not seem to hear?',
      'نقدر نتكلّم على انفراد وتتجاوز أي سؤال. سمعت صوت أحد يتكلّم وحسّيت إن اللي حولك ما يسمعونه؟',
    ),
    L('hearing a voice that others did not seem to hear', 'سماع صوت يتكلّم بدا أن الآخرين لا يسمعونه'),
  ),
  // Direct safety questions must remain available regardless of a broader answer.
  check(
    'voiceSelf',
    L('Voice telling you to hurt yourself', 'صوت يأمر بإيذاء النفس'),
    L(
      'During this time, did a voice only you could hear tell you to hurt yourself?',
      'خلال هالفترة، هل فيه صوت ما يسمعه غيرك طلب منك تؤذي نفسك؟',
    ),
    L('hearing a voice telling the person to harm themselves', 'سماع صوت يأمر بإيذاء النفس'),
  ),
  check(
    'voiceOthers',
    L('Voice telling you to hurt someone else', 'صوت يأمر بإيذاء شخص آخر'),
    L(
      'During this time, did a voice only you could hear tell you to hurt someone else?',
      'خلال هالفترة، هل فيه صوت ما يسمعه غيرك طلب منك تؤذي أحد ثاني؟',
    ),
    L('hearing a voice telling the person to harm someone else', 'سماع صوت يأمر بإيذاء شخص آخر'),
  ),
  check(
    'perceptionRapid',
    L('Rapid worsening of perceptions', 'تفاقم سريع للتجارب الحسّية'),
    L(
      'Are any unusual things you hear, see or sense getting worse quickly?',
      'الأشياء غير المعتادة اللي تسمعها أو تشوفها أو تحسّ فيها، قاعدة تشتدّ بسرعة؟',
    ),
    L('unusual sensory experiences worsening rapidly', 'تفاقم سريع لتجارب حسّية غير معتادة'),
  ),
  check(
    'voicePressure',
    L('Pressure to act now', 'إلحاح للتصرّف الآن'),
    L(
      'Is a voice only you can hear pushing you to do something unsafe right now?',
      'تحس إن فيه صوت ما يسمعه غيرك يضغط عليك الحين عشان تسوّي شي ممكن يسبّب أذى؟',
    ),
    L('current pressure from a voice to act unsafely', 'ضغط حالي من صوت للقيام بتصرّف قد يسبّب أذى'),
  ),
  check(
    'voiceResponse',
    L('Response and timing', 'الاستجابة والتوقيت'),
    L(
      'When did this last happen? What have you done in response and can you resist it now? No names or details of methods, please.',
      'متى آخر مرّة صار كذا؟ وش كان ردّك، وتقدر تقاوم هالطلب الحين؟ بدون أسماء أو تفاصيل عن طرق الإيذاء.',
    ),
    L(
      'The reported timing and response to the voice were {}.',
      'توقيت سماع الصوت والاستجابة له بحسب الإفادة {}.',
    ),
    { field: free, when: { op: 'any', terms: commandKeys.map((k) => is(k)) } },
  ),
]
export const perceptionsHistory = [
  ask(
    'voiceDescription',
    L('Nature of the voice', 'طبيعة الصوت'),
    L(
      'What was the voice like? Did it seem to come from nearby or from within?',
      'كيف كان الصوت؟ حسّيت إنه جاي من حولك أو من داخلك؟',
    ),
    L('The voice was described as {}.', 'وُصف الصوت كما يلي {}.'),
    voices,
  ),
  ask(
    'voiceContent',
    L('What the voice said', 'مضمون الكلام'),
    L(
      'In general, what did you hear? Was it speaking to you or about you? Please leave out names.',
      'بشكل عام وش سمعت؟ كان الكلام موجّه لك أو عنك؟ بدون أسماء.',
    ),
    L('The reported content of the speech was {}.', 'مضمون الكلام بحسب الإفادة {}.'),
    { ...voices, ref: 'thoughtChanges' },
  ),
  sense(
    'hearSounds',
    L('Other sounds', 'أصوات أخرى'),
    L(
      'Have you heard other sounds, apart from speech, that people nearby did not seem to hear?',
      'غير الكلام، سمعت أصوات ثانية بدا لك إن اللي حولك ما يسمعونها؟',
    ),
    L(
      'hearing other sounds that others did not seem to hear',
      'سماع أصوات غير الكلام بدا أن الآخرين لا يسمعونها',
    ),
  ),
  sense(
    'seeThings',
    L('Visual experiences', 'تجارب بصرية'),
    L(
      'Have you seen things that others nearby did not seem to see?',
      'شفت أشياء حسّيت إن اللي حولك ما يشوفونها؟',
    ),
    L('seeing things that others did not seem to see', 'رؤية أشياء بدا أن الآخرين لا يرونها'),
  ),
  ask(
    'visualDescription',
    L('Appearance and surroundings', 'الشكل والمحيط'),
    L(
      'What did you see? What was around you, and how was your sight at the time?',
      'وش شفت؟ وش كان حولك وكيف كان نظرك وقتها؟',
    ),
    L(
      'The visual experience and surroundings were described as {}.',
      'التجربة البصرية والظروف المحيطة بحسب الإفادة {}.',
    ),
    { field: free, when: possible('seeThings') },
  ),
  sense(
    'feelTouch',
    L('Touch or movement', 'لمس أو حركة'),
    L(
      'Have you felt touch or movement on your skin without an obvious source?',
      'حسّيت بلمس أو حركة على جلدك من غير مصدر واضح؟',
    ),
    L(
      'a sensation of touch or movement on the skin without an obvious source',
      'إحساس بلمس أو حركة على الجلد دون مصدر واضح',
    ),
  ),
  sense(
    'senseSmell',
    L('Unexplained smells', 'روائح غير مفسّرة'),
    L('Have you noticed a smell without an obvious source?', 'شمّيت ريحة ما عرفت مصدرها؟'),
    L('a smell without an obvious source', 'شمّ رائحة دون مصدر واضح'),
  ),
  sense(
    'senseTaste',
    L('Unexplained tastes', 'مذاق غير مفسّر'),
    L('Have you noticed a taste without an obvious source?', 'حسّيت بطعم ما عرفت مصدره؟'),
    L('a taste without an obvious source', 'إحساس بمذاق دون مصدر واضح'),
  ),
  ask(
    'sensoryDetail',
    L('Other sensory details', 'تفاصيل الأحاسيس الأخرى'),
    L(
      'How would you describe what you noticed? What was happening at the time?',
      'كيف توصف اللي لاحظته؟ وش كان يصير وقتها؟',
    ),
    L('Other sensory experiences were described as {}.', 'تفاصيل الأحاسيس الأخرى بحسب الإفادة {}.'),
    { field: free, when: possible('hearSounds', 'feelTouch', 'senseSmell', 'senseTaste') },
  ),
  ask(
    'sensoryCourse',
    L('Frequency and duration', 'التكرار والمدّة'),
    L(
      'How often does this happen, how long each time and when was the last time?',
      'كم يتكرّر هالشي، وكم يستمر كل مرّة، ومتى آخر مرّة صار؟',
    ),
    L(
      'The frequency, duration and last occurrence were {}.',
      'التكرار والمدّة وآخر حدوث بحسب الإفادة {}.',
    ),
    { ...sensory, ref: 'psychosisHistory' },
  ),
  ask(
    'sensorySleep',
    L('Relation to sleep', 'العلاقة بالنوم'),
    L(
      'Has this happened as you were falling asleep or waking up?',
      'صار لك كذا وأنت توّك بتنام أو توّك تصحى؟',
    ),
    L('sensory experiences around sleep onset or waking', 'تجارب حسّية عند بدء النوم أو الاستيقاظ'),
    { when: possible(...sensoryKeys) },
  ),
  ask(
    'sensoryAwake',
    L('While fully awake', 'أثناء اليقظة التامّة'),
    L('Has this also happened while you were fully awake?', 'وصار لك كذا وأنت صاحي تمامًا؟'),
    L('similar experiences while fully awake', 'تجارب مشابهة أثناء اليقظة التامّة'),
    { when: is('sensorySleep') },
  ),
  ask(
    'sensoryMeaning',
    L('Interpretation and distress', 'التفسير والضيق'),
    L(
      'How do you make sense of this? How does it affect you and what helps you cope?',
      'كيف تفهم هالتجربة؟ كيف تأثّر عليك ووش يساعدك تتعامل معها؟',
    ),
    L(
      'The person’s interpretation and impact were described as {}.',
      'تفسير التجربة وأثرها بحسب الإفادة {}.',
    ),
    { ...sensory, ref: 'psychosisAssessment' },
  ),
]
