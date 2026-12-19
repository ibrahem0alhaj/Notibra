import { expect, test } from 'vitest'
import { suggest, transitPaths } from '../src/content/catalog'
import { questions } from '../src/content/questions'
import { referenceFor, sources } from '../src/content/sources'
import { applies } from '../src/engine/session'
import { history } from './history'

const path = 'distension'
test('Arabic and English distension histories keep unassessed changes separate from sensation', () => {
  for (const query of [
    'abdominal distention',
    'bloating',
    'swollen belly',
    'انتفاخ البطن',
    'بطني منتفخ',
  ])
    expect(suggest(query).map((p) => p.id)).toEqual([path])
  for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
    expect(referenceFor(q, path) in sources, q.key).toBe(true)
    expect(q.prompt.en, q.key).toContain('?')
    expect(q.prompt.ar, q.key).toContain('؟')
  }
  const { set, write, view, all, text } = history(path)
  expect(all().items.some((i) => i.q.key === 'abdominalSwelling')).toBe(false)
  const baseline = all().total
  for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
    write('visibleNow', { status })
    write('feltBloat', { status })
    const explore = status === 'unsure' || status === 'unknown'
    expect(all().total).toBe(baseline + (explore ? 2 : 0))
    const safety = view().safety.map((q) => q.key)
    expect(safety).toContain('visibleEarlier')
    for (const key of ['visibleNow', 'feltBloat']) expect(safety.includes(key)).toBe(status !== 'na')
    expect(all().alertCount).toBe(0)
    expect(text()).toBe(
      'The patient presents with a concern about bloating or a possible change in abdominal size.',
    )
  }
  set('feltBloat', true)
  set('bloatSensation', 'tight in evenings')
  set('visibleNow', false)
  set('visibleEarlier', false)
  expect(all().alertCount).toBe(0)
  expect(text()).toContain('denies a visible increase')
  expect(text('ar')).toContain('إحساس بالامتلاء')
  expect(view().visible.some((q) => q.key === 'sizeCourse')).toBe(false)
  expect(all().safety.map((i) => i.q.key)).toContain('bloatCourse')
  set('bloatCourse', 'recurrent')
  set('bloatGaps', 'twice a week')
  expect(all().immediate).toBe(false)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['bloatingCourse'])
  set('bloatCourse', 'persistent')
  expect(text()).not.toContain('twice a week')
  expect(all().alertCount).toBe(1)
  set('bloatCourse', 'single')
  expect(all().alertCount).toBe(0)
  set('feltBloat', false)
  set('visibleEarlier', true, 0, 'collateral')
  expect(view().disputes.has('visibleEarlier')).toBe(true)
  expect(view().visible.some((q) => q.key === 'sizeCourse')).toBe(false)
  write('visibleEarlier', { status: 'unasked' })
  set('sizeCourse', 'larger after lunch', 0, 'collateral')
  expect(text()).toContain('The informant reports an earlier visible increase')
  expect(text()).not.toContain('tight in evenings')
  set('feltBloat', true)
  expect(view().read('bloatSensation')).toBeUndefined()
  expect(all().gaps.some((i) => i.q.key === 'bloatCourse')).toBe(true)
})

test('fictional surgical history is shared, sequence and meal, gas, stool and vomiting changes remain episode evidence', () => {
  const { all, set, view, text, lines } = history(path, 'vomiting', 'constipation', path)
  set('giOperation', true, 1)
  set('giOperationDetails', 'previous abdominal procedure', 2)
  expect(all().items.filter((i) => i.q.key === 'giOperationDetails')).toHaveLength(1)
  set('surgerySequence', 'years later')
  set('surgerySequence', 'earlier change', 3)
  set('bloatStart', 'last week')
  set('bloatProgress', 'gradual at first')
  set('bloatDay', 'improves overnight')
  set('mealChange', true)
  set('mealDetail', 'after lunch', 0, 'collateral')
  set('afterGas', 'no change')
  set('afterStool', 'less pressure')
  set('lastGas', 'earlier today')
  set('lastStool', 'yesterday')
  set('giVomit', true)
  set('swellingEmesis', 'vomiting later')
  set('vomitFrequency', 'once yesterday')
  set('giVomit', false, 1)
  set('giPain', true)
  set('giPainTiming', 'cramping before meals')
  set('bloatPrior', true)
  set('bloatPriorDetail', 'a shorter spell')
  const meal = view().read('mealDetail')!
  for (const lang of ['en', 'ar'] as const) {
    const line = lines(lang).find((l) => l.sources.includes(meal.id))!
    expect(line.complaintId).toBe(meal.scope)
    expect(line.text).toContain(lang === 'en' ? 'Collateral account' : 'بحسب المرافق')
    expect(line.text).toContain('after lunch')
    expect(text(lang)).toContain('less pressure')
    expect(text(lang)).toContain('vomiting later')
    expect(text(lang)).not.toMatch(
      /obstruct|dehydrat|ascites|diagnos|mass|examin|bleeding source|انسداد|استسقاء|جفاف|تشخيص|كتلة|الفحص|مصدر النزف/i,
    )
  }
  set('giOperation', false)
  set('mealChange', false)
  set('giVomit', false)
  set('bloatPrior', false)
  expect(all().alertCount).toBe(0)
  expect(text() + text('ar')).not.toMatch(
    /previous abdominal|years later|earlier change|after lunch|vomiting later|once yesterday|shorter spell/,
  )
  set('giOperation', true)
  expect(all().gaps.filter((i) => i.q.key === 'surgerySequence')).toHaveLength(2)
  expect(view(3).read('lastGas')).toBeUndefined()
})

