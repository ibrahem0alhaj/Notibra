import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { animalRoutes, is, possible } from './sources.ts'

const check = group('urgent', 'animalRisk', 'critical', 'animalExposure')
const ask = group('animals', 'animalRisk', 'important', 'animalExposure')
const contact = { when: is('animalContact') }
const route = { when: possible(...animalRoutes) }
const injury = {
  when: possible('animalBite', 'animalScratch'),
  ref: 'animalWound',
  field: free,
} as const

export const animalChecks = [
  check(
    'animalContact',
    L('Direct animal contact', 'ملامسة حيوان'),
    L(
      'During this period, did you have direct contact with an animal or its saliva, even briefly?',
      'خلال هالفترة لامست حيوان أو وصل لك لعابه ولو للحظة؟',
    ),
    L('direct contact with an animal or its saliva', 'ملامسة حيوان أو لعابه مباشرةً'),
  ),
  check(
    'animalBite',
    L('Animal bite', 'عضّة حيوان'),
    L(
      'Did an animal bite or nibble you during this period, even if the mark was small?',
      'خلال هالفترة عضّك حيوان حتى لو العضّة خفيفة؟',
    ),
    L('an animal bite during this period', 'التعرّض لعضّة حيوان خلال هذه الفترة'),
  ),
  check(
    'animalScratch',
    L('Animal scratch', 'خدش من حيوان'),
    L('Did an animal scratch you, even without visible bleeding?', 'خدشك حيوان حتى لو ما شفت دم؟'),
    L('a scratch from an animal', 'التعرّض لخدش من حيوان'),
    { ref: 'animalWound' },
  ),
  check(
    'animalSaliva',
    L('Saliva on broken skin or a mucosal surface', 'لعاب على جلد مجروح أو غشاء مخاطي'),
    L(
      'Did animal saliva get into your eyes, nose or mouth or onto broken skin, for example from a lick?',
      'وصل لعاب حيوان لعينك أو أنفك أو فمك أو على جلد مجروح، مثلًا إذا لحسك؟',
    ),
    L(
      'animal saliva reaching the eyes, nose, mouth or broken skin',
      'وصول لعاب حيوان إلى العين أو الأنف أو الفم أو جلد مجروح',
    ),
    { ref: 'animalRoutes' },
  ),
  check(
    'animalBat',
    L('Direct contact with a bat', 'ملامسة خفّاش'),
    L(
      'Did a bat touch you directly, even if you didn’t notice a bite?',
      'لامسك خفّاش مباشرة حتى لو ما لاحظت عضّة؟',
    ),
    L('direct contact with a bat', 'ملامسة خفّاش مباشرةً'),
  ),
  check(
    'animalRouteTime',
    L('Time and circumstances of possible exposure', 'وقت التعرّض المحتمل وظروفه'),
    L(
      'When did each possible contact happen, with what kind of animal and in which region? No exact locations, please.',
      'متى صار كل تعرّض محتمل؟ وش نوع الحيوان وفي أي منطقة؟ بدون تحديد الموقع بالضبط.',
    ),
    L(
      'The timing and circumstances of possible animal exposure were {}.',
      'توقيت التعرّض المحتمل للحيوان وظروفه بحسب الإفادة {}.',
    ),
    { ...route, field: free },
  ),
  check(
    'animalWoundSite',
    L('Injury sites and skin damage', 'مواضع الإصابة وتضرّر الجلد'),
    L(
      'Where on your body, how many marks, and was the skin broken or bleeding?',
      'وين بجسمك وكم علامة؟ انجرح الجلد أو طلع دم؟',
    ),
    L('The account of possible skin injury was {}.', 'تفاصيل إصابة الجلد المحتملة {}.'),
    injury,
  ),
  check(
    'animalSalivaSite',
    L('Site of saliva contact', 'موضع ملامسة اللعاب'),
    L(
      'Where did the saliva reach and what was the condition of the skin or area it touched?',
      'وين وصل اللعاب وكيف كان الجلد أو المكان اللي لامسه؟',
    ),
    L(
      'The site of possible saliva contact was described as {}.',
      'موضع ملامسة اللعاب المحتملة بحسب الإفادة {}.',
    ),
    { field: free, when: possible('animalSaliva'), ref: 'animalRoutes' },
  ),
]

