import { expect, test } from 'vitest'
import { jointPaths, suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { reasoning } from '../src/engine/reasoning'
import { acknowledge, overview } from '../src/engine/overview'
import { record, resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { answered, history } from './history'

const languages = ['en', 'ar'] as const
const factual = ['brief', 'standard', 'long'] as const
const question = (key: string) => byKey.get(key)!

test('bilingual joint searches and separate joint episodes do not establish clinical findings', () => {
  for (const term of ['arthralgia', 'painful joints', 'مفاصلي تعورني'])
    expect(suggest(term)[0].id).toBe('jointPain')
  for (const term of ['swollen joints', 'ركبتي وارمة']) expect(suggest(term)[0].id).toBe('jointSwelling')
  const { all, view, set, write } = history('jointPain', 'jointSwelling', 'jointPain')
  expect(all().warnings).toHaveLength(0)
  expect(reasoning(all(), 'ar').every((x) => !x.comparisons.length)).toBe(true)
  expect(view().visible).not.toContain(question('jointPeak'))
  expect(history('headache').view().visible).not.toContain(question('replacedJoint'))
  set('jointAche', true)
  set('jointMultiple', true)
  set('jointSymmetry', true)
  set('jointSequence', 'fictional sequence')
  set('jointPeak', 8)
  set('jointCurrent', 0)
  set('jointPainBreaks', true)
  set('jointBetween', 'three hours')
  set('jointSwell', true, 1)
  set('swellPersists', false, 1)
  set('swellEnded', 'yesterday', 1, 'collateral')
  set('jointAche', true, 2)
  set('jointPeak', 4, 2)
  set('jointCurrent', 2, 2)
  expect(view().visible).not.toContain(question('swellRelation'))
  expect(view(1).visible).not.toContain(question('jointPainBreaks'))
  expect(view(2).read('jointMultiple')).toBeUndefined()
  write('jointSwell', { status: 'unsure' })
  expect(view().visible).toContain(question('swellBasis'))
  expect(view().gaps).toContain(question('jointSwell'))
  expect(view().visible).not.toContain(question('swellSites'))
  expect(view().conflicts.size).toBe(0)
  for (const lang of languages)
    for (const format of factual) {
      const rows = presentAll(all(), lang, format)
      for (const [i, key] of [
        [0, 'jointCurrent'],
        [1, 'jointSwell'],
        [2, 'jointPeak'],
      ] as const)
        expect(rows.find((row) => row.sources.includes(view(i).read(key)!.id))?.complaintId).toBe(
          all().episodes[i].c.id,
        )
      expect(rows.map((x) => x.text).join(' ')).not.toMatch(/arthritis|infection|التهاب|عدوى/i)
    }
  set('jointSwell', true)
  set('swellRelation', false)
  set('jointMultiple', false)
  set('jointAche', false)
  set('jointAche', true)
  expect(view().gaps).toContain(question('swellRelation'))
  expect(view().read('jointSequence')).toBeUndefined()
  expect(view().read('jointPeak')).toBeUndefined()
  expect(view().stale).toEqual(
    expect.arrayContaining([question('jointBetween'), question('swellRelation')]),
  )
  expect(view(2).read('jointPeak')).toMatchObject({ value: 4 })
  for (const lang of languages) {
    const lines = presentAll(all(), lang, 'long')
    expect(lines.map((l) => l.text).join(' ')).not.toMatch(/three hours|fictional sequence/)
    expect(lines.find((l) => l.text.includes('yesterday'))?.text).toContain(
      lang === 'en' ? 'Collateral' : 'المرافق',
    )
  }
})

test('each joint pathway independently activates and reverses direct warnings with source evidence', () => {
  for (const path of jointPaths) {
    expect(referenceFor(question('duration'), path)).toBe('jointHistory')
    for (const rule of pathwayAlerts[path]) {
      expect(rule.review).toBe('draft')
      for (const ref of rule.refs) {
        expect(ref).not.toBe('practice')
        if (ref !== 'practice') expect(sources[ref].accessed).toBe('2026-12-19')
      }
    }
    const { all, view, set, write } = history(path)
    for (const [id, keys] of Object.entries({
      jointInflamed: ['jointHot', 'jointRed', 'jointFever'],
      jointAcutePain: ['jointSevere', 'jointBlocked'],
      jointFunctionLoss: ['jointShape', 'jointLoad'],
    })) {
      for (const key of keys) {
        for (const status of ['na', 'unknown', 'declined', 'unsure', 'unasked'] as const) {
          write(key, { status })
          expect(all().warnings).toHaveLength(0)
          expect(view().safety.includes(question(key))).toBe(status !== 'na')
        }
        set(key, true)
        expect(all().immediate).toBe(true)
        expect(all().warnings.map((w) => [w.rule.id, w.triggers.map((t) => t.answer.id)])).toEqual([
          [id, [view().read(key)!.id]],
        ])
        set(key, false)
        expect(all().warnings).toHaveLength(0)
      }
    }
  }
})

test('replacement history is shared once, newly affected joints are episode specific and stale after revision', () => {
  const { all, set, view, write } = history(...jointPaths)
  set('replacedJoint', true)
  set('replacementSite', 'fictional left knee')
  set('implantChange', false)
  set('implantChange', true, 1)
  expect(all().items.filter((i) => i.q.key === 'replacedJoint')).toHaveLength(1)
  expect(all().warnings).toHaveLength(1)
  expect(all().warnings[0].rule.id).toBe('jointProsthesis')
  expect(all().warnings[0].triggers.map((t) => [t.c.episode, t.answer.scope])).toEqual([
    [2, all().shared.read('replacedJoint')!.scope],
    [2, all().episodes[1].c.id],
  ])
  write('replacedJoint', { status: 'unknown' })
  expect(all().warnings).toHaveLength(0)
  set('replacedJoint', true)
  for (let i = 0; i < 2; i++) {
    expect(view(i).safety).toContain(question('implantChange'))
    expect(view(i).read('implantChange')).toBeUndefined()
  }
  expect(all().warnings).toHaveLength(0)
  for (const lang of languages)
    expect(
      presentAll(all(), lang, 'long')
        .map((l) => l.text)
        .join(' '),
    ).not.toContain('fictional left knee')
})

test('contradictions withhold factual and teaching evidence while keeping independent safety signals', () => {
  const { all, set, view, encounter } = history('jointPain')
  set('jointAche', true)
  set('jointPeak', 3)
  set('jointCurrent', 6)
  expect(view().conflicts).toEqual(new Set(['jointPeak', 'jointCurrent']))
  set('jointCurrent', 0)
  set('jointSevere', true)
  expect(view().conflicts).toEqual(new Set(['jointCurrent', 'jointSevere']))
  set('jointPeak', 0)
  expect(view().conflicts.has('jointAche')).toBe(true)
  expect(reasoning(all(), 'en')[0].comparisons).toHaveLength(0)
  set('jointAche', false)
  expect(view().conflicts).toEqual(new Set(['jointAche', 'jointSevere']))
  set('jointHot', true)
  set('jointRed', true)
  set('jointRed', false, 0, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toEqual(['jointRed'])
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['jointInflamed', 'jointAcutePain'])
  for (const lang of languages)
    for (const format of factual) {
      const ids = presentAll(all(), lang, format).flatMap((row) => row.sources)
      expect(ids).toContain(view().read('jointHot')!.id)
      for (const key of ['jointAche', 'jointSevere', 'jointRed'])
        for (const a of view().accounts(question(key))!.entries) expect(ids).not.toContain(a.id)
    }
  const e = acknowledge(encounter(), all().warnings[0].fingerprint)
  const c = e.complaints[0]
  const denial = view().accounts(question('jointRed'))!.entries[1]
  const revised = resolve(e, c, question('jointRed'), denial.id)
  expect(overview(revised).disputedSafety).toHaveLength(0)
  const cool = record(revised, c, 'jointHot', answered(false))
  expect(overview(cool).warnings.map((w) => w.rule.id)).toEqual(['jointAcutePain'])
  const corrected = record(cool, c, 'jointSevere', answered(false))
  expect(overview(corrected).warnings).toHaveLength(0)
  expect(corrected.seen[0].triggers[0].key).toBe('jointHot')
})
