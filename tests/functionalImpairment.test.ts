import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { record, resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const path = 'functionalImpairment'
const q = (key: string) => byKey.get(key)!

test('a private functional history has its own timing, neutral opening and source explanations', () => {
  const { view, text, set, all } = history(path, 'exercise', 'behaviourChange', 'depressiveSymptoms')
  for (const term of [
    'functional decline',
    'ADLs',
    'difficulty with self-care',
    'صعوبة أداء الأنشطة اليومية',
    'ما أقدر أعتني بنفسي',
  ])
    expect(suggest(term)[0].id).toBe(path)
  expect(suggest('exercise intolerance')[0].id).toBe('exercise')
  expect(q('functionLoss').prompt.en).toMatch(/privately and skip/)
  expect(q('functionLoss').prompt.ar).toContain('على انفراد')
  expect(text()).toContain('possible difficulty with daily activities')
  expect(text('ar')).toContain('احتمال وجود صعوبة في أداء الأنشطة اليومية')
  expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
  expect(pathwayAlerts[path]).toEqual(expect.arrayContaining(pathwayAlerts.depressiveSymptoms))
  expect(referenceFor(q('dailyLimit'), path)).toBe('functionalStatus')
  expect(referenceFor(q('otherStart'), path)).toBe('functionalStatus')
  expect(referenceFor(q('socialDetail'), path)).toBe('functionalRoles')
  expect(referenceFor(q('activityDrop'), path)).toBe('functionalChange')
  expect(referenceFor(q('activityDrop'), 'exercise')).toBe('dyspnoea')
  expect(view().visible).not.toContain(q('bodyOrigin'))
  for (const i of [1, 2, 3]) expect(view(i).visible).not.toContain(q('functionLoss'))
  set('functionBaseline', 'usual help with meals')
  set('functionHealth', 'a relative had sudden confusion and unmet needs')
  set('otherStart', 'last month')
  set('duration', 'two weeks')
  set('dailyLimit', true, 3)
  set('dailyTasks', 'stopped gardening', 3)
  set('activityDrop', true, 1)
  expect(view().read('activityDrop')).toBeUndefined()
  expect(view().read('dailyLimit')).toBeUndefined()
  expect(view(3).read('otherStart')).toBeUndefined()
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['activityDrop'])
  set('activityDrop', false, 1)
  expect(all().alertCount).toBe(0)
  expect(reasoning(all(), 'ar')[0].comparisons).toEqual([])
  expect(text()).toContain('stopped gardening')
})

test('greater difficulty can coexist with no task lost, full attendance and ongoing support', () => {
  const { view, all, set, write, text } = history(path, path, 'anxiety')
  set('functionLoss', false)
  set('dailyLimit', true)
  set('careTasks', true)
  set('careAssistance', 'reminder to dress')
  set('selfCareChange', true)
  set('selfCareNeeds', 'help washing')
  set('workImpact', true)
  set('workDetail', 'extra breaks')
  for (const n of [-1, 0.5, 8]) expect(() => set('daysMissed', n)).toThrow('Invalid answer')
  set('daysMissed', 7)
  set('daysMissed', 0)
  set('socialChange', true)
  set('socialDetail', 'fewer visits')
  set('socialImpact', 'feels lonely')
  set('supportGap', true)
  set('supportDetail', 'missed two deliveries')
  set('supportNow', true, 2)
  set('supportKind', 'help with shopping', 2)
  set('home', 'shared cooking', 2)
  set('workImpact', true, 1)
  set('daysMissed', 3, 1)
  expect(view().conflicts.size).toBe(0)
  expect(all().alertCount).toBe(0)
  expect(view().visible).not.toContain(q('lostTask'))
  expect(view().read('daysMissed')).toMatchObject({ value: 0 })
  for (const key of ['home', 'supportNow', 'supportKind']) {
    expect(all().items.filter((item) => item.q.key === key)).toHaveLength(1)
    expect(view().read(key)).toBe(view(2).read(key))
  }
  for (const lang of ['en', 'ar'] as const) {
    const card = reasoning(all(), lang)[0].comparisons[0]
    expect(card.differences).toEqual([view().read('functionLoss')!.id])
    expect(card.context).toContain(view().read('daysMissed')!.id)
    expect(card.context).not.toContain(view(1).read('daysMissed')!.id)
    expect(text(lang)).toContain('0')
    expect(text(lang)).toContain('3')
  }
  set('supportNow', false, 1)
  write('workImpact', { status: 'na' })
  set('socialChange', false)
  set('selfCareChange', false)
  expect(text()).not.toMatch(/help with shopping|extra breaks|fewer visits|lonely|help washing|0/)
  for (const retained of ['3', 'reminder to dress', 'missed two deliveries', 'shared cooking'])
    expect(text()).toContain(retained)
  set('workImpact', true)
  expect(view().stale).toContain(q('daysMissed'))
  expect(view().gaps).toContain(q('daysMissed'))
  expect(view(1).read('daysMissed')).toMatchObject({ value: 3 })
})

