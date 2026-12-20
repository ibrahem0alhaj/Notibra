import { test, expect } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { sleepChecks, sleepHistory } from '../src/content/sleepHistory'
import { pathwayAlerts, sources } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { record } from '../src/engine/session'
import { history, answered } from './history'

const paths = ['snoring', 'sleepBreathing'] as const

test('bilingual aliases require confirmation and the complaint establishes no symptom or diagnosis', () => {
  for (const [query, id] of [
    ['أَشْخَر', 'snoring'],
    ['Snore', 'snoring'],
    ['ينقطع نفسي وأنا نايم', 'sleepBreathing'],
    ['sleep apnea', 'sleepBreathing'],
  ]) {
    expect(suggest(query).map((x) => x.id)).toEqual([id])
  }
  for (const term of ['أصحى من النوم مخنوق', 'wake up breathless'])
    expect(suggest(term).map((x) => x.id)).toEqual(['orthopnoea', 'sleepBreathing'])
  for (const q of [...sleepChecks, ...sleepHistory]) {
    expect(q.ref in sources).toBe(true)
    expect(q.review).toBe('draft')
    expect(q.prompt.en).toMatch(/\?/)
    expect(q.prompt.ar).toMatch(/؟|بدون أسماء|الهوية/)
  }
  const { all, text } = history(...paths)
  expect(all().alertCount).toBe(0)
  expect(text()).toContain('possible snoring')
  expect(text('ar')).toContain('باحتمال وجود شخير')
  expect(text() + text('ar')).not.toMatch(/reports|denies|apn[o]?ea|pause|ينفي|نُفي|أُبلغ|توقف|انقطاع/)
})

test('uncertainty allows a description without inferring snoring, pauses, position or waking symptoms', () => {
  const { set, write, all, view, text } = history('snoring')
  const keys = () => view().visible.map((x) => x.key)
  for (const status of ['unknown', 'unsure'] as const) {
    write('snoreReport', { status })
    write('pauseReport', { status })
    expect(keys()).toEqual(expect.arrayContaining(['snoreSound', 'pauseDescription']))
    expect(keys()).not.toContain('snoreVolume')
    expect(keys()).not.toContain('pausePattern')
    expect(view().gaps.map((q) => q.key)).toContain('pauseReport')
  }
  set('snoreSound', 'possibly fan noise')
  set('positionEffect', 'unseen')
  set('sleepLimits', 'sleeps alone')
  set('sleepWitness', false)
  expect(keys()).not.toContain('sawPause')
  expect(text()).toContain('possibly fan noise')
  expect(text('ar')).toContain('لم تتوفر ملاحظة في الوضعيتين')
  expect(text() + text('ar')).not.toMatch(/pause|waking|توقّف|الاستيقاظ/)
  expect(all().warnings).toEqual([])
  set('snoreReport', true)
  expect(text()).not.toContain('fan noise')
  set('snoreDisruption', true)
  set('snoreImpact', 'fictional room change')
  set('snoreContinuity', 'intermittent')
  expect(text('ar')).toContain('متقطع')
  set('snoreReport', false)
  expect(text()).not.toMatch(/fictional room|intermittent/)
  set('snoreReport', true)
  expect(view().gaps.map((q) => q.key)).toContain('snoreDisruption')
  expect(keys()).not.toContain('snoreImpact')
  expect(view().read('snoreContinuity')).toBeUndefined()
})

