import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey, questions } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { applies, resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const path = 'haematemesis'
test('blood search does not assign a source and missing answers provide no positive or negative evidence', () => {
  for (const term of ['hematemesis', 'haematemesis', 'coffee grounds', 'أَسْتَفْرِغ دم', 'قيء دموي'])
    expect(suggest(term).map((p) => p.id)).toEqual([path])
  for (const term of ['blood from mouth', 'دم من الفم'])
    expect(suggest(term).map((p) => p.id)).toEqual(['haemoptysis', path])
  for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
    expect(referenceFor(q, path) in sources, q.key).toBe(true)
    expect(q.prompt.en, q.key).toContain('?')
    expect(q.prompt.ar, q.key).toContain('؟')
    expect(q.review).toBe('draft')
  }
  const { all, write, text } = history(path)
  expect(all().queue[0].q.key).toBe('haemNow')
  const baseline = all().total
  for (const status of ['unknown', 'unsure', 'na', 'declined', 'unasked'] as const) {
    write('haemNow', { status })
    expect(all().safety.some((i) => i.q.key === 'haemNow')).toBe(status !== 'na')
    expect(all().total > baseline).toBe(['unknown', 'unsure'].includes(status))
    expect(all().items.some((i) => i.q.key === 'haemOrder')).toBe(false)
    expect(all().warnings).toHaveLength(0)
    expect(text()).toBe('The patient presents with a concern about possible blood in vomit.')
    expect(text('ar')).toContain('باحتمال وجود دم')
  }
})
test('uncertain appearance, amount and recurrence are attributed without assigning site, cause or volume', () => {
  const { set, write, all, text, lines, view } = history(path)
  write('haemEarlier', { status: 'unsure' })
  set('haemLook', 'grounds')
  set('haemMixture', 'food and dark flecks')
  set('haemAmount', 'two streaks', 0, 'collateral')
  set('haemLimits', 'poor lighting', 0, 'student')
  set('haemTiming', 'around dawn')
  set('haemRepeat', true)
  set('haemTrend', 'twice within an hour')
  set('haemSwallowed', true)
  set('haemDrainage', 'earlier nosebleed')
  set('bloodBefore', true)
  set('bloodPriorCourse', 'last winter')
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['haemLook'])
  const amount = view().read('haemAmount')!
  for (const lang of ['en', 'ar'] as const) {
    const line = lines(lang).find((l) => l.sources.includes(amount.id))!
    expect(line.text).toContain('«\u2068two streaks\u2069»')
    expect(line.text).toContain(lang === 'ar' ? 'بحسب المرافق' : 'Collateral account')
    expect(line.complaintId).toBe(amount.scope)
    expect(line.templateVersion).toBe('18')
    expect(text(lang)).toContain(
      lang === 'ar' ? 'حبيبات تشبه تفل القهوة' : 'granular like coffee grounds',
    )
    expect(text(lang)).toContain(lang === 'ar' ? 'بحسب توثيق الطالب' : 'Student account')
    expect(text(lang)).not.toMatch(
      /upper gi|diagnos|mL|shock|dehydrat|ulcer|normal|varic|examination|تشخيص|جفاف|ملليلتر|دوالي|نزف هضمي|صدمة|قرحة|الفحص/i,
    )
  }
  set('haemEarlier', true)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['haemReport'])
  expect(view().read('haemLook')).toBeUndefined()
  set('haemOrder', 'later')
  expect(text()).toContain('after earlier vomit without visible blood')
  set('haemEarlier', false)
  expect(text() + text('ar')).not.toMatch(
    /streaks|lighting|dawn|twice|earlier vomit without|دون دم ظاهر/,
  )
  expect(text()).toMatch(/nosebleed/)
  expect(text()).toContain('last winter')
})
test('an explicit description can prompt review under uncertainty without establishing a route', () => {
  const { set, write, all, text } = history(path)
  write('haemNow', { status: 'unsure' })
  for (const value of ['red', 'dark', 'grounds']) {
    set('haemLook', value)
    expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['haemLook'])
    expect(text()).not.toContain('in vomit now')
    set('haemLook', 'other')
    expect(all().alertCount).toBe(0)
  }
  set('haemClots', true)
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['haemClots'])
  write('haemNow', { status: 'declined' })
  expect(all().warnings).toEqual([])
  expect(text()).not.toContain('clots')
})
test('the possible routes can coexist without attribution or cancellation', () => {
  const { set, all, view, text } = history(path, 'haemoptysis')
  set('haemNow', true)
  set('haemEarlier', false)
  set('haemSwallowed', true)
  set('haemCough', true)
  set('bloodNow', true, 1)
  set('bloodAmount', 'fictional sputum streak', 1)
  set('haemAmount', 'fictional dark specks')
  expect(view().read('bloodNow')).toBeUndefined()
  expect(view(1).read('haemAmount')).toBeUndefined()
  expect(all().warnings.map((w) => w.rule.id)).toEqual([
    'haemReport',
    'haemCoughConcern',
    'possibleBlood',
  ])
  set('haemNow', false)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['haemCoughConcern', 'possibleBlood'])
  expect(text()).toContain('sputum streak')
  expect(text()).not.toContain('dark specks')
  set('haemUnclear', true)
  expect(view().read('haemAmount')).toBeUndefined()
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['haemUnclear'])
})
test('shared medicine disagreement invalidates timing in every episode and resolution does not revive it', () => {
  const { set, all, lines, text, encounter } = history(path, 'haemoptysis', path)
  set('antithrombotic', true)
  set('giNsaid', true)
  set('giSsri', true)
  set('priorScope', true)
  set('scopeAccount', 'fictional account')
  set('bleedingTendency', false)
  set('liverDisease', false)
  set('giNsaidTiming', 'after first meal')
  set('giSsriTiming', 'recent change')
  set('giNsaidTiming', 'on waking', 2)
  for (const [i, timing] of ['first morning', 'yesterday', 'last month'].entries())
    set('bloodMedicineTiming', timing, i)
  for (const key of [
    'antithrombotic',
    'giNsaid',
    'giSsri',
    'priorScope',
    'liverDisease',
    'bleedingTendency',
  ])
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
  expect(all().warnings).toHaveLength(0)
  expect(lines().filter((l) => l.text.includes('current anticoagulant'))).toHaveLength(1)
  const before = all().shared.read('antithrombotic')!
  set('antithrombotic', false, 1, 'collateral')
  expect(all().conflicts.map((i) => i.q.key)).toEqual(['antithrombotic'])
  expect(all().stale.filter((i) => i.q.key === 'bloodMedicineTiming')).toHaveLength(3)
  expect(text() + text('ar')).not.toMatch(/anticoagulant|مضاد للتخثر|first morning|yesterday|last month/)
  const fixed = overview(resolve(encounter(), undefined, byKey.get('antithrombotic')!, before.id))
  expect(fixed.gaps.filter((i) => i.q.key === 'bloodMedicineTiming')).toHaveLength(3)
  expect(presentAll(fixed, 'en').flatMap((l) => l.sources)).toContain(before.id)
  set('giNsaid', false)
  expect(text()).not.toMatch(/first meal|on waking/)
  expect(text()).toContain('recent change')
})
test('current abdominal overlap needs two undisputed current reports, in one or different episodes', () => {
  for (const i of [0, 1]) {
    const { all, set, write, encounter, text } = history(path, 'abdomen')
    const pair = () => all().warnings.find((w) => w.rule.id === 'currentAbdBlood')
    set('haemEarlier', true)
    set('abdNow', true, i)
    expect(pair()).toBeUndefined()
    set('haemNow', true)
    expect(pair()!.triggers.map((t) => [t.c.episode, t.q.key])).toEqual([
      [1, 'haemNow'],
      [i + 1, 'abdNow'],
    ])
    const seen = overview(acknowledge(encounter(), pair()!.fingerprint))
    expect(seen.warnings.find((w) => w.rule.id === 'currentAbdBlood')?.seen).toBe(true)
    set('haemAmount', 'fictional sample')
    set('giVomit', false)
    expect(pair()).toBeUndefined()
    expect(all().warnings.some((w) => w.rule.id === 'haemReport')).toBe(true)
    expect(text() + text('ar')).not.toMatch(/sample|coffee-ground|تفل القهوة/)
    set('giVomit', true)
    expect(pair()).toBeDefined()
    set('haemNow', false, 0, 'collateral')
    expect(pair()).toBeUndefined()
    expect(all().disputedSafety.map((i) => i.q.key)).toContain('haemNow')
    expect(text()).not.toContain('sample')
    set('haemNow', true, 0, 'collateral')
    expect(pair()).toBeDefined()
    write('abdNow', { status: 'unknown' }, i)
    expect(pair()).toBeUndefined()
    set('abdNow', false, i)
    expect(pair()).toBeUndefined()
    expect(text()).not.toContain('sample')
  }
})
test('all haematemesis warning routes use active evidence and withdraw on correction', () => {
  const cases: Record<string, string[]> = {
    haemReport: ['haemNow', 'haemEarlier', 'haemUnclear'],
    haemVolume: ['haemIncreasing'],
    haemCirculation: ['haemFaint', 'haemLoss', 'haemSkin', 'lessUrine'],
    haemStoolChange: ['haemBlack', 'haemRectal'],
    haemCoughConcern: ['bloodNow', 'haemCough'],
    giAlertness: ['giAlertness'],
    giBreathing: ['giBreathing'],
    abdSeverity: ['severeAbd', 'abdominalSwelling'],
    harmfulExposure: ['harmfulExposure'],
  }
  expect(pathwayAlerts[path].map((r) => r.id).sort()).toEqual(
    [...Object.keys(cases), 'haemAssociated', 'currentAbdBlood'].sort(),
  )
  for (const [id, keys] of Object.entries(cases))
    for (const key of keys) {
      const { set, write, all, view } = history(path)
      if (key === 'haemIncreasing') write('haemNow', { status: 'unknown' })
      write(key, { status: 'unsure' })
      expect(all().alertCount).toBe(0)
      expect(all().safety.map((i) => i.q.key)).toContain(key)
      set(key, true)
      expect(all().immediate).toBe(true)
      expect(all().warnings[0].rule.id).toBe(id)
      expect(all().warnings[0].triggers.map((t) => t.answer)).toEqual([view().read(key)])
      set(key, false)
      expect(all().alertCount).toBe(0)
    }
  for (const key of ['haemEarlier', 'haemNow'])
    for (const associated of ['haemUnwell', 'giPain']) {
      const { set, all } = history(path)
      set(associated, true)
      expect(all().warnings).toEqual([])
      set(key, true)
      expect(
        all()
          .warnings.find((w) => w.rule.id === 'haemAssociated')
          ?.triggers.map((t) => t.q.key),
      ).toEqual([key, associated])
      set(associated, false)
      expect(all().warnings.map((w) => w.rule.id)).toEqual(['haemReport'])
      set(key, false)
      expect(all().warnings).toEqual([])
    }
})
