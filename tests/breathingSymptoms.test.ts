import { test, expect } from 'vitest'
import { suggest } from '../src/content/catalog'
import { questions, byKey } from '../src/content/questions'
import { referenceFor, pathwayAlerts } from '../src/content/sources'
import { applies, record, resolve } from '../src/engine/session'
import { acknowledge, overview } from '../src/engine/overview'
import { answered, history } from './history'

const languages = ['en', 'ar'] as const
const paths = ['wheeze', 'pleuritic'] as const
test('confirmed search selects a concern only, with bilingual prompts and referenced content', () => {
  for (const [path, terms, key] of [
    ['wheeze', ['wheezing', 'noisy breathing', 'أَزِيز', 'صدري يصفر'], 'wheezeNow'],
    [
      'pleuritic',
      ['pleuritic pain', 'hurts to breathe', 'ألم مع الشهيق', 'صدري يعورني إذا تنفست'],
      'pleuritic',
    ],
  ] as const) {
    for (const term of terms) expect(suggest(term).map((x) => x.id)).toEqual([path])
    for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
      expect(referenceFor(q, path), q.key).not.toBe('practice')
      expect(q.prompt.en, q.key).toContain('?')
      expect(q.prompt.ar, q.key).toContain('؟')
    }
    const { all, lines, text, write, set } = history(path)
    expect(text()).toContain('The presenting concern is')
    expect(text('ar')).toContain('تتعلّق الاستشارة')
    for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
      write(key, { status })
      expect(all().safety.some((i) => i.q.key === key)).toBe(status !== 'na')
      expect(
        all().items.some((i) => i.q.key === (path === 'wheeze' ? 'soundPhase' : 'inspirationDetail')),
      ).toBe(['unknown', 'unsure'].includes(status))
      for (const lang of languages) expect(lines(lang)).toHaveLength(1)
    }
    set('duration', 'fictional note about previous chest pain, wheeze and blood')
    expect(all().warnings).toEqual([])
    expect(text() + text('ar')).not.toMatch(
      /denies|diagnos|normal|emergency|لا يوجد|نُفي|أُبلغ|ينفي|تشخيص|طبيعي|طارئ/i,
    )
  }
})

test('uncertainty opens clarification, a direct witness has separate evidence and parent edits require reconfirmation', () => {
  const { all, write, set, view, lines, text } = history('wheeze')
  const { total, done } = all()
  write('wheezeNow', { status: 'unsure' })
  expect(all().total).toBe(total + 5)
  expect(all().done).toBe(done)
  set('soundCertainty', 'mixed')
  set('soundLimits', 'fan was running')
  set('soundPhase', 'unclear')
  set('noiseWitness', true)
  expect(() => set('heardSound', 'guess', 0, 'patient')).toThrow('Witness')
  set('heardSound', 'brief noise at dawn')
  expect(all().total).toBe(total + 7)
  expect(all().done).toBe(done + 5)
  expect(all().warnings).toEqual([])
  const direct = view().read('heardSound')!
  expect(direct.source).toBe('collateral')
  for (const lang of languages) {
    const line = lines(lang).find((l) => l.sources.includes(direct.id))!
    expect(line.complaintId).toBe(direct.scope)
    expect(line.text).toContain(lang === 'en' ? 'Collateral account' : 'بحسب المرافق')
    expect(line.text).toContain('«\u2068brief noise at dawn\u2069»')
    expect(text(lang)).toContain(lang === 'en' ? 'possibly a whistle' : 'احتمال وجود صفير')
    expect(text(lang)).not.toMatch(
      /whistling sound with breathing now|asthma|stridor|ربو|صرير|صفير مع التنفس حاليًا/i,
    )
  }
  set('wheezeNow', false)
  expect(all().total).toBe(total + 1)
  expect(all().done).toBe(done + 3)
  expect(text()).toContain('brief noise at dawn')
  set('noiseWitness', false)
  set('wheezeEarlier', true)
  expect(view().read('soundCertainty')).toBeUndefined()
  expect(all().gaps.map((i) => i.q.key)).toContain('soundPhase')
  set('soundCertainty', 'unclear')
  expect(view().read('soundLimits')).toBeUndefined()
  for (const lang of languages) expect(text(lang)).not.toMatch(/fan was running|brief noise at dawn/)
})

