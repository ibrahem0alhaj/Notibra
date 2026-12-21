import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { record, resolve } from '../src/engine/session'
import { history, answered } from './history'

test('a possible seizure opens no diagnosis, assumed blackout, witness or reassurance', () => {
  for (const term of ['seizures', 'convulsions', 'staring spell', 'جاني تشنج', 'نوبة صرعية'])
    expect(suggest(term).map((x) => x.id)).toContain('seizure')
  const { set, write, all, view, text } = history('seizure')
  expect(text()).toContain('a possible seizure')
  expect(text('ar')).toContain('احتمال حدوث نوبة صرعية')
  expect(all().alertCount).toBe(0)
  expect(reasoning(all(), 'ar')[0].comparisons).toEqual([])
  for (const key of ['convulsingNow', 'unresponsiveNow', 'eventBreathing']) {
    expect(() => set(key, true, 0, 'patient')).toThrow('Observer')
    expect(view().safety.map((q) => q.key)).toContain(key)
  }
  for (const status of ['unknown', 'declined', 'unsure', 'unasked', 'na'] as const) {
    write('loss', { status })
    write('eventRecovered', { status })
    expect(view().visible.map((q) => q.key)).not.toContain('lossDuration')
    expect(view().visible.map((q) => q.key)).not.toContain('backToUsualTime')
    expect(view().visible.map((q) => q.key)).toEqual(
      expect.arrayContaining(['eventWitness', 'firstSuspected', 'eventRecall']),
    )
    expect(view().safety.some((q) => q.key === 'eventRecovered')).toBe(status !== 'na')
    expect(all().alertCount).toBe(0)
    expect(text()).not.toMatch(/reports|denies|epilepsy|recovered/i)
  }
  expect(referenceFor(byKey.get('episodeWhen')!, 'seizure')).toBe('eventSequence')
})

test('personal recall, sensory onset, medicine use and previous spells remain distinct from a diagnosis', () => {
  const { set, view, text, all } = history('seizure', 'syncope', 'seizure')
  set('seizureHistory', false)
  set('loss', false)
  set('awarenessChange', false)
  for (const [key, child, value] of [
    ['sensoryWarning', 'sensorySequence', 'odd taste'],
    ['eventMovement', 'movementRecall', 'right hand'],
    ['seizureMedicine', 'seizureDoses', 'last evening'],
    ['priorSpell', 'spellPattern', 'twice before'],
    ['eventRecovered', 'backToUsualTime', 'several minutes'],
  ]) {
    set(key, true)
    set(child, value)
    expect(text()).toContain(value)
    expect(view(2).read(child)).toBeUndefined()
    set(key, false)
    set(key, true)
    expect(view().read(child)).toBeUndefined()
    expect(text()).not.toContain(value)
  }
  expect(view(1).read('seizureHistory')).toBe(view().read('seizureHistory'))
  expect(all().items.filter((i) => i.q.key === 'seizureHistory')).toHaveLength(1)
  expect(view(1).visible.some((q) => q.key === 'firstSuspected')).toBe(false)
  expect(all().alertCount).toBe(0)
})

test('direct movements without a blackout require permission, retain attribution and need reconfirmation', () => {
  const { set, view, text, all } = history('seizure')
  set('loss', false)
  set('eventMovement', false)
  set('eventWitness', true)
  expect(() => set('observedJerks', true)).toThrow('Inactive')
  set('eventPermission', true)
  expect(() => set('observedJerks', true, 0, 'patient')).toThrow('Witness')
  set('observedJerks', true)
  set('movementSequence', 'left arm first')
  set('observedLength', 'ten seconds')
  expect(view().read('movementSequence')?.source).toBe('collateral')
  expect(reasoning(all(), 'en')[0].comparisons[0].context).toContain(view().read('movementSequence')!.id)
  expect(view().conflicts.size).toBe(0)
  expect(text()).toContain('Collateral account')
  expect(text('ar')).toContain('بحسب المرافق')
  expect(text()).not.toMatch(/epilepsy|diagnosis|patient reports jerking/i)
  set('eventPermission', false)
  set('eventPermission', true)
  expect(all().alertCount).toBe(0)
  expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
  expect(text()).not.toContain('left arm first')
  expect(view().stale.map((q) => q.key)).toContain('movementSequence')
  set('observedStiff', true)
  expect(view().gaps.map((q) => q.key)).toContain('movementSequence')
  expect(view().read('observedLength')).toBeUndefined()
})

