import { expect, test } from 'vitest'
import { reasoning } from '../src/engine/reasoning'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

test('four bilingual formats distinguish shaking, walking and falls with shared background', () => {
  const { set, write, all } = history('tremor', 'gaitDisturbance')
  set('age', 61)
  set('brainHistory', true)
  set('brainHistoryDetail', 'earlier head injury')
  set('antithrombotic', true)
  set('bloodMedicineTiming', 'usual dose at breakfast')
  set('tremorEpisode', true)
  set('tremorSudden', true)
  set('tremorSite', 'left hand')
  set('tremorSide', 'left')
  set('tremorRest', true)
  set('tremorRestDetail', 'eases briefly')
  set('tremorAction', true)
  set('tremorTask', 'carrying a cup')
  set('tremorPosture', false)
  write(
    'neuroLastUsual',
    { status: 'answered', value: 'around dawn', approximate: true },
    0,
    'collateral',
  )
  set('neuroNoticed', 'at breakfast')
  write('neuroStart', { status: 'unknown' })
  write('tremorAfterReduction', { status: 'declined' })
  set('movementSlow', false)
  set('gaitChange', true, 1)
  set('gaitSudden', false, 1)
  set('gaitBaseline', 'independent indoors', 1)
  set('gaitSupport', true, 1)
  set('gaitSupportDetail', 'stick outside', 1)
  set('gaitCurrent', 'help from another person', 1)
  set('gaitSteps', 'shorter steps', 1, 'collateral')
  set('gaitStartStop', true, 1)
  set('gaitStartDetail', 'at doorways', 1)
  set('gaitFallCount', 2, 1)
  set('gaitFallWhen', 'last Friday', 1)
  set('gaitFallAfter', 'help to get up', 1)
  set('gaitFallHead', true, 1)
  set('gaitNear', false, 1)
  set('movementSlow', true, 1)
  set('bloodMedicineTiming', 'evening dose', 1)
  write('neuroStart', { status: 'answered', value: 'last month', approximate: true }, 1)
  const before = all()
  expect(before.warnings.map((w) => w.rule.id)).toEqual(['shakingChange', 'fallInjury', 'fallReview'])
  const names = new Map(before.episodes.map(({ c }) => [c.id, 'entry.' + c.episode]))
  for (const { q, c, view } of before.items) {
    const a = view.read(q.key)
    if (a?.status === 'answered') names.set(a.id, (c?.episode ?? 'shared') + '.' + q.key)
  }
  const label = (id: string) => {
    expect(names.has(id)).toBe(true)
    return names.get(id)!
  }
  set('tremorSudden', false)
  set('tremorAction', false)
  set('gaitFallHead', false, 1)
  set('gaitFallCount', 0, 1)
  set('gaitStartStop', false, 1)
  set('antithrombotic', false, 1)
  const after = all()
  expect(after.warnings).toEqual([])
  for (const lang of ['en', 'ar'] as const) {
    for (const format of ['brief', 'standard', 'long'] as const) {
      const lines = presentAll(before, lang, format)
      const ids = lines.flatMap((l) => l.sources)
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((l) => l.sources))
      if (format === 'long') expect(ids.length).toBe(names.size)
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      const output = lines.map((l) => l.sources.map(label).join('+') + ' | ' + l.text).join('\n')
      for (const value of [
        'around dawn',
        'at breakfast',
        'carrying a cup',
        'left hand',
        'independent indoors',
        'help from another person',
        'shorter steps',
        'last Friday',
        'last month',
      ])
        expect(output).toContain(value)
      expect(output).not.toMatch(
        /1\.neuroStart|tremorAfterReduction|Parkinson|باركنسون|supervisor|المشرف|fracture|كسر/i,
      )
      expect(output).toMatchSnapshot(lang + ' ' + format)
      const revised = presentAll(after, lang, format)
      expect(changed(factualOriginal(lines), factualOriginal(revised))).toBe(true)
      const text = revised.map((l) => l.text).join(' ')
      expect(text).not.toMatch(
        /carrying a cup|last Friday|help to get up|at doorways|evening dose|usual dose at breakfast/,
      )
      for (const value of ['left hand', 'eases briefly', 'shorter steps', 'last month'])
        expect(text).toContain(value)
    }
    const cards = reasoning(before, lang).flatMap((row) => row.comparisons)
    expect(cards.map((c) => c.id)).toEqual(['tremorPatternReview', 'walkingPattern', 'fallContext'])
    expect(
      cards.map((c) => [
        c.title,
        c.pattern,
        c.ref,
        c.support.map(label),
        c.differences.map(label),
        c.context.map(label),
        c.gaps.map((g) => (g.c?.episode ?? 'shared') + '.' + g.q.key),
      ]),
    ).toMatchSnapshot(lang + ' reasoning')
    const revised = reasoning(after, lang).flatMap((row) => row.comparisons)
    expect(revised.map((c) => c.id)).toEqual(['tremorPatternReview', 'walkingPattern'])
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
  }
})
