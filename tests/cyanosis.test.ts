import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey, questions } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { applies, record, resolve } from '../src/engine/session'
import { answered, history } from './history'

test('bilingual colour concerns, visibility and uncertainty never assign a diagnosis or oxygen status', () => {
  for (const term of [
    'cyanosis',
    'gray lips',
    'blue fingers',
    'ازرقاق الشفتين',
    'شفايفي صارت زرقا',
    'زُرقة',
  ])
    expect(suggest(term).map((p) => p.id)).toEqual(['cyanosis'])
  for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, 'cyanosis'))) {
    expect(referenceFor(q, 'cyanosis')).not.toBe('practice')
    expect(q.prompt.en).toContain('?')
    expect(q.prompt.ar).toContain('؟')
  }
  const { all, write, text, lines, set } = history('cyanosis')
  expect(all().queue[0].q.key).toBe('blueNow')
  expect(lines()).toHaveLength(1)
  expect(text()).toContain('possible colour change')
  expect(text('ar')).toContain('احتمال تغيّر اللون')
  set('colourUsual', 'lighter at the edges')
  set('colourConfidence', 'difficult')
  set('colourLimits', 'dim room')
  set('colourVisibility', 'only on palms')
  set('colourDescription', 'maybe blue lips with chest pain')
  for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
    write('blueNow', { status })
    expect(all().safety.some((x) => x.q.key === 'blueNow')).toBe(status !== 'na')
    expect(all().warnings).toEqual([])
    expect(text()).not.toMatch(/denies|cyanosis|oxygen|hypox|diagnos|normal|SpO2|reassur/i)
    expect(text('ar')).not.toMatch(/لا يوجد|نُفي|أُبلغ|زرقة|أكسجين|تشخيص|طبيعي/)
  }
  expect(text()).toMatch(/lighter at the edges.*only on palms.*difficult.*dim room/)
  expect(text('ar')).toContain('صعبة')
  set('colourConfidence', 'unavailable')
  expect(text()).toContain('not possible')
  expect(text('ar')).not.toContain('dim room')
  set('blueNow', false)
  expect(text()).toContain('denies a blue or grey change')
  expect(all().gaps.map((i) => i.q.key)).toContain('colourAfter')
})

test('observer availability, attribution, changing denominators and nested stale accounts', () => {
  const { set, all, view, text, lines } = history('cyanosis')
  const { total, done } = all()
  set('colourObserver', 'other')
  expect(all().total).toBe(total + 1)
  set('colourWitnessAvailable', false)
  expect(() => set('colourWitness', 'unavailable')).toThrow('Inactive')
  set('colourWitnessAvailable', true)
  expect(all().total).toBe(total + 2)
  expect(all().done).toBe(done + 2)
  expect(() => set('colourWitness', 'indirect', 0, 'patient')).toThrow('Witness account required')
  set('colourWitness', 'possibly grey at dusk')
  const a = view().read('colourWitness')!
  expect(a.source).toBe('collateral')
  expect(all().done).toBe(done + 3)
  for (const lang of ['en', 'ar'] as const) {
    const line = lines(lang).find((l) => l.sources.includes(a.id))!
    expect(line.text).toContain(lang === 'en' ? 'Collateral account' : 'بحسب المرافق')
    expect(line.text).toContain('possibly grey at dusk')
    expect(line.complaintId).toBe(a.scope)
  }
  set('colourObserver', 'both')
  expect(view().read('colourWitnessAvailable')).toBeUndefined()
  expect(all().done).toBe(done + 1)
  set('colourWitnessAvailable', true)
  expect(view().read('colourWitness')).toBeUndefined()
  expect(all().gaps.map((i) => i.q.key)).toContain('colourWitness')
  set('colourObserver', 'self')
  expect(all().total).toBe(total)
  expect(all().stale.map((i) => i.q.key)).toEqual(['colourWitnessAvailable', 'colourWitness'])
  expect(text() + text('ar')).not.toContain('dusk')
})

