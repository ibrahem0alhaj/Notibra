import { L, type Lang, type Priority } from '../domain/model'
export type Languages = { ui: Lang; patient: Lang; report: Lang }
export const defaults: Languages = { ui: 'en', patient: 'ar', report: 'en' }
export const direction = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr')
export const labels = {
  chief: L('Chief complaint', 'الشكوى الرئيسية'),
  interview: L('Interview', 'المقابلة'),
  review: L('Review', 'المراجعة'),
  presentation: L('Presentation', 'العرض'),
  languages: L('Languages', 'اللغات'),
  ui: L('Interface', 'الواجهة'),
  patient: L('Patient questions', 'أسئلة المريض'),
  report: L('Consultant presentation', 'عرض الحالة للاستشاري'),
  clear: L('Clear session', 'مسح الجلسة'),
  practice: L('Fictional practice only', 'تدريب افتراضي فقط'),
  unreviewed: L('Educational draft · No clinical approval', 'مسودة تعليمية دون اعتماد سريري'),
  sources: L('Clinical references', 'المراجع السريرية'),
  search: L('Find a question', 'البحث عن سؤال'),
  guide: L('Interview guide', 'دليل المقابلة'),
  live: L('Live summary', 'ملخص مباشر'),
  missing: L('Needs clarification', 'بحاجة إلى توضيح'),
  coverage: L('Documentation', 'التوثيق'),
  safety: L('Safety review', 'مراجعة علامات الخطر'),
  supervisor: L(
    'Review with the supervising clinician now. Check for any immediate danger.',
    'راجع الحالة مع الطبيب المشرف الآن وتحقّق من أي خطر فوري.',
  ),
  escalate: L(
    'Involve a supervising clinician or local emergency team immediately. Do not wait to finish.',
    'أشرك الطبيب المشرف أو فريق الطوارئ المحلي فورًا. لا تنتظر إكمال الأسئلة.',
  ),
  incomplete: L('Coverage cannot exclude serious illness.', 'اكتمال التوثيق لا يستبعد مرضًا خطيرًا.'),
  inactive: L('Inactive answers', 'الإجابات غير النشطة'),
  confirm: L('Confirm again', 'تأكيد مجددًا'),
  sections: L('History sections', 'أقسام القصة'),
  privacy: L('In memory only', 'في الذاكرة فقط'),
  loss: L(
    'Reloading or closing clears this case. Never enter real patient details.',
    'تُمسح الحالة عند التحديث أو الإغلاق. لا تدخل بيانات مرضى حقيقيين.',
  ),
  start: L('Select a complaint', 'اختر الشكوى'),
  next: L('Next section', 'القسم التالي'),
  source: L('Supporting answers', 'الإجابات الداعمة'),
  original: L('Original wording', 'النص الأصلي'),
  conflict: L('Conflicting answers · clarify before reporting', 'إجابات متعارضة · وضّحها قبل العرض'),
  shared: L('Shared history', 'قصة مشتركة'),
  episodes: L('Complaints', 'الشكاوى'),
  add: L('Add complaint', 'إضافة شكوى'),
  seen: L('Seen only · no clearance', 'تم الاطلاع فقط · لا يعني انتفاء الخطر'),
  sourceLabel: L('Source', 'المصدر'),
  reviewSources: L('Review accounts', 'مراجعة الإفادات'),
  split: L('Split episode', 'فصل نوبة'),
  merge: L('Merge episodes', 'دمج نوبتين'),
  custom: L('Unclassified complaint', 'شكوى غير مصنفة'),
  unsupported: L(
    'General history only. No dedicated pathway or warning checks.',
    'تاريخ عام فقط. لا يوجد مسار متخصص أو تنبيهات لهذه الشكوى.',
  ),
}
export const ranks: Record<Priority, ReturnType<typeof L>> = {
  critical: L('Critical', 'حرج'),
  important: L('Important', 'مهم'),
  optional: L('Optional', 'اختياري'),
}
