import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'contactPattern', 'critical', 'contactHistory')
const ask = group('contacts', 'contactPattern', 'important', 'contactHistory')
const reported = { when: is('contactEpisode') }
const detail = { ...reported, field: free }

export const contactChecks = [
  check(
    'contactEpisode',
    L('Contact with possible infection', 'مخالطة شخص قد تكون لديه عدوى'),
    L(
      'During this period, did you spend time with anyone who was ill or was said to have an infection? No names, please.',
      'خلال هالفترة، جلست مع أحد كان تعبان أو قيل لك إن عنده عدوى؟ بدون أسماء.',
    ),
    L(
      'spending time with someone unwell or reported to have an infection',
      'مخالطة شخص مريض أو ذُكر أن لديه عدوى',
    ),
  ),
  check(
    'contactTB',
    L(
      'Reported contact with active lung TB · private',
      'مخالطة شخص ذُكر أن لديه سلًّا رئويًا نشطًا · على انفراد',
    ),
    L(
      'If comfortable answering privately, were you told that someone you spent time with during this period had active tuberculosis of the lungs? No names, please.',
      'على انفراد وإذا يناسبك، قالوا لك إن أحد جلست معه في هالفترة كان عنده سلّ رئوي نشط؟ ما نحتاج أسماء.',
    ),
    L(
      'contact with someone reported to have active pulmonary tuberculosis',
      'مخالطة شخص ذُكر أن لديه سلًّا رئويًا نشطًا',
    ),
    { ref: 'pulmonaryContact' },
  ),
  check(
    'contactCough',
    L('Cough now', 'سعال حالي'),
    L('Do you have a cough at the moment?', 'عندك كحّة حاليًا؟'),
    L('a current cough', 'سعال حالي'),
    { ref: 'pulmonaryContact', priority: 'important' },
  ),
  check(
    'contactCoughCourse',
    L('Cough onset and course', 'بداية السعال ومساره'),
    L(
      'When did your cough start? Has it changed and what other symptoms have you noticed?',
      'متى بدأت الكحّة عندك؟ تغيّرت؟ ووش لاحظت معها من أعراض؟',
    ),
    L(
      'The onset, course and associated symptoms of cough were described as {}.',
      'بداية السعال ومساره والأعراض المصاحبة بحسب الإفادة {}.',
    ),
    { ref: 'pulmonaryContact', priority: 'important', field: free, when: is('contactCough') },
  ),
]

