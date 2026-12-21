import { expect, test } from 'vitest'
import { deficitPaths, suggest } from '../src/content/catalog'
import { byKey, questions } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { applies, record, resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { answered, history } from './history'

const path = 'neurologicalWeakness'

test('ambiguous weakness offers both histories and preserves the muscle pathway', () => {
  for (const term of ['weakness', 'ضعف', 'loss of strength'])
    expect(suggest(term).map((x) => x.id)).toEqual(expect.arrayContaining(['muscleWeakness', path]))
  for (const term of ['weak arm', 'limb weakness', 'ضعف عصبي', 'ما اقدر احرك يدي'])
    expect(suggest(term).map((x) => x.id)).toEqual([path])
  const { set, view, all, text } = history(path, 'muscleWeakness', path)
  expect(text()).toContain('possible loss of strength')
  expect(text('ar')).toContain('احتمال نقص القوة')
  expect(all().warnings).toEqual([])
  set('muscleLoss', true, 1)
  set('muscleSudden', true, 1)
  expect(view().read('muscleLoss')).toBeUndefined()
  expect(view(1).visible.map((q) => q.key)).toContain('weakChair')
  expect(view(1).visible.map((q) => q.key)).not.toContain('motorTask')
  expect(view().visible.map((q) => q.key)).not.toContain('muscleDark')
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['muscleAcute'])
  set('muscleLoss', false)
  expect(view(2).read('muscleLoss')).toBeUndefined()
  expect(view(1).read('muscleLoss')).toMatchObject({ value: true })
})

test('loss of strength, movement and variation remain distinct from repeated episodes', () => {
  const { set, write, view, text, all } = history(path, path)
  for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
    write('muscleLoss', { status })
    expect(view().visible.map((q) => q.key)).not.toContain('motorSide')
    expect(
      view()
        .gaps.map((q) => q.key)
        .includes('muscleLoss'),
    ).toBe(status !== 'na')
    expect(text()).not.toMatch(/reports|denies|stroke|weak limb/i)
  }
  set('muscleLoss', true)
  set('motorSide', 'left')
  set('motorSite', 'left hand')
  set('motorTask', 'holding a book')
  set('weakUse', 'falls')
  set('weakRest', 'eased after a pause')
  expect(reasoning(all(), 'ar')[0].comparisons[0].context).toContain(view().read('weakRest')!.id)
  expect(view(1).read('motorTask')).toBeUndefined()
  set('muscleLoss', false)
  set('muscleLoss', true)
  expect(text()).not.toMatch(/left hand|holding a book|eased after a pause|left side/)
  expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
  expect(view().stale.map((q) => q.key)).toEqual(
    expect.arrayContaining(['motorSide', 'motorSite', 'motorTask', 'weakUse', 'weakRest']),
  )
  set('weakUse', 'falls')
  expect(view().gaps.map((q) => q.key)).toContain('weakRest')
})

test('onset differs from discovery and last usual function even when first noticed on waking', () => {
  for (const symptom of deficitPaths) {
    const { set, write, view, all, text } = history(symptom)
    expect(all().events[0].start.key).toBe('neuroStart')
    set('neuroWake', true)
    set('neuroNoticed', 'on waking at seven')
    set('neuroLastUsual', 'bedtime yesterday', 0, 'collateral')
    write('neuroStart', { status: 'unknown' })
    expect(text()).not.toContain('Reported symptom onset')
    expect(text('ar')).toContain('بحسب المرافق')
    expect(view().safety.map((q) => q.key)).toContain('neuroStart')
    set('neuroCourse', 'resolved')
    set('neuroRecovery', 'by breakfast')
    expect(all().alertCount).toBe(1)
    set('neuroCourse', 'spells')
    set('neuroSpells', 'three short spells')
    set('neuroRemaining', 'hand still affected')
    expect(text()).not.toContain('by breakfast')
    set('neuroCourse', 'resolved')
    expect(text()).not.toMatch(/by breakfast|hand still affected|three short spells/)
    expect(view().gaps.map((q) => q.key)).toContain('neuroRecovery')
    set('neuroWake', false)
    expect(all().warnings).toEqual([])
    for (const [key, child] of [
      ['neuroPrior', 'neuroPriorDetail'],
      ['neuroIllness', 'neuroIllnessDetail'],
      ['neuroBack', 'neuroBackDetail'],
    ]) {
      set(key, true)
      set(child, 'fictional detail')
      expect(text()).toContain('fictional detail')
      set(key, false)
      set(key, true)
      expect(view().read(child)).toBeUndefined()
      expect(text()).not.toContain('fictional detail')
    }
  }
})

