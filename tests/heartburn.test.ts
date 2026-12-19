import { expect, test } from 'vitest'
import { suggest, upperPaths } from '../src/content/catalog'
import { questions } from '../src/content/questions'
import { referenceFor, sources } from '../src/content/sources'
import { applies } from '../src/engine/session'
import { history } from './history'

const path = 'heartburn'
test('heartburn and chest candidates are tentative in English and Arabic', () => {
  for (const query of ['burning chest', 'حرقان الصدر'])
    expect(suggest(query).map((p) => p.id)).toEqual(['chest', path])
  for (const query of ['heart burn', 'heartburn', 'حموضة', 'حُرقة المعدة'])
    expect(suggest(query).map((p) => p.id)).toEqual([path])
  for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
    expect(referenceFor(q, path) in sources, q.key).toBe(true)
    expect(q.prompt.en, q.key).toContain('?')
    expect(q.prompt.ar, q.key).toContain('؟')
  }
  const { all, view, write, text } = history(path)
  for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
    write('burnEpisode', { status })
    write('chestBurnNow', { status })
    expect(all().alertCount).toBe(0)
    expect(view().visible.some((q) => q.key === 'burnLocation')).toBe(
      ['unknown', 'unsure'].includes(status),
    )
    const safety = all().safety.map((i) => i.q.key)
    expect(safety.includes('chestBurnNow')).toBe(status !== 'na')
    expect(safety).toEqual(
      expect.arrayContaining(['now', 'dyspNow', 'swallowTrouble', 'haemNow', 'haemBlack']),
    )
    expect(text()).toBe('The patient presents with a concern about a burning sensation.')
    expect(text('ar')).toContain('شكوى تتعلق بإحساس بالحرقة')
  }
})

test('fictional meal and nocturnal history keeps patient wording and independent observations across episodes', () => {
  const { all, view, set, text, lines } = history(path, 'chest', 'odynophagia')
  set('burnEpisode', true)
  set('burnDescription', 'warm feeling after supper')
  set('burnLocation', 'rising towards throat')
  set('burnTiming', 'ten minutes yesterday')
  set('burnCourse', 'several evenings')
  set('burnPeak', 5)
  set('burnCurrent', 0)
  set('peak', 8, 1)
  set('burnMeal', true)
  set('burnMealDetail', 'after a large meal', 0, 'collateral')
  set('burnNight', true)
  set('burnSleep', 'woke at midnight')
  set('burnBend', true)
  set('burnPosition', 'eased sitting up')
  set('burnTaste', true)
  set('regurgitation', true)
  set('returnDetail', 'a mouthful of liquid')
  set('burnReturn', 'twice while lying down')
  set('swallowTrouble', false)
  set('swallowPain', true, 2)
  set('swallowPainSite', 'upper throat', 2)
  set('meds', 'fictional regular medicine')
  expect(all().items.filter((i) => i.q.key === 'meds')).toHaveLength(1)
  expect(view(2).read('swallowTrouble')).toBeUndefined()
  expect(view(2).read('regurgitation')).toBeUndefined()
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['swallowConcern'])
  for (const lang of ['en', 'ar'] as const) {
    const a = view().read('burnMealDetail')!
    const line = lines(lang).find((l) => l.sources.includes(a.id))!
    expect(line.text).toContain(lang === 'en' ? 'Collateral account' : 'بحسب المرافق')
    expect(line.complaintId).toBe(a.scope)
    expect(line.templateVersion).toBe('17')
    expect(text(lang)).toContain('twice while lying down')
    expect(text(lang)).toContain('eased sitting up')
    expect(text(lang)).toContain('upper throat')
    expect(text(lang)).not.toMatch(
      /reflux|g[eo]rd|aspirat|obstruct|cardiac|angina|diagnos|examin|hydration|ارتجاع|شفط|انسداد|قلبي|ذبحة|تشخيص|الفحص|جفاف/i,
    )
  }
  expect(text()).toContain('5/10')
  expect(text()).toContain('8/10')
  set('burnMeal', false)
  set('burnNight', false)
  set('burnBend', false)
  set('regurgitation', false)
  expect(text() + text('ar')).not.toMatch(/large meal|midnight|eased sitting|twice while|mouthful/)
  expect(text()).toContain('upper throat')
  set('burnMeal', true)
  expect(view().read('burnMealDetail')).toBeUndefined()
  expect(all().gaps.map((i) => i.q.key)).toContain('burnMealDetail')
})

