import { expect, test } from 'vitest'
import { metabolicPaths, suggest, waterPaths, weightPaths } from '../src/content/catalog'
import { endocrineSources } from '../src/content/endocrineSources'
import { byKey, questions } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { applies, record, resolve } from '../src/engine/session'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { presentAll } from '../src/presentation/report'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { history } from './history'

const languages = ['en', 'ar'] as const
const factual = ['brief', 'standard', 'long'] as const

test('bilingual endocrine search distinguishes ambiguous frequency and volume, with original sources for each path', () => {
  for (const term of ['أتبول كثير', 'كثرة التبول', 'peeing a lot'])
    expect(suggest(term).map((p) => p.id)).toEqual(['urinaryFrequency', 'polyuria'])
  for (const term of ['polyuria', 'زيادة كمية البول', 'بوال'])
    expect(suggest(term)[0].id).toBe('polyuria')
  for (const term of ['polydipsia', 'عطش شديد', 'أعطش كثير'])
    expect(suggest(term)[0].id).toBe('polydipsia')
  for (const ref of Object.values(endocrineSources)) expect(ref.accessed).toBe('2026-12-19')
  for (const path of [...waterPaths, ...weightPaths]) {
    for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
      expect(referenceFor(q, path) in sources, q.key).toBe(true)
      expect(q.prompt.en).toMatch(/[a-z]/)
      expect(q.prompt.ar).toMatch(/[ء-ي]/)
      expect(q.review).toBe('draft')
    }
    for (const r of pathwayAlerts[path]) expect(r.review).toBe('draft')
  }
  for (const path of waterPaths) {
    expect(referenceFor(byKey.get('voidDailyAmount')!, path)).toBe('outputHistory')
    expect(referenceFor(byKey.get('kidneyDisease')!, path)).toBe('waterBalance')
    expect(referenceFor(byKey.get('giVomit')!, path)).toBe('metabolicDanger')
  }
  expect(referenceFor(byKey.get('voidDailyAmount')!, 'urinaryFrequency')).toBe('renalAssessment')
})

test('shared history is entered once but timing and volume belong to an individual episode', () => {
  const { set, write, view, all } = history('polyuria', 'polydipsia', 'urinaryFrequency', 'polyuria')
  set('kidneyDisease', false, 2)
  set('diabetes', true, 1)
  set('diabetesType', 'fictional type', 2)
  set('headOrPituitary', true)
  set('familyOutput', false)
  set('headEventRelation', 'first only')
  set('headEventRelation', 'second only', 1)
  set('voidDailyAmount', 'more')
  set('voidDailyAmount', 'same', 2)
  set('voidVolume', 'large', 3)
  set('excessThirst', true, 1)
  set('giVomit', true, 3)
  set('waterStart', '2026-02')
  write('waterStart', { status: 'answered', value: '٢٠٢٦-٠٤', approximate: true }, 1)
  expect(all().events[1].problems.size).toBe(0)
  expect(view(1).read('voidDailyAmount')).toBeUndefined()
  expect(view(3).read('excessThirst')).toBeUndefined()
  expect(view(2).read('headEventRelation')).toBeUndefined()
  expect(view(3).visible).not.toContain(byKey.get('outputAbrupt'))
  expect(view(1).visible).not.toContain(byKey.get('outputPrior'))
  expect(view().visible).not.toContain(byKey.get('thirstTriggers'))
  expect(all().warnings).toHaveLength(0)
  for (const key of ['kidneyDisease', 'diabetes', 'diabetesType', 'headOrPituitary', 'familyOutput']) {
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
    expect(view(1).read(key)).toEqual(view(3).read(key))
    for (const lang of languages)
      expect(
        presentAll(all(), lang)
          .flatMap((l) => l.sources)
          .filter((id) => id === view().read(key)!.id),
      ).toHaveLength(1)
  }
  set('headOrPituitary', false)
  set('headOrPituitary', true)
  set('diabetes', false)
  expect(
    all()
      .stale.map((i) => i.q.key)
      .sort(),
  ).toEqual(['diabetesType', 'headEventRelation', 'headEventRelation'])
  for (const lang of languages)
    expect(
      presentAll(all(), lang)
        .map((l) => l.text)
        .join(' '),
    ).not.toMatch(/only|fictional type/)
})

