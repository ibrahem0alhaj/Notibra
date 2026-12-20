import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { referenceFor, sources } from '../src/content/sources'
import { overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { resolve } from '../src/engine/session'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
const langs = ['en', 'ar'] as const

test('sweating at night implies neither drenching nor sleep disruption', () => {
  for (const term of ['night swets', 'wake up soaked', 'night sweats', 'تعرّق ليلي', 'أعرق بالليل'])
    expect(suggest(term)[0].id).toBe('nightSweats')
  const { all, set, write, view, text } = history('nightSweats')
  for (const status of ['unasked', 'unknown', 'unsure', 'na', 'declined'] as const) {
    write('nightSweats', { status })
    expect(view().gaps.includes(q('nightSweats'))).toBe(status !== 'na')
    expect(view().visible.includes(q('sweatDescription'))).toBe(['unknown', 'unsure'].includes(status))
    expect(view().visible).not.toContain(q('sweatWakes'))
    expect(all().warnings).toEqual([])
    for (const lang of langs) {
      expect(text(lang)).toContain(lang === 'en' ? 'possible night sweats' : 'احتمال وجود تعرّق ليلي')
      expect(reasoning(all(), lang)[0].comparisons).toEqual([])
    }
  }
  set('nightSweats', true)
  for (const n of [-1, 1.5, 8]) expect(() => set('sweatNights', n)).toThrow()
  set('sweatNights', 7)
  expect(text()).toContain('7 of the last seven nights')
  set('sweatNights', 0)
  write('sweatCycle', { status: 'declined' })
  set('sweatCool', false)
  for (const lang of langs) {
    expect(text(lang)).toContain('0')
    expect(text(lang)).not.toMatch(/soaking|being woken|menstrual|ابتلال|الاستيقاظ|الدورة الشهرية/i)
    const card = reasoning(all(), lang)[0].comparisons[0]
    expect(card.gaps.map((g) => g.q.key)).toContain('sweatSoaked')
    expect(card.differences).toEqual([])
  }
  expect(all().warnings).toEqual([])
  set('nightSweats', false)
  expect(text()).toContain('denies recent night sweats')
  expect(text()).not.toContain('0')
})

test('systemic, sleep and immediate warnings reverse separately, including on parent withdrawal', () => {
  const { all, set, view, write } = history('nightSweats')
  set('nightSweats', true)
  set('sweatCool', false)
  set('sweatSoaked', false)
  for (const key of ['giFever', 'surfaceFever', 'weightLoss', 'cough', 'giLoose']) {
    expect(view().safety).toContain(q(key))
    set(key, true)
    const [warning] = all().warnings
    expect(warning.rule.id).toBe('sweatAssociated')
    expect(warning.triggers.map((t) => t.q.key)).toEqual(['nightSweats', key])
    write(key, { status: 'unsure' })
    expect(all().warnings).toEqual([])
  }
  for (const key of ['sweatWakes', 'sweatWorry']) {
    set(key, true)
    expect(all().warnings).toEqual([])
    set('sweatRegular', true)
    expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['sweatRegular', key])
    set('sweatRegular', false)
    set(key, false)
    expect(all().warnings).toEqual([])
  }
  set('sweatRegular', true)
  set('sweatWakes', true)
  set('sweatSleep', 'until dawn')
  set('dyspNow', true)
  set('sweatSugar', true)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['nodeAirway', 'overnightGlucose', 'sweatBurden'])
  set('nightSweats', false)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['nodeAirway', 'overnightGlucose'])
  set('dyspNow', false)
  expect(all().immediate).toBe(false)
  set('sweatSugar', false)
  set('nightSweats', true)
  expect(all().warnings).toEqual([])
  expect(view().safety).toContain(q('sweatWakes'))
  expect(view().read('sweatSleep')).toBeUndefined()
})

test('a corrected detail remains inactive until reconfirmed, including when daytime sweating persists', () => {
  const { view, set, text } = history('nightSweats')
  set('nightSweats', true)
  for (const [parent, detail] of [
    ['sweatSoaked', 'sweatChange'],
    ['sweatWakes', 'sweatSleep'],
    ['sweatPrior', 'sweatPriorDetail'],
    ['sweatDay', 'sweatDayDetail'],
    ['sweatFlush', 'sweatFlushTiming'],
    ['sweatSugar', 'sweatReading'],
    ['cough', 'sweatCough'],
    ['giLoose', 'giLooseCourse'],
  ]) {
    expect(view().visible).not.toContain(q(detail))
    set(parent, true)
    expect(view().gaps).toContain(q(detail))
    set(detail, 'last weekend')
    for (const lang of langs) expect(text(lang)).toContain('last weekend')
    set(parent, false)
    expect(view().stale).toContain(q(detail))
    set(parent, true)
    expect(view().read(detail)).toBeUndefined()
    for (const lang of langs) expect(text(lang)).not.toContain('last weekend')
  }
  set('sweatDayDetail', 'after walking')
  set('nightSweats', false)
  expect(text()).toContain('after walking')
  expect(referenceFor(q('nightSweats'), 'nightSweats')).toBe('nightAdvice')
  expect(referenceFor(q('nightSweats'), 'lymphadenopathy')).toBe('nodeReview')
  expect(sources.lowOvernight.part).toContain('diabetes')
})

