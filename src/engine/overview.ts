import { timeline } from './timeline.ts'
import type { Encounter, Complaint, Question, Rule, Answer } from '../domain/model.ts'
import { concurrentAlerts, pathwayAlerts } from '../content/sources.ts'
import { evaluate, keys } from './rules.ts'
import { assess, address, compareFollowUps, priority, type View } from './session.ts'

export type Item = { q: Question; c?: Complaint; view: View; id: string }
export type Trigger = { q: Question; c: Complaint; answer: Answer }
type Warning = { rule: Rule; triggers: Trigger[]; fingerprint: string; seen: boolean }
export function overview(e: Encounter) {
  const shared = assess(e)
  const episodes = e.complaints.map((c) => ({ c, view: assess(e, c) }))
  const events = timeline(episodes, shared)
  // Apply cross-episode checks before collecting gaps or selecting any report facts.
  for (const { start, view, problems } of events) {
    if (!problems.size) continue
    // The encounter date is editable from the profile of any active episode.
    const affected = view === shared ? [shared, ...episodes.map((x) => x.view)] : [view]
    for (const target of affected) {
      target.conflicts.add(start.key)
      if (!target.gaps.includes(start)) target.gaps.push(start)
      if (!target.queue.includes(start)) target.queue.push(start)
    }
  }
  const items: Item[] = [],
    stale: Item[] = [],
    warnings: Warning[] = []
  function collect(view: View, c?: Complaint) {
    for (const [bank, target] of [
      [view.visible, items],
      [view.stale, stale],
    ] as const) {
      for (const q of bank)
        if ((q.scope === 'complaint') === !!c) target.push({ q, c, view, id: address(q, c) })
    }
  }
  function warn(rule: Rule, triggers: Trigger[]) {
    // For a shared alert the episode is just a navigation route. Keep the
    // same acknowledgement across reordering, but never across an answer revision.
    const sharedOnly = rule.scope === 'encounter'
    if (sharedOnly && warnings.some((w) => w.rule.id === rule.id)) return
    const fingerprint = [
      rule.id,
      ...triggers.map((t) => (sharedOnly ? e.id : t.c.id) + '@' + t.answer.id),
    ].join('/')
    warnings.push({
      rule,
      triggers,
      fingerprint,
      seen: e.seen.some((log) => log.fingerprint === fingerprint),
    })
  }
  collect(shared)
  for (const { c, view } of episodes) {
    collect(view, c)
    for (const w of view.warnings)
      warn(
        w.rule,
        w.triggers.map((key) => ({
          c,
          q: view.visible.find((q) => q.key === key)!,
          answer: view.read(key)!,
        })),
      )
  }
  // Require positive, current evidence from both pathways, never just two complaint labels.
  for (const rule of concurrentAlerts) {
    const [left, right] = keys(rule.when).map((key) =>
      items.filter(
        ({ q, c, view }) =>
          c && q.key === key && !view.conflicts.has(key) && view.read(key)?.status === 'answered',
      ),
    )
    for (const first of left)
      for (const second of right) {
        if (first.c === second.c) continue
        const pair = [first, second]
        const read = (key: string) => pair.find((x) => x.q.key === key)?.view.read(key)
        if (evaluate(rule.when, read) === true)
          warn(
            rule,
            pair.map(({ c, q }) => ({ c: c!, q, answer: read(q.key)! })),
          )
      }
  }
  const conflicts = items.filter(({ q, view }) => view.conflicts.has(q.key))
  const gaps = items
    .filter(({ q, view }) => view.gaps.includes(q))
    .sort(
      (a, b) =>
        priority[a.view.rank(a.q)] - priority[b.view.rank(b.q)] ||
        Number(conflicts.includes(b)) - Number(conflicts.includes(a)) ||
        compareFollowUps(a.q, b.q),
    )
  const queue = gaps.filter(({ q, view }) => view.queue.includes(q))
  const safety = gaps.filter(({ q, view }) => view.rank(q) === 'critical')
  const disputedSafety = safety.filter(({ q, view }) => view.disputes.has(q.key))
  // A historical sleep concern must never hide an immediate warning in another episode.
  warnings.sort((a, b) => priority[a.rule.priority] - priority[b.rule.priority])
  const immediate =
    warnings.some((w) => w.rule.priority === 'critical') ||
    disputedSafety.some(({ q, c }) => {
      if (!c) return true
      const rules = pathwayAlerts[c.symptom].filter((r) => keys(r.when).includes(q.key))
      return !rules.length || rules.some((r) => r.priority === 'critical')
    })
  const total = items.length + Math.max(1, episodes.length)
  const done = total - gaps.length - Number(!episodes.length)
  return {
    shared,
    episodes,
    events,
    items,
    stale,
    conflicts,
    gaps,
    queue,
    safety,
    disputedSafety,
    immediate,
    alertCount: warnings.length + disputedSafety.length,
    warnings,
    total,
    done,
  }
}
export type Overview = ReturnType<typeof overview>
export function acknowledge(e: Encounter, fingerprint: string): Encounter {
  const w = overview(e).warnings.find((w) => w.fingerprint === fingerprint)
  if (!w || w.seen) return e
  const revision = e.revision + 1
  const entry = {
    fingerprint,
    revision,
    ruleId: w.rule.id,
    episodes: w.rule.scope === 'encounter' ? [] : [...new Set(w.triggers.map((t) => t.c.episode))],
    triggers: w.triggers.map(({ q, answer }) => ({ key: q.key, answer })),
  }
  return { ...e, revision, seen: [...e.seen, entry] }
}
