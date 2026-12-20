import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { resolve } from '../src/engine/session'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
const langs = ['en', 'ar'] as const
const factual = ['brief', 'standard', 'long'] as const
const path = 'recurrentInfections'

test('recurrence, persistence and unusual illness are distinct reports, never inferred from the picker or prose', () => {
  for (const term of ['recurrent infections', 'frequent infections', 'عدوى متكررة', 'تجيني عدوى كل شوي'])
    expect(suggest(term)[0].id).toBe(path)
  const { view, set, write, all } = history(path)
  expect(view().safety).toContain(q('haemInfections'))
  expect(view().visible).not.toContain(q('infectionSites'))
  for (const status of ['unasked', 'unsure', 'unknown', 'na', 'declined'] as const) {
    write('haemInfections', { status })
    expect(view().gaps.includes(q('haemInfections'))).toBe(status !== 'na')
    expect(view().visible.includes(q('infectionSites'))).toBe(['unsure', 'unknown'].includes(status))
    expect(view().visible).not.toContain(q('infectionClear'))
    expect(all().warnings).toHaveLength(0)
  }
  set('haemInfections', false)
  set('infectionEarlier', true)
  set('infectionEarlierDetail', 'childhood infections, now well')
  set('infectionTests', true)
  set('infectionResults', 'unconfirmed sepsis')
  expect(all().warnings).toHaveLength(0)
  expect(reasoning(all(), 'en')[0].comparisons).toHaveLength(0)
  for (const [key, detail] of [
    ['infectionPersistent', 'infectionPersistentDetail'],
    ['infectionUnusual', 'infectionUnusualDetail'],
    ['haemInfections', 'infectionFrequency'],
  ]) {
    set(key, true)
    expect(view().gaps).toContain(q(detail))
    set(detail, 'fictional pattern')
    expect(all().warnings.map((w) => w.rule.id)).toEqual(['infectionReview'])
    expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual([key])
    set(key, false)
    expect(view().read(detail)).toBeUndefined()
    expect(all().warnings).toHaveLength(0)
  }
  expect(view().read('infectionEarlierDetail')).toBeDefined()
})

test('recurrence branches distinguish number of days, site, symptom-free intervals and prior care', () => {
  const { set, view, all, write } = history(path, path)
  set('haemInfections', true)
  set('infectionDays', 0)
  for (const n of [-1, 1.5, 8]) expect(() => set('infectionDays', n)).toThrow('Invalid answer')
  for (const lang of langs)
    expect(presentAll(all(), lang, 'long').flatMap((l) => l.sources)).toContain(
      view().read('infectionDays')!.id,
    )
  set('infectionDays', 7)
  set('infectionDistribution', 'mixed')
  set('infectionClear', false)
  set('infectionResidual', 'residual cough')
  set('infectionClear', true)
  expect(view().read('infectionResidual')).toBeUndefined()
  set('infectionIntervals', 'two weeks')
  set('haemInfections', true, 1)
  set('infectionClear', false, 1)
  expect(view(1).read('infectionDays')).toBeUndefined()
  expect(view(1).read('infectionDistribution')).toBeUndefined()
  expect(view(1).read('infectionResidual')).toBeUndefined()
  expect(view(1).visible).not.toContain(q('infectionIntervals'))
  for (const [key, detail] of [
    ['infectionAdmission', 'infectionAdmissionDetail'],
    ['infectionAntibiotic', 'infectionCourses'],
    ['infectionTests', 'infectionResults'],
    ['infectionDevice', 'infectionDeviceDetail'],
    ['measured', 'temperature'],
    ['weightLoss', 'weightLossDetail'],
    ['bleedEpisode', 'bleedSites'],
  ]) {
    set(key, true)
    set(detail, 'fictional care')
    expect(view(1).read(detail)).toBeUndefined()
    write(key, { status: 'declined' })
    set(key, true)
    expect(view().stale).toContain(q(detail))
    expect(view().read(detail)).toBeUndefined()
  }
  set('haemInfections', false)
  set('haemInfections', true)
  expect(view().gaps).toContain(q('infectionClear'))
  expect(view().read('infectionDays')).toBeUndefined()
  expect(view(1).read('infectionClear')).toMatchObject({ value: false })
  for (const lang of langs)
    expect(
      presentAll(all(), lang, 'long')
        .map((l) => l.text)
        .join(' '),
    ).not.toMatch(/fictional care|two weeks|residual cough/)
})

