import { expect, test } from 'vitest'
import { suggest, stoolPaths } from '../src/content/catalog'
import { byKey, questions } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { applies, resolve } from '../src/engine/session'
import { history } from './history'

const paths = ['melaena', 'rectalBleeding'] as const
test('stool search proposes concerns, including ambiguous language, without asserting findings', () => {
  for (const query of ['melena', 'melaena', 'black stool', 'براز أَسْوَد', 'براز زفتي'])
    expect(suggest(query).map((p) => p.id)).toEqual(['melaena'])
  for (const query of ['hematochezia', 'blood on toilet paper', 'نزيف شرجي', 'دم مع البراز'])
    expect(suggest(query).map((p) => p.id)).toEqual(['rectalBleeding'])
  for (const query of ['blood in stool', 'دم في البراز'])
    expect(suggest(query).map((p) => p.id)).toEqual(paths)
  for (const path of stoolPaths) {
    for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
      expect(referenceFor(q, path) in sources, q.key).toBe(true)
      expect(q.prompt.en, q.key).toContain('?')
      expect(q.prompt.ar, q.key).toContain('؟')
      expect(q.review).toBe('draft')
    }
    const { all, text, write } = history(path)
    const key = path === 'melaena' ? 'blackNow' : 'rectalNow'
    const total = all().total
    const chief = text()
    for (const status of ['unknown', 'unsure', 'na', 'declined', 'unasked'] as const) {
      write(key, { status })
      expect(all().total > total).toBe(['unknown', 'unsure'].includes(status))
      expect(all().safety.some((i) => i.q.key === key)).toBe(status !== 'na')
      expect(all().alertCount).toBe(0)
      expect(text()).toBe(chief)
      expect(text() + text('ar')).not.toMatch(
        /melaena|patient reports|patient denies|تفيد القصة|بحسب الإفادة|نُفي|أُبلغ/i,
      )
    }
  }
})
test('food, iron, other medicines, stickiness and alternative colours neither establish nor cancel bleeding', () => {
  const { set, all, text, view, write } = history('melaena')
  set('otherStoolColour', true)
  set('otherColourDetail', 'dark brown')
  set('stickyStool', true)
  set('stoolFoods', true)
  set('foodColourTiming', 'liquorice before lunch')
  set('stoolIron', true)
  set('ironTiming', 'iron last month')
  set('stoolOtherMeds', true)
  set('otherMedsTiming', 'bismuth last week')
  expect(all().alertCount).toBe(0)
  set('blackEarlier', true)
  set('tarStool', true)
  set('darkRepeat', true)
  set('darkIntervals', 'twice yesterday')
  set('darkLook', 'uneven colour')
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['blackEarlier', 'tarStool'])
  expect(text('ar')).toContain('twice yesterday')
  set('stoolIron', false)
  expect(text()).not.toContain('iron last month')
  for (const v of ['bismuth last week', 'liquorice before lunch', 'dark brown', 'uneven colour'])
    expect(text()).toContain(v)
  expect(all().alertCount).toBe(1)
  write('blackEarlier', { status: 'unsure' })
  expect(view().stale.map((q) => q.key)).toEqual(
    expect.arrayContaining(['darkRepeat', 'darkIntervals', 'darkLook']),
  )
  expect(text() + text('ar')).not.toMatch(/twice yesterday|uneven colour/)
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['tarStool'])
  set('tarStool', false)
  expect(all().alertCount).toBe(0)
})
test('uncertain material still permits descriptions and attributed estimates, with reversible evidence', () => {
  const { all, set, write, lines, text, view } = history('rectalBleeding')
  write('rectalEarlier', { status: 'unsure' })
  const total = all().total
  set('rectalRelation', 'mixed')
  set('rectalAmount', 'two streaks', 0, 'collateral')
  set('rectalLimits', 'poor light', 0, 'student')
  set('rectalRepeat', true)
  set('rectalTrend', 'two days apart')
  set('analPain', true)
  set('analPainDetail', 'when passing stool')
  expect(all().total).toBe(total + 2)
  expect(all().warnings).toEqual([])
  const amount = view().read('rectalAmount')!
  for (const lang of ['en', 'ar'] as const) {
    const line = lines(lang).find((l) => l.sources.includes(amount.id))!
    expect(line.complaintId).toBe(amount.scope)
    expect(line.text).toContain(lang === 'en' ? 'Collateral account' : 'بحسب المرافق')
    expect(line.text).toContain('«\u2068two streaks\u2069»')
    expect(text(lang)).toContain(lang === 'en' ? 'mixed into stool' : 'مختلط بالبراز')
    expect(text(lang)).toContain(lang === 'en' ? 'Student account' : 'بحسب توثيق الطالب')
    expect(text(lang)).not.toMatch(
      /mL|haemorrhoid|diagnos|dehydrat|examination|upper GI|lower GI|shock|بواسير|تشخيص|جفاف|الفحص|صدمة/i,
    )
  }
  for (const appearance of ['bright', 'dark', 'pink']) {
    set('rectalAppearance', appearance)
    expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['rectalAppearance'])
    set('rectalAppearance', 'other')
    expect(all().alertCount).toBe(0)
  }
  set('rectalEarlier', false)
  expect(text() + text('ar')).not.toMatch(/streaks|poor light|days apart|مختلط بالبراز/)
  expect(text()).toContain('when passing stool')
  set('rectalEarlier', true)
  expect(view().read('rectalAmount')).toBeUndefined()
  expect(all().gaps.some((i) => i.q.key === 'rectalAmount')).toBe(true)
})
test('one shared risk account and separate timing for each episode, stale on dispute and resolution', () => {
  const { set, view, all, encounter, text } = history(
    'melaena',
    'rectalBleeding',
    'haematemesis',
    'melaena',
  )
  for (const key of [
    'antithrombotic',
    'giNsaid',
    'giSsri',
    'liverDisease',
    'priorGiBleed',
    'bleedingTendency',
    'knownIbd',
  ]) {
    set(key, true)
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
  }
  for (let i = 0; i < 4; i++) set('bloodMedicineTiming', 'sample-' + i, i)
  set('blackEarlier', true)
  expect(view(3).read('blackEarlier')).toBeUndefined()
  const original = all().shared.read('antithrombotic')!
  set('antithrombotic', false, 1, 'collateral')
  expect(all().conflicts.map((i) => i.q.key)).toEqual(['antithrombotic'])
  expect(all().stale.filter((i) => i.q.key === 'bloodMedicineTiming')).toHaveLength(4)
  expect(text() + text('ar')).not.toContain('sample-')
  const fixed = overview(resolve(encounter(), undefined, byKey.get('antithrombotic')!, original.id))
  expect(fixed.gaps.filter((i) => i.q.key === 'bloodMedicineTiming')).toHaveLength(4)
})
test('only explicit current evidence pairs across or within episodes, excluding disputed and inconsistent facts', () => {
  for (const [path, key, earlier] of [
    ['melaena', 'blackNow', 'blackEarlier'],
    ['rectalBleeding', 'rectalNow', 'rectalEarlier'],
  ] as const)
    for (const [other, second] of [
      ['abdomen', 'abdNow'],
      ['haematemesis', 'haemNow'],
    ] as const)
      for (const i of [0, 1]) {
        const { set, all, encounter } = history(path, other)
        const pair = () =>
          all().warnings.find(
            (w) => w.triggers.some((t) => t.q.key === key) && w.triggers.some((t) => t.q.key === second),
          )
        set(earlier, true)
        set(second, true, i)
        expect(pair()).toBeUndefined()
        set(key, true)
        expect(pair()!.triggers.map((t) => t.c.episode)).toEqual([1, i + 1])
        const seen = overview(acknowledge(encounter(), pair()!.fingerprint))
        expect(seen.warnings.find((w) => w.fingerprint === pair()!.fingerprint)?.seen).toBe(true)
        set(key, false, 0, 'collateral')
        expect(pair()).toBeUndefined()
        expect(all().disputedSafety.map((x) => x.q.key)).toContain(key)
      }
  const { all, set, text } = history('rectalBleeding')
  set('rectalNow', false)
  set('rectalOngoing', true)
  set('rectalAmount', 'fabricated estimate')
  set('abdNow', true)
  expect(all().conflicts.map((i) => i.q.key)).toEqual(
    expect.arrayContaining(['rectalOngoing', 'rectalNow', 'rectalAmount']),
  )
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['rectalEmergency'])
  expect(text() + text('ar')).not.toContain('fabricated estimate')
})
test('independent changes, clot sizes, recent procedures and supervisor prompts reverse', () => {
  for (const path of paths) {
    const { set, all, text } = history(path)
    const covered = new Set<string>()
    for (const [id, keys] of Object.entries({
      darkStool: ['blackNow', 'blackEarlier', 'tarStool', 'darkRedStool'],
      rectalConcern: ['rectalNow', 'rectalEarlier', 'rectalUnclear'],
      rectalEmergency: ['rectalHeavy', 'rectalOngoing'],
      stoolVomitConcern: ['haemNow', 'haemEarlier'],
      bowelWeight: ['weightLoss'],
      giAlertness: ['giAlertness'],
      giBreathing: ['giBreathing'],
      haemCirculation: ['haemFaint', 'haemLoss', 'haemSkin', 'lessUrine'],
      abdSeverity: ['severeAbd', 'abdominalSwelling'],
      bloodyLoose: ['bloodyLoose'],
    })) {
      for (const k of keys) {
        set(k, true)
        expect(
          all().warnings.map((w) => w.rule.id),
          k,
        ).toContain(id)
        expect(all().immediate).toBe(id !== 'bowelWeight')
        set(k, false)
        expect(all().alertCount).toBe(0)
      }
      covered.add(id)
    }
    for (const size of ['large', 'small', 'sizeUnknown']) {
      set('rectalClots', size)
      set('clotDescription', 'fictional size')
      expect(all().warnings[0].rule.id).toBe(size === 'large' ? 'rectalEmergency' : 'rectalConcern')
      set('rectalClots', 'none')
      expect(all().alertCount).toBe(0)
      expect(text()).not.toContain('fictional size')
    }
    if (path === 'rectalBleeding') {
      set('recentBiopsy', true)
      for (const k of ['rectalNow', 'rectalEarlier', 'rectalUnclear', 'rectalHeavy', 'rectalOngoing']) {
        set(k, true)
        expect(
          all()
            .warnings.find((w) => w.rule.id === 'bowelProcedure')
            ?.triggers.map((t) => t.q.key),
        ).toEqual(['recentBiopsy', k])
        set(k, false)
        expect(all().alertCount).toBe(0)
      }
      covered.add('bowelProcedure')
    }
    expect(pathwayAlerts[path].map((r) => r.id).filter((id) => !covered.has(id))).toEqual([
      'blackPainNow',
      'rectalPainNow',
      'blackVomitNow',
      'rectalVomitNow',
      'currentAbdBlood',
    ])
  }
})