test('direct and relayed accounts stay separate and correction retracts only dependent evidence', () => {
  const { set, view, all, lines, text, encounter } = history('sleepBreathing')
  set('snoreReport', false)
  set('pauseReport', false)
  set('sleepWitness', true)
  expect(() => set('sawPause', true, 0, 'patient')).toThrow(/Witness/)
  set('sawPause', true)
  set('pauseSequence', 'Fictional brief silence')
  set('sawChoking', false)
  set('observedRecovery', 'Fictional resumed sound')
  const witness = view().read('sawPause')!
  expect(witness.source).toBe('collateral')
  expect(all().immediate).toBe(false)
  expect(all().warnings[0].triggers.map((t) => t.answer)).toEqual([witness])
  for (const lang of ['en', 'ar'] as const) {
    const line = lines(lang).find((l) => l.sources.includes(witness.id))!
    expect(line.text).toContain(lang === 'ar' ? 'يذكر المرافق' : 'The informant reports')
    expect(line.templateVersion).toBe('31')
    expect(line.sources).toEqual([witness.id])
    expect(text(lang)).toContain('Fictional brief silence')
  }
  set('pauseReport', true)
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['pauseReport', 'sawPause'])
  const seen = acknowledge(encounter(), all().warnings[0].fingerprint)
  const edit = record(seen, seen.complaints[0], 'sleepWitness', answered(false))
  expect(overview(edit).warnings[0].seen).toBe(false)
  expect(edit.seen).toHaveLength(1)
  set('sleepWitness', false)
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['pauseReport'])
  expect(text() + text('ar')).not.toMatch(/Fictional|informant reports|يذكر المرافق/)
  set('sleepWitness', true)
  expect(view().read('sawPause')).toBeUndefined()
  expect(view().gaps.map((q) => q.key)).toContain('sawPause')
  set('sawPause', true)
  expect(view().read('pauseSequence')).toBeUndefined()
})

test('shared history appears once while baseline, position and daytime function stay episode specific', () => {
  const { set, view, write, all, text, lines } = history(...paths, 'orthopnoea', 'dyspnoea')
  for (const key of [
    'sleepApnoea',
    'heartFailure',
    'hypertension',
    'knownRhythm',
    'lungDisease',
    'smoke',
    'sleepStudy',
    'vigilanceWork',
    'sleepSedative',
  ])
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
  set('sleepStudy', true)
  set('studyAccount', 'Fictional recall only', 1)
  set('sleepSedative', true)
  set('sleepSedativeTiming', 'Fictional bedtime', 1)
  set('heartFailure', false, 2)
  set('sleepBaseline', 'quiet winter')
  set('sleepBaseline', 'noisy summer', 1)
  set('positionEffect', 'back')
  set('positionEffect', 'other', 1)
  set('otherPosition', 'upright', 1)
  set('flat', true, 2)
  set('pillows', 0, 2)
  set('wake', true, 3)
  set('wakeRelief', true, 3)
  set('wakeRecovery', 'a while', 3)
  set('sleepyDay', false)
  set('dayFatigue', true)
  set('dayImpact', 'Fictional reduced study time')
  set('dozing', false)
  set('morningHeadache', true, 1)
  set('morningDry', false, 1)
  expect(view(1).read('dayImpact')).toBeUndefined()
  expect(view(1).read('wake')).toBeUndefined()
  expect(view(1).read('flat')).toBeUndefined()
  expect(all().warnings).toEqual([])
  for (const lang of ['en', 'ar'] as const) {
    expect(text(lang).match(/Fictional recall only/g)).toHaveLength(1)
    expect(text(lang)).toContain('Fictional bedtime')
    expect(text(lang)).toContain('0')
    expect(text(lang)).toContain(lang === 'ar' ? 'تعب نهاري' : 'daytime fatigue')
    expect(text(lang)).toContain(lang === 'ar' ? 'صداع عند الاستيقاظ' : 'headache on waking')
    expect(text(lang)).not.toMatch(
      /AHI|OSA|apn[o]?ea|score|diagnos|examin|CPAP|oxygen|emergency|normal|انقطاع النفس|أكسجين|فحص|تشخيص|درجة الخطورة|طوارئ/i,
    )
    expect(lines(lang).find((l) => l.text.includes('noisy summer'))?.sources).toEqual([
      view(1).read('sleepBaseline')!.id,
    ])
  }
  write('sleepStudy', { status: 'declined' })
  set('sleepSedative', false)
  set('dayFatigue', false)
  expect(text() + text('ar')).not.toContain('Fictional')
  expect(all().stale.map((i) => i.q.key)).toEqual(
    expect.arrayContaining(['studyAccount', 'sleepSedativeTiming', 'dayImpact']),
  )
})

