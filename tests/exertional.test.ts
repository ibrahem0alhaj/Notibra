import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { record, resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { answered, history } from './history'

const paths = ['claudication', 'exercise'] as const
test('bilingual suggestions open sourced histories without asserting diagnosis or functional class', () => {
  for (const term of [
    'intermittent claudication',
    'calf cramps',
    'رجلي توجعني إذا مشيت',
    'العرج المتقطع',
  ])
    expect(suggest(term)[0].id).toBe('claudication')
  for (const term of [
    'exercise intolerance',
    'reduced exercise tolerance',
    'أتعب بسرعة',
    'ضعف تحمل المجهود',
  ])
    expect(suggest(term)[0].id).toBe('exercise')
  for (const path of paths) {
    const { all, view, text, lines } = history(path)
    expect(all().warnings).toEqual([])
    expect(all().queue[0].q.key).toBe(path === 'claudication' ? 'suddenLegPain' : 'speech')
    expect(lines()).toHaveLength(1)
    expect(text()).not.toMatch(/reports|denies|claudication|artery disease|heart failure|NYHA/i)
    expect(text('ar')).not.toMatch(/وجود|العرج المتقطع|قصور القلب/)
    for (const q of view().visible.filter((q) => q.scope === 'complaint')) {
      expect(referenceFor(q, path)).not.toBe('practice')
      expect(q.prompt.ar).toMatch(/\p{Script=Arabic}/u)
      expect(q.prompt.en).toContain('?')
    }
  }
})

test('leg location, walking onset and relief are scoped independently of rest pain', () => {
  const { set, write, all, view, text, lines } = history('claudication')
  set('legSideSymptoms', 'both')
  set('legComparison', 'right')
  set('legSite', 'both calves')
  set('legEffort', true)
  set('legWalking', true)
  set('legDistance', 85)
  set('legRepeat', false)
  set('legRelief', true)
  set('legReliefTime', 'three minutes')
  set('legSit', false)
  set('legRestPain', true)
  set('legNight', true)
  set('legPosition', 'worse with elevation')
  expect(text()).toMatch(/worse on the right.*both calves/)
  expect(text('ar')).toContain('أشد في اليمين')
  expect(text()).toContain('85 m')
  expect(text('ar')).toContain('85 متر')
  expect(text()).toContain('three minutes')
  expect(text()).not.toMatch(/diagnos|ischemia|thrombosis|exercise test/i)
  const siteId = view().read('legSite')!.id
  set('legSideSymptoms', 'left')
  expect(view().read('legSite')).toBeUndefined()
  expect(lines().flatMap((l) => l.sources)).not.toContain(siteId)
  expect(text()).not.toMatch(/both calves|worse on the right/)
  set('legRelief', false)
  set('legPersistent', 'lasts an hour')
  expect(text()).not.toMatch(/three minutes|need to sit/)
  write('legEffort', { status: 'unsure' })
  expect(text()).not.toMatch(/85 m|lasts an hour|a consistent walking distance/)
  expect(text()).toContain('worse with elevation')
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['restPainOrWound'])
  set('legEffort', true)
  expect(view().read('legWalking')).toBeUndefined()
  set('legWalking', true)
  expect(view().read('legDistance')).toBeUndefined()
  expect(view().gaps.map((q) => q.key)).toContain('legDistance')
  set('legRestPain', false)
  expect(all().warnings).toEqual([])
  expect(text()).not.toMatch(/worse with elevation|waking at night/)
})

test('leg pain conflicts withhold affected details while preserving direct concerns and independent chest answers', () => {
  const { set, all, text } = history('claudication')
  set('legPeak', 3)
  set('legCurrent', 6)
  expect(all().conflicts).toHaveLength(2)
  expect(text()).not.toContain('/10')
  set('legCurrent', 0)
  set('legPeak', 0)
  set('now', true)
  expect(all().conflicts).toHaveLength(0)
  expect(text()).toContain('Current leg pain is 0/10')
  set('legRestPain', true)
  set('legPosition', 'fictional-position')
  set('suddenLegPain', true)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['acuteLimbChange', 'restPainOrWound', 'ongoing'])
  expect(text()).not.toMatch(/Peak leg|sudden severe|at rest|fictional-position/)
  expect(text('ar')).not.toContain('fictional-position')
  set('legPeak', 9)
  expect(all().conflicts).toHaveLength(0)
  expect(text()).toContain('fictional-position')
})

