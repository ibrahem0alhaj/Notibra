import { expect, test } from 'vitest'
import { history, answered } from './history'
import { addComplaint, blank, record, resolve } from '../src/engine/session'
import { merge, move, position, relate, split } from '../src/engine/episodes'
import { overview } from '../src/engine/overview'
import { presentAll } from '../src/presentation/report'
import { catalog } from '../src/content/catalog'
import { reasoning } from '../src/engine/reasoning'

test('each episode and the encounter use their own active date questions and no default time', () => {
  for (const symptom of [...Object.values(catalog).map((p) => p.id), 'other' as const]) {
    const e = addComplaint(blank(), symptom, 'fictional symptom')
    const [event, visit] = overview(e).events
    expect(event.c).toBe(e.complaints[0])
    expect(event.view.read(event.start.key)).toBeUndefined()
    expect(visit.start.key).toBe('visitDate')
    expect(visit.view.read(visit.start.key)).toBeUndefined()
    expect(event.duration).toBeDefined()
    expect(overview(e).conflicts).toEqual([])
  }
})

test('partial, approximate and unknown dates never acquire a day or an implied sequence', () => {
  const h = history('chest', 'headache', 'cough')
  h.set('onset', '2024-02')
  h.set('painStart', '2024-02-04', 1)
  h.set('visitDate', '2024')
  h.write('respOnset', { status: 'answered', value: '2023', approximate: true }, 2)
  h.write('duration', { status: 'answered', value: 'three weeks', approximate: true })
  h.write('duration', { status: 'unknown' }, 1)
  h.write('duration', { status: 'unsure' }, 2)
  expect(h.all().conflicts).toEqual([])
  for (const lang of ['ar', 'en'] as const) {
    for (const format of ['brief', 'standard', 'long'] as const) {
      const lines = presentAll(h.all(), lang, format)
      const text = lines.map((l) => l.text).join(' ')
      expect(text).toContain('2024-02⁩»')
      expect(text).toContain((lang === 'ar' ? 'نحو' : 'approximately') + ' «⁨three weeks⁩»')
      expect(text).toContain((lang === 'ar' ? 'نحو' : 'approximately') + ' «⁨2023⁩»')
      expect(text).not.toMatch(/2024-02-01|2023-01|unknown|unsure|غير معروف/)
      expect(lines.flatMap((l) => l.sources)).not.toContain(h.view(1).read('duration')!.id)
    }
  }
  expect(() => h.write('age', { status: 'answered', value: 24, approximate: true })).toThrow(
    'Invalid timing',
  )
  h.set('onset', 'yesterday')
  expect(h.text()).toContain('yesterday')
  h.write('onset', { status: 'declined' })
  expect(h.text()).not.toContain('yesterday')
})

test('invalid dates, reversed partial intervals and onset after visit are withheld until clarified', () => {
  const h = history('chest', 'headache', 'cough')
  h.set('onset', '2024-03')
  h.set('painStart', '٢٠٢٤-٠٢-٢٩', 1)
  h.write('respOnset', { status: 'unknown' }, 2)
  h.set('visitDate', '2024-02-28')
  h.set('now', true)
  h.set('prolonged', true)
  const all = h.all()
  expect(all.events.map((x) => [...x.problems])).toEqual([
    ['order', 'visit'],
    ['order', 'visit'],
    [],
    ['visit'],
  ])
  expect(all.conflicts.map((i) => i.q.key)).toEqual(['visitDate', 'onset', 'painStart'])
  expect(all.gaps).toEqual(expect.arrayContaining(all.conflicts))
  for (const { view } of all.episodes) expect(view.conflicts.has('visitDate')).toBe(true)
  expect(all.warnings.length).toBeGreaterThan(0)
  for (const lang of ['en', 'ar'] as const)
    for (const format of ['long', 'brief', 'standard'] as const)
      expect(
        presentAll(all, lang, format)
          .map((l) => l.text)
          .join(' '),
      ).not.toMatch(/٢٠٢٤|2024/)
  h.set('visitDate', '2024-04')
  const e = position(h.encounter(), h.encounter().complaints[1], 0)
  expect(overview(e).conflicts).toEqual([])
  const lines = presentAll(overview(e), 'en')
  expect(
    lines
      .filter((l) => l.section === 'chief' && l.complaintId && l.sources.includes(l.complaintId))
      .map((l) => l.complaintId),
  ).toEqual(e.complaints.map((c) => c.id))
  expect(lines.find((l) => l.text.includes('٢٠٢٤'))!.sources).toEqual([h.view(1).read('painStart')!.id])
  for (const invalid of [
    '2023-02-29',
    '2100-02-29',
    '2024-04-31',
    '2024-13',
    '2024-00-12',
    '٢٠٢٤-٠٢-٣١',
  ]) {
    h.set('painStart', invalid, 1)
    expect(h.all().events[1].problems.has('invalid')).toBe(true)
    expect(h.text()).not.toContain(invalid)
  }
  h.set('painStart', '2000-02-29', 1)
  expect(h.all().events[1].problems.has('invalid')).toBe(false)
})

test('conflicting timing accounts keep their own precision, provenance and resolution', () => {
  const h = history('headache')
  h.set('light', true)
  h.set('duration', '3 days')
  h.write('duration', { status: 'answered', value: '3 days', approximate: true }, 0, 'collateral')
  const event = h.all().events[0],
    q = event.duration!
  expect(event.view.disputes.has(q.key)).toBe(true)
  expect(h.text()).not.toContain('3 days')
  expect(reasoning(h.all(), 'en')[0].comparisons[0].context).toEqual([])
  const chosen = event.view.accounts(q)!.entries[1]
  const fixed = overview(resolve(h.encounter(), event.c, q, chosen.id))
  expect(reasoning(fixed, 'en')[0].comparisons[0].context).toEqual([chosen.id])
  const line = presentAll(fixed, 'en').find((l) => l.sources.includes(chosen.id))!
  expect(line.text).toContain('Collateral')
  expect(line.text).toContain('approximately')
  expect(h.text()).not.toContain('3 days')
})

test('links survive moves without conflating sources or generating a causal assertion', () => {
  const h = history('chest', 'chest', 'headache')
  h.set('onset', '2024-06-01')
  h.set('onset', '2024-06-02', 1)
  const [a, b, c] = h.encounter().complaints
  let e = relate(h.encounter(), a, c)
  expect(presentAll(overview(e), 'en')).toEqual(h.lines())
  e = move(e, a, 1)
  expect(e.related).toEqual([[a.id, c.id]])
  e = relate(e, c, a)
  expect(e.related).toEqual([])
  e = relate(relate(relate(e, b, a), c, b), a, c)
  e = merge(e, a, b)
  expect(e.related).toHaveLength(1)
  expect(e.related[0].sort()).toEqual([a.id, c.id].sort())
  const event = overview(e).events[0]
  expect(event.view.disputes.has('onset')).toBe(true)
  const next = split(e, event.c!, ['onset'])
  expect(next.related).toEqual(e.related)
  const moved = overview(next).events[2]
  expect(moved.view.accounts(moved.start)?.entries.map((a) => a.origin)).toEqual([1, 2])
  expect(() => record(next, b, 'onset', answered('yesterday'))).toThrow()
})
