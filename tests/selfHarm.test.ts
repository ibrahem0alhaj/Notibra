import { expect, test } from 'vitest'
import { safetyPaths, suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const q = (key: string) => byKey.get(key)!

test('a deliberate act, its purpose, intent then, and safety now are distinct', () => {
  const { all, view, set, write, text } = history('selfHarm', 'selfHarm', 'depressiveSymptoms')
  for (const term of ['self harm', 'NSSI', 'self-injury', 'أذيت نفسي', 'إيذاء النفس'])
    expect(suggest(term)[0].id).toBe('selfHarm')
  expect(referenceFor(q('otherStart'), 'selfHarm')).toBe('harmContext')
  expect(all().warnings).toEqual([])
  expect(text()).toContain('possible self-harm')
  expect(view().visible).not.toContain(q('harmIntentThen'))
  write('harmEpisode', { status: 'unsure' })
  expect(view().safety).toContain(q('harmIntentThen'))
  set('harmIntentThen', true)
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['harmIntentThen'])
  set('harmEpisode', true)
  expect(view().stale).toContain(q('harmIntentThen'))
  set('harmTime', 'yesterday evening')
  set('harmMeaning', 'wanted relief')
  set('harmExpectation', 'uncertain what would happen')
  set('harmIntentThen', false)
  set('harmUrges', true)
  set('harmUrgePattern', 'lasting longer')
  set('priorHarm', true)
  set('priorHarmCourse', 'once last winter')
  set('suicideIntent', true, 2)
  set('recentHarm', true)
  set('recentHarmTime', 'reviewed today')
  set('supportNow', true)
  expect(view(1).read('harmTime')).toBeUndefined()
  expect(view(2).read('recentHarmTime')).toEqual(view().read('recentHarmTime'))
  expect(all().warnings.map((w) => w.rule.id)).toEqual([
    'planOrIntent',
    'recentInjury',
    'harmEventReview',
    'priorHarmReview',
  ])
  expect(text()).toContain('denies intent to die at the time')
  expect(text()).not.toMatch(/suicide attempt|non.?suicidal|risk level|low risk|safe to/i)
  expect(reasoning(all(), 'en')[0].comparisons[0].context).toContain(view().read('harmIntentThen')!.id)
  write('harmEpisode', { status: 'declined' })
  expect(view().safety).toContain(q('harmEpisode'))
  expect(view().queue).not.toContain(q('harmEpisode'))
  expect(text()).not.toMatch(/yesterday|wanted relief|uncertain what|intent to die at the time/)
  expect(
    all()
      .warnings.find((w) => w.rule.id === 'harmEventReview')!
      .triggers.map((t) => t.q.key),
  ).toEqual(['harmUrges'])
  for (const phrase of ['lasting longer', 'once last winter', 'reviewed today'])
    expect(text()).toContain(phrase)
  set('harmUrges', false)
  set('priorHarm', false)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['planOrIntent', 'recentInjury'])
  set('suicideIntent', false, 1)
  set('recentHarm', false)
  expect(all().alertCount).toBe(0)
  set('harmEpisode', true)
  expect(view().safety).toContain(q('harmTime'))
  expect(text()).not.toMatch(/yesterday|wanted relief|lasting longer|winter|today/)
  set('harmEpisode', false)
  set('priorHarm', true)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['priorHarmReview'])
  expect(all().immediate).toBe(false)
  expect(view().read('priorHarmCourse')).toBeUndefined()
  set('actSoon', true)
  expect(all().immediate).toBe(true)
  set('actSoon', false)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['priorHarmReview'])
})

test.each(safetyPaths)(
  '%s keeps witness observations separate and urgent while accounts disagree',
  (path) => {
    const { all, view, set, text } = history(path, 'substanceUse')
    set('injuryConcern', false)
    expect(() => set('observedInjury', true)).toThrow(/Inactive/)
    set('mentalWitness', true)
    expect(() => set('observedInjury', true, 0, 'patient')).toThrow(/Witness/)
    set('observedInjury', true)
    set('observedPoison', true)
    set('observedUseBreathing', true)
    set('observedCourse', 'arrived later')
    expect(view().conflicts).toEqual(new Set(['observedInjury', 'injuryConcern']))
    expect(view(1).read('mentalWitness')).toBeUndefined()
    expect(view(1).read('possiblePoison')).toBeUndefined()
    expect(all().warnings.map((w) => w.rule.id)).toEqual([
      'injuryReview',
      'poisoningConcern',
      'breathingOrAwareness',
    ])
    for (const w of all().warnings) expect(w.triggers[0].answer.source).toBe('collateral')
    for (const lang of ['en', 'ar'] as const) {
      expect(text(lang)).toContain(lang === 'ar' ? 'بحسب المرافق' : 'Collateral account')
      for (const mode of ['brief', 'standard', 'long'] as const) {
        const ids = presentAll(all(), lang, mode).flatMap((l) => l.sources)
        for (const k of view().conflicts) expect(ids).not.toContain(view().read(k)!.id)
      }
    }
    set('mentalWitness', false)
    expect(all().alertCount).toBe(0)
    expect(view().conflicts.size).toBe(0)
    set('mentalWitness', true)
    expect(view().stale).toContain(q('observedInjury'))
    expect(view().safety).toContain(q('observedInjury'))
    expect(text()).not.toContain('arrived later')
  },
)

for (const path of safetyPaths) {
  test.each([
    ['actSoon', 'actingSoon'],
    ['injuryConcern', 'injuryReview'],
    ['bleedHeavy', 'ongoingLoss'],
    ['bleedUncontrolled', 'ongoingLoss'],
    ['possiblePoison', 'poisoningConcern'],
    ['useBreathing', 'breathingOrAwareness'],
    ['useAwareness', 'breathingOrAwareness'],
    ['changeSeizure', 'breathingOrAwareness'],
    ['unresponsiveNow', 'sleepEmergency'],
    ['breathingStoppedNow', 'sleepEmergency'],
  ])(path + ' checks %s even with no reported intent', (key, id) => {
    const { all, set, view, write, encounter } = history(path, path)
    expect(pathwayAlerts[path]).toEqual(expect.arrayContaining(pathwayAlerts.depressiveSymptoms))
    set('suicideIntent', false)
    set('existingSafetyPlan', true)
    set(key, true, 1)
    const active = all()
    expect(active.warnings.map((w) => w.rule.id)).toEqual([id])
    expect(active.immediate).toBe(true)
    const w = active.warnings[0]
    expect(w.triggers[0].answer).toEqual(view(1).read(key))
    expect(overview(acknowledge(encounter(), w.fingerprint)).warnings[0].seen).toBe(true)
    for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
      write(key, { status }, 1)
      expect(all().alertCount).toBe(0)
      expect(view(1).safety.includes(q(key))).toBe(status !== 'na')
    }
    set(key, false, 1)
    expect(all().alertCount).toBe(0)
  })
}