test('baseline and current function, improvement, full recovery and later worsening remain distinct', () => {
  const { set, write, all, text, view } = history('exercise')
  const { total, done } = all()
  set('walkingLimit', true)
  expect(all().total).toBe(total + 3)
  expect(all().done).toBe(done + 1)
  set('walkBefore', 100000)
  expect(() => set('walkNow', 100001)).toThrow()
  expect(() => set('walkNow', -1)).toThrow()
  set('walkNow', 0)
  expect(text()).toContain('about 0 m')
  set('walkingLimit', false)
  expect(all().total).toBe(total)
  expect(all().done).toBe(done + 1)
  expect(text()).not.toMatch(/100000|about 0 m/)
  set('activityBefore', 'shopping for an hour')
  set('activityNow', 'five minutes')
  set('stairsLimit', true)
  set('stairsChange', 'two flights to six steps')
  set('effortEnergy', true)
  set('energySleep', 'no change with sleep')
  set('activityRest', true)
  set('activityRestTime', 'a minute')
  set('activityRecovered', false)
  set('activityResidual', 'tired all morning')
  set('activityLater', true)
  set('laterTiming', 'fatigue the next day')
  expect(text()).toMatch(
    /shopping for an hour.*five minutes.*six steps.*no change with sleep.*a minute.*tired all morning.*next day/,
  )
  set('activityRecovered', true)
  set('activityRecoveryTime', 'by midday')
  write('activityRest', { status: 'declined' })
  write('activityLater', { status: 'na' })
  write('stairsLimit', { status: 'unknown' })
  expect(text('ar')).toContain('by midday')
  expect(text()).not.toMatch(/six steps|a minute|tired all morning|next day|NYHA|denies improvement/)
  expect(view().read('activityRestTime')).toBeUndefined()
  expect(all().gaps.map((i) => i.q.key)).toContain('activityRest')
  expect(all().queue.map((i) => i.q.key)).not.toContain('activityRest')
})

test('one shared vascular history and smoking account, separate walking estimates and provenance across five histories', () => {
  const { set, all, view, lines, encounter } = history(
    'exercise',
    'claudication',
    'chest',
    'dyspnoea',
    'oedema',
    'exercise',
  )
  set('smoke', false, 2)
  set('legArteryHistory', true, 1)
  set('legProcedures', 'left procedure years ago')
  for (const key of ['legArteryHistory', 'legProcedures', 'kidneyDisease', 'heartFailure', 'smoke']) {
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
  }
  for (const i of [0, 1, 5]) {
    set('walkingLimit', true, i)
    set('walkNow', 100 + i, i)
  }
  set('exertion', true, 2)
  set('walk', 250, 2)
  set('breathEffort', true, 3)
  set('limitedEffort', 'one block', 3)
  set('legSide', 'right', 4)
  expect(view(1).read('legSideSymptoms')).toBeUndefined()
  for (const lang of ['en', 'ar'] as const) {
    const report = lines(lang)
    const evidence = report.flatMap((l) => l.sources)
    const active = all().items.flatMap((i) => i.view.read(i.q.key)?.id ?? [])
    expect(evidence.sort()).toEqual([...active, ...encounter().complaints.map((c) => c.id)].sort())
    for (const i of [0, 1, 5]) {
      const line = report.find((l) => l.sources.includes(view(i).read('walkNow')!.id))!
      expect(line.complaintId).toBe(encounter().complaints[i].id)
      expect(line.text).toContain(String(100 + i))
    }
  }
  set('legArteryHistory', false, 0, 'collateral')
  expect(all().conflicts).toHaveLength(1)
  expect(lines().some((l) => l.text.includes('left procedure'))).toBe(false)
  expect(view(1).read('walkNow')).toMatchObject({ value: 101 })
  expect(
    history('chest')
      .view()
      .visible.map((q) => q.key),
  ).not.toContain('legArteryHistory')
})