for (const path of metabolicPaths) {
  test(
    path + ' requires explicit same-episode thirst and urinary change, with independent danger signals',
    () => {
      const { set, write, all, view, encounter } = history(path, path)
      const match = (id: string) => all().warnings.filter((w) => w.rule.id === id)
      expect(all().warnings).toHaveLength(0)
      set('voidDailyAmount', 'more')
      set('excessThirst', true, 1)
      set('rapidDecline', true, 1)
      expect(match('thirstAndUrination')).toHaveLength(0)
      expect(match('metabolicDeterioration')).toHaveLength(0)
      for (const status of ['unasked', 'unknown', 'declined', 'na', 'unsure'] as const) {
        write('excessThirst', { status })
        expect(view().gaps.includes(byKey.get('excessThirst')!)).toBe(status !== 'na')
        expect(match('thirstAndUrination')).toHaveLength(0)
      }
      set('excessThirst', true)
      const [w] = match('thirstAndUrination')
      expect(w.triggers.map((t) => [t.c.episode, t.q.key])).toEqual([
        [1, 'excessThirst'],
        [1, 'voidDailyAmount'],
      ])
      const seen = acknowledge(encounter(), w.fingerprint)
      expect(overview(seen).warnings.find((x) => x.fingerprint === w.fingerprint)?.seen).toBe(true)
      for (const key of ['giVomit', 'giPain', 'rapidDecline']) {
        set(key, true)
        expect(match('metabolicDeterioration')[0].triggers.map((t) => t.q.key)).toEqual([
          'excessThirst',
          'voidDailyAmount',
          key,
        ])
        set(key, false)
        expect(match('metabolicDeterioration')).toHaveLength(0)
      }
      set('voidDailyAmount', 'same')
      expect(match('thirstAndUrination')).toHaveLength(0)
      set('voidFrequency', true)
      expect(match('thirstAndUrination')[0].triggers.map((t) => t.q.key)).toEqual([
        'excessThirst',
        'voidFrequency',
      ])
      set('excessThirst', false)
      expect(match('thirstAndUrination')).toHaveLength(0)
      for (const key of ['deepBreathing', 'fruityBreath', 'unusualSleepiness']) {
        set(key, true)
        expect(match('metabolicDanger')[0].triggers.map((t) => t.q.key)).toEqual([key])
        write(key, { status: 'unknown' })
        expect(match('metabolicDanger')).toHaveLength(0)
      }
    },
  )
}
for (const path of waterPaths) {
  test(
    path + ' routes each direct and dependent warning and reverses only the corrected evidence',
    () => {
      const { set, write, view, all } = history(path)
      for (const [key, id] of [
        ['giBreathing', 'giBreathing'],
        ['giAlertness', 'giAlertness'],
        ['cannotRetain', 'giIntake'],
        ['lessUrine', 'giLoss'],
        ['standingDizzy', 'giLoss'],
        ['weightLoss', 'waterWeight'],
      ]) {
        set(key, true)
        expect(all().warnings.map((w) => w.rule.id)).toEqual([id])
        set(key, false)
        expect(all().warnings).toHaveLength(0)
      }
      set('excessThirst', true)
      set('fluidAccess', true)
      set('thirstRelief', 'persists')
      set('drinkingMore', false)
      set('mouthDry', true)
      set('mouthEffects', 'fictional mouth symptom')
      set('voidDailyAmount', 'more')
      set('outputAbrupt', true)
      set('outputContext', 'fictional admission')
      set('voidEstimate', 'fictional estimate')
      set('giAlertness', true)
      expect(all().warnings.map((w) => w.rule.id)).toEqual([
        'giAlertness',
        'thirstAndUrination',
        'waterAccess',
        'abruptOutput',
      ])
      set('voidDailyAmount', 'same')
      expect(all().warnings.map((w) => w.rule.id)).toEqual(['giAlertness', 'waterAccess'])
      set('excessThirst', false)
      expect(all().warnings.map((w) => w.rule.id)).toEqual(['giAlertness'])
      expect(view().read('drinkingMore')).toMatchObject({ value: false })
      expect(view().read('mouthEffects')).toBeDefined()
      write('mouthDry', { status: 'declined' })
      set('voidDailyAmount', 'more')
      set('excessThirst', true)
      expect(
        all()
          .stale.map((i) => i.q.key)
          .sort(),
      ).toEqual([
        'fluidAccess',
        'mouthEffects',
        'outputAbrupt',
        'outputContext',
        'thirstRelief',
        'voidEstimate',
      ])
      expect(view().safety).toContain(byKey.get('outputAbrupt'))
      for (const lang of languages)
        for (const format of factual)
          expect(
            presentAll(all(), lang, format)
              .map((l) => l.text)
              .join(' '),
          ).not.toContain('fictional')
    },
  )
}

