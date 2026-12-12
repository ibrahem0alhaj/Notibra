import { questions, chest } from './questions.ts'
import { sources, alerts } from './sources.ts'
import {
  sections,
  version,
  type Label,
  type Predicate,
  type Rule,
  type Question,
} from '../domain/model.ts'
import { accepts, priority } from '../engine/session.ts'
import { keys } from '../engine/rules.ts'
import { pathToFileURL } from 'node:url'
function check(ok: unknown, id: string) {
  if (!ok) throw Error('Invalid content: ' + id)
}
function label(l: Label, id: string) {
  check(l.en.trim() && l.ar.trim() && /[\u0600-\u06ff]/.test(l.ar), id)
}
export function validate(bank = questions, warnings = alerts) {
  const seen = new Map<string, Question>(),
    ids = new Set<string>()
  const refs = new Set([...Object.keys(sources), 'practice'])
  for (const s of Object.values(sources)) {
    check(
      Object.values(s).every(Boolean) &&
        s.url.startsWith('https://') &&
        Number.isFinite(Date.parse(s.accessed)),
      s.title,
    )
    label(s.rationale, s.title)
  }
  function predicate(p: Predicate, q?: Question, depth = 0) {
    check(depth < 10, 'depth')
    if ('key' in p) {
      const parent = seen.get(p.key)
      check(
        parent &&
          (!q || parent.symptom === 'shared' || parent.symptom === q.symptom) &&
          parent.symptom !== 'other',
        p.key,
      )
      if (p.op === 'eq') check(accepts(parent!, p.value), p.key)
      else if (p.op === 'gt') check(parent!.field.type === 'number' && Number.isFinite(p.value), p.key)
      else
        check(
          p.op === 'state' &&
            ['answered', 'unknown', 'unasked', 'unsure', 'declined', 'na'].includes(p.value),
          p.key,
        )
    } else if (p.op === 'not') predicate(p.term, q, depth + 1)
    else {
      check(['all', 'any'].includes(p.op) && p.terms.length > 0, 'operator')
      for (const t of p.terms) predicate(t, q, depth + 1)
    }
  }
  function rule(r: Rule, q?: Question) {
    check(
      r.id &&
        !ids.has(r.id) &&
        r.effect === (q ? 'show' : 'alert') &&
        r.review === 'draft' &&
        r.version === version &&
        r.priority in priority &&
        r.refs.length &&
        r.refs.every((ref) => refs.has(ref) && (q || ref !== 'practice')),
      r.id,
    )
    ids.add(r.id)
    label(r.reason, r.id)
    predicate(r.when, q)
  }
  label(chest.label, chest.id)
  for (const q of bank) {
    const { key, field } = q
    check(
      /^[a-zA-Z]+$/.test(key) &&
        !seen.has(key) &&
        q.section in sections &&
        q.priority in priority &&
        refs.has(q.ref) &&
        q.review === 'draft' &&
        q.version === version &&
        ['chest', 'shared', 'other'].includes(q.symptom) &&
        q.scope === (q.symptom === 'shared' ? 'encounter' : 'complaint'),
      key,
    )
    for (const l of [q.label, q.prompt, q.report]) label(l, key)
    for (const text of Object.values(q.report))
      check(text.split('{}').length === (field.type === 'binary' ? 1 : 2), key)
    check(['binary', 'number', 'text', 'choice'].includes(field.type), key)
    if (field.type === 'choice') {
      check(Object.keys(field.options).length > 1, key)
      Object.values(field.options).forEach((o) => label(o, key))
    }
    if (field.type === 'number') {
      check(field.min < field.max, key)
      label(field.unit, key)
    }
    if (q.gate) rule(q.gate, q)
    seen.set(key, q)
  }
  for (const r of warnings) rule(r)
  for (const key of ['now', 'exertion', 'rest', 'walk', 'breath', 'peak', 'meds', 'allergy'])
    check(seen.has(key), key)
  return { questions: seen.size, branches: ids.size - warnings.length, warnings: warnings.length }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(validate())
  for (const section of Object.keys(sections))
    console.log(
      section,
      questions
        .filter((q) => q.section === section)
        .map((q) => q.key + (q.gate ? ' (' + q.gate.id + ')' : ''))
        .join(', '),
    )
  for (const r of alerts) console.log(r.id, keys(r.when), r.refs, r.review)
}
