import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey, questions } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { applies, resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
const langs = ['en', 'ar'] as const

test('chills are a reported sensation, independent of fever, shaking, prose and complaint selection', () => {
  for (const term of ['chills', 'feeling suddenly cold', 'قشعريرة', 'أحس ببرد فجأة'])
    expect(suggest(term)[0].id).toBe('chills')
  const { all, view, set, write, text } = history('chills')
  expect(view().safety).toContain(q('chillEpisode'))
  expect(text()).toContain('possible chills')
  expect(text('ar')).toContain('احتمال حدوث قشعريرة')
  for (const status of ['unasked', 'unsure', 'unknown', 'declined', 'na'] as const) {
    write('chillEpisode', { status })
    expect(view().gaps.includes(q('chillEpisode'))).toBe(status !== 'na')
    expect(view().visible.includes(q('chillDescription'))).toBe(['unsure', 'unknown'].includes(status))
    expect(view().visible).not.toContain(q('chillLength'))
    expect(view().visible).not.toContain(q('chillShiver'))
    expect(all().warnings).toEqual([])
  }
  set('chillEpisode', true)
  set('chillDescription', 'fever and shaking?')
  expect(view().read('giFever')).toBeUndefined()
  expect(view().read('chillShiver')).toBeUndefined()
  expect(all().warnings).toEqual([])
  for (const lang of langs) {
    const card = reasoning(all(), lang)[0].comparisons[0]
    expect(card.ref).toBe('chillPattern')
    expect(card.gaps.map((i) => i.q.key)).toContain('giFever')
    expect(card.differences).toEqual([])
  }
  set('chillShiver', false)
  expect(reasoning(all(), 'ar')[0].comparisons[0].differences).toEqual([view().read('chillShiver')!.id])
  set('chillEpisode', false)
  expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
  expect(text()).not.toContain('fever and shaking?')
})

test('separate chills retain timing, recurrence, zero, unavailable answers and stale details after corrections', () => {
  const { all, view, set, write } = history('chills', 'chills')
  set('chillEpisode', true)
  set('chillEpisode', true, 1)
  set('chillRepeated', true)
  set('chillDays', 0)
  set('chillInterval', 'two weeks apart')
  set('chillChange', 'variable')
  set('chillLength', 'minutes', 1)
  expect(view(1).visible).not.toContain(q('chillDays'))
  expect(view().gaps).toContain(q('chillLength'))
  for (const n of [-1, 0.5, 8]) expect(() => set('chillDays', n)).toThrow('Invalid answer')
  for (const lang of langs)
    expect(presentAll(all(), lang).flatMap((l) => l.sources)).toContain(view().read('chillDays')!.id)
  set('chillDays', 7)
  for (const [parent, child] of [
    ['chillPale', 'chillPaleDetail'],
    ['spellTransfusion', 'spellTransfusionTime'],
    ['coldSetting', 'coldDetail'],
    ['spellPrior', 'spellPriorCare'],
    ['giFever', 'spellFeverTiming'],
    ['measured', 'spellReadingTime'],
    ['infectionUnwell', 'infectionCurrent'],
    ['feverImmune', 'infectionDrugTiming'],
  ]) {
    set(parent, true)
    expect(view().gaps).toContain(q(child))
    set(child, 'old detail')
    write(parent, { status: 'declined' })
    expect(view().read(child)).toBeUndefined()
    set(parent, true)
    expect(view().stale).toContain(q(child))
    expect(view().gaps).toContain(q(child))
    set(parent, false)
  }
  set('chillEpisode', false)
  set('chillEpisode', true)
  expect(view().gaps).toContain(q('chillRepeated'))
  expect(view().read('chillDays')).toBeUndefined()
  expect(view(1).read('chillLength')).toMatchObject({ value: 'minutes' })
  for (const lang of langs)
    for (const format of ['brief', 'standard', 'long'] as const)
      expect(
        presentAll(all(), lang, format)
          .map((l) => l.text)
          .join(' '),
      ).not.toMatch(/old detail|two weeks apart/)
})

test('independent safety signals reverse with their own answers, even without a confirmed chill or measured fever', () => {
  const { all, set, encounter, write } = history('chills')
  set('chillEpisode', false)
  set('measured', false)
  for (const [key, id] of [
    ['giBreathing', 'giBreathing'],
    ['giAlertness', 'giAlertness'],
    ['rapidDecline', 'infectionDecline'],
    ['coldStill', 'persistentCold'],
    ['spellTransfusion', 'spellTransfusion'],
  ]) {
    set(key, true)
    const w = all().warnings[0]
    expect(w.rule.id).toBe(id)
    expect(w.triggers.map((t) => t.q.key)).toEqual([key])
    const seen = overview(acknowledge(encounter(), w.fingerprint))
    expect(seen.warnings[0].seen).toBe(true)
    expect(seen.immediate).toBe(true)
    write(key, { status: 'unsure' })
    expect(all().warnings).toHaveLength(0)
  }
  set('giFever', true)
  expect(all().warnings).toEqual([])
  set('chillEpisode', true)
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['chillEpisode', 'giFever'])
  expect(all().immediate).toBe(false)
  set('coldStill', true)
  write('giFever', { status: 'unknown' })
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['persistentCold'])
  set('coldStill', false)
  expect(all().warnings).toEqual([])
})

