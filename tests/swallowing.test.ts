import { expect, test } from 'vitest'
import { suggest, swallowPaths } from '../src/content/catalog'
import { questions } from '../src/content/questions'
import { referenceFor, sources } from '../src/content/sources'
import { applies } from '../src/engine/session'
import { history } from './history'

test('bilingual swallowing searches offer choices without confirming either symptom', () => {
  for (const query of ['swallowing problem', 'مشكلة في البلع'])
    expect(suggest(query).map((p) => p.id)).toEqual(swallowPaths)
  for (const [query, path] of [
    ['food sticks', 'dysphagia'],
    ['عُسر البلع', 'dysphagia'],
    ['hurts to swallow', 'odynophagia'],
    ['يعورني إذا بلعت', 'odynophagia'],
  ]) {
    expect(suggest(query).map((p) => p.id)).toEqual([path])
  }
  for (const path of swallowPaths) {
    const { all, view, text, write } = history(path)
    for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
      expect(referenceFor(q, path) in sources, q.key).toBe(true)
      expect(q.prompt.en, q.key).toContain('?')
      expect(q.prompt.ar, q.key).toContain('؟')
    }
    const start = all().total
    for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
      write('swallowPain', { status })
      write('swallowTrouble', { status })
      const explore = ['unknown', 'unsure'].includes(status)
      expect(all().total > start).toBe(explore)
      expect(view().visible.some((q) => q.key === 'swallowPainSite')).toBe(explore)
      const safety = view().safety.map((q) => q.key)
      expect(safety).toEqual(expect.arrayContaining(['salivaBlocked', 'now', 'dyspNow']))
      for (const key of ['swallowTrouble', 'swallowPain'])
        expect(safety.includes(key)).toBe(status !== 'na')
      expect(all().alertCount).toBe(0)
      expect(text()).toMatch(/^The patient presents with a concern about [^.]+\.$/)
      expect(text('ar')).toContain('شكوى تتعلق')
    }
  }
})

test('fictional intermittent difficulty separates initiation, textures, sticking, return and weight with reversible evidence', () => {
  const { view, set, all, text, lines } = history('dysphagia', 'vomiting')
  set('swallowStart', 'gradual over six weeks')
  set('swallowTrouble', true)
  set('swallowPain', false)
  set('swallowPattern', 'intermittent')
  set('swallowGaps', 'normal between spells')
  set('swallowBegin', false)
  set('solidTrouble', true)
  set('solidDetail', 'dry bread')
  set('liquidTrouble', false)
  set('pillTrouble', true)
  set('pillDetail', 'large capsules')
  set('swallowSequence', 'tablets first')
  set('foodStuckNow', false)
  set('stuckEarlier', true)
  set('stuckSite', 'felt low in the neck', 0, 'collateral')
  set('regurgitation', true)
  set('returnDetail', 'small mouthful')
  set('giVomit', false, 1)
  set('weightLoss', true)
  set('weightLossDetail', 'about 2 kg in six weeks', 0, 'collateral')
  set('intakeLimited', true)
  set('lastIntake', 'half a bowl yesterday')
  set('swallowAdapt', 'smaller portions')
  const answer = view().read('stuckSite')!
  for (const lang of ['en', 'ar'] as const) {
    const line = lines(lang).find((l) => l.sources.includes(answer.id))!
    expect(line.complaintId).toBe(answer.scope)
    expect(line.text).toContain(lang === 'en' ? 'Collateral account' : 'بحسب المرافق')
    expect(line.text).toContain('felt low in the neck')
    expect(text(lang)).toContain('about 2 kg')
    expect(text(lang)).toContain('tablets first')
    expect(text(lang)).not.toMatch(
      /obstruct|aspirat|reflux|diagnos|malnutri|dehydrat|examined|انسداد|شفط|ارتجاع|تشخيص|سوء تغذية|جفاف|الفحص/i,
    )
  }
  expect(all().warnings.some((w) => w.rule.id === 'swallowPassage')).toBe(false)
  set('swallowPattern', 'every')
  set('stuckEarlier', false)
  set('solidTrouble', false)
  set('weightLoss', false)
  set('intakeLimited', false)
  set('regurgitation', false)
  expect(text() + text('ar')).not.toMatch(
    /normal between|felt low|dry bread|about 2 kg|smaller portions|mouthful|tablets first/,
  )
  expect(text()).toContain('large capsules')
  set('swallowPattern', 'intermittent')
  expect(view().read('swallowGaps')).toBeUndefined()
  expect(all().gaps.map((i) => i.q.key)).toContain('swallowGaps')
})

