import { expect, test } from 'vitest'
import { reasoning } from '../src/engine/reasoning'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

test('four formats distinguish shared safety, self-harm without stated intent to die and an earlier suicide plan', () => {
  const { set, write, all } = history('selfHarm', 'suicide')
  set('age', 38)
  set('harmEpisode', true)
  set('harmTime', 'last weekend')
  set('harmIntentThen', false)
  set('harmMeaning', 'wanted the distress to ease')
  set('harmEffects', 'assessed that day')
  set('harmBefore', 'felt overwhelmed')
  set('mentalWitness', true)
  set('observedHarmTime', 'present that evening')
  set('harmNow', false)
  set('suicideNow', false)
  set('actSoon', true)
  set('urgentSupport', 'asks for help now')
  set('supportNow', true)
  write('suicideIntent', { status: 'declined' })
  set('earlierIntent', true, 1)
  set('intentCourse', 'changed yesterday', 1)
  set('earlierPlan', true, 1)
  set('earlierPlanTiming', 'two weeks ago', 1)
  set('suicidePreparation', true, 1)
  set('preparationTime', 'previous week', 1)
  set('suicideAction', false, 1)
  set('reasonsToLive', 'looking forward to graduation', 1)
  set('mentalWitness', true, 1)
  set('heardSuicide', true, 1)
  set('heardTiming', 'spoke on Monday', 1)
  write('pastAttempt', { status: 'unsure' }, 1)
  const before = all()
  expect(before.warnings).toHaveLength(5)
  const labels = new Map(before.episodes.map(({ c }) => [c.id, 'entry.' + c.episode]))
  for (const { q, c, view } of before.items) {
    const a = view.read(q.key)
    if (a?.status === 'answered') labels.set(a.id, (c?.episode ?? 'shared') + '.' + q.key)
  }
  const label = (id: string) => {
    expect(labels.has(id)).toBe(true)
    return labels.get(id)!
  }
  set('harmEpisode', false)
  set('mentalWitness', false)
  set('earlierIntent', false, 1)
  set('earlierPlan', false, 1)
  set('suicidePreparation', false, 1)
  set('mentalWitness', false, 1)
  set('actSoon', false, 1)
  const after = all()
  expect(after.alertCount).toBe(0)
  for (const lang of ['en', 'ar'] as const) {
    for (const format of ['brief', 'standard', 'long'] as const) {
      const rows = presentAll(before, lang, format)
      const ids = rows.flatMap((r) => r.sources)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((r) => r.sources))
      expect(new Set(ids).size).toBe(ids.length)
      if (format === 'long') expect(ids.length).toBe(labels.size)
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      const output = rows.map((r) => r.sources.map(label).join('+') + ' | ' + r.text).join('\n')
      expect(output).not.toMatch(
        /suicideIntent|pastAttempt|suicide attempt|current intent|risk score|low risk|محاولة انتحار|نيّة الانتحار حاليًا|خطورة منخفضة/i,
      )
      expect(output).toMatchSnapshot(lang + ' ' + format)
      const revised = presentAll(after, lang, format)
      expect(changed(factualOriginal(rows), factualOriginal(revised))).toBe(true)
      expect(revised.map((r) => r.text).join(' ')).not.toMatch(
        /week|that day|overwhelmed|distress|evening|yesterday|help now|Monday/,
      )
    }
    const cards = reasoning(before, lang).flatMap((r) => r.comparisons)
    expect(cards).toHaveLength(2)
    expect(
      cards.map((c) => [
        c.title,
        c.pattern,
        c.ref,
        c.support.map(label),
        c.differences.map(label),
        c.context.map(label),
        c.gaps.map((i) => i.q.key),
      ]),
    ).toMatchSnapshot(lang + ' reasoning')
    const revised = reasoning(after, lang).flatMap((r) => r.comparisons)
    expect(revised).toEqual([])
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
  }
})
