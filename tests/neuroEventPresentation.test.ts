import { expect, test } from 'vitest'
import { reasoning } from '../src/engine/reasoning'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

test('all four formats distinguish recall, responsiveness, loss and recovery in three accounts', () => {
  const { set, write, all } = history('seizure', 'lossOfConsciousness', 'syncope')
  set('heartFailure', true)
  set('age', 48)
  set('episodeWhen', 'yesterday morning')
  set('eventContext', 'reading')
  set('loss', false)
  set('eventRecall', 'heard voices throughout')
  set('eventWitness', true)
  set('eventPermission', true)
  set('observedBefore', 'paused while reading')
  set('observedJerks', true)
  set('movementSequence', 'left hand first')
  set('observedLength', 'ten seconds')
  set('observedAfter', 'answered softly')
  set('eventRecovered', true)
  set('backToUsualTime', 'one minute')
  set('priorSpell', true)
  set('spellPattern', 'once last year')
  set('seizureMedicine', false)
  write('eventDeficit', { status: 'unsure' })
  set('loss', true, 1)
  set('episodeWhen', 'this morning', 1)
  write('spellDuration', { status: 'answered', value: 'two minutes', approximate: true }, 1)
  set('lossDuration', 'twenty seconds', 1)
  set('eventPosture', 'standing', 1)
  set('prodrome', true, 1)
  set('prodromeDetails', 'felt warm', 1)
  set('eventWitness', true, 1)
  set('eventPermission', true, 1)
  set('observedResponse', true, 1)
  set('responseInterval', 'about half a minute', 1)
  set('eventRecovered', false, 1)
  set('eventResidual', 'still drowsy', 1)
  set('priorLoss', true, 1)
  set('priorFrequency', 'once a month', 1)
  write('eventHurt', { status: 'declined' }, 1)
  write('loss', { status: 'unknown' }, 2)
  set('witnessed', false, 2)
  const before = all()
  expect(before.warnings.map((w) => w.rule.id)).toEqual([
    'eventRecovery',
    'blackoutHistory',
    'eventObservations',
  ])
  const labels = new Map(before.episodes.map(({ c }) => [c.id, 'entry.' + c.episode]))
  for (const { c, q, view } of before.items) {
    const a = view.read(q.key)
    if (a?.status === 'answered') labels.set(a.id, (c?.episode ?? 'shared') + '.' + q.key)
  }
  const label = (id: string) => {
    expect(labels.has(id)).toBe(true)
    return labels.get(id)!
  }
  set('eventPermission', false)
  set('eventRecovered', true, 1)
  set('loss', false, 1)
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
      for (const detail of [
        'reading',
        'left hand first',
        'answered softly',
        'twenty seconds',
        'still drowsy',
        'half a minute',
      ])
        expect(output).toContain(detail)
      expect(output).not.toMatch(
        /eventHurt|eventDeficit|epilepsy|diagnosis|syncope|emergency|supervisor|صرع مؤكد|الطوارئ|المشرف/i,
      )
      expect(output).toMatchSnapshot(lang + ' ' + format)
      const revised = presentAll(after, lang, format)
      expect(changed(factualOriginal(lines), factualOriginal(revised))).toBe(true)
      const result = revised.map((l) => l.text).join(' ')
      expect(result).not.toMatch(/left hand first|answered softly|twenty seconds|still drowsy/)
      for (const value of ['heard voices throughout', 'two minutes', 'half a minute'])
        expect(result).toContain(value)
    }
    const cards = reasoning(before, lang).flatMap((row) => row.comparisons)
    expect(cards.map((card) => card.id)).toEqual(['eventMovements', 'blackoutCircumstances'])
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
    expect(revised).toEqual([])
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
  }
})
