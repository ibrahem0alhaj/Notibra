import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { record, resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { answered, history } from './history'

const q = (key: string) => byKey.get(key)!
test('§23 case 8 · low mood, loss of interest and function have distinct evidence', () => {
  const { set, view, all, text, lines, write } = history('depressiveSymptoms', 'depressiveSymptoms')
  for (const term of ['depression', 'low mood', 'anhedonia', 'اكتئاب', 'نفسيتي تعبانة', 'ما عاد أستمتع'])
    expect(suggest(term)[0].id).toBe('depressiveSymptoms')
  const firstChecks = ['suicideNow', 'harmNow', 'suicidePlan']
  expect(
    all()
      .queue.slice(0, 3)
      .map((i) => i.q.key),
  ).toEqual(firstChecks)
  expect(
    view()
      .queue.slice(0, 3)
      .map((q) => q.key),
  ).toEqual(firstChecks)
  expect(referenceFor(q('otherStart'), 'depressiveSymptoms')).toBe('moodHistory')
  for (const key of ['bodyOrigin', 'bodySpread', 'worry']) expect(view().visible).not.toContain(q(key))
  expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
  expect(lines().flatMap((l) => l.sources)).toHaveLength(2)
  set('age', 36)
  set('otherStart', 'early spring')
  set('duration', 'six weeks')
  set('lowMood', true)
  set('moodPattern', 'most mornings')
  set('lostInterest', true)
  set('interestExamples', 'reading')
  set('moodCourse', 'fluctuating')
  set('moodAppetite', 'less')
  set('moodEnergy', true)
  set('moodSleep', true)
  set('moodSleepDetail', 'early waking')
  set('dailyLimit', true)
  set('dailyTasks', 'missed classes')
  set('selfCareChange', false)
  set('highEnergy', true)
  set('lessSleepNeed', true)
  set('suicideNow', false)
  write('harmNow', { status: 'declined' })
  set('deathWish', true)
  set('thoughtTiming', 'last weekend')
  set('lowMood', false, 1, 'collateral')
  set('dailyLimit', false, 1)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['deathWishReview'])
  expect(all().safety.map((x) => x.q.key)).toEqual(
    expect.arrayContaining(['harmNow', 'suicidePlan', 'suicideIntent', 'harmAccess']),
  )
  expect(all().queue.some((x) => x.q.key === 'harmNow')).toBe(false)
  expect(view(1).read('highEnergy')).toEqual(view().read('highEnergy'))
  expect(view(1).read('deathWish')).toBeUndefined()
  expect(view(1).visible).not.toContain(q('dailyTasks'))
  expect(text()).toMatch(/six weeks.*most mornings.*reading.*early waking.*missed classes/)
  expect(text()).toContain('The informant denies')
  expect(text('ar')).toMatch(/انخفاض المزاج.*تمنّي الموت.*ينفي المرافق/)
  expect(text()).not.toMatch(/diagnos|major depression|bipolar|self-harm|risk|clearance|treatment/i)
  const card = reasoning(all(), 'en')[0].comparisons[0]
  expect(card.gaps.some((i) => i.q.key === 'harmNow')).toBe(true)
  expect(card.differences).not.toContain(view().read('harmNow')!.id)
  set('lowMood', false)
  expect(view().read('moodPattern')).toBeUndefined()
  expect(view().read('moodCourse')).toBeUndefined()
  expect(view().read('interestExamples')).toBeDefined()
  expect(all().warnings).toHaveLength(1)
  set('deathWish', false)
  set('lostInterest', false)
  set('moodSleep', false)
  set('dailyLimit', false)
  set('highEnergy', false)
  expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
  expect(all().warnings).toEqual([])
  expect(text()).not.toMatch(
    /last weekend|reading|most mornings|fluctuating|missed classes|early waking|less need for sleep/,
  )
  set('highEnergy', true)
  expect(view().stale).toContain(q('lessSleepNeed'))
  expect(view().read('lessSleepNeed')).toBeUndefined()
})

