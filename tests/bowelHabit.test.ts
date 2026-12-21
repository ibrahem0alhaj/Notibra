import { expect, test } from 'vitest'
import { habitPaths, suggest } from '../src/content/catalog'
import { byKey, questions } from '../src/content/questions'
import { referenceFor, sources } from '../src/content/sources'
import { applies, accepts } from '../src/engine/session'
import { history } from './history'

test('bilingual bowel searches are tentative, including an ambiguous alternating history', () => {
  for (const query of ['hard stools', 'إمساك', 'صعوبة التبرز'])
    expect(suggest(query).map((p) => p.id)).toEqual(['constipation'])
  for (const query of ['change in bowel habits', 'تغيّر عادات التبرّز', 'تسرب البراز'])
    expect(suggest(query).map((p) => p.id)).toEqual(['bowelHabit'])
  for (const query of ['alternating constipation and diarrhoea', 'إمساك وإسهال بالتناوب'])
    expect(suggest(query).map((p) => p.id)).toEqual(['diarrhoea', ...habitPaths])
  for (const path of habitPaths) {
    for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
      expect(referenceFor(q, path) in sources, q.key).toBe(true)
      expect(q.prompt.en, q.key).toContain('?')
      expect(q.prompt.ar, q.key).toContain('؟')
    }
    const { all, text, write } = history(path)
    for (const status of ['unasked', 'unknown', 'unsure', 'declined', 'na'] as const) {
      write('noGasNow', { status })
      write('noStoolNow', { status })
      const safety = all().safety.map((i) => i.q.key)
      for (const key of ['noGasNow', 'noStoolNow']) expect(safety.includes(key)).toBe(status !== 'na')
      expect(all().alertCount).toBe(0)
      expect(text()).toMatch(/presenting concern is (a )?possible/)
      expect(text('ar')).toContain('احتمال')
      expect(text() + text('ar')).not.toMatch(/denies|inability|تعذّر|لا يوجد|نُفي|أُبلغ/)
    }
  }
})

test('fictional constipation separates effort, zero in the last week, last passage, baseline and attributed treatment history', () => {
  const { all, set, view, text, lines } = history('constipation')
  for (const bad of [-1, 1.3, 1401, '2']) expect(accepts(byKey.get('stoolsWeek')!, bad)).toBe(false)
  set('usualFrequency', 'every other day')
  set('usualForm', 'soft')
  set('looseOnset', 'gradual over three weeks')
  set('lastStool', 'last week')
  set('lastGas', 'this morning')
  set('stoolsWeek', 0)
  set('bowelForm', 'hard')
  set('noGasNow', false)
  set('incompleteEmptying', true)
  set('emptyingDetail', 'several trips')
  const total = all().total
  set('strain', true)
  expect(all().total).toBe(total + 1)
  expect(all().queue.some((i) => i.q.key === 'strainDetail')).toBe(true)
  set('strainDetail', '10 minutes')
  set('unsuccessfulAttempts', true)
  set('attemptPattern', 'yesterday')
  set('painPassing', true)
  set('passingDetail', 'burning for a minute')
  set('usualDrinks', 'water with meals')
  set('fluidIntake', 'less than usual')
  set('fibreDiet', 'fewer vegetables')
  set('activityRoutine', 'longer shifts')
  set('looseImpact', 'missed work')
  set('emptyingAids', true)
  set('aidResponse', 'one prior attempt', 0, 'collateral')
  expect(all().conflicts).toEqual([])
  expect(all().alertCount).toBe(0)
  expect(text()).toContain('was 0.')
  for (const lang of ['en', 'ar'] as const) {
    const line = lines(lang).find((l) => l.sources.includes(view().read('aidResponse')!.id))!
    expect(line.text).toContain(lang === 'ar' ? 'بحسب المرافق' : 'Collateral account')
    expect(line.complaintId).toBe(view().read('aidResponse')!.scope)
    expect(line.templateVersion).toBe('34')
    expect(
      lines(lang)
        .flatMap((l) => l.sources)
        .slice(1)
        .sort(),
    ).toEqual(
      all()
        .items.flatMap((i) => i.view.read(i.q.key)?.id ?? [])
        .sort(),
    )
    expect(text(lang)).not.toMatch(
      /obstruct|hydrat|diagnos|examin|impaction|normal|تشخيص|انسداد|جفاف|فحص|انحشار/i,
    )
  }
  for (const key of [
    'strain',
    'incompleteEmptying',
    'emptyingAids',
    'painPassing',
    'unsuccessfulAttempts',
  ])
    set(key, false)
  expect(text() + text('ar')).not.toMatch(/minutes|trips|prior attempt|burning|yesterday/)
  set('strain', true)
  expect(all().gaps.map((i) => i.q.key)).toContain('strainDetail')
  expect(view().read('strainDetail')).toBeUndefined()
})

