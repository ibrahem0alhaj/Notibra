import { L } from '../domain/model.ts'
import { group, free, choice, number } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'returnTraveller', 'critical', 'travelHistory')
const trip = group('journey', 'returnTraveller', 'important', 'travelHistory')
const taken = { when: is('tripTaken') }
const detail = { ...taken, field: free }

export const travelChecks = [
  check(
    'tripTaken',
    L('Travel outside the usual area', 'السفر خارج المنطقة المعتادة'),
    L(
      'In the period we’re discussing, did you travel outside your usual area, even within the country?',
      'خلال الفترة اللي نتكلّم عنها، سافرت خارج منطقتك حتى لو داخل البلد؟',
    ),
    L('travel outside the usual area', 'سفر خارج المنطقة المعتادة'),
  ),
  check(
    'tripFever',
    L('Fever during or after travel', 'حمّى أثناء السفر أو بعده'),
    L(
      'Since setting out on this trip, have you felt feverish or been told you had a fever at any point, including now?',
      'من يوم بدأت هالسفرة إلى الآن، حسّيت بحرارة أو قالوا لك إن عندك حمّى في أي وقت؟',
    ),
    L(
      'feverishness or a reported fever during or after travel',
      'شعور بالحمّى أو حمّى مُبلّغ عنها أثناء السفر أو بعده',
    ),
    taken,
  ),
  check(
    'tripFeverCourse',
    L('Fever onset and course', 'بداية الحمّى ومسارها'),
    L(
      'In which region did it begin? How did it change, and when was the last time you had it?',
      'في أي منطقة كنت يوم بدت؟ كيف تغيّرت ومتى آخر مرّة جتك؟',
    ),
    L(
      'The reported setting, onset and course of fever were {}.',
      'مكان بدء الحمّى وتوقيتها ومسارها بحسب الإفادة {}.',
    ),
    { field: free, when: possible('tripFever') },
  ),
]