test('recurrence, exposure sequence, usual function, inhaler response and episode observations have independent scope', () => {
  const { all, set, lines, text, view } = history('wheeze', 'wheeze', 'pleuritic', 'sputum', 'cough')
  for (const key of [
    'smoke',
    'passiveSmoke',
    'exposure',
    'lungDisease',
    'familyAirways',
    'priorBreathingCare',
  ]) {
    set(key, true)
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
    expect(view(1).read(key)).toBe(view().read(key))
  }
  set('breathingCareDetail', 'prior urgent visit')
  set('respOnset', 'after a cold')
  set('wheezeEarlier', true)
  set('soundLast', 'ten minutes at dawn')
  set('soundBefore', true)
  set('soundBaseline', 'twice last winter')
  set('priorAssessment', 'previous check recalled')
  set('inhalerUse', true)
  set('inhalerChange', 'no change noticed')
  set('exerciseNoise', true)
  set('exerciseNoiseTiming', 'after running')
  set('allergenTiming', true)
  set('exposureSequence', 'just after food')
  set('airIrritant', true)
  set('airTiming', 'dust yesterday')
  set('airIrritant', false, 1)
  set('airIrritant', true, 2)
  set('airTiming', 'fumes this morning', 2)
  set('breathingBaseline', 'walked uphill')
  set('cough', true)
  set('phlegmRaised', true)
  set('phlegmLook', 'thicker today')
  set('phlegmRaised', false, 3)
  set('wheeze', true, 4)
  expect(view(1).read('cough')).toBeUndefined()
  expect(view(4).read('wheezeNow')).toBeUndefined()
  expect(all().warnings).toEqual([])
  for (const lang of languages) {
    for (const key of [
      'soundBaseline',
      'priorAssessment',
      'airTiming',
      'inhalerChange',
      'exerciseNoiseTiming',
      'phlegmLook',
      'soundLast',
      'exposureSequence',
    ]) {
      const answer = view().read(key)!
      const line = lines(lang).find((l) => l.sources.includes(answer.id))!
      expect(line.complaintId).toBe(answer.scope)
      expect(line.text).toContain(String(answer.status === 'answered' && answer.value))
    }
    expect(text(lang)).not.toMatch(
      /diagnos|pneumonia|bronchospasm|prescribed|تشخيص|التهاب رئوي|تشنج قصبي|وُصف دواء/i,
    )
  }
  for (const key of [
    'soundBefore',
    'airIrritant',
    'inhalerUse',
    'exerciseNoise',
    'allergenTiming',
    'phlegmRaised',
    'priorBreathingCare',
  ])
    set(key, false)
  for (const lang of languages) {
    expect(text(lang)).not.toMatch(
      /last winter|previous check|dust yesterday|no change noticed|after running|just after food|thicker today|prior urgent visit/,
    )
    expect(text(lang)).toMatch(/fumes this morning/)
    expect(text(lang)).toContain('walked uphill')
  }
})

test('ordinary, deep and avoided breaths do not imply dyspnoea or a cause, recurrence and position stay reversible', () => {
  const { all, set, write, text, view, lines } = history('pleuritic', 'chest')
  set('avoidBreath', true)
  set('painPhase', 'neither')
  write('pleuritic', { status: 'unsure' })
  set('inspirationDetail', 'variable with depth')
  set('course', 'intermittent')
  set('painTiming', 'two minutes after waking')
  set('position', true)
  set('painPosture', 'different when flat')
  set('painBefore', true)
  set('painComparison', 'stronger today')
  set('painPriorCare', 'recalls past imaging')
  set('chestInjury', true)
  set('injurySequence', 'after lifting')
  set('site', 'left')
  set('peak', 7)
  set('site', 'right', 1)
  set('peak', 3, 1)
  set('pleuritic', false, 1)
  expect(all().warnings).toEqual([])
  expect(view().read('breath')).toBeUndefined()
  expect(view().read('dyspNow')).toBeUndefined()
  for (const lang of languages) {
    const episode = lines(lang).filter((l) => l.complaintId === view().read('site')!.scope)
    const report = episode.map((l) => l.text).join(' ')
    expect(report).toContain(lang === 'en' ? 'shallower breaths' : 'تقليل عمق النفس')
    expect(report).toContain(lang === 'en' ? 'no worsening' : 'دون زيادة')
    expect(report).toContain(lang === 'en' ? 'left chest' : 'الجانب الأيسر')
    expect(report).not.toMatch(
      /right chest|3\/10|breathless|pleurisy|pneumonia|deep inspiration|الجانب الأيمن|ضيق نفس|الشهيق العميق|التهاب/i,
    )
    expect(episode.find((l) => l.sources.includes(view().read('peak')!.id))?.text).toContain('7')
  }
  set('pleuritic', true)
  expect(view().read('inspirationDetail')).toBeUndefined()
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['pleuritic'])
  set('inspirationDetail', 'sharp on deep breath')
  set('pleuritic', false)
  set('course', 'constant')
  set('position', false)
  set('painBefore', false)
  set('chestInjury', false)
  expect(all().warnings).toEqual([])
  for (const lang of languages)
    expect(text(lang)).not.toMatch(
      /variable with depth|sharp on deep breath|after waking|when flat|stronger today|past imaging|after lifting/,
    )
})