test('counts, larger voids and quoted numbers cannot override a lower or variable daily comparison', () => {
  for (const [amount, en, ar] of [
    ['less', 'less than usual', 'أقلّ من المعتاد'],
    ['varies', 'variable', 'متفاوت'],
  ]) {
    const { all, set, view } = history('polyuria')
    set('voidDailyAmount', amount, 0, 'student')
    set('dayVoids', 11)
    set('usualDayVoids', 6)
    set('voidVolume', 'large')
    set('voidEstimate', 'unverified 4 L?')
    set('excessThirst', true)
    const data = all()
    expect(view().gaps).toContain(byKey.get('voidFrequency'))
    expect(view().visible).not.toContain(byKey.get('outputAbrupt'))
    expect(data.warnings.some((w) => w.rule.id === 'thirstAndUrination')).toBe(false)
    for (const lang of languages) {
      expect(reasoning(data, lang)[0].comparisons.map((t) => t.id)).toEqual(['thirstPattern'])
      for (const format of factual) {
        const opening = presentAll(data, lang, format)[0]
        expect(opening.text).toContain(lang === 'ar' ? 'وثّق الطالب' : 'The student records')
        expect(opening.text).toContain(lang === 'ar' ? ar : en)
        expect(opening.sources).toEqual([data.episodes[0].c.id, view().read('voidDailyAmount')!.id])
      }
    }
  }
})

test('conflicting volume sources remove the comparison, warning, estimate and teaching until resolved', () => {
  const { set, view, all, encounter } = history('polyuria')
  set('excessThirst', true)
  set('voidDailyAmount', 'more')
  set('voidEstimate', 'fictional total')
  set('outputAbrupt', true)
  const original = view().read('voidDailyAmount')!.id
  set('voidDailyAmount', 'same', 0, 'collateral')
  expect(view().conflicts.has('voidDailyAmount')).toBe(true)
  expect(all().warnings).toHaveLength(0)
  expect(all().alertCount).toBe(1)
  for (const lang of languages) {
    expect(reasoning(all(), lang)[0].comparisons.map((t) => t.id)).toEqual(['thirstPattern'])
    for (const format of factual) {
      const lines = presentAll(all(), lang, format)
      expect(lines[0].sources).toEqual([encounter().complaints[0].id])
      expect(lines.map((l) => l.text).join(' ')).not.toMatch(/fictional total|24 hours|٢٤ ساعة/)
    }
  }
  const e = encounter()
  const selected = resolve(e, e.complaints[0], byKey.get('voidDailyAmount')!, original)
  expect(overview(selected).warnings.map((w) => w.rule.id)).toEqual(['thirstAndUrination'])
  const corrected = record(selected, e.complaints[0], 'excessThirst', {
    status: 'answered',
    value: false,
  })
  expect(overview(corrected).warnings).toHaveLength(0)
})