test('direct safety reports do not depend on recurrence, confirmation, fever measurement or a completed history', () => {
  const { all, set, view, write, encounter } = history(path)
  set('haemInfections', false)
  for (const [key, rule] of [
    ['giAlertness', 'giAlertness'],
    ['giBreathing', 'giBreathing'],
    ['rapidDecline', 'infectionDecline'],
    ['bleedHeavy', 'ongoingLoss'],
    ['bleedUncontrolled', 'ongoingLoss'],
  ]) {
    set(key, true)
    expect(all().warnings.map((w) => w.rule.id)).toEqual([rule])
    expect(all().immediate).toBe(true)
    expect(overview(acknowledge(encounter(), all().warnings[0].fingerprint)).warnings[0].seen).toBe(true)
    set(key, false)
    expect(all().warnings).toHaveLength(0)
  }
  set('feverImmune', true)
  set('infectionDrugTiming', 'last week')
  expect(all().warnings).toHaveLength(0)
  for (const key of ['infectionUnwell', 'surfaceFever']) {
    set(key, true)
    expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual([key, 'feverImmune'])
    expect(all().warnings[0].rule.refs).toContain('infectionTreatment')
    write(key, { status: 'unknown' })
    expect(all().warnings).toHaveLength(0)
  }
  set('surfaceFever', true)
  set('giFever', false)
  expect(view().conflicts).toEqual(new Set(['surfaceFever', 'giFever']))
  expect(all().warnings[0].rule.id).toBe('infectionImmunity')
  for (const lang of langs)
    for (const format of factual)
      expect(presentAll(all(), lang, format).flatMap((l) => l.sources)).not.toContain(
        view().read('surfaceFever')!.id,
      )
  write('feverImmune', { status: 'unsure' })
  expect(view().read('infectionDrugTiming')).toBeUndefined()
  expect(all().warnings).toHaveLength(0)
})

test('shared history requires episode-specific timing and reconfirmation after a source dispute', () => {
  const { all, view, set, encounter } = history(path, path, 'oralUlcers')
  const triggers = () => all().warnings.map((w) => w.triggers.map((t) => [t.c.episode, t.q.key]))
  set('immuneHistory', true)
  const shared = all().shared.read('immuneHistory')!.id
  set('immuneDetails', 'previous treatment')
  set('immuneDuring', true)
  set('infectionUnwell', true, 1)
  expect(triggers()).toEqual([])
  expect(view(1).safety).toContain(q('immuneDuring'))
  expect(view(2).read('immuneHistory')?.id).toBe(shared)
  expect(referenceFor(q('immuneHistory'), path)).toBe('infectionTreatment')
  set('immuneDuring', true, 1)
  expect(triggers()).toEqual([
    [
      [2, 'infectionUnwell'],
      [2, 'immuneHistory'],
      [2, 'immuneDuring'],
    ],
  ])
  set('immuneHistory', false, 1, 'collateral')
  expect(all().shared.disputes.has('immuneHistory')).toBe(true)
  expect(triggers()).toEqual([])
  const settled = overview(resolve(encounter(), undefined, q('immuneHistory'), shared))
  expect(settled.warnings).toHaveLength(0)
  for (const { view } of settled.episodes.slice(0, 2)) {
    expect(view.read('immuneDuring')).toBeUndefined()
    expect(view.stale).toContain(q('immuneDuring'))
  }
})

