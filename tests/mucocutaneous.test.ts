import { expect, test } from 'vitest'
import { suggest, surfacePaths } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { reasoning } from '../src/engine/reasoning'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const langs = ['en', 'ar'] as const
const modes = ['brief', 'standard', 'long'] as const
const q = (key: string) => byKey.get(key)!

test('bilingual searches, unconfirmed symptoms and independent reversible safety prompts', () => {
  for (const term of ['skin manifestations', 'طفح جلدي']) expect(suggest(term)[0].id).toBe('skinChanges')
  for (const term of ['mouth ulcer', 'تقرحات الفم']) expect(suggest(term)[0].id).toBe('oralUlcers')
  for (const path of surfacePaths) {
    const { all, view, set, write } = history(path)
    for (const [rule, keys] of Object.entries({
      surfaceAirway: ['mouthSwelling', 'dyspNow'],
      surfaceSpots: ['skinSpotsNow'],
      surfaceDamage: ['skinPeel', 'skinDusky'],
      surfaceEyes: ['surfaceVision', 'surfaceEye'],
      surfaceSpread: ['skinRapid'],
      oralHealingReview: ['oralPersistent'],
      oralIntakeReview: path === 'oralUlcers' ? ['salivaBlocked', 'noDrinksNow'] : [],
    }))
      for (const key of keys) {
        for (const status of ['unsure', 'unknown', 'declined', 'na', 'unasked'] as const) {
          write(key, { status })
          expect(view().gaps.includes(q(key))).toBe(status !== 'na')
          expect(all().warnings).toHaveLength(0)
        }
        set(key, true)
        expect(all().warnings.map((w) => [w.rule.id, w.triggers.map((t) => t.answer.id)])).toEqual([
          [rule, [view().read(key)!.id]],
        ])
        expect(all().immediate).toBe(rule !== 'oralHealingReview')
        set(key, false)
        expect(all().warnings).toHaveLength(0)
      }
    for (const lang of langs) expect(reasoning(all(), lang)[0].comparisons).toEqual([])
  }
})

test('medicine timing and actual overlap must be recorded in the same history', () => {
  const { set, all, view, write } = history('skinChanges', 'oralUlcers')
  set('skinEpisode', true)
  set('surfaceDrug', true)
  set('surfaceDrugDetail', 'fictional cream')
  set('oralEpisode', true, 1)
  expect(view().visible).not.toContain(q('surfaceOverlap'))
  expect(all().warnings).toEqual([])
  set('oralEpisode', true)
  set('surfaceOverlap', false)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['surfaceMedication'])
  set('surfaceOverlap', true)
  expect(all().warnings[1].triggers.map((t) => [t.c.episode, t.q.key])).toEqual([
    [1, 'skinEpisode'],
    [1, 'oralEpisode'],
    [1, 'surfaceOverlap'],
  ])
  set('surfaceDrug', false)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['surfaceOverlapReview'])
  write('oralEpisode', { status: 'unsure' })
  expect(all().warnings).toEqual([])
  set('oralEpisode', true)
  expect(view().safety).toContain(q('surfaceOverlap'))
  expect(view().read('surfaceDrugDetail')).toBeUndefined()
})

test('reduced immunity is shared with swallowing, dates and fever stay in the relevant episode', () => {
  const { set, all, view, write } = history('dysphagia', 'oralUlcers', 'skinChanges')
  set('immuneHistory', true)
  set('immuneDetails', 'prior therapy')
  set('immuneDuring', true, 1)
  set('surfaceFever', true, 2)
  expect(all().warnings).toHaveLength(0)
  expect(all().items.filter((i) => i.q.key === 'immuneHistory')).toHaveLength(1)
  set('immuneDuring', true, 2)
  expect(all().warnings[0].triggers.map((t) => [t.c.episode, t.answer.id])).toEqual([
    [3, view(2).read('surfaceFever')!.id],
    [3, all().shared.read('immuneHistory')!.id],
    [3, view(2).read('immuneDuring')!.id],
  ])
  write('immuneHistory', { status: 'unknown' })
  expect(all().warnings).toEqual([])
  set('immuneHistory', true)
  for (const i of [1, 2]) {
    expect(view(i).safety).toContain(q('immuneDuring'))
    expect(view(i).read('immuneDuring')).toBeUndefined()
  }
  set('immuneDuring', true, 2)
  set('surfaceFever', false, 2)
  expect(all().warnings).toEqual([])
})