test('conflicting severity withholds the actual pain evidence while direct safety prompts remain', () => {
  const { set, all, view, text } = history('pleuritic')
  set('now', true)
  set('peak', 0)
  expect(view().conflicts).toEqual(new Set(['peak', 'now']))
  expect(all().warnings.map((w) => w.rule.id)).toContain('ongoing')
  expect(text() + text('ar')).not.toMatch(/ongoing chest pain|0\/10|ألم في الصدر حاليًا|0 من/)
  set('peak', 5)
  set('current', 6)
  expect(view().conflicts).toEqual(new Set(['peak', 'current']))
  set('current', 4)
  expect(text()).toMatch(/5\/10.*4\/10/)
  set('now', false)
  expect(text()).not.toContain('4/10')
  expect(all().warnings).toEqual([])
})

test('only explicit current facts join across respiratory histories, conflicts block pairs and acknowledged revisions remain in memory', () => {
  const { set, all, write, encounter, view } = history(
    'wheeze',
    'pleuritic',
    'dyspnoea',
    'cyanosis',
    'haemoptysis',
    'cough',
    'sputum',
  )
  const pairs = () => all().warnings.filter((w) => w.rule.id.startsWith('current'))
  set('wheeze', true, 5)
  set('wheeze', true, 6)
  set('wheezeEarlier', true)
  set('bloodOther', true, 4)
  set('breath', true, 1)
  set('blueNow', true, 3)
  set('dyspNow', true, 2)
  write('wheezeNow', { status: 'unsure' })
  expect(pairs().map((w) => w.rule.id)).toEqual(['currentColourBreath'])
  set('wheezeNow', true)
  set('now', true, 1)
  set('bloodNow', true, 4)
  expect(pairs()).toHaveLength(8)
  const pair = pairs().find((w) => w.rule.id === 'currentWheezeBreath')!
  expect(pair.triggers.map((t) => t.answer.id)).toEqual([
    view().read('wheezeNow')!.id,
    view(2).read('dyspNow')!.id,
  ])
  const seen = acknowledge(encounter(), pair.fingerprint)
  expect(seen.seen[0].episodes).toEqual([1, 3])
  expect(overview(seen).warnings.find((w) => w.fingerprint === pair.fingerprint)?.seen).toBe(true)
  const dispute = record(seen, seen.complaints[0], 'wheezeNow', answered(false), 'collateral')
  expect(overview(dispute).disputedSafety.map((i) => i.q.key)).toContain('wheezeNow')
  expect(overview(dispute).warnings.some((w) => w.rule.id.startsWith('currentWheeze'))).toBe(false)
  const corrected = resolve(
    dispute,
    dispute.complaints[0],
    byKey.get('wheezeNow')!,
    pair.triggers[0].answer.id,
  )
  expect(overview(corrected).warnings.find((w) => w.fingerprint === pair.fingerprint)?.seen).toBe(true)
  const reversed = record(corrected, corrected.complaints[0], 'wheezeNow', answered(false))
  expect(overview(reversed).warnings.some((w) => w.rule.id.startsWith('currentWheeze'))).toBe(false)
  expect(reversed.seen).toEqual(seen.seen)
  set('cough', false, 4)
  expect(pairs().some((w) => w.rule.id.startsWith('currentBlood'))).toBe(false)
  expect(all().warnings.some((w) => w.rule.id === 'possibleBlood')).toBe(true)
})

