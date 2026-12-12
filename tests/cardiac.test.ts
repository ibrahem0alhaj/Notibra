import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { cardiac } from '../src/content/cardiac'
import { byKey, questions } from '../src/content/questions'
import { pathwayAlerts } from '../src/content/sources'
import { validate } from '../src/content/validate'
import type { Encounter, Informant, Input, Lang, Symptom, Value } from '../src/domain/model'
import { merge, split } from '../src/engine/episodes'
import { acknowledge, overview } from '../src/engine/overview'
import { keys } from '../src/engine/rules'
import { addComplaint, assess, blank, record, resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'

const answered = (value: Value): Input => ({ status: 'answered', value })
function history(...paths: Symptom[]) {
  let e = paths.reduce((e, path) => addComplaint(e, path), blank())
  const at = (index: number) => e.complaints[index]
  const all = () => overview(e)
  const view = (i = 0) => assess(e, at(i))
  const write = (key: string, input: Input, i = 0, source?: Informant) => {
    e = record(e, at(i), key, input, source)
  }
  const set = (key: string, value: Value, i = 0, source?: Informant) =>
    write(key, answered(value), i, source)
  const lines = (lang: Lang = 'en') => presentAll(all(), lang)
  const text = (lang: Lang = 'en') =>
    lines(lang)
      .map((l) => l.text)
      .join(' ')
  return { all, view, write, set, lines, text, encounter: () => e }
}

test('confirm a complaint without inferring loss, a rhythm diagnosis or a witness', () => {
  for (const term of ['heart racing', 'palpitations', 'قلبي يدق بسرعة', 'خفقان'])
    expect(suggest(term)[0].id).toBe('palpitations')
  for (const term of ['TLoC', 'syncope', 'passed out', 'إغماء', 'أغمي علي'])
    expect(suggest(term)[0].id).toBe('syncope')
  const { all, view, write, set, text } = history('syncope')
  expect(view().queue[0].key).toBe('loss')
  expect(all().queue[0].q.key).toBe('loss')
  expect(text()).toMatch(/possible loss of consciousness/)
  expect(text()).not.toMatch(/reports|denies|syncope|witness|seizure/i)
  expect(text('ar')).toContain('اشتباه')
  for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
    write('loss', { status })
    expect(all().safety.some(({ q }) => q.key === 'loss')).toBe(true)
    expect(view().visible.some((q) => q.key === 'witnessed')).toBe(
      ['unknown', 'unsure'].includes(status),
    )
    expect(view().visible.some((q) => q.key === 'lossDuration')).toBe(false)
    expect(text()).not.toMatch(/reports|denies|unconscious|recovered/)
    expect(all().warnings).toHaveLength(0)
  }
  set('loss', false)
  expect(text()).toContain('denies loss of consciousness')
  expect(() => set('witnessed', true)).toThrow('Inactive')
})

test('witness availability, collateral attribution, nested gaps and stale reconfirmation', () => {
  const { set, write, all, view, text, lines } = history('syncope')
  write('loss', { status: 'unsure' })
  const initial = all()
  set('witnessed', true)
  expect(all().total).toBe(initial.total + 1)
  expect(all().done).toBe(initial.done + 1)
  set('witnessAvailable', false)
  expect(() => set('witnessStory', 'fictional account')).toThrow('Inactive')
  set('witnessAvailable', true)
  expect(all().safety.some(({ q }) => q.key === 'jerking')).toBe(true)
  expect(() => set('jerking', true, 0, 'patient')).toThrow('Witness')
  set('witnessStory', 'fictional observation')
  set('jerking', true)
  set('jerkDuration', 'roughly five seconds')
  const jerk = view().read('jerking')!
  expect(jerk.source).toBe('collateral')
  expect(text()).toMatch(/Collateral account.*fictional observation/)
  expect(text()).toContain('informant reports jerking')
  expect(text('ar')).toContain('يذكر المرافق')
  expect(text()).not.toMatch(/patient reports jerking|epilepsy|diagnosis|seizure|unconscious/)
  for (const lang of ['en', 'ar'] as const)
    expect(lines(lang).some((l) => l.sources.includes(jerk.id))).toBe(true)
  set('witnessed', false)
  expect(all().warnings).toHaveLength(0)
  expect(all().stale.map((i) => i.q.key)).toEqual([
    'witnessAvailable',
    'witnessStory',
    'jerking',
    'jerkDuration',
  ])
  expect(all().total).toBe(initial.total)
  expect(all().done).toBe(initial.done + 1)
  expect(text()).not.toMatch(/fictional observation|jerking|seconds/)
  expect(text('ar')).not.toMatch(/نفضات|seconds|fictional/)
  set('witnessed', true)
  set('witnessAvailable', true)
  expect(view().read('jerking')).toBeUndefined()
  expect(all().warnings).toHaveLength(0)
  set('jerking', true)
  expect(all().warnings[0].triggers[0].answer.id).not.toBe(jerk.id)
  expect(text()).not.toMatch(/seconds|fictional observation/)
  set('loss', false)
  expect(all().warnings).toHaveLength(0)
  expect(text()).not.toMatch(/witness|jerking/)
})

