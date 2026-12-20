import { expect, test } from 'vitest'
import { reasoning } from '../src/engine/reasoning'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

test('three histories keep shared safety, personal accounts and collateral evidence distinct in all formats', () => {
  const { set, write, all } = history('panicAttacks', 'hallucinations', 'delusions')
  set('age', 39)
  set('panicSurge', true)
  set('otherStart', 'late autumn')
  set('panicPeak', 'two minutes')
  set('spellHeart', true)
  set('spellFaint', true)
  set('spellSequence', 'heartbeat first')
  set('panicAvoid', true)
  set('panicAvoidDetail', 'crowded lifts')
  set('dangerNow', true)
  set('suicideNow', false)
  set('harmNow', false)
  write('suicideIntent', { status: 'declined' })
  set('hearVoices', true, 1)
  set('voiceContent', 'a greeting', 1)
  set('voiceSelf', true, 1)
  set('voiceResponse', 'sought company', 1)
  set('mentalWitness', true, 1)
  set('observedCourse', 'stopped mid-sentence', 1)
  set('observedConfusion', true, 1)
  set('changeIntake', true, 1)
  set('changeIntakeTiming', 'last week', 1)
  set('beliefConcern', true, 2)
  set('specialMeaning', true, 2)
  set('messageExample', 'a radio broadcast', 2)
  set('beliefContext', 'family tradition', 2)
  set('beliefAlternatives', true, 2)
  set('urgentAction', true, 2)
  set('actionTiming', 'asked for support', 2)
  set('suicideEarlier', true, 2)
  set('changeIntake', false, 2)
  set('dailyLimit', false, 2)
  const before = all()
  const labels = new Map(before.episodes.map(({ c }) => [c.id, 'entry.' + c.episode]))
  for (const { c, view, q } of before.items) {
    const a = view.read(q.key)
    if (a?.status === 'answered') labels.set(a.id, (c?.episode ?? 'shared') + '.' + q.key)
  }
  const label = (id: string) => {
    expect(labels.has(id)).toBe(true)
    return labels.get(id)!
  }
  expect(before.warnings).toHaveLength(8)
  set('panicSurge', false)
  set('spellHeart', false)
  set('panicAvoid', false)
  set('dangerNow', false, 2)
  set('voiceSelf', false, 1)
  set('hearVoices', false, 1)
  set('mentalWitness', false, 1)
  write('changeIntake', { status: 'unsure' }, 1)
  set('beliefConcern', false, 2)
  set('specialMeaning', false, 2)
  set('urgentAction', false, 2)
  set('suicideEarlier', false, 2)
  const after = all()
  expect(after.alertCount).toBe(0)
  for (const lang of ['en', 'ar'] as const) {
    for (const format of ['brief', 'standard', 'long'] as const) {
      const rows = presentAll(before, lang, format)
      const ids = rows.flatMap((l) => l.sources)
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((l) => l.sources))
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      if (format === 'long') expect(ids).toHaveLength(labels.size)
      const output = rows.map((l) => l.sources.map(label).join('+') + ' | ' + l.text).join('\n')
      expect(output).not.toMatch(
        /suicideIntent|psychosis|diagnos|risk score|panic disorder|ذهان|تشخيص|اضطراب الهلع/i,
      )
      expect(output).toMatchSnapshot(lang + ' ' + format)
      const corrected = presentAll(after, lang, format)
      expect(changed(factualOriginal(rows), factualOriginal(corrected))).toBe(true)
      expect(corrected.map((l) => l.text).join(' ')).not.toMatch(
        /minutes|heartbeat first|lifts|greeting|company|mid-sentence|last week|broadcast|tradition|support/,
      )
    }
    const cards = reasoning(before, lang).flatMap((r) => r.comparisons)
    expect(cards).toHaveLength(3)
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
