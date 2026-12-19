import { expect, test } from 'vitest'
import { musclePaths, suggest } from '../src/content/catalog'
import { byKey, questions } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { applies, record } from '../src/engine/session'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { answered, history } from './history'

const langs = ['en', 'ar'] as const
const formats = ['brief', 'standard', 'long'] as const
const q = (key: string) => byKey.get(key)!

test('bilingual searches require confirmation, with adapted citations for the reused screen', () => {
  for (const term of ['weak muscles', 'ضعف عضلي', 'عضلاتي ضعيفة'])
    expect(suggest(term)[0].id).toBe('muscleWeakness')
  for (const term of ['myalgia', 'aching muscles', 'عضلاتي تعورني'])
    expect(suggest(term)[0].id).toBe('musclePain')
  for (const path of ['backPain', ...musclePaths] as const) {
    for (const item of questions.filter((item) => item.scope === 'complaint' && applies(item, path))) {
      expect(referenceFor(item, path) in sources, item.key).toBe(true)
      expect(item.prompt.ar).toMatch(/[ء-ي]/)
      expect(item.prompt.en).toMatch(/[a-z]/i)
    }
    for (const rule of pathwayAlerts[path]) {
      expect(rule.review).toBe('draft')
      for (const ref of rule.refs) {
        expect(ref).not.toBe('practice')
        if (ref !== 'practice') expect(sources[ref].accessed).toBe('2026-12-19')
      }
    }
  }
  for (const path of musclePaths) {
    expect(referenceFor(q('dyspNow'), path)).toBe('muscleBreathing')
    expect(referenceFor(q('suddenSide'), path)).toBe('suddenDeficit')
    expect(referenceFor(q('lessUrine'), path)).toBe('muscleKidney')
    const h = history(path)
    expect(h.view().visible).not.toContain(q('weakChair'))
    expect(h.view().visible).not.toContain(q('musclePeak'))
    expect(reasoning(h.all(), 'ar')[0].comparisons).toEqual([])
    expect(h.all().warnings).toEqual([])
  }
})

const independent = {
  muscleRespiration: ['dyspNow', 'muscleSwallow'],
  muscleAcute: [
    'muscleSudden',
    'suddenFace',
    'suddenSide',
    'suddenSpeech',
    'doubleVision',
    'newUnsteady',
  ],
  muscleProgressive: ['muscleAscending', 'muscleRapid'],
  muscleInjury: ['muscleDark', 'lessUrine', 'muscleSevere'],
}
for (const path of musclePaths) {
  test.each(Object.entries(independent))(
    path + ' · %s reverses even after acknowledgement',
    (id, keys) => {
      for (const key of keys) {
        const { all, view, write, set, encounter } = history(path)
        for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
          write(key, { status })
          expect(all().warnings).toEqual([])
          expect(view().safety.includes(q(key))).toBe(status !== 'na')
        }
        set(key, true)
        expect(all().immediate).toBe(true)
        expect(all().warnings.map((w) => [w.rule.id, w.triggers.map((t) => t.answer.id)])).toEqual([
          [id, [view().read(key)!.id]],
        ])
        const seen = acknowledge(encounter(), all().warnings[0].fingerprint)
        expect(overview(seen).warnings[0].seen).toBe(true)
        const c = seen.complaints[0]
        const revised = record(seen, c, key, answered(false))
        expect(overview(revised).warnings).toHaveLength(0)
        expect(overview(record(revised, c, key, answered(true))).warnings[0].seen).toBe(false)
        expect(revised.seen[0].triggers[0].key).toBe(key)
      }
    },
  )
  test(path + ' · heat, exertion and fever are distinct and scoped to one episode', () => {
    const { all, set, view, write } = history(path, path)
    set('muscleHeatExposure', true)
    set('muscleFever', true, 1)
    set('muscleEffort', true, 1)
    set('muscleExposureTime', 'during exercise', 1)
    set('muscleExposureTime', 'outside')
    expect(all().warnings).toEqual([])
    set('muscleFever', true)
    expect(all().warnings[0].rule.id).toBe('muscleHeatIllness')
    expect(all().warnings[0].triggers.map((t) => t.answer.id)).toEqual([
      view().read('muscleHeatExposure')!.id,
      view().read('muscleFever')!.id,
    ])
    write('muscleFever', { status: 'unsure' })
    expect(all().warnings).toEqual([])
    set('muscleFever', true)
    set('muscleHeatExposure', false)
    expect(all().warnings).toEqual([])
    expect(view().read('muscleExposureTime')).toBeUndefined()
    expect(view(1).read('muscleExposureTime')).toMatchObject({ value: 'during exercise' })
  })
  test(
    path + ' · a shared medicine needs explicit timing and a relevant symptom in this episode',
    () => {
      for (const feature of ['muscleAche', 'muscleLoss']) {
        const { all, view, set, write } = history(path, path)
        set('statinUse', true)
        set('statinDetails', 'fictional statin history')
        set('statinDuring', true)
        set('statinTiming', 'first interval')
        set(feature, true, 1)
        set('statinDuring', false, 1)
        expect(all().warnings).toEqual([])
        set(feature, true)
        expect(all().warnings.map((w) => w.rule.id)).toEqual(['muscleMedication'])
        expect(all().immediate).toBe(false)
        expect(all().items.filter((i) => i.q.key === 'statinUse')).toHaveLength(1)
        expect(all().warnings[0].triggers.map((t) => [t.c.episode, t.answer.scope])).toEqual([
          [1, all().shared.read('statinUse')!.scope],
          [1, all().episodes[0].c.id],
          [1, all().episodes[0].c.id],
        ])
        set(feature, false)
        expect(all().warnings).toEqual([])
        set(feature, true)
        set('statinDuring', false)
        expect(all().warnings).toEqual([])
        set('statinDuring', true)
        expect(view().gaps).toContain(q('statinTiming'))
        write('statinUse', { status: 'unknown' })
        expect(view().visible).not.toContain(q('statinDuring'))
        expect(all().warnings).toEqual([])
        set('statinUse', true)
        expect(all().warnings).toEqual([])
        for (const i of [0, 1]) expect(view(i).safety).toContain(q('statinDuring'))
        for (const lang of langs)
          expect(
            presentAll(all(), lang)
              .map((l) => l.text)
              .join(' '),
          ).not.toMatch(/first interval|fictional statin/)
      }
    },
  )
}