test('shared cardiopulmonary history and medicines appear once, timed changes stay with their own episode', () => {
  const { all, set, view, lines, text } = history(
    'cyanosis',
    'cyanosis',
    'dyspnoea',
    'claudication',
    'chest',
  )
  set('meds', 'fictional tablet', 2)
  set('lungDisease', true, 1)
  set('heartFailure', false, 3)
  set('smoke', false, 4)
  for (const key of ['meds', 'lungDisease', 'heartFailure', 'smoke']) {
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
    expect(view().read(key)).toBe(view(4).read(key))
    expect(lines().filter((l) => l.sources.includes(view().read(key)!.id))).toHaveLength(1)
  }
  set('colourMedicine', true)
  set('colourMedicineTime', 'changed yesterday')
  set('colourCourse', 'recurrent')
  set('colourSpells', 'twice at dawn')
  set('colourCold', true, 1)
  set('colourColdCourse', 'after swimming', 1)
  set('colourDistal', true, 1)
  set('colourSide', 'both', 1)
  set('colourSymmetry', 'left first', 1)
  set('colourTight', false, 1)
  set('legCold', true, 3)
  expect(view(1).read('colourLimbCold')).toBeUndefined()
  expect(view(1).read('colourCourse')).toBeUndefined()
  expect(view().read('colourCold')).toBeUndefined()
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['colourSites', 'acuteLimbChange'])
  expect(text()).toContain('left first')
  set('colourDistal', false, 1)
  set('colourCourse', 'single')
  set('colourMedicine', false)
  for (const lang of ['en', 'ar'] as const) {
    expect(text(lang)).not.toMatch(/left first|twice at dawn|changed yesterday|tight item|شيء ضيّق/)
    expect(text(lang)).toContain('fictional tablet')
    expect(lines(lang).find((l) => l.text.includes('after swimming'))?.complaintId).toBe(
      all().episodes[1].c.id,
    )
  }
})

test('only explicit current pairs join, with episode and source evidence, never pallor or earlier symptoms', () => {
  const { all, view, set, write, encounter, text } = history(
    'cyanosis',
    'dyspnoea',
    'chest',
    'orthopnoea',
    'cyanosis',
  )
  const pairs = () =>
    all()
      .warnings.filter((w) => w.rule.id.startsWith('currentColour'))
      .map((w) => w.triggers.map((t) => [t.c.episode, t.q.key]))
  set('colourChange', true, 1)
  set('colourFace', true)
  set('colourChest', true)
  set('colourBreath', true)
  set('dyspNow', true, 3)
  set('now', true, 2)
  expect(pairs()).toEqual([])
  set('blueNow', true, 4, 'collateral')
  expect(pairs()).toEqual([
    [
      [5, 'blueNow'],
      [4, 'dyspNow'],
    ],
    [
      [5, 'blueNow'],
      [3, 'now'],
    ],
  ])
  set('blueNow', false, 4, 'patient')
  expect(all().disputedSafety.map((i) => i.q.key)).toContain('blueNow')
  expect(pairs()).toEqual([])
  expect(text()).not.toContain('change from usual colour now')
  const e = encounter()
  const a = view(4).accounts(byKey.get('blueNow')!)!.entries[0]
  const resolved = resolve(e, e.complaints[4], byKey.get('blueNow')!, a.id)
  const paired = overview(resolved).warnings.filter((w) => w.rule.id.startsWith('currentColour'))
  expect(paired.map((w) => w.triggers[0].answer)).toEqual([a, a])
  write('blueNow', { status: 'unasked' }, 4, 'patient')
  set('dyspNow', false, 3)
  set('now', false, 2)
  set('dyspNow', true, 4)
  set('now', true, 4)
  expect(pairs()).toEqual([
    [
      [5, 'blueNow'],
      [5, 'dyspNow'],
    ],
    [
      [5, 'blueNow'],
      [5, 'now'],
    ],
  ])
  expect(text()).not.toMatch(/emergency|caused by|both reported now|cyanosis/i)
  expect(text('ar')).not.toMatch(/طوارئ|تشخيص|أكسجين/)
})

