import { describe, test, expect } from 'vitest'
import { blank, addComplaint, assess, record, project } from '../src/engine/session'
import { evaluate, keys } from '../src/engine/rules'
import { present, display } from '../src/presentation/report'
import { questions, byKey, suggestsChest } from '../src/content/questions'
import { chestAlerts as alerts, is } from '../src/content/sources'
import { validate } from '../src/content/validate'
import type { Input, Value, Predicate, Lang, Symptom } from '../src/domain/model'

const yes: Input = { status: 'answered', value: true }
function setup(symptom: Symptom = 'chest') {
  let e = addComplaint(blank(), symptom)
  const c = e.complaints[0]
  const view = () => assess(e, c)
  const answer = (key: string, input: Input) => {
    e = record(e, c, key, input)
  }
  const set = (key: string, value: Value) => answer(key, { status: 'answered', value })
  const lines = (lang: Lang = 'en') => present(view(), c, lang)
  const report = (lang: Lang = 'en') =>
    lines(lang)
      .map((l) => l.text)
      .join(' ')
  return { view, set, answer, lines, report }
}
describe('evidence semantics', () => {
  test('NOT unknown is unknown, even inside all and any', () => {
    const { view, set, answer } = setup()
    const neg: Predicate = { op: 'not', term: is('breath') }
    for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
      answer('breath', { status })
      expect(evaluate(neg, view().read)).toBe('unknown')
      expect(evaluate(is('breath', false), view().read)).toBe('unknown')
      expect(evaluate({ op: 'state', key: 'breath', value: status }, view().read)).toBe(true)
      expect(view().safety.some((q) => q.key === 'breath')).toBe(status !== 'na')
      expect(view().warnings).toHaveLength(0)
    }
    set('breath', false)
    expect(evaluate(neg, view().read)).toBe(true)
    expect(evaluate({ op: 'any', terms: [neg, is('now')] }, view().read)).toBe(true)
    expect(evaluate({ op: 'all', terms: [neg, is('now')] }, view().read)).toBe('unknown')
  })
  test('empty, uncertainty, zero and explicit denial never collapse', () => {
    const { view, report, set, answer } = setup()
    expect(report()).toBe('The presenting concern is chest pain.')
    expect(display(byKey.get('cough')!, view().read('cough'), 'en')).toBe('Not asked')
    set('peak', 0)
    set('cough', false)
    expect(report()).toContain('Peak severity was 0/10.')
    expect(report()).toContain('denies cough')
    expect(report('ar')).toContain('السعال')
    expect(evaluate({ op: 'gt', key: 'peak', value: 0 }, view().read)).toBe(false)
    for (const status of ['unknown', 'declined', 'unsure', 'na', 'unasked'] as const) {
      answer('cough', { status })
      expect(report()).not.toContain('cough')
      expect(view().gaps.some((q) => q.key === 'cough')).toBe(status !== 'na')
      expect(view().read('cough')?.status).toBe(status)
    }
    expect(() => set('peak', 11)).toThrow()
    expect(() => set('age', 17)).toThrow()
    expect(() => set('site', 'not an option')).toThrow()
    expect(() => set('meds', '  ')).toThrow()
    expect(() => set('rest', true)).toThrow()
  })
  test('distinct pain scope, shared smoking and independent encounters', () => {
    let e = addComplaint(addComplaint(blank(), 'chest'), 'chest')
    const [a, b] = e.complaints
    e = record(e, a, 'peak', { status: 'answered', value: 3 })
    e = record(e, b, 'peak', { status: 'answered', value: 7 })
    e = record(e, a, 'smoke', yes)
    e = record(e, b, 'smokingNow', yes)
    expect(project(e, a).read('peak')).toMatchObject({ value: 3 })
    expect(project(e, b).read('peak')).toMatchObject({ value: 7 })
    expect(project(e, a).read('smoke')).toBe(project(e, b).read('smoke'))
    e = record(e, a, 'smoke', { status: 'answered', value: false })
    expect(project(e, b).read('smokingNow')).toBeUndefined()
    expect(project(blank()).read('smoke')).toBeUndefined()
    expect(() => record(blank(), a, 'now', yes)).toThrow()
  })
  test('conflicting severity is flagged and withheld until corrected', () => {
    const { set, view, report } = setup()
    set('now', true)
    set('peak', 4)
    set('current', 6)
    expect(view().conflicts.size).toBe(2)
    expect(report()).not.toContain('/10')
    expect(view().warnings).toHaveLength(1)
    set('peak', 8)
    expect(report()).toContain('6/10')
    set('current', 0)
    expect(view().conflicts.has('current')).toBe(true)
  })
})
describe('chest history and report', () => {
  test('fictional adult, priority, evidence, changed parent and explicit reconfirmation', () => {
    const { set, view, lines, report } = setup()
    expect(view().queue[0].key).toBe('now')
    set('age', 56)
    set('exertion', true)
    set('lessEffort', true)
    set('rest', true)
    set('restTime', 4)
    set('walk', 350)
    set('fever', false)
    expect(report()).toContain('56 years old')
    expect(report()).toContain('350 m')
    expect(report()).toContain('denies fever')
    expect(report()).not.toMatch(/cough|treatment|diagnosis|normal|examination/i)
    expect(view().warnings[0].rule.id).toBe('threshold')
    for (const lang of ['en', 'ar'] as const) {
      const all = lines(lang)
      const ids = view().visible.flatMap((q) => view().read(q.key)?.id ?? [])
      expect(
        all
          .flatMap((s) => s.sources)
          .slice(1)
          .sort(),
      ).toEqual(ids.sort())
      expect(all.every((s) => s.sources.length && s.language === lang)).toBe(true)
    }
    set('exertion', false)
    expect(report()).not.toMatch(/350|4 min|relief/)
    expect(view().warnings).toHaveLength(0)
    expect(view().stale).toHaveLength(4)
    set('exertion', true)
    expect(view().read('rest')).toBeUndefined()
    expect(report()).not.toContain('350')
    expect(view().warnings).toHaveLength(0)
    set('rest', true)
    expect(view().read('restTime')).toBeUndefined()
    set('restTime', 4)
    expect(report()).toContain('4 min')
  })
  test('search only proposes a pathway, custom text never fires chest rules', () => {
    for (const term of ['CP', 'chest discomfort', 'وجع الصدر', 'ألم في الصدر', 'صدري يعورني'])
      expect(suggestsChest(term)).toBe(true)
    expect(suggestsChest('ankle')).toBe(false)
    const e = addComplaint(blank(), 'other', 'relative denies chest pain')
    const v = assess(e, e.complaints[0])
    expect(v.warnings).toHaveLength(0)
    expect(v.visible.some((q) => q.symptom === 'chest')).toBe(false)
  })
  test('all individual alert triggers, including alternatives, are reversible', () => {
    for (const r of alerts) {
      if (r.id === 'abrupt') {
        const { view, set } = setup()
        set('sudden', true)
        expect(view().warnings).toHaveLength(0)
        set('quality', 'tear')
        expect(view().warnings[0].triggers).toEqual(['sudden', 'quality'])
        set('quality', 'sharp')
        expect(view().warnings).toHaveLength(0)
        continue
      }
      for (const k of keys(r.when)) {
        const { view, set } = setup()
        expect(view().warnings).toHaveLength(0)
        if (r.id === 'threshold') set('exertion', true)
        if (r.id === 'threshold' && k === 'exertion') continue
        set(k, true)
        expect(view().warnings.some((w) => w.rule.id === r.id && w.triggers.includes(k))).toBe(true)
        set(k, false)
        expect(view().warnings).toHaveLength(0)
      }
    }
  })
  const branchOwners = [...new Set(questions.filter((q) => q.gate).map((q) => q.symptom))]
  test.each(branchOwners)('%s branches activate, retain evidence and require confirmation', (owner) => {
    for (const q of questions) {
      if (!q.gate || q.symptom !== owner) continue
      const { view, set, answer } = setup(
        q.symptom === 'shared' ? (q.relevantTo?.[0] ?? 'chest') : q.symptom,
      )
      function activate(p: Predicate): void {
        if (p.op === 'all') return p.terms.forEach(activate)
        if (p.op === 'any') return activate(p.terms[0])
        if (p.op === 'not' && p.term.op === 'eq' && p.term.key === 'coughType') {
          set('coughType', 'wet')
          return
        }
        if (p.op === 'state' && p.value === 'answered') {
          const field = byKey.get(p.key)!.field
          set(p.key, field.type === 'choice' ? Object.keys(field.options)[0] : 'fictional')
          return
        }
        if (p.op === 'state' && (p.value === 'unknown' || p.value === 'unsure')) {
          answer(p.key, { status: p.value })
          return
        }
        if (p.op === 'gt') {
          const parent = byKey.get(p.key)!
          if (parent.gate) activate(parent.gate.when)
          set(p.key, p.value + 1)
          return
        }
        if (p.op !== 'eq') throw Error('Add a dedicated activation fixture')
        const parent = byKey.get(p.key)!
        if (parent.gate) activate(parent.gate.when)
        set(p.key, p.value)
      }
      expect(view().visible).not.toContain(q)
      activate(q.gate.when)
      expect(view().visible).toContain(q)
      set(
        q.key,
        q.field.type === 'number'
          ? 3
          : q.field.type === 'text'
            ? 'fictional'
            : q.field.type === 'choice'
              ? Object.keys(q.field.options)[0]
              : true,
      )
      // A possible blackout is still explored on explicit uncertainty.
      answer(keys(q.gate.when)[0], { status: q.gate.when.op === 'any' ? 'unasked' : 'unknown' })
      const inactive = view()
      expect(inactive.visible).not.toContain(q)
      expect(inactive.read(q.key)).toBeUndefined()
      expect(inactive.stale).toContain(q)
      activate(q.gate.when)
      expect(view().read(q.key)).toBeUndefined()
    }
  })
  test('validation rejects duplicates, orphan edges, cycles and incomplete translations', () => {
    const q = byKey.get('rest')!
    expect(() => validate([...questions, q])).toThrow()
    for (const key of ['rest', 'missing']) {
      expect(() =>
        validate(
          questions.map((item) => (item === q ? { ...q, gate: { ...q.gate!, when: is(key) } } : item)),
        ),
      ).toThrow()
    }
    expect(() =>
      validate(questions.map((item) => (item === q ? { ...q, prompt: { en: 'Text', ar: '' } } : item))),
    ).toThrow()
  })
})
