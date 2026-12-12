import { L, version, type Citation, type Source, type Rule, type Predicate } from '../domain/model.ts'
const accessed = '2026-12-12'
const nice = {
  publisher: 'NICE',
  title: 'Recent-onset chest pain of suspected cardiac origin: assessment and diagnosis (CG95)',
  date: '2016-11-30',
  url: 'https://www.nice.org.uk/guidance/cg95/chapter/Recommendations',
  accessed,
}
export const sources: Record<Exclude<Source, 'practice'>, Citation> = {
  acute: {
    ...nice,
    part: '1.2.1.1–7',
    setting: 'Adults, suspected acute cardiac pain',
    rationale: L(
      'Clarify current pain, timing and associated symptoms early. A serious acute cause may be present.',
      'يلزم توضيح وجود الألم الآن وتوقيته والأعراض المصاحبة مبكراً لاحتمال وجود سبب حاد وخطير.',
    ),
  },
  stable: {
    ...nice,
    part: '1.3.2, 1.3.3.1–4',
    setting: 'Adults, stable chest pain',
    rationale: L(
      'Describe exertion, rest and cardiac risk factors. The pattern alone does not establish a diagnosis.',
      'حدّد علاقة الألم بالجهد والراحة وعوامل الخطورة القلبية. النمط وحده لا يثبت التشخيص.',
    ),
  },
  pe: {
    publisher: 'NICE',
    title: 'Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (NG158)',
    date: '2023-08-02',
    part: '1.1.15, 1.1.17 table 2',
    url: 'https://www.nice.org.uk/guidance/ng158/chapter/Recommendations',
    setting: 'Adults with suspected pulmonary embolism',
    accessed,
    rationale: L(
      'Clarify possible clot-related symptoms and exposures. This is not a score.',
      'استوضح الأعراض وعوامل الخطر المرتبطة بالجلطات دون حساب درجة خطورة.',
    ),
  },
  msd: {
    publisher: 'MSD Manual Professional',
    title: 'Chest Pain',
    date: '2024-08',
    part: 'Some Causes of Chest Pain (thoracic aortic dissection), Evaluation — History, Red flags, Interpretation of findings',
    url: 'https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/chest-pain',
    setting: 'Clinical evaluation of chest pain',
    accessed,
    rationale: L(
      'Define chest pain characteristics and related symptoms. Serious and less serious causes can overlap.',
      'حدّد خصائص الألم وما يصاحبه، فقد تتشابه أعراض الأسباب الخطيرة وغير الخطيرة.',
    ),
  },
  nhs: {
    publisher: 'NHS',
    title: 'Chest pain',
    date: '2023-08-08',
    part: 'Immediate action required',
    url: 'https://www.nhs.uk/symptoms/chest-pain/',
    setting: 'UK public guidance, symptoms only',
    accessed,
    rationale: L(
      'Pain spreading to the arm, neck, jaw, abdomen or back may accompany an acute cardiac event.',
      'قد يصاحب انتشار الألم للذراع أو الرقبة أو الفك أو البطن أو الظهر مشكلة قلبية حادة.',
    ),
  },
}
export function rationale(ref: Source) {
  return ref === 'practice'
    ? L(
        'Document the reported history in the patient’s own context. Unreviewed practice prompt.',
        'وثّق القصة حسب ظروف المريض. سؤال تدريبي غير مُراجَع.',
      )
    : sources[ref].rationale
}
export const is = (key: string, value: boolean | string = true): Predicate => ({ op: 'eq', key, value })
const alert = (id: string, when: Predicate, ref: Source, en: string, ar: string): Rule => ({
  id,
  when,
  refs: [ref],
  version,
  effect: 'alert',
  priority: 'critical',
  review: 'draft',
  reason: L(en, ar),
})
export const alerts = [
  alert(
    'ongoing',
    is('now'),
    'acute',
    'Ongoing chest pain needs prompt assessment for serious causes.',
    'ألم الصدر المستمر يحتاج إلى تقييم عاجل للأسباب الخطيرة.',
  ),
  alert(
    'duration',
    is('prolonged'),
    'acute',
    'An episode over 15 minutes may reflect an acute coronary event.',
    'قد ترتبط النوبة التي تتجاوز ١٥ دقيقة بحدث تاجي حاد.',
  ),
  alert(
    'spread',
    is('radiation'),
    'nhs',
    'This pattern of spread can occur with acute cardiac pain.',
    'قد يظهر هذا الانتشار مع ألم قلبي حاد.',
  ),
  alert(
    'associated',
    { op: 'any', terms: [is('breath'), is('sweat'), is('nausea'), is('vomit')] },
    'acute',
    'These associated symptoms can accompany an acute coronary event.',
    'قد ترافق هذه الأعراض حدثاً تاجياً حاداً.',
  ),
  alert(
    'abrupt',
    { op: 'all', terms: [is('sudden'), is('quality', 'tear')] },
    'msd',
    'Abrupt tearing pain can occur in a serious aortic emergency.',
    'قد يظهر ألم مفاجئ ممزّق في حالات طارئة خطيرة تصيب الشريان الأبهر.',
  ),
  alert(
    'collapse',
    is('syncope'),
    'msd',
    'Loss of consciousness with chest pain may reflect serious cardiovascular compromise.',
    'قد يشير فقدان الوعي مع ألم الصدر إلى مشكلة قلبية وعائية خطيرة.',
  ),
  alert(
    'blood',
    is('blood'),
    'pe',
    'Chest pain with haemoptysis warrants assessment for a possible pulmonary embolism.',
    'يستوجب ألم الصدر مع نفث الدم تقييم احتمال الانصمام الرئوي.',
  ),
  alert(
    'threshold',
    { op: 'all', terms: [is('exertion'), is('lessEffort')] },
    'acute',
    'Pain with less effort suggests a changing pattern. Clarify abrupt worsening or pain at rest urgently.',
    'ظهور الألم مع جهد أقل يدل على تغير النمط. تحقّق فوراً من التدهور المفاجئ أو ألم الراحة.',
  ),
]
