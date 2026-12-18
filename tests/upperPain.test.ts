import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { questions } from '../src/content/questions'
import { referenceFor, sources } from '../src/content/sources'
import { applies } from '../src/engine/session'
import { history } from './history'

test('English and Arabic location searches offer the general abdominal interview without selecting a site', () => {
  for (const s of ['RUQ pain', 'ألم تحت الضلوع اليمين', 'epigastric pain', 'ألم فم المعدة'])
    expect(suggest(s).map((p) => p.id)).toEqual(['abdomen'])
  const { view, text, all } = history('abdomen')
  for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, 'abdomen'))) {
    expect(referenceFor(q, 'abdomen') in sources, q.key).toBe(true)
    expect(q.prompt.en, q.key).toContain('?')
    expect(q.prompt.ar, q.key).toContain('؟')
  }
  expect(view().visible.map((q) => q.key)).not.toContain('upperSite')
  expect(all().safety.map((i) => i.q.key)).toEqual(
    expect.arrayContaining(['now', 'dyspNow', 'vomitBlood', 'jaundice', 'backWithVomit']),
  )
  expect(text() + text('ar')).not.toMatch(/right|breastbone|اليمين|عظمة الصدر/)
})
test('fictional correction under right ribs to epigastrium retires location details but preserves independent shared and urgent evidence', () => {
  const { set, all, view, lines, text } = history('abdomen', 'jaundice', 'abdomen')
  set('yellowSkin', true, 1)
  set('bileProcedure', true, 1)
  set('bileSequence', 'two years before pain')
  set('bileSequence', 'one year before colour change', 1)
  expect(all().items.filter((i) => i.q.key === 'bileProcedure')).toHaveLength(1)
  set('abdLocation', 'upper')
  set('upperAbd', 'began near navel')
  set('upperSite', 'right')
  set('upperMoved', true)
  set('upperRoute', 'upwards in an hour')
  set('rightSpread', true)
  set('rightSpreadDetail', 'toward shoulder', 0, 'collateral')
  set('rightPersistence', 'two hours')
  set('jaundice', true)
  set('abdYellowTiming', 'eyes yesterday')
  set('rightSequence', 'chills then right pain')
  set('giChills', true)
  set('temperatureCourse', 'two spells overnight')
  set('now', true)
  set('dyspNow', true)
  set('vomitBlood', true)
  set('abdBloodDetail', 'a few red flecks')
  set('abdLocation', 'lower', 2)
  set('lowerAbd', 'left lower side', 2)
  const warnings = () => all().warnings.map((w) => w.rule.id)
  expect(warnings()).toEqual(
    expect.arrayContaining([
      'abdBleeding',
      'abdYellow',
      'yellowReport',
      'abdominalFever',
      'ongoing',
      'currentChestBreath',
    ]),
  )
  const a = view().read('rightSpreadDetail')!
  for (const lang of ['en', 'ar'] as const) {
    const l = lines(lang).find((l) => l.sources.includes(a.id))!
    expect(l.complaintId).toBe(a.scope)
    expect(l.text).toContain(lang === 'en' ? 'Collateral account' : 'بحسب المرافق')
    expect(text(lang)).toContain('toward shoulder')
  }
  const before = warnings()
  set('upperSite', 'middle')
  expect(warnings()).toEqual(before)
  expect(view().read('rightSpread')).toBeUndefined()
  expect(view().gaps.map((q) => q.key)).toContain('middleSpread')
  set('middleSpread', true)
  set('middleSpreadDetail', 'through to back')
  set('middleBurn', true)
  set('middleReturn', false)
  set('middleFull', true)
  set('middleTiming', 'after breakfast')
  for (const lang of ['en', 'ar'] as const) {
    expect(text(lang)).not.toMatch(
      /upwards|toward shoulder|two hours|chills then|right ribs|الأضلاع اليمنى|reflux|hepatic|cardiac|biliary|pancrea|exam|ارتجاع|صفراويّة|قلبي|بنكرياس|الفحص/i,
    )
    expect(text(lang)).toContain('through to back')
    expect(text(lang)).toContain('after breakfast')
    expect(text(lang)).toContain('left lower side')
    expect(text(lang)).toContain('two years before pain')
  }
  set('abdLocation', 'lower')
  expect(text() + text('ar')).not.toMatch(
    /near navel|upwards|through to back|after breakfast|breastbone|عظمة الصدر/,
  )
  expect(text()).toContain('a few red flecks')
  set('abdLocation', 'upper')
  expect(view().read('upperSite')).toBeUndefined()
  set('upperSite', 'right')
  expect(view().gaps.map((q) => q.key)).toContain('rightSpread')
  set('rightSpread', true)
  expect(view().read('rightSpreadDetail')).toBeUndefined()
  set('jaundice', false)
  expect(warnings()).not.toContain('abdYellow')
  expect(warnings()).toContain('yellowReport')
  expect(text()).not.toContain('eyes yesterday')
})
test('joint upper sites, timing, meal, posture, previous care and exertional thresholds keep separate dependencies', () => {
  const { set, write, view, all, text } = history('abdomen', 'heartburn')
  set('abdLocation', 'upper')
  set('upperSite', 'both')
  set('rightSpread', false)
  set('middleSpread', true)
  set('course', 'intermittent')
  set('frequency', 'twice today')
  set('abdSpells', 'twenty minutes')
  set('previousPain', true)
  set('abdPriorCare', 'earlier check')
  set('position', true)
  set('upperPosition', 'less on leaning')
  set('meals', true)
  set('upperMealTiming', 'before lunch')
  set('abdExertion', true)
  set('abdEffortDetail', 'one flight')
  set('abdVomiting', true)
  set('vomitOrder', 'after pain')
  set('abdVomitDetail', 'once today')
  set('burnMeal', false, 1)
  expect(text()).toMatch(/twice today.*twenty minutes.*earlier check.*one flight/)
  expect(text('ar')).toContain('less on leaning')
  set('upperSite', 'middle', 0, 'collateral')
  expect(view().conflicts.has('upperSite')).toBe(true)
  expect(text()).not.toMatch(/under the right|side or back|right shoulder/)
  expect(text()).toContain('before lunch')
  write('upperSite', { status: 'unasked' }, 0, 'collateral')
  expect(view().read('middleSpread')).toBeUndefined()
  set('course', 'constant')
  for (const key of ['position', 'meals', 'previousPain', 'abdExertion', 'abdVomiting']) set(key, false)
  expect(text() + text('ar')).not.toMatch(
    /twice today|twenty minutes|less on leaning|before lunch|earlier check|one flight|after pain|once today/,
  )
  expect(all().alertCount).toBe(0)
})
test('severity and vomiting contradictions never cancel direct safety evidence or create current pairs', () => {
  const { set, all, text, view } = history('abdomen', 'haematemesis')
  set('abdNow', true)
  set('peak', 4)
  set('abdIntensity', 6)
  expect(view().conflicts.has('peak')).toBe(true)
  set('abdIntensity', 0)
  set('haemNow', true, 1)
  set('backWithVomit', true)
  set('abdVomiting', false)
  expect(all().warnings.map((w) => w.rule.id)).toContain('abdBackVomit')
  expect(all().warnings.map((w) => w.rule.id)).not.toContain('currentAbdBlood')
  expect(text()).not.toMatch(/0\/10|abdominal pain now|back with vomiting|vomiting during the abdominal/)
  set('peak', 0)
  expect(view().conflicts.has('abdNow')).toBe(true)
  set('peak', 4)
  set('abdIntensity', 3)
  expect(all().warnings.map((w) => w.rule.id)).toContain('currentAbdBlood')
  set('abdNow', false)
  expect(text()).not.toContain('3/10')
  expect(all().warnings.map((w) => w.rule.id)).not.toContain('currentAbdBlood')
})
test('abdominal warning inputs reverse with no location selected, including simultaneous chest and breathing evidence', () => {
  for (const key of [
    'sudden',
    'abdExertion',
    'backWithVomit',
    'jaundice',
    'giFever',
    'giChills',
    'giChest',
    'chestHeavy',
    'giAlertness',
    'giBreathing',
    'speech',
    'now',
  ]) {
    const { all, set, write } = history('abdomen')
    set(key, true)
    expect(
      all().warnings.flatMap((w) => w.triggers.map((t) => t.q.key)),
      key,
    ).toEqual([key])
    write(key, { status: 'unknown' })
    expect(all().alertCount).toBe(0)
    set(key, false)
    expect(all().alertCount).toBe(0)
  }
  const { set, all, view, text } = history('abdomen')
  set('now', true)
  set('dyspNow', true)
  set('dyspRest', true)
  set('abdChestTiming', 'breathless first')
  expect(
    all()
      .warnings.find((w) => w.rule.id === 'currentChestBreath')
      ?.triggers.map((t) => t.q.key),
  ).toEqual(['now', 'dyspNow'])
  set('giChest', false)
  expect(view().conflicts.has('now')).toBe(true)
  expect(text()).not.toContain('breathless first')
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['ongoing', 'dyspRest'])
  set('now', false)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['dyspRest'])
  set('dyspNow', false)
  set('dyspNow', true)
  expect(all().warnings).toHaveLength(0)
})

test('a zero abdominal peak cannot discredit separate current chest pain or its breathing warning', () => {
  const { set, all, text } = history('abdomen')
  set('peak', 0)
  set('now', true)
  set('dyspNow', true)
  expect(all().conflicts).toHaveLength(0)
  expect(all().warnings.map((w) => w.rule.id)).toContain('currentChestBreath')
  expect(text()).toContain('ongoing chest pain')
  expect(text()).toContain('0/10')
})
