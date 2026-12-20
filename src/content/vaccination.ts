import { L } from '../domain/model.ts'
import { choice, free, group, number } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'vaccineRecord', 'critical', 'vaccinationHistory')
const ask = group('vaccines', 'vaccineRecord', 'important', 'vaccinationHistory')
const received = { when: is('vaccineReceived') }
const detail = { ...received, field: free }

export const vaccineChecks = [
  check(
    'vaccineSwellingNow',
    L('Sudden tongue or throat swelling now', 'تورّم مفاجئ في اللسان أو الحلق الآن'),
    L(
      'Is your tongue or throat swollen right now, and did the swelling come on suddenly?',
      'فيه تورّم في لسانك أو حلقك الحين بدأ فجأة؟',
    ),
    L(
      'sudden swelling of the tongue or throat present now',
      'تورّم مفاجئ في اللسان أو الحلق ما زال موجودًا',
    ),
    { ref: 'airwaySwelling' },
  ),
  check(
    'vaccineSevere',
    L('Previous severe allergic reaction after vaccination', 'تفاعل تحسّسي شديد بعد تطعيم سابق'),
    L(
      'Before this visit or dose, had you been told you had a severe allergic reaction after an earlier vaccination?',
      'قبل هالزيارة أو الجرعة، سبق قالوا لك إن صار عندك تحسّس شديد بعد تطعيم سابق؟',
    ),
    L(
      'being told before this visit or dose of a severe allergic reaction after an earlier vaccination',
      'تلقّي إفادة قبل هذه الزيارة أو الجرعة بحدوث تفاعل تحسّسي شديد بعد تطعيم سابق',
    ),
  ),
  check(
    'vaccineSevereDetail',
    L('Previous event and assessment', 'التفاعل السابق وتقييمه'),
    L(
      'Which vaccine was it, how soon did symptoms start, what happened and what care did you receive?',
      'وش كان اللقاح؟ وش صار وكم مرّ وقت قبل ما تبدأ الأعراض؟ ووش الرعاية اللي تلقّيتها؟',
    ),
    L(
      'The account of the earlier event and care was {}.',
      'تفاصيل الحدث السابق والرعاية بحسب الإفادة {}.',
    ),
    { field: free, when: possible('vaccineSevere') },
  ),
  check(
    'vaccineReceived',
    L('Dose in question received', 'تلقّي الجرعة المقصودة'),
    L(
      'Thinking about the particular vaccine dose we’re discussing, did you receive it?',
      'بالنسبة لجرعة اللقاح اللي نتكلّم عنها، أخذتها؟',
    ),
    L('receiving the vaccine dose in question', 'تلقّي جرعة اللقاح المقصودة'),
    { ref: 'vaccineAccount', priority: 'important' },
  ),
]

