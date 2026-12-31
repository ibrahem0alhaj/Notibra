import { expect, test } from 'vitest'
import { episodeFamilies, pathsFor } from '../src/content/episodeFamilies'
import { byKey } from '../src/content/questions'
import { starts, durations } from '../src/content/timeline'
import { pathwayAlerts } from '../src/content/sources'
import { addComplaint, assess, blank, episodeAlerts, record, resolve } from '../src/engine/session'
import { overview, acknowledge } from '../src/engine/overview'
import { extendEpisode, merge, relate, split } from '../src/engine/episodes'
import { reasoning } from '../src/engine/reasoning'
import { presentAll } from '../src/presentation/report'
import type { Encounter, Symptom, Value } from '../src/domain/model'

function together(first: Symptom, ...rest: Symptom[]) {
  let e = addComplaint(blank(), first)
  for (const p of rest) e = extendEpisode(e, e.complaints[0], p)
  return e
}
function answer(e: Encounter, key: string, value: Value, index = 0) {
  return record(e, e.complaints[index], key, { status: 'answered', value })
}

test('every family keeps the union of eligible prompts and warning rules once, in either order', () => {
  for (const family of episodeFamilies) {
    for (const order of [family, [...family].reverse()]) {
      const e = together(order[0], ...order.slice(1))
      const [c] = e.complaints
      const all = overview(e)
      expect(pathsFor(c)).toEqual(order)
      expect(all.episodes).toHaveLength(1)
      expect(all.events).toHaveLength(2)
      const expected = new Set(
        family.flatMap((p) => {
          const individual = addComplaint(blank(), p)
          return assess(individual, individual.complaints[0]).visible.map((q) => q.key)
        }),
      )
      expect(all.items.map((x) => x.q.key).sort()).toEqual([...expected].sort())
      expect(all.items.filter((x) => starts.has(x.q.key))).toHaveLength(1)
      expect(all.items.filter((x) => durations.has(x.q.key))).toHaveLength(1)
      const rules = episodeAlerts(c)
      expect(new Set(rules.map((r) => r.id)).size).toBe(rules.length)
      for (const p of family) for (const r of pathwayAlerts[p]) expect(rules).toContain(r)
      expect(all.warnings).toHaveLength(0)
      expect(all.items.every((x) => !x.view.read(x.q.key))).toBe(true)
    }
  }
})

test.each([
  [['jointPain', 'jointSwelling', 'morningStiffness'], 73, 25],
  [['nausea', 'vomiting'], 80, 40],
  [['dysuria', 'urinaryFrequency', 'urinaryUrgency'], 112, 46],
  [['fever', 'cough', 'dyspnoea'], 50, 38],
] as [Symptom[], number, number][])(
  'one explicit episode avoids repeated prompts for %j',
  (paths, before, after) => {
    let e = paths.reduce((e, p) => addComplaint(e, p), blank())
    e = relate(e, e.complaints[0], e.complaints[1])
    expect(overview(e).items.filter((i) => i.c)).toHaveLength(before)
    const grouped = overview(together(paths[0], ...paths.slice(1)))
    expect(grouped.items.filter((i) => i.c)).toHaveLength(after)
    for (const lang of ['en', 'ar'] as const) {
      const prompts = grouped.items.map((i) => i.q.prompt[lang])
      expect(new Set(prompts).size).toBe(prompts.length)
    }
  },
)

test('shared joint questions retain evidence and urgent review once, including after adding more symptoms', () => {
  let e = together('jointPain')
  e = answer(e, 'jointHot', true)
  const before = overview(e)
  const prior = before.warnings.find((w) => w.triggers.some((t) => t.q.key === 'jointHot'))!
  e = acknowledge(e, prior.fingerprint)
  e = extendEpisode(e, e.complaints[0], 'jointSwelling', 'swollen knee')
  e = extendEpisode(e, e.complaints[0], 'morningStiffness')
  expect(e.complaints[0].id).toBe(before.episodes[0].c.id)
  const grouped = overview(e)
  expect(grouped.warnings.filter((w) => w.rule.id === prior.rule.id)).toMatchObject([{ seen: true }])
  expect(grouped.queue.some((i) => i.q.key === 'jointHot')).toBe(false)
  expect(grouped.items.filter((i) => i.q.key === 'jointHot')).toHaveLength(1)
  expect(grouped.episodes[0].view.read('jointSwell')).toBeUndefined()
  expect(grouped.episodes[0].view.read('jointMorning')).toBeUndefined()
  e = answer(answer(answer(e, 'jointAche', true), 'jointSwell', true), 'jointMorning', true)
  const all = overview(e)
  expect(all.warnings.filter((w) => w.rule.id === 'jointMorningSwelling')).toHaveLength(1)
  for (const lang of ['en', 'ar'] as const) {
    expect(reasoning(all, lang)[0].comparisons.map((t) => t.id)).toEqual(
      expect.arrayContaining(['jointPattern', 'swellingPattern', 'morningPattern']),
    )
    for (const f of ['brief', 'standard', 'long'] as const) {
      const ids = presentAll(all, lang, f).flatMap((l) => l.sources)
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids).toContain(prior.triggers.find((t) => t.q.key === 'jointHot')!.answer.id)
      for (const k of ['jointAche', 'jointSwell', 'jointMorning'])
        expect(ids).toContain(all.episodes[0].view.read(k)!.id)
    }
  }
  e = answer(e, 'jointHot', false)
  expect(overview(e).warnings.some((w) => w.rule.id === prior.rule.id)).toBe(false)
  expect(overview(e).warnings.some((w) => w.rule.id === 'jointMorningSwelling')).toBe(true)
})

