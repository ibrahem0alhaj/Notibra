import { expect, test } from 'vitest'
import { reasoning } from '../src/engine/reasoning'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

test('all four formats separate daily abilities, gaps, safety and witness evidence across periods', () => {
  const { set, write, all } = history('functionalImpairment', 'functionalImpairment')
  set('age', 45)
  set('otherStart', 'last spring')
  set('functionBaseline', 'cooked with a seated work surface')
  set('functionLoss', false)
  set('functionCourse', 'slower on busy days')
  set('dailyLimit', true)
  set('selfCareChange', true)
  set('selfCareNeeds', 'help washing')
  set('workImpact', true)
  set('workDetail', 'swapped shifts')
  set('daysMissed', 0)
  set('socialChange', true)
  set('socialImpact', 'felt less connected')
  set('supportGap', true)
  set('supportDetail', 'weekend help unavailable')
  set('supportNow', true)
  set('supportKind', 'delivery of groceries')
  write('suicideNow', { status: 'declined' })
  set('unsafeNow', true)
  set('functionBaseline', 'prepared meals with help', 1)
  set('functionLoss', true, 1)
  set('lostTask', 'could no longer prepare lunch', 1)
  set('homeTasks', true, 1)
  set('homeTaskDetail', 'shopping incomplete', 1)
  set('mentalWitness', true, 1)
  set('observedDrop', true, 1)
  set('observedFunction', 'saw the change on Friday', 1)
  write('basicNeeds', { status: 'unsure' }, 1)
  const before = all()
  expect(before.warnings).toHaveLength(2)
  expect(before.safety.filter((i) => i.q.key === 'suicideNow')).toHaveLength(1)
  expect(before.safety.filter((i) => i.q.key === 'basicNeeds')).toHaveLength(2)
  const labels = new Map(before.episodes.map(({ c }) => [c.id, 'entry.' + c.episode]))
  for (const { q, c, view } of before.items) {
    const answer = view.read(q.key)
    if (answer?.status === 'answered') labels.set(answer.id, (c?.episode ?? 'shared') + '.' + q.key)
  }
  const label = (id: string) => {
    expect(labels.has(id)).toBe(true)
    return labels.get(id)!
  }
  set('unsafeNow', false, 1)
  set('workImpact', false)
  set('socialChange', false)
  set('supportGap', false)
  set('functionLoss', false, 1)
  set('homeTasks', false, 1)
  set('mentalWitness', false, 1)
  const after = all()
  expect(after.alertCount).toBe(0)
  for (const lang of ['en', 'ar'] as const) {
    for (const format of ['brief', 'standard', 'long'] as const) {
      const lines = presentAll(before, lang, format)
      const ids = lines.flatMap((l) => l.sources)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((l) => l.sources))
      expect(new Set(ids).size).toBe(ids.length)
      if (format === 'long') expect(ids.length).toBe(labels.size)
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      const output = lines.map((l) => l.sources.map(label).join('+') + ' | ' + l.text).join('\n')
      expect(output).not.toMatch(
        /suicideNow|basicNeeds|neglect|depression|delirium|risk score|caused by|compare a specific|إهمال|هذيان|تشخيص|قارن أداء/i,
      )
      expect(output).toMatchSnapshot(lang + ' ' + format)
      const revised = presentAll(after, lang, format)
      expect(changed(factualOriginal(lines), factualOriginal(revised))).toBe(true)
      expect(revised.map((l) => l.text).join(' ')).not.toMatch(
        /swapped|less connected|weekend|prepare lunch|incomplete|Friday/,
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
        c.gaps.map((i) => (i.c?.episode ?? 'shared') + '.' + i.q.key),
      ]),
    ).toMatchSnapshot(lang + ' reasoning')
    const revised = reasoning(after, lang).flatMap((r) => r.comparisons)
    expect(revised).toHaveLength(1)
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
  }
})
