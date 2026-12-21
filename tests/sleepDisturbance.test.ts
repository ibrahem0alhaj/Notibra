import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { reasoning } from '../src/engine/reasoning'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
test('sleep opportunity, duration, difficulty, need and daytime alertness have independent evidence', () => {
  const { set, view, all, write, text } = history('sleepDisturbance', 'sleepDisturbance', 'mania')
  for (const word of ['insomnia', "can't sleep", 'hypersomnia', 'أَرَق', 'نومي متقطع', 'أنام كثير'])
    expect(suggest(word).map((p) => p.id)).toEqual(['sleepDisturbance'])
  for (const term of ['reduced need for sleep', 'أنام قليل وما أتعب'])
    expect(suggest(term).map((p) => p.id)).toEqual(['mania', 'sleepDisturbance'])
  expect(referenceFor(q('otherStart'), 'sleepDisturbance')).toBe('sleepInterview')
  expect(view().visible).not.toContain(q('sleepLatency'))
  expect(text()).not.toMatch(/insomnia|apnoea|mania|difficulty falling/i)
  expect(() => set('sampleSleep', 25)).toThrow()
  set('sampleSleep', 0)
  set('sleepOpportunity', false)
  set('sleepBarriers', 'night shift')
  expect(reasoning(all(), 'en')[0].comparisons[0].support).toEqual([view().read('sleepOpportunity')!.id])
  set('sleepDifficulty', true)
  set('sleepInitiation', true)
  set('sleepLatency', 'two hours')
  set('sleepInterrupted', true)
  set('sleepContinuity', 'twice nightly')
  set('earlyWaking', true)
  set('wakeTime', 'around dawn')
  set('sleepNeed', false)
  set('dayFatigue', true)
  set('sleepyDay', false)
  set('dozing', false)
  set('energyRise', true)
  expect(view().conflicts.size).toBe(0)
  expect(all().alertCount).toBe(0)
  expect(text()).toContain('was 0.')
  set('sleepOpportunity', true)
  set('sleepNeed', true, 1)
  set('sleepDifficulty', false, 1)
  expect(all().alertCount).toBe(0)
  set('energyRise', true, 1)
  expect(all().warnings[0].triggers.map((t) => t.c.episode)).toEqual([2, 2])
  set('energyRise', false, 1)
  write('sleepDifficulty', { status: 'declined' })
  expect(view().gaps).toContain(q('sleepDifficulty'))
  expect(view().queue).not.toContain(q('sleepDifficulty'))
  expect(text()).not.toMatch(/night shift|two hours|twice nightly/)
  expect(text()).toContain('around dawn')
  write('sleepDifficulty', { status: 'unsure' })
  expect(view().stale).toContain(q('sleepInitiation'))
  expect(view().visible).toContain(q('sleepInterrupted'))
  expect(view().visible).not.toContain(q('sleepContinuity'))
  expect(view(1).read('sampleSleep')).toBeUndefined()
  expect(view(2).visible).not.toContain(q('sleepLatency'))
  expect(all().alertCount).toBe(0)
})

test('respiratory sleep and private histories keep witness routes, denials and hazards separate', () => {
  const { set, write, all, view, text } = history(
    'sleepDisturbance',
    'sleepBreathing',
    'snoring',
    'depressiveSymptoms',
  )
  expect(pathwayAlerts.sleepDisturbance).toEqual(
    expect.arrayContaining(pathwayAlerts.depressiveSymptoms),
  )
  expect(view(1).visible).not.toContain(q('mentalWitness'))
  expect(view().visible).not.toContain(q('sleepWitness'))
  set('sleepStudy', true, 1)
  set('studyAccount', 'a home recording', 2)
  expect(view().read('studyAccount')!.id).toBe(view(1).read('studyAccount')!.id)
  set('sleepWitness', true, 1)
  set('sawPause', true, 1)
  set('pauseReport', false)
  set('mentalWitness', true)
  set('observedBreathingChange', true)
  set('breathingRecovery', 'breathing resumed')
  expect(view().conflicts.size).toBe(0)
  expect(view().read('breathingRecovery')!.source).toBe('collateral')
  expect(view(1).read('pauseReport')).toBeUndefined()
  expect(view(2).read('sawPause')).toBeUndefined()
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['sleepBreathingReview', 'sleepEvents'])
  set('suicideNow', true, 3)
  set('sleepyDay', false)
  set('drivingIncident', true)
  set('incidentHistory', 'missed a turn')
  set('sleepHazardNow', true)
  set('sleepHazardNow', false, 0, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toEqual(['sleepHazardNow'])
  expect(all().warnings.filter((w) => w.rule.id === 'currentThoughts')).toHaveLength(1)
  set('suicideNow', false)
  write('mentalWitness', { status: 'declined' })
  set('drivingIncident', false)
  expect(text()).not.toMatch(/missed a turn|breathing resumed|potentially dangerous/)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['sleepEvents'])
  expect(all().immediate).toBe(true)
  set('mentalWitness', true)
  expect(view().stale).toContain(q('observedBreathingChange'))
  expect(view(1).read('sawPause')).toMatchObject({
    status: 'answered',
    value: true,
    source: 'collateral',
  })
  set('sleepWitness', false, 1)
  set('sleepHazardNow', false)
  expect(all().alertCount).toBe(0)
})

test.each([
  ['sleepHazardNow', 'currentSleepHazard', true],
  ['unresponsiveNow', 'sleepEmergency', true],
  ['breathingStoppedNow', 'sleepEmergency', true],
  ['unsafeSleepiness', 'sleepSafety', false],
  ['drivingIncident', 'sleepSafety', false],
  ['wakingChoke', 'wakingChoke', false],
  ['pauseReport', 'sleepBreathingReview', false],
  ['observedBreathingChange', 'sleepBreathingReview', false],
  ['observedConfusion', 'attentionConcern', true],
  ['observedActivity', 'activityReview', true],
  ['observedDanger', 'witnessDanger', true],
] as const)(
  '%s remains independent of daytime sleepiness and general sleep history',
  (key, id, immediate) => {
    const { set, write, all, view } = history('sleepDisturbance')
    set('sleepyDay', false)
    write('sleepDifficulty', { status: 'declined' })
    if (q(key).witness) set('mentalWitness', true)
    if (q(key).observerOnly) expect(() => set(key, true, 0, 'patient')).toThrow(/Observer/)
    set(key, true)
    const before = all()
    expect(before.immediate).toBe(immediate)
    expect(before.warnings.map((w) => w.rule.id)).toEqual([id])
    const trigger = view().read(key)!.id
    for (const lang of ['ar', 'en'] as const)
      for (const format of ['brief', 'standard', 'long'] as const)
        expect(presentAll(before, lang, format).flatMap((r) => r.sources)).toContain(trigger)
    for (const status of ['unknown', 'declined', 'unsure', 'na', 'unasked'] as const) {
      write(key, { status })
      expect(all().alertCount).toBe(0)
      expect(view().safety.includes(q(key))).toBe(status !== 'na')
    }
    set(key, false)
    expect(all().warnings).toEqual([])
  },
)
