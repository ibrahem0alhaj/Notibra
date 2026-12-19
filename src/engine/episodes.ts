import { questions } from '../content/questions.ts'
import type { Encounter, Complaint } from '../domain/model.ts'
import { address, addComplaint, dependencies, invalidate } from './session.ts'

export function move(e: Encounter, c: Complaint, delta: -1 | 1) {
  return position(e, c, e.complaints.indexOf(c) + delta)
}

export function position(e: Encounter, c: Complaint, to: number) {
  const complaints = [...e.complaints],
    index = complaints.indexOf(c)
  if (index < 0 || !complaints[to]) throw Error('Unknown position')
  complaints.splice(index, 1)
  complaints.splice(to, 0, c)
  return { ...e, complaints, revision: e.revision + 1 }
}
// Navigation links record an association only, with no direction or causality.
export function relate(e: Encounter, a: Complaint, b: Complaint): Encounter {
  if (a === b || ![a, b].every((c) => e.complaints.includes(c))) throw Error('Invalid link')
  const current = e.related.find((pair) => pair.includes(a.id) && pair.includes(b.id))
  return {
    ...e,
    revision: e.revision + 1,
    related: current ? e.related.filter((pair) => pair !== current) : [...e.related, [a.id, b.id]],
  }
}

// A split transfers entire response groups. Never duplicate a fact into both histories.
export function roots(e: Encounter, c: Complaint) {
  return questions.filter((q) => q.scope === 'complaint' && !q.gate && e.facts[address(q, c)])
}
export function split(e: Encounter, c: Complaint, keys: string[]) {
  if (
    !e.complaints.includes(c) ||
    !keys.length ||
    keys.some((k) => !roots(e, c).some((q) => q.key === k))
  )
    throw Error('Select episode facts')
  const next = addComplaint(e, c.symptom, c.wording),
    target = next.complaints.at(-1)!
  const transfer = new Set(keys),
    facts = { ...e.facts }
  for (const q of questions) {
    if (dependencies.get(q.key)?.some((k) => transfer.has(k))) transfer.add(q.key)
    const from = address(q, c),
      group = facts[from]
    if (!group || !transfer.has(q.key)) continue
    facts[address(q, target)] = {
      ...group,
      entries: group.entries.map((a) => ({ ...a, scope: target.id })),
    }
    delete facts[from]
  }
  return { ...next, facts }
}
// Users explicitly identify duplicates. Preserve distinct source records, even for the same informant.
export function merge(e: Encounter, target: Complaint, other: Complaint): Encounter {
  if (
    target === other ||
    target.symptom !== other.symptom ||
    ![target, other].every((c) => e.complaints.includes(c))
  )
    throw Error('Incompatible episodes')
  const facts = { ...e.facts },
    duplicates = new Set<string>()
  for (const q of questions) {
    if (q.scope === 'encounter') continue
    const from = address(q, other),
      to = address(q, target),
      group = facts[from]
    if (!group) continue
    delete facts[from]
    const entries = group.entries.map((a) => ({ ...a, scope: target.id }))
    if (facts[to]) {
      duplicates.add(q.key)
      facts[to] = { entries: [...facts[to].entries, ...entries] }
    } else facts[to] = { ...group, entries }
  }
  invalidate(facts, duplicates, target)
  const related: Encounter['related'] = []
  for (const pair of e.related) {
    const [a, b] = pair.map((id) => (id === other.id ? target.id : id))
    if (a !== b && !related.some((link) => link.includes(a) && link.includes(b))) related.push([a, b])
  }
  const merged = [...target.merged, { episode: other.episode, wording: other.wording }, ...other.merged]
  return {
    ...e,
    revision: e.revision + 1,
    related,
    facts,
    complaints: e.complaints
      .filter((c) => c !== other)
      .map((c) => (c === target ? { ...c, merged } : c)),
  }
}
