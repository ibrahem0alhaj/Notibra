export const version = '0.1.0'
export type Lang = 'en' | 'ar'
export type Label = Record<Lang, string>
export const L = (en: string, ar: string): Label => ({ en, ar })
export const sections = {
  profile: L('Patient context', 'بيانات الحالة'),
  urgent: L('Initial assessment', 'التقييم الأولي'),
  effort: L('Exertional pattern', 'العلاقة بالمجهود'),
  pain: L('Pain profile', 'خصائص الألم'),
  associated: L('Associated symptoms', 'الأعراض المصاحبة'),
  other: L('Symptom history', 'تاريخ العرض'),
  risk: L('Risk factors', 'عوامل الخطورة'),
  history: L('Medical history', 'التاريخ الطبي'),
  ice: L('Patient perspective', 'وجهة نظر المريض'),
}
export type Section = keyof typeof sections
export type Priority = 'critical' | 'important' | 'optional'
export type Value = boolean | number | string
export type Status = 'unasked' | 'answered' | 'unknown' | 'unsure' | 'declined' | 'na'
export type Input = { status: 'answered'; value: Value } | { status: Exclude<Status, 'answered'> }
export type Answer = Input & {
  id: string
  key: string
  scope: string
  source: 'patient' | 'student'
  revision: number
  stale: boolean
}
export type Symptom = 'chest' | 'other'
export type Complaint = { id: string; symptom: Symptom; wording: string }
export type Encounter = {
  id: string
  version: string
  revision: number
  complaints: Complaint[]
  facts: Record<string, Answer>
}
export type Predicate =
  | { op: 'eq'; key: string; value: Value }
  | { op: 'gt'; key: string; value: number }
  | { op: 'state'; key: string; value: Status }
  | { op: 'not'; term: Predicate }
  | { op: 'any' | 'all'; terms: Predicate[] }
export type Source = 'acute' | 'stable' | 'pe' | 'msd' | 'nhs' | 'practice'
export type Rule = {
  id: string
  version: string
  when: Predicate
  effect: 'show' | 'alert'
  priority: Priority
  reason: Label
  refs: Source[]
  review: 'draft'
}
export type Field =
  | { type: 'binary' | 'text' }
  | { type: 'number'; min: number; max: number; unit: Label }
  | { type: 'choice'; options: Record<string, Label> }
export type Question = {
  key: string
  section: Section
  scope: 'encounter' | 'complaint'
  symptom: Symptom | 'shared'
  priority: Priority
  label: Label
  prompt: Label
  field: Field
  gate?: Rule
  ref: Source
  review: 'draft'
  version: string
  // A boolean object phrase, or a statement with one value slot
  report: Label
}
export type Statement = {
  id: string
  language: Lang
  kind: 'reported'
  section: Section | 'chief'
  text: string
  sources: string[]
  version: string
  templateVersion: string
}
export type Citation = {
  publisher: string
  title: string
  date: string
  part: string
  url: string
  setting: string
  accessed: string
  rationale: Label
}
