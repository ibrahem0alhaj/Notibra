import { expect, test } from 'vitest'
import { addComplaint, blank, record, assess } from '../src/engine/session'
import { overview } from '../src/engine/overview'
import { presentAll } from '../src/presentation/report'
import { suggest } from '../src/content/catalog'
import { respiratoryAlerts, abdominalAlerts, headacheAlerts } from '../src/content/sources'
import { keys } from '../src/engine/rules'
import type { Symptom, Value, Input } from '../src/domain/model'
const input = (value: Value): Input => ({ status: 'answered', value })
function history(...symptoms: Symptom[]) {
  let e = symptoms.reduce((e, s) => addComplaint(e, s), blank())
  const cs = e.complaints
  function set(i: number, key: string, value: Value | undefined) {
    e = record(e, cs[i], key, value === undefined ? { status: 'unknown' } : input(value))
  }
  const all = () => overview(e)
  const view = (i: number) => assess(e, cs[i])
  const report = () =>
    presentAll(all(), 'en')
      .map((l) => l.text)
      .join(' ')
  return { set, view, all, report }
}
test('fever, productive cough and dyspnoea retain scope while sharing risk history', () => {
  const { set, view, all, report } = history('fever', 'cough', 'dyspnoea')
  set(0, 'measured', true)
  set(0, 'temperature', '38.4 °C')
  set(0, 'travel', false)
  set(1, 'coughType', 'wet')
  set(1, 'colour', 'amber')
  set(1, 'odour', false)
  set(1, 'smoke', true)
  set(2, 'flat', true)
  set(2, 'pillows', 2)
  expect(view(2).read('smoke')).toEqual(view(0).read('smoke'))
  expect(view(0).read('productive')).toBeUndefined()
  expect(view(0).visible.some((q) => q.key === 'travelInfo')).toBe(false)
  expect(report()).toMatch(/38.4 °C.*productive.*amber.*comfort was 2/)
  expect(all().warnings).toHaveLength(0)
  set(1, 'coughType', 'dry')
  expect(view(1).visible.some((q) => q.key === 'colour')).toBe(false)
  expect(report()).not.toMatch(/amber|odour|productive/)
  set(1, 'coughType', 'mixed')
  expect(view(1).read('colour')).toBeUndefined()
  expect(all().stale).toHaveLength(2)
  expect(report()).not.toMatch(/amber|odour|pneumonia/)
})
test('concurrent warning needs two active current reports and links each episode', () => {
  const { all, set, report } = history('chest', 'dyspnoea', 'dyspnoea')
  const joint = () => all().warnings.filter((w) => w.rule.id === 'currentChestBreath')
  set(0, 'now', true)
  expect(joint()).toHaveLength(0)
  set(1, 'dyspNow', false)
  set(2, 'dyspNow', true)
  expect(joint()[0].triggers.map((t) => t.c.episode)).toEqual([1, 3])
  expect(report()).not.toMatch(/cardiac event|caused by/)
  set(2, 'dyspNow', undefined)
  expect(joint()).toHaveLength(0)
  set(1, 'dyspNow', true)
  set(0, 'now', false)
  expect(joint()).toHaveLength(0)
})
test('respiratory warnings reverse with evidence and remain episode specific', () => {
  for (const rule of respiratoryAlerts)
    for (const k of keys(rule.when)) {
      const paths: Symptom[] =
        k === 'blood'
          ? ['dyspnoea', 'cough']
          : k.startsWith('fever')
            ? ['fever']
            : k === 'coughBreath'
              ? ['cough']
              : ['dyspnoea']
      for (const path of paths) {
        const { set, all } = history(path, path)
        if (k === 'dyspRest') set(1, 'dyspNow', true)
        set(1, k, true)
        expect(all().warnings.map((w) => w.rule.id)).toEqual([rule.id])
        expect(all().warnings[0].triggers[0].c.episode).toBe(2)
        set(1, k, false)
        expect(all().warnings).toHaveLength(0)
      }
    }
})
test('Arabic and English aliases propose candidates without creating facts', () => {
  for (const word of ['SOB', 'ضيق التنفس', 'difficulty breathing', 'dyspnea'])
    expect(suggest(word).some((x) => x.id === 'dyspnoea')).toBe(true)
  expect(suggest('كحة')[0].id).toBe('cough')
  expect(suggest('حرارة')[0].id).toBe('fever')
  expect(suggest('chest pain').map((x) => x.id)).toEqual(['chest'])
  expect(suggest('hedache')[0].id).toBe('headache')
  expect(suggest('unsupported')).toEqual([])
})
test('young adult abdominal pain and headache have separate location, intensity, branches and evidence', () => {
  const { set, view, report, all } = history('abdomen', 'headache')
  set(0, 'age', 22)
  set(0, 'abdLocation', 'lower')
  set(0, 'lowerAbd', 'right side')
  set(0, 'peak', 6)
  set(1, 'headLocation', 'both temples')
  set(1, 'peak', 10)
  set(1, 'rapidPeak', true)
  expect(view(0).read('peak')).toMatchObject({ value: 6 })
  expect(view(1).read('peak')).toMatchObject({ value: 10 })
  expect(report()).toMatch(/22 years.*right side.*6\/10.*headache.*both temples.*10\/10/)
  expect(report()).not.toMatch(/examination|diagnosis|pregnancy|neck stiffness/)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['rapidHeadache'])
  const ar = presentAll(all(), 'ar')
  for (const [i, k] of [
    [0, 'lowerAbd'],
    [1, 'headLocation'],
  ] as const)
    expect(ar.find((l) => l.sources.includes(view(i).read(k)!.id))?.complaintId).toBe(
      all().episodes[i].c.id,
    )
  set(0, 'abdLocation', 'upper')
  expect(report()).not.toContain('right side')
  expect(view(0).gaps.some((q) => q.key === 'upperAbd')).toBe(true)
  expect(report()).toContain('both temples')
})
test('all abdominal and headache alerts include only active evidence and reverse', () => {
  for (const path of ['abdomen', 'headache'] as const) {
    for (const rule of path === 'abdomen' ? abdominalAlerts : headacheAlerts)
      for (const k of keys(rule.when)) {
        const { set, all } = history(path)
        if (k === 'changedHeadache') set(0, 'previousPain', true)
        set(0, k, undefined)
        expect(all().warnings).toHaveLength(0)
        set(0, k, true)
        expect(all().warnings.map((w) => w.rule.id)).toEqual([rule.id])
        expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual([k])
        if (k === 'changedHeadache') {
          set(0, 'previousPain', false)
          set(0, 'previousPain', true)
          expect(all().warnings).toHaveLength(0)
        }
        set(0, k, false)
        expect(all().warnings).toHaveLength(0)
      }
  }
})
test('contradictory abdominal findings are withheld while the safety prompt remains available', () => {
  const { set, all, report } = history('abdomen')
  set(0, 'severeAbd', true)
  set(0, 'peak', 0)
  set(0, 'vomitBlood', true)
  set(0, 'abdVomiting', false)
  expect(all().conflicts).toHaveLength(4)
  expect(all().warnings).toHaveLength(2)
  expect(report()).not.toMatch(/severe|0\/10|vomit/)
  set(0, 'abdVomiting', true)
  set(0, 'peak', 8)
  expect(all().conflicts).toHaveLength(0)
  expect(report()).toMatch(/severe.*8\/10.*vomiting/)
})
