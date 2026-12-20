import { L } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import { acuteInfectionPaths } from './catalog.ts'
import { is, possible } from './sources.ts'

const urgent = group('urgent', 'infectionAcuity', 'critical', 'recurrentInfections')
const history = group('infections', 'infectionPattern', 'important', 'recurrentInfections')
const care = group('infections', 'infectionCare', 'important', 'recurrentInfections')
const text = { field: free }
const repeated = { when: is('haemInfections') }

// Current illness warrants its own assessment even if past bouts were never confirmed.
export const infectionChecks = [
  urgent(
    'infectionUnwell',
    L('Unwell now', 'توعّك حالي'),
    L('Do you feel unwell right now, even without a fever?', 'تحسّ بتوعّك الحين، حتى لو ما عندك حرارة؟'),
    L('feeling unwell now', 'شعور بالتوعّك حاليًا'),
    { also: acuteInfectionPaths },
  ),
  urgent(
    'infectionCurrent',
    L('Current symptoms and onset', 'الأعراض الحالية وبدايتها'),
    L(
      'What is happening now? When did this start and how has it changed?',
      'وش تحسّ فيه الحين؟ متى بدأ وكيف تغيّر؟',
    ),
    L(
      'Current symptoms and their course were described as {}.',
      'وُصفت الأعراض الحالية ومسارها كما يلي {}.',
    ),
    { ...text, also: acuteInfectionPaths, when: possible('infectionUnwell') },
  ),
]

