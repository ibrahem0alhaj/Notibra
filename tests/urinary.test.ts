import { expect, test } from 'vitest'
import { urinaryPaths, suggest } from '../src/content/catalog'
import { byKey, questions } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { applies, record, resolve } from '../src/engine/session'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const languages = ['en', 'ar'] as const
const factual = ['brief', 'standard', 'long'] as const

test('distinguish supplied excerpts from publisher passages and route only applicable urinary sources', () => {
  for (const id of [
    'urinaryAdvice',
    'bladderHistory',
    'dysuriaHistory',
    'dysuriaAlternatives',
  ] as const) {
    expect(sources[id].excerptReceived).toBe('2026-12-19')
    expect(sources[id].accessed).toBeUndefined()
  }
  for (const id of [
    'renalAssessment',
    'urinaryPregnancyHistory',
    'bladderPatterns',
    'retentionEmergency',
  ] as const)
    expect(sources[id].accessed).toBe('2026-12-19')
  for (const path of urinaryPaths) {
    for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
      expect(referenceFor(q, path) in sources, q.key).toBe(true)
      expect(q.prompt.ar).toMatch(/[ء-ي]/)
      expect(q.prompt.en).toMatch(/[a-z]/)
    }
    expect(referenceFor(byKey.get('giFever')!, path)).toBe('bladderHistory')
    expect(referenceFor(byKey.get('giVomit')!, path)).toBe('bladderHistory')
    expect(referenceFor(byKey.get('giNausea')!, path)).toBe('renalAssessment')
    expect(referenceFor(byKey.get('noUrineNow')!, path)).toBe('retentionEmergency')
  }
})

test('dysuria timing, possible discharge, pain ratings and stale details remain distinct', () => {
  for (const word of ['painful urination', 'dysuria', 'يحرقني البول', 'عسر التبول'])
    expect(suggest(word)[0].id).toBe('dysuria')
  const { set, write, view, all } = history('dysuria')
  expect(view().read('voidPain')).toBeUndefined()
  set('voidPain', true)
  set('voidPhase', 'end')
  set('voidPeak', 6)
  set('voidLatest', 0)
  set('voidQuality', 'fictional sting')
  set('voidModifiers', 'fictional change')
  set('voidPainPattern', 'seconds')
  set('duration', 'two days')
  write('vaginalDischarge', { status: 'declined' })
  for (const lang of languages) {
    const card = reasoning(all(), lang)[0].comparisons[0]
    expect(card.differences).toEqual([])
    expect(card.gaps.map((i) => i.q.key)).toContain('vaginalDischarge')
    for (const format of factual) {
      const lines = presentAll(all(), lang, format)
      const ids = lines.flatMap((l) => l.sources)
      for (const k of ['voidPhase', 'duration', 'voidPain', 'voidLatest'])
        expect(ids).toContain(view().read(k)!.id)
      expect(lines.map((l) => l.text).join(' ')).not.toMatch(/discharge|infection|إفرازات|عدوى/i)
    }
  }
  set('vaginalDischarge', true)
  expect(reasoning(all(), 'ar')[0].comparisons[0].differences).toEqual([
    view().read('vaginalDischarge')!.id,
  ])
  set('voidLatest', 7)
  expect(view().conflicts).toEqual(new Set(['voidLatest', 'voidPeak']))
  set('voidPeak', 0)
  expect(view().conflicts.has('voidPhase')).toBe(true)
  expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
  set('voidPain', false)
  set('voidPain', true)
  expect(all().stale).toHaveLength(6)
  expect(view().read('voidPhase')).toBeUndefined()
  expect(view().read('vaginalDischarge')).toMatchObject({ status: 'answered', value: true })
})

