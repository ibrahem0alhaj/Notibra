import { nodeSweatPaths, haemPaths, urinaryPaths } from './catalog.ts'
import { L, type Symptom } from '../domain/model.ts'
import { group, choice, free } from './builder.ts'
import { is, possible } from './sources.ts'

const urgent = group('urgent', 'yellowHistory', 'critical', 'jaundice')
const colour = group('colour', 'yellowAdvice', 'important', 'jaundice')
const related = group('associated', 'yellowHistory', 'important', 'jaundice')
const exposure = group('exposures', 'yellowHistory', 'important', 'jaundice')
const past = group('history', 'yellowHistory')
const shared = { relevantTo: ['jaundice'] as Symptom[] }
const text = { field: free }
const change = { ...text, when: possible('yellowEyes', 'yellowSkin') }

// Each observation stands on its own, including when the other site was hard to see.
export const yellowChecks = [
  urgent(
    'yellowEyes',
    L('Whites of the eyes', 'بياض العينين'),
    L(
      'During this episode, have you or anyone else noticed yellowing of the whites of your eyes?',
      'خلال هالفترة لاحظت أنت أو أحد غيرك اصفرار في بياض عيونك؟',
    ),
    L(
      'yellowing of the whites of the eyes during this episode',
      'اصفرار في بياض العينين خلال هذه الفترة',
    ),
    { ref: 'yellowAdvice' },
  ),
  urgent(
    'yellowSkin',
    L('Skin compared with usual', 'لون الجلد مقارنة بالمعتاد'),
    L(
      'Has anyone noticed your skin looking more yellow than usual this time? It can be hard to tell.',
      'هل لاحظت أنت أو أحد غيرك إن جلدك صار أصفر أكثر من المعتاد هالمرة؟ ممكن يصعب تمييز اللون.',
    ),
    L(
      'skin appearing more yellow than usual during this episode',
      'ظهور الجلد بلون أصفر أكثر من المعتاد خلال هذه الفترة',
    ),
    { ref: 'yellowAdvice' },
  ),
  urgent(
    'newBleeding',
    L('Unusual bleeding', 'نزف غير معتاد'),
    L(
      'Any new or unusually easy bleeding, including from the nose or gums or blood with stool?',
      'صار عندك نزف جديد أو بسهولة أكثر من المعتاد، مثل نزيف الأنف أو اللثة أو دم مع البراز؟',
    ),
    L('new or unusually easy bleeding', 'نزف جديد أو أسهل من المعتاد'),
  ),
  urgent(
    'newBruises',
    L('New unexplained bruises', 'كدمات جديدة غير مفسّرة'),
    L('Have you noticed new bruises without a clear reason?', 'لاحظت كدمات جديدة بدون سبب واضح؟'),
    L('new unexplained bruising', 'كدمات جديدة غير مفسّرة'),
    { also: haemPaths },
  ),
  urgent(
    'giChills',
    L('Chills or shaking', 'قشعريرة أو رجفة'),
    L(
      'Have you felt chills or had shaking spells during this episode?',
      'حسّيت بقشعريرة أو جاتك رجفة خلال هالفترة؟',
    ),
    L('chills or shaking during this episode', 'قشعريرة أو رجفة خلال هذه الفترة'),
    { also: ['abdomen', ...urinaryPaths] },
  ),
]
export const yellowHistory = [
  colour(
    'yellowObserver',
    L('First observer', 'أول من لاحظ التغيّر'),
    L(
      'Who first noticed a possible change? No names, please.',
      'مين أول من لاحظ احتمال تغيّر اللون؟ بدون أسماء.',
    ),
    L('The first observer of a possible colour change was {}.', 'أول من لاحظ احتمال تغيّر اللون هو {}.'),
    {
      ...change,
      field: choice({
        self: L('the patient', 'المريض'),
        other: L('another person', 'شخص آخر'),
        both: L('the patient together with someone else', 'المريض مع شخص آخر'),
      }),
    },
  ),
  colour(
    'yellowAccount',
    L('Appearance and visibility', 'المظهر ووضوح اللون'),
    L(
      'What looked different, where, and what was hard to see or judge?',
      'وش اللي تغيّر شكله ووين؟ وإيش كان صعب تشوفه أو تتأكد منه؟',
    ),
    L(
      'Appearance and limits of observation were described as {}.',
      'وُصف المظهر وحدود الملاحظة كما يلي {}.',
    ),
    change,
  ),
  colour(
    'yellowStart',
    L('First change', 'بداية التغيّر'),
    L(
      'When was a change first suspected and which area changed first?',
      'متى لاحظتوا احتمال تغيّر اللون أول مرة وأي منطقة تغيّرت أول؟',
    ),
    L(
      'The first possible colour change was described as {}.',
      'وُصفت بداية تغيّر اللون المحتمل كما يلي {}.',
    ),
    { ...change, ref: 'yellowHistory' },
  ),
  colour(
    'yellowCourse',
    L('Change over time', 'تطوّر اللون'),
    L(
      'How quickly did it change? Did it fade or return, and how does it look now?',
      'بأي سرعة تغيّر اللون؟ خفّ أو رجع؟ وكيف لونه الآن؟',
    ),
    L('The reported course and current appearance were {}.', 'تطوّر اللون ومظهره حاليًا حسب الإفادة {}.'),
    change,
  ),
  colour(
    'yellowPrior',
    L('Earlier episodes', 'نوبات سابقة'),
    L(
      'Before this episode, had anyone noticed yellowing of your eyes or skin?',
      'قبل هالفترة سبق لاحظت أنت أو غيرك اصفرار في عيونك أو جلدك؟',
    ),
    L(
      'earlier episodes of possible eye or skin yellowing',
      'نوبات سابقة من اصفرار محتمل في العينين أو الجلد',
    ),
    { ref: 'yellowHistory' },
  ),
  colour(
    'yellowPriorDetail',
    L('Recurrence and recovery', 'التكرار والتعافي'),
    L(
      'When did that happen, how long did it last and what do you recall about recovery or assessments?',
      'متى صار وكم استمر ووش تذكر عن التحسّن أو الفحوصات وقتها؟',
    ),
    L('Prior episodes and assessments were recalled as {}.', 'ورد عن النوبات والتقييمات السابقة {}.'),
    { ...text, when: is('yellowPrior'), ref: 'yellowHistory' },
  ),
  colour(
    'darkUrine',
    L('Darker urine', 'بول أغمق'),
    L('Has your urine looked darker than usual?', 'صار لون البول أغمق من المعتاد؟'),
    L('urine darker than usual', 'بول أغمق من المعتاد'),
  ),
  colour(
    'urineColourCourse',
    L('Urine colour and timing', 'لون البول وتوقيته'),
    L(
      'What colour was it and when did you first notice it relative to other changes?',
      'وش كان لونه ومتى لاحظته بالنسبة للتغيّرات الثانية؟',
    ),
    L('Urine colour and timing were described as {}.', 'وُصف لون البول وتوقيت تغيّره كما يلي {}.'),
    { ...text, when: possible('darkUrine') },
  ),
  colour(
    'paleStool',
    L('Paler stool', 'براز أفتح لونًا'),
    L('Has your stool looked paler than usual?', 'صار لون البراز أفتح من المعتاد؟'),
    L('stool paler than usual', 'براز أفتح لونًا من المعتاد'),
  ),
  colour(
    'paleCourse',
    L('Stool appearance and timing', 'شكل البراز وتوقيته'),
    L(
      'How did it look, when did it change and was this with every bowel movement?',
      'كيف كان شكله ومتى تغيّر؟ وهل كان كذا مع كل تبرّز؟',
    ),
    L('Stool appearance and timing were described as {}.', 'وُصف مظهر البراز وتوقيت التغيّر كما يلي {}.'),
    { ...text, when: possible('paleStool') },
  ),
  colour(
    'itch',
    L('Itching', 'الحكّة'),
    L('Have you had itchy skin during this episode?', 'حسّيت بحكّة في جلدك خلال هالفترة؟'),
    L('itching during this episode', 'حكّة خلال هذه الفترة'),
    { also: nodeSweatPaths },
  ),
  colour(
    'itchTiming',
    L('Itch distribution and course', 'مواضع الحكّة وتطوّرها'),
    L(
      'Where do you itch and when did that start compared with other changes?',
      'وين الحكّة ومتى بدأت بالنسبة للتغيّرات الثانية؟',
    ),
    L('Itch distribution and timing were described as {}.', 'مواضع الحكّة وتوقيتها حسب الإفادة {}.'),
    { ...text, also: nodeSweatPaths, when: is('itch') },
  ),
  related(
    'yellowPain',
    L('Pain severity and spread', 'شدة الألم وامتداده'),
    L(
      'How severe was the pain, how long did it last and where did it spread, if anywhere?',
      'كم كانت شدة الألم وكم استمر؟ وإذا امتدّ لوين؟',
    ),
    L(
      'Pain severity, duration and spread were described as {}.',
      'وُصفت شدة الألم ومدته وامتداده كما يلي {}.',
    ),
    { ...text, when: possible('giPain') },
  ),
  related(
    'temperatureCourse',
    L('Fever or chills over time', 'مسار الحمّى أو القشعريرة'),
    L(
      'When did this start, did it recur and what temperatures, if any, do you recall?',
      'متى بدأ وهل تكرّر؟ وكم كانت الحرارة إذا تذكر قياسها؟',
    ),
    L(
      'The timing and any recalled temperatures were {}.',
      'التوقيت وأي درجات حرارة مذكورة حسب الإفادة {}.',
    ),
    { ...text, also: ['abdomen'], when: possible('giFever', 'giChills') },
  ),
  related(
    'bleedingCourse',
    L('Sites and timing', 'المواضع والتوقيت'),
    L(
      'What did you notice, where, how much and when? Is it still happening?',
      'وش لاحظت ووين وكم الكمية ومتى؟ وهل مستمر الآن؟',
    ),
    L('The account of possible bleeding or bruising was {}.', 'ورد عن احتمال النزف أو التكدّم {}.'),
    { ...text, when: possible('newBleeding', 'newBruises', 'vomitBlood', 'blackStool') },
  ),
  related(
    'otherWeightChange',
    L('Other weight changes', 'تغيّرات أخرى في الوزن'),
    L(
      'Any other change in weight, including a gain? How much and over what period?',
      'فيه تغيّر ثاني في الوزن مثل زيادة؟ كم وخلال أي فترة؟',
    ),
    L('Other weight changes were described as {}.', 'ورد عن تغيّرات الوزن الأخرى {}.'),
    text,
  ),
  exposure(
    'yellowTravel',
    L('Travel and food', 'السفر والطعام'),
    L(
      'Any recent travel or raw shellfish? When in relation to these symptoms?',
      'سافرت مؤخرًا أو أكلت محار نيّ؟ متى بالنسبة للأعراض؟',
    ),
    L('Travel and food exposures were described as {}.', 'ورد عن السفر والتعرّضات الغذائية {}.'),
    text,
  ),
  exposure(
    'yellowBloodContact',
    L('Blood exposure · ask privately', 'التعرّض للدم · على انفراد'),
    L(
      'In private, if comfortable, any possible blood contact through work, needles, tattooing, piercing, transfusion or dialysis?',
      'على انفراد وإذا يناسبك، فيه احتمال تعرّض للدم في العمل أو عن طريق إبر أو وشم أو ثقب أو نقل دم أو غسيل كلى؟',
    ),
    L('possible blood exposure', 'احتمال التعرّض للدم'),
  ),
  exposure(
    'yellowContactTime',
    L('Exposure and timing · in private', 'التعرّض وتوقيته · على انفراد'),
    L(
      'If comfortable, what happened and roughly when? No names.',
      'إذا يناسبك، وش صار ومتى تقريبًا؟ بدون أسماء.',
    ),
    L('Possible exposure and timing were described as {}.', 'وُصف التعرّض المحتمل وتوقيته كما يلي {}.'),
    { ...text, when: possible('yellowBloodContact') },
  ),
  exposure(
    'yellowCloseContact',
    L('Close contact · ask privately', 'المخالطة · على انفراد'),
    L(
      'In private, if comfortable, any concerns about exposure to hepatitis through close or sexual contact? No names.',
      'على انفراد وإذا يناسبك، هل عندك قلق من تعرّض لالتهاب الكبد عن طريق مخالطة قريبة أو اتصال جنسي؟ بدون أسماء.',
    ),
    L(
      'concern about possible exposure to hepatitis through close or sexual contact',
      'قلق بشأن احتمال التعرّض لالتهاب الكبد بالمخالطة أو الاتصال الجنسي',
    ),
    { priority: 'optional' },
  ),
  past(
    'hepatitisVaccines',
    L('Vaccination history', 'تاريخ التطعيم'),
    L(
      'What vaccinations against hepatitis do you remember, if any?',
      'وش تذكر من تطعيمات ضد التهاب الكبد إن وجدت؟',
    ),
    L('Recalled hepatitis vaccinations were {}.', 'ورد عن لقاحات التهاب الكبد {}.'),
    { ...text, ...shared },
  ),
  past(
    'bileProcedure',
    L('Gallbladder or bile duct procedures', 'إجراءات المرارة أو القنوات الصفراوية'),
    L(
      'Have you ever had a procedure on the gallbladder or bile ducts, including through an endoscope?',
      'سبق سويت إجراء للمرارة أو القنوات الصفراوية، حتى لو عن طريق منظار؟',
    ),
    L('a previous gallbladder or bile duct procedure', 'إجراء سابق للمرارة أو القنوات الصفراوية'),
    { relevantTo: ['jaundice', 'abdomen'] },
  ),
  exposure(
    'bileSequence',
    L('Procedure in relation to symptoms', 'توقيت الإجراء بالنسبة للأعراض'),
    L(
      'What was done and how long before or after these symptoms?',
      'وش كان الإجراء وكم كان قبل الأعراض هذي أو بعدها؟',
    ),
    L(
      'The procedure in relation to this episode was described as {}.',
      'وُصف الإجراء بالنسبة إلى هذه النوبة كما يلي {}.',
    ),
    { ...text, also: ['abdomen'], when: is('bileProcedure') },
  ),
  past(
    'yellowFamily',
    L('Family history of yellowing', 'تاريخ الاصفرار في العائلة'),
    L(
      'Has anyone in your family had repeated yellowing or been told of an inherited liver condition? No names.',
      'فيه أحد بالعائلة تكرّر عنده الاصفرار أو قيل له عنده مرض وراثي بالكبد؟ بدون أسماء.',
    ),
    L(
      'a family history of recurrent yellowing or a reported inherited liver condition',
      'تاريخ عائلي لاصفرار متكرر أو مرض كبدي وراثي مذكور',
    ),
    shared,
  ),
]