test('shared immune history needs episode timing and a direct current report, with dispute and reconfirmation', () => {
  const { all, set, view, encounter } = history('chills', 'chills', 'recurrentInfections')
  set('immuneHistory', true)
  const shared = view().read('immuneHistory')!.id
  expect(all().items.filter((i) => i.q.key === 'immuneHistory')).toHaveLength(1)
  expect(view(2).read('immuneHistory')!.id).toBe(shared)
  expect(referenceFor(q('immuneHistory'), 'chills')).toBe('infectionTreatment')
  set('immuneDuring', true)
  set('surfaceFever', true, 1)
  expect(all().warnings).toEqual([])
  set('immuneDuring', true, 1)
  expect(all().warnings[0].triggers.map((t) => [t.q.key, t.c.episode])).toEqual([
    ['surfaceFever', 2],
    ['immuneHistory', 2],
    ['immuneDuring', 2],
  ])
  set('immuneHistory', false, 1, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toEqual(['immuneHistory'])
  expect(all().warnings).toEqual([])
  const resolved = overview(resolve(encounter(), undefined, q('immuneHistory'), shared))
  expect(resolved.warnings).toEqual([])
  for (const { view } of resolved.episodes.slice(0, 2)) expect(view.stale).toContain(q('immuneDuring'))
  set('feverImmune', true, 1)
  expect(all().warnings[0].rule.id).toBe('infectionImmunity')
  set('surfaceFever', false, 1)
  expect(all().warnings).toEqual([])
})

test('the original fever interview, shaking answer, temperature, contacts, travel and three warnings stay local', () => {
  const { all, view, set } = history('fever', 'chills')
  expect(
    questions.filter((q) => q.scope === 'complaint' && applies(q, 'fever')).map((q) => q.key),
  ).toEqual([
    'respOnset',
    'feverConfusion',
    'feverNeck',
    'feverHead',
    'feverBreath',
    'feverImmune',
    'measured',
    'temperature',
    'method',
    'rigors',
    'focal',
    'contact',
    'travel',
    'travelInfo',
    'cough',
    'productive',
    'duration',
    'bodyOrigin',
    'bodySpread',
  ])
  expect(pathwayAlerts.fever.map((r) => r.id)).toEqual(['feverNeuro', 'feverBreath', 'feverImmune'])
  set('rigors', true)
  set('measured', true)
  set('temperature', '38.4 °C')
  set('travel', true)
  set('travelInfo', 'recent trip')
  set('contact', false)
  for (const key of ['feverHead', 'feverBreath', 'feverImmune']) set(key, true)
  set('chillEpisode', false, 1)
  set('measured', false, 1)
  expect(view(1).read('temperature')).toBeUndefined()
  expect(view(1).read('feverImmune')).toBeUndefined()
  expect(view(1).visible).not.toContain(q('rigors'))
  expect(all().warnings).toHaveLength(3)
  expect(all().warnings.every((w) => w.triggers.every((t) => t.c.episode === 1))).toBe(true)
  expect(view().read('rigors')).toMatchObject({ value: true })
  for (const lang of langs)
    expect(presentAll(all(), lang).flatMap((l) => l.sources)).toContain(view().read('temperature')!.id)
})