test('contact is shared once, timing and repeated night sweating remain episode specific', () => {
  const { all, set, view, text, encounter } = history('lymphadenopathy', 'nightSweats', 'nightSweats')
  set('tbContact', true)
  set('tbContext', 'last winter')
  set('nodeEpisode', true)
  set('nightSweats', true, 1)
  set('nightSweats', false, 2)
  set('sweatNights', 3, 1)
  const first = all().shared.read('tbContact')!.id
  expect(all().items.filter((i) => i.q.key === 'tbContext')).toHaveLength(1)
  expect(all().warnings).toEqual([])
  for (const i of [0, 1]) {
    expect(view(i).read('tbEpisodeTiming')).toBeUndefined()
    set('tbEpisodeTiming', i === 0, i)
  }
  expect(view(2).read('sweatNights')).toBeUndefined()
  expect(view(2).visible).not.toContain(q('sweatNights'))
  for (const lang of langs) {
    const cards = reasoning(all(), lang)
    for (const i of [0, 1]) {
      const context = cards[i].comparisons[0].context
      expect(context).toContain(first)
      expect(context).toContain(view(i).read('tbEpisodeTiming')!.id)
      expect(context).not.toContain(view(1 - i).read('tbEpisodeTiming')!.id)
    }
    expect(cards[2].comparisons).toEqual([])
  }
  set('tbContact', false, 1, 'collateral')
  expect(all().shared.conflicts.has('tbContact')).toBe(true)
  expect(text()).not.toContain('last winter')
  const settled = overview(resolve(encounter(), undefined, q('tbContact'), first))
  expect(settled.shared.gaps).toContain(q('tbContext'))
  for (const { view } of settled.episodes) expect(view.gaps).toContain(q('tbEpisodeTiming'))
  set('nightSweats', false, 1, 'collateral')
  expect(view(1).conflicts.has('nightSweats')).toBe(true)
  expect(view(1).read('sweatNights')).toBeUndefined()
  expect(reasoning(all(), 'ar')[1].comparisons).toEqual([])
})

test('all four bilingual formats trace a combined case and withdraw corrected evidence', () => {
  const { all, set, write, view } = history('lymphadenopathy', 'nightSweats')
  set('age', 42)
  set('tbContact', true)
  set('tbContext', 'last winter')
  set('tbEpisodeTiming', true)
  set('nodeEpisode', true)
  write('otherStart', { status: 'answered', value: '2026-04', approximate: true })
  set('nodeSites', 'left neck', 0, 'collateral')
  set('nodeMultiple', false)
  set('nodeGrowing', true)
  set('nodeTender', true)
  set('nodePainDetail', 'on turning')
  set('nodeInfection', true)
  set('nodeInfectionDetail', 'sore throat')
  set('nightSweats', true)
  set('nodeSweatOverlap', false)
  write('nodeSensitive', { status: 'declined' })
  set('tbEpisodeTiming', false, 1)
  set('nightSweats', true, 1, 'collateral')
  set('sweatNights', 4, 1)
  set('sweatRegular', true, 1)
  set('sweatCool', true, 1)
  set('sweatWakes', true, 1)
  set('sweatSleep', 'awake until dawn', 1)
  set('sweatSoaked', true, 1)
  set('sweatChange', 'changed covers twice', 1)
  set('weightLoss', false, 1)
  write('giFever', { status: 'unknown' }, 1)
  const before = all()
  const key = (id: string) => {
    const item = before.items.find((i) => i.view.read(i.q.key)?.id === id)
    if (!item) return 'entry.' + before.episodes.find((e) => e.c.id === id)!.c.episode
    expect(item.view.read(item.q.key)).toMatchObject({ status: 'answered', stale: false })
    expect(item.view.conflicts.has(item.q.key)).toBe(false)
    return (item.c?.episode ?? 'shared') + '.' + item.q.key
  }
  const withdrawn = [
    view().read('nodePainDetail')!.id,
    view().read('nodeSweatOverlap')!.id,
    view(1).read('sweatSleep')!.id,
    view(1).read('sweatChange')!.id,
    before.shared.read('tbContext')!.id,
  ]
  set('tbContact', false)
  set('nodeGrowing', false)
  set('nodeTender', false)
  set('nightSweats', false)
  set('sweatWakes', false, 1)
  set('sweatSoaked', false, 1)
  const after = all()
  expect(before.warnings).toHaveLength(3)
  expect(after.warnings).toEqual([])
  for (const lang of langs) {
    for (const format of ['brief', 'standard', 'long'] as const) {
      const rows = presentAll(before, lang, format)
      const ids = rows.flatMap((r) => r.sources)
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids).toContain(before.episodes[0].view.read('nodeSweatOverlap')!.id)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((r) => r.sources))
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      expect(rows.map((r) => r.text).join(' ')).not.toMatch(
        /malignancy|lymphoma|feverish|genital|خبيث|لمفومة|الحمّى|تناسلي/i,
      )
      expect(rows.map((r) => r.sources.map(key).join('+') + ' | ' + r.text).join('\n')).toMatchSnapshot(
        lang + ' ' + format,
      )
      const revised = presentAll(after, lang, format)
      expect(changed(factualOriginal(rows), factualOriginal(revised))).toBe(true)
      for (const id of withdrawn) expect(revised.flatMap((r) => r.sources)).not.toContain(id)
      expect(revised.map((r) => r.text).join(' ')).not.toMatch(
        /on turning|awake until dawn|last winter|changed covers twice/,
      )
    }
    const cards = reasoning(before, lang).flatMap((e) => e.comparisons)
    expect(cards[1].gaps.map((g) => g.q.key)).toContain('giFever')
    expect(
      cards.map((c) => [
        c.title,
        c.pattern,
        c.ref,
        c.support.map(key),
        c.differences.map(key),
        c.context.map(key),
        c.gaps.map((g) => g.q.key),
      ]),
    ).toMatchSnapshot(lang + ' reasoning')
    const revised = reasoning(after, lang).flatMap((e) => e.comparisons)
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
    for (const c of revised)
      for (const id of withdrawn)
        expect([...c.context, ...c.differences, ...c.support]).not.toContain(id)
  }
})