test('skin detail branches retract on correction and disputed danger remains reviewable', () => {
  const { set, view, write, text, all } = history('skinChanges')
  write('skinEpisode', { status: 'unsure' })
  expect(view().visible).toContain(q('skinAppearance'))
  expect(view().visible).not.toContain(q('skinSun'))
  set('skinEpisode', true)
  for (const [parent, child] of [
    ['skinSun', 'skinSunDetail'],
    ['skinPain', 'skinPainDetail'],
    ['skinItch', 'skinItchDetail'],
    ['skinContact', 'skinContactDetail'],
    ['skinTight', 'skinTightDetail'],
    ['skinAppendages', 'skinAppendageDetail'],
    ['skinPrior', 'skinPriorDetail'],
    ['surfaceCare', 'surfaceCareDetail'],
    ['surfaceJoint', 'surfaceJointDetail'],
  ]) {
    set(parent, true)
    set(child, 'fictional detail')
    for (const lang of langs) expect(text(lang)).toContain('fictional detail')
    set(parent, false)
    set(parent, true)
    expect(view().gaps).toContain(q(child))
    for (const lang of langs) expect(text(lang)).not.toContain('fictional detail')
  }
  set('skinDusky', true)
  set('skinEpisode', false)
  expect(view().conflicts).toEqual(new Set(['skinDusky', 'skinTight', 'skinEpisode']))
  expect(all().immediate).toBe(true)
  set('skinDusky', false, 0, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toEqual(['skinDusky'])
  for (const lang of langs) expect(reasoning(all(), lang)[0].comparisons).toEqual([])
})

test('healing, persistence, fresh ulcers, functional effects and optional private history stay distinct', () => {
  const { set, write, view, all } = history('oralUlcers')
  set('oralEpisode', true)
  set('oralCourse', 'same')
  set('oralLongest', 'four weeks')
  set('oralCourse', 'more')
  set('oralIntervals', true)
  set('oralCourse', 'healed')
  set('oralHealing', 'no scars')
  set('oralPersistent', true)
  expect(all().warnings[0].rule.id).toBe('oralHealingReview')
  expect(view().conflicts.has('oralCourse')).toBe(true)
  expect(view().conflicts.has('oralHealing')).toBe(true)
  set('oralPrior', true)
  set('oralRecurrence', 'yearly')
  write('otherSores', { status: 'declined' })
  expect(view().visible).not.toContain(q('otherSoreTiming'))
  expect(view().gaps).toContain(q('otherSores'))
  for (const lang of langs)
    for (const mode of modes) {
      const report = presentAll(all(), lang, mode)
        .map((l) => l.text)
        .join(' ')
      expect(report).not.toMatch(/no scars|four weeks|genital|تناسلي|cancer|سرطان/i)
    }
  set('oralPersistent', false)
  set('otherSores', true)
  set('otherSoreTiming', 'separate episode')
  set('oralPrior', false)
  expect(view().read('otherSoreTiming')).toBeUndefined()
  for (const [parent, key] of [
    ['oralPain', 'oralPainDetail'],
    ['oralIntakeChange', 'oralIntakeDetail'],
    ['oralContact', 'oralContactSite'],
  ]) {
    set(parent, true)
    set(key, 'old detail')
    set(parent, false)
    expect(view().read(key)).toBeUndefined()
  }
  expect(all().warnings).toHaveLength(0)
  expect(view().read('oralIntervals')).toBeUndefined()
  expect(view().read('oralHealing')).toMatchObject({ value: 'no scars' })
})
