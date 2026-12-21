import { expect, test } from 'vitest'
import { reasoning } from '../src/engine/reasoning'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

test('bilingual motor and sensory accounts keep discovery, last usual function and evidence separate in four formats', () => {
  const { all, write, set } = history('neurologicalWeakness', 'numbness', 'muscleWeakness')
  set('age', 52)
  set('antithrombotic', true)
  set('bloodMedicineTiming', 'evening dose')
  set('brainHistory', false)
  set('muscleLoss', true)
  set('muscleSudden', true)
  set('neuroFocal', true)
  set('suddenSpeech', false)
  write(
    'neuroLastUsual',
    { status: 'answered', value: 'seven in the morning', approximate: true },
    0,
    'collateral',
  )
  set('neuroNoticed', 'at breakfast', 0, 'collateral')
  write('neuroStart', { status: 'unknown' })
  set('motorSite', 'right arm')
  set('motorSide', 'right')
  set('motorTask', 'needed help dressing')
  set('neuroCourse', 'resolved')
  set('neuroRecovery', 'before noon')
  set('neuroBaseline', 'usually independent')
  write('senseLoss', { status: 'unsure' })
  set('senseLoss', true, 1)
  set('muscleLoss', false, 1)
  write('neuroStart', { status: 'answered', value: 'last winter', approximate: true }, 1)
  set('neuroNoticed', 'during a walk', 1)
  set('sensorySite', 'tips of toes', 1)
  set('sensorySide', 'bilateral', 1)
  set('sensoryExtent', 'partial', 1)
  set('sensoryTingle', true, 1)
  set('tinglingSite', 'heels at night', 1)
  set('feetFirst', true, 1)
  set('feetSpread', 'up to the ankles', 1)
  set('neuroCourse', 'ongoing', 1)
  set('neuroRemaining', 'still feels different', 1)
  set('bloodMedicineTiming', 'morning dose', 1)
  write('backSaddle', { status: 'declined' }, 1)
  set('muscleLoss', true, 2)
  set('weakChair', true, 2)
  const before = all()
  expect(before.warnings.map((w) => w.rule.id)).toEqual(['deficitAcute'])
  const names = new Map(before.episodes.map(({ c }) => [c.id, 'entry.' + c.episode]))
  for (const { q, c, view } of before.items) {
    const a = view.read(q.key)
    if (a?.status === 'answered') names.set(a.id, (c?.episode ?? 'shared') + '.' + q.key)
  }
  const label = (id: string) => {
    expect(names.has(id)).toBe(true)
    return names.get(id)!
  }
  set('muscleSudden', false)
  set('neuroFocal', false)
  set('muscleLoss', false)
  set('neuroCourse', 'ongoing')
  set('senseLoss', false, 1)
  set('antithrombotic', false)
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
        'at breakfast',
        'seven in the morning',
        'right arm',
        'needed help dressing',
        'before noon',
        'last winter',
        'tips of toes',
        'heels at night',
        'still feels different',
      ])
        expect(output).toContain(value)
      // A documented denial in the shared medical history can itself name stroke.
      const episodes = lines
        .filter((l) => l.complaintId)
        .map((l) => l.sources.map(label).join('+') + ' | ' + l.text)
        .join('\n')
      expect(episodes).not.toMatch(
        /1\.neuroStart|backSaddle|1\.senseLoss|supervisor|neuropathy|stroke|السكتة|المشرف|اعتلال الأعصاب/i,
      )
      expect(output).toMatchSnapshot(lang + ' ' + format)
      const revised = presentAll(after, lang, format)
      expect(changed(factualOriginal(lines), factualOriginal(revised))).toBe(true)
      const text = revised.map((l) => l.text).join(' ')
      expect(text).not.toMatch(
        /before noon|right arm|needed help dressing|tips of toes|ankles|evening dose|morning dose/,
      )
      for (const value of ['heels at night', 'at breakfast', 'last winter'])
        expect(text).toContain(value)
    }
    const cards = reasoning(before, lang).flatMap((row) => row.comparisons)
    expect(cards.map((c) => c.id)).toEqual(['acuteDeficit', 'sensoryPattern', 'weaknessPattern'])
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
    const revised = reasoning(after, lang).flatMap((row) => row.comparisons)
    expect(revised.map((c) => c.id)).toEqual(['weaknessPattern'])
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
  }
})
