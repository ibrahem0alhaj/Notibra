import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey, questions } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { applies, record, resolve } from '../src/engine/session'
import { answered, history } from './history'

const paths = ['sputum', 'haemoptysis'] as const
test('bilingual aliases and prompts describe concerns, never confirmed findings', () => {
  for (const [path, terms] of [
    ['sputum', ['sputum', 'phlegm', 'يطلع لي بلغم', 'بَلْغَم']],
    ['haemoptysis', ['haemoptysis', 'hemoptysis', 'blood in sputum', 'أكح دم', 'نفث الدم', 'بلغم دموي']],
  ] as const)
    for (const term of terms) expect(suggest(term).map((p) => p.id)).toEqual([path])
  for (const path of paths) {
    for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
      expect(referenceFor(q, path)).not.toBe('practice')
      expect(q.prompt.en, q.key).toContain('?')
      expect(q.prompt.ar, q.key).toContain('؟')
    }
    const { all, lines, text, write, set } = history(path)
    expect(all().queue[0].q.key).toBe('bloodNow')
    expect(lines()).toHaveLength(1)
    expect(text()).toContain('The presenting concern is')
    expect(text('ar')).toContain('تتعلّق الاستشارة')
    set('respOnset', 'possible blood and green mucus last year')
    for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
      write('bloodNow', { status })
      expect(all().safety.some((i) => i.q.key === 'bloodNow')).toBe(status !== 'na')
      expect(all().items.some((i) => i.q.key === 'bloodAmount')).toBe(
        ['unknown', 'unsure'].includes(status),
      )
      expect(all().warnings).toEqual([])
      expect(text()).not.toMatch(/denies|haemoptysis|diagnos|infection|mL|normal|safe|emergency/i)
      expect(text('ar')).not.toMatch(/لا يوجد|نُفي|أُبلغ|نفث الدم|تشخيص|عدوى|ملليلتر|طبيعي/)
    }
  }
})

test('phlegm origin, baseline and recurrence have independent denominators and reversible detail', () => {
  const { all, set, write, text, view } = history('sputum')
  const { total, done } = all()
  write('phlegmRaised', { status: 'unsure' })
  expect(all().total).toBe(total + 1)
  expect(all().done).toBe(done)
  set('phlegmOrigin', 'unclear')
  expect(text()).toContain('mixed or unclear')
  expect(text('ar')).toContain('مختلط أو غير واضح')
  expect(() => set('phlegmDay', 'one cup')).toThrow('Inactive')
  set('phlegmRaised', true)
  expect(view().read('phlegmOrigin')).toBeUndefined()
  expect(all().total).toBe(total + 6)
  set('phlegmDay', 'one cup of mucus')
  set('phlegmLook', 'green and sticky')
  set('phlegmOdour', true)
  set('phlegmTiming', 'on waking')
  set('phlegmSequence', 'after clearing throat')
  set('phlegmOrigin', 'upper')
  expect(all().done).toBe(done + 7)
  expect(all().warnings).toEqual([])
  expect(text()).not.toMatch(/infection|bacterial|blood|pneumonia/i)
  set('phlegmUsual', true)
  set('phlegmBaseline', 'normally scant')
  set('phlegmReturns', true)
  set('phlegmSpells', 'twice in winter')
  set('phlegmClear', true)
  set('phlegmClearChange', 'harder today')
  set('phlegmRaised', false)
  expect(all().done).toBe(done + 7)
  expect(all().total).toBe(total + 3)
  expect(all().stale).toHaveLength(6)
  for (const lang of ['en', 'ar'] as const) {
    expect(text(lang)).not.toMatch(/one cup|green|on waking|throat|unpleasant|كريهة/)
    expect(text(lang)).toMatch(/normally scant.*harder today.*twice in winter/)
  }
  set('phlegmRaised', true)
  expect(all().gaps.map((i) => i.q.key)).toContain('phlegmDay')
  expect(text()).not.toContain('one cup')
})

