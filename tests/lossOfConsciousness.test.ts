import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { referenceFor } from '../src/content/sources'
import { merge, split } from '../src/engine/episodes'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { record } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { history, answered } from './history'

const path = 'lossOfConsciousness'

test('blackout aliases leave the choice open, with a separate history from syncope and seizures', () => {
  for (const s of ['LOC', 'lost consciousness', 'فقدت الوعي', 'غبت عن الدنيا'])
    expect(suggest(s)[0].id).toBe(path)
  for (const s of [
    'blackout',
    'TLoC',
    'passed out',
    'loss of consciousness',
    'فقدان الوعي',
    'غبت عن الوعي',
  ])
    expect(suggest(s).map((x) => x.id)).toEqual(['syncope', path])
  expect(suggest('إغماء').map((x) => x.id)).toEqual(['syncope'])
  const { view, set, all, text } = history(path, 'syncope', 'seizure')
  expect(all().warnings).toHaveLength(0)
  expect(text()).not.toMatch(/reports|denies|epilepsy|syncope/i)
  expect(referenceFor(byKey.get('eventPosture')!, path)).toBe('blackoutContext')
  expect(referenceFor(byKey.get('eventPosture')!, 'syncope')).toBe('syncope')
  set('loss', false, 1)
  expect(view(1).visible.some((q) => q.key === 'witnessed')).toBe(false)
  expect(view(2).visible.some((q) => q.key === 'blackoutFall')).toBe(false)
  expect(view().visible.some((q) => q.key === 'firstSuspected')).toBe(false)
  expect(view().visible.some((q) => q.key === 'eventWitness')).toBe(true)
})

test('time unconscious, time without response, recall and overall duration are independent', () => {
  const { set, write, all, view, text } = history(path)
  write('loss', { status: 'unsure' })
  set('lossBasis', 'told about a gap')
  set('memoryGap', true)
  set('eventWitness', true)
  set('eventPermission', true)
  set('observedResponse', true)
  set('responseInterval', 'fifteen seconds')
  write('spellDuration', { status: 'answered', value: 'one minute', approximate: true })
  expect(() => set('lossDuration', 'twenty seconds')).toThrow('Inactive')
  expect(reasoning(all(), 'en')[0].comparisons).toHaveLength(0)
  expect(text()).not.toMatch(/reports loss of consciousness|unconscious was|syncope/i)
  set('loss', true)
  set('lossDuration', 'twenty seconds')
  set('orientationAfter', 'almost at once')
  set('wakingCourse', 'eyes opened')
  set('eventRecovered', true)
  set('backToUsualTime', 'half an hour')
  expect(all().events[0].duration?.key).toBe('spellDuration')
  expect(text()).toContain('approximately')
  set('awarenessChange', false)
  expect(view().conflicts).toEqual(
    new Set(['loss', 'lossDuration', 'orientationAfter', 'wakingCourse', 'awarenessChange']),
  )
  expect(text()).not.toContain('twenty seconds')
  expect(reasoning(all(), 'en')[0].comparisons).toHaveLength(0)
  set('awarenessChange', true)
  expect(text()).toContain('twenty seconds')
  set('loss', false)
  expect(text()).toContain('denies loss of consciousness')
  set('loss', true)
  expect(view().gaps.map((q) => q.key)).toContain('lossDuration')
  expect(text()).not.toMatch(/eyes opened|twenty seconds|almost at once|told about/)
  for (const value of ['half an hour', 'fifteen seconds', 'one minute']) expect(text()).toContain(value)
})

test('a witness disagreement about a fall withholds the detail without erasing a separate injury', () => {
  const { set, view, text, all } = history(path)
  set('blackoutFall', false)
  set('eventWitness', true)
  set('eventPermission', true)
  set('observedFall', true)
  set('fallSequence', 'slid sideways')
  set('eventHurt', true)
  expect(view().conflicts).toEqual(new Set(['blackoutFall', 'observedFall', 'fallSequence']))
  expect(text()).not.toMatch(/slid sideways|fall or slump/)
  expect(all().warnings[0].rule.id).toBe('eventTrauma')
  set('blackoutFall', true)
  expect(text()).toContain('slid sideways')
  set('eventWitness', false)
  expect(text()).not.toContain('slid sideways')
  expect(all().immediate).toBe(true)
})