test('fictional painful swallowing without difficulty preserves zero at last swallow and a separate oral and medicine history', () => {
  const { set, view, text, all } = history('odynophagia')
  set('swallowTrouble', false)
  set('swallowPain', true)
  set('swallowPainSite', 'high in throat')
  set('swallowPainTime', 'seconds after swallowing')
  set('swallowQuality', 'stinging')
  set('swallowPeak', 6)
  set('swallowLatest', 0)
  set('painDrinks', true)
  set('painSolids', false)
  set('painTemperature', 'worse with heat')
  set('mouthChanges', true)
  set('mouthAccount', 'reported pale patches')
  set('throatLump', true)
  set('throatCourse', 'mainly late afternoon')
  set('pillUse', true)
  set('pillSequence', 'tablet before sleep')
  set('harmfulExposure', true)
  set('harmfulDetails', 'possible irritant yesterday')
  expect(text()).toContain('denies difficulty swallowing')
  expect(text()).toContain('last swallow was rated 0/10')
  expect(text('ar')).toContain('ألم عند بلع السوائل')
  expect(text() + text('ar')).not.toMatch(
    /infection|thrush|examination|diagnosis|treatment|عدوى|فطريات|فحص|تشخيص|علاج/i,
  )
  expect(() => set('swallowLatest', 11)).toThrow()
  set('swallowLatest', 7)
  expect(view().conflicts).toEqual(new Set(['swallowPeak', 'swallowLatest']))
  expect(text()).not.toMatch(/\/10/)
  set('swallowLatest', 0)
  set('swallowPeak', 0)
  expect(view().conflicts.has('swallowPain')).toBe(true)
  expect(text()).not.toContain('high in throat')
  expect(all().warnings.map((w) => w.rule.id)).toContain('swallowConcern')
  set('swallowPeak', 6)
  set('swallowPain', false)
  set('pillUse', false)
  set('harmfulExposure', false)
  expect(text() + text('ar')).not.toMatch(
    /6\/10|high in throat|seconds after|stinging|worse with heat|tablet before|irritant yesterday/,
  )
  expect(text()).toContain('reported pale patches')
  expect(all().alertCount).toBe(0)
})

test('shared history reused across episodes, timing local, disputes exclude details until reconfirmed', () => {
  const { set, write, all, view, text } = history('dysphagia', 'odynophagia', 'sputum')
  set('swallowPain', true, 1)
  set('immuneHistory', true, 1)
  set('immuneDetails', 'previous therapy')
  set('immuneTiming', 'months before')
  set('immuneTiming', 'weeks later', 1)
  set('chestInfections', true, 2)
  set('recentChestInfections', true)
  set('recentChestInfections', false, 1)
  for (const k of ['immuneHistory', 'immuneDetails', 'chestInfections'])
    expect(all().items.filter((i) => i.q.key === k)).toHaveLength(1)
  expect(all().items.filter((i) => i.q.key === 'immuneTiming')).toHaveLength(2)
  const paired = () => all().warnings.filter((w) => w.rule.id === 'swallowImmune')
  expect(paired()).toHaveLength(1)
  expect(paired()[0].triggers.map((t) => t.answer.id)).toEqual([
    view(1).read('swallowPain')!.id,
    view().read('immuneHistory')!.id,
  ])
  set('immuneHistory', false, 0, 'collateral')
  expect(paired()).toHaveLength(0)
  expect(all().disputedSafety.map((i) => i.q.key)).toContain('immuneHistory')
  expect(text() + text('ar')).not.toMatch(/previous therapy|months before|weeks later/)
  write('immuneHistory', { status: 'unasked' }, 0, 'collateral')
  expect(paired()).toHaveLength(1)
  expect(all().gaps.filter((i) => i.q.key === 'immuneTiming')).toHaveLength(2)
  set('chestInfections', false, 2)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['swallowConcern', 'swallowImmune'])
  expect(view().read('recentChestInfections')).toBeUndefined()
})

