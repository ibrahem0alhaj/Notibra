import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
test('beliefs, cultural context and accounts of possible threats remain descriptive', () => {
  const { set, write, view, all, text } = history('delusions', 'delusions')
  for (const term of ['delusion', 'unusual beliefs', 'ضلالات', 'أحس أحد يراقبني'])
    expect(suggest(term)[0].id).toBe('delusions')
  expect(referenceFor(q('duration'), 'delusions')).toBe('psychosisHistory')
  expect(text()).not.toMatch(/delusion|psychosis|distress|ضلالات|ذهان/i)
  expect(view().visible).not.toContain(q('hearVoices'))
  set('beliefConcern', true)
  set('beliefContext', 'a family custom')
  set('beliefAlternatives', false)
  set('beliefCertainty', 'varies')
  expect(all().warnings).toEqual([])
  expect(reasoning(all(), 'en')[0].comparisons[0].context).toContain(view().read('beliefContext')!.id)
  set('perceivedThreat', true)
  expect(view().read('beliefContext')).toBeUndefined()
  set('threatDetail', 'a troubling incident')
  set('beliefBehaviour', true)
  set('beliefResponse', 'avoided the park')
  set('beliefDescription', 'a private concern')
  set('beliefDistress', true)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['beliefReview'])
  expect(all().immediate).toBe(false)
  expect(text()).toContain('concern about being watched or harmed')
  expect(text()).not.toMatch(
    /delusion|psychosis|paranoia|being persecuted|risk level|family custom|varies/i,
  )
  expect(view(1).read('perceivedThreat')).toBeUndefined()
  set('perceivedThreat', false)
  set('beliefBehaviour', false)
  set('beliefDistress', false)
  write('beliefConcern', { status: 'declined' })
  expect(all().alertCount).toBe(0)
  expect(reasoning(all(), 'ar')[0].comparisons).toEqual([])
  expect(text('ar')).not.toMatch(/park|incident|private concern|توهم|ضلالة/)
  set('perceivedThreat', true)
  expect(view().stale).toContain(q('threatDetail'))
  expect(view().read('threatDetail')).toBeUndefined()
})

test('direct safety and collateral evidence survive refusal of a broader question', () => {
  const { set, write, view, all, encounter } = history('delusions', 'hallucinations', 'panicAttacks')
  expect(pathwayAlerts.delusions).toEqual(expect.arrayContaining(pathwayAlerts.depressiveSymptoms))
  write('beliefConcern', { status: 'declined' })
  set('urgentAction', true)
  set('actionTiming', 'requested company')
  set('harmOthersNow', false)
  set('mentalWitness', true)
  set('observedDanger', true)
  set('dangerNow', true, 1)
  expect(all().alertCount).toBe(3)
  set('urgentAction', false, 0, 'collateral')
  const disputed = all()
  expect(disputed.disputedSafety.map((i) => i.q.key)).toEqual(['urgentAction'])
  expect(disputed.immediate).toBe(true)
  expect(disputed.warnings.map((w) => w.rule.id)).toEqual(['dangerFromOthers', 'witnessDanger'])
  const entries = view().accounts(q('urgentAction'))!.entries
  expect(entries.map((a) => a.source)).toEqual(['patient', 'collateral'])
  for (const lang of ['ar', 'en'] as const)
    for (const format of ['brief', 'standard', 'long'] as const) {
      const rows = presentAll(disputed, lang, format)
      for (const a of entries) expect(rows.flatMap((r) => r.sources)).not.toContain(a.id)
      expect(rows.map((r) => r.text).join(' ')).not.toContain('requested company')
    }
  const e = encounter()
  const restored = overview(resolve(e, e.complaints[0], q('urgentAction'), entries[0].id))
  expect(
    restored.warnings.find((w) => w.rule.id === 'protectiveAction')!.triggers[0].answer.source,
  ).toBe('patient')
  expect(restored.episodes[0].view.read('actionTiming')).toBeUndefined()
  set('dangerNow', false, 2)
  set('mentalWitness', false)
  set('urgentAction', false)
  expect(all().alertCount).toBe(0)
})

test.each(['specialMeaning', 'thoughtControl', 'beliefDistress', 'urgentAction'])(
  '%s reverses without deciding whether a belief is true',
  (key) => {
    const { set, view, write, all } = history('delusions')
    set('beliefConcern', false)
    set(key, true)
    expect(all().warnings[0].rule.id).toBe(key === 'urgentAction' ? 'protectiveAction' : 'beliefReview')
    expect(all().immediate).toBe(key === 'urgentAction')
    for (const status of ['unknown', 'declined', 'unsure', 'unasked', 'na'] as const) {
      write(key, { status })
      expect(view().safety.includes(q(key))).toBe(status !== 'na')
      expect(all().alertCount).toBe(0)
    }
    set(key, false)
    expect(all().alertCount).toBe(0)
  },
)