test('all routed warnings have reversible evidence, including each alternative and same-episode pair', () => {
  // One fixture per alternative. A colon here separates a choice key from its coded answer.
  const common = {
    respExhaustion: ['breathingTired', 'alertnessChange'],
    chestHeavy: ['chestHeavy'],
    suddenDysp: ['suddenDysp'],
    possibleBlood: ['bloodNow', 'bloodOther'],
    bleedingChange: ['bloodBeyond', 'bloodFaster'],
    bloodOverlap: ['bloodBreath', 'bloodPain', 'bloodRapid'],
    clearAirway: ['clearAirway'],
    respiratoryChange: ['coughWorse', 'breathWorse'],
    respiratoryWeight: ['weightLoss'],
    ongoing: ['now'],
    speech: ['speech'],
    dyspRest: ['dyspRest'],
    airwayNow: ['airwayNow'],
    blueNow: ['blueNow'],
    currentChestBreath: ['dyspNow'],
    currentColourBreath: ['dyspNow'],
    currentColourChest: ['now'],
    currentBloodBreath: ['dyspNow'],
    currentBloodChest: ['now'],
    currentBloodColour: ['blueNow'],
  }
  const cases = {
    wheeze: {
      ...common,
      throatWarning: ['throatChange', 'mouthSwelling'],
      chokingOnset: ['chokingOnset'],
      suddenNoise: ['soundAbrupt'],
      continuousNoise: ['soundPhase:both'],
      noiseBreath: ['noiseBreath'],
      currentWheezeBreath: ['dyspNow'],
      currentWheezeColour: ['blueNow'],
    },
    pleuritic: {
      ...common,
      painOnBreathing: ['pleuritic', 'painCough', 'painPhase:in', 'painPhase:out', 'painPhase:both'],
      acutePainPattern: ['sudden', 'painPeakOnset'],
      veryFastHeart: ['veryFastHeart'],
      oneLegChange: ['oneLegChange'],
      duration: ['prolonged'],
      spread: ['radiation'],
      associated: ['breath', 'sweat', 'nausea', 'vomit'],
      abrupt: ['quality:tear'],
      collapse: ['syncope'],
      threshold: ['lessEffort'],
    },
  }
  const prerequisites: Record<string, string[]> = {
    bleedingChange: ['bloodOther'],
    bloodOverlap: ['bloodOther'],
    dyspRest: ['dyspNow'],
    currentChestBreath: ['now'],
    currentColourBreath: ['blueNow'],
    currentColourChest: ['blueNow'],
    currentBloodBreath: ['bloodNow'],
    currentBloodChest: ['bloodNow'],
    currentBloodColour: ['bloodNow'],
    currentWheezeBreath: ['wheezeNow'],
    currentWheezeColour: ['wheezeNow'],
    continuousNoise: ['wheezeEarlier', 'soundContinuous'],
    noiseBreath: ['wheezeEarlier'],
    suddenNoise: ['wheezeEarlier'],
    abrupt: ['sudden'],
    threshold: ['exertion'],
    oneLegChange: ['legSymptoms'],
  }
  for (const path of paths) {
    expect(pathwayAlerts[path].map((r) => r.id).sort()).toEqual(Object.keys(cases[path]).sort())
    for (const [id, alternatives] of Object.entries(cases[path])) {
      for (const alternative of alternatives) {
        const [key, code] = alternative.split(':')
        const { set, write, view } = history(path)
        for (const parent of prerequisites[id] ?? []) set(parent, true)
        const warning = () => view().warnings.find((w) => w.rule.id === id)
        write(key, { status: 'unsure' })
        expect(warning(), id).toBeUndefined()
        expect(
          view().safety.map((q) => q.key),
          id,
        ).toContain(key)
        set(key, code ?? true)
        const triggers = warning()!.triggers
        expect(triggers, id).toContain(key)
        if (id.startsWith('current')) expect(triggers).toEqual([...prerequisites[id], key])
        else if (id === 'continuousNoise') expect(triggers).toEqual(['soundPhase', 'soundContinuous'])
        else if (id !== 'threshold' && id !== 'abrupt') expect(triggers).toEqual([key])
        set(key, key === 'quality' ? 'sharp' : code ? 'unclear' : false)
        expect(warning(), id).toBeUndefined()
      }
    }
  }
})

test('a parent correction removes nested warnings and report evidence without clearing unrelated airway concerns', () => {
  const { all, set, text, write } = history('wheeze')
  write('wheezeNow', { status: 'unsure' })
  set('soundPhase', 'both')
  set('soundContinuous', true)
  set('soundAbrupt', true)
  set('throatChange', true)
  expect(all().warnings.map((w) => w.rule.id)).toEqual([
    'throatWarning',
    'suddenNoise',
    'continuousNoise',
  ])
  set('wheezeNow', false)
  set('wheezeEarlier', true)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['throatWarning'])
  expect(all().stale).toHaveLength(3)
  expect(text() + text('ar')).not.toMatch(
    /every breath|breathing in and out|sudden onset|كل نفس|الشهيق والزفير|بداية مفاجئة/,
  )
})