test('recovery, witnessed events and exertion never cross a complaint boundary', () => {
  const { set, all, view, text, lines } = history('palpitations', 'syncope', 'syncope')
  set('loss', true)
  set('loss', true, 1)
  set('recoveryState', 'full')
  set('recoveryTime', 'about 20 minutes')
  set('episodeExercise', 'after')
  set('episodeExercise', 'during', 1)
  set('recoveryState', 'incomplete', 1)
  set('residual', 'fictional change', 1)
  set('witnessed', false, 1)
  expect(view(2).read('witnessed')).toBeUndefined()
  expect(view(1).read('recoveryTime')).toBeUndefined()
  expect(all().warnings.map((w) => w.rule.id)).toEqual([
    'palAccompanying',
    'eventCardiac',
    'recoveryConcern',
  ])
  for (const lang of ['en', 'ar'] as const)
    for (const line of lines(lang))
      for (const id of line.sources)
        expect(
          id === line.complaintId ||
            all().items.some(
              ({ view, q, c }) => c?.id === line.complaintId && view.read(q.key)?.id === id,
            ),
        ).toBe(true)
  set('recoveryState', 'full', 1)
  expect(all().warnings.some((w) => w.rule.id === 'recoveryConcern')).toBe(false)
  expect(text()).not.toContain('fictional change')
  expect(text('ar')).toContain('about 20 minutes')
  expect(
    all()
      .gaps.filter(({ q }) => q.key === 'recoveryTime')
      .map(({ c }) => c?.episode),
  ).toEqual([2])
  set('recoveryState', 'incomplete', 1)
  expect(view(1).read('residual')).toBeUndefined()
  expect(text()).not.toContain('fictional change')
})

test('one shared cardiac history supports distinct warning evidence and reopens on disagreement', () => {
  const base = history('chest')
  expect(() => base.set('heartFailure', true)).toThrow('Inactive')
  const { set, all, view, text, lines, encounter } = history('palpitations', 'syncope', 'chest')
  set('loss', true, 1)
  set('suddenDeath', true)
  set('youngCardiacDeath', true, 1)
  set('knownRhythm', true)
  set('rhythmDetails', 'fictional past rhythm')
  expect(all().items.filter(({ q }) => q.key === 'knownRhythm')).toHaveLength(1)
  expect(view(2).read('youngCardiacDeath')).toBe(view(0).read('youngCardiacDeath'))
  const risk = all().warnings.find((w) => w.rule.id === 'blackoutHistory')!
  expect(risk.triggers.map((t) => [t.c.episode, t.q.scope, t.q.key])).toEqual([
    [2, 'complaint', 'loss'],
    [2, 'encounter', 'youngCardiacDeath'],
  ])
  expect(lines().filter((l) => l.text.includes('fictional past rhythm'))).toHaveLength(1)
  expect(text()).not.toMatch(/urgent|supervisor|assessment|diagnosed with syncope/i)
  set('suddenDeath', false, 1, 'collateral')
  expect(all().warnings).toHaveLength(0)
  expect(all().disputedSafety.map((i) => i.q.key)).toEqual(['suddenDeath'])
  expect(text()).not.toMatch(/sudden death|before age 40/)
  const e = encounter()
  const q = byKey.get('suddenDeath')!
  const resolved = resolve(e, undefined, q, view().accounts(q)!.entries[0].id)
  expect(overview(resolved).warnings.map((w) => w.rule.id)).toEqual(['palHistory'])
  expect(overview(resolved).shared.read('youngCardiacDeath')).toBeUndefined()
})

test('palpitation course, dietary timing and explicit negatives stay reported without inferred causes', () => {
  const { set, write, view, text, lines } = history('palpitations')
  set('palNow', false)
  set('palEnd', 'sudden')
  set('palCadence', 'irregular')
  set('palPrior', true)
  set('palFrequency', 'twice weekly')
  set('palCaffeine', true)
  set('palCaffeineDetails', 'one fictional cup')
  set('palBreath', false)
  write('palFaint', { status: 'declined' })
  expect(text()).toMatch(/denies current palpitations and breathlessness/)
  expect(text()).toMatch(/stopped suddenly.*felt irregular.*twice weekly.*one fictional cup/)
  expect(text()).not.toMatch(/faint|caused|atrial|normal|ECG|treatment/i)
  expect(text('ar')).toContain('غير منتظمة')
  set('palNow', true)
  set('palCaffeine', false)
  set('palPrior', false)
  expect(text()).not.toMatch(/stopped|fictional cup|twice weekly/)
  expect(view().safety.map((q) => q.key)).toContain('palPersistent')
  expect(view().warnings).toHaveLength(0)
  set('palPersistent', true)
  for (const lang of ['en', 'ar'] as const) {
    const line = lines(lang).find((l) => l.sources.includes(view().read('palNow')!.id))!
    expect(line.sources).toEqual([view().read('palNow')!.id, view().read('palPersistent')!.id])
    expect(line.text.match(/palpitations|الخفقان/g)).toHaveLength(1)
  }
})