test('pair only explicit current reports and withhold disputed or inactive evidence in both languages', () => {
  const { all, set, write, text, encounter, view } = history(
    'exercise',
    'claudication',
    'chest',
    'dyspnoea',
    'oedema',
  )
  set('activitySwelling', true)
  set('activityBreath', true)
  set('effortChest', true, 1)
  const pairs = () =>
    all()
      .warnings.filter((w) => w.rule.id.startsWith('current'))
      .map((w) => w.triggers.map((t) => t.c.episode))
  expect(pairs()).toEqual([])
  set('swollenBreath', true)
  set('activitySwellingSide', 'right ankle last week')
  set('dyspNow', true)
  set('now', true, 2)
  set('oedemaNow', true, 4)
  expect(pairs()).toEqual([
    [3, 1],
    [5, 1],
  ])
  set('dyspNow', false, 0, 'collateral')
  expect(pairs()).toEqual([])
  expect(all().disputedSafety.map((i) => i.q.key)).toContain('dyspNow')
  set('dyspNow', true, 3)
  set('now', true, 1)
  expect(pairs()).toEqual([
    [2, 4],
    [3, 4],
    [5, 4],
  ])
  write('activitySwelling', { status: 'unknown' })
  expect(all().warnings.some((w) => w.rule.id === 'activitySwellingOverlap')).toBe(false)
  expect(text()).not.toMatch(/right ankle|while the leg|both reported now|heart failure|caused by/)
  expect(text('ar')).not.toMatch(/right ankle|أثناء تورّم|قصور القلب/)
  const e = encounter()
  const q = byKey.get('dyspNow')!
  const confirmed = resolve(e, e.complaints[0], q, view().accounts(q)!.entries[0].id)
  expect(overview(confirmed).warnings.filter((w) => w.rule.id === 'currentChestBreath')).toHaveLength(4)
  expect(presentAll(overview(confirmed), 'en').some((l) => l.text.includes('right ankle'))).toBe(false)
})

test('every activity warning route reverses and needs fresh acknowledgement for changed evidence', () => {
  const routes: Record<string, string[]> = {
    acuteLimbChange: ['suddenLegPain', 'legCold', 'legPale', 'legNumb', 'legWeak'],
    restPainOrWound: ['legRestPain', 'legWound'],
    activityDrop: ['activityDrop'],
    effortChest: ['effortChest'],
    effortChestChange: ['effortChestChange'],
    effortBlackout: ['effortBlackout'],
    activityBreathing: ['dailyBreath', 'moreBreath'],
    activitySwellingOverlap: ['swollenBreath', 'swollenChest'],
    ongoing: ['now'],
    speech: ['speech'],
    dyspRest: ['dyspRest'],
    currentChestBreath: ['dyspNow'],
    activityPalpitations: ['activityPalpitations'],
    activityWeakness: ['effortWeakness'],
  }
  const parents: Record<string, string> = {
    effortChestChange: 'effortChest',
    activitySwellingOverlap: 'activitySwelling',
    dyspRest: 'dyspNow',
    currentChestBreath: 'now',
  }
  for (const path of paths)
    for (const rule of pathwayAlerts[path])
      for (const key of routes[rule.id]) {
        const { all, set, write, encounter } = history(path)
        const parent = parents[rule.id]
        if (parent) set(parent, true)
        write(key, { status: 'unknown' })
        expect(all().safety.map((i) => i.q.key)).toContain(key)
        const matches = (e = encounter()) => overview(e).warnings.filter((w) => w.rule.id === rule.id)
        expect(matches()).toEqual([])
        set(key, true)
        expect(matches()).toHaveLength(1)
        const [warning] = matches()
        expect(warning.triggers.map((t) => t.q.key)).toEqual(
          parent && rule.id !== 'dyspRest' ? [parent, key] : [key],
        )
        const seen = acknowledge(encounter(), warning.fingerprint)
        expect(matches(seen)[0].seen).toBe(true)
        const corrected = record(seen, seen.complaints[0], key, answered(false))
        expect(matches(corrected)).toHaveLength(0)
        const renewed = record(corrected, corrected.complaints[0], key, answered(true))
        expect(matches(renewed)[0].seen).toBe(false)
        expect(renewed.seen).toHaveLength(1)
      }
})