test('sleep history alone cannot complete a current cardiovascular or respiratory pair', () => {
  const { set, all, view, text } = history('sleepBreathing', 'chest', 'wheeze', 'cyanosis', 'oedema')
  const pairs = () => all().warnings.filter((w) => w.rule.id.startsWith('current'))
  set('nightChest', true)
  set('wake', true)
  set('wheeze', true)
  set('swelling', true)
  set('pauseReport', true)
  set('dyspNow', true)
  expect(pairs()).toEqual([])
  for (const [key, i] of [
    ['now', 1],
    ['wheezeNow', 2],
    ['blueNow', 3],
    ['oedemaNow', 4],
  ] as const) {
    set(key, true, i)
    expect(
      pairs().some(
        (w) =>
          w.triggers.some((t) => t.answer.id === view(i).read(key)?.id) &&
          w.triggers.some((t) => t.answer.id === view().read('dyspNow')?.id),
      ),
    ).toBe(true)
  }
  set('dyspNow', false, 0, 'collateral')
  expect(pairs().every((w) => !w.triggers.some((t) => t.q.key === 'dyspNow'))).toBe(true)
  expect(all().disputedSafety.map((i) => i.q.key)).toContain('dyspNow')
  expect(text() + text('ar')).not.toMatch(/current breathlessness|ضيق نفس حاليًا/)
})

test('current danger requires an observer and takes priority over an earlier event across episodes', () => {
  const { set, all, text } = history(...paths)
  set('unsafeSleepiness', true)
  expect(all().immediate).toBe(false)
  expect(() => set('unresponsiveNow', true, 1, 'patient')).toThrow(/Observer/)
  set('unresponsiveNow', true, 1)
  expect(all().immediate).toBe(true)
  expect(all().warnings[0].rule.id).toBe('sleepEmergency')
  expect(text()).toContain('The student records current unresponsiveness')
  set('breathingStoppedNow', true, 1, 'collateral')
  set('unresponsiveNow', false, 1)
  expect(all().warnings[0].triggers.map((t) => t.answer.source)).toEqual(['collateral'])
  set('breathingStoppedNow', false, 1, 'collateral')
  expect(all().immediate).toBe(false)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['sleepSafety'])
})

test('every sleep warning route reverses on correction and requires its own active evidence', () => {
  const common: Record<string, string[][]> = {
    sleepEmergency: [['unresponsiveNow'], ['breathingStoppedNow']],
    constantSnoring: [['snoreReport', 'snoreVolume', 'snoreContinuity']],
    sleepEvents: [['pauseReport'], ['sleepWitness', 'sawPause'], ['sleepWitness', 'sawChoking']],
    sleepSafety: [['unsafeSleepiness'], ['drivingIncident']],
    respExhaustion: [['breathingTired'], ['alertnessChange']],
    chestHeavy: [['chestHeavy']],
    suddenDysp: [['suddenDysp']],
    ongoing: [['now']],
    speech: [['speech']],
    dyspRest: [['dyspNow', 'dyspRest']],
    currentChestBreath: [['now', 'dyspNow']],
    airwayNow: [['airwayNow']],
    blueNow: [['blueNow']],
    currentColourBreath: [['blueNow', 'dyspNow']],
    currentColourChest: [['blueNow', 'now']],
    flatChange: [['flat', 'flatWorse']],
    wakeGasping: [['wake', 'wakeGasping']],
  }
  for (const path of paths) {
    const cases =
      path === 'snoring'
        ? common
        : { ...common, nightChest: [['nightChest']], wakingChoke: [['wakingChoke']] }
    expect(pathwayAlerts[path].map((r) => r.id).sort()).toEqual(Object.keys(cases).sort())
    for (const [id, scenarios] of Object.entries(cases))
      for (const inputs of scenarios) {
        const { all, set, write, view } = history(path)
        const warning = () => all().warnings.find((w) => w.rule.id === id)
        const key = inputs.at(-1)!
        for (const parent of inputs.slice(0, -1))
          set(parent, parent === 'snoreVolume' ? 'veryLoud' : true)
        write(key, { status: 'unsure' })
        expect(warning(), id).toBeUndefined()
        expect(view().safety).toContain(byKey.get(key))
        set(key, key === 'snoreContinuity' ? 'constant' : true)
        expect(
          warning()?.triggers.map((t) => t.q.key),
          id,
        ).toEqual(
          inputs.filter(
            (k) =>
              k !== 'sleepWitness' &&
              k !== 'snoreReport' &&
              (k !== 'dyspNow' || id.startsWith('current')),
          ),
        )
        set(key, key === 'snoreContinuity' ? 'intermittent' : false)
        expect(warning(), id).toBeUndefined()
      }
  }
})