test('recent procedures are shared once and invalidate timing in each episode on correction', () => {
  const { set, all, view, write } = history('dysuria', 'dysuria', 'chest')
  set('urinaryProcedure', true)
  set('urinaryProcedureDetail', 'fictional scope')
  set('procedureRelation', 'before')
  set('procedureRelation', 'after', 1)
  set('kidneyDisease', false)
  set('stoneHistory', true)
  set('diabetes', false, 2)
  set('urinaryStart', '2026-04')
  write('urinaryStart', { status: 'answered', value: '٢٠٢٦-٠٣', approximate: true }, 1)
  set('duration', 'three days', 1)
  expect(all().events[1].problems.size).toBe(0)
  for (const key of [
    'urinaryProcedure',
    'urinaryProcedureDetail',
    'kidneyDisease',
    'stoneHistory',
    'diabetes',
  ]) {
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
    expect(view(1).read(key)).toEqual(view().read(key))
    expect(
      presentAll(all(), 'ar')
        .flatMap((l) => l.sources)
        .filter((id) => id === view().read(key)!.id),
    ).toHaveLength(1)
  }
  expect(view(2).read('procedureRelation')).toBeUndefined()
  const ids = [view().read('procedureRelation')!.id, view(1).read('procedureRelation')!.id]
  expect(ids[0]).not.toBe(ids[1])
  set('urinaryStart', '٢٠٢٦-٠٣', 1)
  expect(
    all()
      .events.slice(0, 2)
      .every((x) => x.problems.has('order')),
  ).toBe(true)
  set('urinaryProcedure', false, 1)
  set('urinaryProcedure', true)
  expect(all().stale.map((i) => i.q.key)).toEqual([
    'urinaryProcedureDetail',
    'procedureRelation',
    'procedureRelation',
  ])
  for (const lang of languages)
    for (const format of factual) {
      const refs = presentAll(all(), lang, format).flatMap((l) => l.sources)
      for (const id of [...ids, view().read('urinaryStart')!.id, view(1).read('urinaryStart')!.id])
        expect(refs).not.toContain(id)
    }
})

test('reversals and disputes never dismiss another episode or carry an acknowledgement forward', () => {
  const { set, all, view, encounter } = history('dysuria', 'dysuria')
  set('noUrineNow', true)
  set('lessUrine', false)
  set('flankPain', true, 1)
  expect(view().conflicts.has('noUrineNow')).toBe(true)
  const [w] = all().warnings
  expect(w.rule.id).toBe('urinaryEmergency')
  let e = acknowledge(encounter(), w.fingerprint)
  expect(overview(e).warnings[0].seen).toBe(true)
  const c = e.complaints[0]
  e = record(e, c, 'noUrineNow', { status: 'answered', value: false }, 'collateral')
  expect(overview(e).disputedSafety.map((i) => i.q.key)).toEqual(['noUrineNow'])
  expect(overview(e).warnings.map((w) => w.rule.id)).toEqual(['urinarySystemic'])
  const q = byKey.get('noUrineNow')!
  e = resolve(e, c, q, view().read('noUrineNow')!.id)
  e = record(e, c, 'noUrineNow', { status: 'answered', value: false })
  e = record(e, c, 'noUrineNow', { status: 'answered', value: true })
  expect(overview(e).disputedSafety).toHaveLength(1)
  e = resolve(e, c, q, e.facts[c.id + ':noUrineNow'].entries[0].id)
  expect(overview(e).warnings[0]).toMatchObject({ seen: false, rule: { id: 'urinaryEmergency' } })
  expect(e.seen).toHaveLength(1)
})