export const animalHistory = [
  ask(
    'animalSpecies',
    L('Type of animal', 'نوع الحيوان'),
    L(
      'Which animal was involved? Was it a pet, a farm animal, a stray or a wild animal?',
      'وش نوع الحيوان؟ كان أليف أو من حيوانات المزرعة أو ضالّ أو برّي؟',
    ),
    L('The animal was described as {}.', 'وصف الحيوان بحسب الإفادة {}.'),
    { field: free, when: possible('animalContact') },
  ),
  ask(
    'animalSetting',
    L('Main setting', 'المكان الرئيسي للمخالطة'),
    L(
      'Where did the contact mainly happen? Please leave out names and addresses.',
      'وين صارت المخالطة غالبًا؟ بدون أسماء أو عناوين.',
    ),
    L('The main setting for animal contact was {}.', 'المكان الرئيسي لمخالطة الحيوان {}.'),
    {
      ...contact,
      field: choice({
        home: L('a home', 'منزل'),
        work: L('work or animal care', 'مكان العمل أو رعاية الحيوانات'),
        outdoor: L('outdoors', 'مكان مفتوح'),
        other: L('another setting', 'مكان آخر'),
      }),
    },
  ),
  ask(
    'animalWork',
    L('Tasks and protective equipment', 'المهام ووسائل الحماية'),
    L(
      'What were you doing with the animal, and what protection did you use, if any?',
      'وش كنت تسوي مع الحيوان؟ وهل استخدمت شي للحماية؟',
    ),
    L(
      'Animal care activities and any protection were described as {}.',
      'الأنشطة مع الحيوان ووسائل الحماية بحسب الإفادة {}.',
    ),
    { field: free, when: is('animalSetting', 'work'), ref: 'transmissionRoutes' },
  ),
  ask(
    'animalOther',
    L('Other setting', 'المكان الآخر'),
    L(
      'What sort of place was it? No identifying details, please.',
      'وش نوع المكان؟ بدون تفاصيل تعرّف بالمكان.',
    ),
    L('The setting of animal contact was described as {}.', 'وصف مكان مخالطة الحيوان {}.'),
    { field: free, when: is('animalSetting', 'other') },
  ),
  ask(
    'animalDates',
    L('First and last contact', 'أول وآخر مخالطة'),
    L(
      'When was your first and last contact with this animal? What kind of contact did you have?',
      'متى أول وآخر مرّة خالطت هالحيوان؟ وكيف كانت المخالطة؟',
    ),
    L('The interval and nature of animal contact were {}.', 'فترة مخالطة الحيوان وطبيعتها {}.'),
    { ...contact, field: free },
  ),
  ask(
    'animalRepeated',
    L('Repeated animal contact', 'تكرار مخالطة الحيوان'),
    L('Did you have contact with this animal more than once?', 'خالطت هالحيوان أكثر من مرّة؟'),
    L('repeated contact with the animal', 'تكرّر مخالطة الحيوان'),
    contact,
  ),
  ask(
    'animalFrequency',
    L('Frequency and continuing contact', 'وتيرة المخالطة واستمرارها'),
    L('How often, and is the contact still happening?', 'كم مرّة؟ وللحين تخالطه؟'),
    L(
      'Frequency and continuation of animal contact were described as {}.',
      'وتيرة مخالطة الحيوان واستمرارها بحسب الإفادة {}.',
    ),
    { field: free, when: is('animalRepeated') },
  ),
  ask(
    'animalState',
    L('Animal health and vaccination', 'حالة الحيوان وتطعيمه'),
    L(
      'How was the animal behaving, and what do you know about its health or vaccinations?',
      'كيف كان يتصرّف الحيوان؟ ووش تعرف عن صحّته أو تطعيماته؟',
    ),
    L(
      'The animal’s behaviour, health or vaccination history was described as {}.',
      'ما ذُكر عن سلوك الحيوان وصحّته أو تطعيماته {}.',
    ),
    { ...contact, field: free },
  ),
  ask(
    'animalChanges',
    L('Changes at or near the injury', 'تغيّرات في موضع الإصابة أو قربه'),
    L(
      'Have you noticed changes at the site or swelling nearby? If so, what changed and when?',
      'لاحظت تغيّر مكان الإصابة أو تورّم قريب منها؟ إذا فيه، وش تغيّر ومتى؟',
    ),
    L(
      'The account of changes at or near the possible injury was {}.',
      'ما ذُكر عن تغيّرات في موضع الإصابة المحتملة أو قربه {}.',
    ),
    injury,
  ),
  ask(
    'animalBatDetail',
    L('Circumstances of bat contact', 'ظروف ملامسة الخفّاش'),
    L(
      'What do you remember about how and where the bat may have touched you?',
      'وش تتذكّر عن كيف ووين ممكن يكون الخفّاش لامسك؟',
    ),
    L('Possible bat contact was described as {}.', 'تفاصيل ملامسة الخفّاش المحتملة {}.'),
    { field: free, when: possible('animalBat') },
  ),
  ask(
    'animalAssessment',
    L('Previous assessment of possible exposure', 'تقييم سابق للتعرّض المحتمل'),
    L(
      'Have you already had a medical assessment for this possible exposure?',
      'سبق صار لك تقييم طبّي بخصوص هالتعرّض المحتمل؟',
    ),
    L('previous assessment of the possible animal exposure', 'تقييم سابق للتعرّض المحتمل للحيوان'),
    route,
  ),
  ask(
    'animalCare',
    L('Care and follow-up after contact', 'الرعاية والمتابعة بعد المخالطة'),
    L(
      'When was that assessment? What care, injections or follow-up did you have, if any?',
      'متى كان التقييم؟ ووش تلقّيت من رعاية أو إبر أو متابعة، إن وُجدت؟',
    ),
    L(
      'The timing and care reported after animal contact were {}.',
      'توقيت الرعاية بعد مخالطة الحيوان وتفاصيلها حسب الإفادة {}.',
    ),
    { field: free, when: is('animalAssessment') },
  ),
  ask(
    'animalPriorVaccine',
    L('Personal vaccination before contact', 'تطعيم الشخص قبل المخالطة'),
    L(
      'What vaccinations, if any, had you received before this contact for rabies or tetanus, and when?',
      'قبل هالمخالطة، وش أخذت من تطعيمات ضد داء الكَلَب أو الكزاز، إن وُجدت؟ ومتى؟',
    ),
    L(
      'Personal vaccination history for rabies or tetanus before contact was recalled as {}.',
      'تاريخ تطعيم الشخص ضد داء الكَلَب أو الكزاز قبل المخالطة حسب الذاكرة {}.',
    ),
    { ...route, field: free, ref: 'vaccineRecord' },
  ),
]