test('earlier possible blood, uncertainty, timing and amount stay quoted and separate from current and prior history', () => {
  const { all, write, set, view, text, lines } = history('haemoptysis')
  set('bloodNow', false)
  write('bloodOther', { status: 'unsure' })
  set('bloodOrigin', 'unclear')
  set('bloodClues', 'poor light')
  set('bloodSequence', 'retching then throat clearing')
  set('noseMouth', true)
  set('noseTiming', 'overnight nosebleed')
  set('bloodAppearance', 'red streaks in mucus')
  set('bloodAmount', 'a few flecks', 0, 'collateral')
  set('bloodEstimate', 'limited')
  set('bloodTiming', 'yesterday at dusk')
  set('bloodRepeated', true)
  set('bloodIntervals', 'twice several hours apart')
  set('bloodBefore', true)
  set('bloodPriorCourse', 'different last winter')
  set('phlegmRaised', true)
  set('phlegmDay', 'half a cup')
  expect(all().warnings).toEqual([])
  expect(text()).toContain('unclear or possibly more than one site')
  expect(text('ar')).toContain('غير واضح')
  const amount = view().read('bloodAmount')!
  for (const lang of ['en', 'ar'] as const) {
    const evidence = lines(lang).find((l) => l.sources.includes(amount.id))!
    expect(evidence.text).toContain(lang === 'en' ? 'Collateral account' : 'بحسب المرافق')
    expect(evidence.text).toContain('«\u2068a few flecks\u2069»')
    expect(evidence.complaintId).toBe(amount.scope)
    expect(evidence.text).not.toContain('half a cup')
    expect(text(lang)).not.toMatch(
      /massive|haemoptysis|haematemesis|mL|diagnos|نفث الدم|قيء دموي|ملليلتر|تشخيص/i,
    )
  }
  set('bloodOrigin', 'upper')
  expect(text()).not.toContain('poor light')
  expect(text()).toContain('overnight nosebleed')
  set('bloodOther', false)
  for (const lang of ['en', 'ar'] as const) {
    expect(text(lang)).not.toMatch(/nosebleed|retching|streaks|flecks|limited|dusk|twice|محدودة/)
    expect(text(lang)).toContain('different last winter')
    expect(text(lang)).toContain('half a cup')
  }
  set('bloodOther', true)
  expect(view().read('bloodAmount')).toBeUndefined()
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['possibleBlood'])
})

test('shared exposures and medicines are asked once, episode details and productive cough do not leak', () => {
  const { all, set, view, text, lines } = history('cough', 'sputum', 'haemoptysis', 'sputum', 'dyspnoea')
  set('coughType', 'wet')
  set('amount', 'morning spoonful')
  set('blood', true)
  set('dyspNow', true, 4)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['respBlood'])
  set('smoke', false)
  set('lungDisease', true, 1)
  set('tbContact', true, 2)
  set('tbContext', 'last month', 2)
  set('exposure', true, 4)
  set('exposureDetails', 'dust at work')
  set('antithrombotic', true, 1)
  set('meds', 'fictional tablet', 2)
  for (const key of [
    'smoke',
    'lungDisease',
    'tbContact',
    'tbContext',
    'exposure',
    'exposureDetails',
    'antithrombotic',
    'meds',
  ]) {
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
    const answer = view(1).read(key)!
    expect(view(2).read(key)).toBe(answer)
    expect(lines().filter((l) => l.sources.includes(answer.id))).toHaveLength(1)
  }
  set('airIrritant', true, 1)
  set('airTiming', 'after smoke', 1)
  set('bloodMedicineTiming', 'before breakfast', 1)
  set('bloodMedicineTiming', 'after supper', 2)
  set('airwayProcedure', true, 2)
  set('procedureTiming', 'scope last week', 2)
  set('legSymptoms', true, 2)
  set('bloodLegPattern', 'left yesterday', 2)
  set('phlegmRaised', true, 3)
  set('phlegmDay', 'several small amounts', 3)
  expect(view(1).read('phlegmRaised')).toBeUndefined()
  expect(view(2).read('airIrritant')).toBeUndefined()
  expect(view(2).read('bloodNow')).toBeUndefined()
  expect(view(3).read('bloodMedicineTiming')).toBeUndefined()
  expect(lines('ar').find((l) => l.text.includes('after supper'))?.complaintId).toBe(
    all().episodes[2].c.id,
  )
  set('antithrombotic', false, 2)
  set('airIrritant', false, 1)
  set('airwayProcedure', false, 2)
  set('legSymptoms', false, 2)
  set('coughType', 'dry')
  for (const lang of ['en', 'ar'] as const) {
    expect(text(lang)).not.toMatch(/spoonful|after smoke|breakfast|supper|scope last|left yesterday/)
    expect(text(lang)).toContain('several small amounts')
    expect(text(lang)).toContain('dust at work')
  }
  expect(all().stale.filter((i) => i.q.key === 'bloodMedicineTiming')).toHaveLength(2)
})

test('only current observations pair across episodes, with exact evidence after reconciliation', () => {
  const { set, all, view, encounter, text } = history(
    'haemoptysis',
    'dyspnoea',
    'chest',
    'cyanosis',
    'cough',
  )
  set('bloodOther', true)
  set('bloodBreath', true)
  set('bloodPain', true)
  set('blood', true, 4)
  set('dyspNow', true, 1)
  set('now', true, 2)
  set('blueNow', true, 3)
  const pairs = (e = encounter()) =>
    overview(e).warnings.filter((w) => w.rule.id.startsWith('currentBlood'))
  expect(pairs()).toEqual([])
  set('bloodNow', true, 0, 'collateral')
  const a = view().read('bloodNow')!
  expect(pairs().map((w) => w.triggers.map((t) => [t.c.episode, t.q.key]))).toEqual([
    [
      [1, 'bloodNow'],
      [2, 'dyspNow'],
    ],
    [
      [1, 'bloodNow'],
      [3, 'now'],
    ],
    [
      [1, 'bloodNow'],
      [4, 'blueNow'],
    ],
  ])
  set('bloodNow', false)
  expect(all().disputedSafety.map((i) => i.q.key)).toContain('bloodNow')
  expect(pairs()).toEqual([])
  expect(text()).not.toContain('coughing up possible blood now')
  const e = encounter()
  const resolved = resolve(e, e.complaints[0], byKey.get('bloodNow')!, a.id)
  expect(pairs(resolved).map((w) => w.triggers[0].answer)).toEqual([a, a, a])
})