for (const path of urinaryPaths) {
  test(
    path + ' checks every direct and compound trigger, withholding incomplete and cross-episode pairs',
    () => {
      const cases: Record<string, string[][]> = {
        giAlertness: [['giAlertness']],
        giBreathing: [['giBreathing']],
        urinaryEmergency: [['noUrineNow'], ['severeAbd']],
        urinarySystemic: [['giFever'], ['giChills'], ['flankPain'], ['giVomit']],
        urinaryBlood: [['possibleUrineBlood']],
        urinaryOutput: [['lessUrine']],
        urinaryPregnancy: [['urinaryOngoing', 'pregnancy']],
        urinaryCatheter: ['voidPain', 'voidFrequency', 'voidUrgency'].map((k) => ['catheterDuring', k]),
      }
      // The daily-volume alternative is exercised separately in waterBalance.test.ts.
      if (path === 'urinaryFrequency') {
        cases.thirstAndUrination = [['excessThirst', 'voidFrequency']]
        cases.metabolicDanger = [['deepBreathing'], ['fruityBreath'], ['unusualSleepiness']]
        cases.metabolicDeterioration = ['rapidDecline', 'giPain', 'giVomit'].map((key) => [
          'excessThirst',
          'voidFrequency',
          key,
        ])
      }
      expect(pathwayAlerts[path].map((r) => r.id)).toEqual(Object.keys(cases))
      for (const [id, sets] of Object.entries(cases))
        for (const keys of sets) {
          const { set, write, all, view } = history(path, path)
          const active = () => all().warnings.filter((w) => w.rule.id === id)
          expect(all().warnings).toHaveLength(0)
          if (keys.length === 2) {
            set(keys[0], true)
            set(keys[1], true, 1)
            expect(active()).toHaveLength(0)
          }
          for (const k of keys) set(k, true, 1)
          expect(active()).toHaveLength(1)
          expect(active()[0].triggers.map((t) => [t.c.episode, t.answer.id])).toEqual(
            keys.map((k) => [2, view(1).read(k)!.id]),
          )
          for (const k of keys) {
            write(k, { status: 'unsure' }, 1)
            expect(active()).toHaveLength(0)
            expect(all().safety.some((i) => i.c?.episode === 2 && i.q.key === k)).toBe(true)
            set(k, false, 1)
            expect(active()).toHaveLength(0)
            set(k, true, 1)
          }
        }
    },
  )
}

test('frequency compares voids with baseline, waking and amounts without inferring high or low output', () => {
  for (const word of ['frequent urination', 'أروح الحمام كثير', 'تكرار التبول'])
    expect(suggest(word)[0].id).toBe('urinaryFrequency')
  const { set, write, view, all, text } = history('urinaryFrequency', 'urinaryFrequency')
  set('voidFrequency', true)
  set('voidInterval', 'every hour')
  set('usualDayVoids', 5)
  set('dayVoids', 9)
  set('usualNightVoids', 0)
  set('nightVoids', 2)
  set('voidNightChange', true)
  set('voidNightPattern', 'woke twice')
  set('voidVolume', 'small')
  set('smallVoidDetails', 'fictional small amount')
  set('voidDailyAmount', 'same')
  set('voidEstimate', 'fictional estimate')
  expect(() => set('nightVoids', -1)).toThrow()
  expect(() => set('dayVoids', 1.5)).toThrow()
  expect(all().warnings).toEqual([])
  expect(view(1).read('dayVoids')).toBeUndefined()
  expect(view().read('lessUrine')).toBeUndefined()
  expect(view().read('voidUrgency')).toBeUndefined()
  expect(reasoning(all(), 'en')[0].comparisons[0].context).toContain(view().read('usualNightVoids')!.id)
  for (const lang of languages) {
    expect(text(lang)).toContain('0')
    expect(text(lang)).toContain('fictional estimate')
    expect(text(lang)).not.toMatch(/polyuria|oliguria|بوال|قلّة البول|إلحاح|urgency/i)
  }
  set('voidDailyAmount', 'more')
  set('voidVolume', 'large')
  set('voidNightChange', false)
  write('voidFrequency', { status: 'unsure' })
  expect(
    all()
      .stale.map((i) => i.q.key)
      .sort(),
  ).toEqual(['smallVoidDetails', 'voidEstimate', 'voidInterval', 'voidNightPattern'])
  for (const lang of languages) expect(text(lang)).not.toMatch(/fictional|every hour|woke twice/)
})

