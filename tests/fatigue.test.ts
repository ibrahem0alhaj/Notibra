import { expect, test } from 'vitest'
import { fatiguePallorPaths, suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { reasoning } from '../src/engine/reasoning'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
const languages = ['en', 'ar'] as const

test('fatigue, sleepiness and muscle strength remain distinct even with ambiguous language', () => {
  for (const term of ['lack of energy', 'fatige', 'تعب', 'إرهاق', 'ما عندي طاقة'])
    expect(suggest(term)[0].id).toBe('fatigue')
  expect(suggest('ما فيني حيل').map((s) => s.id)).toEqual(
    expect.arrayContaining(['muscleWeakness', 'fatigue']),
  )
  const { set, write, view, all, text } = history('fatigue')
  set('sleepyDay', true)
  set('daySleepPattern', 'after lunch')
  set('fatigueStrength', true)
  set('fatigueWeakTasks', 'lifting a bag')
  set('fatigueSleepHours', 0)
  expect(() => set('fatigueSleepHours', 25)).toThrow()
  for (const status of ['unasked', 'unknown', 'unsure', 'na', 'declined'] as const) {
    write('haemFatigue', { status })
    expect(view().visible.includes(q('fatigueMeaning'))).toBe(['unknown', 'unsure'].includes(status))
    expect(view().visible).not.toContain(q('fatigueTasks'))
    expect(view().gaps.includes(q('haemFatigue'))).toBe(status !== 'na')
    for (const lang of languages) {
      expect(text(lang)).toContain(lang === 'en' ? 'possible fatigue' : 'احتمال وجود إرهاق')
      expect(text(lang)).toContain(lang === 'en' ? '0 h' : '٢٤ ساعة بنحو 0')
      expect(reasoning(all(), lang)[0].comparisons).toEqual([])
    }
  }
  set('haemFatigue', false)
  expect(text()).toContain('denies unusual tiredness')
  expect(text()).toContain('lifting a bag')
  set('fatigueStrength', false)
  set('sleepyDay', false)
  for (const lang of languages) expect(text(lang)).not.toMatch(/after lunch|lifting a bag/)
})

test('changing the pattern, effort or history withdraws dependent answers and requires confirmation', () => {
  const { set, view, all, text } = history('fatigue')
  set('haemFatigue', true)
  set('fatigueCourse', 'spells')
  set('fatigueIntervals', 'every afternoon')
  set('fatigueEffort', true)
  set('fatigueRecovery', 'two days later')
  set('fatiguePrior', true)
  set('fatiguePriorDetail', 'last winter')
  set('unrefreshed', false)
  const previous = view().read('fatigueRecovery')!.id
  for (const lang of languages) {
    expect(text(lang)).toContain('every afternoon')
    const card = reasoning(all(), lang)[0].comparisons[0]
    expect(card.context).toContain(previous)
    expect(card.differences).toEqual([view().read('unrefreshed')!.id])
    expect(card.gaps.map((g) => g.q.key)).toContain('sleepyDay')
  }
  set('fatigueCourse', 'continuous')
  set('fatigueEffort', false)
  set('fatiguePrior', false)
  for (const lang of languages) {
    expect(text(lang)).not.toMatch(/every afternoon|two days later|last winter/)
    expect(reasoning(all(), lang)[0].comparisons[0].context).not.toContain(previous)
  }
  set('fatigueEffort', true)
  expect(view().gaps).toContain(q('fatigueRecovery'))
  set('haemFatigue', false)
  set('haemFatigue', true)
  for (const key of ['fatigueCourse', 'fatiguePrior', 'fatigueEffort']) {
    expect(view().stale).toContain(q(key))
    expect(view().gaps).toContain(q(key))
  }
  expect(view().visible).not.toContain(q('fatigueRecovery'))
})

test('direct urgent inputs remain accessible, unassessed or reversible regardless of the presenting account', () => {
  for (const path of fatiguePallorPaths) {
    const { set, write, view, all, lines } = history(path)
    for (const [key, id] of Object.entries({
      fatigueRapid: 'rapidFatigue',
      coldClammy: 'circulationChange',
      haemLoss: 'circulationChange',
      bleedHeavy: 'ongoingLoss',
      bleedUncontrolled: 'ongoingLoss',
      now: 'ongoing',
      giBreathing: 'giBreathing',
      giAlertness: 'giAlertness',
    })) {
      for (const status of ['unknown', 'unsure', 'declined', 'unasked', 'na'] as const) {
        write(key, { status })
        expect(view().safety.includes(q(key)), key).toBe(status !== 'na')
        expect(all().warnings).toEqual([])
      }
      set(key, true)
      expect(all().immediate).toBe(true)
      expect(all().warnings.map((w) => [w.rule.id, w.triggers[0].answer.id])).toEqual([
        [id, view().read(key)!.id],
      ])
      set(key, false)
      expect(all().warnings).toEqual([])
    }
    set('haemFatigue', false)
    set('fatigueRapid', true)
    expect(view().conflicts).toEqual(new Set(['haemFatigue', 'fatigueRapid']))
    expect(all().immediate).toBe(true)
    for (const lang of languages)
      for (const key of view().conflicts)
        expect(lines(lang).flatMap((l) => l.sources)).not.toContain(view().read(key)!.id)
    set('fatigueRapid', false)
    expect(view().conflicts.size).toBe(0)
    expect(all().immediate).toBe(false)
  }
})

test('no combination from separate episodes, and each current trigger can reverse independently', () => {
  for (const path of fatiguePallorPaths) {
    const { set, view, all, write } = history(path, path)
    set('haemFatigue', true)
    set('haemFaint', true)
    set('bleedEpisode', true, 1)
    set('giFever', true, 1)
    expect(all().warnings).toEqual([])
    for (const key of ['giFever', 'weightLoss', 'bruiseEasy', 'haemInfections', 'nightSweats']) {
      write(key, { status: 'unsure' })
      expect(all().warnings).toEqual([])
      set(key, true)
      expect(all().warnings[0].rule.id).toBe('fatigueSystemic')
      expect(all().warnings[0].triggers.map((t) => t.answer.id)).toEqual([
        view().read('haemFatigue')!.id,
        view().read(key)!.id,
      ])
      expect(all().immediate).toBe(false)
      set('bleedEpisode', true)
      expect(all().immediate).toBe(true)
      set(key, false)
      expect(all().warnings.map((w) => w.rule.id)).toEqual(['faintWithLoss'])
      set('bleedEpisode', false)
      expect(all().warnings).toEqual([])
    }
  }
})

test('episode-specific and shared questions keep their applicability and reference metadata', () => {
  for (const path of fatiguePallorPaths) {
    const { set, write, all, view, text } = history(path, 'bleeding')
    for (const { q } of all().items) {
      expect(q.prompt.ar).toMatch(/[ء-ي]/)
      expect(q.prompt.en).toMatch(/[a-z]/i)
    }
    for (const rule of pathwayAlerts[path])
      for (const ref of rule.refs) {
        expect(rule.review).toBe('draft')
        expect(ref).not.toBe('practice')
        if (ref !== 'practice') expect(sources[ref].part).toBeTruthy()
      }
    expect(referenceFor(q('kidneyDisease'), path)).toBe('anaemiaHistory')
    expect(all().items.filter((i) => i.q.key === 'haemPeriods')).toHaveLength(1)
    write('haemPeriods', { status: 'declined' })
    expect(all().shared.visible).not.toContain(q('haemPeriodDetail'))
    for (const [key, detail] of [
      ['bloodAbsorption', 'absorptionDetail'],
      ['weightLoss', 'weightLossDetail'],
      ['breathEffort', 'effortBreathChange'],
      ['bleedEpisode', 'bleedSites'],
    ]) {
      set(key, true)
      set(detail, 'old detail')
      expect(text()).toContain('old detail')
      set(key, false)
      set(key, true)
      expect(view().read(detail)).toBeUndefined()
      expect(text()).not.toContain('old detail')
    }
  }
})