test('each dedicated gate is reachable and completeness follows active answers in both histories', () => {
  for (const path of paths) {
    const { all, set, view, lines } = history(path)
    const scoped = sleepHistory.filter(
      (q) => q.scope === 'encounter' || q.symptom === path || q.also?.includes(path),
    )
    for (const q of scoped) {
      expect(view().visible, q.key).toContain(q)
      const field = q.field
      const value =
        field.type === 'binary'
          ? true
          : field.type === 'choice'
            ? q.key === 'positionEffect'
              ? 'other'
              : Object.keys(field.options)[0]
            : 'Fictional ' + q.key
      set(q.key, value)
    }
    expect(all().done).toBe(scoped.length + 1)
    expect(all().total - all().gaps.length).toBe(all().done)
    for (const lang of ['ar', 'en'] as const) {
      const ids = lines(lang).flatMap((l) => l.sources)
      for (const q of scoped) expect(ids, q.key).toContain(view().read(q.key)?.id)
    }
  }
})

test('disputed pause report remains visible for review without becoming an emergency or confirmed fact', () => {
  const { set, all, text } = history('snoring')
  set('pauseReport', true)
  set('pausePattern', 'Fictional nights')
  set('pauseReport', false, 0, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toEqual(['pauseReport'])
  expect(all().warnings).toHaveLength(0)
  expect(all().immediate).toBe(false)
  expect(text() + text('ar')).not.toMatch(/Fictional nights|pause|توقّفات/)
  set('dyspNow', true)
  set('dyspNow', false, 0, 'collateral')
  expect(all().immediate).toBe(true)
})

test('volume and continuity need explicit matching observations in one episode', () => {
  const { set, all, text, write } = history(...paths)
  for (const i of [0, 1]) set('snoreReport', true, i)
  set('snoreVolume', 'veryLoud')
  set('snoreContinuity', 'constant', 1)
  expect(all().alertCount).toBe(0)
  set('snoreVolume', 'loud', 1)
  expect(all().alertCount).toBe(0)
  set('snoreVolume', 'veryLoud', 1)
  expect(all().warnings[0].rule.id).toBe('constantSnoring')
  expect(all().immediate).toBe(false)
  expect(text('ar')).toContain('مرتفع جدًا')
  write('snoreVolume', { status: 'unsure' }, 1)
  expect(all().alertCount).toBe(0)
  set('snoreContinuity', 'constant')
  expect(all().alertCount).toBe(1)
  set('snoreReport', false)
  set('snoreReport', true)
  expect(all().alertCount).toBe(0)
  expect(text() + text('ar')).not.toMatch(/very loud|مرتفع جدًا/)
})
