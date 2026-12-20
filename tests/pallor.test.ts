import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { resolve } from '../src/engine/session'
import { episodeLabels } from '../src/features/episodeLabels'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const langs = ['en', 'ar'] as const
const formats = ['brief', 'standard', 'long'] as const
const q = (key: string) => byKey.get(key)!

test('a colour concern invites a description without inventing an examination finding or anaemia', () => {
  for (const term of ['paleness', 'pale skin', 'pallour', 'شُحوب', 'وجهي باهت'])
    expect(suggest(term)[0].id).toBe('pallor')
  for (const term of ['anaemia', 'anemia', 'فقر الدم'])
    expect(suggest(term).map((s) => s.id)).not.toContain('pallor')
  const { set, write, view, all, text } = history('pallor')
  for (const status of ['unasked', 'unknown', 'unsure', 'declined', 'na'] as const) {
    write('paleEpisode', { status })
    expect(view().visible.includes(q('paleSites'))).toBe(['unknown', 'unsure'].includes(status))
    expect(view().visible).not.toContain(q('paleSpells'))
    expect(view().safety.includes(q('paleEpisode'))).toBe(status !== 'na')
    for (const lang of langs) {
      expect(text(lang)).toContain(lang === 'en' ? 'possible pallor' : 'احتمال وجود شحوب')
      expect(reasoning(all(), lang)[0].comparisons).toEqual([])
    }
  }
  write('paleEpisode', { status: 'unsure' })
  set('paleObserver', 'other')
  set('paleAppearance', 'hard to tell', 0, 'collateral')
  for (const lang of langs) {
    expect(text(lang)).toContain('hard to tell')
    expect(text(lang)).not.toMatch(/anaemia|examination|فقر الدم|الفحص/i)
  }
  set('paleEpisode', false)
  expect(text()).not.toContain('hard to tell')
  expect(text()).toContain('denies unusual pallor')
  expect(all().warnings).toEqual([])
  set('paleNow', true)
  expect(view().conflicts).toEqual(new Set(['paleEpisode', 'paleNow']))
  set('paleEpisode', true)
  expect(view().gaps).toContain(q('paleAppearance'))
  expect(view().read('paleObserver')).toBeUndefined()
  set('paleNow', false)
  expect(view().conflicts.size).toBe(0)
})

test('sudden limb symptoms and widespread pallor can each warn before answering other questions', () => {
  const { set, all, view, text } = history('pallor')
  for (const key of [
    'colourLimbPain',
    'colourLimbPale',
    'colourLimbCold',
    'colourLimbNumb',
    'colourLimbWeak',
  ]) {
    expect(view().safety).toContain(q(key))
    set(key, true)
    set('colourLimbDetails', 'left hand')
    expect(all().warnings.map((w) => w.rule.id)).toEqual(['colourLimbChange'])
    set('paleSudden', true)
    set(key, false)
    expect(text()).not.toContain('left hand')
    expect(all().warnings.map((w) => w.rule.id)).toEqual(['suddenPallor'])
    set('paleSudden', false)
    expect(all().immediate).toBe(false)
  }
  set('paleEpisode', true)
  set('paleExtent', 'local')
  set('paleLocal', 'cooler')
  set('palePrior', true)
  set('palePriorDetail', 'last month')
  set('paleSudden', true)
  expect(view().conflicts).toEqual(new Set(['paleExtent', 'paleLocal', 'paleSudden']))
  expect(all().immediate).toBe(true)
  expect(text()).not.toContain('cooler')
  set('paleExtent', 'general')
  expect(view().conflicts.size).toBe(0)
  set('palePrior', false)
  expect(text()).not.toMatch(/cooler|last month/)
  set('paleEpisode', false)
  expect(view().conflicts.has('paleSudden')).toBe(true)
  expect(all().immediate).toBe(true)
  set('paleSudden', false)
  set('colourLimbPale', true)
  expect(view().conflicts.has('colourLimbPale')).toBe(true)
  set('colourLimbPale', false)
  expect(all().warnings).toEqual([])
})

test('overlap needs direct episode evidence and cannot survive an edit or a disputed account', () => {
  for (const path of ['fatigue', 'pallor'] as const) {
    const { set, view, all, write } = history(path, path)
    set('haemFatigue', true)
    set('paleEpisode', true, 1)
    expect(view().visible).not.toContain(q('paleTogether'))
    set('paleEpisode', true)
    write('paleTogether', { status: 'unknown' })
    expect(all().warnings).toEqual([])
    set('paleTogether', true)
    expect(all().warnings.map((w) => w.rule.id)).toEqual(['pallorReview'])
    expect(all().immediate).toBe(false)
    expect(all().warnings[0].triggers.map((t) => t.answer.id)).toEqual([view().read('paleTogether')!.id])
    set('haemFatigue', false)
    expect(all().warnings).toEqual([])
    set('haemFatigue', true)
    expect(view().gaps).toContain(q('paleTogether'))
    set('paleTogether', false)
    set('bleedEpisode', true)
    expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['paleEpisode', 'bleedEpisode'])
    set('paleEpisode', false, 0, 'collateral')
    expect(view().conflicts.has('paleEpisode')).toBe(true)
    expect(all().warnings).toEqual([])
    set('paleSudden', true)
    expect(all().immediate).toBe(true)
    set('paleSudden', false)
    expect(all().warnings).toEqual([])
  }
})