export const infectionHistory = [
  urgent(
    'infectionDrugTiming',
    L('Immunity-lowering medicines and timing · private', 'توقيت أدوية تثبيط المناعة · على انفراد'),
    L(
      'If comfortable answering privately, which medicine, when was the last dose and when did symptoms start in relation to it?',
      'إذا يناسبك نتكلّم على انفراد، وش الدواء ومتى كانت آخر جرعة؟ ومتى بدأت الأعراض بالنسبة لها؟',
    ),
    L(
      'Reported immunosuppressant use and timing relative to symptoms were {}.',
      'استعمال مثبّطات المناعة وتوقيته بالنسبة للأعراض بحسب الإفادة {}.',
    ),
    { ...text, also: acuteInfectionPaths, when: is('feverImmune'), ref: 'infectionTreatment' },
  ),
  history(
    'infectionDescription',
    L('Basis for suspected infections', 'سبب الاشتباه بالعدوى'),
    L(
      'What happened that made you think of an infection? What were you told, if anything?',
      'وش صار وخلّاك تظنّ إنها عدوى؟ ووش قالوا لك عنها إن وُجد؟',
    ),
    L('The basis for suspecting infection was described as {}.', 'وُصف سبب الاشتباه بالعدوى كما يلي {}.'),
    { ...text, when: possible('haemInfections') },
  ),
  history(
    'infectionFrequency',
    L('Number and spacing of bouts', 'عدد النوبات والفواصل بينها'),
    L(
      'How many separate bouts do you recall, over what period and how far apart? How does that compare with before?',
      'كم مرّة منفصلة تتذكّر وخلال كم من الوقت؟ كم كان بين المرّة والثانية، وكيف يختلف هالشي عن أول؟',
    ),
    L(
      'The reported number, spacing and change in frequency of bouts were {}.',
      'عدد النوبات والفواصل بينها والتغيّر في تكرارها بحسب الإفادة {}.',
    ),
    { ...text, ...repeated },
  ),
  history(
    'infectionSites',
    L('Sites and symptoms', 'المواضع والأعراض'),
    L(
      'Which areas were affected each time, for example the chest, skin, urinary tract or gut? What symptoms did you notice?',
      'وش الأماكن اللي تأثّرت كل مرّة، مثل الصدر أو الجلد أو المسالك البولية أو الأمعاء؟ وش الأعراض اللي لاحظتها؟',
    ),
    L(
      'Sites and symptoms of suspected infections were described as {}.',
      'وُصفت مواضع العدوى المحتملة وأعراضها كما يلي {}.',
    ),
    { ...text, when: possible('haemInfections'), ref: 'infectionSites' },
  ),
  history(
    'infectionDistribution',
    L('Same or different sites', 'الموضع نفسه أو مواضع مختلفة'),
    L(
      'Did they keep affecting one place, different places, or both?',
      'كانت ترجع في مكان واحد، أو تصيب أماكن مختلفة، أو الاثنين؟',
    ),
    L('The reported pattern involved {}.', 'شمل النمط الموصوف {}.'),
    {
      ...repeated,
      ref: 'infectionSites',
      field: choice({
        same: L('one recurring site', 'موضعًا واحدًا تتكرّر فيه الأعراض'),
        different: L('different sites each time', 'مواضع مختلفة في كل مرّة'),
        mixed: L('a recurring site and other sites', 'موضعًا تتكرّر فيه الأعراض ومواضع أخرى'),
      }),
    },
  ),
  history(
    'infectionClear',
    L('Symptom-free intervals', 'فترات دون أعراض'),
    L(
      'Did the symptoms clear completely between every two bouts?',
      'كانت الأعراض تختفي تمامًا بين كل مرّة والثانية؟',
    ),
    L('complete clearing of symptoms between all bouts', 'زوال الأعراض تمامًا بين جميع النوبات'),
    repeated,
  ),
  history(
    'infectionIntervals',
    L('Time without symptoms', 'المدّة دون أعراض'),
    L('How long did you feel back to normal each time?', 'كم استمرّ إحساسك إنك رجعت لطبيعتك كل مرّة؟'),
    L('Symptom-free intervals were described as {}.', 'وُصفت الفترات الخالية من الأعراض كما يلي {}.'),
    { ...text, when: is('infectionClear') },
  ),
  history(
    'infectionResidual',
    L('Symptoms between bouts', 'الأعراض بين النوبات'),
    L(
      'What stayed with you between bouts and for how long?',
      'وش الأعراض اللي بقيت معك بين المرّات وكم استمرّت؟',
    ),
    L('Symptoms between bouts were described as {}.', 'وُصفت الأعراض بين النوبات كما يلي {}.'),
    { ...text, when: is('infectionClear', false) },
  ),
  history(
    'infectionLatest',
    L('Most recent illness', 'آخر وعكة'),
    L(
      'When was the most recent bout, what happened then and how long did it last?',
      'متى كانت آخر مرّة، وش صار وقتها وكم استمرّت؟',
    ),
    L('The most recent bout was described as {}.', 'وُصفت النوبة الأخيرة كما يلي {}.'),
    { ...text, ...repeated },
  ),
  history(
    'infectionDays',
    L('Days with symptoms this week', 'أيام الأعراض خلال أسبوع'),
    L(
      'On how many of the last seven days did you notice these symptoms?',
      'من آخر سبعة أيام، كم يوم لاحظت فيه هالأعراض؟',
    ),
    L(
      'Symptoms affected {} of the last seven days.',
      'عدد الأيام التي ظهرت فيها الأعراض خلال الأسبوع الماضي {}.',
    ),
    { ...repeated, field: number(0, 7, '/ 7', 'من ٧') },
  ),
  history(
    'infectionPersistent',
    L('Illness that did not clear', 'وعكة لم تختفِ أعراضها'),
    L(
      'Has any suspected infection lasted unusually long or failed to clear, even if it only happened once?',
      'فيه عدوى محتملة طولت معك أكثر من المعتاد أو ما راحت، حتى لو صارت مرّة وحدة؟',
    ),
    L('a prolonged or persistent suspected infection', 'اشتباه بعدوى مطوّلة أو مستمرّة'),
    { priority: 'critical', ref: 'infectionCourse' },
  ),
  history(
    'infectionPersistentDetail',
    L('Persistence and changes', 'الاستمرار والتغيّرات'),
    L(
      'Which illness, for how long, and what symptoms are still present, if any?',
      'أي وعكة وكم استمرّت؟ وش الأعراض اللي ما زالت موجودة إن وُجدت؟',
    ),
    L('The prolonged illness was described as {}.', 'وُصفت الوعكة المطوّلة كما يلي {}.'),
    { ...text, when: is('infectionPersistent'), ref: 'infectionCourse' },
  ),
  history(
    'infectionEarlier',
    L('Earlier history of repeated illness', 'تكرّر المرض في فترات سابقة'),
    L(
      'Before this period, did you have repeated infections at any age, including childhood?',
      'قبل هالفترة، سبق تكرّرت عندك العدوى في أي عمر، حتى بالطفولة؟',
    ),
    L('repeated infections before this period', 'تكرّر العدوى قبل هذه الفترة'),
  ),
  history(
    'infectionEarlierDetail',
    L('Age at first bouts and earlier pattern', 'العمر عند بداية النوبات والنمط السابق'),
    L(
      'How old were you when it began? Which sites were affected and what changed over time?',
      'كم كان عمرك يوم بدأت؟ وش الأماكن اللي تأثّرت وكيف تغيّر الوضع مع الوقت؟',
    ),
    L(
      'Age at onset and the earlier pattern were recalled as {}.',
      'العمر عند البداية والنمط السابق بحسب الإفادة {}.',
    ),
    { ...text, when: is('infectionEarlier') },
  ),
  history(
    'infectionUnusual',
    L('Unusual infection reported by a clinician', 'عدوى وصفها الطبيب بأنها غير معتادة'),
    L(
      'Has a clinician said an infection was unusual for you, for example because of the germ or the site?',
      'سبق قال لك طبيب إن العدوى غير معتادة عندك، مثلًا بسبب نوع الميكروب أو مكان العدوى؟',
    ),
    L(
      'an infection reportedly described as unusual by a clinician',
      'عدوى وصفها الطبيب بأنها غير معتادة بحسب الإفادة',
    ),
    { priority: 'critical', ref: 'infectionCourse' },
  ),
  history(
    'infectionUnusualDetail',
    L('What was unusual', 'ما الذي كان غير معتاد'),
    L(
      'What exactly were you told was unusual and when was that?',
      'وش قالوا لك بالضبط عن الشي غير المعتاد ومتى كان؟',
    ),
    L('The explanation recalled was {}.', 'التفسير بحسب الإفادة {}.'),
    { ...text, when: is('infectionUnusual'), ref: 'infectionCourse' },
  ),
  care(
    'infectionAdmission',
    L('Admission for suspected infection', 'تنويم بسبب اشتباه بعدوى'),
    L(
      'Have you needed a hospital stay for any of these illnesses?',
      'احتجت تنويم بالمستشفى بسبب أي وعكة من هالوعكات؟',
    ),
    L('hospital admission for suspected infection', 'تنويم بسبب اشتباه بعدوى'),
  ),
  care(
    'infectionAdmissionDetail',
    L('Most serious illness and hospital care', 'أشدّ وعكة والرعاية بالمستشفى'),
    L(
      'Which episode was most serious? When were you admitted, what care did you need and how was recovery?',
      'أي مرّة كانت الأشدّ؟ متى تنوّمت، وش الرعاية اللي احتجتها وكيف كان التعافي؟',
    ),
    L('Hospital care and recovery were described as {}.', 'وُصفت الرعاية بالمستشفى والتعافي كما يلي {}.'),
    { ...text, when: is('infectionAdmission') },
  ),
  care(
    'infectionTests',
    L('Previous tests for infection', 'فحوصات سابقة للعدوى'),
    L(
      'Were any tests done to find out what was causing the symptoms?',
      'سوّوا لك فحوصات عشان يعرفون سبب الأعراض؟',
    ),
    L('previous tests for suspected infection', 'فحوصات سابقة لاشتباه بعدوى'),
  ),
  care(
    'infectionResults',
    L('Results as recalled', 'النتائج بحسب الإفادة'),
    L(
      'Which tests, when and what were you told about the results, including any germs mentioned?',
      'وش الفحوصات ومتى كانت، ووش قالوا لك عن النتايج وأي ميكروب ذكروا لك؟',
    ),
    L('The tests and results recalled were {}.', 'الفحوصات ونتائجها بحسب الإفادة {}.'),
    { ...text, when: is('infectionTests') },
  ),
  care(
    'infectionAntibiotic',
    L('Antibiotic courses', 'دورات المضادّات الحيوية'),
    L(
      'Did you receive antibiotics for any of these illnesses?',
      'أخذت مضادّات حيوية لأي وعكة من هالوعكات؟',
    ),
    L('antibiotics for suspected infection', 'استعمال مضادّات حيوية لاشتباه بعدوى'),
  ),
  care(
    'infectionCourses',
    L('Antibiotic use and response', 'استعمال المضادّات والاستجابة'),
    L(
      'Which antibiotics, how were they given, how many courses and when? What happened during and after each course?',
      'وش المضادّات وكيف أخذتها؟ كم دورة ومتى؟ وش صار معك خلال كل دورة وبعدها؟',
    ),
    L(
      'Antibiotic use and subsequent symptoms were described as {}.',
      'وُصف استعمال المضادّات والأعراض اللاحقة كما يلي {}.',
    ),
    { ...text, when: is('infectionAntibiotic') },
  ),
  care(
    'infectionDevice',
    L('Lines, ports or catheters', 'القساطر والمنافذ الوريدية'),
    L(
      'Was a line, implanted port, drain or catheter in place around any of these illnesses?',
      'وقت أي وعكة منها، كان عندك خط وريدي أو منفذ مزروع أو أنبوب تصريف أو قسطرة؟',
    ),
    L(
      'a line, port, drain or catheter around the time of illness',
      'خط وريدي أو منفذ أو أنبوب تصريف أو قسطرة وقت المرض',
    ),
  ),
  care(
    'infectionDeviceDetail',
    L('Device site and timing', 'موضع الجهاز وتوقيته'),
    L(
      'What kind, where, when was it placed or removed and what changes did you notice around it?',
      'وش نوعه ووين مكانه؟ متى تركّب أو انشال، ووش لاحظت حوله؟',
    ),
    L('The device and timing were described as {}.', 'وُصف الجهاز وتوقيت استعماله كما يلي {}.'),
    { ...text, when: is('infectionDevice') },
  ),
  history(
    'infectionWeightOverlap',
    L('Weight loss during the bouts', 'نقص الوزن أثناء النوبات'),
    L(
      'Did any of the bouts happen while your weight was falling?',
      'صارت أي من هالنوبات وقت ما كان وزنك ينزل؟',
    ),
    L(
      'infection episodes overlapping the reported weight loss',
      'تزامن نوبات العدوى مع نقص الوزن المذكور',
    ),
    { when: { op: 'all', terms: [is('haemInfections'), is('weightLoss')] }, ref: 'bloodChanges' },
  ),
]
