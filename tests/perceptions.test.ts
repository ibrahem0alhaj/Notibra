import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { referenceFor, sensoryKeys } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
test('sensory experiences have independent details, timing, sources and sleep context', () => {
  const { all, view, text, set, write } = history('hallucinations', 'hallucinations')
  for (const term of ['hearing voices', 'hallucination', 'هلوسة سمعية', 'أسمع أصوات'])
    expect(suggest(term)[0].id).toBe('hallucinations')
  expect(referenceFor(q('dizzyConfusion'), 'hallucinations')).toBe('acuteConfusion')
  expect(referenceFor(q('giFever'), 'hallucinations')).toBe('psychosisHistory')
  set('hearVoices', true)
  set('voiceContent', 'a greeting')
  set('seeThings', true)
  set('visualDescription', 'blue lights', 0, 'collateral')
  set('sensorySleep', true)
  set('sensoryAwake', false)
  set('sensoryCourse', 'most nights')
  expect(all().alertCount).toBe(1)
  expect(text()).not.toMatch(/schizophrenia|psychosis|disorder/i)
  expect(text('ar')).toMatch(/بحسب المرافق.*blue lights/)
  expect(view(1).read('sensorySleep')).toBeUndefined()
  const card = reasoning(all(), 'en')[0].comparisons[0]
  expect(card.differences).toEqual([view().read('sensoryAwake')!.id])
  set('hearVoices', false)
  expect(text()).not.toMatch(/greeting|nights|fully awake/)
  expect(text()).toContain('blue lights')
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['seeThings'])
  write('seeThings', { status: 'unsure' })
  expect(all().warnings).toEqual([])
  expect(reasoning(all(), 'ar')[0].comparisons).toEqual([])
  expect(view().gaps).toContain(q('visualDescription'))
  expect(text()).not.toContain('blue lights')
})

test.each([
  ...sensoryKeys.map((k) => [k, 'sensoryReview']),
  ['perceptionRapid', 'rapidPerception'],
  ['voiceSelf', 'harmCommand'],
  ['voiceOthers', 'harmCommand'],
  ['voicePressure', 'harmCommand'],
  ['dizzyConfusion', 'attentionConcern'],
  ['attentionChange', 'attentionConcern'],
  ['observedConfusion', 'attentionConcern'],
  ['giFever', 'physicalChange'],
  ['changeInjury', 'physicalChange'],
  ['changeSeizure', 'physicalChange'],
  ['changeHeadache', 'physicalChange'],
  ['postnatalOnset', 'postnatalConcern'],
  ['severeAgitation', 'agitationConcern'],
])('%s independently prompts %s and reverses on correction', (key, id) => {
  const { set, all, write, view, encounter } = history('hallucinations')
  if (key === 'observedConfusion') set('mentalWitness', true)
  if (key !== 'hearVoices') write('hearVoices', { status: 'declined' })
  set('suicideIntent', false)
  set('unsafeNow', false)
  expect(view().safety).toContain(q(key))
  set(key, true)
  const [w] = all().warnings
  expect(w.rule.id).toBe(id)
  expect(all().immediate).toBe(id !== 'sensoryReview')
  expect(w.triggers.map((t) => t.answer)).toEqual([view().read(key)])
  expect(overview(acknowledge(encounter(), w.fingerprint)).warnings[0].seen).toBe(true)
  for (const status of ['unsure', 'unknown', 'declined', 'unasked', 'na'] as const) {
    write(key, { status })
    expect(all().warnings).toEqual([])
    expect(view().safety.includes(q(key))).toBe(status !== 'na')
  }
  set(key, false)
  expect(all().alertCount).toBe(0)
})

test('direct commands and observed confusion remain urgent while contradictory claims await review', () => {
  const { set, view, text, all } = history('hallucinations')
  set('hearVoices', false)
  set('voiceSelf', true)
  set('voiceResponse', 'earlier this morning')
  set('dizzyConfusion', false)
  set('mentalWitness', true)
  set('observedConfusion', true)
  expect(view().conflicts).toEqual(
    new Set(['voiceSelf', 'hearVoices', 'voiceResponse', 'dizzyConfusion', 'observedConfusion']),
  )
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['attentionConcern', 'harmCommand'])
  expect(text()).not.toMatch(/earlier this morning|voice|confusion/)
  set('mentalWitness', false)
  set('voiceOthers', true)
  set('voiceSelf', false)
  expect(view().read('voiceResponse')).toBeUndefined()
  expect(all().warnings[0].triggers[0].q.key).toBe('voiceOthers')
  set('voiceOthers', false)
  expect(all().warnings).toEqual([])
  expect(view().conflicts.size).toBe(0)
  expect(text()).toContain('denies')
})