export const travelHistory = [
  trip(
    'tripRoute',
    L('Regions and stops', 'المناطق ومحطّات التوقّف'),
    L(
      'Which countries or broad regions did you pass through, and in what order? Please leave out addresses.',
      'وش الدول أو المناطق اللي مرّيت فيها وبأي ترتيب؟ بدون عناوين.',
    ),
    L('The route was described as {}.', 'خطّ السير بحسب الإفادة {}.'),
    { field: free, when: possible('tripTaken') },
  ),
  trip(
    'tripDates',
    L('Departure and time at each stop', 'المغادرة ومدّة كل توقّف'),
    L('When did you leave and how long did you spend in each area?', 'متى سافرت وكم جلست في كل منطقة؟'),
    L(
      'Departure and time in each region were described as {}.',
      'توقيت المغادرة ومدّة الإقامة في كل منطقة بحسب الإفادة {}.',
    ),
    detail,
  ),
  trip(
    'tripReturned',
    L('Return from this trip', 'العودة من السفر'),
    L('Have you returned from this trip?', 'رجعت من هالسفرة؟'),
    L('having returned from the trip', 'العودة من السفر'),
    taken,
  ),
  trip(
    'tripReturnDate',
    L('Time of return', 'وقت العودة'),
    L('Roughly when did you get back?', 'تقريبًا متى رجعت؟'),
    L('The reported time of return was {}.', 'وقت العودة بحسب الإفادة {}.'),
    { field: free, when: is('tripReturned') },
  ),
  trip(
    'tripCurrent',
    L('Current leg of the journey', 'المرحلة الحالية من الرحلة'),
    L(
      'Which region are you in and how long have you been there? No addresses, please.',
      'في أي منطقة أنت الحين ومن متى؟ بدون عنوان.',
    ),
    L(
      'The current part of the journey was described as {}.',
      'المرحلة الحالية من الرحلة بحسب الإفادة {}.',
    ),
    { field: free, when: is('tripReturned', false) },
  ),
  trip(
    'tripPurpose',
    L('Purpose of travel', 'الغرض من السفر'),
    L(
      'What was the reason for the trip? Were you visiting friends or family?',
      'وش كان سبب السفرة؟ كنت تزور أهل أو أصدقاء؟',
    ),
    L('The reported purpose of travel was {}.', 'الغرض المذكور من السفر {}.'),
    detail,
  ),
  trip(
    'tripSetting',
    L('Areas visited', 'طبيعة المناطق'),
    L(
      'Did you spend time in towns or cities, rural areas, or both?',
      'قضيت وقتك في مدن، أو في مناطق ريفية، أو في الاثنين؟',
    ),
    L('The trip included {}.', 'شملت الرحلة {}.'),
    {
      ...taken,
      field: choice({
        urban: L('urban areas only', 'مناطق حضرية فقط'),
        rural: L('rural areas only', 'مناطق ريفية فقط'),
        both: L('both urban and rural areas', 'مناطق حضرية وريفية'),
      }),
    },
  ),
  trip(
    'tripNights',
    L('Nights away', 'الليالي خارج المنزل'),
    L(
      'How many nights did you spend away on this trip? A day trip can be zero.',
      'كم ليلة قضيت برّا البيت في هالسفرة؟ إذا رجعت بنفس اليوم ممكن تكون صفر.',
    ),
    L('Nights spent away on this trip — {}.', 'عدد الليالي خارج المنزل في هذه الرحلة {}.'),
    { ...taken, field: number(0, 36500, 'nights', 'ليلة') },
  ),
  trip(
    'tripStay',
    L('Accommodation', 'مكان المبيت'),
    L(
      'What kinds of places did you sleep in and did you share a room? No names, please.',
      'وش نوع الأماكن اللي بتّ فيها؟ وشاركت أحد في الغرفة؟ بدون أسماء.',
    ),
    L(
      'Accommodation and room sharing were described as {}.',
      'تفاصيل المبيت ومشاركة الغرفة بحسب الإفادة {}.',
    ),
    { field: free, when: { op: 'gt', key: 'tripNights', value: 0 } },
  ),
  trip(
    'tripActivities',
    L('Activities on the trip', 'الأنشطة خلال السفر'),
    L(
      'What did you do in each area, including outdoor activities or large gatherings?',
      'وش سويت في كل منطقة، مثل أنشطة في الهواء الطلق أو حضور تجمّعات كبيرة؟',
    ),
    L('Activities during travel were described as {}.', 'الأنشطة أثناء السفر بحسب الإفادة {}.'),
    detail,
  ),
  trip(
    'tripAdvice',
    L('Pre-travel consultation', 'استشارة قبل السفر'),
    L('Did you seek health advice before travelling?', 'استشرت أحد من الطاقم الصحي قبل السفر؟'),
    L('seeking health advice before travelling', 'طلب استشارة صحية قبل السفر'),
    taken,
  ),
  trip(
    'tripPrevention',
    L('Precautions taken', 'الاحتياطات المتّبعة'),
    L(
      'What precautions did you take, if any? If you took medicine to prevent malaria, when did you take it and did you miss any doses?',
      'وش الاحتياطات اللي اتّخذتها إن وُجدت؟ إذا أخذت دواء للوقاية من الملاريا، متى أخذته وهل فاتتك جرعات؟',
    ),
    L('Precautions during travel were described as {}.', 'الاحتياطات المتّبعة للسفر بحسب الإفادة {}.'),
    detail,
  ),
  trip(
    'tripHospital',
    L('Hospital stay during travel', 'التنويم أثناء السفر'),
    L('Were you admitted to a hospital while travelling?', 'تنوّمت في مستشفى وأنت مسافر؟'),
    L('hospital admission during travel', 'دخول المستشفى أثناء السفر'),
    taken,
  ),
  trip(
    'tripCare',
    L('Hospital care and timing', 'الرعاية في المستشفى وتوقيتها'),
    L(
      'When and why were you admitted? What procedures or medicines do you recall? Leave out facility names.',
      'متى تنوّمت وليش؟ وش تتذكّر من إجراءات أو أدوية؟ بدون اسم المستشفى.',
    ),
    L(
      'Hospital care during travel was recalled as {}.',
      'تفاصيل الرعاية في المستشفى أثناء السفر بحسب الإفادة {}.',
    ),
    { field: free, when: possible('tripHospital'), ref: 'infectionCare' },
  ),
  trip(
    'tripIllness',
    L('Other symptoms and travel dates', 'الأعراض الأخرى ومواعيد السفر'),
    L(
      'What other symptoms did you notice, if any? Which began before, during or after travel?',
      'وش الأعراض الثانية اللي لاحظتها إن وُجدت؟ أيّها بدأ قبل السفر أو أثناءه أو بعده؟',
    ),
    L(
      'Other symptoms in relation to the journey were described as {}.',
      'الأعراض الأخرى وتوقيتها بالنسبة للرحلة بحسب الإفادة {}.',
    ),
    detail,
  ),
]
