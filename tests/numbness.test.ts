import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { reasoning } from '../src/engine/reasoning'
import { history } from './history'

const path = 'numbness'
test('tingling and sensory loss are separate reports in either language', () => {
  for (const term of [
    'numb feet',
    'sensory loss',
    'tingling',
    'pins and needles',
    'خدر',
    'تنميل',
    'يدي تنمل',
    'فقدان الاحساس',
  ])
    expect(suggest(term).map((x) => x.id)).toContain(path)
  const { all, view, set, write, text } = history(path)
  expect(text()).toContain('possible sensory change')
  expect(text('ar')).toContain('احتمال تغيّر الإحساس')
  expect(all().warnings).toEqual([])
  for (const status of ['unknown', 'unsure', 'unasked', 'na', 'declined'] as const) {
    write('senseLoss', { status })
    expect(view().visible.map((q) => q.key)).not.toContain('sensorySite')
    expect(view().safety.some((q) => q.key === 'senseLoss')).toBe(status !== 'na')
    expect(text()).not.toMatch(/reports|denies/)
    expect(reasoning(all(), 'ar')[0].comparisons).toEqual([])
  }
  set('senseLoss', false)
  set('sensoryTingle', true)
  set('tinglingSite', 'fingers after waking')
  expect(text()).toContain('tingling during this episode')
  expect(text('ar')).toContain('بالوخز')
  expect(text()).toContain('fingers after waking')
  expect(view().conflicts.size).toBe(0)
  expect(all().warnings).toEqual([])
  set('sensoryTingle', false)
  set('sensoryTingle', true)
  expect(text()).not.toContain('fingers after waking')
})

test('distal distribution, temperature and local compression have distinct dependencies', () => {
  const { set, view, all, text } = history(path, path)
  set('senseLoss', true)
  set('sensorySite', 'tips of toes')
  set('sensorySide', 'bilateral')
  set('sensoryExtent', 'partial')
  set('feetFirst', true)
  set('feetSpread', 'later reached ankles')
  set('sensoryHeat', false)
  set('sensoryPressure', true)
  set('pressureDetail', 'tight boots')
  set('diabetes', true)
  set('sensoryBurn', false)
  const card = reasoning(all(), 'ar')[0].comparisons[0]
  expect(card.id).toBe('sensoryPattern')
  for (const key of ['feetSpread', 'sensoryExtent', 'sensoryBurn', 'diabetes'])
    expect(card.context).toContain(view().read(key)!.id)
  expect(card.gaps.map((i) => i.q.key)).toContain('neuroCourse')
  expect(text('ar')).toMatch(/جانبي الجسم/)
  expect(text()).toMatch(/partial loss/)
  expect(view(1).read('sensorySite')).toBeUndefined()
  set('senseLoss', false)
  set('senseLoss', true)
  for (const key of [
    'sensorySide',
    'sensorySite',
    'sensoryExtent',
    'feetFirst',
    'feetSpread',
    'sensoryHeat',
  ])
    expect(view().stale.map((q) => q.key)).toContain(key)
  expect(text()).not.toMatch(/ankles|tips of toes|partial loss/)
  expect(text()).toContain('tight boots')
  set('sensoryPressure', false)
  set('feetFirst', true)
  expect(view().gaps.map((q) => q.key)).toContain('feetSpread')
  expect(text()).not.toContain('tight boots')
})

test('reused medical history and medicine use are shared, timing and response remain episode evidence', () => {
  const { set, view, all, text } = history(path, 'neurologicalWeakness', 'seizure', 'muscleWeakness')
  set('brainHistory', true, 2)
  set('brainHistoryDetail', 'remote head injury')
  set('antithrombotic', true)
  set('bloodMedicineTiming', 'last evening', 0)
  set('bloodMedicineTiming', 'this morning', 1)
  set('muscleLoss', true, 1)
  set('weakWalking', true, 1)
  set('weakWalkingChange', 'now needs help', 1)
  set('weakLids', true, 1)
  set('weakVision', 'later in the day', 1)
  for (const key of ['brainHistory', 'brainHistoryDetail', 'antithrombotic']) {
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
    expect(view().read(key)).toBe(view(1).read(key))
  }
  expect(view(2).read('brainHistoryDetail')).toBe(view().read('brainHistoryDetail'))
  expect(view(3).read('weakWalking')).toBeUndefined()
  expect(view().visible.map((q) => q.key)).not.toContain('weakWalking')
  expect(view(1).read('bloodMedicineTiming')!.id).not.toBe(view().read('bloodMedicineTiming')!.id)
  set('antithrombotic', false, 1)
  set('antithrombotic', true)
  expect(all().gaps.filter((i) => i.q.key === 'bloodMedicineTiming')).toHaveLength(2)
  expect(text()).not.toMatch(/last evening|this morning/)
  set('weakLids', false, 1)
  set('muscleLoss', false, 1)
  set('brainHistory', false, 2)
  expect(text()).not.toMatch(/later in the day|now needs help|remote head injury/)
})

test('sensory disagreements retain independent safety signals without inventing either component', () => {
  for (const key of ['numbSudden', 'numbRapid', 'backSaddle', 'neuroFocal', 'neuroWake']) {
    const { set, all, view, text } = history(path)
    set(key, true)
    set('senseLoss', false)
    const combined = key === 'neuroFocal' || key === 'neuroWake'
    expect(view().conflicts.has(key)).toBe(!combined)
    set('muscleLoss', false)
    expect(view().conflicts.has(key)).toBe(true)
    expect(all().warnings[0].triggers[0].answer.key).toBe(key)
    expect(text()).not.toMatch(/sudden loss|one side|on waking|saddle area|spreading numbness/)
    set(key, false)
    expect(view().conflicts.size).toBe(0)
    expect(all().warnings).toEqual([])
  }
})