test('disagreement with an overall denial withholds the specific report and its dependent details', () => {
  const { set, view, text, all } = history(path)
  set('dailyLimit', false)
  set('functionLoss', true)
  set('lostTask', 'preparing lunch')
  set('workImpact', true)
  set('workDetail', 'fewer hours')
  expect(view().conflicts).toEqual(
    new Set(['dailyLimit', 'functionLoss', 'lostTask', 'workImpact', 'workDetail']),
  )
  expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
  expect(text()).not.toMatch(/denies|preparing lunch|fewer hours|reports/)
  set('dailyLimit', true)
  expect(view().conflicts.size).toBe(0)
  expect(text()).toContain('preparing lunch')
  expect(text()).toContain('fewer hours')
})

test('direct concerns survive a contrary account until corrected or permission changes', () => {
  const { set, view, all, text } = history(path, path)
  set('basicNeeds', false)
  set('activityDrop', false)
  expect(() => set('observedDrop', true)).toThrow('Inactive')
  set('mentalWitness', true)
  expect(() => set('observedNeeds', true, 0, 'student')).toThrow('Witness')
  set('observedDrop', true)
  set('observedNeeds', true)
  set('observedFunction', 'watched meal preparation yesterday')
  expect(view(1).visible).not.toContain(q('observedDrop'))
  const disputed = all()
  expect(disputed.warnings.map((w) => w.rule.id)).toEqual([
    'abruptFunctionChange',
    'essentialCareConcern',
  ])
  expect(disputed.warnings.every((w) => w.triggers[0].answer.source === 'collateral')).toBe(true)
  expect(view().conflicts).toEqual(
    new Set(['basicNeeds', 'activityDrop', 'observedNeeds', 'observedDrop']),
  )
  for (const lang of ['en', 'ar'] as const) {
    expect(reasoning(disputed, lang)[0].comparisons).toEqual([])
    for (const format of ['brief', 'standard', 'long'] as const) {
      const rows = presentAll(disputed, lang, format)
      const ids = rows.flatMap((r) => r.sources)
      for (const key of view().conflicts) expect(ids).not.toContain(view().read(key)!.id)
      expect(rows.find((r) => r.sources.includes(view().read('observedFunction')!.id))!.text).toContain(
        lang === 'ar' ? 'بحسب المرافق' : 'Collateral account',
      )
    }
  }
  set('basicNeeds', true)
  set('essentialHelp', 'needs drinking water')
  expect(all().warnings[1].triggers.map((t) => t.q.key)).toEqual(['basicNeeds', 'observedNeeds'])
  set('mentalWitness', false)
  expect(view().conflicts.size).toBe(0)
  expect(all().warnings.flatMap((w) => w.triggers.map((t) => t.q.key))).toEqual(['basicNeeds'])
  set('mentalWitness', true)
  expect(view().stale).toContain(q('observedDrop'))
  expect(view().safety).toContain(q('observedNeeds'))
  set('basicNeeds', false)
  expect(text()).not.toMatch(/meal preparation|drinking water/)
  expect(all().alertCount).toBe(0)
})

test('shared safety disputes stay visible until an account is explicitly selected', () => {
  const { set, all, encounter } = history(path, 'suicide')
  set('unsafeNow', true)
  set('unsafeNow', false, 1, 'collateral')
  expect(all().immediate).toBe(true)
  expect(all().disputedSafety.map((i) => i.q.key)).toEqual(['unsafeNow'])
  const answer = all().shared.accounts(q('unsafeNow'))!.entries[0]
  const selected = overview(resolve(encounter(), undefined, q('unsafeNow'), answer.id))
  expect(selected.warnings).toHaveLength(1)
  expect(selected.warnings[0].triggers[0].answer.source).toBe('patient')
})

test.each([
  ['activityDrop', 'abruptFunctionChange'],
  ['observedDrop', 'abruptFunctionChange'],
  ['dependentNeeds', 'essentialCareConcern'],
  ['basicNeeds', 'essentialCareConcern'],
  ['observedNeeds', 'essentialCareConcern'],
  ['activityDanger', 'functionDanger'],
  ['exploitationConcern', 'functionDanger'],
  ['observedDanger', 'witnessDanger'],
  ['dizzyConfusion', 'attentionConcern'],
  ['observedConfusion', 'attentionConcern'],
  ['attentionChange', 'attentionConcern'],
  ['dangerNow', 'dangerFromOthers'],
  ['suicideNow', 'currentThoughts'],
])('%s prompts immediate supervision independently of the opening and reverses', (key, id) => {
  const { set, write, view, all, encounter } = history(path, path)
  write('functionLoss', { status: 'declined' })
  set('supportNow', true)
  if (q(key).witness) set('mentalWitness', true)
  set(key, true)
  const before = all()
  expect(before.immediate).toBe(true)
  expect(before.warnings.map((w) => w.rule.id)).toEqual([id])
  expect(before.warnings[0].triggers[0].answer.id).toBe(view().read(key)!.id)
  const seen = acknowledge(encounter(), before.warnings[0].fingerprint)
  expect(overview(seen).warnings[0].seen).toBe(true)
  const revised = record(seen, seen.complaints[0], key, { status: 'answered', value: false })
  expect(overview(revised).alertCount).toBe(0)
  expect(revised.seen).toHaveLength(1)
  for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
    write(key, { status })
    expect(all().alertCount).toBe(0)
    expect(view().safety.includes(q(key))).toBe(status !== 'na')
    expect(view().queue.includes(q(key))).toBe(status === 'unasked')
  }
  set(key, false)
  expect(view().gaps).not.toContain(q(key))
})