test('urgency, leakage and their association require separate answers with independent reversals', () => {
  for (const word of ['sudden urge to pee', 'ما أقدر أصبر على البول', 'إلحاح بولي'])
    expect(suggest(word)[0].id).toBe('urinaryUrgency')
  const { set, all, write, view, text } = history('urinaryUrgency', 'urinaryUrgency')
  set('voidLeak', true)
  set('leakPattern', 'fictional drops')
  expect(() => set('urgeLeak', true)).toThrow()
  set('voidUrgency', true, 1)
  expect(() => set('urgeLeak', true, 1)).toThrow()
  set('voidUrgency', true)
  set('urgeLeak', false)
  set('urgeAccess', 'fictional stairs')
  set('urgeDelay', 'half a minute')
  set('urgePattern', 'in the afternoon')
  set('urgeSituations', 'after tea')
  set('urgeAfter', 'brief relief')
  expect(text()).toContain('denies leakage after a sudden urge')
  write('voidUrgency', { status: 'unknown' })
  expect(view().read('voidLeak')).toMatchObject({ value: true })
  expect(view().read('urgeLeak')).toBeUndefined()
  expect(all().stale).toHaveLength(6)
  for (const lang of languages) {
    expect(text(lang)).toContain('fictional drops')
    expect(text(lang)).not.toMatch(/half a minute|after tea|brief relief|fictional stairs/)
  }
  set('voidUrgency', true)
  expect(view().read('urgeLeak')).toBeUndefined()
  set('urgeLeak', true)
  set('voidLeak', false)
  expect(view().read('urgeLeak')).toBeUndefined()
  expect(text()).not.toContain('fictional drops')
})

test('overlapping gates require confirmation and unknown, declined and NA never become denials', () => {
  const { set, write, all, view, text } = history('urinaryUrgency', 'dysuria')
  set('voidDelay', true)
  set('voidDribble', true)
  set('voidStream', 'fictional stream')
  set('voidDelay', false)
  expect(view().read('voidStream')).toBeUndefined()
  set('suprapubicDiscomfort', true)
  set('bladderTiming', 'fictional filling')
  set('urinaryOngoing', false)
  set('urinaryLast', 'fictional resolution')
  set('urinaryPrior', true)
  set('urinaryPriorCourse', 'fictional recurrence')
  set('catheterDuring', true)
  set('catheterTiming', 'fictional removal')
  write('possibleUrineBlood', { status: 'unsure' })
  set('urineAppearance', 'fictional colour')
  write('flankPain', { status: 'unknown' })
  set('flankDetail', 'fictional side')
  set('urinarySystemicTiming', 'fictional sequence')
  expect(all().warnings).toHaveLength(0)
  write('pregnancy', { status: 'declined' })
  write('vaginalDischarge', { status: 'na' })
  expect(
    all()
      .gaps.filter((i) => i.q.key === 'vaginalDischarge')
      .map((i) => i.c?.episode),
  ).toEqual([2])
  expect(all().safety.filter((i) => i.q.key === 'pregnancy')).toHaveLength(2)
  for (const lang of languages)
    expect(text(lang)).not.toMatch(
      /visible blood|pregnancy|vaginal discharge|دم مرئي|احتمال حمل|إفرازات مهبلية/i,
    )
  for (const k of [
    'urinaryPrior',
    'suprapubicDiscomfort',
    'catheterDuring',
    'possibleUrineBlood',
    'flankPain',
  ])
    set(k, false)
  set('urinaryOngoing', true)
  for (const lang of languages) expect(text(lang)).not.toContain('fictional')
  expect(all().warnings).toHaveLength(0)
})

