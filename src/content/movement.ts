import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'jointHistory', 'critical', 'restrictedMovement')
const movement = group('joints', 'shoulderMovement', 'important', 'restrictedMovement')
const limited = { when: is('moveLimited') }
const text = { field: free }

export const movementChecks = [
  check(
    'moveAfterInjury',
    L('Coldness or numbness after injury', 'برودة أو خدر بعد إصابة'),
    L(
      'After an injury to this joint, is the hand or foot on that side newly cold or numb now?',
      'بعد إصابة هالمفصل، صارت يدك أو قدمك من نفس الجهة باردة أو مخدّرة الحين بشكل جديد؟',
    ),
    L(
      'new coldness or numbness now in the hand or foot on the side of a joint injury',
      'برودة أو خدر جديد حاليًا في اليد أو القدم من جهة المفصل المصاب',
    ),
    { ref: 'jointInjury' },
  ),
  check(
    'moveLimited',
    L('Less movement than usual', 'نقص الحركة عن المعتاد'),
    L(
      'During this episode, have you been unable to move a joint as far as usual?',
      'هالمرّة، حسّيت إنك ما تقدر تحرّك مفصل لنفس المدى اللي تعوّدت عليه؟',
    ),
    L('restricted joint movement during this episode', 'محدودية حركة مفصل خلال هذه النوبة'),
  ),
]

// Ask about experience outside the interview. Do not elicit a manoeuvre.
export const movementHistory = [
  movement(
    'moveTasks',
    L('Movements affected', 'الحركات المتأثرة'),
    L(
      'Which movements have been difficult, if any? How far could you manage compared with before?',
      'وش الحركات اللي صعبت عليك إن وجدت؟ وإلى وين كنت تقدر تحرّك المفصل مقارنة بأول؟',
    ),
    L(
      'Movement compared with baseline was described as {}.',
      'مدى الحركة مقارنة بالمعتاد بحسب الإفادة {}.',
    ),
    { ...text, when: possible('moveLimited') },
  ),
  movement(
    'moveExtent',
    L('Most restricted point', 'أقصى تقييد للحركة'),
    L(
      'At its worst this time, how much could you move the most affected joint yourself?',
      'يوم كانت الحركة أصعب شي هالمرّة، وش كثر قدرت تحرّك أكثر مفصل تأثّر بنفسك؟',
    ),
    L('At the worst point, {}.', 'عند اشتداد الأعراض، {}.'),
    {
      ...limited,
      field: choice({
        some: L(
          'some movement remained in the most affected joint',
          'أمكن تحريك المفصل الأكثر تأثرًا ضمن جزء من مداه المعتاد',
        ),
        none: L(
          'no movement was possible in the most affected joint',
          'تعذّر تحريك المفصل الأكثر تأثرًا تمامًا',
        ),
      }),
    },
  ),
  movement(
    'moveStill',
    L('Restriction now', 'محدودية الحركة الآن'),
    L('Is the movement still limited now?', 'الحركة للحين محدودة؟'),
    L('persistent restriction of movement now', 'استمرار محدودية الحركة حاليًا'),
    limited,
  ),
  movement(
    'moveReturn',
    L('Return of movement', 'عودة الحركة'),
    L(
      'When did movement return to usual? Has this happened more than once?',
      'متى رجعت الحركة مثل أول؟ وهل تكرّر هالشي؟',
    ),
    L(
      'Recovery of movement and recurrence were described as {}.',
      'عودة الحركة وتكرار الأعراض بحسب الإفادة {}.',
    ),
    { ...text, when: is('moveStill', false) },
  ),
  movement(
    'moveCatch',
    L('Catching or locking', 'تعليق المفصل أو انقفاله'),
    L('Has the joint caught or felt stuck during movement?', 'حسّيت إن المفصل يعلّق أو يقفل وأنت تحرّكه؟'),
    L('catching or locking during movement', 'تعليق المفصل أو انقفاله أثناء الحركة'),
    limited,
  ),
  movement(
    'moveRelease',
    L('Course of locking', 'مسار انقفال المفصل'),
    L(
      'What were you doing when it caught? How long did it last and what happened next?',
      'وش كنت تسوي يوم علّق؟ وكم استمرّ وش صار بعدها؟',
    ),
    L(
      'Circumstances and course of catching were described as {}.',
      'ظروف تعليق المفصل ومساره بحسب الإفادة {}.',
    ),
    { ...text, when: is('moveCatch') },
  ),
  movement(
    'moveWeak',
    L('Perceived weakness', 'الإحساس بالضعف'),
    L(
      'When movement was limited, did you feel you lacked strength?',
      'وقت ما كانت الحركة محدودة، حسّيت إن قوّتك أقل؟',
    ),
    L('a sense of weakness with restricted movement', 'الشعور بضعف مع محدودية الحركة'),
    limited,
  ),
  movement(
    'movePain',
    L('Pain limiting movement', 'تقييد الحركة بسبب الألم'),
    L(
      'Did pain itself limit how far you could move that joint?',
      'الألم نفسه كان يحدّ من مدى حركة هالمفصل؟',
    ),
    L('pain limiting movement in the affected joint', 'ألم يحدّ من مدى حركة المفصل المتأثّر'),
    { when: { op: 'all', terms: [is('moveLimited'), is('jointAche')] } },
  ),
  movement(
    'moveHelp',
    L('Prior help with movement', 'مساعدة سابقة في الحركة'),
    L(
      'Without trying it now, has anyone already helped move that joint during this episode?',
      'بدون ما تجرّب الحين، سبق أحد ساعدك تحرّك هالمفصل هالمرّة؟',
    ),
    L(
      'prior assistance moving the affected joint during this episode',
      'تلقي مساعدة في تحريك المفصل خلال هذه النوبة',
    ),
    limited,
  ),
  movement(
    'moveHelpDetail',
    L('Experience with assistance', 'الحركة مع المساعدة'),
    L(
      'What was different with help, including how far it moved and any discomfort?',
      'وش اختلف مع المساعدة من ناحية مدى الحركة وأي انزعاج حسّيت فيه؟',
    ),
    L('Assisted movement was described as {}.', 'الحركة بمساعدة بحسب الإفادة {}.'),
    { ...text, when: is('moveHelp') },
  ),
  movement(
    'moveRepeat',
    L('Repetitive use', 'تكرار الحركة'),
    L(
      'Before the problem started, were you repeating a particular movement at work, at home or in sport?',
      'قبل ما تبدأ المشكلة، كنت تكرّر حركة معيّنة في الشغل أو البيت أو الرياضة؟',
    ),
    L('repetitive movement before onset', 'تكرار حركة معيّنة قبل بدء الأعراض'),
  ),
  movement(
    'moveLoad',
    L('Activity and timing', 'النشاط وتوقيته'),
    L(
      'Which movement, how often and when compared with the change in function?',
      'أي حركة وكم مرّة؟ ومتى بالنسبة للتغيّر في قدرتك على الحركة؟',
    ),
    L(
      'The repeated activity and timing were described as {}.',
      'النشاط المتكرّر وتوقيته بحسب الإفادة {}.',
    ),
    { ...text, when: is('moveRepeat') },
  ),
]