test('repeated histories distinguish sites, attribution, conflicting accounts and shared corrections', () => {
  const { all, view, set, encounter, text } = history('fatigue', 'pallor', 'pallor', 'fatigue')
  set('haemFatigue', true)
  set('haemFatigue', true, 3)
  set('priorAnaemia', true)
  set('anaemiaDetail', 'previous winter')
  const initial = all().shared.read('priorAnaemia')!.id
  expect(all().items.filter((i) => i.q.key === 'priorAnaemia')).toHaveLength(1)
  set('paleEpisode', true, 1)
  set('paleSites', 'both cheeks', 1)
  set('paleEpisode', true, 2, 'collateral')
  set('paleSites', 'hands', 2, 'collateral')
  for (const lang of langs) {
    const label = episodeLabels(all().episodes)
    for (const i of [1, 2]) {
      expect(label(all().episodes[i].c, lang)).toContain(i === 1 ? 'both cheeks' : 'hands')
      const card = reasoning(all(), lang)[i].comparisons[0]
      expect(card.context).toContain(initial)
      expect(card.context).toContain(view(i).read('paleSites')!.id)
      expect(card.context).not.toContain(view(3 - i).read('paleSites')!.id)
    }
    expect(text(lang)).not.toMatch(/around this episode during|خلال هذه الفترة خلال/)
  }
  set('paleSites', 'other account', 2)
  set('priorAnaemia', false, 2, 'collateral')
  expect(all().shared.conflicts.has('priorAnaemia')).toBe(true)
  for (const lang of langs) {
    expect(text(lang)).not.toMatch(/hands|other account|previous winter/)
    expect(text(lang)).toContain('both cheeks')
  }
  const settled = overview(resolve(encounter(), undefined, q('priorAnaemia'), initial))
  expect(settled.shared.read('priorAnaemia')!.id).toBe(initial)
  expect(settled.shared.gaps).toContain(q('anaemiaDetail'))
})

test('three bilingual factual formats and separate teaching cite active evidence and reflect parent corrections', () => {
  const { all, set, write, view } = history('fatigue', 'pallor')
  set('age', 46)
  write('otherStart', { status: 'answered', value: '2026-05', approximate: true })
  set('haemFatigue', true)
  set('fatigueCourse', 'spells')
  set('fatigueIntervals', 'most afternoons')
  set('fatigueTasks', 'shorter walks')
  set('fatigueEffort', true)
  set('fatigueRecovery', 'until the next morning')
  set('fatigueSleepHours', 0)
  set('unrefreshed', false)
  write('sleepyDay', { status: 'unsure' })
  write('haemPeriods', { status: 'declined' })
  set('antithrombotic', true)
  set('bloodMedicineTiming', 'before the first spell')
  set('giFever', true)
  set('paleEpisode', true, 1, 'collateral')
  set('paleObserver', 'other', 1)
  set('paleSites', 'both hands', 1, 'collateral')
  set('paleNow', false, 1)
  set('paleSpells', true, 1)
  set('paleIntervals', 'an hour apart', 1)
  set('pallorCourse', 'less marked', 1)
  set('bloodMedicineTiming', 'later that week', 1)
  set('haemFatigue', true, 1)
  set('paleTogether', true, 1)
  set('breathEffort', false, 1)
  const before = all()
  const key = (id: string) => {
    const item = before.items.find((i) => i.view.read(i.q.key)?.id === id)
    if (!item) return 'entry.' + before.episodes.find((e) => e.c.id === id)!.c.episode
    expect(item.view.read(item.q.key)).toMatchObject({ status: 'answered', stale: false })
    expect(item.view.conflicts.has(item.q.key)).toBe(false)
    return (item.c?.episode ?? 'shared') + '.' + item.q.key
  }
  const old = [
    view().read('fatigueRecovery')!.id,
    view(1).read('paleIntervals')!.id,
    before.shared.read('antithrombotic')!.id,
    view(1).read('paleTogether')!.id,
  ]
  set('fatigueEffort', false)
  set('antithrombotic', false)
  set('giFever', false)
  set('paleSpells', false, 1)
  write('paleEpisode', { status: 'unsure' }, 1, 'collateral')
  const after = all()
  expect(before.warnings).toHaveLength(2)
  expect(after.warnings).toEqual([])
  for (const lang of langs) {
    for (const format of formats) {
      const rows = presentAll(before, lang, format)
      const ids = rows.flatMap((l) => l.sources)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((l) => l.sources))
      expect(new Set(ids).size).toBe(ids.length)
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      expect(rows.map((l) => l.text).join(' ')).not.toMatch(
        /anaemia|thyroid|daytime sleepiness|menstrual|فقر الدم|الدرقية|الدورة الشهرية|النعاس/i,
      )
      expect(rows.map((l) => l.sources.map(key).join('+') + ' | ' + l.text).join('\n')).toMatchSnapshot(
        lang + ' ' + format,
      )
      const revised = presentAll(after, lang, format)
      for (const id of old) expect(revised.flatMap((l) => l.sources)).not.toContain(id)
      expect(changed(factualOriginal(rows), factualOriginal(revised))).toBe(true)
      expect(revised.map((l) => l.text).join(' ')).not.toMatch(
        /both hands|an hour apart|later that week|first spell|next morning|less marked/,
      )
    }
    const cards = reasoning(before, lang).flatMap((e) => e.comparisons)
    expect(cards[0].gaps.map((g) => g.q.key)).toContain('sleepyDay')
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
    expect(revised.map((t) => t.id)).toEqual(['fatiguePattern'])
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
  }
})
