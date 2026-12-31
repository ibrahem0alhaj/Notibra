import { expect, test } from 'vitest'
import { movementPaths, suggest } from '../src/content/catalog'
import { questions } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { applies, record } from '../src/engine/session'
import { answered, history } from './history'

test('shaking does not assign rigors, seizure or a tremor subtype', () => {
  for (const term of ['shaky hands', 'resting tremor', 'يدي ترجف', 'رعشة اليد']) {
    expect(suggest(term).map((p) => p.id)).toEqual(['tremor'])
  }
  expect(suggest('shaking spell')[0].id).toBe('seizure')
  expect(suggest('رجفة برد').map((p) => p.id)).toContain('rigors')
  const { text, write, view, all } = history('tremor')
  expect(text()).toContain('possible tremor')
  expect(text('ar')).toContain('احتمال وجود رعاش')
  for (const status of ['unknown', 'unasked', 'unsure', 'na', 'declined'] as const) {
    write('tremorEpisode', { status })
    expect(view().gaps.some((q) => q.key === 'tremorEpisode')).toBe(status !== 'na')
    expect(view().visible.some((q) => q.key === 'tremorRest')).toBe(false)
    expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
    expect(all().warnings).toEqual([])
  }
})

test('rest, posture and purposeful action can coexist and be corrected independently', () => {
  const { set, write, view, all, text } = history('tremor', 'tremor')
  set('tremorEpisode', true)
  set('tremorSite', 'right hand')
  set('tremorRest', true)
  set('tremorRestDetail', 'less on moving')
  set('tremorPosture', true)
  set('tremorPostureDetail', 'after a few seconds')
  set('tremorAction', true)
  set('tremorTask', 'pouring tea')
  set('tremorTarget', true)
  expect(view(1).read('tremorTask')).toBeUndefined()
  for (const lang of ['en', 'ar'] as const) {
    const card = reasoning(all(), lang)[0].comparisons[0]
    expect(card.support).toHaveLength(4)
    expect(card.context).toContain(view().read('tremorTask')!.id)
    for (const value of ['right hand', 'less on moving', 'after a few seconds', 'pouring tea'])
      expect(text(lang)).toContain(value)
  }
  set('tremorRest', false)
  write('tremorPosture', { status: 'unsure' })
  expect(text()).not.toMatch(/less on moving|after a few seconds/)
  expect(text()).toContain('pouring tea')
  const card = reasoning(all(), 'ar')[0].comparisons[0]
  expect(card.differences).toEqual([view().read('tremorRest')!.id])
  expect(card.gaps.some((g) => g.q.key === 'tremorPosture')).toBe(true)
  set('tremorAction', false)
  set('tremorAction', true)
  expect(view().stale.map((q) => q.key)).toEqual(expect.arrayContaining(['tremorTask', 'tremorTarget']))
  expect(text('ar')).not.toContain('pouring tea')
  set('tremorEpisode', false)
  expect(text()).not.toContain('right hand')
  expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
})

test('conflicting reports withhold facts while safety signals remain available', () => {
  const { set, write, view, all, lines, text } = history('tremor')
  set('tremorEpisode', false)
  set('tremorSudden', true)
  set('tremorRapid', true)
  expect(view().conflicts).toContain('tremorEpisode')
  expect(all().warnings[0].triggers).toHaveLength(2)
  for (const lang of ['en', 'ar'] as const)
    expect(lines(lang).flatMap((l) => l.sources)).not.toContain(view().read('tremorSudden')!.id)
  set('tremorSudden', false)
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['tremorRapid'])
  set('tremorRapid', false)
  set('tremorAwareness', true)
  set('tremorAwareness', false, 0, 'collateral')
  expect(all().warnings).toEqual([])
  expect(all().immediate).toBe(true)
  expect(all().disputedSafety.map((x) => x.q.key)).toEqual(['tremorAwareness'])
  set('tremorAfterReduction', true)
  set('tremorReductionTime', 'earlier this week')
  write('tremorAfterReduction', { status: 'declined' })
  expect(text()).not.toContain('earlier this week')
  expect(all().warnings).toEqual([])
})

