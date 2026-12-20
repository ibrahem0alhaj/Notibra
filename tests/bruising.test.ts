import { expect, test } from 'vitest'
import { haemPaths, suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { reasoning } from '../src/engine/reasoning'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
const languages = ['en', 'ar'] as const

test('easy bruising requires its own evidence, even with a history of bleeding', () => {
  for (const term of ['bruise easily', 'unexplained bruises', 'تطلع لي كدمات بسهولة', 'كدمات بدون سبب'])
    expect(suggest(term)[0].id).toBe('easyBruising')
  const { all, set, write, view, text } = history('easyBruising')
  set('haemFamily', true)
  set('haemDisorder', true)
  expect(all().warnings).toEqual([])
  for (const status of ['unasked', 'declined', 'na', 'unsure', 'unknown'] as const) {
    write('bruiseEasy', { status })
    expect(view().visible.includes(q('bruiseAppearance'))).toBe(['unknown', 'unsure'].includes(status))
    expect(view().visible).not.toContain(q('bruiseCount'))
    expect(view().gaps.includes(q('bruiseEasy'))).toBe(status !== 'na')
    for (const lang of languages) {
      expect(text(lang)).toContain(lang === 'en' ? 'possible easy bruising' : 'احتمال سهولة التكدّم')
      expect(reasoning(all(), lang)[0].comparisons).toEqual([])
    }
  }
  set('bruiseEasy', false)
  set('newBruises', true)
  set('bruiseKnock', true)
  set('bruiseMinor', false)
  expect(view().conflicts.size).toBe(0)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['bruiseReview'])
  expect(all().immediate).toBe(false)
  set('newBruises', false)
  expect(all().warnings).toEqual([])
  expect(view().read('bruiseMinor')).toBeUndefined()
})

test('bruising frequency, minor trauma and recovery keep zero, collateral and superseded observations distinct', () => {
  const { set, view, all, text, lines } = history('easyBruising')
  set('bruiseEasy', true)
  set('bruiseSites', 'left shin')
  set('bruiseAppearance', 'coin sized', 0, 'collateral')
  set('bruiseCount', 0)
  set('bruiseFrequency', 'twice a week')
  set('bruiseCourse', 'fade slowly')
  set('bruiseBaseline', 'childhood')
  set('bruisePast', 'in school')
  set('bruiseTender', true)
  set('bruisePain', 'sore')
  set('bruiseKnock', true)
  set('bruiseMinor', true)
  set('bruiseInjury', 'on a step')
  const minor = view().read('bruiseMinor')!.id
  for (const lang of languages) {
    const card = reasoning(all(), lang)[0].comparisons[0]
    expect(card.support).toContain(minor)
    expect(card.differences).toEqual([])
    expect(text(lang)).toContain('0')
    expect(text(lang)).toContain('coin sized')
    expect(text(lang)).toContain(lang === 'en' ? 'Collateral' : 'المرافق')
  }
  set('bruiseBaseline', 'never')
  set('bruiseKnock', false)
  set('bruiseTender', false)
  for (const lang of languages) {
    expect(text(lang)).not.toMatch(/on a step|sore|in school/)
    expect(lines(lang).flatMap((l) => l.sources)).not.toContain(minor)
    expect(reasoning(all(), lang)[0].comparisons[0].support).not.toContain(minor)
  }
  set('bruiseKnock', true)
  expect(view().gaps).toContain(q('bruiseInjury'))
  expect(view().stale).toContain(q('bruiseMinor'))
  set('newBruises', false)
  expect(view().stale).toContain(q('bruiseSites'))
  expect(view().gaps).toContain(q('bruiseSites'))
  expect(view().read('bruiseFrequency')).toBeDefined()
  set('bruiseEasy', false)
  expect(view().read('bruiseCount')).toBeUndefined()
  expect(view().read('bruiseSites')).toBeUndefined()
})

