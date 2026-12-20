import { L, type Symptom } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'chillPattern', 'critical', 'chills')
const history = group('spells', 'chillPattern', 'important', 'chills')
const both = { also: ['rigors'] as Symptom[] }
const reported = { when: is('chillEpisode') }
const text = { field: free }

// Current danger and transfusion timing do not require a confirmed chill or a thermometer.
export const chillChecks = [
  check(
    'chillEpisode',
    L('Sudden feeling of cold', 'إحساس مفاجئ بالبرد'),
    L(
      'During this episode, did you suddenly feel cold, even if you did not shake?',
      'هالمرّة، حسّيت ببرد فجأة، حتى لو ما رجفت؟',
    ),
    L('a sudden feeling of cold', 'إحساس مفاجئ بالبرد'),
    both,
  ),
  check(
    'coldStill',
    L('Still very cold after exposure', 'استمرار البرد الشديد بعد التعرّض له'),
    L(
      'After being out in the cold or in cold water, are you still intensely cold now?',
      'بعد ما تعرّضت لجو بارد أو ماء بارد، هل ما زلت تحسّ ببرد شديد الحين؟',
    ),
    L(
      'persistent intense cold now after exposure to cold air or water',
      'استمرار البرد الشديد حاليًا بعد التعرّض لهواء أو ماء بارد',
    ),
    { ...both, ref: 'coldExposure' },
  ),
  check(
    'spellTransfusion',
    L('Onset around a transfusion', 'البداية قرب وقت نقل الدم'),
    L(
      'Did these symptoms start during or soon after a transfusion of blood or blood products?',
      'بدأت هالأعراض أثناء نقل دم أو أحد مكوّناته لك أو بعده بوقت قصير؟',
    ),
    L(
      'symptom onset during or shortly after a transfusion',
      'بدء الأعراض أثناء نقل الدم أو أحد مكوّناته أو بعده بقليل',
    ),
    { ...both, ref: 'transfusionSymptoms' },
  ),
]