test('swallowing safety alternatives reverse individually, independent of a denied complaint', () => {
  for (const path of swallowPaths) {
    const { set, all, view, text, write } = history(path)
    set('swallowTrouble', false)
    set('swallowPain', false)
    for (const [id, keys] of Object.entries({
      swallowPassage: ['salivaBlocked', 'droolNow', 'foodStuckNow', 'noDrinksNow'],
      swallowAirwayChange: ['highBreath'],
      swallowNeuro: ['suddenSide', 'suddenFace', 'suddenSpeech'],
      swallowCourse: ['giFever', 'swallowRapid', 'intakeLimited'],
      swallowSpecific: ['solidTrouble', 'liquidTrouble', 'pillTrouble', 'swallowBegin', 'stuckEarlier'],
      swallowRespiratory: ['mealCough', 'mealChoke', 'wetVoice', 'nasalReturn'],
      intakeDanger: ['mealBreath', 'mouthPain', 'swallowLightheaded'],
      harmfulExposure: ['harmfulExposure'],
      upperChest: ['giChest'],
      upperWeight: ['weightLoss'],
      airwayNow: ['airwayNow'],
      speech: ['speech'],
      chestHeavy: ['chestHeavy'],
      ongoing: ['now'],
      haemStoolChange: ['haemRectal', 'haemBlack'],
      stoolVomitConcern: ['haemNow', 'haemEarlier'],
    })) {
      for (const k of keys) {
        set(k, true)
        expect(
          all().warnings.map((w) => w.rule.id),
          k,
        ).toEqual([id])
        expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual([k])
        expect(all().immediate).toBe(id !== 'upperWeight')
        set(k, false)
        expect(all().alertCount).toBe(0)
      }
    }
    set('noDrinksNow', true)
    expect(view().conflicts).toEqual(new Set(['noDrinksNow', 'swallowTrouble', 'liquidTrouble']))
    expect(text()).not.toMatch(/difficulty swallowing liquids|inability to swallow any liquid/)
    set('suddenSpeech', true)
    set('neuroTiming', 'sudden then settled')
    set('suddenSpeech', false, 0, 'collateral')
    expect(all().disputedSafety.map((i) => i.q.key)).toContain('suddenSpeech')
    expect(text()).not.toContain('sudden then settled')
    write('suddenSpeech', { status: 'unasked' }, 0, 'collateral')
    expect(view().read('neuroTiming')).toBeUndefined()
    set('noDrinksNow', false)
    expect(all().warnings.map((w) => w.rule.id)).toEqual(['swallowNeuro'])
    set('suddenSpeech', false)
    expect(all().alertCount).toBe(0)
  }
})

test('specific pain remains actionable when the broad answer is uncertain and needs reconfirmation after a correction', () => {
  for (const path of swallowPaths) {
    const { set, write, all, view, lines } = history(path)
    for (const key of ['painDrinks', 'painSolids', 'painSaliva']) {
      write('swallowPain', { status: 'unsure' })
      expect(all().gaps.map((i) => i.q.key)).toContain(key)
      set(key, true)
      const a = view().read(key)!
      expect(all().warnings.map((w) => w.rule.id)).toEqual(['swallowSpecific'])
      expect(all().warnings[0].triggers.map((t) => t.answer.id)).toEqual([a.id])
      for (const lang of ['en', 'ar'] as const)
        expect(lines(lang).some((line) => line.sources.includes(a.id))).toBe(true)
      set('swallowPain', false)
      expect(all().alertCount).toBe(0)
      for (const lang of ['en', 'ar'] as const)
        expect(lines(lang).some((line) => line.sources.includes(a.id))).toBe(false)
      write('swallowPain', { status: 'unknown' })
      expect(view().read(key)).toBeUndefined()
      expect(all().gaps.map((i) => i.q.key)).toContain(key)
    }
  }
})
