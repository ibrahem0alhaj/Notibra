import { expect, test } from 'vitest'
import { jointPaths, suggest } from '../src/content/catalog'
import { questions, byKey } from '../src/content/questions'
import { referenceFor, sources } from '../src/content/sources'
import { applies } from '../src/engine/session'
import { reasoning } from '../src/engine/reasoning'
import { episodeLabels } from '../src/features/episodeLabels'
import { presentAll } from '../src/presentation/report'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { history } from './history'

const languages = ['en', 'ar'] as const
const factual = ['brief', 'standard', 'long'] as const

test('joint pathways have bilingual sources, exact aliases and episode labels based only on undisputed details', () => {
  for (const term of ['morning stiffness', 'stiff on waking', 'تيبّس صباحي', 'مفاصلي يابسة الصبح'])
    expect(suggest(term)[0].id).toBe('morningStiffness')
  for (const path of jointPaths) {
    for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
      expect(referenceFor(q, path) in sources, q.key).toBe(true)
      expect(q.prompt.ar).toMatch(/[ء-ي]/)
      expect(q.prompt.en).toMatch(/[a-z]/i)
    }
  }
  const { all, set } = history('jointPain', 'jointPain')
  set('jointSites', 'left wrist')
  set('jointSites', 'right knee', 1)
  const label = () => episodeLabels(all().episodes)(all().episodes[1].c, 'ar')
  expect(label()).toContain('right knee')
  set('jointSites', 'left knee', 1, 'collateral')
  expect(label()).not.toContain('knee')
})

test('stiffness duration, daytime recurrence and last-week frequency stay distinct across edits', () => {
  const { all, set, view, write } = history('morningStiffness')
  set('jointMorning', true)
  set('stiffDays', 0)
  expect(() => set('stiffDays', 8)).toThrow()
  set('stiffAfterRest', true)
  set('daytimePattern', 'fictional daytime pattern')
  set('stiffLength', 'timed')
  expect(() => set('stiffMinutes', 0)).toThrow()
  expect(() => set('stiffMinutes', 1441)).toThrow()
  for (const [n, phrase] of [
    [1, 'دقيقة واحدة'],
    [2, 'دقيقتين'],
    [4, '4 دقائق'],
    [45, '45 دقيقة'],
  ] as const) {
    set('stiffMinutes', n)
    for (const format of factual) {
      const line = presentAll(all(), 'ar', format).find((l) =>
        l.sources.includes(view().read('stiffMinutes')!.id),
      )!
      expect(line.sources).toEqual([view().read('stiffLength')!.id, view().read('stiffMinutes')!.id])
      expect(line.text).toContain(phrase)
    }
  }
  set('stiffLength', 'variable')
  set('stiffRange', 'fictional range')
  expect(view().read('stiffMinutes')).toBeUndefined()
  set('stiffLength', 'persists')
  expect(view().read('stiffRange')).toBeUndefined()
  set('stiffLength', 'timed')
  expect(view().gaps).toContain(byKey.get('stiffMinutes'))
  expect(view().read('stiffDays')).toMatchObject({ value: 0 })
  write('jointMorning', { status: 'unsure' })
  expect(view().read('stiffDays')).toBeUndefined()
  expect(reasoning(all(), 'ar')[0].comparisons).toHaveLength(0)
  for (const lang of languages) {
    const text = presentAll(all(), lang, 'long')
      .map((l) => l.text)
      .join(' ')
    expect(text).toContain('fictional daytime pattern')
    expect(text).not.toMatch(/45|fictional range|denies|نُفي/)
  }
})

test('swelling and morning stiffness must be in one episode, even when their sites differ', () => {
  for (const path of jointPaths) {
    const { all, set, view, write } = history(path, 'jointSwelling')
    set('jointMorning', true)
    set('jointSwell', true, 1)
    expect(all().warnings).toHaveLength(0)
    expect(view().visible).not.toContain(byKey.get('stiffOverlap'))
    set('jointSwell', true)
    set('stiffOverlap', false)
    expect(all().immediate).toBe(false)
    const warning = all().warnings[0]
    expect(warning.rule.id).toBe('jointMorningSwelling')
    expect(warning.triggers.map((t) => [t.c.episode, t.q.key])).toEqual([
      [1, 'jointMorning'],
      [1, 'jointSwell'],
    ])
    set('jointHot', true, 1)
    expect(all().immediate).toBe(true)
    write('jointMorning', { status: 'unknown' })
    expect(view().read('stiffOverlap')).toBeUndefined()
    expect(all().warnings.map((w) => w.rule.id)).toEqual(['jointInflamed'])
    set('jointMorning', true)
    expect(view().gaps).toContain(byKey.get('stiffOverlap'))
    set('jointSwell', false)
    set('jointHot', false, 1)
    expect(all().warnings).toHaveLength(0)
    expect(reasoning(all(), 'en')[0].comparisons[0].differences).toEqual([view().read('jointSwell')!.id])
  }
})

