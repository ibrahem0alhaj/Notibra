import { L } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import { is, possible } from './sources.ts'

const skin = group('skin', 'bruiseHistory', 'important', 'easyBruising')
const detail = { field: free }
const easy = { when: is('bruiseEasy') }
const reported = { when: { op: 'any' as const, terms: [is('bruiseEasy'), is('newBruises')] } }

export const bruiseHistory = [
  skin(
    'bruiseSites',
    L('Distribution of marks', 'توزّع العلامات'),
    L(
      'Where did you notice the marks, if any? Which side and how widely scattered?',
      'وين لاحظت العلامات إن وجدت؟ بأي جهة وإلى أي حد كانت منتشرة؟',
    ),
    L('Sites of the marks were described as {}.', 'مواضع العلامات بحسب الإفادة {}.'),
    { ...detail, when: possible('bruiseEasy', 'newBruises') },
  ),
  skin(
    'bruiseAppearance',
    L('Appearance and size', 'الشكل والحجم'),
    L(
      'What did the marks look like? About how big was the largest?',
      'وش كان شكل العلامات؟ وأكبر وحدة تقريبًا قدّ إيش؟',
    ),
    L(
      'Appearance and estimated size were described as {}.',
      'شكل العلامات وحجمها التقديري بحسب الإفادة {}.',
    ),
    { ...detail, when: possible('bruiseEasy', 'newBruises') },
  ),
  skin(
    'bruiseCount',
    L('New marks today', 'علامات جديدة اليوم'),
    L(
      'How many new bruises have you noticed today, including none?',
      'كم كدمة جديدة لاحظت اليوم؟ ممكن يكون العدد صفر.',
    ),
    L('The reported number of new bruises today was {}.', 'بلغ عدد الكدمات الجديدة الملحوظة اليوم {}.'),
    { ...reported, field: number(0, 999, 'bruises', 'كدمات') },
  ),
  skin(
    'bruiseCourse',
    L('Change over time', 'التغيّر مع الوقت'),
    L(
      'How have the size, colour and number changed? How long does each mark last?',
      'كيف تغيّر الحجم واللون والعدد؟ وكم تقعد كل علامة؟',
    ),
    L(
      'The evolution and persistence of the marks were described as {}.',
      'تطوّر العلامات ومدّة بقائها بحسب الإفادة {}.',
    ),
    { ...detail, ...reported },
  ),
  skin(
    'bruiseTender',
    L('Pain at the marks', 'ألم في مواضع العلامات'),
    L('Have any of the marks been painful?', 'فيه علامة من هالعلامات كانت توجعك؟'),
    L('pain at the sites of the marks', 'ألم في مواضع العلامات'),
    reported,
  ),
  skin(
    'bruisePain',
    L('Pain and limitation', 'الألم وتأثيره في الحركة'),
    L(
      'Where and how bad was the pain? What became harder to do?',
      'وين كان الألم ووش شدّته؟ وش صار يصعب عليك تسويه؟',
    ),
    L('Pain and any limitations were described as {}.', 'الألم وأي قيود على النشاط بحسب الإفادة {}.'),
    { ...detail, when: is('bruiseTender') },
  ),
  skin(
    'bruiseKnock',
    L('Injury before any mark', 'إصابة سبقت إحدى العلامات'),
    L(
      'Do you recall a knock or injury before any of these bruises, even a slight one?',
      'تذكر إنك اصطدمت بشي أو انصبت قبل أي كدمة منها، حتى لو كان شي بسيط؟',
    ),
    L('a knock or injury before at least one bruise', 'حدوث اصطدام أو إصابة قبل كدمة واحدة على الأقل'),
    reported,
  ),
  skin(
    'bruiseInjury',
    L('Injury and timing', 'الإصابة وتوقيتها'),
    L(
      'In private if you prefer, what happened, where and how long before the mark appeared?',
      'إذا تفضّل نتكلم على انفراد، وش صار ووين؟ وكم مرّ من الوقت لين ظهرت الكدمة؟',
    ),
    L(
      'The injury and interval to bruising were described as {}.',
      'وصف الإصابة والفترة حتى ظهور الكدمة بحسب الإفادة {}.',
    ),
    { ...detail, when: is('bruiseKnock') },
  ),
  skin(
    'bruiseMinor',
    L('Response to minor knocks', 'الكدمات بعد اصطدام بسيط'),
    L(
      'Has even a small knock left a bigger bruise than you would expect?',
      'حتى الاصطدام الخفيف يترك لك كدمة أكبر من اللي تتوقّعها؟',
    ),
    L('disproportionately large bruises after minor knocks', 'كدمات أكبر من المتوقّع بعد اصطدامات بسيطة'),
    { when: is('bruiseKnock') },
  ),
  skin(
    'bruiseFrequency',
    L('Frequency compared with usual', 'التكرار مقارنة بالمعتاد'),
    L(
      'How often have bruises been appearing lately? How does that compare with before?',
      'هالفترة كل كم تطلع لك كدمة؟ وكيف كان الوضع قبل؟',
    ),
    L(
      'Bruising frequency compared with baseline was described as {}.',
      'تكرار الكدمات مقارنة بالمعتاد بحسب الإفادة {}.',
    ),
    { ...detail, ...easy },
  ),
  skin(
    'bruiseBaseline',
    L('Previous tendency', 'الميل السابق للتكدّم'),
    L(
      'Before this episode, when had you noticed easy bruising?',
      'قبل هالمرّة، من متى لاحظت إن الكدمات تطلع لك بسهولة؟',
    ),
    L('Before this episode, {}.', 'قبل هذه النوبة، {}.'),
    {
      ...easy,
      field: choice({
        childhood: L(
          'easy bruising had occurred since childhood',
          'كانت الكدمات تظهر بسهولة منذ الطفولة',
        ),
        later: L('easy bruising had first appeared after childhood', 'بدأت سهولة التكدّم بعد الطفولة'),
        never: L('there was no previous easy bruising', 'لم يسبق حدوث سهولة في التكدّم'),
      }),
    },
  ),
  skin(
    'bruisePast',
    L('Previous bruising', 'كدمات سابقة'),
    L(
      'What was the earlier pattern? What were you told about it, if anything?',
      'كيف كانت تطلع لك الكدمات أول؟ وإذا راجعت بسببها، وش قالوا لك؟',
    ),
    L(
      'Earlier bruising and any prior assessment were described as {}.',
      'الكدمات السابقة وأي تقييم سابق بحسب الإفادة {}.',
    ),
    {
      ...detail,
      when: { op: 'any', terms: [is('bruiseBaseline', 'childhood'), is('bruiseBaseline', 'later')] },
    },
  ),
]