test('each direct seizure warning cites just its active input and reverses after acknowledgement', () => {
  const ids = new Set<string>()
  for (const [rule, keys] of Object.entries({
    eventImmediate: ['unresponsiveNow', 'eventBreathing', 'convulsingNow'],
    eventProlonged: ['longConvulsions', 'repeatWithoutRecovery'],
    eventRecovery: ['eventRecovered', 'witnessRecovered', 'eventDeficit'],
    eventTrauma: ['eventHurt'],
    eventObservations: ['observedStiff', 'observedJerks', 'eventBite', 'eventConfusion'],
    eventCirculation: [
      'episodeExercise',
      'eventPosture',
      'episodePain',
      'eventPalpitations',
      'newBreath',
    ],
    newSeizureConcern: ['firstSuspected', 'seizureFever'],
  })) {
    for (const key of keys) {
      const { set, write, all, encounter, view } = history('seizure')
      if (byKey.get(key)!.witness) {
        set('eventWitness', true)
        set('eventPermission', true)
      }
      write(key, { status: 'unsure' })
      expect(all().warnings).toEqual([])
      const trigger =
        key === 'episodeExercise'
          ? 'during'
          : key === 'eventPosture'
            ? 'lying'
            : !key.endsWith('Recovered')
      set(key, trigger)
      const [w] = all().warnings
      expect(w.rule.id).toBe(rule)
      ids.add(w.rule.id)
      expect(w.triggers.map((t) => t.answer)).toEqual([view().read(key)])
      const seen = acknowledge(encounter(), w.fingerprint)
      expect(overview(seen).warnings[0].seen).toBe(true)
      const clear = record(
        seen,
        seen.complaints[0],
        key,
        answered(key === 'episodeExercise' ? 'after' : key === 'eventPosture' ? 'sitting' : !trigger),
      )
      expect(overview(clear).alertCount).toBe(0)
      expect(clear.seen).toHaveLength(1)
    }
  }
  expect(new Set(pathwayAlerts.seizure.map((r) => r.id))).toEqual(new Set([...ids, 'blackoutHistory']))
})

test('disagreement with a witness withholds recovery details but keeps urgent evidence and gaps', () => {
  const { set, view, all, text, encounter } = history('seizure')
  set('eventRecovered', true)
  set('backToUsualTime', 'eight minutes')
  set('eventWitness', true)
  set('eventPermission', true)
  set('witnessRecovered', false)
  expect(view().conflicts).toEqual(new Set(['eventRecovered', 'witnessRecovered', 'backToUsualTime']))
  expect(all().warnings[0].triggers[0].answer.source).toBe('collateral')
  expect(text()).not.toMatch(/eight minutes|full recovery/)
  set('witnessRecovered', true)
  expect(text()).toContain('eight minutes')
  set('convulsingNow', true)
  expect(text()).not.toMatch(/eight minutes|full recovery/)
  expect(all().immediate).toBe(true)
  set('convulsingNow', false)
  set('eventRecovered', false, 0, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toContain('eventRecovered')
  expect(all().immediate).toBe(true)
  const e = encounter(),
    q = byKey.get('eventRecovered')!
  const resolved = resolve(e, e.complaints[0], q, view().accounts(q)!.entries[0].id)
  expect(overview(resolved).alertCount).toBe(0)
})