test.each(movementPaths)(
  '%s separates first observation, onset and previous ability across episodes',
  (path) => {
    const { set, write, all, text, view } = history(path, path, 'neurologicalWeakness')
    set('neuroLastUsual', 'before sleep', 0, 'collateral')
    set('neuroNoticed', 'on waking')
    write('neuroStart', { status: 'unknown' })
    expect(all().events[0].start.key).toBe('neuroStart')
    expect(view().safety.map((q) => q.key)).toContain('neuroStart')
    expect(text()).not.toContain('Reported symptom onset')
    expect(text('ar')).toContain('بحسب المرافق')
    set('neuroCourse', 'spells')
    set('neuroSpells', 'twice each month')
    set('neuroRemaining', 'back to baseline')
    set('neuroCourse', 'resolved')
    set('neuroRecovery', 'by lunchtime')
    expect(text()).not.toMatch(/twice each month|back to baseline/)
    set('brainHistory', true)
    set('brainHistoryDetail', 'old injury')
    set('antithrombotic', true)
    set('bloodMedicineTiming', 'after this episode')
    for (const i of [1, 2]) {
      expect(view(i).read('brainHistoryDetail')!.id).toBe(view().read('brainHistoryDetail')!.id)
      for (const key of ['neuroLastUsual', 'neuroNoticed', 'neuroRecovery', 'bloodMedicineTiming'])
        expect(view(i).read(key)).toBeUndefined()
    }
    set('antithrombotic', false, 2)
    expect(text('ar')).not.toContain('after this episode')
    expect(text().match(/old injury/g)).toHaveLength(1)
  },
)

test.each(movementPaths)(
  '%s has bilingual questions and reversible, episode-specific safety evidence',
  (path) => {
    for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
      expect(q.prompt.ar).toMatch(/[ء-ي]/)
      expect(q.prompt.en).toMatch(/[a-z]/i)
      expect(referenceFor(q, path) in sources, q.key).toBe(true)
    }
    const rules: Record<string, string[]> = {
      movementAcute: [
        'muscleSudden',
        'numbSudden',
        'neuroFocal',
        'suddenFace',
        'suddenSpeech',
        'dizzyConfusion',
        'doubleVision',
        'visionLoss',
      ],
      ...(path === 'tremor'
        ? {
            shakingChange: ['tremorSudden', 'tremorRapid', 'newUnsteady'],
            shakingAwareness: ['tremorAwareness'],
            glucoseNow: ['tremorLow'],
            shakingAfterReduction: ['tremorAfterReduction'],
          }
        : {
            walkingChange: ['gaitSudden', 'gaitUnable', 'gaitRapid'],
            fallInjury: ['gaitFallHead', 'gaitFallInjury'],
            fallBlackout: ['gaitFallBlackout'],
            deficitProgression: ['muscleRapid', 'muscleAscending', 'numbRapid'],
            backSphincter: ['backSaddle', 'backEmpty', 'backUrge', 'backUrineLeak', 'backBowel'],
          }),
    }
    expect(pathwayAlerts[path].filter((r) => r.priority === 'critical').map((r) => r.id)).toEqual(
      Object.keys(rules),
    )
    for (const [id, keys] of Object.entries(rules))
      for (const key of keys) {
        const { set, write, all, view, encounter } = history(path, path)
        write(key, { status: 'unknown' }, 1)
        expect(view(1).safety.map((q) => q.key)).toContain(key)
        expect(all().warnings).toEqual([])
        set(key, true, 1)
        const [w] = all().warnings
        expect(w.rule).toMatchObject({ id, priority: 'critical', review: 'draft' })
        expect(w.triggers.map((t) => t.answer.id)).toEqual([view(1).read(key)!.id])
        const seen = acknowledge(encounter(), w.fingerprint)
        expect(overview(seen).warnings[0].seen).toBe(true)
        const revised = record(seen, seen.complaints[1], key, answered(false))
        expect(overview(revised).warnings).toEqual([])
        expect(revised.seen).toHaveLength(1)
      }
  },
)
