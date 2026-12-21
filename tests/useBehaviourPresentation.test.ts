import { expect, test } from 'vitest'
import { reasoning } from '../src/engine/reasoning'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

test('shared safety and two independent adult histories in all four formats', () => {
  const { set, write, all } = history('substanceUse', 'behaviourChange')
  set('age', 42)
  set('mentalSubstances', true)
  set('substancePattern', 'occasional use')
  set('useEpisode', true)
  set('useAgent', 'a sleeping tablet')
  set('useAmount', 'one tablet, strength uncertain')
  set('lastUse', 'yesterday evening')
  set('useRoute', 'by mouth')
  set('usePattern', 'none previously')
  set('useShift', true)
  set('useShiftTiming', 'first time yesterday')
  set('useOverlap', false)
  set('useControl', false)
  set('possiblePoison', true)
  set('mentalWitness', true)
  set('observedUseTiming', 'tablet after dinner')
  set('priorOverdose', false)
  set('dangerNow', true)
  set('suicideNow', false)
  write('suicidePlan', { status: 'declined' })
  set('behaviourEpisode', true, 1)
  set('behaviourBaseline', 'usually active', 1)
  set('lastUsual', 'early this week', 1)
  set('behaviourExample', 'left a meeting', 1)
  set('behaviourCourse', 'gradual change', 1)
  set('behaviourVaries', true, 1)
  set('variationDetail', 'quieter in the evening', 1)
  set('attentionChange', false, 1)
  set('changeIntake', true, 1)
  set('changeIntakeTiming', 'a week later', 1)
  set('mentalWitness', true, 1)
  set('observedBaseline', 'spoke daily before this', 1)
  set('observedSlowing', true, 1)
  set('dailyLimit', true, 1)
  set('dailyTasks', 'missed work', 1)
  const before = all()
  expect(before.warnings).toHaveLength(3)
  expect(before.safety.filter((i) => i.q.key === 'suicidePlan')).toHaveLength(1)
  const labels = new Map(before.episodes.map(({ c }) => [c.id, 'entry.' + c.episode]))
  for (const { c, view, q } of before.items) {
    const a = view.read(q.key)
    if (a?.status === 'answered') labels.set(a.id, (c?.episode ?? 'shared') + '.' + q.key)
  }
  const label = (id: string) => {
    expect(labels.has(id)).toBe(true)
    return labels.get(id)!
  }
  set('useEpisode', false)
  set('mentalWitness', false)
  set('possiblePoison', false)
  set('dangerNow', false, 1)
  set('behaviourEpisode', false, 1)
  set('behaviourVaries', false, 1)
  set('changeIntake', false, 1)
  set('mentalWitness', false, 1)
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
        /dependence|addiction|risk score|delirium|suicidePlan|caused by|إدمان|هذيان|بسبب/,
      )
      expect(output).toMatchSnapshot(lang + ' ' + format)
      const revised = presentAll(after, lang, format)
      expect(changed(factualOriginal(rows), factualOriginal(revised))).toBe(true)
      const text = revised.map((r) => r.text).join(' ')
      expect(text).not.toMatch(/tablet|dinner|meeting|gradual change|evening|spoke daily|week later/)
      expect(text).toContain('usually active')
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
