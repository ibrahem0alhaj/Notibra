import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
test.each([
  ['animalBite', 'animalWoundSite'],
  ['animalScratch', 'animalChanges'],
  ['animalSaliva', 'animalSalivaSite'],
  ['animalBat', 'animalBatDetail'],
])(
  '%s prompts independent review even with a general denial and previous assessment',
  (route, detail) => {
    const { set, write, all, view, lines, encounter } = history('animalExposure', 'animalExposure')
    write(route, { status: 'unsure' }, 1)
    expect(view(1).gaps).toContain(q(detail))
    expect(all().warnings).toEqual([])
    set('animalContact', false, 1)
    set(route, true, 1)
    set(detail, 'specific site', 1)
    set('animalAssessment', true, 1)
    set('animalCare', 'previous review', 1)
    expect(view(1).conflicts).toEqual(
      new Set(['animalContact', route, detail, 'animalAssessment', 'animalCare']),
    )
    expect(view().read(route)).toBeUndefined()
    const w = all().warnings[0]
    expect(w.rule.id).toBe('animalReview')
    expect(w.triggers.map((t) => [t.q.key, t.c.episode])).toEqual([[route, 2]])
    expect(overview(acknowledge(encounter(), w.fingerprint)).warnings[0].seen).toBe(true)
    for (const lang of ['ar', 'en'] as const) {
      expect(lines(lang).flatMap((l) => l.sources)).toEqual(encounter().complaints.map((c) => c.id))
      expect(reasoning(all(), lang)[1].comparisons).toEqual([])
    }
    set('animalContact', true, 1)
    expect(view(1).conflicts.size).toBe(0)
    set(route, false, 1)
    expect(all().warnings).toEqual([])
    expect(view(1).read(detail)).toBeUndefined()
    set(route, true, 1)
    expect(view(1).stale).toContain(q('animalCare'))
  },
)

test('changing one route preserves independent evidence and reopens the common assessment', () => {
  const { set, view, all, text } = history('animalExposure', 'exposureHistory', 'vaccinationHistory')
  for (const term of ['dog bite', 'animal exposure', 'عضني كلب', 'خدش قطة'])
    expect(suggest(term)[0].id).toBe('animalExposure')
  expect(referenceFor(q('eventDuration'), 'animalExposure')).toBe('animalRisk')
  set('animalContact', true)
  set('animalSpecies', 'stray dog')
  set('animalBite', true)
  set('animalSaliva', true)
  set('animalSalivaSite', 'left eye')
  set('animalWoundSite', 'forearm')
  set('animalRouteTime', 'this morning')
  set('animalAssessment', true)
  set('animalPriorVaccine', 'previous dose')
  expect(view(1).read('exposureBites')).toBeUndefined()
  expect(view(2).read('vaccineReceived')).toBeUndefined()
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['animalBite', 'animalSaliva'])
  set('animalBite', false)
  expect(view().gaps).toContain(q('animalAssessment'))
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['animalSaliva'])
  expect(text('ar')).toContain('left eye')
  expect(text()).not.toMatch(/forearm|morning|previous dose/)
  set('animalSaliva', false)
  expect(all().warnings).toEqual([])
  expect(text()).toContain('stray dog')
})

test('contact patterns and work details have their own branches without inferring injury', () => {
  const { set, view, text, all } = history('animalExposure')
  set('animalContact', true)
  set('animalRepeated', true)
  set('animalFrequency', 'weekly')
  set('animalSetting', 'work')
  set('animalWork', 'feeding')
  set('animalSetting', 'other')
  set('animalOther', 'outdoor shelter')
  set('animalSetting', 'home')
  set('animalRepeated', false)
  expect(view().visible).not.toContain(q('animalWoundSite'))
  expect(text()).not.toMatch(/weekly|feeding|shelter/)
  expect(all().warnings).toEqual([])
  expect(view().safety).toContain(q('animalBite'))
})
