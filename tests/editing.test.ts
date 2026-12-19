import { expect, test } from 'vitest'
import { history } from './history'
import {
  changed,
  difference,
  factualOriginal,
  groupStatements,
  sectionKey,
  teachingOriginal,
} from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { reasoning } from '../src/engine/reasoning'
import { terminology } from '../src/content/formats'
import { byKey } from '../src/content/questions'

test('manual sections track revisions even if an answer returns to the same wording', () => {
  const h = history('chest', 'chest')
  h.set('exertion', true)
  h.set('rest', false)
  h.set('exertion', true, 1)
  const factual = () =>
    groupStatements(h.lines())
      .filter((g) => g[0].section === 'effort')
      .map(factualOriginal)
  const teaching = () => teachingOriginal(reasoning(h.all(), 'en')[0].comparisons, 'none', h.all(), 'en')
  const [first, second] = factual(),
    prior = teaching()
  h.set('age', 50)
  expect(changed(first, factual()[0])).toBe(false)
  expect(changed(prior, teaching())).toBe(false)
  h.set('rest', true)
  expect(prior.text).toBe(teaching().text)
  expect(prior.evidence).toContain('Relief with rest · \u2068No\u2069 · Patient')
  expect(teaching().evidence).toContain('Relief with rest · \u2068Yes\u2069 · Patient')
  expect(prior.evidence).not.toBe(teaching().evidence)
  expect(changed(first, factual()[0])).toBe(true)
  expect(changed(prior, teaching())).toBe(true)
  h.set('rest', false)
  expect(first.text).toBe(factual()[0].text)
  expect(changed(first, factual()[0])).toBe(true)
  expect(changed(second, factual()[1])).toBe(false)
  h.set('exertion', false)
  expect(teaching().text).toBe('none')
  expect(factual()[0].text).not.toMatch(/relieve/)
  expect(difference('منذ ٣ أيام', 'منذ ٤ أيام')).toEqual({
    prefix: 'منذ ',
    removed: '٣',
    added: '٤',
    suffix: ' أيام',
  })
  const keys = (['brief', 'standard', 'long', 'reasoning'] as const).flatMap((f) =>
    (['en', 'ar'] as const).flatMap((l) =>
      h.all().episodes.map(({ c }) => sectionKey(f, l, c.id, 'effort')),
    ),
  )
  expect(new Set(keys).size).toBe(16)
})

test('curated terminology keeps polarity, attribution and evidence and never interprets quoted text', () => {
  for (const [key, term] of terminology) {
    const q = byKey.get(key)!
    if (q.symptom === 'shared') throw Error('Expected a complaint feature')
    const h = history(q.symptom)
    if (key === 'breathRest') h.set('breath', true)
    if (key === 'dyspRest') h.set('dyspNow', true)
    for (const value of [true, false]) {
      h.set(key, value, 0, 'collateral')
      for (const lang of ['en', 'ar'] as const)
        for (const format of ['brief', 'standard', 'long'] as const) {
          const regular = presentAll(h.all(), lang, format)
          const clinical = presentAll(h.all(), lang, format, true)
          const answer = h.view().read(key)!
          const line = clinical.find((l) => l.sources.includes(answer.id))!
          expect(line.text).toContain(term[lang])
          expect(line.text).toContain(
            lang === 'en'
              ? value
                ? 'informant reports'
                : 'informant denies'
              : value
                ? 'يذكر المرافق'
                : 'ينفي المرافق',
          )
          expect(clinical.map((l) => l.sources)).toEqual(regular.map((l) => l.sources))
        }
    }
    h.write(key, { status: 'unknown' }, 0, 'collateral')
    expect(
      presentAll(h.all(), 'en', 'long', true)
        .map((l) => l.text)
        .join(' '),
    ).not.toContain(term.en)
  }
  const h = history('chest')
  h.set('occupation', 'black stool, SOB, breathlessness')
  expect(presentAll(h.all(), 'ar', 'long', true)[0].text).toContain('black stool, SOB, breathlessness')
  expect(reasoning(h.all(), 'en')[0].comparisons).toEqual([])
})
