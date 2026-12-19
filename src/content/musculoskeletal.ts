import { musclePaths } from './catalog.ts'
import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is } from './sources.ts'

// These describe the whole episode, even where the presenting symptom is uncertain.
const history = group('function', 'jointPainHistory', 'important', 'backPain')
const text = { field: free }
export const activityHistory = [
  history(
    'mskStart',
    L('First symptoms', 'بداية الأعراض'),
    L('When did you first notice this problem?', 'متى لاحظت هالمشكلة أول مرّة؟'),
    L('The symptoms began {}.', 'بدأت الأعراض {}.'),
    text,
  ),
  history(
    'mskOnset',
    L('Speed and circumstances', 'سرعة البداية وظروفها'),
    L(
      'How quickly did this start? What were you doing at the time?',
      'بدأت المشكلة فجأة أو بالتدريج؟ وش كنت تسوي وقتها؟',
    ),
    L('Onset and circumstances were described as {}.', 'كيفية البداية وظروفها بحسب الإفادة {}.'),
    text,
  ),
  history(
    'mskCourse',
    L('Course over time', 'تطوّر الأعراض'),
    L(
      'Overall, how have these symptoms changed since they started?',
      'بشكل عام، كيف تغيّرت الأعراض من يوم بدأت؟',
    ),
    L('Overall, the symptoms have {}.', 'منذ البداية، {}.'),
    {
      field: choice({
        worse: L('worsened', 'تفاقمت الأعراض'),
        better: L('improved', 'تحسّنت الأعراض'),
        same: L('stayed the same', 'استقرّت الأعراض على حالها'),
        vary: L('fluctuated', 'تفاوتت شدّة الأعراض'),
      }),
    },
  ),
  history(
    'mskBreaks',
    L('Symptom-free intervals', 'فترات بلا أعراض'),
    L(
      'During this episode, have there been breaks when the symptoms went away completely and then returned?',
      'هالمرّة، فيه فترات راحت فيها الأعراض تمامًا ثم رجعت؟',
    ),
    L('symptom-free intervals followed by recurrence', 'فترات خالية من الأعراض أعقبتها عودتها'),
  ),
  history(
    'mskSpells',
    L('Frequency and length of spells', 'تكرار النوبات ومدّتها'),
    L(
      'How often do symptoms return? How long do they last each time?',
      'كل كم ترجع الأعراض؟ وكم تستمرّ كل مرّة؟',
    ),
    L('Frequency and length of spells were described as {}.', 'تكرار النوبات ومدّتها بحسب الإفادة {}.'),
    { ...text, when: is('mskBreaks') },
  ),
  history(
    'mskDay',
    L('Time of day and sleep', 'وقت الأعراض والنوم'),
    L(
      'When in the day is it worst? How has it affected sleep?',
      'أي وقت من اليوم تزيد الأعراض؟ وكيف أثّرت على نومك؟',
    ),
    L(
      'Daily pattern and sleep impact were described as {}.',
      'النمط اليومي وأثر الأعراض في النوم بحسب الإفادة {}.',
    ),
    { ...text, ref: 'jointAssessment' },
  ),
  history(
    'mskWork',
    L('Change in usual activities', 'تغيّر النشاط المعتاد'),
    L(
      'Compared with before, which tasks at home or work are harder now? What help do you need?',
      'مقارنة بأول، وش صار أصعب عليك في البيت أو العمل؟ وفي وش تحتاج مساعدة؟',
    ),
    L(
      'Changes in usual activities and support needs were described as {}.',
      'التغيّر في النشاط المعتاد والحاجة للمساعدة بحسب الإفادة {}.',
    ),
    text,
  ),
  history(
    'mskBefore',
    L('Similar episodes before', 'نوبات سابقة مشابهة'),
    L('Have you had a similar problem before this episode?', 'سبق صارت لك مشكلة تشبه هذي قبل هالمرّة؟'),
    L('a previous similar episode', 'نوبة سابقة مشابهة'),
  ),
  history(
    'mskPrevious',
    L('Previous course', 'مسار النوبات السابقة'),
    L(
      'When did it happen before? How did it compare, and how much did you recover?',
      'متى صارت قبل؟ وش الفرق هالمرّة؟ وكيف كان التحسّن وقتها؟',
    ),
    L(
      'Previous episodes and recovery were described as {}.',
      'النوبات السابقة والتعافي منها بحسب الإفادة {}.',
    ),
    { ...text, when: is('mskBefore') },
  ),
  history(
    'mskCare',
    L('Previous assessment or care', 'تقييم أو رعاية سابقة'),
    L(
      'Have you had any tests or tried anything for this problem?',
      'سبق سويت فحوصات أو جرّبت شي لهالمشكلة؟',
    ),
    L(
      'previous assessment or attempts to relieve these symptoms',
      'تقييم سابق أو محاولات لتخفيف هذه الأعراض',
    ),
    { ref: 'jointAssessment' },
  ),
  history(
    'mskCareDetails',
    L('Reported tests and response', 'الفحوصات والاستجابة بحسب الإفادة'),
    L(
      'What tests or treatments did you have? What were you told and what helped, if anything?',
      'وش الفحوصات أو العلاجات اللي جرّبتها؟ وش قالوا لك؟ وهل فيه شي نفعك؟',
    ),
    L('The account of prior care and response was {}.', 'الرواية عن الرعاية السابقة والاستجابة لها {}.'),
    { ...text, when: is('mskCare'), ref: 'jointAssessment' },
  ),
].map((q) => ({ ...q, also: musclePaths }))
