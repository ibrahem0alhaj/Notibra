import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { questions } from '../src/content/questions'
import { referenceFor, sources } from '../src/content/sources'
import { applies } from '../src/engine/session'
import { history } from './history'

test('colour searches and uncertain observations never establish jaundice', () => {
  for (const query of ['yellow eyes', 'jaundice', 'اصفرار الجلد', 'صفار العين'])
    expect(suggest(query)[0].id).toBe('jaundice')
  for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, 'jaundice'))) {
    expect(referenceFor(q, 'jaundice') in sources, q.key).toBe(true)
    expect(q.prompt.en, q.key).toContain('?')
    expect(q.prompt.ar, q.key).toContain('؟')
  }
  const { all, view, write, set, text } = history('jaundice')
  for (const status of ['declined', 'na', 'unasked', 'unknown', 'unsure'] as const) {
    write('yellowEyes', { status })
    expect(view().visible.some((q) => q.key === 'yellowAccount')).toBe(
      ['unknown', 'unsure'].includes(status),
    )
    expect(all().alertCount).toBe(0)
    const safety = all().safety.map((i) => i.q.key)
    expect(safety.includes('yellowEyes')).toBe(status !== 'na')
    expect(safety).toEqual(expect.arrayContaining(['giAlertness', 'newBleeding']))
  }
  set('yellowAccount', 'hard to see')
  set('darkUrine', true)
  set('paleStool', true)
  set('itch', true)
  expect(all().alertCount).toBe(0)
  expect(text()).toContain('hard to see')
  expect(text() + text('ar')).not.toMatch(/jaundice|exam|obstruct|diagnos|يرقان|الفحص|انسداد|تشخيص/i)
})
test('fictional colour sequence, collateral account, exposures and weight are traceable and reversible', () => {
  const { set, all, text, view, lines } = history('jaundice')
  set('yellowSkin', false)
  set('yellowEyes', true, 0, 'collateral')
  set('yellowObserver', 'other')
  set('yellowStart', 'two mornings ago')
  set('yellowCourse', 'less clear today')
  set('yellowPrior', true)
  set('yellowPriorDetail', 'once last year')
  set('darkUrine', true)
  set('urineColourCourse', 'tea coloured before this')
  set('paleStool', true)
  set('paleCourse', 'lighter yesterday')
  set('itch', true)
  set('itchTiming', 'arms first')
  set('giPain', true)
  set('giPainTiming', 'right side yesterday')
  set('yellowPain', 'brief, 4 out of 10')
  set('weightLoss', true)
  set('weightLossDetail', 'about two kilos')
  set('yellowBloodContact', true)
  set('yellowContactTime', 'piercing months ago')
  for (const lang of ['en', 'ar'] as const) {
    const a = view().read('yellowEyes')!
    const l = lines(lang).find((l) => l.sources.includes(a.id))!
    expect(l.complaintId).toBe(a.scope)
    expect(l.text).toContain(lang === 'en' ? 'The informant reports' : 'يذكر المرافق')
    expect(text(lang)).toContain('about two kilos')
    expect(text(lang)).toContain('arms first')
    expect(text(lang)).not.toMatch(/jaundice|hepat|biliary|diagnos|يرقان|كبدي|تشخيص/i)
  }
  set('yellowEyes', false, 0, 'collateral')
  for (const key of [
    'yellowPrior',
    'darkUrine',
    'paleStool',
    'itch',
    'giPain',
    'weightLoss',
    'yellowBloodContact',
  ])
    set(key, false)
  expect(all().alertCount).toBe(0)
  expect(text() + text('ar')).not.toMatch(
    /two mornings|less clear|last year|tea coloured|lighter yesterday|arms first|right side|brief|two kilos|piercing/,
  )
  set('yellowEyes', true, 0, 'collateral')
  expect(view().read('yellowStart')).toBeUndefined()
  expect(all().gaps.map((i) => i.q.key)).toContain('yellowStart')
})
test('shared procedure disputes retire both episode descriptions but preserve independent medicine histories', () => {
  const { set, write, view, text, all } = history('jaundice', 'jaundice', 'vomiting')
  set('bileProcedure', true)
  set('bileSequence', 'a year before')
  set('bileSequence', 'a month before', 1)
  set('giDrugTiming', 'first exposure')
  set('giDrugTiming', 'second exposure', 1)
  set('giOperation', true, 2)
  expect(all().items.filter((i) => i.q.key === 'bileProcedure')).toHaveLength(1)
  expect(view().read('giOperation')).toBe(view(2).read('giOperation'))
  expect(text()).toContain('a month before')
  set('bileProcedure', false, 1, 'collateral')
  expect(view().conflicts.has('bileProcedure')).toBe(true)
  expect(text() + text('ar')).not.toMatch(/year before|month before|bile duct|القنوات الصفراوية/)
  write('bileProcedure', { status: 'unasked' }, 1, 'collateral')
  expect(view().read('bileSequence')).toBeUndefined()
  expect(view(1).read('bileSequence')).toBeUndefined()
  expect(text()).toMatch(/first exposure.*second exposure/)
})
test('direct danger remains actionable with disputed colour, even after a different warning reverses', () => {
  for (const key of [
    'yellowEyes',
    'yellowSkin',
    'giAlertness',
    'giBreathing',
    'severeAbd',
    'abdominalSwelling',
    'newBleeding',
    'newBruises',
    'giFever',
    'giChills',
    'vomitBlood',
    'blackStool',
    'giVomit',
    'weightLoss',
    'harmfulExposure',
  ]) {
    const { all, set } = history('jaundice')
    set(key, true)
    expect(
      all().warnings.flatMap((w) => w.triggers.map((t) => t.q.key)),
      key,
    ).toEqual([key])
    set(key, false)
    expect(all().warnings, key).toHaveLength(0)
  }
  const { all, set, write, text } = history('jaundice')
  set('yellowEyes', true)
  set('yellowEyes', false, 0, 'collateral')
  set('giAlertness', true)
  set('newBleeding', true)
  write('newBleeding', { status: 'unsure' })
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['giAlertness'])
  expect(text()).not.toContain('whites of the eyes')
})
