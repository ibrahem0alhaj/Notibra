import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
test('episode energy, mood, choices and sleep stay distinct from a previous high and depression', () => {
  const { set, view, all, text, write } = history('depressiveSymptoms', 'mania', 'mania')
  for (const word of ['manic episode', 'high mood', 'هوس', 'أفكاري تتسابق'])
    expect(suggest(word)[0].id).toBe('mania')
  expect(referenceFor(q('duration'), 'mania')).toBe('activityHistory')
  expect(text()).not.toMatch(/mania|bipolar|high energy|هوس/i)
  set('highEnergy', true)
  set('lessSleepNeed', true)
  set('moodSleep', true)
  set('moodSleepDetail', 'waking much earlier')
  expect(view(1).read('lessSleepNeed')!.id).toBe(view().read('lessSleepNeed')!.id)
  expect(view(1).read('sleepNeed')).toBeUndefined()
  expect(view(1).visible).not.toContain(q('moodSleep'))
  expect(view().visible).not.toContain(q('energyRise'))
  set('energyRise', true, 1)
  set('sampleSleep', 0, 1)
  set('sleepDifficulty', true, 1)
  set('sleepNeed', false, 1)
  set('rapidSpeech', true, 1)
  set('activityExamples', 'started several projects', 1)
  set('activityLow', true, 1)
  set('lowSequence', 'later', 1)
  set('activityPrevious', true, 1)
  set('activityInterval', 'well between spells', 1)
  expect(all().alertCount).toBe(0)
  expect(text()).toContain('waking much earlier')
  expect(view(2).read('sleepNeed')).toBeUndefined()
  expect(reasoning(all(), 'ar')[1].comparisons[0].differences).toContain(view(1).read('sleepNeed')!.id)
  set('sleepNeed', true, 1)
  expect(view(1).conflicts.size).toBe(0)
  set('restedCourse', 'two nights', 1)
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['energyRise', 'sleepNeed'])
  set('highEnergy', false)
  expect(view().read('lessSleepNeed')).toBeUndefined()
  expect(all().alertCount).toBe(1)
  write('sleepNeed', { status: 'unsure' }, 1)
  expect(view(1).safety).toContain(q('sleepNeed'))
  expect(all().alertCount).toBe(0)
  expect(text()).not.toContain('two nights')
  set('sleepNeed', true, 1)
  expect(view(1).stale).toContain(q('restedCourse'))
  expect(text()).not.toMatch(/two nights|mania|bipolar|risk score/i)
})
test('a direct observed change remains urgent during disagreement and inactive after withdrawal', () => {
  const { set, view, all, encounter } = history('mania', 'mania')
  set('overactivity', false)
  set('mentalWitness', true)
  expect(() => set('observedActivity', true, 0, 'patient')).toThrow(/Witness/)
  set('observedActivity', true)
  set('observedNights', 'awake at dawn')
  const disputed = all()
  expect(disputed.immediate).toBe(true)
  expect(disputed.warnings[0].triggers[0].answer.source).toBe('collateral')
  expect(view().conflicts).toEqual(new Set(['overactivity', 'observedActivity']))
  expect(reasoning(disputed, 'en')[0].comparisons).toEqual([])
  for (const lang of ['ar', 'en'] as const)
    for (const format of ['brief', 'standard', 'long'] as const) {
      const ids = presentAll(disputed, lang, format).flatMap((r) => r.sources)
      for (const key of view().conflicts) expect(ids).not.toContain(view().read(key)!.id)
    }
  expect(view(1).read('observedNights')).toBeUndefined()
  set('mentalWitness', false)
  expect(all().alertCount).toBe(0)
  set('mentalWitness', true)
  expect(view().stale.map((q) => q.key)).toEqual(
    expect.arrayContaining(['observedActivity', 'observedNights']),
  )
  expect(view().read('observedActivity')).toBeUndefined()
  set('activityDanger', true)
  set('activityDanger', false, 0, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toEqual(['activityDanger'])
  expect(all().immediate).toBe(true)
  const e = encounter()
  const id = view().accounts(q('activityDanger'))!.entries[0].id
  const restored = overview(resolve(e, e.complaints[0], q('activityDanger'), id))
  expect(restored.warnings[0].triggers[0].answer.id).toBe(id)
})
test.each([
  ['overactivity', 'activityReview'],
  ['elevatedMood', 'activityReview'],
  ['irritable', 'activityReview'],
  ['sleepNeed', 'activityReview'],
  ['activityDanger', 'immediateNeeds'],
  ['basicNeeds', 'immediateNeeds'],
  ['exploitationConcern', 'immediateNeeds'],
  ['postnatalActivity', 'postnatalActivityReview'],
  ['activityPerception', 'perceptionWithChange'],
  ['unusualSpending', 'decisionsReview'],
  ['disinhibition', 'decisionsReview'],
  ['severeAgitation', 'agitationConcern'],
  ['dizzyConfusion', 'attentionConcern'],
  ['attentionChange', 'attentionConcern'],
])('%s prompts independent review and reverses without scoring', (key, id) => {
  const { set, all, write, view, encounter } = history('mania')
  expect(pathwayAlerts.mania).toEqual(expect.arrayContaining(pathwayAlerts.depressiveSymptoms))
  const paired = ['sleepNeed', 'elevatedMood', 'irritable'].includes(key)
  write('energyRise', { status: 'declined' })
  set(key, true)
  if (paired) {
    expect(all().alertCount).toBe(0)
    set('energyRise', true)
  }
  expect(all().warnings.map((w) => w.rule.id)).toEqual([id])
  expect(all().immediate).toBe(id !== 'decisionsReview')
  expect(overview(acknowledge(encounter(), all().warnings[0].fingerprint)).warnings[0].seen).toBe(true)
  for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
    write(key, { status })
    expect(all().alertCount).toBe(0)
    expect(view().safety.includes(q(key))).toBe(status !== 'na')
  }
  set(key, false)
  expect(all().alertCount).toBe(0)
})
