import { expect, test } from 'vitest'
import { episodeLabels } from '../src/features/episodeLabels'
import { addComplaint, blank, record, resolve, assess } from '../src/engine/session'
import { merge, move, split } from '../src/engine/episodes'
import { overview, acknowledge } from '../src/engine/overview'
import { byKey } from '../src/content/questions'
import { presentAll } from '../src/presentation/report'
import type { Value, Input, Encounter } from '../src/domain/model'

const input = (value: Value): Input => ({ status: 'answered', value })
const pair = () =>
  addComplaint(addComplaint(blank(), 'chest', 'first episode'), 'chest', 'second episode')
const text = (e: Encounter) =>
  presentAll(overview(e), 'en')
    .map((l) => l.text)
    .join(' ')
test('the queue and coverage count each eligible address once, regardless of order', () => {
  let e = pair()
  const [a, b] = e.complaints
  const before = overview(e)
  expect(before.queue.filter((i) => i.q.key === 'smoke')).toHaveLength(1)
  expect(before.gaps.filter((i) => i.q.key === 'peak')).toHaveLength(2)
  e = record(e, a, 'smoke', input(false))
  e = record(e, a, 'peak', input(7))
  e = record(e, b, 'peak', input(0))
  e = record(e, a, 'duration', input('about two weeks'))
  e = record(e, b, 'duration', { status: 'unsure' })
  e = move(e, b, -1)
  const all = overview(e)
  expect(all.done).toBe(before.done + 4)
  expect(all.gaps.some((i) => i.c === b && i.q.key === 'duration')).toBe(true)
  expect(all.queue.some((i) => i.c === b && i.q.key === 'duration')).toBe(false)
  expect(text(e).match(/history of smoking/g)).toHaveLength(1)
  expect(text(e)).toMatch(/0\/10.*about two weeks.*7\/10/)
  for (const lang of ['ar', 'en'] as const) {
    for (const l of presentAll(all, lang))
      for (const id of l.sources) {
        if (id === l.complaintId) expect(l.section).toBe('chief')
        else
          expect(
            all.items.some((i) => i.c?.id === l.complaintId && i.view.read(i.q.key)?.id === id),
          ).toBe(true)
      }
  }
})
test('Not applicable covers just its episode without providing clinical evidence', () => {
  let e = pair()
  const [a, b] = e.complaints
  e = record(e, a, 'now', input(true))
  const before = overview(e)
  const warning = before.warnings[0]
  e = acknowledge(e, warning.fingerprint)
  const nausea = byKey.get('nausea')!
  for (const status of ['na', 'answered', 'na', 'unasked'] as const) {
    e = record(e, b, nausea.key, status === 'answered' ? input(false) : { status })
    const all = overview(e)
    const missing = status === 'unasked'
    expect(all.total).toBe(before.total)
    expect(all.done).toBe(before.done + (missing ? 0 : 1))
    for (const list of [all.gaps, all.safety, all.queue]) {
      expect(list.filter((i) => i.q === nausea).map((i) => i.c)).toEqual(missing ? [a, b] : [a])
    }
    expect(all.warnings).toEqual([{ ...warning, seen: true }])
    const answer = all.episodes[1].view.read(nausea.key)!
    expect(answer.status).toBe(status)
    for (const lang of ['en', 'ar'] as const) {
      for (const format of ['brief', 'standard', 'long'] as const) {
        const lines = presentAll(all, lang, format)
        const original = presentAll(before, lang, format)
        if (status !== 'answered') {
          expect(lines).toEqual(original)
          continue
        }
        const denial = lines.find((line) => line.sources.includes(answer.id))
        expect(denial?.complaintId).toBe(b.id)
        expect(denial?.text).toMatch(lang === 'en' ? /denies associated nausea/ : /نُفي وجود غثيان/)
      }
    }
  }
})

test('only an active, agreed Not applicable status counts toward documentation', () => {
  let e = pair()
  const [a, b] = e.complaints
  const before = overview(e)
  e = record(e, a, 'smoke', { status: 'na' })
  expect(overview(e).done).toBe(before.done + 1)
  expect(assess(e, b).read('smoke')?.status).toBe('na')
  e = record(e, b, 'smoke', input(false), 'collateral')
  expect(overview(e).done).toBe(before.done)
  expect(overview(e).conflicts.map((i) => i.q.key)).toEqual(['smoke'])
  e = record(e, a, 'exertion', input(true))
  e = record(e, a, 'rest', { status: 'na' })
  expect(overview(e).done).toBe(before.done + 2)
  e = record(e, a, 'exertion', input(false))
  e = record(e, a, 'exertion', input(true))
  const view = assess(e, a)
  expect(view.stale).toContain(byKey.get('rest'))
  expect(view.queue).toContain(byKey.get('rest'))
  expect(view.read('rest')).toBeUndefined()
  expect(overview(e).done).toBe(before.done + 1)
})

