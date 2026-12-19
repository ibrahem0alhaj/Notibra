import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey, questions } from '../src/content/questions'
import { referenceFor, sources } from '../src/content/sources'
import { accepts, applies } from '../src/engine/session'
import { history } from './history'

const path = 'diarrhoea'
test('diarrhoea prompts and ambiguous blood searches in both languages remain tentative', () => {
  for (const word of ['diarrhea', 'loose stools', 'chronic diarrhoea', 'إسهال', 'براز مائي'])
    expect(suggest(word).map((p) => p.id)).toEqual([path])
  for (const word of ['bloody diarrhea', 'إسهال دموي'])
    expect(suggest(word).map((p) => p.id)).toEqual(['rectalBleeding', path])
  for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
    expect(referenceFor(q, path) in sources, q.key).toBe(true)
    expect(q.prompt.en, q.key).toContain('?')
    expect(q.prompt.ar, q.key).toContain('؟')
  }
  const { all, text, write } = history(path)
  const baseline = all().total
  for (const status of ['unknown', 'unsure', 'na', 'declined', 'unasked'] as const) {
    write('looseEpisode', { status })
    write('bloodyLoose', { status })
    expect(all().total > baseline).toBe(['unknown', 'unsure'].includes(status))
    expect(all().safety.some((i) => i.q.key === 'bloodyLoose')).toBe(status !== 'na')
    expect(all().warnings).toHaveLength(0)
    expect(text()).toBe('The patient presents with a concern about possible diarrhoea.')
  }
})
test('§23 fictional chronic diarrhoea and weight loss, revisions, current count and source links', () => {
  const { set, view, all, lines, text } = history(path)
  set('age', 42)
  set('usualFrequency', 'once daily')
  set('usualForm', 'usually formed')
  set('looseEpisode', true)
  set('looseCount', 5)
  set('looseForm', 'water')
  set('looseDuration', 'overFourWeeks')
  set('duration', 'about seven weeks')
  set('looseLong', 'more often this month')
  set('looseFasting', 'continued between meals')
  set('looseNight', true)
  set('looseNightDetail', 'waking twice a week')
  set('loosePattern', true)
  set('looseIntervals', 'weekend gaps')
  set('weightLoss', true)
  set('weightLossDetail', 'about 4 kg in seven weeks', 0, 'collateral')
  set('bloodyLoose', false)
  set('fluidIntake', 'drinking less')
  set('lastUrine', 'earlier today')
  expect(all().immediate).toBe(false)
  expect(
    all()
      .warnings.map((w) => w.rule.id)
      .sort(),
  ).toEqual(['bowelWeight', 'looseNight', 'loosePersistence'])
  const weight = view().read('weightLossDetail')!
  for (const lang of ['en', 'ar'] as const) {
    const line = lines(lang).find((l) => l.sources.includes(weight.id))!
    expect(line.complaintId).toBe(weight.scope)
    expect(line.text).toContain(lang === 'en' ? 'Collateral account' : 'بحسب المرافق')
    expect(line.text).toContain('4 kg')
    expect(text(lang)).toContain(lang === 'en' ? 'over four weeks' : 'أكثر من أربعة أسابيع')
    expect(text(lang)).toContain(lang === 'en' ? 'denies blood with diarrhoea' : 'لا يوجد دم مع الإسهال')
    expect(text(lang)).not.toMatch(
      /infection|colitis|diagnos|dehydrat|examination|normal|malabsorp|عدوى|تشخيص|الفحص|جفاف|سوء امتصاص/i,
    )
  }
  set('looseDuration', 'weeks')
  expect(view().read('looseLong')).toBeUndefined()
  expect(all().items.some((i) => i.q.key === 'looseEarly')).toBe(false)
  set('looseDuration', 'days')
  set('looseEarly', 'abrupt')
  set('looseDuration', 'short')
  expect(all().warnings.map((w) => w.rule.id)).not.toContain('loosePersistence')
  expect(view().read('looseEarly')).toBeUndefined()
  set('weightLoss', false)
  set('looseNight', false)
  expect(all().alertCount).toBe(0)
  expect(text() + text('ar')).not.toMatch(/4 kg|waking twice|this month|between meals|abrupt/)
  set('looseDuration', 'overFourWeeks')
  expect(all().gaps.map((i) => i.q.key)).toContain('looseLong')
})
test('count boundaries, zero and conflicting formed-only or denied accounts preserve direct safety evidence', () => {
  const { set, write, all, text } = history(path)
  for (const bad of [-1, 0.5, 201, '6']) expect(accepts(byKey.get('looseCount')!, bad)).toBe(false)
  set('looseEpisode', true)
  set('looseCount', 0)
  expect(text()).toContain('was 0.')
  expect(all().conflicts).toHaveLength(0)
  set('looseCount', 5)
  expect(all().warnings).toEqual([])
  set('looseCount', 6)
  expect(all().warnings[0].rule.id).toBe('looseFrequency')
  set('looseForm', 'formed')
  expect(all().conflicts.map((i) => i.q.key)).toEqual(
    expect.arrayContaining(['looseForm', 'looseEpisode', 'looseCount']),
  )
  expect(text()).not.toMatch(/formed|was 6/)
  expect(all().warnings[0].triggers[0].q.key).toBe('looseCount')
  set('looseForm', 'water')
  expect(all().conflicts).toEqual([])
  set('looseEpisode', false)
  expect(all().conflicts.map((i) => i.q.key)).toContain('looseForm')
  set('looseEpisode', true)
  set('looseCount', 5, 0, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toContain('looseCount')
  expect(all().warnings).toEqual([])
  write('looseCount', { status: 'unasked' }, 0, 'collateral')
  expect(all().alertCount).toBe(1)
  write('looseCount', { status: 'unknown' })
  expect(all().alertCount).toBe(0)
})
test('a stated duration conflicts with formed-only stool even if the opening answer is uncertain', () => {
  const { write, set, all, text } = history(path)
  write('looseEpisode', { status: 'unsure' })
  set('looseDuration', 'overFourWeeks')
  set('looseLong', 'fictional weekend gaps')
  set('looseForm', 'formed')
  expect(all().conflicts.map((i) => i.q.key)).toEqual(
    expect.arrayContaining(['looseDuration', 'looseForm']),
  )
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['loosePersistence'])
  expect(text() + text('ar')).not.toMatch(
    /over four weeks|formed throughout|weekend gaps|أكثر من أربعة أسابيع/,
  )
  set('looseForm', 'varies')
  expect(all().conflicts).toEqual([])
  expect(text()).toContain('fictional weekend gaps')
})
test('acute exposures and losses remain separate from other episodes and shared surgical history', () => {
  const { set, all, view, text, write } = history(path, 'vomiting', path, 'rectalBleeding')
  set('giOperation', true)
  set('giOperationDetails', 'prior procedure')
  set('knownIbd', false)
  for (const key of ['knownIbd', 'giOperation', 'giOperationDetails'])
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
  set('looseTravel', true)
  set('looseTrip', 'before onset')
  set('looseWater', 'well water')
  set('looseContacts', true)
  set('looseAntibiotic', true)
  set('looseAntibioticTiming', 'last month')
  set('looseAntibiotic', false, 2)
  set('giVomit', true)
  set('vomitAmount', 'first estimate')
  set('giVomit', true, 1)
  set('vomitAmount', 'other estimate', 1)
  set('cannotRetain', true)
  set('retentionTime', 'since dawn')
  set('bloodyLoose', true)
  set('looseBloodDetail', 'two streaks')
  expect(view(3).read('bloodyLoose')).toBeUndefined()
  expect(all().immediate).toBe(true)
  set('cannotRetain', false)
  set('giVomit', false)
  set('looseTravel', false)
  set('looseAntibiotic', false)
  write('bloodyLoose', { status: 'unsure' })
  expect(all().alertCount).toBe(0)
  expect(text() + text('ar')).not.toMatch(
    /before onset|last month|since dawn|first estimate|two streaks/,
  )
  expect(text()).toContain('other estimate')
  expect(text()).toContain('well water')
})
test('diarrhoea danger signals reverse separately, including direct reports under conflicting histories', () => {
  const { set, all, text } = history(path)
  for (const [id, keys] of Object.entries({
    looseFever: ['giFever', 'feverImmune'],
    looseDanger: ['loosePus', 'frequentVomiting', 'severeRectalPain', 'haemLoss'],
    giIntake: ['cannotRetain'],
    giLoss: ['standingDizzy', 'lessUrine'],
    giAlertness: ['giAlertness'],
    giBreathing: ['giBreathing'],
    greenVomit: ['greenVomit'],
    abdSeverity: ['severeAbd', 'abdominalSwelling'],
    bloodyLoose: ['bloodyLoose'],
    darkStool: ['blackNow', 'blackEarlier', 'tarStool', 'darkRedStool'],
    stoolVomitConcern: ['haemNow', 'haemEarlier'],
  })) {
    for (const k of keys) {
      set(k, true)
      expect(
        all().warnings.map((w) => w.rule.id),
        k,
      ).toEqual([id])
      expect(all().immediate).toBe(id !== 'looseFever')
      set(k, false)
      expect(all().alertCount).toBe(0)
    }
  }
  set('looseEpisode', false)
  set('bloodyLoose', true)
  set('looseBloodDetail', 'sample')
  expect(all().alertCount).toBe(1)
  expect(text() + text('ar')).not.toContain('sample')
  set('bloodyLoose', false)
  set('blackNow', true)
  set('haemNow', true)
  set('abdNow', true)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(
    expect.arrayContaining(['blackPainNow', 'blackVomitNow', 'currentAbdBlood']),
  )
  set('blackNow', false)
  set('haemNow', false)
  expect(all().warnings).toHaveLength(0)
})