export const chillHistory = [
  history(
    'chillDescription',
    L('What the cold felt like', 'وصف الإحساس بالبرد'),
    L(
      'What did you feel and how was it different from the way you usually feel in the cold?',
      'وش حسّيت فيه؟ وكيف يختلف عن إحساسك المعتاد إذا بردت؟',
    ),
    L('The sensation was described as {}.', 'وُصف الإحساس كما يلي {}.'),
    { ...both, ...text, when: possible('chillEpisode') },
  ),
  history(
    'chillLength',
    L('Length of the cold sensation', 'مدّة الإحساس بالبرد'),
    L(
      'How long did the cold feeling last each time, or is it still there?',
      'كم استمرّ إحساس البرد كل مرّة؟ أو للحين مستمرّ؟',
    ),
    L('The duration of the cold sensation was described as {}.', 'مدّة الإحساس بالبرد بحسب الإفادة {}.'),
    { ...both, ...reported, ...text },
  ),
  history(
    'chillShiver',
    L('Shivering with the cold sensation', 'رجفة مع الإحساس بالبرد'),
    L(
      'While you felt cold, did you shiver at all, even slightly?',
      'وقت ما حسّيت بالبرد، رجفت ولو رجفة خفيفة؟',
    ),
    L('shivering while feeling cold', 'رجفة أثناء الإحساس بالبرد'),
    { ...both, ...reported },
  ),
  history(
    'chillPale',
    L('Colour change during chills', 'تغيّر اللون أثناء القشعريرة'),
    L(
      'Did you or anyone else notice that you looked paler than usual while you felt cold?',
      'وقت البرد، لاحظت أنت أو أحد حولك إن لونك صار أشحب من المعتاد؟',
    ),
    L('pallor noticed during chills', 'شحوب ملحوظ أثناء القشعريرة'),
    reported,
  ),
  history(
    'chillPaleDetail',
    L('Where and for how long', 'موضع الشحوب ومدّته'),
    L(
      'Where was the change seen, who noticed it and when did it fade, if at all?',
      'وين بان التغيّر ومين لاحظه؟ ومتى راح إذا اختفى؟',
    ),
    L('The account of the colour change was {}.', 'وُصف تغيّر اللون كما يلي {}.'),
    { ...text, when: is('chillPale') },
  ),
  history(
    'chillRepeated',
    L('Separate chills', 'تكرّر القشعريرة'),
    L('Did the cold feeling go away and then come back?', 'راح إحساس البرد ثم رجع لك؟'),
    L('a return of chills after they had stopped', 'عودة القشعريرة بعد زوالها'),
    reported,
  ),
  history(
    'chillDays',
    L('Days with chills this week', 'أيام القشعريرة خلال أسبوع'),
    L(
      'On how many of the last seven days did you have chills?',
      'من آخر سبعة أيام، كم يوم جتك فيه قشعريرة؟',
    ),
    L(
      'Chills in the last seven days (days affected) — {}.',
      'عدد أيام القشعريرة خلال الأسبوع الماضي {}.',
    ),
    { when: is('chillRepeated'), field: number(0, 7, '/ 7', 'من ٧') },
  ),
  history(
    'chillInterval',
    L('Frequency and intervals', 'التكرار والفواصل'),
    L(
      'How often has it happened, how long between spells and how did you feel in between?',
      'كم مرّة جتك؟ وكم كان بين المرّة والثانية وكيف كنت تحسّ بينها؟',
    ),
    L(
      'Frequency and symptoms between chills were described as {}.',
      'وُصف تكرار القشعريرة والأعراض بين النوبات كما يلي {}.',
    ),
    { ...text, when: is('chillRepeated') },
  ),
  history(
    'chillChange',
    L('Change over time', 'التغيّر مع الوقت'),
    L(
      'Have the chills become more intense, less intense, stayed the same or varied?',
      'القشعريرة صارت أقوى، أخفّ، مثل ما هي، أو تتفاوت؟',
    ),
    L('The chills were described as {}.', 'وُصفت القشعريرة بأنها {}.'),
    {
      when: is('chillRepeated'),
      field: choice({
        worse: L('increasing in intensity', 'تزداد شدّة'),
        better: L('decreasing in intensity', 'تخفّ تدريجيًا'),
        same: L('unchanged in intensity', 'ثابتة الشدّة'),
        variable: L('variable in intensity', 'متفاوتة الشدّة'),
      }),
    },
  ),
  history(
    'coldSetting',
    L('Cold surroundings or immersion', 'محيط بارد أو غمر بالماء البارد'),
    L(
      'Were you in a cold place or in cold water before these symptoms began?',
      'قبل ما تبدأ الأعراض، كنت في مكان بارد أو داخل ماء بارد؟',
    ),
    L('exposure to cold surroundings or water before onset', 'التعرّض لجوّ أو ماء بارد قبل بدء الأعراض'),
    { ...both, ref: 'coldExposure' },
  ),
  history(
    'coldDetail',
    L('Exposure and subsequent symptoms', 'التعرّض والأعراض اللاحقة'),
    L(
      'What happened, how long were you exposed and what changed once you were out of the cold, if anything?',
      'وش صار؟ وكم جلست في البرد؟ وإذا طلعت منه وش تغيّر؟',
    ),
    L(
      'Cold exposure and subsequent symptoms were described as {}.',
      'وُصف التعرّض للبرد وما تلاه من أعراض كما يلي {}.',
    ),
    { ...both, ...text, when: is('coldSetting'), ref: 'coldExposure' },
  ),
  history(
    'spellFeverTiming',
    L('Timing of feverishness', 'توقيت الإحساس بالحمّى'),
    L(
      'When did you feel feverish in relation to the other symptoms? Did they overlap?',
      'متى حسّيت بالحرارة بالنسبة لباقي الأعراض؟ صارت مع بعض؟',
    ),
    L(
      'The timing of feverishness relative to other symptoms was {}.',
      'توقيت الإحساس بالحمّى بالنسبة لبقية الأعراض بحسب الإفادة {}.',
    ),
    { ...both, ...text, when: is('giFever') },
  ),
  history(
    'spellReadingTime',
    L('Readings around the symptoms', 'القراءات وقت الأعراض'),
    L(
      'When were the readings taken in relation to the symptoms? Were there any low readings you recall, with units?',
      'متى قست الحرارة بالنسبة للأعراض؟ تتذكّر أي قراءة منخفضة ووحدتها؟',
    ),
    L(
      'The account of measurement timing and any low readings was {}.',
      'ورد عن توقيت القياس وأي قراءات منخفضة {}.',
    ),
    { ...both, ...text, when: is('measured'), ref: 'coldExposure' },
  ),
  history(
    'spellTransfusionTime',
    L('Transfusion details and timing', 'تفاصيل نقل الدم والتوقيت'),
    L(
      'What was given, when did the symptoms start and what else happened at that time?',
      'وش نقلوا لك؟ متى بدأت الأعراض ووش صار معها؟',
    ),
    L(
      'The transfusion and timing of symptoms were described as {}.',
      'وُصف نقل الدم وتوقيت الأعراض كما يلي {}.',
    ),
    { ...both, ...text, when: possible('spellTransfusion'), ref: 'transfusionSymptoms' },
  ),
  history(
    'spellAssociated',
    L('Other symptoms at the time', 'أعراض أخرى في نفس الوقت'),
    L(
      'What else did you notice around that time, such as cough, pain passing urine or a change around a wound?',
      'وش لاحظت بعد في نفس الفترة، مثل كحّة أو ألم مع البول أو تغيّر حول جرح؟',
    ),
    L('Accompanying symptoms were described as {}.', 'وُصفت الأعراض المصاحبة كما يلي {}.'),
    { ...both, ...text, ref: 'infectionAcuity' },
  ),
  history(
    'spellImpact',
    L('Effect on activities and sleep', 'التأثير على النشاط والنوم'),
    L('How have these symptoms affected your routine or sleep?', 'كيف أثّرت هالأعراض على يومك أو نومك؟'),
    L('The reported effect on activities and sleep was {}.', 'الأثر المذكور على النشاط والنوم {}.'),
    { ...both, ...text, priority: 'optional' },
  ),
  history(
    'spellPrior',
    L('Prior similar symptoms', 'أعراض مشابهة سابقًا'),
    L('Before this episode, had you ever had similar spells?', 'قبل هالمرّة، سبق جتك نوبات تشبهها؟'),
    L('similar spells before this episode', 'نوبات مشابهة قبل هذه النوبة'),
    both,
  ),
  history(
    'spellPriorCare',
    L('Previous episodes and care', 'النوبات السابقة والرعاية'),
    L(
      'How did they compare? What tests or treatment did you have, if any, and what happened afterwards?',
      'وش الفرق بينها وبين هالمرّة؟ سوّوا لك فحوصات أو أخذت علاج؟ ووش صار بعدها؟',
    ),
    L('Earlier spells and care were recalled as {}.', 'وُصفت النوبات السابقة والرعاية آنذاك كما يلي {}.'),
    { ...both, ...text, when: is('spellPrior'), ref: 'infectionCare' },
  ),
]