test('two oncology histories keep shared attribution, explicit overlap, teaching and corrections traceable in four formats', () => {
  const { all, set, view, write } = history('weightLoss', path)
  set('weightDown', true)
  set('lossIntent', 'partial')
  set('lossBeyondPlan', '2 kg beyond the goal')
  set('lossAmount', '4 kg over three months')
  set('lossAssessed', true)
  set('lossExplanation', 'pending')
  set('earlyFull', true)
  set('lossFullDetail', 'half a meal')
  set('nodeEpisode', true)
  set('nodeSites', 'left armpit')
  set('lossNodeOverlap', false)
  set('pastCancer', true)
  set('oncologyCare', 'care five years ago')
  set('oncologyTiming', 'weight stable until spring')
  expect(view(1).read('oncologyTiming')).toBeUndefined()
  expect(view(1).read('weightLoss')).toBeUndefined()
  set('oncologyTiming', 'bouts began last winter', 1)
  set('haemInfections', true, 1, 'collateral')
  set('infectionSites', 'skin and chest', 1)
  set('infectionFrequency', 'three bouts in winter', 1)
  set('infectionClear', true, 1)
  set('infectionIntervals', 'a month between bouts', 1)
  set('infectionDays', 0, 1)
  set('weightLoss', true, 1)
  set('infectionWeightOverlap', false, 1)
  set('bruiseEasy', false, 1)
  write('bleedEpisode', { status: 'unsure' }, 1)
  set('infectionTests', true, 1)
  set('infectionResults', 'no result recalled', 1)
  const before = all()
  const key = (id: string) => {
    const item = before.items.find((i) => i.view.read(i.q.key)?.id === id)!
    if (!item) return 'entry.' + before.episodes.find((e) => e.c.id === id)!.c.episode
    expect(item.view.read(item.q.key)).toMatchObject({ status: 'answered', stale: false })
    return (item.c?.episode ?? 'shared') + '.' + item.q.key
  }
  const removed = before.items
    .filter((i) =>
      [
        'lossFullDetail',
        'lossNodeOverlap',
        'lossBeyondPlan',
        'lossExplanation',
        'oncologyCare',
        'oncologyTiming',
        'infectionIntervals',
        'infectionResults',
        'infectionWeightOverlap',
      ].includes(i.q.key),
    )
    .map((i) => i.view.read(i.q.key)!.id)
  set('earlyFull', false)
  set('nodeEpisode', false)
  set('lossIntent', 'planned')
  set('pastCancer', false, 1)
  set('infectionTests', false, 1)
  set('haemInfections', false, 1, 'collateral')
  const after = all()
  expect(after.warnings).toEqual([])
  expect(before.warnings).toHaveLength(3)
  for (const lang of langs) {
    for (const format of factual) {
      const rows = presentAll(before, lang, format)
      const ids = rows.flatMap((r) => r.sources)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((r) => r.sources))
      expect(new Set(ids).size).toBe(ids.length)
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      for (const k of [
        '1.lossNodeOverlap',
        '2.infectionWeightOverlap',
        '2.infectionSites',
        'shared.pastCancer',
      ])
        expect(ids.map(key)).toContain(k)
      expect(rows.map((r) => r.text).join(' ')).not.toMatch(
        /lymphoma|leukemia|sepsis|لمفومة|ابيضاض|إنتان/i,
      )
      expect(rows.map((r) => r.sources.map(key).join('+') + ' | ' + r.text).join('\n')).toMatchSnapshot(
        lang + ' ' + format,
      )
      const revised = presentAll(after, lang, format)
      expect(changed(factualOriginal(rows), factualOriginal(revised))).toBe(true)
      for (const id of removed) expect(revised.flatMap((r) => r.sources)).not.toContain(id)
    }
    const cards = reasoning(before, lang).flatMap((e) => e.comparisons)
    expect(cards[2].gaps.map((g) => g.q.key)).toContain('bleedEpisode')
    expect(cards[2].differences.map(key)).toEqual(['2.bruiseEasy'])
    expect(
      cards.map((c) => [
        c.title,
        c.pattern,
        c.ref,
        c.support.map(key),
        c.differences.map(key),
        c.context.map(key),
        c.gaps.map((g) => g.q.key),
      ]),
    ).toMatchSnapshot(lang + ' reasoning')
    const revised = reasoning(after, lang).flatMap((e) => e.comparisons)
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
    for (const c of revised)
      for (const id of removed) expect([...c.context, ...c.support, ...c.differences]).not.toContain(id)
  }
})