export const contactHistory = [
  ask(
    'contactAccount',
    L('What was noticed or reported', 'ما لوحظ أو نُقل عن المخالطة'),
    L(
      'Without identifying anyone, what symptoms did you notice in the other person and what were you told about the illness?',
      'بدون تفاصيل تعرّف بالشخص، وش الأعراض اللي لاحظتها عليه؟ ووش قالوا لك عن مرضه؟',
    ),
    L('The account of the other person’s illness was {}.', 'ما ذُكر عن مرض الشخص الآخر {}.'),
    { field: free, when: possible('contactEpisode') },
  ),
  ask(
    'contactSetting',
    L('Setting of contact', 'مكان المخالطة'),
    L(
      'Where did you spend time together? Please choose the main setting without giving names or addresses.',
      'وين كنتوا تجتمعون غالبًا؟ اختر نوع المكان بدون أسماء أو عناوين.',
    ),
    L('The main setting for contact was {}.', 'المكان الرئيسي للمخالطة بحسب الإفادة {}.'),
    {
      ...reported,
      field: choice({
        home: L('a shared home', 'مسكن مشترك'),
        work: L('work or study', 'مكان العمل أو الدراسة'),
        care: L('a care setting', 'مكان تقديم الرعاية'),
        social: L('a social gathering', 'تجمّع اجتماعي'),
        other: L('another setting', 'مكان آخر'),
      }),
    },
  ),
  ask(
    'contactHome',
    L('Space shared at home', 'الأماكن المشتركة في السكن'),
    L(
      'Which rooms did you share, including sleeping areas, and for how long?',
      'وش الغرف اللي تشاركتوها، بما فيها غرف النوم؟ وكم كانت المدّة؟',
    ),
    L('Shared areas at home were described as {}.', 'الأماكن المشتركة في المسكن بحسب الإفادة {}.'),
    { field: free, when: is('contactSetting', 'home') },
  ),
  ask(
    'contactWork',
    L('Shared work or study space', 'مكان العمل أو الدراسة المشترك'),
    L(
      'What activities did you share, and how often were you in the same room?',
      'وش الأنشطة اللي سويتوها مع بعض وكم مرّة كنتوا بنفس الغرفة؟',
    ),
    L(
      'Shared work or study activities were described as {}.',
      'أنشطة العمل أو الدراسة المشتركة بحسب الإفادة {}.',
    ),
    { field: free, when: is('contactSetting', 'work') },
  ),
  ask(
    'contactSettingDetail',
    L('Other setting', 'مكان آخر'),
    L(
      'What kind of place was it? Please leave out names and addresses.',
      'وش نوع المكان؟ بدون أسماء أو عناوين.',
    ),
    L('The setting was described as {}.', 'وصف مكان المخالطة بحسب الإفادة {}.'),
    { field: free, when: is('contactSetting', 'other') },
  ),
  ask(
    'contactDates',
    L('First and most recent contact', 'أول مخالطة وآخرها'),
    L(
      'When did you first and last spend time together? How did those dates relate to the other person’s illness?',
      'متى أول وآخر مرّة جلستوا مع بعض؟ ومتى كان مرض الشخص الثاني بالنسبة لها؟',
    ),
    L(
      'The timing of contact relative to the other person’s illness was {}.',
      'توقيت المخالطة بالنسبة لمرض الشخص الآخر بحسب الإفادة {}.',
    ),
    detail,
  ),
  ask(
    'contactRepeated',
    L('Repeated contact', 'تكرار المخالطة'),
    L('Did you spend time together on more than one occasion?', 'جلستوا مع بعض أكثر من مرّة؟'),
    L('repeated contact', 'تكرّر المخالطة'),
    reported,
  ),
  ask(
    'contactFrequency',
    L('Frequency of contact', 'وتيرة المخالطة'),
    L('How often did you meet, and over what period?', 'كم مرّة كنتوا تلتقون وخلال أي فترة؟'),
    L(
      'The frequency and period of contact were described as {}.',
      'وتيرة المخالطة وفترتها بحسب الإفادة {}.',
    ),
    { field: free, when: is('contactRepeated') },
  ),
  ask(
    'contactOngoing',
    L('Continuing contact', 'استمرار المخالطة'),
    L('Are you still spending time together?', 'للحين تجتمعون مع بعض؟'),
    L('ongoing contact', 'استمرار المخالطة'),
    reported,
  ),
  ask(
    'contactProximity',
    L('Closeness and time together', 'القرب ومدّة المخالطة'),
    L(
      'How close were you, for how long at a time, and were you indoors or outdoors?',
      'وش كانت المسافة بينكم وكم تجلسون مع بعض كل مرّة؟ كنتوا داخل مكان مغلق أو في الهواء الطلق؟',
    ),
    L(
      'Proximity, duration and surroundings were described as {}.',
      'المسافة ومدّة المخالطة والظروف المحيطة بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'transmissionRoutes' },
  ),
  ask(
    'contactCare',
    L('Direct care', 'تقديم رعاية مباشرة'),
    L(
      'Did you personally help care for the other person during the illness?',
      'اعتنيت بالشخص بنفسك وقت مرضه؟',
    ),
    L(
      'providing direct care during the other person’s illness',
      'تقديم رعاية مباشرة للشخص الآخر أثناء مرضه',
    ),
    reported,
  ),
  ask(
    'contactCareDetail',
    L('Care activities and protection', 'أنشطة الرعاية ووسائل الحماية'),
    L(
      'What help did you give, what contact did that involve and what protection did you use, if any?',
      'وش ساعدته فيه؟ وكيف كانت الملامسة ووش استخدمت من وسائل حماية إن وُجدت؟',
    ),
    L(
      'Care activities and any protection were described as {}.',
      'تفاصيل الرعاية ووسائل الحماية بحسب الإفادة {}.',
    ),
    { field: free, when: is('contactCare'), ref: 'transmissionRoutes' },
  ),
  ask(
    'contactOwnSymptoms',
    L('Your symptoms and timing', 'أعراضك وتوقيتها'),
    L(
      'Did you have any symptoms yourself? If so, when did they start in relation to the contact?',
      'أنت لاحظت على نفسك أي أعراض؟ إذا فيه، متى بدأت بالنسبة للمخالطة؟',
    ),
    L(
      'The personal symptom history relative to contact was {}.',
      'الأعراض الشخصية وتوقيتها بالنسبة للمخالطة بحسب الإفادة {}.',
    ),
    detail,
  ),
  ask(
    'contactCluster',
    L('Similar illness in others', 'مرض مشابه لدى آخرين'),
    L(
      'Have you heard of other people with a similar illness in the same setting?',
      'سمعت عن أشخاص آخرين في نفس المكان عندهم مرض مشابه؟',
    ),
    L(
      'reports of similar illness in others in the same setting',
      'ورود معلومات عن مرض مشابه لدى آخرين في المكان نفسه',
    ),
    { ...reported, ref: 'contactCluster' },
  ),
  ask(
    'contactClusterDetail',
    L('Number and timing of similar illnesses', 'عدد الحالات المتشابهة وتوقيتها'),
    L(
      'About how many, what symptoms and over what time? Please don’t identify anyone.',
      'تقريبًا كم شخص ووش الأعراض وخلال أي فترة؟ بدون معلومات تعرّف بأي أحد.',
    ),
    L(
      'The number, symptoms and timing of similar illnesses were described as {}.',
      'عدد الحالات المتشابهة وأعراضها وتوقيتها بحسب الإفادة {}.',
    ),
    { field: free, when: is('contactCluster'), ref: 'contactCluster' },
  ),
  ask(
    'contactNotification',
    L('Advice about a possible contact', 'إشعار بشأن مخالطة محتملة'),
    L(
      'Did a health team contact you about possible exposure, even if nobody seemed ill?',
      'تواصل معك فريق صحي بخصوص مخالطة محتملة حتى لو ما بان على أحد إنه تعبان؟',
    ),
    L('notification by a health team about possible exposure', 'تلقّي إشعار من فريق صحي بشأن تعرّض محتمل'),
    { ref: 'contactCluster' },
  ),
  ask(
    'contactFollowup',
    L('Assessment and follow-up', 'التقييم والمتابعة'),
    L(
      'When did they contact you and what assessment or follow-up have you had? No personal details, please.',
      'متى تواصلوا معك ووش صار من تقييم أو متابعة؟ بدون بيانات شخصية.',
    ),
    L(
      'The notification and follow-up were recalled as {}.',
      'تفاصيل الإشعار والمتابعة بحسب الإفادة {}.',
    ),
    { field: free, when: is('contactNotification'), ref: 'contactCluster' },
  ),
  ask(
    'contactTBDetail',
    L('Details of the TB report · private', 'تفاصيل ما ذُكر عن السلّ · على انفراد'),
    L(
      'If you wish to answer in private, what were you told about the type of TB, when was the contact and have you been assessed? No names, please.',
      'إذا رغبت تجاوب على انفراد، وش قالوا لك عن نوع السلّ؟ ومتى كانت المخالطة وهل صار لك تقييم؟ بدون أسماء.',
    ),
    L(
      'The account of possible TB contact and assessment was {}.',
      'تفاصيل مخالطة السلّ المحتملة والتقييم بحسب الإفادة {}.',
    ),
    { field: free, when: possible('contactTB'), ref: 'pulmonaryContact' },
  ),
]
