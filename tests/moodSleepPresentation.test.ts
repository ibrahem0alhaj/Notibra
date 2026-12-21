import { expect, test } from 'vitest'
import { reasoning } from '../src/engine/reasoning'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

test('episode sleep need and difficulty, a witness and shared safety across four bilingual formats', () => {
  const { set, write, all } = history('mania', 'sleepDisturbance')
  set('age', 31)
  set('otherStart', 'early spring')
  set('energyRise', true)
  set('elevatedMood', true)
  set('sleepNeed', true)
  set('sleepDifficulty', false)
  set('sampleSleep', 3)
  set('restedCourse', 'several days')
  set('activityCourse', 'started last week')
  set('rapidSpeech', true)
  set('unusualSpending', true)
  set('choicesImpact', 'cancelled a purchase')
  set('suicideNow', false)
  write('suicidePlan', { status: 'declined' })
  set('dangerNow', true)
  set('sleepNeed', false, 1)
  set('sleepDifficulty', true, 1)
  set('sleepOpportunity', true, 1)
  set('sampleSleep', 5, 1)
  set('sleepInterrupted', true, 1)
  set('sleepContinuity', 'three awakenings', 1)
  set('mentalWitness', true, 1)
  set('observedNights', 'awake near midnight', 1)
  set('observedBreathingChange', true, 1)
  set('unsafeSleepiness', true, 1)
  set('sleepHazardNow', false, 1)
  set('sleepyDay', false, 1)
  set('harmEarlier', true, 1)
  const before = all()
  expect(before.warnings).toHaveLength(6)
  const labels = new Map(before.episodes.map(({ c }) => [c.id, 'entry.' + c.episode]))
  for (const { c, view, q } of before.items) {
    const a = view.read(q.key)
    if (a?.status === 'answered') labels.set(a.id, (c?.episode ?? 'shared') + '.' + q.key)
  }
  const label = (id: string) => {
    expect(labels.has(id)).toBe(true)
    return labels.get(id)!
  }
  set('sleepNeed', false)
  set('energyRise', false)
  set('elevatedMood', false)
  set('unusualSpending', false)
  set('dangerNow', false, 1)
  set('sleepDifficulty', false, 1)
  set('mentalWitness', false, 1)
  set('unsafeSleepiness', false, 1)
  set('harmEarlier', false, 1)
  const after = all()
  expect(after.alertCount).toBe(0)
  for (const lang of ['en', 'ar'] as const) {
    for (const format of ['brief', 'standard', 'long'] as const) {
      const rows = presentAll(before, lang, format)
      const ids = rows.flatMap((r) => r.sources)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((r) => r.sources))
      expect(ids.length).toBe(new Set(ids).size)
      if (format === 'long') expect(ids.length).toBe(labels.size)
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      const output = rows.map((r) => r.sources.map(label).join('+') + ' | ' + r.text).join('\n')
      expect(output).not.toMatch(/mania|bipolar|insomnia|risk score|suicidePlan|هوس|أرق|تشخيص/i)
      expect(output).toMatchSnapshot(lang + ' ' + format)
      const revised = presentAll(after, lang, format)
      expect(changed(factualOriginal(rows), factualOriginal(revised))).toBe(true)
      expect(revised.map((r) => r.text).join(' ')).not.toMatch(
        /midnight|purchase|awakenings|several days|started last week/,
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
