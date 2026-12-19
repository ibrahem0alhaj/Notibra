import { L } from '../domain/model.ts'

export const templateVersion = '17'
export const formats = {
  brief: L('Brief Case Presentation', 'عرض موجز للحالة'),
  standard: L('Standard Consultant Presentation', 'عرض الحالة المعتاد للاستشاري'),
  long: L('Comprehensive Long Case', 'العرض التفصيلي الشامل للحالة'),
  reasoning: L('Clinical Reasoning Summary', 'ملخص الاستدلال السريري'),
}
export type Format = keyof typeof formats
export type FactualFormat = Exclude<Format, 'reasoning'>
export const guidance = {
  brief: L(
    'About 30–60 seconds. Critical findings take priority.',
    'نحو ٣٠–٦٠ ثانية مع إعطاء الأولوية للمعطيات الحرجة.',
  ),
  standard: L(
    'About 2–3 minutes for ward rounds. Critical findings take priority.',
    'نحو دقيقتين إلى ثلاث دقائق للجولة السريرية مع إعطاء الأولوية للمعطيات الحرجة.',
  ),
  long: L('All active, undisputed findings.', 'جميع المعطيات النشطة التي لا تعارض فيها.'),
  reasoning: L(
    'These comparisons neither establish nor exclude a diagnosis. The sources describe selected patterns and cannot estimate individual likelihood. Review safety separately.',
    'لا تثبت المقارنة تشخيصًا ولا تستبعده. تصف المراجع أنماطًا مختارة ولا تقدّر الاحتمال الفردي. راجع علامات الخطر بشكل مستقل.',
  ),
}

// Whole phrases for confirmed structured features only. Keep the original
// time, severity and association qualifiers, including under negation.
export const terminology = new Map([
  ['breath', L('associated dyspnoea', 'ضيق التنفس المصاحب للألم')],
  ['breathRest', L('dyspnoea at rest', 'ضيق التنفس أثناء الراحة')],
  ['dyspNow', L('current dyspnoea', 'ضيق التنفس حاليًا')],
  ['dyspRest', L('current dyspnoea at rest', 'ضيق التنفس حاليًا أثناء الراحة')],
  ['breathEffort', L('exertional dyspnoea', 'ضيق التنفس الجهدي')],
  ['sweat', L('marked diaphoresis with pain', 'تعرّق غزير مع الألم')],
  ['swallowTrouble', L('dysphagia during this episode', 'عسر البلع خلال النوبة')],
  ['swallowPain', L('odynophagia during this episode', 'ألم البلع خلال النوبة')],
  ['vomit', L('associated emesis', 'قيء مصاحب للألم')],
])
