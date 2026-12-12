import {
  L,
  version,
  type Question,
  type Field,
  type Section,
  type Priority,
  type Source,
  type Predicate,
  type Label,
} from '../domain/model.ts'
import { is, rationale } from './sources.ts'
export const chest = {
  id: 'chest',
  label: L('Chest pain', 'ألم الصدر'),
  aliases: [
    'chest pain',
    'chest discomfort',
    'chest tightness',
    'chest pressure',
    'cp',
    'ألم في الصدر',
    'وجع الصدر',
    'ألم الصدر',
    'صدري يعورني',
    'كتمة بالصدر',
    'الم صدري',
  ],
}
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[أآإ]/g, 'ا')
    .replace(/[\u064B-\u065Fـ]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
const aliases = chest.aliases.map(normalize)
export function suggestsChest(input: string) {
  const s = normalize(input)
  return (
    !s ||
    aliases.some(
      (a) => a.startsWith(s) || s.split(' ').some((t) => t.length >= 3 && a.split(' ').includes(t)),
    )
  )
}
const binary: Field = { type: 'binary' },
  free: Field = { type: 'text' }
const number = (min: number, max: number, en: string, ar: string): Field => ({
  type: 'number',
  min,
  max,
  unit: L(en, ar),
})
const choice = (options: Record<string, Label>): Field => ({ type: 'choice', options })
type Options = { field?: Field; when?: Predicate; priority?: Priority; ref?: Source; shared?: boolean }
function group(section: Section, ref: Source, priority: Priority = 'important') {
  return (key: string, label: Label, prompt: Label, report: Label, opt: Options = {}): Question => {
    const source = opt.ref ?? ref,
      rank = opt.priority ?? priority
    const shared = opt.shared ?? ['profile', 'history', 'ice'].includes(section)
    return {
      key,
      label,
      section,
      prompt,
      report,
      ref: source,
      priority: rank,
      version,
      review: 'draft',
      scope: shared ? 'encounter' : 'complaint',
      symptom: shared ? 'shared' : section === 'other' ? 'other' : 'chest',
      field: opt.field ?? binary,
      gate: opt.when
        ? {
            id: 'show.' + key,
            version,
            when: opt.when,
            effect: 'show',
            priority: rank,
            reason: rationale(source),
            refs: [source],
            review: 'draft',
          }
        : undefined,
    }
  }
}
const context = group('profile', 'practice'),
  first = group('urgent', 'acute', 'critical'),
  exert = group('effort', 'stable'),
  pain = group('pain', 'msd'),
  assoc = group('associated', 'msd'),
  risk = group('risk', 'stable'),
  history = group('history', 'practice'),
  ice = group('ice', 'practice', 'optional'),
  other = group('other', 'practice')
const exercise = is('exertion')
const critical = { priority: 'critical', ref: 'acute' } as const
const severity = number(0, 10, '/ 10', 'من ١٠')
export const questions: Question[] = [
  context(
    'age',
    L('Age', 'العمر'),
    L('How old are you?', 'كم عمرك؟'),
    L('The patient is {} years old.', 'العمر {} سنة.'),
    { field: number(18, 120, 'years', 'سنة') },
  ),
  context(
    'sex',
    L('Reported sex', 'الجنس المُبلّغ عنه'),
    L('What sex should I record?', 'ما الجنس الذي تفضّل تسجيله؟'),
    L('Reported sex is {}.', 'الجنس المُبلّغ عنه هو {}.'),
    { field: choice({ female: L('female', 'أنثى'), male: L('male', 'ذكر') }) },
  ),
  context(
    'occupation',
    L('Occupation', 'المهنة'),
    L('What kind of work do you do?', 'وش طبيعة عملك؟'),
    L('Reported occupation: {}.', 'المهنة المذكورة: {}.'),
    { field: free, priority: 'optional' },
  ),
  first(
    'now',
    L('Current chest pain', 'ألم الصدر الحالي'),
    L('Are you having chest pain right now?', 'هل تحس بألم في صدرك الآن؟'),
    L('ongoing chest pain', 'ألم في الصدر حاليًا'),
  ),
  first(
    'last',
    L('Last episode', 'آخر نوبة'),
    L('When was the last episode?', 'متى كانت آخر مرة حسّيت فيها بالألم؟'),
    L('The last episode was {}.', 'كانت آخر نوبة {}.'),
    { field: free, when: is('now', false) },
  ),
  first(
    'prolonged',
    L('Prolonged pain', 'استمرار الألم'),
    L('Has an episode lasted more than 15 minutes?', 'هل استمر الألم أكثر من ربع ساعة في أي مرة؟'),
    L('pain lasting over 15 minutes', 'استمرار الألم أكثر من ١٥ دقيقة'),
  ),
  first(
    'radiation',
    L('Pain radiation', 'انتشار الألم'),
    L(
      'Does it spread to either arm, your neck, jaw, back or upper abdomen?',
      'هل ينتقل الألم لأي من الذراعين أو الرقبة أو الفك أو الظهر أو أعلى البطن؟',
    ),
    L(
      'pain spreading to the arm, neck, jaw, back or upper abdomen',
      'انتشار الألم إلى الذراع أو الرقبة أو الفك أو الظهر أو أعلى البطن',
    ),
    { ref: 'nhs' },
  ),
  first(
    'whereTo',
    L('Site of radiation', 'موضع انتشار الألم'),
    L('Where exactly does the pain travel?', 'لوين يوصل الألم بالضبط؟'),
    L('The pain radiates to {}.', 'يمتد الألم إلى {}.'),
    { field: free, when: is('radiation'), priority: 'important' },
  ),
  first(
    'breath',
    L('Breathlessness', 'ضيق النفس'),
    L('Do you feel short of breath with the pain?', 'هل يجيك ضيق نفس مع الألم؟'),
    L('associated breathlessness', 'ضيق نفس مع الألم'),
  ),
  first(
    'breathRest',
    L('Dyspnoea at rest', 'ضيق النفس في الراحة'),
    L('Are you breathless even at rest?', 'هل يضيق نفسك حتى وأنت مرتاح؟'),
    L('breathlessness at rest', 'ضيق النفس أثناء الراحة'),
    { when: is('breath'), ref: 'msd' },
  ),
  first(
    'sweat',
    L('Marked sweating', 'التعرق الشديد'),
    L('Do you sweat heavily with the pain?', 'هل تتعرّق كثير مع الألم؟'),
    L('marked sweating with pain', 'تعرق شديد مع الألم'),
  ),
  first(
    'syncope',
    L('Loss of consciousness', 'فقدان الوعي'),
    L('Have you passed out with the pain?', 'هل فقدت الوعي مع الألم؟'),
    L('associated syncope', 'إغماء مع الألم'),
    { ref: 'msd' },
  ),
  exert(
    'exertion',
    L('Exertional pain', 'الألم مع المجهود'),
    L('Does physical activity bring on the pain?', 'هل يجيك الألم مع المجهود، مثل المشي أو طلوع الدرج؟'),
    L('chest pain brought on by exertion', 'ألم الصدر عند بذل مجهود'),
  ),
  exert(
    'lessEffort',
    L('Change in threshold', 'تغيّر عتبة المجهود'),
    L('Does it now take less effort to bring on the pain?', 'صار الألم يجيك مع مجهود أقل من قبل؟'),
    L('pain with less effort than before', 'ظهور الألم مع جهد أقل من السابق'),
    { when: exercise, ...critical },
  ),
  exert(
    'rest',
    L('Relief with rest', 'التحسن بالراحة'),
    L('Does stopping to rest ease the pain?', 'إذا وقفت وارتحت، يخف الألم؟'),
    L('relief of exertional pain with rest', 'تحسن ألم الجهد بالراحة'),
    { when: exercise },
  ),
  exert(
    'restTime',
    L('Time to relief', 'وقت التحسن'),
    L('How many minutes until it eases?', 'بعد كم دقيقة من الراحة يخف؟'),
    L('Rest brings relief after {} min.', 'يخف الألم بعد {} دقيقة من الراحة.'),
    { field: number(0, 1440, 'min', 'دقيقة'), when: is('rest') },
  ),
  exert(
    'walk',
    L('Walking distance', 'مسافة المشي'),
    L('About how far can you walk before it starts?', 'تقريبًا كم متر تقدر تمشي قبل ما يبدأ الألم؟'),
    L('Pain begins after walking approximately {} m.', 'يبدأ الألم بعد المشي مسافة {} متر تقريبًا.'),
    { field: number(0, 100000, 'm', 'متر'), when: exercise },
  ),
  exert(
    'stairs',
    L('Stair climbing', 'صعود الدرج'),
    L('Does climbing stairs bring it on?', 'هل يجيك الألم إذا طلعت الدرج؟'),
    L('pain on climbing stairs', 'الألم عند صعود الدرج'),
    { when: exercise },
  ),
  exert(
    'tolerance',
    L('Baseline exercise tolerance', 'القدرة المعتادة على المجهود'),
    L(
      'What activity could you manage before this started?',
      'قبل ما يبدأ الألم، وش المجهود اللي كنت تقدر تسويه؟',
    ),
    L('Previous activity tolerance: {}.', 'القدرة السابقة على المجهود: {}.'),
    { field: free, when: exercise },
  ),
  exert(
    'length',
    L('Exertional episode duration', 'مدة نوبة الجهد'),
    L('How long does the pain with activity usually last?', 'عادة كم يستمر الألم اللي يجي مع المجهود؟'),
    L('Exertional episodes usually last {}.', 'تستمر نوبات الجهد عادةً {}.'),
    { field: free, when: exercise },
  ),
  exert(
    'atRest',
    L('Pain at rest', 'ألم أثناء الراحة'),
    L('Has it come on while you were resting?', 'هل بدأ الألم وأنت مرتاح؟'),
    L('pain starting at rest', 'بدء الألم أثناء الراحة'),
    { ref: 'acute' },
  ),
  pain(
    'onset',
    L('Symptom onset', 'بداية الأعراض'),
    L('When did this pain first start?', 'متى بدأ الألم أول مرة؟'),
    L('Chest pain first began {}.', 'بدأ ألم الصدر {}.'),
    { field: free },
  ),
  pain(
    'sudden',
    L('Sudden onset', 'بداية مفاجئة'),
    L('Did it start suddenly?', 'هل بدأ الألم فجأة؟'),
    L('sudden onset', 'بداية مفاجئة للألم'),
    { priority: 'critical' },
  ),
  pain(
    'activity',
    L('Circumstances at onset', 'عند بداية الألم'),
    L('What were you doing when it began?', 'وش كنت تسوي لما بدأ الألم؟'),
    L('Activity at onset: {}.', 'النشاط عند البداية: {}.'),
    { field: free },
  ),
  pain(
    'site',
    L('Location', 'المكان'),
    L('Where exactly in your chest is it?', 'وين مكان الألم بالضبط في صدرك؟'),
    L('Pain location: {}.', 'موضع الألم هو {}.'),
    {
      field: choice({
        central: L('centre of the chest', 'منتصف الصدر'),
        left: L('left chest', 'الجانب الأيسر من الصدر'),
        right: L('right chest', 'الجانب الأيمن من الصدر'),
        diffuse: L('diffuse chest pain', 'كامل الصدر'),
      }),
    },
  ),
  pain(
    'quality',
    L('Main character', 'طبيعة الألم'),
    L('What does the pain feel like most?', 'كيف توصف إحساس الألم؟'),
    L('The pain is described as {}.', 'يوصف الألم بأنه {}.'),
    {
      field: choice({
        pressure: L('pressure-like', 'ضاغط'),
        burn: L('burning', 'حارق'),
        sharp: L('sharp', 'حاد'),
        tear: L('tearing', 'ممزّق'),
        ache: L('aching', 'موجع'),
        tight: L('squeezing', 'عاصر'),
      }),
      priority: 'critical',
    },
  ),
  pain(
    'peak',
    L('Peak severity', 'أقصى شدة'),
    L(
      'At its worst, how bad was it from zero to ten?',
      'من صفر إلى عشرة، كم كانت شدة الألم في أسوأ وقت؟',
    ),
    L('Peak severity was {}/10.', 'بلغت أقصى شدة للألم {} من ١٠.'),
    { field: severity },
  ),
  pain(
    'current',
    L('Current severity', 'الشدة الآن'),
    L('How bad is it right now from zero to ten?', 'من صفر إلى عشرة، كم شدة الألم الآن؟'),
    L('Current severity is {}/10.', 'شدة الألم الآن {} من ١٠.'),
    { field: severity, when: is('now') },
  ),
  pain(
    'course',
    L('Time course', 'نمط الألم'),
    L('Does it come and go or stay all the time?', 'هل الألم يروح ويجي أو مستمر؟'),
    L('The pain is {}.', 'الألم {}.'),
    { field: choice({ intermittent: L('intermittent', 'متقطع'), constant: L('constant', 'مستمر') }) },
  ),
  pain(
    'frequency',
    L('Frequency', 'التكرار'),
    L('How often do you get it?', 'كم مرة يتكرر؟'),
    L('Reported frequency: {}.', 'تكرار الألم: {}.'),
    { field: free, when: is('course', 'intermittent') },
  ),
  pain(
    'worse',
    L('Progression', 'تطور الألم'),
    L('Is it getting worse?', 'هل الألم يزيد مع الوقت؟'),
    L('worsening pain', 'تفاقم الألم'),
  ),
  pain(
    'pleuritic',
    L('Pleuritic pain', 'الألم مع التنفس'),
    L('Is it worse when you breathe in deeply?', 'هل يزيد الألم مع النفس العميق؟'),
    L('pain worse on deep inspiration', 'زيادة الألم مع الشهيق العميق'),
  ),
  pain(
    'position',
    L('Positional change', 'تغيير الوضعية'),
    L('Does changing position affect it?', 'إذا غيّرت وضعيتك يتغير الألم؟'),
    L('positional variation', 'تغيّر الألم مع الوضعية'),
  ),
  pain(
    'pressure',
    L('Reproducibility', 'الألم عند الضغط'),
    L('Does pressing there reproduce the same pain?', 'هل الضغط على المكان يسبب نفس الألم؟'),
    L('reproduction of pain on pressure', 'ظهور الألم نفسه عند الضغط'),
  ),
  pain(
    'meals',
    L('Relation to meals', 'العلاقة بالأكل'),
    L('Is there a link with eating?', 'هل تلاحظ علاقة بين الألم والأكل؟'),
    L('a relationship to meals', 'علاقة الألم بالأكل'),
  ),
  pain(
    'relief',
    L('Relieving factors', 'ما يخفف الألم'),
    L('What helps the pain?', 'وش الأشياء الثانية اللي تخفف الألم؟'),
    L('Reported relieving factors: {}.', 'ما يخفف الألم أيضًا: {}.'),
    { field: free },
  ),
  assoc(
    'nausea',
    L('Nausea', 'الغثيان'),
    L('Do you feel sick to your stomach with the pain?', 'هل تحس بغثيان مع الألم؟'),
    L('associated nausea', 'غثيان مع الألم'),
    critical,
  ),
  assoc(
    'vomit',
    L('Vomiting', 'القيء'),
    L('Have you vomited with it?', 'هل تقيأت مع الألم؟'),
    L('associated vomiting', 'قيء مع الألم'),
    critical,
  ),
  assoc(
    'blood',
    L('Haemoptysis', 'نفث الدم'),
    L('Have you coughed up blood?', 'هل طلع دم مع الكحة؟'),
    L('haemoptysis', 'نفث الدم'),
    { priority: 'critical', ref: 'pe' },
  ),
  assoc(
    'palpitations',
    L('Palpitations', 'الخفقان'),
    L('Does your heart race or skip beats?', 'هل تحس بخفقان أو عدم انتظام ضربات قلبك؟'),
    L('palpitations', 'الخفقان'),
  ),
  assoc(
    'cough',
    L('Cough', 'السعال'),
    L('Have you had a cough with this?', 'هل مع الألم كحة؟'),
    L('cough', 'السعال'),
  ),
  assoc(
    'productive',
    L('Sputum production', 'البلغم'),
    L('Do you bring up phlegm?', 'هل يطلع بلغم مع الكحة؟'),
    L('sputum production', 'خروج بلغم'),
    { when: is('cough'), ref: 'practice' },
  ),
  assoc(
    'fever',
    L('Fever', 'الحمى'),
    L('Have you had a fever?', 'هل ارتفعت حرارتك؟'),
    L('fever', 'الحمى'),
  ),
  assoc(
    'swelling',
    L('Leg swelling', 'تورم الساق'),
    L('Have you noticed swelling in either leg?', 'لاحظت تورّم في أي من الساقين؟'),
    L('leg swelling', 'تورم الساق'),
  ),
  assoc(
    'reflux',
    L('Acid regurgitation', 'الارتجاع'),
    L('Do you get sour fluid coming up into your mouth?', 'تحس بشي حامض يرجع لفمك؟'),
    L('acid regurgitation', 'ارتجاع الحمض'),
    { ref: 'nhs' },
  ),
  risk(
    'immobile',
    L('Immobility', 'قلة الحركة'),
    L(
      'Have you recently been unable to move around for more than three days?',
      'هل تعذّر عليك التحرك مؤخرًا لأكثر من ثلاثة أيام؟',
    ),
    L('recent immobilisation for over three days', 'عدم الحركة مؤخرًا لأكثر من ثلاثة أيام'),
    { ref: 'pe' },
  ),
  risk(
    'surgery',
    L('Recent surgery', 'الجراحة مؤخرًا'),
    L('Have you had surgery in the last four weeks?', 'هل أجريت عملية خلال آخر أربعة أسابيع؟'),
    L('surgery in the past four weeks', 'جراحة خلال الأسابيع الأربعة الماضية'),
    { ref: 'pe' },
  ),
  risk(
    'vte',
    L('Previous DVT or PE', 'جلطة وريدية سابقة'),
    L('Have you had a clot in a deep vein or lung before?', 'سبق صارت لك جلطة في وريد عميق أو الرئة؟'),
    L('prior deep vein thrombosis or pulmonary embolism', 'جلطة وريدية عميقة أو رئوية سابقة'),
    { ref: 'pe' },
  ),
  risk(
    'cad',
    L('Coronary disease', 'مرض الشرايين التاجية'),
    L(
      'Have you been diagnosed with coronary artery disease?',
      'سبق قال لك طبيب إن عندك مرض في شرايين القلب التاجية؟',
    ),
    L('known coronary artery disease', 'تشخيص سابق بمرض الشرايين التاجية'),
  ),
  risk(
    'family',
    L('Early family history', 'تاريخ عائلي مبكر'),
    L(
      'Did a close relative develop coronary disease at a young age?',
      'هل أصيب قريب لك بمرض الشرايين التاجية في سن مبكرة؟',
    ),
    L('a family history of early coronary disease', 'تاريخ عائلي مبكر لمرض الشرايين التاجية'),
  ),
  history(
    'diabetes',
    L('Diabetes', 'السكري'),
    L('Have you been diagnosed with diabetes?', 'هل شخّصوا عندك السكري؟'),
    L('diabetes', 'السكري'),
    { ref: 'stable' },
  ),
  history(
    'hypertension',
    L('Hypertension', 'ضغط الدم'),
    L('Have you been diagnosed with high blood pressure?', 'هل شخّصوا عندك ارتفاع ضغط الدم؟'),
    L('hypertension', 'ارتفاع ضغط الدم'),
    { ref: 'stable' },
  ),
  history(
    'lipids',
    L('Dyslipidaemia', 'اضطراب الدهون'),
    L('Have you been told your blood fats are high?', 'قالوا لك إن عندك ارتفاع في دهون الدم؟'),
    L('raised blood lipids', 'ارتفاع دهون الدم'),
    { ref: 'stable' },
  ),
  history(
    'smoke',
    L('Smoking history', 'تاريخ التدخين'),
    L('Have you ever smoked?', 'هل سبق لك التدخين؟'),
    L('a history of smoking', 'تاريخ تدخين'),
    { ref: 'stable' },
  ),
  history(
    'smokingNow',
    L('Current smoking', 'التدخين حاليًا'),
    L('Do you smoke now?', 'هل تدخن حاليًا؟'),
    L('current smoking', 'التدخين حاليًا'),
    { when: is('smoke') },
  ),
  history(
    'conditions',
    L('Other diagnoses', 'أمراض أخرى'),
    L('What other conditions have you been diagnosed with?', 'وش الأمراض الثانية اللي شخّصوها عندك؟'),
    L('Other medical history: {}.', 'التاريخ المرضي الآخر: {}.'),
    { field: free },
  ),
  history(
    'procedures',
    L('Past operations', 'عمليات سابقة'),
    L('What operations have you had?', 'وش العمليات اللي سويتها من قبل؟'),
    L('Reported surgical history: {}.', 'التاريخ الجراحي المذكور: {}.'),
    { field: free },
  ),
  history(
    'meds',
    L('Medication history', 'الأدوية'),
    L('Which medicines or supplements do you take?', 'وش الأدوية أو المكملات اللي تستخدمها؟'),
    L('Reported medication history: {}.', 'الأدوية المذكورة: {}.'),
    { field: free },
  ),
  history(
    'allergy',
    L('Allergies', 'الحساسية'),
    L('Do you have any allergies?', 'هل عندك أي حساسية؟'),
    L('allergies', 'حساسية'),
  ),
  history(
    'reaction',
    L('Allergen and reaction', 'المسبب والتفاعل'),
    L('What caused the reaction and what happened?', 'وش سبب الحساسية ووش صار لك؟'),
    L('Allergy details: {}.', 'تفاصيل الحساسية: {}.'),
    { field: free, when: is('allergy') },
  ),
  history(
    'familyOther',
    L('Other family history', 'أمراض العائلة'),
    L('What other illnesses run in your family?', 'وش الأمراض الثانية المنتشرة في عائلتك؟'),
    L('Other family history: {}.', 'التاريخ العائلي الآخر: {}.'),
    { field: free },
  ),
  history(
    'home',
    L('Social support', 'الدعم الاجتماعي'),
    L('What support do you have at home?', 'مين يساعدك في البيت؟'),
    L('Home support: {}.', 'الدعم المنزلي: {}.'),
    { field: free, priority: 'optional' },
  ),
  ice(
    'impact',
    L('Functional impact', 'الأثر الوظيفي'),
    L('How does this affect daily life?', 'كيف أثّر هذا على يومك؟'),
    L('Impact on daily life: {}.', 'الأثر على الحياة اليومية: {}.'),
    { field: free },
  ),
  ice(
    'idea',
    L('Ideas', 'الأفكار'),
    L('What do you think might be happening?', 'وش تتوقع السبب؟'),
    L('The patient’s perspective: {}.', 'تصوّر المريض: {}.'),
    { field: free },
  ),
  ice(
    'concern',
    L('Concerns', 'المخاوف'),
    L('What worries you most?', 'وش أكثر شيء يقلقك؟'),
    L('The main concern is {}.', 'أبرز ما يثير القلق: {}.'),
    { field: free },
  ),
  ice(
    'expect',
    L('Expectations', 'التوقعات'),
    L('What do you hope for today?', 'وش تتمنى من زيارة اليوم؟'),
    L('Expectations: {}.', 'التوقعات: {}.'),
    { field: free },
  ),
  other(
    'otherStart',
    L('Onset', 'بداية العرض'),
    L('When did this begin?', 'متى بدأت المشكلة؟'),
    L('The symptom began {}.', 'بدأ العرض {}.'),
    { field: free },
  ),
  other(
    'otherCourse',
    L('Progression', 'تطور العرض'),
    L('How has the symptom changed?', 'كيف تغيرت المشكلة؟'),
    L('Reported course: {}.', 'تطور العرض: {}.'),
    { field: free },
  ),
  other(
    'otherWith',
    L('Accompanying symptoms', 'الأعراض المصاحبة'),
    L('What else have you noticed?', 'وش لاحظت أيضًا؟'),
    L('Other symptoms reported: {}.', 'الأعراض الأخرى المذكورة: {}.'),
    { field: free },
  ),
]
export const byKey = new Map(questions.map((q) => [q.key, q]))
