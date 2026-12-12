import { byKey, questions } from '../content/questions.ts'
import { alerts } from '../content/sources.ts'
import {
  version,
  type Answer,
  type Encounter,
  type Complaint,
  type Question,
  type Input,
  type Value,
  type Priority,
  type Symptom,
} from '../domain/model.ts'
import { evaluate, keys, evidence, type Lookup } from './rules.ts'
export function blank(): Encounter {
  return { id: crypto.randomUUID(), revision: 0, facts: {}, version, complaints: [] }
}
export function addComplaint(e: Encounter, symptom: Symptom, wording = ''): Encounter {
  if (wording.length > 200 || (!wording.trim() && symptom === 'other')) throw Error('Invalid complaint')
  return {
    ...e,
    revision: e.revision + 1,
    complaints: [...e.complaints, { id: crypto.randomUUID(), symptom, wording }],
  }
}
export function address(q: Question, c?: Complaint) {
  return (q.scope === 'encounter' ? 'shared' : c?.id) + ':' + q.key
}
export function accepts(q: Question, value: Value) {
  const f = q.field
  switch (f.type) {
    case 'binary':
      return typeof value === 'boolean'
    case 'text':
      return typeof value === 'string' && value.trim() !== '' && value.length <= 200
    case 'number':
      return typeof value === 'number' && Number.isInteger(value) && value >= f.min && value <= f.max
    case 'choice':
      return typeof value === 'string' && Object.hasOwn(f.options, value)
  }
}
export const priority: Record<Priority, number> = { critical: 0, important: 1, optional: 2 }
const dependencies = new Map(questions.map((q) => [q.key, q.gate ? keys(q.gate.when) : []]))
// Definitions are validated in topological order. Build a bounded active projection.
export function project(e: Encounter, c?: Complaint) {
  const active = new Map<string, Answer>()
  const read: Lookup = (k) => active.get(k)
  const visible: Question[] = []
  const stale: Question[] = []
  const raw = (q: Question) => e.facts[address(q, c)] as Answer | undefined
  for (const q of questions) {
    if (q.symptom !== 'shared' && c?.symptom !== q.symptom) continue
    const fact = raw(q)
    if (fact?.stale) stale.push(q)
    if (q.gate && evaluate(q.gate.when, read) !== true) continue
    visible.push(q)
    if (fact && !fact.stale) active.set(q.key, fact)
  }
  return { visible, read, stale, raw }
}
export function record(e: Encounter, c: Complaint | undefined, key: string, input: Input): Encounter {
  const q = byKey.get(key)
  if (!q || (c && !e.complaints.includes(c)) || !project(e, c).visible.includes(q))
    throw Error('Inactive question')
  if (
    input.status === 'answered'
      ? !accepts(q, input.value)
      : !['unknown', 'unsure', 'na', 'unasked', 'declined'].includes(input.status)
  )
    throw Error('Invalid answer')
  const id = address(q, c),
    revision = e.revision + 1
  const old = e.facts[id]
  if (
    old &&
    !old.stale &&
    old.status === input.status &&
    (input.status !== 'answered' || (old.status === 'answered' && old.value === input.value))
  )
    return e
  const facts = {
    ...e.facts,
    [id]: {
      ...input,
      id,
      key,
      revision,
      scope: q.scope === 'encounter' ? e.id : c!.id,
      source: q.section === 'profile' ? 'student' : 'patient',
      stale: false,
    } as Answer,
  }
  // Even true -> true changes in a parent's context require confirmation.
  const affected = new Set([key])
  for (const item of questions) {
    if (!dependencies.get(item.key)?.some((k) => affected.has(k))) continue
    affected.add(item.key)
    for (const a of Object.values(facts)) {
      if (a.key === item.key && a.status !== 'unasked' && (q.scope === 'encounter' || a.scope === c?.id))
        facts[a.id] = { ...a, stale: true }
    }
  }
  return { ...e, revision, facts }
}
export function assess(e: Encounter, c?: Complaint) {
  const view = project(e, c),
    { visible, read } = view
  const warnings =
    c?.symptom === 'chest'
      ? alerts
          .filter((r) => evaluate(r.when, read) === true)
          .map((rule) => ({ rule, triggers: evidence(rule.when, read) }))
      : []
  const value = (k: string) => {
    const a = read(k)
    return a?.status === 'answered' ? a.value : undefined
  }
  const peak = value('peak'),
    current = value('current')
  const conflicts = new Set<string>()
  if (typeof current === 'number' && typeof peak === 'number' && current > peak) {
    conflicts.add('peak')
    conflicts.add('current')
  }
  if (current === 0 && value('now') === true) conflicts.add('current')
  const gaps = visible
    .filter((q) => read(q.key)?.status !== 'answered' || conflicts.has(q.key))
    .sort((a, b) => priority[a.priority] - priority[b.priority] || Number(!!b.gate) - Number(!!a.gate))
  const queue = gaps.filter(
    (q) => !read(q.key) || read(q.key)?.status === 'unasked' || conflicts.has(q.key),
  )
  const safety = gaps.filter((q) => q.priority === 'critical')
  return { ...view, gaps, queue, safety, warnings, conflicts }
}
export type View = ReturnType<typeof assess>
