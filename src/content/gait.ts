import { L, type Predicate } from '../domain/model.ts'
import { free, group, number } from './builder.ts'
import { is, reportedFall } from './sources.ts'

const check = group('urgent', 'neuroTiming', 'critical', 'gaitDisturbance')
const walk = group('during', 'movementTypes', 'important', 'gaitDisturbance')
const fall = group('function', 'fallHistory', 'important', 'gaitDisturbance')
const related = group('associated', 'neuroSensation', 'important', 'gaitDisturbance')
const changed = { when: is('gaitChange') }
const detail = { ...changed, field: free }
const countUncertain: Predicate = {
  op: 'any',
  terms: [
    { op: 'state', key: 'gaitFallCount', value: 'unknown' },
    { op: 'state', key: 'gaitFallCount', value: 'unsure' },
  ],
}
const afterFall = { when: reportedFall, field: free }

// Do not gate acute symptoms or injury evidence on walking ability or a remembered fall count.
export const gaitChecks = [
  check(
    'gaitSudden',
    L('Sudden walking or balance change', 'تغيّر مفاجئ في المشي أو التوازن'),
    L(
      'Did your walking or balance change suddenly, even if only for a short time? Please stay where you are. You don’t need to show me.',
      'تغيّر مشيك أو توازنك فجأة ولو لفترة قصيرة؟ خلك مكانك، ما يحتاج تورّيني.',
    ),
    L('a sudden change in walking or balance', 'تغيّر مفاجئ في المشي أو التوازن'),
  ),
  check(
    'gaitUnable',
    L('New inability to stand or walk', 'عجز جديد عن الوقوف أو المشي'),
    L(
      'Have you lost the ability to stand or walk even with your usual support this time? Please don’t try now.',
      'هالمرّة صرت ما تقدر توقف أو تمشي حتى مع المساعدة المعتادة؟ لا تحاول الحين.',
    ),
    L(
      'a new inability to stand or walk even with usual support',
      'عجز جديد عن الوقوف أو المشي حتى مع المساعدة المعتادة',
    ),
    { ref: 'fallHistory' },
  ),
  check(
    'gaitRapid',
    L('Rapid deterioration in walking', 'تدهور المشي بسرعة'),
    L(
      'Has walking or keeping your balance been getting worse quickly?',
      'قدرتك على المشي أو حفظ توازنك قاعدة تسوء بسرعة؟',
    ),
    L('rapid deterioration in walking or balance', 'تدهور سريع في المشي أو التوازن'),
    { ref: 'muscleProgression' },
  ),
  check(
    'gaitFallHead',
    L('Recent fall with head impact', 'ارتطام الرأس في سقوط حديث'),
    L(
      'Did you hit your head in a recent fall, even without a visible injury?',
      'طحت مؤخرًا وضربت راسك حتى لو ما بان عليك جرح؟',
    ),
    L('hitting the head in a recent fall', 'ارتطام الرأس في سقوط حديث'),
    { ref: 'fallTrauma' },
  ),
  check(
    'gaitFallInjury',
    L('Possible serious injury after a fall', 'احتمال إصابة خطيرة بعد السقوط'),
    L(
      'Could a recent fall have caused a serious injury, for example severe pain or being unable to put weight on a leg? No need to try.',
      'ممكن تكون تعرّضت لإصابة قوية بعد طيحة حديثة، مثل ألم شديد أو ما قدرت تحمّل وزنك على رجلك؟ ما يحتاج تجرّب.',
    ),
    L('a possible serious injury after a recent fall', 'احتمال إصابة خطيرة بعد سقوط حديث'),
    { ref: 'fallHistory' },
  ),
  check(
    'gaitFallBlackout',
    L('Blackout around a fall', 'فقدان الوعي قرب وقت السقوط'),
    L(
      'Did you lose consciousness just before, during or after a recent fall, even briefly?',
      'غبت عن الوعي قبل طيحة حديثة مباشرة أو وقتها أو بعدها ولو للحظات؟',
    ),
    L('loss of consciousness around a recent fall', 'فقدان الوعي قرب وقت سقوط حديث'),
    { ref: 'fallAwareness' },
  ),
  check(
    'gaitChange',
    L('Change from usual walking or balance', 'تغيّر المشي أو التوازن عن المعتاد'),
    L(
      'Have you or others noticed any change in how you walk or keep your balance compared with your usual ability?',
      'لاحظت أنت أو اللي حولك أي تغيّر بطريقة مشيك أو توازنك مقارنة بعادتك؟',
    ),
    L('a change from usual walking or balance', 'تغيّر المشي أو التوازن عن المعتاد'),
    { ref: 'movementTypes' },
  ),
]
export const gaitHistory = [
  walk(
    'gaitBaseline',
    L('Usual mobility before this episode', 'التنقّل المعتاد قبل هذه النوبة'),
    L(
      'Before this episode, how did you usually get around indoors and outside? If you walked, how far could you go?',
      'قبل هالمرّة كيف كنت تتنقّل عادةً داخل البيت وبرّا؟ وإذا كنت تمشي، لأي مسافة؟',
    ),
    L(
      'Usual mobility before this episode was described as {}.',
      'التنقّل المعتاد قبل هذه النوبة بحسب الإفادة {}.',
    ),
    { field: free, ref: 'fallHistory' },
  ),
  walk(
    'gaitSupport',
    L('Usual help or equipment', 'المساعدة أو الوسيلة المعتادة'),
    L(
      'Did you usually use a walking aid, a wheelchair or help from someone before this episode?',
      'قبل هالمرّة كنت عادةً تستخدم وسيلة للمشي أو كرسي متحرّك أو تستعين بأحد؟',
    ),
    L(
      'usual use of a mobility aid or help from another person',
      'الاستعانة عادةً بوسيلة للتنقّل أو بشخص آخر',
    ),
    { ref: 'fallHistory' },
  ),
  walk(
    'gaitSupportDetail',
    L('Type of support and setting', 'نوع المساعدة ومكان استخدامها'),
    L('What help or equipment did you use and when?', 'وش المساعدة أو الوسيلة اللي كنت تستخدمها ومتى؟'),
    L('Usual mobility support was described as {}.', 'المساعدة المعتادة للتنقّل بحسب الإفادة {}.'),
    { ref: 'fallHistory', field: free, when: is('gaitSupport') },
  ),
  walk(
    'gaitCurrent',
    L('Current mobility and help', 'التنقّل والمساعدة حاليًا'),
    L(
      'From what you’ve already noticed, how do you get around now and what help do you need? Please don’t get up.',
      'من اللي لاحظته، كيف تتنقّل الحين ووش تحتاج من مساعدة؟ لا تقوم عشان تورّيني.',
    ),
    L('Current mobility and support were described as {}.', 'التنقّل والمساعدة حاليًا بحسب الإفادة {}.'),
    { field: free, ref: 'fallHistory' },
  ),
  walk(
    'gaitSteps',
    L('Step length, width and pace', 'طول الخطوات وتباعدها وسرعتها'),
    L(
      'What changed in the length, spacing or speed of your steps, or the swing of your arms?',
      'وش لاحظت على طول خطواتك أو المسافة بينها أو سرعتها أو حركة ذراعيك مع المشي؟',
    ),
    L(
      'Step pattern and arm movement were described as {}.',
      'وُصف نمط الخطوات وحركة الذراعين كالتالي {}.',
    ),
    detail,
  ),
  walk(
    'gaitSide',
    L('Difference between sides', 'الفرق بين الجهتين'),
    L(
      'Does one side move differently, for example a foot dragging or a tendency to veer to one side?',
      'فيه جهة تتحرّك بشكل مختلف، مثل جرّ القدم أو الميل لجهة معيّنة؟',
    ),
    L('a difference between sides when walking', 'اختلاف بين الجهتين عند المشي'),
    changed,
  ),
  walk(
    'gaitSideDetail',
    L('Affected side and pattern', 'الجهة المتأثّرة ونمط الحركة'),
    L('Which side and what happens on that side?', 'أي جهة؟ ووش اللي يصير فيها؟'),
    L('The side and walking difference were described as {}.', 'الجهة واختلاف المشي بحسب الإفادة {}.'),
    { field: free, when: is('gaitSide') },
  ),
  walk(
    'gaitStartStop',
    L('Starting or stopping unexpectedly', 'صعوبة البدء أو التوقّف المفاجئ'),
    L(
      'Has it been hard to take the first step or have your feet seemed to get stuck while walking?',
      'صار صعب تبدأ أول خطوة أو تحس إن رجولك تثبت بمكانها فجأة وأنت تمشي؟',
    ),
    L(
      'difficulty starting to walk or feet seeming to stick while walking',
      'صعوبة بدء المشي أو الشعور بثبات القدمين فجأة أثناءه',
    ),
    { ...changed, ref: 'movementHistory' },
  ),
  walk(
    'gaitStartDetail',
    L('Circumstances and duration', 'الظروف والمدة'),
    L(
      'When does this happen, how long does it last and what helps?',
      'متى يصير هالشي وكم يستمر ووش يساعدك؟',
    ),
    L(
      'Difficulty starting or continuing to walk was described as {}.',
      'صعوبة بدء المشي أو مواصلته بحسب الإفادة {}.',
    ),
    { ref: 'movementHistory', field: free, when: is('gaitStartStop') },
  ),
  walk(
    'gaitTurn',
    L('Changing direction', 'تغيير الاتجاه'),
    L(
      'What, if anything, has changed about turning or going through a doorway?',
      'تغيّر عليك شي إذا جيت تلفّ أو تمرّ من باب؟',
    ),
    L(
      'Turning and passing through doorways were described as {}.',
      'الالتفاف والمرور من الأبواب بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'movementFunction' },
  ),
  walk(
    'gaitSurface',
    L('Ground and lighting', 'سطح الأرض والإضاءة'),
    L(
      'How do you manage on uneven ground or in dim light? Have you noticed any change in feeling the ground under your feet?',
      'كيف يكون مشيك على أرض مو مستوية أو إذا الإضاءة ضعيفة؟ تغيّر إحساسك بالأرض تحت رجولك؟',
    ),
    L(
      'Walking conditions and sensation underfoot were described as {}.',
      'ظروف المشي والإحساس بالأرض بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'neuroSensation' },
  ),
  walk(
    'gaitImpact',
    L('Daily activity and confidence', 'النشاط اليومي والثقة بالمشي'),
    L(
      'Which daily activities have changed? Have you stopped going places for fear of falling?',
      'وش تغيّر بنشاطك اليومي؟ صرت تتجنّب أماكن خوفًا من الطيحة؟',
    ),
    L(
      'The effect on activity and confidence was described as {}.',
      'الأثر على النشاط والثقة بالمشي بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'fallHistory' },
  ),
  fall(
    'gaitFallCount',
    L('Falls in the past year', 'عدد مرات السقوط خلال سنة'),
    L(
      'How many times have you fallen in the past 12 months, including any recent fall? Count landing on the ground or a lower surface. Enter zero if none.',
      'كم مرّة طحت على الأرض أو على سطح أوطى خلال آخر ١٢ شهر، بما فيها أي طيحة مؤخرًا؟ إذا ما طحت سجّل صفر.',
    ),
    L(
      'The reported number of falls in the past 12 months was {}.',
      'عدد مرات السقوط المذكور خلال آخر ١٢ شهرًا {}.',
    ),
    { field: number(0, 10000, 'falls', 'مرّات') },
  ),
  fall(
    'gaitFallRecall',
    L('Any fall despite uncertain count', 'حدوث سقوط مع عدم معرفة العدد'),
    L(
      'Even if the number is unclear, do you remember falling at least once in the past 12 months?',
      'حتى لو العدد مو واضح، تتذكّر إنك طحت ولو مرّة خلال آخر ١٢ شهر؟',
    ),
    L('at least one fall in the past 12 months', 'السقوط مرّة على الأقل خلال آخر ١٢ شهرًا'),
    { when: countUncertain },
  ),
  fall(
    'gaitFallWhen',
    L('Most recent fall', 'آخر سقوط'),
    L(
      'When and where was the last fall, and how did that relate to the walking problem? No addresses, please.',
      'متى ووين كانت آخر طيحة؟ وقبل مشكلة المشي أو بعدها؟ بدون عنوان.',
    ),
    L(
      'The timing and setting of the last fall were described as {}.',
      'توقيت آخر سقوط وظروفه بحسب الإفادة {}.',
    ),
    afterFall,
  ),
  fall(
    'gaitFallBefore',
    L('Before the last fall', 'قبل آخر سقوط'),
    L(
      'What were you doing and what did you feel just before falling? Was there a trip, slip or obstacle?',
      'وش كنت تسوي ووش حسّيت قبل الطيحة مباشرة؟ تعثّرت أو زلقت أو كان فيه عائق؟',
    ),
    L(
      'The circumstances before the last fall were described as {}.',
      'ظروف ما قبل آخر سقوط بحسب الإفادة {}.',
    ),
    afterFall,
  ),
  fall(
    'gaitFallAfter',
    L('After the last fall', 'بعد آخر سقوط'),
    L(
      'Were you hurt, how long were you down, how did you get up and what care did you receive?',
      'تأذّيت؟ كم جلست طايح وكيف قمت ووش الرعاية اللي تلقّيتها؟',
    ),
    L(
      'Injury, recovery and care after the last fall were described as {}.',
      'الإصابة والتعافي والرعاية بعد آخر سقوط بحسب الإفادة {}.',
    ),
    afterFall,
  ),
  fall(
    'gaitFallPattern',
    L('Comparison of falls', 'مقارنة مرات السقوط'),
    L(
      'What was similar or different each time and has the frequency changed?',
      'وش اللي تشابه أو اختلف كل مرّة؟ وتغيّر عدد الطيحات مع الوقت؟',
    ),
    L('The pattern across falls was described as {}.', 'نمط تكرار السقوط بحسب الإفادة {}.'),
    { field: free, when: { op: 'gt', key: 'gaitFallCount', value: 1 } },
  ),
  fall(
    'gaitNear',
    L('Near falls', 'مواقف كاد يحدث فيها سقوط'),
    L(
      'Have you nearly fallen but managed to catch yourself or had someone catch you?',
      'صار إنك كنت بتطيح لكن تداركت نفسك أو أحد لحقك؟',
    ),
    L('near falls', 'مواقف كاد يحدث فيها سقوط'),
  ),
  fall(
    'gaitNearDetail',
    L('Near fall circumstances', 'ظروف فقد التوازن دون سقوط'),
    L(
      'How often, in what situations and what stopped you from falling?',
      'كم مرّة وبأي ظروف؟ وش منعك من الطيحة؟',
    ),
    L('Near falls were described as {}.', 'ظروف اقتراب السقوط بحسب الإفادة {}.'),
    { field: free, when: is('gaitNear') },
  ),
  related(
    'gaitDizzy',
    L('Dizziness or faint feeling', 'دوخة أو شعور بقرب الإغماء'),
    L(
      'Have you felt dizzy, felt things moving or felt close to fainting this time?',
      'هالمرّة حسّيت بدوخة أو إن الأشياء تتحرّك أو إنك على وشك يغمى عليك؟',
    ),
    L(
      'dizziness, a sensation of movement or feeling faint this time',
      'دوخة أو إحساس بالحركة أو قرب الإغماء خلال هذه النوبة',
    ),
    { ref: 'fallAwareness' },
  ),
  related(
    'gaitDizzyDetail',
    L('Sensation and position', 'الإحساس والوضعية'),
    L(
      'What did you feel, in what position, and how did it relate to standing or walking?',
      'وش حسّيت وبأي وضعية؟ ووش علاقته بالوقوف أو المشي؟',
    ),
    L(
      'The sensation and its relation to posture were described as {}.',
      'الإحساس وعلاقته بالوضعية بحسب الإفادة {}.',
    ),
    { ref: 'walkingBalance', field: free, when: is('gaitDizzy') },
  ),
  related(
    'gaitPain',
    L('Pain limiting movement', 'ألم يحدّ الحركة'),
    L(
      'Has pain limited your walking? If so, where is it and what brings it on?',
      'فيه ألم يحدّ مشيك؟ إذا فيه وين مكانه ووش يثيره؟',
    ),
    L('The account of pain and walking was {}.', 'ما ذُكر عن الألم والمشي {}.'),
    { ref: 'backHistory', field: free },
  ),
]