test('exercise, injury, spread, recovery and weakness-specific details survive only in their own branch', () => {
  const { all, view, set, write } = history('muscleWeakness', 'musclePain')
  set('muscleLoss', true)
  set('muscleAche', true, 1)
  expect(view().visible).not.toContain(q('muscleOverlap'))
  expect(view(1).visible).not.toContain(q('muscleOverlap'))
  set('muscleAche', true)
  set('muscleLoss', true, 1)
  set('muscleOverlap', true)
  set('muscleOverlap', false, 1)
  expect(view().visible).not.toContain(q('muscleLoad'))
  expect(view(1).visible).not.toContain(q('weakWalking'))
  for (const [i, parent, child] of [
    [0, 'weakWalking', 'weakWalkingChange'],
    [0, 'weakSpread', 'weakSequence'],
    [0, 'weakLids', 'weakVision'],
    [0, 'weakSensation', 'weakSensorySites'],
    [1, 'muscleSpread', 'muscleSpreadSites'],
    [1, 'muscleInjuryHistory', 'muscleMechanism'],
    [1, 'muscleIllness', 'muscleIllnessTime'],
    [1, 'muscleRash', 'muscleRashSites'],
    [0, 'muscleRapid', 'muscleProgress'],
    [0, 'suddenSpeech', 'neuroTiming'],
    [1, 'muscleDark', 'muscleUrineDetails'],
  ] as const) {
    set(parent, true, i)
    set(child, 'review this', i)
    set(parent, false, i)
    expect(view(i).visible).not.toContain(q(child))
    set(parent, true, i)
    expect(view(i).gaps).toContain(q(child))
    expect(view(i).stale).toContain(q(child))
    set(parent, false, i)
  }
  write('lessUrine', { status: 'unsure' }, 1)
  expect(view(1).safety).toContain(q('muscleUrineDetails'))
  expect(all().warnings).toEqual([])
  set('muscleLoad', 'after', 1)
  set('muscleRecovery', 'two hours', 1)
  set('muscleLoad', 'both', 1)
  expect(view(1).gaps).toContain(q('muscleRecovery'))
  set('muscleLoad', 'during', 1)
  expect(view(1).visible).not.toContain(q('muscleRecovery'))
  set('muscleLoss', false)
  expect(view().read('muscleOverlap')).toBeUndefined()
  expect(view(1).read('muscleOverlap')).toMatchObject({ value: false })
  for (const lang of langs)
    expect(
      presentAll(all(), lang)
        .map((l) => l.text)
        .join(' '),
    ).not.toMatch(/review this|two hours/)
})

test('conflicts preserve safety while withholding contradictory and dependent evidence', () => {
  const { all, view, set } = history('musclePain')
  set('muscleAche', true)
  set('musclePeak', 5)
  set('muscleCurrent', 6)
  expect(view().conflicts).toEqual(new Set(['musclePeak', 'muscleCurrent']))
  expect(() => set('musclePeak', 11)).toThrow()
  set('muscleCurrent', 0)
  set('muscleSevere', true)
  expect(view().conflicts).toEqual(new Set(['muscleCurrent', 'muscleSevere']))
  set('musclePeak', 0)
  expect(view().conflicts.has('muscleAche')).toBe(true)
  set('muscleAche', false)
  set('muscleLoss', false)
  set('muscleSudden', true)
  set('muscleProgress', 'disputed onset')
  set('muscleSwallow', true)
  set('muscleSwallow', false, 0, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toEqual(['muscleSwallow'])
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['muscleAcute', 'muscleInjury'])
  for (const lang of langs) {
    expect(reasoning(all(), lang)[0].comparisons).toEqual([])
    for (const format of formats)
      expect(presentAll(all(), lang, format).flatMap((r) => r.sources)).toEqual([all().episodes[0].c.id])
  }
})