const direct = {
  deficitAcute: [
    'muscleSudden',
    'numbSudden',
    'neuroFocal',
    'neuroWake',
    'suddenFace',
    'suddenSpeech',
    'newUnsteady',
    'visionLoss',
    'doubleVision',
  ],
  deficitProgression: ['muscleRapid', 'muscleAscending', 'numbRapid'],
  muscleRespiration: ['muscleSwallow', 'dyspNow'],
  backSphincter: ['backSaddle', 'backEmpty', 'backUrge', 'backUrineLeak', 'backBowel'],
}
test('each standalone safety input works before classification and reverses after acknowledgement', () => {
  for (const symptom of deficitPaths) {
    const rules = pathwayAlerts[symptom]
    expect(new Set(rules.map((r) => r.id))).toEqual(new Set([...Object.keys(direct), 'deficitBack']))
    for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, symptom))) {
      expect(referenceFor(q, symptom) in sources, q.key).toBe(true)
      expect(q.prompt.ar).toMatch(/[ء-ي]/)
      expect(q.prompt.en).toMatch(/[a-z]/i)
    }
    for (const [id, keys] of Object.entries(direct)) {
      for (const key of keys) {
        const { write, set, all, view, encounter } = history(symptom)
        write(key, { status: 'unsure' })
        expect(view().safety.map((q) => q.key)).toContain(key)
        expect(all().warnings).toEqual([])
        set(key, true)
        const [warning] = all().warnings
        expect(warning.rule).toMatchObject({ id, review: 'draft', priority: 'critical' })
        expect(warning.triggers.map((t) => t.answer)).toEqual([view().read(key)])
        const seen = acknowledge(encounter(), warning.fingerprint)
        expect(overview(seen).warnings[0].seen).toBe(true)
        const revised = record(seen, seen.complaints[0], key, answered(false))
        expect(overview(revised).warnings).toEqual([])
        expect(revised.seen).toHaveLength(1)
      }
    }
  }
})

test('back pain and deficits must coincide in one episode, independent warning evidence survives edits', () => {
  for (const key of ['muscleLoss', 'senseLoss']) {
    const { set, all, view } = history(path, path)
    set(key, true)
    set('neuroBack', true, 1)
    expect(all().warnings).toEqual([])
    set('neuroBack', true)
    expect(all().warnings[0].triggers.map((t) => t.answer)).toEqual([
      view().read('neuroBack'),
      view().read(key),
    ])
    set('suddenFace', true)
    set('neuroBack', false)
    expect(all().warnings.map((w) => w.rule.id)).toEqual(['deficitAcute'])
    set('suddenFace', false)
    expect(all().alertCount).toBe(0)
  }
})

test('withhold contradictory motor claims and disputed times without suppressing urgent evidence', () => {
  const { set, all, view, encounter } = history(path)
  set('muscleLoss', false)
  set('muscleSudden', true)
  set('neuroLastUsual', 'at dawn')
  const original = view().read('neuroLastUsual')!
  set('neuroLastUsual', 'at noon', 0, 'collateral')
  expect(view().conflicts).toEqual(new Set(['muscleSudden', 'muscleLoss', 'neuroLastUsual']))
  expect(all().warnings[0].triggers[0].answer).toBe(view().read('muscleSudden'))
  expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
  for (const lang of ['en', 'ar'] as const)
    for (const format of ['brief', 'standard', 'long'] as const)
      expect(presentAll(all(), lang, format).flatMap((l) => l.sources)).toEqual([
        encounter().complaints[0].id,
      ])
  const e = resolve(encounter(), encounter().complaints[0], byKey.get('neuroLastUsual')!, original.id)
  expect(overview(e).episodes[0].view.read('neuroLastUsual')).toBe(original)
  set('muscleLoss', true)
  expect(reasoning(all(), 'ar')[0].comparisons[0].id).toBe('acuteDeficit')
})