test('intermittent changes, alternating form and private details stay tied to their own evidence', () => {
  const { set, write, all, text, view } = history('bowelHabit')
  set('habitCourse', 'intermittent')
  set('habitGaps', 'two weeks apart')
  set('bowelForm', 'mixed')
  set('formDetail', 'varied on weekends')
  set('alternating', true)
  set('alternatingDetail', 'hard then loose')
  set('bowelNight', true)
  set('bowelNightDetail', 'twice at night')
  set('looseUrgency', true)
  set('rushDetail', 'very short notice')
  set('looseControl', true)
  set('leakDetail', 'small amount')
  set('stoolMucus', true)
  set('mucusDetail', 'on surface')
  set('looseWeight', 'fluctuating')
  set('weightLoss', true)
  set('weightLossDetail', 'estimated 2 kg')
  expect(all().immediate).toBe(false)
  expect(
    all()
      .warnings.map((w) => w.rule.id)
      .sort(),
  ).toEqual(['bowelWaking', 'bowelWeight', 'changedHabit'])
  expect(text('ar')).toContain('تناوب البراز')
  set('habitCourse', 'persistent')
  expect(view().read('habitGaps')).toBeUndefined()
  set('habitProgress', 'daily now')
  set('bowelForm', 'hard')
  expect(all().conflicts.map((i) => i.q.key)).toEqual(
    expect.arrayContaining(['alternating', 'alternatingDetail', 'bowelForm']),
  )
  expect(text() + text('ar')).not.toMatch(/weekends|two weeks|hard then loose|تناوب البراز/)
  set('alternating', false)
  set('habitCourse', 'ended')
  expect(text()).not.toContain('daily now')
  set('habitCourse', 'unchanged')
  set('calibreChange', true)
  set('calibreDetail', 'narrower')
  expect(text()).not.toMatch(/unchanged|narrower/)
  expect(all().warnings.some((w) => w.rule.id === 'changedHabit')).toBe(true)
  set('calibreChange', false)
  for (const key of ['bowelNight', 'looseUrgency', 'looseControl', 'weightLoss']) set(key, false)
  write('stoolMucus', { status: 'unsure' })
  expect(view().read('mucusDetail')).toBeUndefined()
  expect(text() + text('ar')).not.toMatch(/twice|short notice|small amount|on surface|estimated 2 kg/)
  expect(all().alertCount).toBe(0)
})