export const vaccineHistory = [
  ask(
    'vaccineTarget',
    L('Vaccine or disease of interest', 'اللقاح أو المرض المقصود'),
    L(
      'What vaccination are we discussing, or which disease was it meant to protect against?',
      'وش التطعيم اللي نتكلّم عنه، أو من أي مرض كان المفروض يحمي؟',
    ),
    L(
      'The vaccination or target disease under discussion was {}.',
      'التطعيم أو المرض المقصود بحسب الإفادة {}.',
    ),
    { field: free },
  ),
  ask(
    'vaccineRecordAvailable',
    L('Record available', 'توفّر سجلّ التطعيم'),
    L(
      'Do you have a vaccination card or electronic record you can refer to for this dose?',
      'عندك بطاقة تطعيم أو سجلّ إلكتروني تقدر ترجع له بخصوص هالجرعة؟',
    ),
    L('access to a vaccination record for review', 'إمكانية الرجوع إلى سجلّ للتطعيم'),
    { ref: 'vaccineAccount' },
  ),
  ask(
    'vaccineRecordDetail',
    L('What the record says', 'المذكور في السجلّ'),
    L(
      'What does it say about the vaccine, dose and date? Mention any differences from memory. No names, numbers identifying you or images, please.',
      'وش مكتوب عن اللقاح والجرعة والتاريخ؟ فيه شي يختلف عن اللي تتذكّره؟ بدون أسماء أو أرقام تعرّف بك أو صور.',
    ),
    L('The account of the vaccination record was {}.', 'ما نُقل عن سجلّ التطعيم {}.'),
    { field: free, when: is('vaccineRecordAvailable'), ref: 'vaccineAccount' },
  ),
  ask(
    'vaccineMissed',
    L('Reason the dose was not given', 'سبب عدم أخذ الجرعة'),
    L(
      'Was it planned or postponed? What happened, if you’re comfortable sharing?',
      'كانت الجرعة مقرّرة أو تأجّلت؟ إذا يناسبك، وش اللي صار؟',
    ),
    L('The circumstances of not receiving the dose were {}.', 'ظروف عدم تلقّي الجرعة بحسب الإفادة {}.'),
    { field: free, when: is('vaccineReceived', false) },
  ),
  ask(
    'vaccineProduct',
    L('Product recalled', 'اسم اللقاح حسب الذاكرة'),
    L(
      'What name or brand do you remember for the dose you received?',
      'وش اسم اللقاح أو الشركة اللي تتذكّرها للجرعة اللي أخذتها؟',
    ),
    L('The vaccine product recalled was {}.', 'اسم اللقاح حسب الذاكرة {}.'),
    detail,
  ),
  ask(
    'vaccineDate',
    L('Timing of the dose', 'توقيت الجرعة'),
    L(
      'When did you have that dose, even approximately? How did that relate to any travel, exposure or illness?',
      'متى أخذت هالجرعة ولو بالتقريب؟ ومتى كان هذا بالنسبة لأي سفر أو تعرّض أو مرض؟',
    ),
    L('The timing of vaccination was recalled as {}.', 'توقيت التطعيم حسب الذاكرة {}.'),
    detail,
  ),
  ask(
    'vaccineStage',
    L('Place in the series', 'موضع الجرعة في السلسلة'),
    L('How was that dose described to you?', 'وش قالوا لك عن نوع هالجرعة؟'),
    L('The dose was described as {}.', 'وُصفت الجرعة بأنها {}.'),
    {
      ...received,
      field: choice({
        primary: L('part of the initial series', 'ضمن السلسلة الأساسية'),
        booster: L('a booster', 'جرعة معزّزة'),
        other: L('another type of dose', 'جرعة من نوع آخر'),
      }),
    },
  ),
  ask(
    'vaccineStageDetail',
    L('Other dose description', 'وصف الجرعة الأخرى'),
    L('What were you told about that dose?', 'وش اللي قالوه لك عن هالجرعة؟'),
    L('The additional description of the dose was {}.', 'الوصف الإضافي للجرعة {}.'),
    { field: free, when: is('vaccineStage', 'other') },
  ),
  ask(
    'vaccinePrior',
    L('Earlier doses for the same disease', 'الجرعات السابقة للمرض نفسه'),
    L(
      'How many earlier doses for the same disease do you remember, excluding this one? Enter zero if none.',
      'كم جرعة سابقة تتذكّرها لنفس المرض غير هالجرعة؟ إذا ما فيه، سجّل صفر.',
    ),
    L('The number of earlier doses recalled was {}.', 'عدد الجرعات السابقة حسب الذاكرة {}.'),
    { field: number(0, 100, 'doses', 'جرعات') },
  ),
  ask(
    'vaccinePriorDates',
    L('Earlier products and dates', 'اللقاحات السابقة وتواريخها'),
    L(
      'What do you remember about the names and dates of those earlier doses?',
      'وش تتذكّر عن أسماء اللقاحات السابقة وتواريخ الجرعات؟',
    ),
    L('Previous products and dates were recalled as {}.', 'اللقاحات السابقة وتواريخها حسب الذاكرة {}.'),
    { field: free, when: { op: 'gt', key: 'vaccinePrior', value: 0 } },
  ),
  ask(
    'vaccineChanges',
    L('Symptoms after this dose', 'أعراض بعد هذه الجرعة'),
    L(
      'Did you notice any symptoms after this dose, even if you think they were unrelated?',
      'لاحظت أي أعراض بعد هالجرعة حتى لو تحسّ إنها ما لها علاقة فيها؟',
    ),
    L('symptoms after the dose in question', 'ظهور أعراض بعد الجرعة المقصودة'),
    received,
  ),
  ask(
    'vaccineSymptoms',
    L('Symptoms, timing and course', 'الأعراض وتوقيتها ومسارها'),
    L(
      'What happened, how soon after the dose did it start, and is anything still happening?',
      'وش صار؟ وبعد كم من الجرعة بدأ؟ وباقي شي من الأعراض الحين؟',
    ),
    L(
      'Symptoms and their timing in relation to vaccination were described as {}.',
      'الأعراض وتوقيتها بالنسبة للتطعيم بحسب الإفادة {}.',
    ),
    { field: free, when: possible('vaccineChanges') },
  ),
  ask(
    'vaccineCare',
    L('Assessment after this dose', 'التقييم بعد الجرعة'),
    L('Did you seek care for those symptoms?', 'راجعت جهة صحية عشان هالأعراض؟'),
    L('seeking care for symptoms after the dose', 'طلب الرعاية لأعراض ظهرت بعد الجرعة'),
    { when: is('vaccineChanges') },
  ),
  ask(
    'vaccineOutcome',
    L('Care and outcome', 'الرعاية والنتيجة'),
    L(
      'What assessment or care did you have, and how did things change?',
      'وش صار من تقييم أو رعاية وكيف تغيّرت الأعراض؟',
    ),
    L('Care and subsequent changes were described as {}.', 'الرعاية والتغيّرات اللاحقة بحسب الإفادة {}.'),
    { field: free, when: is('vaccineCare') },
  ),
  ask(
    'vaccineFollowup',
    L('Prior advice about further doses', 'توجيهات سابقة بشأن جرعات أخرى'),
    L(
      'What, if anything, were you told about completing the series or returning for another dose?',
      'وش قالوا لك عن إكمال الجرعات أو الرجوع لجرعة ثانية، إن وُجد؟',
    ),
    L(
      'Prior advice about further doses was recalled as {}.',
      'ما ذُكر من توجيهات سابقة بشأن جرعات أخرى {}.',
    ),
    { field: free },
  ),
]