test('over 65 requires explicit loss and absent prodrome, never uncertainty or a different event', () => {
  const { set, write, all, text } = history('syncope', 'syncope')
  const warning = () => all().warnings.find((w) => w.rule.id === 'olderWithoutProdrome')
  expect(all().safety.filter(({ q }) => q.key === 'age')).toHaveLength(1)
  expect(
    history('chest')
      .all()
      .safety.some(({ q }) => q.key === 'age'),
  ).toBe(false)
  set('age', 66)
  set('loss', true)
  set('prodrome', false, 1)
  expect(warning()).toBeUndefined()
  for (const status of ['unknown', 'unsure', 'na', 'declined', 'unasked'] as const) {
    write('prodrome', { status })
    expect(warning()).toBeUndefined()
  }
  set('prodrome', false)
  expect(warning()?.triggers.map(({ q }) => q.key)).toEqual(['loss', 'age', 'prodrome'])
  expect(text()).not.toMatch(/assessment|urgent/)
  set('age', 65)
  expect(warning()).toBeUndefined()
  set('age', 66)
  set('prodrome', true)
  expect(warning()).toBeUndefined()
  set('prodrome', false)
  set('loss', false)
  expect(warning()).toBeUndefined()
  set('loss', true)
  set('age', 65, 1, 'collateral')
  expect(warning()).toBeUndefined()
  expect(text()).not.toContain('years old')
  expect(all().disputedSafety.map(({ q }) => q.key)).toEqual(['age'])
})

test('all cardiac warnings and alternatives require active evidence, reverse and record revisions', () => {
  const setup: Record<string, string[]> = {
    palPersistent: ['palNow'],
    closeRecurrences: ['priorLoss'],
    jerking: ['loss', 'witnessed', 'witnessAvailable'],
    headTurn: ['loss', 'witnessed', 'witnessAvailable'],
    youngCardiacDeath: ['suddenDeath'],
  }
  const choices: Record<string, [string, string]> = {
    episodeExercise: ['during', 'after'],
    recoveryState: ['incomplete', 'full'],
    eventPosture: ['lying', 'sitting'],
  }
  for (const path of ['palpitations', 'syncope'] as const)
    for (const rule of pathwayAlerts[path]) {
      if (rule.id === 'olderWithoutProdrome') continue // explicit threshold and denial fixture above
      const required =
        rule.id === 'blackoutHistory'
          ? 'loss'
          : rule.id === 'persistentPalpitations'
            ? 'palNow'
            : undefined
      for (const key of keys(rule.when).filter((k) => k !== required)) {
        const { set, write, all, encounter, view } = history(path)
        const warning = () => all().warnings.find((w) => w.rule.id === rule.id)
        if (required) set(required, true)
        if (byKey.get(key)?.gate?.when.op === 'any') set('loss', true)
        for (const parent of setup[key] ?? []) set(parent, true)
        const [on, off] = choices[key] ?? [true, false]
        write(key, { status: 'unknown' })
        expect(warning()).toBeUndefined()
        expect(view().safety.map((q) => q.key)).toContain(key)
        set(key, on)
        const active = warning()!
        expect(active.triggers.map((t) => t.q.key)).toEqual(required ? [required, key] : [key])
        const seen = acknowledge(encounter(), active.fingerprint)
        expect(overview(seen).warnings.find((w) => w.rule.id === rule.id)?.seen).toBe(true)
        set(key, off)
        expect(warning()).toBeUndefined()
        set(key, on)
        expect(warning()?.fingerprint).not.toBe(active.fingerprint)
        if (required) {
          set(required, false)
          expect(warning()).toBeUndefined()
        }
      }
    }
})

test('split transfers witness evidence with loss, merge preserves disagreements and withholds children', () => {
  const { set, encounter } = history('syncope')
  for (const k of ['loss', 'witnessed', 'witnessAvailable', 'jerking']) set(k, true)
  let e: Encounter = encounter()
  e = split(e, e.complaints[0], ['loss'])
  const [first, second] = e.complaints
  expect(overview(e).warnings[0].triggers[0].c).toBe(second)
  e = record(e, first, 'loss', answered(false))
  e = merge(e, first, second)
  expect(overview(e).disputedSafety.map(({ q }) => q.key)).toEqual(['loss'])
  expect(overview(e).warnings).toHaveLength(0)
  expect(
    presentAll(overview(e), 'en')
      .map((l) => l.text)
      .join(' '),
  ).not.toMatch(/jerking|witness/)
})

test('all new definitions have references and invalid shared routes are rejected', () => {
  expect(cardiac.every((q) => q.ref !== 'practice')).toBe(true)
  expect(() =>
    validate(questions.map((q) => (q.key === 'heartFailure' ? { ...q, relevantTo: ['syncope'] } : q))),
  ).toThrow('palHistory')
  expect(() =>
    validate(questions.map((q) => (q.key === 'knownRhythm' ? { ...q, relevantTo: ['syncope'] } : q))),
  ).toThrow('knownRhythm')
})