test('fictional overlap reuses surgical and medication history once, with separate episode dates, disputes and current blood evidence', () => {
  const { set, write, all, view, text } = history(
    'constipation',
    'bowelHabit',
    'diarrhoea',
    'melaena',
    'rectalBleeding',
    'bowelHabit',
  )
  set('giOperation', true)
  set('giOperationDetails', 'earlier surgery')
  set('meds', 'iron supplement')
  for (const k of ['meds', 'giOperation', 'giOperationDetails', 'knownIbd', 'familyBowelCancer'])
    expect(all().items.filter((i) => i.q.key === k)).toHaveLength(1)
  set('usualFrequency', 'twice weekly')
  set('usualFrequency', 'every day', 2)
  set('stoolIron', true)
  set('ironTiming', 'last month')
  set('opioidUse', true, 1)
  set('opioidTiming', 'two days ago', 1)
  set('giLoose', true, 1)
  set('giLooseCourse', 'three days', 1)
  set('looseCount', 5, 2)
  set('blackEarlier', true, 3)
  set('rectalEarlier', true, 4)
  set('abdNow', true, 1)
  expect(view(1).read('usualFrequency')).toBeUndefined()
  expect(view(5).read('giLoose')).toBeUndefined()
  expect(
    all()
      .warnings.map((w) => w.rule.id)
      .sort(),
  ).toEqual(['darkStool', 'rectalConcern'])
  set('blackNow', true, 3)
  set('rectalNow', true, 4)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(
    expect.arrayContaining(['blackPainNow', 'rectalPainNow']),
  )
  set('abdNow', false, 1, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toContain('abdNow')
  expect(
    all()
      .warnings.map((w) => w.rule.id)
      .sort(),
  ).toEqual(['darkStool', 'rectalConcern'])
  write('abdNow', { status: 'unasked' }, 1, 'collateral')
  set('giPain', false, 1)
  expect(all().conflicts.map((i) => i.q.key)).toContain('abdNow')
  expect(
    all()
      .warnings.map((w) => w.rule.id)
      .sort(),
  ).toEqual(['darkStool', 'rectalConcern'])
  set('giOperation', false, 2)
  set('stoolIron', false)
  set('opioidUse', false, 1)
  set('giLoose', false, 1)
  expect(text() + text('ar')).not.toMatch(
    /earlier surgery|last month|two days ago|three days|bleeding source|مصدر النزف/,
  )
  expect(text()).toContain('twice weekly')
  expect(text()).toContain('every day')
})

test('current pain with no passage needs two active, undisputed reports within or across episodes', () => {
  for (const k of ['noGasNow', 'noStoolNow']) {
    for (const i of [0, 1]) {
      const { set, write, all } = history('constipation', 'abdomen')
      const pair = () =>
        all().warnings.find((w) => w.rule.id === (k === 'noGasNow' ? 'gasPainNow' : 'stoolPainNow'))
      set(k, true)
      expect(pair()).toBeUndefined()
      set('abdNow', true, i)
      expect(pair()!.triggers.map((t) => [t.q.key, t.c.episode])).toEqual([
        [k, 1],
        ['abdNow', i + 1],
      ])
      set(k, false, 0, 'collateral')
      expect(pair()).toBeUndefined()
      expect(all().immediate).toBe(true)
      write(k, { status: 'unasked' }, 0, 'collateral')
      expect(pair()).toBeDefined()
      set('abdNow', false, i)
      expect(all().warnings.map((w) => w.rule.id)).toEqual(['passageFailure'])
      set(k, false)
      expect(all().alertCount).toBe(0)
    }
  }
})

test('direct bowel warning alternatives reverse independently, even when another answer conflicts', () => {
  for (const path of habitPaths) {
    const { all, set, text } = history(path)
    for (const [id, keys] of Object.entries({
      passageFailure: ['noGasNow', 'noStoolNow'],
      bowelPain: ['constantBellyPain', 'severeAbd'],
      bowelSwelling: ['visibleNow', 'visibleEarlier'],
      bowelIllness: ['giVomit', 'giFever'],
      bowelCollapse: ['haemLoss'],
      bowelWaking: ['bowelNight'],
      bowelDifficulty: ['severeDifficulty'],
      darkStool: ['blackNow', 'blackEarlier', 'tarStool', 'darkRedStool'],
      rectalConcern: ['rectalNow', 'rectalEarlier', 'rectalUnclear'],
      rectalEmergency: ['rectalHeavy', 'rectalOngoing'],
      stoolVomitConcern: ['haemNow', 'haemEarlier'],
      giAlertness: ['giAlertness'],
      giBreathing: ['giBreathing'],
      giLoss: ['lessUrine', 'standingDizzy'],
      giIntake: ['cannotRetain'],
      greenVomit: ['greenVomit'],
      bloodyLoose: ['bloodyLoose'],
      ...(path === 'constipation'
        ? { bowelBack: ['lowBackBowel'], constipationWeight: ['weightLoss'] }
        : { bowelWeight: ['weightLoss'], changedHabit: ['calibreChange'] }),
    })) {
      for (const k of keys) {
        set(k, true)
        expect(
          all().warnings.map((w) => w.rule.id),
          k,
        ).toEqual([id])
        expect(all().immediate).toBe(
          !['bowelDifficulty', 'bowelWaking', 'bowelWeight', 'changedHabit'].includes(id),
        )
        set(k, false)
        expect(all().alertCount).toBe(0)
      }
    }
    set('bloodyLoose', true)
    set('bowelForm', 'formed')
    set('giPain', false)
    set('constantBellyPain', true)
    expect(
      all()
        .warnings.map((w) => w.rule.id)
        .sort(),
    ).toEqual(['bloodyLoose', 'bowelPain'])
    expect(text() + text('ar')).not.toMatch(/blood with diarrhoea|unremitting|متواصل|دم مع الإسهال/)
    set('constantBellyPain', false)
    set('bloodyLoose', false)
    expect(all().alertCount).toBe(0)
  }
})

test('a disputed change is an unresolved safety item and its prior description needs reconfirmation', () => {
  const { set, write, all, text } = history('bowelHabit')
  set('habitCourse', 'persistent')
  set('habitProgress', 'different every morning')
  set('habitCourse', 'unchanged', 0, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toEqual(['habitCourse'])
  expect(all().warnings).toEqual([])
  expect(all().immediate).toBe(false)
  write('habitCourse', { status: 'unasked' }, 0, 'collateral')
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['changedHabit'])
  expect(all().gaps.map((i) => i.q.key)).toContain('habitProgress')
  expect(text() + text('ar')).not.toContain('different every morning')
})