test('independent accounts block facts and descendants until explicit reconciliation', () => {
  let e = pair()
  const [a, b] = e.complaints
  e = record(e, a, 'diabetes', input(true))
  e = record(e, b, 'diabetesTreatment', input('fictional regimen'))
  e = record(e, b, 'diabetes', input(false), 'collateral')
  const q = byKey.get('diabetes')!
  const view = assess(e, a)
  expect(view.disputes.has(q.key)).toBe(true)
  expect(view.read(q.key)).toBeUndefined()
  expect(overview(e).conflicts).toHaveLength(1)
  expect(text(e)).not.toMatch(/diabetes|regimen/i)
  e = resolve(e, a, q, view.accounts(q)!.entries[1].id)
  expect(text(e)).toContain('informant denies diabetes')
  expect(assess(e, b).accounts(q)?.entries).toHaveLength(2)
  e = resolve(e, b, q, view.accounts(q)!.entries[0].id)
  expect(text(e)).toContain('reported medical history includes diabetes')
  expect(text(e)).not.toContain('regimen')
  expect(overview(e).stale).toHaveLength(1)
})
test('merge retains incompatible records, rechecks children, and split moves whole response groups', () => {
  let e = pair()
  const [a, b] = e.complaints
  for (const [c, score] of [
    [a, 3],
    [b, 7],
  ] as const) {
    e = record(e, c, 'peak', input(score))
    e = record(e, c, 'exertion', input(true))
  }
  e = record(e, b, 'rest', input(true))
  e = record(e, b, 'restTime', input(4))
  e = record(e, a, 'smoke', input(true))
  e = merge(e, a, b)
  const c = e.complaints[0],
    q = byKey.get('peak')!
  expect(c.merged[0].wording).toBe('second episode')
  expect(text(e)).not.toMatch(/\/10|relieved/)
  expect(overview(e).stale).toHaveLength(2)
  const accounts = assess(e, c).accounts(q)!
  expect(accounts.entries.map((a) => a.origin)).toEqual([1, 2])
  expect(() => record(e, c, 'peak', input(3))).toThrow()
  e = resolve(e, c, q, accounts.entries[1].id)
  expect(text(e)).toContain('7/10')
  expect(() => split(e, c, ['smoke'])).toThrow()
  e = split(e, c, ['exertion'])
  const d = e.complaints[1]
  expect(assess(e, c).read('exertion')).toBeUndefined()
  expect(assess(e, d).stale).toHaveLength(2)
  expect(assess(e, d).read('exertion')).toMatchObject({ scope: d.id, origin: 1 })
  expect(assess(e, d).read('peak')).toBeUndefined()
  expect(assess(e, d).read('smoke')?.status).toBe('answered')
  const other = addComplaint(e, 'other', 'custom')
  expect(() => merge(other, c, other.complaints.at(-1)!)).toThrow()
})
test('same warning in separate complaints has independent acknowledgements and historical evidence', () => {
  let e = pair()
  const [a, b] = e.complaints
  for (const c of [a, b]) e = record(e, c, 'now', input(true))
  const fingerprint = overview(e).warnings[0].fingerprint
  e = acknowledge(e, fingerprint)
  expect(overview(e).warnings.map((w) => w.seen)).toEqual([true, false])
  expect(acknowledge(e, fingerprint)).toBe(e)
  e = record(e, a, 'now', input(false), 'collateral')
  expect(overview(e).warnings).toHaveLength(1)
  expect(overview(e).disputedSafety[0].c).toBe(a)
  expect(text(e).match(/ongoing chest pain/g)).toHaveLength(1)
  e = record(e, a, 'now', input(false))
  expect(overview(e).disputedSafety).toHaveLength(0)
  expect(e.seen[0].triggers[0].answer).toMatchObject({ value: true })
  expect(blank().seen).toEqual([])
})
test('choosing a collateral history changes defaults without relabelling earlier evidence', () => {
  let e = pair()
  const [a] = e.complaints
  e = record(e, a, 'smoke', input(false))
  e = record(e, a, 'informant', input('collateral'))
  e = record(e, a, 'cough', input(true))
  e = record(e, a, 'fever', input(false), 'student')
  expect(text(e)).toContain('informant reports cough')
  expect(text(e)).toContain('student records the absence of fever')
  expect(text(e)).toContain('patient denies a history of smoking')
})

test('episode labels use distinct active details or stable recording order without changing identity', () => {
  let e = pair()
  const [a, b] = e.complaints
  const names = () => episodeLabels(overview(e).episodes)
  expect(names()(a, 'en')).toBe('Chest pain · Entry 1')
  expect(names()(b, 'ar')).toBe('ألم الصدر · الإدخال ٢')
  e = move(e, b, -1)
  expect(names()(b, 'en')).toBe('Chest pain · Entry 2')
  e = record(e, a, 'site', input('left'))
  e = record(e, b, 'site', input('right'))
  expect(names()(a, 'en')).toBe('Chest pain · left chest')
  expect(names()(b, 'ar')).toBe('ألم الصدر · الجانب الأيمن من الصدر')
  e = record(e, b, 'site', input('left'))
  e = record(e, b, 'duration', input('two days'))
  expect(names()(a, 'en')).toBe('Chest pain · Entry 1')
  expect(names()(b, 'ar')).toContain('two days')
  expect(names()(b, 'en', 'order')).toBe('Chest pain')
  e = record(e, b, 'duration', input('one week'), 'collateral')
  expect(names()(b, 'en')).toBe('Chest pain · Entry 2')
  e = merge(e, a, b)
  expect(names()(e.complaints[0], 'en')).toBe('Chest pain')
  expect(e.complaints[0].id).toBe(a.id)
})
