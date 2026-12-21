import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { presentAll } from '../src/presentation/report'
import { history } from './history'
const q = (key: string) => byKey.get(key)!
test('baseline, change, fluctuation and current function are separate from mood or another episode', () => {
  const { set, write, view, text, all } = history(
    'behaviourChange',
    'behaviourChange',
    'hallucinations',
    'mania',
  )
  for (const term of ['behavior change', 'personality change', 'مو على طبيعتي', 'تغير السلوك'])
    expect(suggest(term)[0].id).toBe('behaviourChange')
  expect(text()).not.toMatch(/delirium|psychosis|aggression|هذيان|عدوان/)
  expect(referenceFor(q('otherStart'), 'behaviourChange')).toBe('behaviourHistory')
  expect(referenceFor(q('giFever'), 'behaviourChange')).toBe('behaviourSigns')
  expect(pathwayAlerts.behaviourChange).toEqual(expect.arrayContaining(pathwayAlerts.depressiveSymptoms))
  set('behaviourBaseline', 'usually sociable')
  set('lastUsual', 'on Friday')
  set('behaviourEpisode', true)
  set('behaviourExample', 'left a gathering early')
  set('behaviourCourse', 'gradual return')
  set('behaviourVaries', true)
  set('variationDetail', 'less engaged in the evening')
  set('changeIntake', true)
  set('changeIntakeTiming', 'medicine stopped later')
  set('dailyLimit', true)
  set('dailyTasks', 'needs help shopping')
  set('behaviourBaseline', 'walking every day', 1)
  set('changeIntake', false, 2)
  set('changeSleep', true, 2)
  set('changeSleepTiming', 'two hours less', 2)
  set('basicNeeds', true, 3)
  expect(view().read('basicNeeds')).toBeUndefined()
  expect(view(1).read('lastUsual')).toBeUndefined()
  expect(view().read('changeSleep')).toBeUndefined()
  expect(all().warnings.map((w) => w.triggers[0].c.episode)).toEqual([1, 4])
  write('behaviourEpisode', { status: 'unsure' })
  expect(view().stale).toContain(q('behaviourExample'))
  expect(text()).not.toMatch(/gathering|gradual return/)
  expect(text()).toContain('usually sociable')
  set('changeIntake', false)
  set('behaviourVaries', false)
  expect(text()).not.toMatch(/medicine stopped later|less engaged/)
  for (const phrase of ['walking every day', 'needs help shopping', 'two hours less'])
    expect(text()).toContain(phrase)
  expect(all().alertCount).toBe(1)
  set('basicNeeds', false, 3)
  expect(all().alertCount).toBe(0)
})

test('specific direct observations remain urgent during disagreement, with no invented agreement or inferred intent', () => {
  const { set, view, all, text } = history('behaviourChange', 'substanceUse')
  set('behaviourEpisode', false)
  set('suddenBehaviour', false)
  set('slowerResponses', false)
  set('mentalWitness', true)
  expect(() => set('observedSudden', true, 0, 'student')).toThrow(/Witness/)
  set('observedSudden', true)
  set('observedSlowing', true)
  set('observedBaseline', 'last seen as usual yesterday')
  set('observedCourse', 'slowed by noon')
  const disputed = all()
  expect(disputed.immediate).toBe(true)
  expect(disputed.warnings).toHaveLength(2)
  expect(disputed.warnings.every((w) => w.triggers[0].answer.source === 'collateral')).toBe(true)
  expect(view().conflicts).toEqual(
    new Set([
      'suddenBehaviour',
      'behaviourEpisode',
      'observedSudden',
      'slowerResponses',
      'observedSlowing',
    ]),
  )
  expect(view(1).read('mentalWitness')).toBeUndefined()
  for (const lang of ['en', 'ar'] as const) {
    expect(reasoning(disputed, lang)[0].comparisons).toEqual([])
    for (const format of ['brief', 'standard', 'long'] as const) {
      const rows = presentAll(disputed, lang, format)
      const ids = rows.flatMap((r) => r.sources)
      for (const key of view().conflicts) expect(ids).not.toContain(view().read(key)!.id)
      expect(rows.find((r) => r.sources.includes(view().read('observedBaseline')!.id))!.text).toContain(
        lang === 'ar' ? 'بحسب المرافق' : 'Collateral account',
      )
    }
  }
  set('mentalWitness', false)
  expect(all().alertCount).toBe(0)
  expect(view().conflicts.size).toBe(0)
  set('mentalWitness', true)
  expect(view().stale).toContain(q('observedSlowing'))
  expect(view().safety).toContain(q('observedSudden'))
  expect(text()).not.toMatch(/slowed by noon|yesterday/)
  set('behaviourThreat', true)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['behaviourHarm'])
  expect(text()).not.toMatch(/suicidal intent|violence|delirium|intoxication/i)
})

test.each([
  ['suddenBehaviour', 'suddenBehaviourReview'],
  ['behaviourNeuro', 'suddenBehaviourReview'],
  ['slowerResponses', 'quietChangeReview'],
  ['quietChange', 'quietChangeReview'],
  ['behaviourVaries', 'quietChangeReview'],
  ['behaviourThreat', 'behaviourHarm'],
  ['activityDanger', 'immediateNeeds'],
  ['basicNeeds', 'immediateNeeds'],
  ['exploitationConcern', 'immediateNeeds'],
  ['activityPerception', 'perceptionWithChange'],
  ['postnatalActivity', 'postnatalActivityReview'],
  ['changeHeadache', 'physicalChange'],
  ['changeSeizure', 'physicalChange'],
  ['changeInjury', 'physicalChange'],
  ['giFever', 'physicalChange'],
  ['severeAgitation', 'agitationConcern'],
  ['attentionChange', 'attentionConcern'],
  ['dizzyConfusion', 'attentionConcern'],
  ['unresponsiveNow', 'sleepEmergency'],
  ['breathingStoppedNow', 'sleepEmergency'],
])('%s prompts supervision without a baseline answer and reverses independently', (key, id) => {
  const { set, write, all, view, encounter } = history('behaviourChange')
  write('behaviourEpisode', { status: 'declined' })
  set(key, true)
  const before = all()
  expect(before.warnings.map((w) => w.rule.id)).toEqual([id])
  expect(before.immediate).toBe(true)
  expect(before.warnings[0].triggers[0].answer.id).toBe(view().read(key)!.id)
  expect(overview(acknowledge(encounter(), before.warnings[0].fingerprint)).warnings[0].seen).toBe(true)
  for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
    write(key, { status })
    expect(all().alertCount).toBe(0)
    expect(view().safety.includes(q(key))).toBe(status !== 'na')
  }
  set(key, false)
  expect(all().alertCount).toBe(0)
})