const routes = [
  ['suicideNow', 'currentThoughts'],
  ['harmNow', 'currentThoughts'],
  ['suicidePlan', 'planOrIntent'],
  ['suicideIntent', 'planOrIntent'],
  ['harmAccess', 'meansAccess'],
  ['unsafeNow', 'safetyConcern'],
  ['harmOthersNow', 'othersConcern'],
  ['recentHarm', 'recentInjury'],
  ['pastAttempt', 'attemptReview'],
  ['deathWish', 'deathWishReview'],
  ['suicideEarlier', 'earlierThoughts'],
  ['harmEarlier', 'earlierThoughts'],
]
test.each(routes)('%s stands alone and reverses independently', (key, rule) => {
  const { set, write, all, view, encounter } = history('depressiveSymptoms', 'depressiveSymptoms')
  const shared = q(key).scope === 'encounter'
  expect(q(key).gate).toBeUndefined()
  expect(view().safety).toContain(q(key))
  set('lowMood', false, 1)
  set('supportNow', true, 1)
  for (const [other] of routes) if (other !== key) set(other, false, 1)
  set(key, true, 1)
  const before = all()
  expect(before.alertCount).toBe(1)
  const [warning] = before.warnings
  expect(warning.rule).toMatchObject({ id: rule, review: 'draft' })
  expect(warning.rule.refs.length).toBeGreaterThan(0)
  expect(warning.triggers.map((t) => t.answer)).toEqual([view(1).read(key)])
  expect(before.immediate).toBe(key !== 'pastAttempt')
  const seen = acknowledge(encounter(), warning.fingerprint)
  expect(seen.seen[0].episodes).toEqual(shared ? [] : [2])
  expect(overview(seen).warnings[0].seen).toBe(true)
  if (shared)
    expect(overview({ ...seen, complaints: [...seen.complaints].reverse() }).warnings[0].seen).toBe(true)
  for (const status of ['unsure', 'unknown', 'declined', 'unasked', 'na'] as const) {
    write(key, { status }, 1)
    expect(all().alertCount).toBe(0)
    expect(view(1).safety.includes(q(key))).toBe(status !== 'na')
    expect(presentAll(all(), 'en').flatMap((l) => l.sources)).not.toContain(view(1).read(key)!.id)
  }
  set(key, false, 1)
  expect(all().warnings).toEqual([])
  expect(view(1).gaps).not.toContain(q(key))
})

test('disputed safety stays visible, independent intent persists, and acknowledgement is revision-specific', () => {
  const { set, all, encounter } = history('depressiveSymptoms', 'depressiveSymptoms')
  expect(new Set(routes.map((r) => r[1]))).toEqual(
    new Set(pathwayAlerts.depressiveSymptoms.map((r) => r.id)),
  )
  set('suicideNow', true)
  set('harmNow', true)
  set('suicideIntent', true)
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['suicideNow', 'harmNow'])
  set('suicideNow', false)
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['harmNow'])
  set('harmNow', false, 1, 'collateral')
  const conflict = all()
  expect(conflict.disputedSafety.map((i) => i.q.key)).toEqual(['harmNow'])
  expect(conflict.warnings.map((w) => w.rule.id)).toEqual(['planOrIntent'])
  const entries = conflict.shared.accounts(q('harmNow'))!.entries
  for (const lang of ['en', 'ar'] as const) {
    const ids = presentAll(conflict, lang).flatMap((l) => l.sources)
    for (const a of entries) expect(ids).not.toContain(a.id)
  }
  const e = resolve(encounter(), undefined, q('harmNow'), entries[1].id)
  const seen = acknowledge(e, overview(e).warnings[0].fingerprint)
  const withdrawn = record(seen, undefined, 'suicideIntent', answered(false))
  expect(overview(withdrawn).alertCount).toBe(0)
  const again = record(withdrawn, undefined, 'suicideIntent', answered(true))
  expect(again.seen).toHaveLength(1)
  expect(overview(again).warnings[0].seen).toBe(false)
  expect(history('fatigue').view().visible).not.toContain(q('suicideNow'))
})
