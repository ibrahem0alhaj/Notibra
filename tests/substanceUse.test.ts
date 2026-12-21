import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
test('usual history and earlier complications never populate last use, even across repeated episodes', () => {
  const { set, write, view, all, text } = history('mania', 'substanceUse', 'substanceUse')
  for (const term of ['alcohol', 'drug use', 'تعاطي المخدرات', 'جرعة زائدة'])
    expect(suggest(term)[0].id).toBe('substanceUse')
  expect(referenceFor(q('duration'), 'substanceUse')).toBe('substanceHistory')
  expect(pathwayAlerts.substanceUse).toEqual(expect.arrayContaining(pathwayAlerts.depressiveSymptoms))
  set('mentalSubstances', true)
  set('substancePattern', 'occasional alcohol')
  set('changeIntake', true)
  set('changeIntakeTiming', 'last winter')
  set('priorWithdrawal', true, 1)
  set('priorUseCare', 'seen years ago', 1)
  expect(view(2).read('priorWithdrawal')!.id).toBe(view(1).read('priorWithdrawal')!.id)
  expect(view(2).read('mentalSubstances')!.id).toBe(view().read('mentalSubstances')!.id)
  expect(view(1).visible).not.toContain(q('changeIntake'))
  expect(view(1).read('useEpisode')).toBeUndefined()
  set('useEpisode', true, 1)
  set('useAgent', 'fictional product', 1)
  set('lastUse', 'yesterday afternoon', 1)
  set('useShift', true, 1)
  set('useShiftTiming', 'first use in months', 1)
  set('useOverlap', true, 1)
  set('useOverlapTiming', 'within hours', 1)
  set('useEpisode', true, 2)
  set('lastUse', 'five years ago', 2)
  set('useOverlap', false, 2)
  expect(all().alertCount).toBe(0)
  expect(reasoning(all(), 'en')[2].comparisons[0].differences).toContain(view(2).read('useOverlap')!.id)
  set('mentalSubstances', false)
  expect(text()).not.toContain('occasional alcohol')
  expect(text()).toContain('yesterday afternoon')
  write('useEpisode', { status: 'declined' }, 1)
  expect(text()).not.toMatch(/fictional product|yesterday|first use|within hours/)
  expect(text()).toContain('five years ago')
  expect(text()).toContain('last winter')
  set('useEpisode', true, 1)
  expect(view(1).stale).toContain(q('lastUse'))
  expect(view(1).gaps).toContain(q('lastUse'))
  expect(view(2).read('lastUse')).toMatchObject({ value: 'five years ago' })
})

test('sensitive disclosure is optional and never required to record a direct emergency account', () => {
  const { set, view, write, all, text } = history('substanceUse', 'substanceUse')
  write('useEpisode', { status: 'declined' })
  set('useBreathing', false)
  set('possiblePoison', false)
  set('mentalWitness', true)
  expect(() => set('observedPoison', true, 0, 'patient')).toThrow(/Witness/)
  expect(() => set('unresponsiveNow', true, 0, 'patient')).toThrow(/Observer/)
  set('observedPoison', true)
  set('observedUseBreathing', true)
  set('observedUseTiming', 'two hours before')
  expect(view().conflicts).toEqual(new Set(['observedUseBreathing', 'useBreathing']))
  expect(all().warnings).toHaveLength(2)
  for (const w of all().warnings) expect(w.triggers[0].answer.source).toBe('collateral')
  expect(view(1).read('observedUseTiming')).toBeUndefined()
  for (const lang of ['en', 'ar'] as const)
    for (const format of ['brief', 'standard', 'long'] as const) {
      const ids = presentAll(all(), lang, format).flatMap((row) => row.sources)
      for (const key of view().conflicts) expect(ids).not.toContain(view().read(key)!.id)
      expect(ids).toContain(view().read('observedPoison')!.id)
    }
  set('mentalWitness', false)
  expect(all().alertCount).toBe(0)
  set('mentalWitness', true)
  expect(text()).not.toContain('two hours before')
  expect(view().stale).toContain(q('observedPoison'))
  set('possiblePoison', true, 0, 'collateral')
  expect(all().immediate).toBe(true)
  expect(all().disputedSafety.map((i) => i.q.key)).toEqual(['possiblePoison'])
})

test('independent changes, sensitive route details and symptoms stay in their own branches', () => {
  const { set, write, all, view, text } = history('substanceUse')
  set('useEpisode', true)
  set('useOverlap', false)
  set('opioidOverlap', true)
  expect(view().conflicts).toEqual(new Set(['useOverlap', 'opioidOverlap']))
  set('injectedUse', true)
  set('sharedKit', true)
  set('kitTiming', 'last night')
  write('alcoholReduction', { status: 'unsure' })
  set('withdrawalSigns', true)
  set('reductionTiming', 'this morning')
  set('medicineSymptoms', true)
  set('medicineSequence', 'earlier this week')
  expect(all().alertCount).toBe(4)
  set('useEpisode', false)
  expect(all().alertCount).toBe(2)
  expect(text()).not.toContain('last night')
  expect(text()).toContain('this morning')
  set('alcoholReduction', false)
  expect(text()).not.toContain('this morning')
  expect(text()).toContain('earlier this week')
  set('medicineSymptoms', false)
  expect(all().alertCount).toBe(0)
  set('alcoholReduction', true)
  expect(view().stale).toContain(q('withdrawalSigns'))
  expect(all().immediate).toBe(false)
})

test.each([
  ['possiblePoison', 'poisoningConcern'],
  ['useBreathing', 'breathingOrAwareness'],
  ['useAwareness', 'breathingOrAwareness'],
  ['changeSeizure', 'breathingOrAwareness'],
  ['alcoholReduction', 'alcoholReview'],
  ['withdrawalSigns', 'urgentWithdrawal'],
  ['medicineSymptoms', 'medicineReview'],
  ['opioidReturn', 'opioidReview'],
  ['opioidOverlap', 'opioidReview'],
  ['sharedKit', 'equipmentReview'],
  ['unresponsiveNow', 'sleepEmergency'],
  ['breathingStoppedNow', 'sleepEmergency'],
  ['attentionChange', 'attentionConcern'],
  ['severeAgitation', 'agitationConcern'],
])('%s requires explicit evidence, persists after acknowledgement and reverses', (key, id) => {
  const { set, write, all, view, encounter } = history('substanceUse')
  if (['sharedKit', 'opioidReturn', 'opioidOverlap'].includes(key)) set('useEpisode', true)
  if (key === 'sharedKit') set('injectedUse', true)
  if (key === 'withdrawalSigns') write('alcoholReduction', { status: 'unknown' })
  set(key, true)
  const [warning] = all().warnings
  expect(warning.rule.id).toBe(id)
  expect(warning.triggers.map((t) => t.q.key)).toEqual([key])
  expect(all().immediate).toBe(!['medicineReview', 'alcoholReview'].includes(id))
  expect(overview(acknowledge(encounter(), warning.fingerprint)).warnings[0].seen).toBe(true)
  for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
    write(key, { status })
    expect(all().alertCount).toBe(0)
    expect(view().safety.includes(q(key))).toBe(status !== 'na')
  }
  set(key, false)
  expect(all().alertCount).toBe(0)
})
