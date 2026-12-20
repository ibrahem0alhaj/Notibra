import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { referenceFor, sources } from '../src/content/sources'
import { reasoning } from '../src/engine/reasoning'
import { episodeLabels } from '../src/features/episodeLabels'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
const languages = ['en', 'ar'] as const

test('a possible gland is a history, never an examination or a diagnosis', () => {
  for (const term of [
    'swollen glands',
    'lymphadenopathy',
    'enlarged lymph nodes',
    'تضخّم العقد اللمفاوية',
    'غدد رقبتي منتفخة',
  ])
    expect(suggest(term)[0].id).toBe('lymphadenopathy')
  for (const term of ['lymphoma', 'اللمفومة'])
    expect(suggest(term).map((s) => s.id)).not.toContain('lymphadenopathy')
  const { all, write, set, view, text } = history('lymphadenopathy')
  for (const status of ['unasked', 'unknown', 'unsure', 'declined', 'na'] as const) {
    write('nodeEpisode', { status })
    expect(view().visible.includes(q('nodeSites'))).toBe(['unknown', 'unsure'].includes(status))
    expect(view().visible).not.toContain(q('nodeSize'))
    expect(view().safety.includes(q('nodeEpisode'))).toBe(status !== 'na')
    for (const lang of languages) {
      expect(text(lang)).toContain(
        lang === 'ar' ? 'احتمال تورّم العقد اللمفاوية' : 'possible lymph node swelling',
      )
      expect(reasoning(all(), lang)[0].comparisons).toEqual([])
    }
    expect(all().warnings).toEqual([])
  }
  write('nodeEpisode', { status: 'unsure' })
  set('nodeSites', 'near jaw', 0, 'collateral')
  expect(text()).toContain('Collateral account')
  set('nodeEpisode', true)
  expect(view().read('nodeSites')).toBeUndefined()
  set('nodeBasis', 'other')
  set('nodeSites', 'left neck', 0, 'collateral')
  set('nodeTender', false)
  expect(reasoning(all(), 'ar')[0].comparisons[0].context).toContain(view().read('nodeSites')!.id)
  set('nodeEpisode', false)
  expect(text()).toContain('denies a lump')
  for (const lang of languages)
    expect(text(lang)).not.toMatch(/jaw|left neck|lymphoma|لمفومة|examination|فحص/i)
})

test('airway and lump changes warn independently, including during a conflicting denial', () => {
  const { set, all, view, text } = history('lymphadenopathy')
  for (const key of ['nodeSwallow', 'dyspNow', 'speech']) {
    expect(view().safety).toContain(q(key))
    set(key, true)
    expect(all().immediate).toBe(true)
    expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual([key])
    set(key, false)
    expect(all().warnings).toEqual([])
  }
  set('nodeEpisode', false)
  for (const key of ['nodeGrowing', 'nodeCollar']) {
    set(key, true)
    expect(view().conflicts).toEqual(new Set(['nodeEpisode', key]))
    expect(text()).not.toContain('denies a lump')
    expect(all().warnings.map((w) => w.rule.id)).toEqual(['nodeChange'])
    expect(all().immediate).toBe(false)
    set(key, false)
    expect(view().conflicts.size).toBe(0)
    expect(all().warnings).toEqual([])
  }
  set('nodeEpisode', true)
  set('nodeAssessed', true)
  for (const key of ['nodeMultiple', 'nodePersistent', 'nodeFirm', 'nodeUnexplained']) {
    set(key, true)
    expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual([key])
    set(key, false)
    expect(all().warnings).toEqual([])
  }
  set('nodeUnexplained', true)
  set('nodeAssessed', false)
  expect(all().warnings).toEqual([])
  expect(view().stale).toContain(q('nodeUnexplained'))
})

