import { expect, test } from 'vitest'
import { mentalPaths, suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { reasoning } from '../src/engine/reasoning'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
test('worry, fear and avoidance are independent, with reversible context', () => {
  const { view, all, text, set, write } = history('anxiety', 'anxiety')
  for (const term of ['anxiety', 'worry', 'on edge', 'anxity', 'قلق', 'توتر', 'شايل هم'])
    expect(suggest(term)[0].id).toBe('anxiety')
  expect(referenceFor(q('duration'), 'anxiety')).toBe('anxietyHistory')
  expect(view().visible).not.toContain(q('lowMood'))
  set('anxious', false)
  set('worry', true)
  set('worryTopics', 'work and home')
  set('worryControl', true)
  set('worryRelief', 'walking')
  set('anxietyCourse', 'most evenings')
  set('specificFear', false)
  expect(view().visible).not.toContain(q('fearSetting'))
  set('avoidance', true)
  set('avoidedActivities', 'long bus trips')
  set('fearSurge', true)
  set('surgeTiming', 'over minutes')
  set('bodyChanges', true)
  set('bodySequence', 'hands trembled first', 0, 'collateral')
  set('anxietyLowMood', true)
  set('anxietyMoodTiming', 'a week later')
  expect(view(1).read('avoidance')).toBeUndefined()
  expect(all().warnings).toEqual([])
  expect(text()).toContain('The patient denies anxiety or tension')
  expect(text('ar')).toContain('بحسب المرافق')
  expect(text()).not.toMatch(/panic disorder|phobia|generalized anxiety|caused by/i)
  expect(reasoning(all(), 'ar')[0].comparisons[0].support).toContain(view().read('worryControl')!.id)
  set('worry', false)
  expect(view().read('worryRelief')).toBeUndefined()
  expect(text()).not.toMatch(/walking|work and home|most evenings/)
  expect(text()).toContain('long bus trips')
  expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
  set('worry', true)
  expect(view().read('worryControl')).toBeUndefined()
  expect(view().stale).toContain(q('worryRelief'))
  set('worryControl', true)
  expect(view().gaps).toContain(q('worryRelief'))
  set('avoidance', false)
  set('fearSurge', false)
  write('bodyChanges', { status: 'declined' })
  set('anxietyLowMood', false)
  expect(text()).not.toMatch(/long bus trips|over minutes|hands trembled first|a week later/)
})

test('anxiety cannot explain away physical warning signs, or duplicate shared safety evidence', () => {
  const { set, all, view, text } = history('depressiveSymptoms', 'anxiety', 'dyspnoea')
  expect(pathwayAlerts.anxiety).toEqual(expect.arrayContaining(pathwayAlerts.depressiveSymptoms))
  set('anxious', true, 1)
  set('suicideNow', true, 1)
  set('speech', true, 1)
  set('now', true, 1)
  set('dyspNow', true, 1)
  set('dyspRest', true, 1)
  const alerts = () => all().warnings.map((w) => w.rule.id)
  expect(alerts().sort()).toEqual([
    'currentChestBreath',
    'currentThoughts',
    'dyspRest',
    'ongoing',
    'speech',
  ])
  expect(
    all()
      .warnings.find((w) => w.rule.id === 'currentChestBreath')!
      .triggers.map((t) => t.c.episode),
  ).toEqual([2, 2])
  set('dyspNow', false, 1)
  expect(view(1).conflicts).toEqual(new Set(['speech', 'dyspNow']))
  expect(text()).not.toMatch(/breathless|dyspnoea at rest/)
  expect(alerts()).toEqual(['currentThoughts', 'ongoing', 'speech'])
  set('dyspNow', true, 2)
  expect(
    all()
      .warnings.find((w) => w.rule.id === 'currentChestBreath')!
      .triggers.map((t) => t.c.episode),
  ).toEqual([2, 3])
  set('speech', false, 1)
  set('now', false, 1)
  set('dyspNow', true, 1)
  expect(view(1).stale).toContain(q('dyspRest'))
  expect(alerts()).toEqual(['currentThoughts'])
  set('anxious', false, 1)
  expect(alerts()).toEqual(['currentThoughts'])
  set('suicideNow', false)
  expect(alerts()).toEqual([])
})

test.each(mentalPaths)(
  'all conditional mental health details in %s require fresh evidence after a correction',
  (path) => {
    const covered = new Set<string>()
    const exercise = (parent: string, prerequisites: string | string[] = [], positive = true) => {
      // Denials from an earlier case can conflict with a later independent safety answer.
      const { set, view, all, write, lines } = history(path)
      for (const key of [prerequisites].flat()) set(key, true)
      set(parent, positive)
      for (const child of view().visible.filter((q) => q.gate && !covered.has(q.key))) {
        const value =
          child.field.type === 'binary'
            ? true
            : child.field.type === 'number'
              ? child.field.min
              : child.field.type === 'choice'
                ? Object.keys(child.field.options)[0]
                : 'fictional detail'
        covered.add(child.key)
        set(child.key, value)
        const id = view().read(child.key)!.id
        expect(lines().flatMap((l) => l.sources)).toContain(id)
        write(parent, { status: 'declined' })
        expect(view().read(child.key)).toBeUndefined()
        for (const lang of ['ar', 'en'] as const) {
          expect(lines(lang).flatMap((l) => l.sources)).not.toContain(id)
          for (const card of reasoning(all(), lang).flatMap((r) => r.comparisons))
            expect([...card.support, ...card.differences, ...card.context]).not.toContain(id)
        }
        set(parent, positive)
        expect(view().stale).toContain(child)
        expect(view().gaps).toContain(child)
      }
      set(parent, false)
    }
    for (const item of history(path).view().visible)
      if (
        (item.scope === 'complaint' || item.relevantTo?.includes(path)) &&
        item.field.type === 'binary'
      )
        exercise(item.key)
    if (path === 'suicide') exercise('heardSuicide', 'mentalWitness')
    if (path === 'anxiety') exercise('worryControl', 'worry')
    if (path === 'hallucinations') exercise('sensorySleep', 'hearVoices')
    if (path === 'substanceUse') {
      exercise('useShift', 'useEpisode')
      exercise('useOverlap', 'useEpisode')
      exercise('injectedUse', 'useEpisode')
      exercise('sharedKit', ['useEpisode', 'injectedUse'])
    }
    if (path === 'sleepDisturbance') {
      exercise('sleepOpportunity', undefined, false)
      exercise('sleepInitiation', 'sleepDifficulty')
      exercise('sleepInterrupted', 'sleepDifficulty')
      exercise('observedBreathingChange', 'mentalWitness')
    }
    const expected = [...byKey.values()].filter(
      (q) => q.gate && (q.symptom === path || q.also?.includes(path) || q.relevantTo?.includes(path)),
    )
    expect(covered).toEqual(new Set(expected.map((q) => q.key)))
  },
)