test('disputed and contradictory reports withhold dependent detail without dismissing independent signals', () => {
  const { set, all, text, view } = history('cyanosis')
  set('blueSudden', true)
  set('blueLastUsual', 'lip at noon')
  set('colourLimbWeak', true)
  set('colourLimbDetails', 'right hand')
  set('speech', true)
  set('dyspNow', false)
  set('blueSudden', false, 0, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toContain('blueSudden')
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['colourLimbChange', 'speech'])
  expect(view().conflicts).toEqual(new Set(['blueSudden', 'speech', 'dyspNow']))
  expect(text()).not.toMatch(/lip at noon|sudden change|breathlessness/)
  expect(text('ar')).not.toMatch(/lip at noon|ضيق نفس/)
  expect(text()).toContain('right hand')
  set('colourLimbWeak', false)
  expect(text()).not.toContain('right hand')
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['speech'])
})

test('each colour warning alternative reverses and a new observation needs a new acknowledgement', () => {
  const triggers: Record<string, string[]> = {
    blueNow: ['blueNow'],
    blueSudden: ['blueSudden'],
    airwayNow: ['airwayNow'],
    colourSites: ['colourFace', 'colourDistal'],
    colourAssociated: ['colourBreath', 'colourChest', 'colourConfusion', 'colourDizzy'],
    colourLimbChange: [
      'colourLimbPain',
      'colourLimbPale',
      'colourLimbCold',
      'colourLimbNumb',
      'colourLimbWeak',
    ],
    harmfulExposure: ['harmfulExposure'],
    colourAtAltitude: ['colourAtAltitude'],
    ongoing: ['now'],
    speech: ['speech'],
    dyspRest: ['dyspRest'],
    currentChestBreath: ['dyspNow'],
    currentColourChest: ['now'],
    currentColourBreath: ['dyspNow'],
  }
  const parents: Record<string, string> = {
    colourAtAltitude: 'colourAltitude',
    dyspRest: 'dyspNow',
    currentChestBreath: 'now',
    currentColourChest: 'blueNow',
    currentColourBreath: 'blueNow',
  }
  for (const rule of pathwayAlerts.cyanosis)
    for (const key of triggers[rule.id]) {
      const { set, write, all, encounter } = history('cyanosis')
      const parent = parents[rule.id]
      if (parent) set(parent, true)
      const find = (e = encounter()) => overview(e).warnings.find((w) => w.rule.id === rule.id)
      write(key, { status: 'unsure' })
      expect(find()).toBeUndefined()
      expect(all().safety.map((i) => i.q.key)).toContain(key)
      set(key, true)
      const warning = find()!
      expect(warning.triggers.map((t) => t.q.key)).toEqual(
        rule.when.op === 'all' ? [parent, key] : [key],
      )
      const seen = acknowledge(encounter(), warning.fingerprint)
      expect(find(seen)?.seen).toBe(true)
      const changed = record(seen, seen.complaints[0], key, answered(false))
      expect(find(changed)).toBeUndefined()
      expect(find(record(changed, changed.complaints[0], key, answered(true)))?.seen).toBe(false)
    }
})

test('changing exposure removes warnings and details, leaving unrelated colour evidence active', () => {
  const { set, all, text, view } = history('cyanosis')
  set('blueNow', true)
  set('harmfulExposure', true)
  set('harmfulDetails', 'fictional fumes')
  set('colourAltitude', true)
  set('colourAscent', 'rapid climb')
  set('colourAtAltitude', true)
  expect(all().warnings).toHaveLength(3)
  set('colourAltitude', false)
  set('harmfulExposure', false)
  set('colourAltitude', true)
  expect(view().read('colourAtAltitude')).toBeUndefined()
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['blueNow'])
  expect(text() + text('ar')).not.toMatch(/rapid climb|fictional fumes|altitude sickness|poisoning|تسمم/)
})