test('site order, pain, local infection, previous history and exposure details need fresh answers', () => {
  const { set, view, text } = history('lymphadenopathy')
  set('nodeEpisode', true)
  for (const [parent, child] of [
    ['nodeMultiple', 'nodeSequence'],
    ['nodeTender', 'nodePainDetail'],
    ['nodePrior', 'nodePriorDetail'],
    ['nodeInfection', 'nodeInfectionDetail'],
    ['nodeAnimal', 'nodeAnimalDetail'],
    ['nodeVaccine', 'nodeVaccineDetail'],
    ['travel', 'travelInfo'],
    ['itch', 'itchTiming'],
    ['weightLoss', 'weightLossDetail'],
    ['measured', 'temperature'],
    ['measured', 'method'],
  ]) {
    set(parent, false)
    expect(view().visible).not.toContain(q(child))
    set(parent, true)
    expect(view().gaps).toContain(q(child))
    set(child, 'earlier this week')
    for (const lang of languages) expect(text(lang)).toContain('earlier this week')
    set(parent, false)
    expect(view().stale).toContain(q(child))
    set(parent, true)
    expect(view().gaps).toContain(q(child))
    expect(view().read(child)).toBeUndefined()
    for (const lang of languages) expect(text(lang)).not.toContain('earlier this week')
  }
})

test('systemic features require the same episode and an agreed source', () => {
  const { set, all, view, text } = history('lymphadenopathy', 'lymphadenopathy')
  set('nodeEpisode', true)
  set('nodeSites', 'left neck')
  set('nightSweats', true, 1)
  expect(view().visible).not.toContain(q('nodeSweatOverlap'))
  expect(all().warnings).toEqual([])
  for (const key of ['giFever', 'weightLoss', 'itch', 'nightSweats']) {
    set(key, true)
    const [warning] = all().warnings
    expect(warning.rule.id).toBe('nodeSystemic')
    expect(warning.triggers.map((t) => t.answer.id)).toEqual([
      view().read('nodeEpisode')!.id,
      view().read(key)!.id,
    ])
    set(key, false)
    expect(all().warnings).toEqual([])
  }
  set('nightSweats', true)
  set('nodeSweatOverlap', true)
  set('nodeEpisode', true, 1)
  set('nodeSites', 'right groin', 1)
  const labels = episodeLabels(all().episodes)
  expect(labels(all().episodes[0].c, 'en')).toContain('left neck')
  set('nodeEpisode', false, 0, 'collateral')
  expect(all().disputedSafety.map((t) => t.q.key)).toContain('nodeEpisode')
  expect(all().warnings).toHaveLength(1)
  expect(all().warnings[0].triggers.every((t) => t.c === all().episodes[1].c)).toBe(true)
  expect(view().read('nodeSweatOverlap')).toBeUndefined()
  for (const lang of languages) {
    expect(text(lang)).toContain('right groin')
    expect(text(lang)).not.toContain('left neck')
    expect(reasoning(all(), lang)[0].comparisons).toEqual([])
  }
})

test('shared immune history alone cannot supply timing or a measured temperature', () => {
  const { all, set, view, text } = history('lymphadenopathy', 'lymphadenopathy')
  set('immuneHistory', true)
  set('immuneDetails', 'previous treatment')
  set('immuneDuring', true)
  set('surfaceFever', true, 1)
  expect(all().warnings).toEqual([])
  expect(view(1).safety).toContain(q('immuneDuring'))
  set('immuneDuring', true, 1)
  expect(all().immediate).toBe(true)
  expect(all().warnings[0].triggers.map((t) => t.answer.scope)).toEqual([
    all().episodes[1].c.id,
    all().shared.read('immuneHistory')!.scope,
    all().episodes[1].c.id,
  ])
  set('giFever', false, 1)
  expect(view(1).conflicts.has('surfaceFever')).toBe(true)
  expect(all().immediate).toBe(true)
  set('immuneHistory', false)
  expect(all().warnings).toEqual([])
  expect(text()).not.toMatch(/previous treatment|highest temperature/)
  set('immuneHistory', true)
  for (const i of [0, 1]) expect(view(i).read('immuneDuring')).toBeUndefined()
  expect(referenceFor(q('giFever'), 'lymphadenopathy')).toBe('nodeReview')
  expect(sources.nodeReview.part).toContain('1.10.8')
})
