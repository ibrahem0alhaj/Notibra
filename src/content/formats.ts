import { L } from '../domain/model.ts'

export const templateVersion = '16'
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
    'For teaching only. These comparisons neither establish nor exclude a diagnosis. The sources describe selected patterns and cannot estimate individual likelihood. Review safety separately.',
    'للتعليم فقط. لا تثبت المقارنة تشخيصًا ولا تستبعده. تصف المراجع أنماطًا مختارة ولا تقدّر الاحتمال الفردي. راجع علامات الخطر بشكل مستقل.',
  ),
}