test('shared family and medical evidence attaches only to episodes with recorded loss', () => {
  for (const key of ['heartFailure', 'youngCardiacDeath', 'inheritedHeart']) {
    const { set, view, all, encounter } = history(path, 'syncope', 'seizure', path)
    if (key === 'youngCardiacDeath') set('suddenDeath', true, 1)
    set(key, true, 1)
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
    expect(all().warnings).toHaveLength(0)
    set('loss', true)
    set('loss', false, 1)
    set('loss', true, 2)
    const [one, two] = all().warnings
    expect(all().warnings).toHaveLength(2)
    for (const [w, i] of [
      [one, 0],
      [two, 2],
    ] as const) {
      expect(w.rule.id).toBe('blackoutHistory')
      expect(w.triggers.map((t) => t.answer.id)).toEqual([
        view(i).read('loss')!.id,
        view().read(key)!.id,
      ])
      expect(w.triggers.every((t) => t.c === encounter().complaints[i])).toBe(true)
    }
    expect(view(3).read('loss')).toBeUndefined()
    expect(() => merge(encounter(), encounter().complaints[0], encounter().complaints[1])).toThrow(
      'Incompatible',
    )
    set('loss', false)
    expect(all().warnings.map((w) => w.fingerprint)).toEqual([two.fingerprint])
    set(key, false, 3)
    expect(all().alertCount).toBe(0)
  }
})

test('bleeding, recurrence and age with explicitly absent prodrome each reverse on correction', () => {
  const { set, write, view, all, encounter } = history(path)
  set('blackoutBleeding', true)
  set('blackoutBleedDetail', 'heavy earlier')
  const seen = acknowledge(encounter(), all().warnings[0].fingerprint)
  expect(overview(seen).warnings[0].seen).toBe(true)
  set('blackoutBleeding', false)
  expect(view().read('blackoutBleedDetail')).toBeUndefined()
  set('priorLoss', true)
  set('closeRecurrences', true)
  expect(all().warnings[0].rule.id).toBe('eventCluster')
  set('priorLoss', false)
  set('priorLoss', true)
  expect(all().warnings).toHaveLength(0)
  set('loss', true)
  set('age', 66)
  write('prodrome', { status: 'unknown' })
  expect(all().warnings).toHaveLength(0)
  set('prodrome', false)
  expect(all().warnings[0].rule.id).toBe('olderWithoutProdrome')
  set('age', 65)
  expect(all().alertCount).toBe(0)
})

test('split keeps the direct witness chain together, merge disputes do not restore a duration', () => {
  const { set, encounter } = history(path)
  set('eventWitness', true)
  set('eventPermission', true)
  set('witnessRecovered', false)
  set('loss', true)
  set('lossDuration', 'ten seconds')
  let e = split(encounter(), encounter().complaints[0], ['eventWitness'])
  const [first, second] = e.complaints
  expect(overview(e).warnings[0].triggers[0].c).toBe(second)
  expect(overview(e).episodes[0].view.read('lossDuration')).toBeDefined()
  e = record(e, second, 'loss', answered(false))
  e = merge(e, first, second)
  const a = overview(e)
  expect(a.disputedSafety.map((i) => i.q.key)).toContain('loss')
  expect(a.warnings[0].triggers[0].answer.origin).toBe(1)
  expect(
    presentAll(a, 'en')
      .map((l) => l.text)
      .join(' '),
  ).not.toContain('ten seconds')
})

test('one prior neurological history supplies both event histories while onset stays local', () => {
  const { set, view, all, text } = history(path, 'seizure')
  set('eventOnsetCourse', 'abrupt start')
  set('eventOnsetCourse', 'built gradually', 1)
  set('brainHistory', true)
  set('brainHistoryDetail', 'serious injury years before', 1)
  expect(all().items.filter((i) => i.q.key === 'brainHistoryDetail')).toHaveLength(1)
  expect(view().read('brainHistoryDetail')).toBe(view(1).read('brainHistoryDetail'))
  expect(view().read('eventOnsetCourse')).not.toBe(view(1).read('eventOnsetCourse'))
  expect(all().alertCount).toBe(0)
  set('brainHistory', false, 1)
  set('brainHistory', true)
  expect(text()).not.toContain('serious injury years before')
  expect(all().gaps.filter((i) => i.q.key === 'brainHistoryDetail')).toHaveLength(1)
})