test('current size and pain pair excludes earlier, conflicting and stale observations', () => {
  for (const symptom of transitPaths) {
    for (const i of [0, 1]) {
      const { set, write, all, text, view } = history(symptom, 'abdomen')
      const pair = () => all().warnings.find((w) => w.rule.id === 'visiblePainNow')
      set('visibleEarlier', true)
      set('abdNow', true, i)
      expect(pair()).toBeUndefined()
      set('visibleNow', true, 0, 'collateral')
      expect(pair()!.triggers.map((t) => [t.q.key, t.c.episode])).toEqual([
        ['visibleNow', 1],
        ['abdNow', i + 1],
      ])
      if (symptom === path) set('sizeAccount', 'compared with yesterday')
      set('visibleNow', false)
      expect(pair()).toBeUndefined()
      expect(all().disputedSafety.map((i) => i.q.key)).toContain('visibleNow')
      expect(text() + text('ar')).not.toMatch(
        /compared with yesterday|a visible increase in abdominal size now|زيادة ظاهرة في حجم البطن الآن/,
      )
      expect(view().read('sizeAccount')).toBeUndefined()
      write('visibleNow', { status: 'unasked' }, 0, 'collateral')
      expect(all().warnings.map((w) => w.rule.id)).toEqual(['bowelSwelling'])
      set('visibleEarlier', false)
      expect(all().alertCount).toBe(0)
    }
  }
})

test('reported danger is independent of a denied change in size and conflicting negatives cannot create a factual statement', () => {
  const { set, all, text } = history(path)
  set('visibleNow', false)
  set('feltBloat', false)
  for (const [id, keys] of Object.entries({
    suddenBellyPain: ['suddenBellyPain'],
    distensionChange: ['noUrineNow', 'reportedLump'],
    bowelPain: ['constantBellyPain', 'severeAbd'],
    bowelIllness: ['giVomit', 'giFever'],
    passageFailure: ['noGasNow', 'noStoolNow'],
    giBreathing: ['giBreathing'],
    giAlertness: ['giAlertness'],
    stoolVomitConcern: ['haemNow', 'haemEarlier'],
    rectalEmergency: ['rectalHeavy'],
    darkStool: ['blackNow'],
  })) {
    for (const k of keys) {
      set(k, true)
      expect(
        all().warnings.map((w) => w.rule.id),
        k,
      ).toEqual([id])
      expect(all().immediate).toBe(true)
      set(k, false)
      expect(all().alertCount).toBe(0)
    }
  }
  set('suddenBellyPain', true)
  set('giPain', false)
  set('noUrineNow', true)
  set('lessUrine', false)
  expect(
    all()
      .conflicts.map((i) => i.q.key)
      .sort(),
  ).toEqual(['giPain', 'lessUrine', 'noUrineNow', 'suddenBellyPain'])
  expect(
    all()
      .warnings.map((w) => w.rule.id)
      .sort(),
  ).toEqual(['distensionChange', 'suddenBellyPain'])
  expect(text() + text('ar')).not.toMatch(/sudden severe abdominal|urine|مفاجئ|البول/i)
  set('noUrineNow', false)
  set('suddenBellyPain', false)
  expect(all().conflicts).toEqual([])
  expect(all().alertCount).toBe(0)
})

test('bloating overlap needs same-episode evidence, without turning it into chronology', () => {
  for (const k of ['giPain', 'abdNow', 'giLoose', 'difficultStool']) {
    const { set, all, write } = history(path, path)
    set('feltBloat', true)
    set(k, true, 1)
    expect(all().alertCount).toBe(0)
    set(k, true)
    expect(all().warnings[0].rule.id).toBe('bloatingOverlap')
    expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['feltBloat', k])
    write('feltBloat', { status: 'unsure' })
    expect(all().alertCount).toBe(0)
  }
})