test('denied cough or phlegm blocks contradictory detail and pairs but direct urgent signals remain', () => {
  const { set, all, text, view } = history('sputum', 'chest')
  set('bloodNow', true)
  set('bloodAmount', 'several flecks')
  set('dyspNow', true)
  set('now', true, 1)
  set('coughWorse', true)
  set('phlegmRaised', false)
  set('pinkFroth', true)
  set('cough', false)
  expect(view().conflicts).toEqual(
    new Set(['bloodNow', 'bloodAmount', 'coughWorse', 'cough', 'phlegmRaised', 'pinkFroth']),
  )
  expect(all().warnings.map((w) => w.rule.id)).toEqual([
    'possibleBlood',
    'respiratoryChange',
    'pinkFroth',
    'ongoing',
    'currentChestBreath',
  ])
  expect(text() + text('ar')).not.toMatch(/flecks|frothy|cough|السعال|رغوي/i)
  set('cough', true)
  set('phlegmRaised', true)
  expect(all().conflicts).toHaveLength(0)
  expect(text()).toContain('several flecks')
  expect(all().warnings.filter((w) => w.rule.id.startsWith('currentBlood'))).toHaveLength(2)
})

test('every warning route reverses, including alternatives, within-episode pairs and acknowledgements', () => {
  const triggers: Record<string, string[]> = {
    possibleBlood: ['bloodNow', 'bloodOther'],
    bleedingChange: ['bloodBeyond', 'bloodFaster'],
    bloodOverlap: ['bloodPain', 'bloodBreath', 'bloodRapid'],
    clearAirway: ['clearAirway'],
    possibleVomitBlood: ['vomitBlood'],
    respiratoryChange: ['coughWorse', 'breathWorse'],
    respiratoryWeight: ['weightLoss'],
    bloodDevice: ['bloodDevice'],
    ongoing: ['now'],
    speech: ['speech'],
    dyspRest: ['dyspRest'],
    airwayNow: ['airwayNow'],
    blueNow: ['blueNow'],
    pinkFroth: ['pinkFroth'],
    currentChestBreath: ['dyspNow'],
    currentColourBreath: ['dyspNow'],
    currentColourChest: ['now'],
    currentBloodChest: ['now'],
    currentBloodBreath: ['dyspNow'],
    currentBloodColour: ['blueNow'],
  }
  const parent: Record<string, string> = {
    bleedingChange: 'bloodOther',
    bloodOverlap: 'bloodOther',
    bloodDevice: 'bloodOther',
    dyspRest: 'dyspNow',
    currentChestBreath: 'now',
    currentColourBreath: 'blueNow',
    currentColourChest: 'blueNow',
    currentBloodChest: 'bloodNow',
    currentBloodBreath: 'bloodNow',
    currentBloodColour: 'bloodNow',
  }
  for (const path of paths)
    for (const rule of pathwayAlerts[path])
      for (const key of triggers[rule.id]) {
        const { all, set, write, encounter } = history(path)
        const first = parent[rule.id]
        if (first) set(first, true)
        write(key, { status: 'unsure' })
        const find = (e = encounter()) => overview(e).warnings.find((w) => w.rule.id === rule.id)
        expect(find()).toBeUndefined()
        expect(all().safety.map((i) => i.q.key)).toContain(key)
        set(key, true)
        const w = find()!
        expect(w.triggers.map((t) => t.q.key)).toEqual(rule.when.op === 'all' ? [first, key] : [key])
        const seen = acknowledge(encounter(), w.fingerprint)
        expect(find(seen)?.seen).toBe(true)
        const reversed = record(seen, seen.complaints[0], key, answered(false))
        expect(find(reversed)).toBeUndefined()
        expect(find(record(reversed, reversed.complaints[0], key, answered(true)))?.seen).toBe(false)
      }
})

test('changing an uncertain account deactivates nested warnings without erasing independent concerns', () => {
  const { all, write, set, text } = history('haemoptysis')
  write('bloodNow', { status: 'unknown' })
  set('bloodOther', false)
  set('bloodFaster', true)
  set('bloodRapid', true)
  set('bloodDevice', true)
  set('vomitBlood', true)
  set('clearAirway', true)
  expect(all().warnings.map((w) => w.rule.id)).toEqual([
    'bleedingChange',
    'bloodOverlap',
    'clearAirway',
    'possibleVomitBlood',
    'bloodDevice',
  ])
  set('bloodNow', false)
  set('bloodOther', true)
  expect(all().warnings.map((w) => w.rule.id)).toEqual([
    'possibleBlood',
    'clearAirway',
    'possibleVomitBlood',
  ])
  expect(text() + text('ar')).not.toMatch(/increasing rate|very fast|tracheostomy|الرغامى|تسارع شديد/)
})