test('bilingual multi-complaint snapshots link active facts to the correct episode in all four formats', () => {
  const { all, set, view, write } = history('backPain', 'muscleWeakness', 'musclePain')
  set('backEpisode', true)
  set('backSites', 'low back')
  set('backPeak', 6)
  set('backCurrent', 0)
  set('backLegPain', true)
  set('backLegSide', 'left')
  set('backBelowKnee', false)
  set('backSaddle', false)
  set('muscleLoss', true, 1)
  set('weakSites', 'both shoulders', 1)
  set('weakUse', 'falls', 1)
  set('weakRest', 'five minutes', 1)
  set('weakChair', false, 1)
  set('weakReach', true, 1)
  write('weakGrip', { status: 'declined' }, 1)
  set('muscleAche', false, 1)
  set('muscleAche', true, 2)
  set('muscleSites', 'right thigh', 2, 'collateral')
  set('musclePeak', 8, 2)
  set('muscleCurrent', 4, 2)
  set('muscleDark', true, 2)
  set('statinUse', true)
  set('statinDuring', false, 1)
  set('statinDuring', true, 2)
  set('statinTiming', 'after a change', 2)
  const before = all()
  const key = (id: string) => {
    const item = before.items.find((i) => i.view.read(i.q.key)?.id === id)
    if (!item) return 'chief.' + before.episodes.find((e) => e.c.id === id)!.c.episode
    expect(item.view.read(item.q.key)).toMatchObject({ status: 'answered', stale: false })
    expect(item.view.conflicts.has(item.q.key)).toBe(false)
    return (item.c?.episode ?? 'shared') + '.' + item.q.key
  }
  const rest = view(1).read('weakRest')!.id
  const dark = view(2).read('muscleDark')!.id
  set('weakUse', 'same', 1)
  set('muscleDark', false, 2)
  set('statinDuring', false, 2)
  expect(all().warnings).toEqual([])
  const after = all()
  for (const lang of langs) {
    for (const format of formats) {
      const rows = presentAll(before, lang, format)
      const ids = rows.flatMap((r) => r.sources)
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((l) => l.sources))
      expect(rows.find((r) => r.sources.includes(dark))?.complaintId).toBe(before.episodes[2].c.id)
      expect(rows.map((r) => r.text).join(' ')).not.toMatch(
        /rhabdo|myopath|diagnosis|grip|انحلال|اعتلال|تشخيص|قبضة/i,
      )
      expect(rows.map((r) => r.sources.map(key).join('+') + ' | ' + r.text).join('\n')).toMatchSnapshot(
        lang + ' ' + format,
      )
      const updated = presentAll(after, lang, format)
      for (const id of [rest, dark]) expect(updated.flatMap((l) => l.sources)).not.toContain(id)
      expect(updated.map((l) => l.text).join(' ')).not.toMatch(/five minutes|after a change/)
      const section = (lines: typeof rows) =>
        factualOriginal(
          lines.filter((l) => l.complaintId === before.episodes[1].c.id && l.section === 'function'),
        )
      expect(changed(section(rows), section(updated))).toBe(true)
    }
    const prior = reasoning(before, lang)
    const cards = prior.flatMap((e) => e.comparisons)
    expect(cards.map((t) => t.id)).toEqual([
      'backPattern',
      'weaknessPattern',
      'usePattern',
      'myalgiaPattern',
    ])
    expect(cards[1].gaps.map((g) => g.q.key)).toContain('weakGrip')
    expect(cards[1].differences).toEqual([view(1).read('weakChair')!.id])
    expect(
      cards.map((t) => [
        t.title,
        t.pattern,
        t.ref,
        t.support.map(key),
        t.differences.map(key),
        t.context.map(key),
        t.gaps.map((g) => g.q.key),
      ]),
    ).toMatchSnapshot(lang + ' reasoning')
    const revised = reasoning(after, lang)
    expect(revised[1].comparisons.map((t) => t.id)).toEqual(['weaknessPattern'])
    for (const [i, episode] of revised.entries())
      expect(
        changed(
          teachingOriginal(prior[i].comparisons, '', before, lang),
          teachingOriginal(episode.comparisons, '', after, lang),
        ),
      ).toBe(i !== 0)
  }
  set('weakUse', 'falls', 1)
  expect(view(1).gaps).toContain(q('weakRest'))
  expect(reasoning(all(), 'ar')[1].comparisons[1].context).not.toContain(rest)
})
