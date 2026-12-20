import { expect, test } from 'vitest'
import { reasoning } from '../src/engine/reasoning'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

test('§23 case 8 with concurrent anxiety · four bilingual formats and corrections', () => {
  const { set, all, write } = history('depressiveSymptoms', 'anxiety')
  set('age', 36)
  set('lowMood', true)
  set('lostInterest', true)
  set('otherStart', 'early spring')
  set('duration', 'six weeks')
  set('moodPattern', 'most mornings')
  set('interestExamples', 'less time reading')
  set('moodAppetite', 'less')
  set('dailyLimit', true)
  set('dailyTasks', 'missed classes')
  set('deathWish', true)
  set('suicideEarlier', false)
  set('thoughtTiming', 'last weekend')
  set('anxious', true, 1)
  set('worry', true, 1)
  set('worryControl', true, 1)
  set('worryRelief', 'a walk', 1)
  set('otherStart', 'last winter', 1)
  set('avoidance', true, 1)
  set('avoidedActivities', 'bus journeys', 1, 'collateral')
  set('dailyLimit', false, 1)
  set('harmEarlier', true, 1)
  set('mentalAdmission', true)
  set('admissionContext', 'several years ago')
  write('suicideIntent', { status: 'declined' })
  set('suicidePlan', false)
  set('suicideNow', true, 1)
  set('harmNow', false)
  set('pastAttempt', false)
  set('supportNow', true)
  set('supportKind', 'a relative can visit')
  const before = all()
  expect(before.warnings).toHaveLength(3)
  const names = new Map(before.episodes.map(({ c }) => [c.id, 'episode.' + c.episode]))
  for (const { q, view, c } of before.items) {
    const a = view.read(q.key)
    if (a?.status === 'answered') names.set(a.id, (c?.episode ?? 'shared') + '.' + q.key)
  }
  const name = (id: string) => {
    expect(names.has(id)).toBe(true)
    return names.get(id)!
  }
  set('lowMood', false)
  set('lostInterest', false)
  set('dailyLimit', false)
  set('deathWish', false)
  set('worry', false, 1)
  set('avoidance', false, 1)
  set('harmEarlier', false, 1)
  set('suicideNow', false)
  set('mentalAdmission', false)
  write('supportNow', { status: 'unsure' })
  const after = all()
  expect(after.warnings).toEqual([])
  for (const lang of ['en', 'ar'] as const) {
    for (const format of ['brief', 'standard', 'long'] as const) {
      const rows = presentAll(before, lang, format)
      const ids = rows.flatMap((l) => l.sources)
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((l) => l.sources))
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      if (format === 'long') expect(ids).toHaveLength(names.size)
      const output = rows.map((l) => l.sources.map(name).join('+') + ' | ' + l.text).join('\n')
      expect(output).not.toMatch(
        /suicideIntent|risk|safe|diagnos|depressive disorder|خطر|تشخيص|اضطراب|آمن/i,
      )
      expect(output).toMatchSnapshot(lang + ' ' + format)
      const corrected = presentAll(after, lang, format)
      expect(changed(factualOriginal(rows), factualOriginal(corrected))).toBe(true)
      expect(corrected.map((l) => l.text).join(' ')).not.toMatch(
        /reading|mornings|classes|weekend|a walk|journeys|years ago|relative/,
      )
    }
    const cards = reasoning(before, lang).flatMap((r) => r.comparisons)
    expect(cards).toHaveLength(2)
    expect(
      cards.map((c) => [
        c.title,
        c.pattern,
        c.ref,
        c.support.map(name),
        c.differences.map(name),
        c.context.map(name),
        c.gaps.map((i) => i.q.key),
      ]),
    ).toMatchSnapshot(lang + ' reasoning')
    const revised = reasoning(after, lang).flatMap((r) => r.comparisons)
    expect(revised).toHaveLength(1)
    expect(revised[0].context).not.toContain(before.episodes[1].view.read('avoidedActivities')!.id)
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
  }
})
