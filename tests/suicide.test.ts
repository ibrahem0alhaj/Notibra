import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
test('a wish, current thoughts, plans and interrupted actions cannot supply each other or a diagnosis', () => {
  const { view, set, write, all, text } = history('suicide', 'suicide', 'selfHarm', 'anxiety')
  for (const term of ['suicidal ideation', 'suicide attempt', 'أفكار انتحارية', 'أبي أموت', 'انتحار'])
    expect(suggest(term)[0].id).toBe('suicide')
  expect(referenceFor(q('duration'), 'suicide')).toBe('suicideInquiry')
  expect(text()).toContain('possible suicidal thoughts or actions')
  set('suicideStress', 'Concern about a relative who mentioned suicide')
  expect(all().alertCount).toBe(0)
  expect(view().read('suicideNow')).toBeUndefined()
  set('deathWish', true)
  set('thoughtTiming', 'last month')
  write('suicideEarlier', { status: 'unsure' }, 1)
  expect(view().read('suicideEarlier')).toBeUndefined()
  expect(view(1).read('thoughtTiming')).toBeUndefined()
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['deathWishReview'])
  expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
  set('suicideNow', false, 3)
  write('suicidePlan', { status: 'declined' }, 2)
  set('suicideIntent', false)
  set('suicideAction', true, 1)
  set('actionTime', 'stopped yesterday', 1)
  set('actionOutcome', 'interrupted and reviewed', 1)
  set('suicideOverlap', true, 1)
  set('overlapSequence', 'after the event', 1)
  expect(all().warnings.map((w) => w.triggers[0].c.episode)).toEqual([1, 2])
  expect(all().safety.filter((i) => i.q.key === 'suicidePlan')).toHaveLength(1)
  expect(view(1).read('pastAttempt')).toBeUndefined()
  expect(view().read('suicideAction')).toBeUndefined()
  expect(text()).not.toMatch(/suicide attempt|suicide plan|deliberate self-harm|low risk|caused by/i)
  expect(text('ar')).not.toMatch(/محاولة انتحار|خطّة للانتحار|بسبب/)
  set('suicideAction', false, 1)
  set('suicideOverlap', false, 1)
  expect(text()).not.toMatch(/yesterday|interrupted and reviewed|after the event/)
  expect(text()).toContain('last month')
  set('deathWish', false)
  expect(all().alertCount).toBe(0)
})

test('only current details follow shared parents, including disputed answers corrected from another history', () => {
  const { set, all, view, encounter, text } = history('selfHarm', 'suicide', 'depressiveSymptoms')
  set('suicideNow', true, 2)
  set('currentThoughtCourse', 'persistent today')
  set('suicidePlan', true, 1)
  set('currentPlanTiming', 'time unclear', 1)
  set('harmAccess', true)
  set('accessContext', 'recent change', 1)
  set('earlierPlan', true, 1)
  set('earlierPlanTiming', 'weeks ago', 1)
  expect(view(1).read('currentThoughtCourse')).toBe(view().read('currentThoughtCourse'))
  expect(all().warnings.map((w) => w.rule.id)).toEqual([
    'currentThoughts',
    'planOrIntent',
    'meansAccess',
    'earlierPlanOrIntent',
  ])
  set('suicidePlan', false, 2, 'collateral')
  const dispute = all()
  expect(dispute.immediate).toBe(true)
  expect(dispute.disputedSafety.map((i) => i.q.key)).toEqual(['suicidePlan'])
  const entries = dispute.shared.accounts(q('suicidePlan'))!.entries
  for (const lang of ['en', 'ar'] as const) {
    const ids = presentAll(dispute, lang).flatMap((l) => l.sources)
    expect(entries.every((a) => !ids.includes(a.id))).toBe(true)
    expect(text(lang)).not.toContain('time unclear')
  }
  const selected = overview(resolve(encounter(), undefined, q('suicidePlan'), entries[0].id))
  expect(selected.shared.safety).toContain(q('currentPlanTiming'))
  expect(selected.warnings.filter((w) => w.rule.id === 'planOrIntent')).toHaveLength(1)
  set('suicideNow', false, 2)
  set('harmAccess', false, 1)
  expect(text()).not.toMatch(/persistent today|recent change/)
  expect(text()).toContain('weeks ago')
})

test('a first-hand statement warrants review even when denied, without imputing intent', () => {
  const { all, set, write, view, text } = history('suicide', 'suicide')
  set('spokeOfSuicide', false)
  set('mentalWitness', true)
  set('heardSuicide', true)
  set('heardTiming', 'reported a concern after lunch')
  expect(view().conflicts).toEqual(new Set(['spokeOfSuicide', 'heardSuicide', 'heardTiming']))
  expect(all().warnings[0].triggers[0].answer.source).toBe('collateral')
  expect(text()).not.toMatch(/lunch|reports hearing|denies telling|suicidal intent/)
  expect(reasoning(all(), 'ar')[0].comparisons).toEqual([])
  write('spokeOfSuicide', { status: 'unsure' })
  expect(text()).toContain('Collateral account')
  expect(text('ar')).toContain('بحسب المرافق')
  expect(text()).toContain('after lunch')
  set('mentalWitness', false)
  expect(all().alertCount).toBe(0)
  expect(text()).not.toContain('after lunch')
  set('mentalWitness', true)
  expect(view().read('heardSuicide')).toBeUndefined()
  set('heardSuicide', true)
  expect(view().safety).toContain(q('heardTiming'))
  expect(view(1).visible).not.toContain(q('heardSuicide'))
  expect(text()).not.toContain('after lunch')
})

test.each([
  ['earlierIntent', 'earlierPlanOrIntent'],
  ['earlierPlan', 'earlierPlanOrIntent'],
  ['suicidePreparation', 'preparationOrAction'],
  ['suicideAction', 'preparationOrAction'],
  ['spokeOfSuicide', 'suicideCommunication'],
  ['heardSuicide', 'suicideCommunication'],
])('%s alone needs immediate supervision and can be corrected', (key, rule) => {
  const { set, write, view, all, encounter } = history('suicide', 'suicide')
  set('suicideNow', false)
  set('supportNow', true)
  set('reasonsToLive', 'family')
  if (key === 'heardSuicide') set('mentalWitness', true, 1)
  set(key, true, 1)
  const before = all()
  expect(before.immediate).toBe(true)
  expect(before.warnings.map((w) => w.rule.id)).toEqual([rule])
  const warning = before.warnings[0]
  expect(warning.triggers[0].c.episode).toBe(2)
  expect(warning.triggers[0].answer).toEqual(view(1).read(key))
  expect(overview(acknowledge(encounter(), warning.fingerprint)).warnings[0].seen).toBe(true)
  for (const status of ['declined', 'unknown', 'unsure', 'unasked', 'na'] as const) {
    write(key, { status }, 1)
    expect(all().alertCount).toBe(0)
    expect(view(1).safety.includes(q(key))).toBe(status !== 'na')
  }
  set(key, false, 1)
  expect(all().alertCount).toBe(0)
})