test('current burning and breathlessness need two explicit undisputed answers, including across episodes', () => {
  for (const i of [0, 1]) {
    const { all, view, set, write, text } = history(path, 'dyspnoea')
    const pair = () => all().warnings.find((w) => w.rule.id === 'currentBurnBreath')
    set('dyspNow', true, i)
    set('dyspRest', true, i)
    set('burnEarlier', true)
    set('now', false)
    set('burnMeal', true)
    expect(pair()).toBeUndefined()
    set('chestBurnNow', true, 0, 'collateral')
    expect(pair()!.triggers.map((t) => [t.q.key, t.c.episode])).toEqual([
      ['chestBurnNow', 1],
      ['dyspNow', i + 1],
    ])
    expect(all().warnings.map((w) => w.rule.id)).not.toContain('ongoing')
    set('chestBurnNow', false)
    expect(pair()).toBeUndefined()
    expect(all().disputedSafety.map((j) => j.q.key)).toContain('chestBurnNow')
    write('chestBurnNow', { status: 'unasked' })
    expect(pair()).toBeDefined()
    set('burnEpisode', false)
    expect(view().conflicts.has('chestBurnNow')).toBe(true)
    expect(pair()).toBeUndefined()
    expect(text()).not.toContain('burning sensation in the chest now')
    expect(all().warnings.map((w) => w.rule.id)).toEqual(
      expect.arrayContaining(['dyspRest', 'burnChestWarning']),
    )
    set('burnEpisode', true)
    set('burnCurrent', 0)
    expect(pair()).toBeUndefined()
    set('burnCurrent', 4)
    expect(pair()).toBeDefined()
    set('burnPeak', 2)
    expect(view().conflicts.has('burnCurrent')).toBe(true)
    expect(text()).not.toContain('/10')
    set('burnPeak', 5)
    set('now', true)
    expect(all().warnings.map((w) => w.rule.id)).toContain('currentChestBreath')
    set('chestBurnNow', false, 0, 'collateral')
    set('burnEarlier', false)
    expect(
      all()
        .warnings.map((w) => w.rule.id)
        .sort(),
    ).toEqual(['currentChestBreath', 'dyspRest', 'ongoing'])
    set('dyspNow', false, i)
    expect(all().warnings.map((w) => w.rule.id)).toEqual(['ongoing'])
    set('now', false)
    expect(all().alertCount).toBe(0)
  }
})

test('chest effort, burning effort and possible bleeding are independent of meals and posture', () => {
  const { set, view, all, text } = history(path)
  set('burnFlat', true)
  set('burnMeal', true)
  set('burnRelief', 'eases at rest')
  set('effortChest', true)
  set('effortChestChange', true)
  set('effortChestDetails', 'one flight now')
  set('burnExertion', true)
  set('burnActivity', 'after walking')
  set('haemEarlier', true)
  set('haemBlack', true)
  set('haemStool', 'very dark yesterday')
  set('haemNow', false)
  const ids = () =>
    all()
      .warnings.map((w) => w.rule.id)
      .sort()
  expect(ids()).toEqual([
    'burnExertion',
    'effortChest',
    'effortChestChange',
    'haemStoolChange',
    'stoolVomitConcern',
  ])
  set('burnExertion', false)
  expect(text()).not.toContain('after walking')
  expect(text()).toContain('one flight now')
  set('effortChest', false)
  expect(view().read('effortChestChange')).toBeUndefined()
  expect(ids()).toEqual(['haemStoolChange', 'stoolVomitConcern'])
  set('haemBlack', false)
  set('haemEarlier', false)
  expect(ids()).toEqual([])
  expect(text() + text('ar')).not.toMatch(/bleeding source|very dark|one flight|مصدر النزف/)
})

test('all upper GI histories retain direct warning alternatives and corrections', () => {
  for (const symptom of upperPaths) {
    const { set, all } = history(symptom)
    for (const [id, keys] of Object.entries({
      swallowPassage: ['foodStuckNow', 'salivaBlocked', 'droolNow', 'noDrinksNow'],
      swallowConcern: ['swallowTrouble', 'swallowPain'],
      upperChest: ['giChest'],
      upperWeight: ['weightLoss'],
      airwayNow: ['airwayNow'],
      chestHeavy: ['chestHeavy'],
      speech: ['speech'],
      ongoing: ['now'],
      haemStoolChange: ['haemRectal', 'haemBlack'],
      stoolVomitConcern: ['haemEarlier', 'haemNow'],
      ...(symptom === path
        ? {
            burnIntakeConcern: ['burnAppetite', 'burnPersistentVomiting'],
            burnChestOverlap: ['burnSpread', 'burnCompanions'],
            burnChestWarning: ['burnEarlier', 'chestBurnNow'],
          }
        : {}),
    })) {
      for (const key of keys) {
        set(key, true)
        expect(
          all().warnings.map((w) => w.rule.id),
          key,
        ).toEqual([id])
        expect(all().warnings[0].triggers[0].q.key).toBe(key)
        set(key, false)
        expect(all().alertCount).toBe(0)
      }
    }
  }
})