test('§23 case 7 · multiple painful joints on waking, separate swelling and an independent morning history', () => {
  const { set, write, all, view } = history('jointPain', 'jointSwelling', 'morningStiffness')
  set('age', 38)
  set('jointAche', true)
  write('jointStart', { status: 'answered', value: '2026-03', approximate: true })
  set('duration', 'six weeks')
  set('jointMultiple', true)
  set('jointSites', 'both wrists and finger joints')
  set('jointSymmetry', true)
  set('jointPeak', 7)
  set('jointCurrent', 2)
  set('jointMorning', true)
  set('stiffLength', 'timed')
  set('stiffMinutes', 55)
  set('jointSwell', true)
  set('stiffOverlap', true)
  set('swellRelation', true)
  set('jointActivity', 'better')
  set('jointFever', false)
  write('jointFatigue', { status: 'unsure' })
  set('jointSwell', true, 1, 'collateral')
  set('swellSites', 'left knee', 1, 'collateral')
  set('jointMorning', false, 1)
  set('jointHot', true, 1)
  set('jointMorning', true, 2)
  set('stiffLength', 'brief', 2)
  set('stiffDays', 3, 2)
  set('jointSwell', false, 2)
  set('jointDisease', false)
  set('occupation', 'fictional occupation')
  write('jointFamily', { status: 'declined' })
  const data = all()
  const key = (id: string) => {
    const item = data.items.find((i) => i.view.read(i.q.key)?.id === id)
    if (!item) return 'chief.' + data.episodes.find((x) => x.c.id === id)!.c.episode
    expect(item.view.read(item.q.key)).toMatchObject({ status: 'answered', stale: false })
    expect(item.view.conflicts.has(item.q.key)).toBe(false)
    return (item.c?.episode ?? 'shared') + '.' + item.q.key
  }
  const estimate = view().read('stiffMinutes')!.id
  for (const lang of languages) {
    for (const format of factual) {
      const rows = presentAll(data, lang, format)
      const ids = rows.flatMap((r) => r.sources)
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids).toContain(view(1).read('swellSites')!.id)
      expect(ids).toEqual(presentAll(data, 'en', format).flatMap((r) => r.sources))
      expect(rows.map((l) => l.text).join(' ')).not.toMatch(
        /arthritis|infection|effusion|fatigue|family history|التهاب|عدوى|انصباب|إرهاق|عائلي/i,
      )
      expect(rows.find((l) => l.sources.includes(estimate))?.complaintId).toBe(data.episodes[0].c.id)
      expect(rows.map((l) => l.sources.map(key).join('+') + ' | ' + l.text).join('\n')).toMatchSnapshot(
        lang + ' ' + format,
      )
    }
    const cards = reasoning(data, lang).flatMap((e) => e.comparisons)
    expect(cards.map((t) => t.id)).toEqual([
      'jointPattern',
      'swellingPattern',
      'morningPattern',
      'swellingPattern',
      'morningPattern',
    ])
    expect(cards[2].gaps.map((g) => g.q.key)).toContain('jointFatigue')
    expect(cards[2].differences).toEqual([])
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
  set('jointMorning', false)
  const after = all()
  expect(after.warnings.map((w) => w.rule.id)).toEqual(['jointInflamed'])
  for (const lang of languages) {
    for (const format of factual) {
      const rows = presentAll(after, lang, format)
      expect(rows.flatMap((l) => l.sources)).not.toContain(estimate)
      expect(rows.map((l) => l.text).join(' ')).not.toContain('55')
      const original = presentAll(data, lang, format)
      const section = (lines: typeof rows, id: string) =>
        factualOriginal(lines.filter((l) => l.complaintId === id && l.section === 'joints'))
      expect(
        changed(section(original, data.episodes[0].c.id), section(rows, data.episodes[0].c.id)),
      ).toBe(true)
    }
    const before = reasoning(data, lang)
    const revised = reasoning(after, lang)
    for (const [i, episode] of revised.entries()) {
      expect(
        changed(
          teachingOriginal(before[i].comparisons, '', data, lang),
          teachingOriginal(episode.comparisons, '', after, lang),
        ),
      ).toBe(i === 0)
    }
  }
})

test('different informants keep separate time and severity sentences in both languages', () => {
  const { set, all, view } = history('jointPain')
  set('jointAche', true)
  set('jointPeak', 8, 0, 'collateral')
  set('jointCurrent', 0)
  set('jointMorning', true)
  set('stiffLength', 'timed')
  set('stiffMinutes', 15, 0, 'collateral')
  for (const lang of languages)
    for (const format of factual) {
      const lines = presentAll(all(), lang, format)
      for (const key of ['jointPeak', 'jointCurrent', 'stiffLength', 'stiffMinutes']) {
        const answer = view().read(key)!
        const line = lines.find((l) => l.sources.includes(answer.id))!
        expect(line.sources).toEqual([answer.id])
        expect(line.text.includes(lang === 'en' ? 'Collateral account' : 'بحسب المرافق')).toBe(
          answer.source === 'collateral',
        )
      }
    }
})