test('four bilingual formats trace a mixed history and remove only corrected episode evidence', () => {
  const { all, set, write, view, encounter } = history(
    'dysuria',
    'urinaryFrequency',
    'urinaryUrgency',
    'dysuria',
  )
  set('voidPain', true)
  set('voidPhase', 'start')
  set('duration', 'two days')
  set('vaginalDischarge', true)
  set('voidFrequency', true, 1)
  set('voidVolume', 'small', 1)
  set('dayVoids', 8, 1)
  set('usualDayVoids', 5, 1)
  set('nightVoids', 1, 1)
  set('usualNightVoids', 0, 1)
  set('voidDailyAmount', 'same', 1)
  set('voidUrgency', true, 2)
  set('voidFrequency', true, 2)
  set('urgeDelay', 'one minute', 2)
  set('flankPain', true, 2)
  set('giFever', true, 3)
  set('voidPain', false, 3)
  write('pregnancy', { status: 'declined' }, 3)
  const original = structuredClone(encounter())
  const key = (id: string) => {
    const i = all().items.find((x) => x.view.read(x.q.key)?.id === id)
    if (!i) return 'chief.' + all().episodes.find((x) => x.c.id === id)!.c.episode
    expect(i.view.read(i.q.key)).toMatchObject({ status: 'answered', stale: false })
    expect(i.view.conflicts.has(i.q.key)).toBe(false)
    return i.c!.episode + '.' + i.q.key
  }
  for (const lang of languages) {
    const data = all()
    for (const format of factual) {
      const lines = presentAll(data, lang, format)
      const ids = lines.flatMap((l) => l.sources)
      expect(new Set(ids).size).toBe(ids.length)
      expect(lines.map((l) => l.text).join(' ')).not.toMatch(
        /infection|overactive|pregnan|diagnos|عدوى|فرط نشاط|حمل|تشخيص/i,
      )
      for (const line of lines)
        for (const id of line.sources) {
          const episode = data.episodes.find((x) => x.c.id === line.complaintId)!
          expect(
            id === episode.c.id || episode.view.visible.some((q) => episode.view.read(q.key)?.id === id),
          ).toBe(true)
        }
      expect(lines.map((l) => l.sources.map(key).join('+') + ' | ' + l.text).join('\n')).toMatchSnapshot(
        lang + ' ' + format,
      )
    }
    const cards = reasoning(data, lang).flatMap((x) => x.comparisons)
    expect(cards.map((c) => c.id)).toEqual([
      'urinaryAlternatives',
      'frequencyPattern',
      'storageSymptoms',
    ])
    expect(
      cards.map((c) => [
        c.title,
        c.pattern,
        c.ref,
        c.support.map(key),
        c.differences.map(key),
        c.context.map(key),
        c.gaps.map((i) => i.q.key),
      ]),
    ).toMatchSnapshot(lang + ' reasoning')
  }
  expect(encounter()).toEqual(original)
  const retired = [view().read('voidPhase')!.id, view(2).read('flankPain')!.id]
  set('giFever', true, 2)
  set('urinarySystemicTiming', 'fictional overlap', 2)
  const upper = reasoning(all(), 'en')[2].comparisons.find((c) => c.id === 'upperUrinary')!
  expect(upper.support.map(key)).toEqual(['3.giFever', '3.flankPain'])
  expect(upper.context.map(key)).toContain('3.urinarySystemicTiming')
  set('flankPain', false, 2)
  set('voidPain', false)
  set('voidFrequency', false, 1)
  set('voidUrgency', false, 2)
  for (const lang of languages) {
    expect(reasoning(all(), lang).flatMap((x) => x.comparisons)).toHaveLength(0)
    for (const format of factual) {
      const lines = presentAll(all(), lang, format)
      expect(lines.map((l) => l.text).join(' ')).not.toContain('fictional overlap')
      const ids = lines.flatMap((l) => l.sources)
      for (const id of retired) expect(ids).not.toContain(id)
      expect(ids).toContain(view(3).read('giFever')!.id)
    }
  }
})
