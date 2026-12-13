import {
  L,
  version,
  type Symptom,
  type Question,
  type Field,
  type Section,
  type Priority,
  type Source,
  type Predicate,
  type Label,
} from '../domain/model.ts'
import { rationale } from './sources.ts'
export const binary: Field = { type: 'binary' },
  free: Field = { type: 'text' }
export const number = (min: number, max: number, en: string, ar: string): Field => ({
  type: 'number',
  min,
  max,
  unit: L(en, ar),
})
export const choice = (options: Record<string, Label>): Field => ({ type: 'choice', options })
type Options = {
  field?: Field
  when?: Predicate
  priority?: Priority
  ref?: Source
  shared?: boolean
  also?: Symptom[]
  relevantTo?: Symptom[]
  witness?: boolean
  observerOnly?: boolean
}
export function group(
  section: Section,
  ref: Source,
  priority: Priority = 'important',
  symptom: Symptom = 'chest',
) {
  return (key: string, label: Label, prompt: Label, report: Label, opt: Options = {}): Question => {
    const source = opt.ref ?? ref,
      rank = opt.priority ?? priority
    const shared =
      opt.shared ??
      ['profile', 'history', 'ice', 'social', 'medicines', 'allergies', 'family', 'risk'].includes(
        section,
      )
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
      symptom: shared ? 'shared' : section === 'other' ? 'other' : symptom,
      also: opt.also,
      relevantTo: opt.relevantTo,
      witness: opt.witness,
      observerOnly: opt.observerOnly,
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
