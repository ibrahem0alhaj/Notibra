import { expect, test } from 'vitest'
import { byKey } from '../src/content/questions'
import { reasoning } from '../src/engine/reasoning'
import { display, presentAll } from '../src/presentation/report'
import { history } from './history'

const factual = ['brief', 'standard', 'long'] as const

test('Arabic denials, approximate timing and patient sides keep the same evidence in all formats', () => {
  const { all, set, write, view } = history('chest', 'chest')
  set('now', false)
  set('prolonged', true)
  write('breath', { status: 'unsure' })
  write('onset', { status: 'answered', value: '2026-04', approximate: true })
  set('site', 'right')
  set('radiation', true)
  write('whereTo', { status: 'answered', regions: ['front-arm-left'], value: '3.6 cm' })
  set('site', 'left', 1)
  set('now', true, 1)
  set('current', 2, 1)
  const data = all()
  const spread = view().read('whereTo')!
  const uncertain = view().read('breath')!
  expect(spread).toMatchObject({ regions: ['front-arm-left'], value: '3.6 cm' })
  for (const format of factual) {
    const ar = presentAll(data, 'ar', format)
    const en = presentAll(data, 'en', format)
    expect(ar.map((l) => [l.complaintId, l.sources])).toEqual(en.map((l) => [l.complaintId, l.sources]))
    const text = (i: number) =>
      ar
        .filter((l) => l.complaintId === data.episodes[i].c.id)
        .map((l) => l.text)
        .join(' ')
    expect(text(0)).toContain('نُفي وجود ألم في الصدر حاليًا')
    expect(text(0)).toContain('أكثر من ١٥ دقيقة')
    expect(text(0)).toContain('نحو «\u20682026-04\u2069»')
    expect(text(0)).toContain('الجانب الأيمن من الصدر')
    expect(text(0)).not.toMatch(/ضيق نفس|الجانب الأيسر|المتلازمة التاجية/)
    expect(ar.find((l) => l.sources.includes(spread.id))!.text).toContain(
      'العضد · يسار المريض · \u20683.6 cm\u2069',
    )
    expect(text(1)).toContain('الجانب الأيسر من الصدر')
    expect(text(1)).not.toMatch(/نُفي|3.6 cm|الجانب الأيمن/)
    expect(ar.flatMap((l) => l.sources)).not.toContain(uncertain.id)
  }
  for (const lang of ['ar', 'en'] as const) {
    const card = reasoning(data, lang)[0].comparisons[0]
    expect(card.id).toBe('coronary')
    expect(card.gaps.map((g) => g.q.key)).toContain('breath')
    expect(card.differences).not.toContain(uncertain.id)
    expect(card.support).toEqual([view().read('prolonged')!.id])
  }
  set('radiation', false)
  expect(all().warnings.map((w) => w.rule.id)).not.toContain('spread')
  expect(all().warnings.map((w) => w.rule.id)).toContain('duration')
  for (const format of factual)
    expect(presentAll(all(), 'ar', format).flatMap((l) => l.sources)).not.toContain(spread.id)
})

test('an inability is a positive trigger, and an unavailable answer is never a denial', () => {
  const { set, write, all, view } = history('dysphagia')
  const key = 'noDrinksNow'
  const q = byKey.get(key)!
  expect(q.prompt.ar).toContain('لا تجرّب تشرب')
  set(key, true)
  expect(all().warnings[0].rule.id).toBe('swallowPassage')
  expect(all().warnings[0].rule.reason.ar).toContain('مساعدة طارئة الآن')
  expect(all().immediate).toBe(true)
  set(key, false)
  expect(all().warnings).toHaveLength(0)
  for (const format of factual)
    expect(
      presentAll(all(), 'ar', format)
        .map((l) => l.text)
        .join(' '),
    ).toContain('نُفي وجود تعذّر بلع أي سائل الآن')
  const states = new Set<string>()
  for (const status of ['unasked', 'unsure', 'unknown', 'na', 'declined'] as const) {
    write(key, { status })
    states.add(display(q, view().read(key), 'ar'))
    expect(all().warnings).toHaveLength(0)
    for (const format of factual)
      expect(
        presentAll(all(), 'ar', format)
          .map((l) => l.text)
          .join(' '),
      ).not.toMatch(/نُفي|تعذّر|طبيعي/)
  }
  expect(states.size).toBe(5)
})

test('possible blood stays uncertain in trigger labels, explanation and history', () => {
  const { set, all, text } = history('haemoptysis')
  set('vomitBlood', true)
  const warning = all().warnings.find((w) => w.rule.id === 'possibleVomitBlood')!
  expect(warning.triggers[0].q.label.ar).toContain('دم محتمل')
  expect(warning.rule.reason.ar).toContain('ما يشبه الدم')
  expect(text('ar')).toContain('مادة تشبه الدم أو تفل القهوة')
  set('vomitBlood', false)
  expect(all().warnings).toHaveLength(0)
})

test('Arabic time and distance inflect for grouped and separately attributed observations', () => {
  const { set, text } = history('chest')
  set('exertion', true)
  set('rest', true)
  set('restTime', 2)
  expect(text('ar')).toContain('بعد دقيقتين')
  const other = history('chest')
  other.set('exertion', true)
  other.set('rest', true)
  for (const [n, time, distance] of [
    [0, '0 دقيقة', '0 متر'],
    [1, 'دقيقة واحدة', 'متر واحد'],
    [2, 'دقيقتين', 'مترين'],
    [5, '5 دقائق', '5 أمتار'],
    [11, '11 دقيقة', '11 متر'],
  ] as const) {
    other.set('restTime', n, 0, 'collateral')
    other.set('walk', n)
    expect(other.text('ar')).toContain('بحسب المرافق، يخف الألم بعد ' + time + ' من الراحة')
    expect(other.text('ar')).toContain('مسافة ' + distance + ' تقريبًا')
    expect(other.text()).toContain(n + ' min')
  }
})

test('Arabic pain scores distinguish the last void from the peak, including zero', () => {
  const { all, set } = history('dysuria')
  set('voidPain', true)
  set('voidPeak', 7)
  set('voidLatest', 0)
  for (const format of factual) {
    const lines = presentAll(all(), 'ar', format)
      .map((l) => l.text)
      .join(' ')
    expect(lines).toContain('في ذروته 7 من ١٠')
    expect(lines).toContain('آخر تبوّل خلال النوبة 0 من ١٠')
  }
})
