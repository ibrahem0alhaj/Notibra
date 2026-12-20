import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
const routes = ['usedSharp', 'brokenSkin', 'fluidSplash', 'intimateExposure']

test('a possible exposure is not a route, identifiable contact, illness or diagnosis', () => {
  for (const term of ['exposure', 'needlestick', 'وخزة إبرة', 'تعرض لعدوى'])
    expect(suggest(term)[0].id).toBe('exposureHistory')
  const { set, write, all, view, text } = history('exposureHistory')
  expect(text()).toContain('possible exposure')
  expect(referenceFor(q('eventDuration'), 'exposureHistory')).toBe('transmissionRoutes')
  write('exposureConcern', { status: 'unsure' })
  set('exposureAccount', 'needle?')
  expect(view().read('usedSharp')).toBeUndefined()
  expect(view().visible).not.toContain(q('exposurePattern'))
  expect(reasoning(all(), 'ar')[0].comparisons).toEqual([])
  for (const key of routes) {
    expect(q(key).prompt.ar).toContain('انفراد')
    expect(q(key).ref).toBe('fluidRoutes')
    write(key, { status: 'declined' })
    expect(view().safety).toContain(q(key))
    expect(view().queue).not.toContain(q(key))
  }
  expect(view().visible).not.toContain(q('fluidTime'))
  expect(all().warnings).toEqual([])
  write('usedSharp', { status: 'unknown' })
  expect(view().gaps).toContain(q('sharpDetail'))
  expect(view().gaps).toContain(q('fluidTime'))
  expect(all().warnings).toEqual([])
})

test.each(routes)(
  'a direct %s report needs no illness or general concern and does not clear on acknowledgement',
  (key) => {
    const { set, write, all, encounter, view } = history('exposureHistory', 'exposureHistory')
    set('exposureConcern', false, 1)
    set('infectionUnwell', false, 1)
    set(key, true, 1)
    set('fluidAssessment', true, 1)
    set('fluidReview', 'previous review', 1)
    const w = all().warnings[0]
    expect(w.rule.id).toBe('recentFluidExposure')
    expect(w.triggers.map((t) => [t.c.episode, t.q.key])).toEqual([[2, key]])
    expect(overview(acknowledge(encounter(), w.fingerprint)).immediate).toBe(true)
    expect(view().read(key)).toBeUndefined()
    for (const lang of ['en', 'ar'] as const)
      expect(reasoning(all(), lang)[1].comparisons[0].support).toEqual([view(1).read(key)!.id])
    write(key, { status: 'unsure' }, 1)
    expect(all().warnings).toEqual([])
    set(key, true, 1)
    expect(view(1).read('fluidReview')).toBeUndefined()
    expect(view(1).stale).toContain(q('fluidAssessment'))
    set(key, false, 1)
    expect(all().warnings).toEqual([])
  },
)

test('multiple routes, competing accounts and independent timing are never silently combined', () => {
  const { view, set, all, encounter } = history('exposureHistory')
  set('usedSharp', true)
  const sharp = view().read('usedSharp')!.id
  set('fluidSplash', true)
  set('fluidTime', 'earlier today')
  set('sharpDetail', 'finger')
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['usedSharp', 'fluidSplash'])
  set('usedSharp', false, 0, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toContain('usedSharp')
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['fluidSplash'])
  expect(view().read('fluidTime')).toBeUndefined()
  expect(view().read('sharpDetail')).toBeUndefined()
  const resolved = overview(resolve(encounter(), encounter().complaints[0], q('usedSharp'), sharp))
  expect(resolved.warnings[0].triggers).toHaveLength(2)
  expect(resolved.episodes[0].view.stale).toContain(q('sharpDetail'))
  set('fluidSplash', false)
  expect(all().warnings).toEqual([])
})

test('work, object, soil, bite and repeated exposures remain distinct and stale details stay out', () => {
  const { set, view, all } = history('exposureHistory')
  set('exposureConcern', true)
  set('exposurePattern', 'repeated')
  set('exposureTiming', 'past week')
  set('exposurePattern', 'once')
  expect(view().visible).not.toContain(q('exposureTiming'))
  for (const [parent, child] of [
    ['exposureWork', 'exposureTask'],
    ['exposureObject', 'exposureObjectDetail'],
    ['exposureOutdoor', 'exposureSoil'],
    ['exposureBites', 'exposureBiteDetail'],
  ]) {
    set(parent, true)
    set(child, 'removed detail')
    set(parent, false)
    expect(view().visible).not.toContain(q(child))
    set(parent, true)
    expect(view().gaps).toContain(q(child))
    expect(view().stale).toContain(q(child))
  }
  expect(all().warnings).toEqual([])
  for (const lang of ['en', 'ar'] as const)
    for (const f of ['brief', 'standard', 'long'] as const)
      expect(
        presentAll(all(), lang, f)
          .map((l) => l.text)
          .join(' '),
      ).not.toMatch(/removed detail|past week|HIV|فيروس نقص/i)
})
