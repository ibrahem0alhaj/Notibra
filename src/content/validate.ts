import { starts, durations, dateProblems, approximate } from './timeline.ts'
import { teaching } from './teaching.ts'
import {
  attribution,
  concerns,
  formats,
  guidance,
  introduction,
  incompleteRecovery,
  presentingFeatures,
  terminology,
} from './formats.ts'
import { episodeFamilies } from './episodeFamilies.ts'
import { catalog } from './catalog.ts'
import { questions } from './questions.ts'
import { sources, alerts, pathwayAlerts, concurrentAlerts, referenceFor } from './sources.ts'
import {
  sections,
  version,
  type Label,
  type Predicate,
  type Rule,
  type Question,
} from '../domain/model.ts'
import { accepts, priority, applies } from '../engine/session.ts'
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
        !!s.accessed !== !!s.excerptReceived &&
        Number.isFinite(Date.parse(s.accessed ?? s.excerptReceived)),
      s.title,
    )
    label(s.rationale, s.title)
  }
  function availableTo(parent: Question, child: Question) {
    const paths = child.symptom === 'shared' ? child.relevantTo : [child.symptom, ...(child.also ?? [])]
    if (parent.symptom === 'shared') {
      const required = parent.relevantTo
      return !required || paths?.every((path) => required.includes(path))
    }
    return child.symptom !== 'shared' && paths?.every((path) => applies(parent, path))
  }
  function predicate(p: Predicate, q?: Question, depth = 0) {
    check(depth < 10, 'depth')
    if ('key' in p) {
      const parent = seen.get(p.key)
      check(parent && (!q || availableTo(parent, q)), p.key)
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
        (!r.scope ||
          (r.effect === 'alert' &&
            r.scope === 'encounter' &&
            keys(r.when).every((k) => seen.get(k)?.scope === 'encounter'))) &&
        r.priority in priority &&
        (q || r.priority !== 'optional') &&
        r.refs.length &&
        r.refs.every((ref) => refs.has(ref) && (q || ref !== 'practice')),
      r.id,
    )
    ids.add(r.id)
    label(r.reason, r.id)
    predicate(r.when, q)
  }
  const pathways = Object.keys(catalog)
  for (const [id, path] of Object.entries(catalog)) {
    label(path.label, id)
    check(
      id === path.id && path.aliases.every((s) => s.trim()) && bank.some((q) => q.symptom === id),
      id,
    )
  }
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
        [...pathways, 'shared', 'other'].includes(q.symptom) &&
        (!q.relevantTo ||
          (q.scope === 'encounter' &&
            q.relevantTo.length &&
            q.relevantTo.every((id) => pathways.includes(id)))) &&
        (!q.observerOnly || (!q.witness && q.section === 'urgent' && q.scope === 'complaint')) &&
        (!q.witness || (q.section === 'witness' && q.scope === 'complaint' && q.gate)) &&
        (!q.also ||
          (q.scope === 'complaint' &&
            q.also.every((id) => pathways.includes(id) && id !== q.symptom))) &&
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
  for (const text of [...Object.values(formats), ...Object.values(guidance)]) label(text, 'format')
  for (const text of [...Object.values(concerns), ...Object.values(introduction), incompleteRecovery])
    label(text, 'opening')
  for (const role of Object.values(attribution)) {
    label(role.positive, 'positive')
    label(role.negative, 'negative')
  }
  for (const { id } of Object.values(catalog)) {
    const key = presentingFeatures[id]
    if (!key) continue
    const q = seen.get(key)
    check(
      q?.scope === 'complaint' &&
        !q.gate &&
        (q.field.type === 'binary' || (key === 'voidDailyAmount' && q.field.type === 'choice')) &&
        applies(q, id),
      id + ' opening',
    )
  }
  const assigned = new Set<string>()
  for (const family of episodeFamilies) {
    check(family.length > 1, 'episode family')
    for (const path of family) {
      check(pathways.includes(path) && !assigned.has(path), path + ' family')
      assigned.add(path)
    }
    for (const timing of [starts, durations]) {
      check(
        bank.filter((q) => timing.has(q.key) && family.some((p) => applies(q, p))).length === 1,
        family.join('/') + ' timing',
      )
    }
  }
  const visit = seen.get('visitDate')
  check(
    visit?.scope === 'encounter' && visit.field.type === 'text' && !visit.gate && !visit.relevantTo,
    'visitDate',
  )
  for (const path of [...Object.values(catalog).map((p) => p.id), 'other' as const]) {
    for (const timing of [starts, durations]) {
      const fields = bank.filter((q) => applies(q, path) && timing.has(q.key))
      check(
        fields.length === 1 &&
          !fields[0].gate &&
          fields[0].field.type === 'text' &&
          fields[0].scope === 'complaint',
        path + ' timing',
      )
    }
  }
  for (const text of [...Object.values(dateProblems), approximate]) label(text, 'timeline')
  for (const [key, term] of terminology) {
    check(seen.get(key)?.field.type === 'binary', key)
    label(term, key)
    check(
      Object.values(term).every((phrase) => !phrase.includes('{}')),
      key,
    )
  }
  const topics = new Set<string>()
  for (const t of teaching) {
    check(
      t.id &&
        !topics.has(t.id) &&
        t.version === version &&
        t.review === 'draft' &&
        sources[t.ref] &&
        Number.isFinite(Date.parse(t.checked)) &&
        t.paths.length,
      t.id,
    )
    topics.add(t.id)
    label(t.title, t.id)
    label(t.pattern, t.id)
    predicate(t.when)
    if (t.contrast) {
      predicate(t.contrast)
      check(
        keys(t.contrast).every((k) => t.context.includes(k)),
        t.id,
      )
    }
    for (const k of t.compare) check(seen.get(k)?.field.type === 'binary', t.id + '.' + k)
    for (const path of t.paths) {
      check(pathways.includes(path), t.id)
      for (const k of [...keys(t.when), ...t.compare, ...t.context]) {
        const q = seen.get(k)
        check(
          q && applies(q, path) && (!q.relevantTo || q.relevantTo.includes(path)),
          t.id + '.' + path + '.' + k,
        )
      }
    }
  }
  const routed = new Set<string>()
  for (const path of Object.values(catalog)) {
    const rules = pathwayAlerts[path.id]
    check(rules.length > 0, path.id)
    for (const r of rules) {
      check(
        ids.has(r.id) &&
          keys(r.when).every((k) => {
            const q = seen.get(k)
            return (
              q &&
              (q.scope === 'complaint' ? applies(q, path.id) : (q.relevantTo?.includes(path.id) ?? true))
            )
          }),
        r.id,
      )
      routed.add(r.id)
    }
  }
  const currentKeys = new Set([
    'now',
    'dyspNow',
    'chestBurnNow',
    'oedemaNow',
    'blueNow',
    'bloodNow',
    'wheezeNow',
    'blackNow',
    'rectalNow',
    'haemNow',
    'abdNow',
    'noGasNow',
    'noStoolNow',
    'visibleNow',
  ])
  for (const r of concurrentAlerts) {
    const [first, second] = keys(r.when).map((key) => seen.get(key))
    // Pair matching in overview requires two distinct, positive episode facts.
    check(
      ids.has(r.id) &&
        r.when.op === 'all' &&
        r.when.terms.length === 2 &&
        first &&
        second &&
        first !== second &&
        currentKeys.has(first.key) &&
        currentKeys.has(second.key) &&
        r.when.terms.every(
          (term) => term.op === 'eq' && term.value === true && seen.get(term.key)?.scope === 'complaint',
        ),
      r.id,
    )
    routed.add(r.id)
  }
  check(
    warnings.every((r) => routed.has(r.id)),
    'unreachable warning',
  )
  for (const key of ['now', 'exertion', 'rest', 'walk', 'breath', 'peak', 'meds', 'allergy'])
    check(seen.has(key), key)
  return { questions: seen.size, branches: ids.size - warnings.length, warnings: warnings.length }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(validate())
  for (const t of teaching)
    console.log(t.id, t.paths, keys(t.when), t.compare, t.context, t.ref, t.review)
  for (const path of [...Object.values(catalog).map((p) => p.id), 'other', undefined] as const) {
    const scoped = questions.filter((q) =>
      path ? q.scope === 'complaint' && applies(q, path) : q.scope === 'encounter',
    )
    console.log(
      path ?? 'shared',
      scoped.length,
      'questions',
      'conditional shared',
      path ? questions.filter((q) => q.relevantTo?.includes(path)).map((q) => q.key) : [],
      scoped.filter((q) => q.gate).length,
      'gates',
      path ? pathwayAlerts[path].map((r) => r.id) : [],
      scoped.map((q) => q.key + '@' + referenceFor(q, path)).join(' '),
    )
  }
  for (const section of Object.keys(sections))
    console.log(
      section,
      questions
        .filter((q) => q.section === section)
        .map((q) => q.key + (q.gate ? ' (' + q.gate.id + ')' : ''))
        .join(', '),
    )
  for (const r of alerts) console.log(r.id, keys(r.when), r.refs, r.review, r.priority)
}