test('unassessed dangers, distinct direct triggers and contradictory accounts remain visible', () => {
  for (const path of haemPaths) {
    const { set, write, view, all, lines } = history(path)
    for (const [key, rule] of Object.entries({
      bleedHeavy: 'ongoingLoss',
      bleedUncontrolled: 'ongoingLoss',
      bleedDeep: 'deepSwelling',
      haemLoss: 'bloodCollapse',
      haemFaint: 'bloodCollapse',
      haemSkin: 'bloodCollapse',
      skinSpotsNow: 'surfaceSpots',
      giAlertness: 'giAlertness',
      giBreathing: 'giBreathing',
      newBruises: 'bruiseReview',
      haemSpots: 'bruiseReview',
    })) {
      for (const status of ['unasked', 'unknown', 'unsure', 'declined', 'na'] as const) {
        write(key, { status })
        expect(view().safety.includes(q(key)), key).toBe(status !== 'na')
        expect(all().warnings).toEqual([])
      }
      set(key, true)
      expect(all().warnings.map((w) => [w.rule.id, w.triggers[0].answer.id])).toEqual([
        [rule, view().read(key)!.id],
      ])
      expect(all().immediate).toBe(rule !== 'bruiseReview')
      const child =
        key === 'bleedDeep' ? 'bleedDeepDetail' : key === 'haemSpots' ? 'haemSpotDetail' : undefined
      if (child) set(child, 'spreading')
      set(key, false)
      expect(all().warnings).toEqual([])
      if (child) expect(view().stale).toContain(q(child))
    }
    set('bleedEpisode', false)
    set('bleedNow', false)
    set('bleedUncontrolled', true)
    expect(view().conflicts).toEqual(new Set(['bleedEpisode', 'bleedNow', 'bleedUncontrolled']))
    expect(all().immediate).toBe(true)
    for (const lang of languages)
      for (const key of view().conflicts)
        expect(lines(lang).flatMap((l) => l.sources)).not.toContain(view().read(key)!.id)
    set('bleedUncontrolled', false)
    expect(view().conflicts.size).toBe(0)
    expect(all().immediate).toBe(false)
  }
})

test('shared procedure, family and sensitive history require explicit answers and reconfirmation', () => {
  const { set, write, all, text } = history('easyBruising', 'easyBruising')
  expect(all().items.filter((i) => i.q.key === 'haemPeriods')).toHaveLength(1)
  write('haemPeriods', { status: 'declined' })
  expect(all().shared.visible).not.toContain(q('haemPeriodDetail'))
  set('haemProcedure', true)
  set('haemAfter', true)
  set('haemAfterDetail', 'later that evening')
  for (const [key, child] of [
    ['haemPeriods', 'haemPeriodDetail'],
    ['haemFamily', 'haemRelative'],
    ['haemTransfusion', 'haemTransfusionDetail'],
    ['haemDisorder', 'haemDiagnosis'],
  ]) {
    set(key, true)
    set(child, 'old detail', 1)
    expect(text()).toContain('old detail')
    set(key, false)
    set(key, true)
    expect(all().shared.gaps).toContain(q(child))
    expect(all().shared.read(child)).toBeUndefined()
  }
  set('haemProcedure', false)
  expect(all().shared.stale).toContain(q('haemAfterDetail'))
  for (const lang of languages) expect(text(lang)).not.toMatch(/old detail|later that evening/)
})

test('both histories retain bilingual prompts and scoped references, including reused medicines', () => {
  for (const path of haemPaths) {
    const { all } = history(path)
    for (const i of all().items) {
      expect(i.q.prompt.ar).toMatch(/[ء-ي]/)
      expect(i.q.prompt.en).toMatch(/[a-z]/i)
    }
    for (const key of [
      'giNsaid',
      'giNsaidTiming',
      'antithrombotic',
      'bloodMedicineTiming',
      'kidneyDisease',
      'liverDisease',
    ])
      expect(referenceFor(q(key), path)).toBe('bleedingPatterns')
    for (const rule of pathwayAlerts[path]) {
      expect(rule.review).toBe('draft')
      for (const ref of rule.refs) {
        expect(ref).not.toBe('practice')
        if (ref !== 'practice') expect(sources[ref].part).toBeTruthy()
      }
    }
  }
})