test('§23 fictional polyuria and polydipsia case with a separate frequency episode, eight evidence snapshots and corrected edits', () => {
  const { all, set, view, write } = history('polyuria', 'urinaryFrequency', 'polydipsia', 'polyuria')
  set('waterStart', '2026-04')
  set('duration', '10 days')
  set('excessThirst', true)
  set('drinkingMore', true)
  set('thirstRelief', 'transient')
  set('voidDrinks', 'about 4 L / 24 h')
  set('voidFrequency', true)
  set('voidVolume', 'large')
  set('usualNightVoids', 0)
  set('nightVoids', 3)
  set('voidDailyAmount', 'more')
  set('voidEstimate', '3.6 L / 24 h')
  set('waterFatigue', false)
  set('outputAbrupt', false)
  set('giVomit', true)
  write('waterVision', { status: 'unsure' })
  write('pregnancy', { status: 'declined' })
  set('voidFrequency', true, 1)
  set('voidVolume', 'small', 1)
  set('voidDailyAmount', 'same', 1)
  set('excessThirst', false, 1)
  set('excessThirst', true, 2)
  set('mouthDry', false, 2)
  set('voidDailyAmount', 'same', 3, 'collateral')
  set('kidneyDisease', false)
  set('occupation', 'fictional occupation')
  const data = all()
  const key = (id: string) => {
    const i = data.items.find((x) => x.view.read(x.q.key)?.id === id)
    if (!i) return 'chief.' + data.episodes.find((x) => x.c.id === id)!.c.episode
    expect(i.view.read(i.q.key)).toMatchObject({ status: 'answered', stale: false })
    return (i.c?.episode ?? 'shared') + '.' + i.q.key
  }
  for (const lang of languages) {
    for (const format of factual) {
      const lines = presentAll(data, lang, format)
      const ids = lines.flatMap((l) => l.sources)
      expect(new Set(ids).size).toBe(ids.length)
      expect(lines.map((l) => l.text).join(' ')).not.toMatch(
        /diabetes|hypergly|polyuria|pregnan|blurred|السكري|البوال|الحمل|تشوش الرؤية/i,
      )
      for (const name of [
        'excessThirst',
        'voidDailyAmount',
        'voidEstimate',
        'giVomit',
        'usualNightVoids',
        'nightVoids',
      ]) {
        const line = lines.find((l) => l.sources.includes(view().read(name)!.id))!
        expect(line.complaintId).toBe(data.episodes[0].c.id)
      }
      expect(lines.map((l) => l.sources.map(key).join('+') + ' | ' + l.text).join('\n')).toMatchSnapshot(
        lang + ' ' + format,
      )
    }
    const cards = reasoning(data, lang).flatMap((x) => x.comparisons)
    expect(cards.map((t) => t.id)).toEqual([
      'outputPattern',
      'thirstPattern',
      'diabetesPattern',
      'frequencyPattern',
      'thirstPattern',
    ])
    expect(cards[2].differences.map(key)).toEqual(['1.waterFatigue'])
    expect(
      cards.map((t) => [
        t.title,
        t.pattern,
        t.ref,
        t.support.map(key),
        t.differences.map(key),
        t.context.map(key),
        t.gaps.map((g) => g.q.key),
      ]),
    ).toMatchSnapshot(lang + ' reasoning')
  }
  const estimate = view().read('voidEstimate')!.id
  const first = data.episodes[0].c.id
  set('voidDailyAmount', 'same')
  set('voidFrequency', false)
  expect(all().warnings).toHaveLength(0)
  for (const lang of languages) {
    const before = reasoning(data, lang)
    const after = reasoning(all(), lang)
    expect(after[0].comparisons.map((c) => c.id)).toEqual(['thirstPattern'])
    expect(teachingOriginal(after[1].comparisons, '', all(), lang)).toEqual(
      teachingOriginal(before[1].comparisons, '', data, lang),
    )
    expect(
      changed(
        teachingOriginal(before[0].comparisons, '', data, lang),
        teachingOriginal(after[0].comparisons, '', all(), lang),
      ),
    ).toBe(true)
    for (const format of factual) {
      const lines = presentAll(all(), lang, format)
      expect(lines.flatMap((l) => l.sources)).not.toContain(estimate)
      expect(lines.map((l) => l.text).join(' ')).not.toContain('3.6 L')
      const original = presentAll(data, lang, format)
      const chief = (rows: typeof lines, id: string) =>
        factualOriginal(rows.filter((l) => l.complaintId === id && l.section === 'chief'))
      for (const { c } of data.episodes)
        expect(changed(chief(original, c.id), chief(lines, c.id))).toBe(c.id === first)
    }
  }
})
