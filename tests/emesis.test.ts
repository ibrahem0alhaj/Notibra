import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { emesisChecks, emesisHistory, emesisSafety } from '../src/content/emesis'
import { pathwayAlerts, sources } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { history } from './history'

const paths = ['nausea', 'vomiting'] as const
test('separate bilingual concerns and ambiguous terms require confirmation', () => {
  for (const [query, id] of [
    ['غَثَيَان', 'nausea'],
    ['queasy', 'nausea'],
    ['أستفرغ', 'vomiting'],
    ['emesis', 'vomiting'],
  ])
    expect(suggest(query).map((p) => p.id)).toEqual([id])
  for (const query of ['غثيان واستفراغ', 'dry heaves', 'nausea and vomiting'])
    expect(suggest(query).map((p) => p.id)).toEqual(paths)
  for (const q of [...emesisChecks, ...emesisHistory, ...emesisSafety]) {
    expect(q.ref in sources).toBe(true)
    expect(q.review).toBe('draft')
    expect(q.prompt.en).toContain('?')
    expect(q.prompt.ar).toContain('؟')
  }
  const { all, text } = history(...paths)
  expect(all().alertCount).toBe(0)
  expect(text()).toContain('possible nausea')
  expect(text('ar')).toContain('احتمال حدوث قيء')
  expect(text() + text('ar')).not.toMatch(/reports|denies|dehydration|ينفي|نُفي|أُبلغ|جفاف/)
})
test('nausea, dry heaving, regurgitation and vomiting are independent with changing completeness', () => {
  const { set, view, all, text, lines } = history('nausea')
  const before = all()
  set('giNausea', true)
  set('nauseaPattern', 'spells')
  set('nauseaSpells', 'two short spells')
  set('nauseaFood', true)
  set('nauseaFoodDetail', 'fictional toast')
  set('dryHeaves', true)
  set('heaveTiming', 'early morning')
  set('regurgitation', true)
  set('returnDetail', 'one mouthful')
  set('giVomit', false)
  expect(all().total).toBeGreaterThan(before.total)
  expect(all().done - before.done).toBe(10)
  expect(view().visible.map((q) => q.key)).not.toContain('vomitAmount')
  expect(text()).toContain('denies vomiting during this episode')
  expect(text('ar')).toMatch(/رجوع طعام.*دون جهد/)
  expect(all().warnings).toHaveLength(0)
  set('giNausea', false)
  expect(view().stale.map((q) => q.key)).toEqual(
    expect.arrayContaining(['nauseaSpells', 'nauseaFoodDetail']),
  )
  set('giNausea', true)
  expect(view().gaps.map((q) => q.key)).toContain('nauseaPattern')
  for (const lang of ['en', 'ar'] as const) {
    expect(text(lang)).not.toMatch(/short spells|toast/)
    expect(text(lang)).toContain('early morning')
    expect(text(lang)).toContain('one mouthful')
    expect(
      lines(lang)
        .flatMap((l) => l.sources)
        .slice(1)
        .sort(),
    ).toEqual(
      view()
        .visible.flatMap((q) => view().read(q.key)?.id ?? [])
        .sort(),
    )
  }
})
test('uncertainty opens description only, changed parent never silently restores details', () => {
  const { write, set, view, text, all } = history('vomiting')
  for (const status of ['unknown', 'unsure', 'na', 'declined', 'unasked'] as const) {
    write('giVomit', { status })
    const visible = view().visible.map((q) => q.key)
    expect(visible.includes('emesisDescription')).toBe(['unknown', 'unsure'].includes(status))
    expect(visible).not.toContain('vomitFrequency')
    expect(view().gaps.some((q) => q.key === 'giVomit')).toBe(status !== 'na')
    expect(text()).not.toMatch(/reports|denies/)
  }
  set('giVomit', true)
  set('vomitFood', true)
  set('vomitMealGap', 'about three hours', 0, 'collateral')
  set('vomitAmount', 'unknown volume', 0, 'student')
  set('prolongedVomit', true)
  expect(text()).toMatch(/Collateral account.*three hours/)
  expect(text('ar')).toMatch(/بحسب توثيق الطالب.*unknown volume/)
  expect(all().immediate).toBe(false)
  expect(all().alertCount).toBe(1)
  set('giVomit', false, 0, 'collateral')
  expect(all().alertCount).toBe(0)
  expect(view().disputes.has('giVomit')).toBe(true)
  set('giVomit', true, 0, 'collateral')
  expect(view().read('vomitFood')).toBeUndefined()
  for (const lang of ['en', 'ar'] as const) expect(text(lang)).not.toMatch(/hours|volume|يومين|two days/)
})
test('operation history is shared once while food, losses, pregnancy and pain remain episode-specific', () => {
  const { set, all, view, text } = history('vomiting', 'nausea', 'abdomen', 'vomiting')
  set('giOperation', true)
  set('giOperationDetails', 'fictional prior operation', 1)
  set('giMeal', 'fictional meal')
  set('lessUrine', false)
  set('pregnancy', false, 1)
  set('abdNow', true, 2)
  set('abdVomiting', false, 2)
  set('giVomit', true)
  set('giVomit', false, 3)
  expect(all().items.filter((i) => i.q.key === 'giOperation')).toHaveLength(1)
  expect(text().match(/prior operation/g)).toHaveLength(1)
  for (const k of ['giMeal', 'lessUrine', 'pregnancy', 'abdNow']) expect(view(3).read(k)).toBeUndefined()
  expect(all().conflicts).toHaveLength(0)
  set('giOperation', false, 2)
  expect(text('ar')).not.toContain('prior operation')
  expect(all().stale.map((i) => i.q.key)).toContain('giOperationDetails')
})
test('contradictions withhold facts and descendants without cancelling independent danger', () => {
  const { set, all, view, text } = history('vomiting')
  set('giPain', false)
  set('severeAbd', true)
  set('giVomit', false)
  set('vomitAfterInjury', true)
  set('injuryCourse', 'fictional earlier fall')
  set('vomitBlood', true)
  set('greenVomit', true)
  set('giLoose', false)
  set('bloodyLoose', true)
  expect(all().warnings).toHaveLength(5)
  expect(view().conflicts.has('injuryCourse')).toBe(true)
  expect(text() + text('ar')).not.toMatch(/reports|denies|fall|أخضر|دم|ألم/)
  set('giVomit', true)
  expect(text()).toContain('earlier fall')
  set('greenVomit', false, 0, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toContain('greenVomit')
  expect(text()).not.toContain('green vomit')
})
test('every routed safety alternative reverses and evidence stays scoped to its episode', () => {
  for (const path of paths) {
    const cases: Record<string, string[]> = {
      giAlertness: ['giAlertness'],
      giBreathing: ['giBreathing'],
      greenVomit: ['greenVomit'],
      giIntake: ['cannotRetain'],
      giLoss: ['lessUrine', 'standingDizzy'],
      giChest: ['giChest'],
      giAfterInjury: ['vomitAfterInjury'],
      giNeurological: ['giHeadache', 'giStiffNeck'],
      giDuration: ['prolongedVomit'],
      giTransit: ['obstipation'],
      abdSeverity: ['severeAbd', 'abdominalSwelling'],
      harmfulExposure: ['harmfulExposure'],
      abdBleeding: ['vomitBlood', 'blackStool'],
      bloodyLoose: ['bloodyLoose'],
    }
    expect(pathwayAlerts[path].map((r) => r.id).sort()).toEqual(Object.keys(cases).sort())
    for (const [id, keys] of Object.entries(cases))
      for (const key of keys) {
        const { set, write, all, view, encounter } = history(path)
        if (key === 'prolongedVomit') set('giVomit', true)
        write(key, { status: 'unsure' })
        expect(all().warnings).toEqual([])
        expect(all().safety.map((i) => i.q.key)).toContain(key)
        set(key, true)
        const [warning] = all().warnings
        expect(warning.rule.id).toBe(id)
        expect(warning.triggers.map((t) => t.answer)).toEqual([view().read(key)])
        expect(overview(acknowledge(encounter(), warning.fingerprint)).warnings[0].seen).toBe(true)
        set(key, false)
        expect(all().warnings).toEqual([])
      }
  }
})
