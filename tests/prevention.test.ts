import { expect, test } from 'vitest'
import { reasoning } from '../src/engine/reasoning'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

test('four bilingual formats keep only active evidence from the relevant event and one shared history', () => {
  const { all, set } = history('vaccinationHistory', 'animalExposure', 'foodWaterExposure')
  set('immuneHistory', true)
  set('vaccineReceived', true)
  set('vaccinePrior', 0)
  set('vaccineProduct', 'reported product')
  set('vaccineDate', 'last winter')
  set('vaccineChanges', true)
  set('vaccineSymptoms', 'sore arm')
  set('vaccineSwellingNow', true)
  set('animalContact', true, 1)
  set('animalSpecies', 'stray cat', 1, 'collateral')
  set('animalScratch', true, 1)
  set('animalWoundSite', 'right thumb', 1)
  set('animalAssessment', false, 1)
  set('waterConcern', true, 2)
  set('waterSource', 'private well', 2)
  set('foodConcern', true, 2)
  set('foodMeal', 'shared lunch', 2)
  set('intakeShared', true, 2)
  set('intakeOthersIll', false, 2)
  set('profuseLoose', true, 2)
  set('immuneDuring', true, 2)
  set('infectionUnwell', true, 2)
  const before = all()
  expect(before.warnings).toHaveLength(4)
  const names = new Map(before.episodes.map(({ c }) => [c.id, 'entry.' + c.episode]))
  for (const { q, view, c } of before.items) {
    const a = view.read(q.key)
    if (a?.status === 'answered') names.set(a.id, (c?.episode ?? 'shared') + '.' + q.key)
  }
  const name = (id: string) => {
    expect(names.has(id)).toBe(true)
    return names.get(id)!
  }
  set('vaccineReceived', false)
  set('vaccineSwellingNow', false)
  set('animalScratch', false, 1)
  set('animalContact', false, 1)
  set('foodConcern', false, 2)
  set('waterConcern', false, 2)
  set('profuseLoose', false, 2)
  set('immuneHistory', false)
  const after = all()
  expect(after.warnings).toEqual([])
  for (const lang of ['en', 'ar'] as const) {
    for (const format of ['brief', 'standard', 'long'] as const) {
      const rows = presentAll(before, lang, format)
      const ids = rows.flatMap((l) => l.sources)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((l) => l.sources))
      expect(new Set(ids).size).toBe(ids.length)
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      if (format === 'long') expect(ids).toHaveLength(names.size)
      expect(rows.map((l) => l.text).join(' ')).not.toMatch(
        /rabies|داء الكَلَب|outbreak|تفشّ|anaphylaxis|تأق/i,
      )
      expect(rows.map((l) => l.sources.map(name).join('+') + ' | ' + l.text).join('\n')).toMatchSnapshot(
        lang + ' ' + format,
      )
      const revised = presentAll(after, lang, format)
      expect(changed(factualOriginal(rows), factualOriginal(revised))).toBe(true)
      expect(revised.map((l) => l.text).join(' ')).not.toMatch(
        /reported product|last winter|sore arm|stray cat|right thumb|private well|shared lunch/,
      )
    }
    const cards = reasoning(before, lang).flatMap((r) => r.comparisons)
    expect(cards).toHaveLength(3)
    expect(
      cards.map((c) => [
        c.title,
        c.pattern,
        c.ref,
        c.support.map(name),
        c.differences.map(name),
        c.context.map(name),
        c.gaps.map((g) => g.q.key),
      ]),
    ).toMatchSnapshot(lang + ' reasoning')
    const revised = reasoning(after, lang).flatMap((r) => r.comparisons)
    expect(revised).toEqual([])
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
  }
})
