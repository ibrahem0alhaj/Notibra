import { waterPaths, urinaryPaths, stoolPaths, bowelPaths, emesisPaths } from './catalog.ts'
import { L } from '../domain/model.ts'
import { group, free, choice } from './builder.ts'
import { is } from './sources.ts'

const abdomen = group('urgent', 'abdomen', 'critical', 'abdomen'),
  gi = group('pain', 'abdomen', 'important', 'abdomen'),
  bowel = group('associated', 'abdomen', 'important', 'abdomen'),
  head = group('urgent', 'head', 'critical', 'headache'),
  headache = group('pain', 'headache', 'important', 'headache'),
  neuro = group('associated', 'headache', 'important', 'headache')
export const painPathways = [
  abdomen(
    'severeAbd',
    L('Severe abdominal pain', 'ألم شديد بالبطن'),
    L('Do you have severe abdominal pain?', 'هل عندك ألم شديد في البطن؟'),
    L('severe abdominal pain', 'ألم شديد بالبطن'),
    {
      also: [
        'foodWaterExposure',
        ...emesisPaths,
        'haematemesis',
        'jaundice',
        ...bowelPaths,
        ...urinaryPaths,
      ],
    },
  ),
  abdomen(
    'abdominalSwelling',
    L('Abdominal distension', 'انتفاخ البطن'),
    L('Has your abdomen become swollen or distended?', 'هل لاحظت انتفاخ في بطنك؟'),
    L('abdominal distension', 'انتفاخ البطن'),
    {
      // The newer bowel interviews ask separately about visible changes now and earlier.
      also: [
        'foodWaterExposure',
        ...emesisPaths,
        'haematemesis',
        'jaundice',
        ...stoolPaths,
        'diarrhoea',
      ],
    },
  ),
  abdomen(
    'vomitBlood',
    L('Blood in vomit', 'دم محتمل أو ما يشبه تفل القهوة في القيء'),
    L(
      'During this episode, have you vomited anything like blood or coffee grounds?',
      'خلال هالنوبة استفرغت شيء يشبه الدم أو تفل القهوة؟',
    ),
    L('vomit resembling blood or coffee grounds', 'مادة تشبه الدم أو تفل القهوة في القيء خلال النوبة'),
    { ref: 'stomach', also: ['sputum', 'haemoptysis', 'jaundice', 'bleeding', ...emesisPaths] },
  ),
  abdomen(
    'blackStool',
    L('Black sticky stool or heavy bleeding', 'براز أسود لزج أو نزف غزير'),
    L(
      'Have you passed black sticky stool or a lot of blood from the rectum?',
      'هل لاحظت براز أسود لزج أو نزول دم كثير من الشرج؟',
    ),
    L('black sticky stool or heavy rectal bleeding', 'براز أسود لزج أو نزف شرجي غزير'),
    { ref: 'stomach', also: [...emesisPaths, 'jaundice'] },
  ),
  abdomen(
    'obstipation',
    L('Unable to pass stool or gas', 'انقطاع البراز والغازات'),
    L('Are you unable to pass any stool or gas at all?', 'هل انقطع خروج البراز والغازات تمامًا؟'),
    L('inability to pass stool or gas', 'انقطاع خروج البراز والغازات'),
    { ref: 'stomach', also: emesisPaths },
  ),
  abdomen(
    'pregnancy',
    L('Pregnancy possibility · ask privately', 'احتمال الحمل · يُسأل على انفراد'),
    L(
      'If relevant and you are comfortable answering in private, could you be pregnant?',
      'إذا السؤال ينطبق عليك ومناسب نناقشه على انفراد، هل فيه احتمال حمل؟',
    ),
    L('a possibility of pregnancy', 'احتمال حمل'),
    { also: [...emesisPaths, ...urinaryPaths, ...waterPaths, 'weightGain'] },
  ),
  gi(
    'painStart',
    L('Pain onset', 'وقت بداية الألم'),
    L('When did this pain first start?', 'متى بدأ هذا الألم؟'),
    L('Pain started {}.', 'بدأ الألم {}.'),
    { field: free, also: ['headache'] },
  ),
  gi(
    'abdLocation',
    L('Main abdominal region', 'منطقة ألم البطن'),
    L('Where is the pain strongest?', 'وين يتركز الألم في بطنك؟'),
    L('Abdominal pain is greatest in {}.', 'يتركز ألم البطن في {}.'),
    {
      field: choice({
        upper: L('the upper abdomen', 'أعلى البطن'),
        lower: L('the lower abdomen', 'أسفل البطن'),
        central: L('the central abdomen', 'وسط البطن'),
        diffuse: L('the abdomen generally', 'كامل البطن'),
      }),
    },
  ),
  gi(
    'upperAbd',
    L('Upper abdominal distribution', 'توزع الألم أعلى البطن'),
    L(
      'Where exactly did the pain first start, even if it is strongest elsewhere now?',
      'وين بالضبط بدأ الألم حتى لو صار أشد في مكان ثاني الآن؟',
    ),
    L('Initial pain site was described as {}.', 'وُصف موضع بداية الألم كما يلي {}.'),
    { field: free, when: is('abdLocation', 'upper') },
  ),
  gi(
    'lowerAbd',
    L('Lower abdominal distribution', 'توزع الألم أسفل البطن'),
    L('Where exactly is it and has it moved from another area?', 'وين بالضبط وهل انتقل من مكان ثانٍ؟'),
    L('Lower abdominal distribution described as {}.', 'وصف توزع الألم أسفل البطن {}.'),
    { field: free, when: is('abdLocation', 'lower') },
  ),
  gi(
    'abdQuality',
    L('Character and spread', 'طبيعة الألم وامتداده'),
    L(
      'What does the pain feel like, and where else do you feel it?',
      'كيف توصف الألم ووين تحس فيه بعد؟',
    ),
    L('Abdominal pain character and spread described as {}.', 'وصف طبيعة ألم البطن وامتداده {}.'),
    { field: free },
  ),
  gi(
    'waves',
    L('Waves of pain', 'موجات الألم'),
    L('Does the pain come in waves?', 'هل الألم يجي على شكل موجات؟'),
    L('waves of abdominal pain', 'موجات من ألم البطن'),
  ),
  gi(
    'movement',
    L('Pain on movement', 'الألم مع الحركة'),
    L('Is it worse when you move?', 'هل يزيد مع الحركة؟'),
    L('worsening abdominal pain with movement', 'زيادة ألم البطن مع الحركة'),
  ),
  gi(
    'previousPain',
    L('Similar episodes', 'نوبات مشابهة'),
    L('Have you felt pain like this before?', 'سبق حسيت بألم مثل هذا؟'),
    L('similar previous episodes of pain', 'نوبات ألم مشابهة سابقة'),
    { also: ['headache'] },
  ),
  bowel(
    'abdVomiting',
    L('Vomiting with abdominal pain', 'قيء مع ألم البطن'),
    L('Have you vomited during this illness?', 'هل تقيأت خلال هالفترة؟'),
    L('vomiting during the abdominal illness', 'قيء خلال فترة ألم البطن'),
  ),
  bowel(
    'vomitOrder',
    L('Timing of vomiting', 'توقيت القيء'),
    L('Did the vomiting start before or after the pain?', 'بدأ القيء قبل الألم أو بعده؟'),
    L('Timing of vomiting relative to pain was {}.', 'توقيت القيء بالنسبة للألم {}.'),
    { field: free, when: is('abdVomiting') },
  ),
  bowel(
    'bowelChange',
    L('Bowel changes', 'تغيّر التبرز'),
    L(
      'Any diarrhoea, constipation, mucus or other change in stool?',
      'هل فيه إسهال أو إمساك أو مخاط أو تغير آخر في البراز؟',
    ),
    L('Bowel history was described as {}.', 'وصف التبرز حسب الإفادة {}.'),
    { field: free },
  ),
  bowel(
    'urineBlood',
    L('Blood in urine', 'دم بالبول'),
    L('Have you noticed blood in your urine?', 'هل لاحظت دم في البول؟'),
    L('visible blood in the urine', 'دم ظاهر في البول'),
  ),
  bowel(
    'jaundice',
    L('Yellowing of eyes or skin', 'اصفرار العينين أو الجلد'),
    L(
      'During this episode, have your eyes or skin looked yellow?',
      'خلال هالنوبة لاحظت اصفرار في عيونك أو جلدك؟',
    ),
    L('yellowing of the eyes or skin during this episode', 'اصفرار العينين أو الجلد خلال النوبة'),
    { priority: 'critical', ref: 'yellowAdvice' },
  ),
  head(
    'rapidPeak',
    L('Sudden headache peaking within 5 minutes', 'صداع مفاجئ يبلغ ذروته خلال خمس دقائق'),
    L(
      'Did the headache start suddenly and reach its worst within five minutes?',
      'بدأ الصداع فجأة ووصل لأشدّ درجة خلال خمس دقايق أو أقل؟',
    ),
    L('sudden headache peaking within five minutes', 'صداع مفاجئ بلغ ذروته في غضون خمس دقائق'),
  ),
  head(
    'newDeficit',
    L('New neurological symptoms', 'أعراض عصبية جديدة'),
    L(
      'Any new weakness, numbness or difficulty speaking?',
      'هل فيه ضعف أو خدر أو صعوبة بالكلام ظهرت مؤخرًا؟',
    ),
    L('new weakness, numbness or speech difficulty', 'ضعف أو خدر أو صعوبة كلام حديثة'),
  ),
  head(
    'consciousness',
    L('Confusion or reduced awareness', 'تشوش أو تراجع الوعي'),
    L(
      'Has there been new confusion or reduced awareness with the headache?',
      'هل مع الصداع تشوش جديد أو نقص بالوعي؟',
    ),
    L('new confusion or reduced awareness', 'تشوش جديد أو نقص في الوعي'),
  ),
  head(
    'headNeck',
    L('Neck stiffness', 'تيبّس الرقبة'),
    L('Has your neck felt stiff with the headache?', 'هل مع الصداع تيبس في الرقبة؟'),
    L('neck stiffness with headache', 'تيبس الرقبة مع الصداع'),
    { ref: 'headache' },
  ),
  head(
    'headFever',
    L('Fever with headache', 'حمى مع الصداع'),
    L('Have you had a fever with this headache?', 'هل مع الصداع حرارة؟'),
    L('fever with headache', 'حمى مع الصداع'),
    { ref: 'headache' },
  ),
  head(
    'trauma',
    L('Recent head injury', 'إصابة حديثة بالرأس'),
    L('Any injury to the head in the last three months?', 'هل تعرضت لإصابة بالرأس خلال آخر ثلاثة أشهر؟'),
    L('head trauma within three months', 'إصابة بالرأس خلال الأشهر الثلاثة الماضية'),
  ),
  head(
    'eye',
    L('Red eye with halos', 'احمرار العين مع هالات'),
    L(
      'Have you had a red eye with halos around lights?',
      'هل فيه احمرار بالعين مع رؤية هالات حول الأضواء؟',
    ),
    L('a red eye with halos around lights', 'احمرار العين مع رؤية هالات حول الأضواء'),
    { ref: 'headache' },
  ),
  headache(
    'toPeak',
    L('Time to peak', 'الوقت إلى أقصى شدة'),
    L('How long did it take to reach its worst?', 'كم أخذ الصداع عشان يوصل لأقصى شدة؟'),
    L('Time to maximum headache intensity was {}.', 'مدة وصول الصداع إلى أقصى شدة {}.'),
    { field: free },
  ),
  headache(
    'headLocation',
    L('Headache location', 'مكان الصداع'),
    L('Where exactly do you feel it, on one side or both?', 'وين مكان الصداع بالضبط، بجهة أو جهتين؟'),
    L('Headache distribution was {}.', 'توزع الصداع {}.'),
    { field: free },
  ),
  headache(
    'headQuality',
    L('Headache character', 'طبيعة الصداع'),
    L(
      'What does it feel like, for example throbbing or pressure?',
      'كيف تحس بالصداع، مثل النبض أو الضغط؟',
    ),
    L('Headache character was described as {}.', 'طبيعة الصداع حسب الوصف {}.'),
    { field: free },
  ),
  headache(
    'changedHeadache',
    L('Change from previous episodes', 'التغير عن النوبات السابقة'),
    L(
      'Is this substantially different from your previous headaches?',
      'هل هذا الصداع يختلف بشكل واضح عن صداعك السابق؟',
    ),
    L('a substantial change from prior headaches', 'تغير ملحوظ عن الصداع السابق'),
    { when: is('previousPain'), priority: 'critical', ref: 'head' },
  ),
  headache(
    'posture',
    L('Postural change', 'العلاقة بالوضعية'),
    L(
      'Does the headache change when you stand up or lie down?',
      'هل يتغير الصداع مع الوقوف أو الاستلقاء؟',
    ),
    L('postural variation in headache', 'تغير الصداع مع الوضعية'),
    { ref: 'head' },
  ),
  headache(
    'precipitants',
    L('Cough or exercise triggers', 'السعال أو المجهود كمحفز'),
    L(
      'Does coughing, straining or exercise bring it on?',
      'هل يبدأ الصداع مع الكحة أو الحزق أو المجهود؟',
    ),
    L('headache triggered by coughing, straining or exertion', 'صداع مع السعال أو الحزق أو المجهود'),
    { ref: 'head' },
  ),
  headache(
    'headMeds',
    L('Headache medicines and response', 'أدوية الصداع والاستجابة'),
    L('What have you taken for it, how often and did it help?', 'وش أخذت للصداع وكم مرة وهل استفدت؟'),
    L(
      'Reported headache medication use and response were {}.',
      'استخدام أدوية الصداع والاستجابة حسب الإفادة {}.',
    ),
    { field: free },
  ),
  neuro(
    'visual',
    L('Visual changes', 'تغير الرؤية'),
    L('Any change in your vision before or during the headache?', 'هل تغير نظرك قبل الصداع أو معه؟'),
    L('visual changes around the headache', 'تغيرات بصرية مرتبطة بتوقيت الصداع'),
  ),
  neuro(
    'aura',
    L('Visual sequence', 'تسلسل الأعراض البصرية'),
    L(
      'What did you see, how did it develop, how long did it last and did it clear?',
      'وش شفت وكيف بدأ وكم استمر وهل اختفى؟',
    ),
    L('Visual symptoms and timing were described as {}.', 'الأعراض البصرية وتوقيتها حسب الوصف {}.'),
    { field: free, when: is('visual'), ref: 'head' },
  ),
  neuro(
    'light',
    L('Light sensitivity', 'حساسية الضوء'),
    L('Does light bother you more than usual?', 'هل يزعجك النور أكثر من العادة؟'),
    L('sensitivity to light', 'حساسية للضوء'),
    { ref: 'head' },
  ),
  neuro(
    'sound',
    L('Sound sensitivity', 'حساسية الصوت'),
    L('Are sounds unusually bothersome?', 'هل الأصوات تزعجك أكثر من المعتاد؟'),
    L('sensitivity to sound', 'حساسية للصوت'),
    { ref: 'head' },
  ),
  neuro(
    'headNausea',
    L('Headache with nausea', 'غثيان مع الصداع'),
    L('Do you feel nauseated with the headache?', 'هل تحس بغثيان مع الصداع؟'),
    L('nausea with headache', 'غثيان مع الصداع'),
    { ref: 'head' },
  ),
  neuro(
    'headVomiting',
    L('Vomiting with headache', 'القيء مع الصداع'),
    L('Have you vomited with the headache?', 'هل تقيأت مع الصداع؟'),
    L('vomiting with headache', 'قيء مع الصداع'),
  ),
]