test('additional concerns appear without assuming the answers, even across repeated episodes', () => {
  let e = together('jointPain', 'jointSwelling')
  const [c] = e.complaints
  for (const lang of ['en', 'ar'] as const) {
    const chief = presentAll(overview(e), lang)
    expect(chief).toHaveLength(1)
    expect(chief[0].sources).toEqual([c.id])
    expect(chief[0].text).toContain(lang === 'en' ? 'joint swelling' : 'تور')
    expect(chief[0].text).not.toMatch(/reports|denies|أُبلغ|نُفي/)
  }
  e = answer(e, 'jointAche', false)
  e = addComplaint(e, 'jointSwelling')
  const lines = presentAll(overview(e), 'en')
  expect(lines[0].text).toContain('joint swelling')
  expect(lines.some((l) => l.text.includes('denies ' + byKey.get('jointAche')!.report.en))).toBe(true)
  expect(lines.at(-1)?.text).toMatch(/separate episode/)
})

test('a secondary path retains gated follow-ups, source, corrections and stale review', () => {
  let e = together('nausea', 'vomiting')
  e = answer(e, 'giVomit', true)
  e = answer(e, 'vomitPrelude', 'fictional detail')
  const [c] = e.complaints
  const id = assess(e, c).read('vomitPrelude')!.id
  expect(presentAll(overview(e), 'en').flatMap((l) => l.sources)).toContain(id)
  e = answer(e, 'giVomit', false)
  expect(overview(e).stale.map((i) => i.q.key)).toContain('vomitPrelude')
  expect(presentAll(overview(e), 'en').flatMap((l) => l.sources)).not.toContain(id)
  e = answer(e, 'giVomit', true)
  expect(assess(e, c).read('vomitPrelude')).toBeUndefined()
  e = split(e, c, ['giVomit'])
  expect(pathsFor(e.complaints[1])).toEqual(['nausea', 'vomiting'])
  expect(assess(e, e.complaints[1]).raw(byKey.get('vomitPrelude')!)?.stale).toBe(true)
  expect(assess(e, c).read('giVomit')).toBeUndefined()
})

test('same-episode co-occurrence warnings follow both answers and reverse on correction', () => {
  let e = answer(together('dyspnoea'), 'dyspNow', true)
  e = extendEpisode(e, e.complaints[0], 'wheeze')
  const paired = () => overview(e).warnings.filter((w) => w.rule.id === 'currentWheezeBreath')
  expect(paired()).toHaveLength(0)
  e = answer(e, 'wheezeNow', true)
  expect(paired()).toHaveLength(1)
  const ids = paired()[0].triggers.map((t) => t.answer.id)
  expect(ids).toHaveLength(2)
  expect(presentAll(overview(e), 'en', 'brief').flatMap((x) => x.sources)).toEqual(
    expect.arrayContaining(ids),
  )
  e = answer(e, 'dyspNow', false)
  expect(paired()).toHaveLength(0)
  expect(presentAll(overview(e), 'ar').flatMap((x) => x.sources)).not.toContain(ids[1])
})

test('merging partially overlapping paths retains each entry’s own wording', () => {
  let e = addComplaint(together('jointPain', 'jointSwelling'), 'jointSwelling', 'fictional swelling')
  e = extendEpisode(e, e.complaints[1], 'morningStiffness', 'fictional stiffness')
  const [a, b] = e.complaints
  const grouped = merge(e, a, b)
  expect(pathsFor(grouped.complaints[0])).toEqual(['jointPain', 'jointSwelling', 'morningStiffness'])
  expect(grouped.complaints[0].merged).toEqual([
    { episode: 2, wording: 'fictional swelling', additional: ['fictional stiffness'] },
  ])
  expect(b.additional?.[0].wording).toBe('fictional stiffness')
})

test('separate episodes, disputes and incompatible paths never collapse implicitly', () => {
  let e = addComplaint(together('jointPain'), 'jointSwelling')
  const [a, b] = e.complaints
  e = answer(answer(e, 'jointHot', false), 'jointHot', true, 1)
  expect(overview(e).items.filter((i) => i.q.key === 'jointHot')).toHaveLength(2)
  expect(() => extendEpisode(e, a, 'jointPain')).toThrow()
  expect(() => extendEpisode(e, a, 'headache')).toThrow()
  e = merge(e, a, b)
  const [c] = e.complaints
  expect(pathsFor(c)).toEqual(['jointPain', 'jointSwelling'])
  const v = overview(e),
    hot = byKey.get('jointHot')!
  const accounts = assess(e, c).accounts(hot)!
  expect(accounts.entries.map((a) => a.origin)).toEqual([1, 2])
  expect(v.disputedSafety.map((i) => i.q.key)).toContain('jointHot')
  expect(v.immediate).toBe(true)
  expect(presentAll(v, 'en').flatMap((l) => l.sources)).toEqual([c.id])
  e = resolve(e, c, hot, accounts.entries[1].id)
  expect(overview(e).warnings.some((w) => w.triggers.some((t) => t.q === hot))).toBe(true)
  const d = addComplaint(e, 'jointPain')
  expect(assess(d, d.complaints[1]).read('jointHot')).toBeUndefined()
})
