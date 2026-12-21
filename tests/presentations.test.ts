import { expect, test } from 'vitest'
import { history } from './history'
import { formats, presentingFeatures, type FactualFormat } from '../src/content/formats'
import { teaching } from '../src/content/teaching'
import { byKey } from '../src/content/questions'
import { sources } from '../src/content/sources'
import type { Encounter, Symptom, Value } from '../src/domain/model'
import { addComplaint, blank, record, resolve } from '../src/engine/session'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { presentAll } from '../src/presentation/report'

const factual: FactualFormat[] = ['brief', 'standard', 'long']
const languages = ['en', 'ar'] as const
function enter(e: Encounter, answers: Record<string, Value>, index = 0) {
  for (const [key, value] of Object.entries(answers))
    e = record(e, e.complaints[index], key, { status: 'answered', value })
  return e
}
function sample() {
  let e = addComplaint(addComplaint(blank(), 'chest'), 'headache')
  e = enter(e, {
    age: 56,
    occupation: 'fictional librarian',
    duration: 'about three days',
    now: false,
    site: 'central',
    quality: 'pressure',
    course: 'intermittent',
    exertion: true,
    rest: true,
    restTime: 4,
    walk: 350,
    diabetes: true,
    cough: false,
    concern: 'fictional concern',
    peak: 7,
  })
  e = record(e, e.complaints[0], 'breath', { status: 'unknown' })
  return enter(e, { light: true, sound: false, peak: 3 }, 1)
}
test('four formats, two languages, one fictional history with stable episode and answer provenance', () => {
  expect(Object.keys(formats)).toEqual([...factual, 'reasoning'])
  const e = sample(),
    original = structuredClone(e),
    all = overview(e)
  const key = (id: string) => {
    const item = all.items.find((i) => i.view.read(i.q.key)?.id === id)
    if (!item) return 'chief' + all.episodes.find((x) => x.c.id === id)!.c.episode
    expect(item.view.conflicts.has(item.q.key)).toBe(false)
    expect(item.view.read(item.q.key)).toMatchObject({ status: 'answered', stale: false })
    return (item.c?.episode ?? 'shared') + '.' + item.q.key
  }
  for (const lang of languages) {
    const lengths: number[] = []
    for (const format of factual) {
      const lines = presentAll(all, lang, format)
      const ids = lines.flatMap((l) => l.sources)
      lengths.push(ids.length)
      expect(new Set(ids).size).toBe(ids.length)
      expect(
        lines.every((l) => l.kind === 'reported' && l.language === lang && l.sources.length > 0),
      ).toBe(true)
      expect(lines.map((l) => l.text).join(' ')).not.toMatch(
        /angina|migraine|ذبحة|نصفي|examination|diagnosis|normal|breathlessness|ضيق النفس/i,
      )
      expect(lines.map((l) => l.sources.map(key).join('+') + ' | ' + l.text).join('\n')).toMatchSnapshot(
        lang + ' ' + format,
      )
    }
    expect(lengths[0]).toBeLessThan(lengths[1])
    expect(lengths[1]).toBeLessThan(lengths[2])
    const cards = reasoning(all, lang).flatMap((r) => r.comparisons)
    expect(
      cards.map((t) => [
        t.title,
        t.pattern,
        t.ref,
        t.support.map(key),
        t.differences.map(key),
        t.context.map(key),
        t.gaps.map((g) => g.q.key),
      ]),
    ).toMatchSnapshot(lang + ' reasoning')
    expect(cards.map((t) => t.id)).toEqual(['angina', 'migraine'])
  }
  expect(e).toEqual(original)
})

test('only applicable, explicit facts open each sourced comparison, even on reused pathways', () => {
  const cases: Record<string, Record<string, Value>> = {
    coronary: { sweat: true },
    angina: { exertion: true },
    embolism: { suddenDysp: true },
    pleuriticEmbolism: { pleuritic: true, breath: true },
    rhythm: { palStart: 'sudden', palCadence: 'regular' },
    seizure: { loss: true, tongueBite: true },
    tremorPatternReview: { tremorEpisode: true },
    walkingPattern: { gaitChange: true },
    fallContext: { gaitFallCount: 1 },
    acuteDeficit: { muscleSudden: true },
    ascendingChange: { muscleRapid: true },
    sensoryPattern: { senseLoss: true },
    eventMovements: { eventWitness: true, eventPermission: true, observedJerks: true },
    blackoutCircumstances: { loss: true },
    heartFailure: { flat: true },
    effort: { activityBreath: true, activitySwelling: true },
    arterial: { legEffort: true, legWalking: true },
    venous: { legSide: 'left', oedemaSudden: true },
    cold: { colourCold: true, colourDistal: true },
    asthma: { wheezeNow: true },
    cough: { wheeze: true },
    bronchiectasis: { chestInfections: true, phlegmRaised: true },
    infection: { cough: true, feverBreath: true },
    sleep: { snoreReport: true, unrefreshed: true },
    migraine: { headNausea: true },
    gallbladder: { abdLocation: 'upper', upperSite: 'right' },
    pancreas: { abdLocation: 'upper', upperSite: 'middle', middleSpread: true },
    bile: { yellowSkin: true, paleStool: true, itch: true },
    reflux: { burnEpisode: true },
    swallow: { swallowBegin: true },
    gastroenteritis: { giVomit: true, giLoose: true },
    loose: { looseEpisode: true, giVomit: true },
    bleed: { haemNow: true },
    stool: { blackNow: true },
    fissure: { rectalNow: true, rectalAppearance: 'bright', analPain: true },
    constipation: { bowelForm: 'hard' },
    obstruction: { noGasNow: true, noStoolNow: true },
    postural: { standingTrigger: true },
    posteriorStroke: { dizzySudden: true, newUnsteady: true },
    positionalVertigo: { spinning: true, headTrigger: true, positionalSpin: true },
    vestibularMigraine: { dizzyCourse: 'spells', recurrentHeadache: true },
    urinaryAlternatives: { voidPain: true },
    upperUrinary: { giFever: true, flankPain: true },
    frequencyPattern: { voidFrequency: true },
    storageSymptoms: { voidUrgency: true },
    weightAndIntake: { weightDown: true },
    weightSystemic: { weightDown: true, nodeEpisode: true },
    gainAndFluid: { weightUp: true },
    outputPattern: { voidDailyAmount: 'more' },
    thirstPattern: { excessThirst: true },
    diabetesPattern: { excessThirst: true, voidFrequency: true },
    weaknessPattern: { muscleLoss: true },
    usePattern: { muscleLoss: true, weakUse: 'falls' },
    myalgiaPattern: { muscleAche: true },
    backPattern: { backEpisode: true },
    skinPattern: { skinEpisode: true },
    oralPattern: { oralEpisode: true },
    bruisePattern: { bruiseEasy: true },
    bleedingPattern: { bleedEpisode: true },
    travelComparison: { tripTaken: true },
    exposureComparison: { usedSharp: true },
    contactComparison: { contactEpisode: true },
    vaccineComparison: { vaccineReceived: true },
    animalComparison: { animalBite: true },
    foodWaterComparison: { waterConcern: true },
    moodComparison: { lostInterest: true },
    anxietyComparison: { worry: true },
    panicComparison: { panicSurge: true },
    perceptionsComparison: { hearVoices: true },
    beliefsComparison: { beliefConcern: true },
    functionComparison: { functionLoss: true },
    suicideComparison: { earlierIntent: true },
    harmComparison: { harmEpisode: true },
    behaviourComparison: { behaviourEpisode: true },
    useComparison: { useEpisode: true },
    activityComparison: { energyRise: true },
    sleepPatternComparison: { sleepDifficulty: true },
    chillComparison: { chillEpisode: true },
    rigorComparison: { shakeEpisode: true },
    infectionComparison: { haemInfections: true },
    sweatPatternReview: { nightSweats: true },
    nodePattern: { nodeEpisode: true },
    fatiguePattern: { haemFatigue: true },
    pallorPattern: { paleEpisode: true },
    rayPattern: { rayEpisode: true },
    movementPattern: { moveLimited: true },
    jointPattern: { jointAche: true },
    swellingPattern: { jointSwell: true },
    morningPattern: { jointMorning: true },
  }
  expect(teaching.map((t) => t.id)).toEqual(Object.keys(cases))
  for (const t of teaching)
    for (const path of t.paths) {
      let e = addComplaint(blank(), path)
      const matches = () => reasoning(overview(e), 'en')[0].comparisons.find((x) => x.id === t.id)
      expect(matches()).toBeUndefined()
      e = enter(e, cases[t.id])
      const card = matches()!
      expect(card, t.id + ' ' + path).toMatchObject({
        kind: 'educational',
        ref: t.ref,
        complaintId: e.complaints[0].id,
      })
      expect(sources[card.ref].part).toBeTruthy()
      expect(card.support.length).toBeGreaterThan(0)
      expect(card.differences).toEqual([])
      const trigger = Object.keys(cases[t.id]).at(-1)!
      e = record(e, e.complaints[0], trigger, { status: 'unsure' })
      expect(matches(), t.id).toBeUndefined()
    }
})

test('correction and reinstatement remove stale evidence and reverse acknowledged warnings', () => {
  let e = enter(addComplaint(blank(), 'chest'), {
    exertion: true,
    lessEffort: true,
    rest: true,
    restTime: 4,
    walk: 558,
  })
  const all = overview(e)
  const retired = ['lessEffort', 'rest', 'restTime', 'walk'].map((k) => all.episodes[0].view.read(k)!.id)
  e = acknowledge(e, all.warnings[0].fingerprint)
  for (const exertion of [false, true]) {
    e = enter(e, { exertion })
    const current = overview(e)
    expect(current.warnings).toHaveLength(0)
    expect(e.seen).toHaveLength(1)
    for (const lang of languages) {
      for (const format of factual) {
        const lines = presentAll(current, lang, format)
        expect(lines.flatMap((l) => l.sources).some((id) => retired.includes(id))).toBe(false)
        expect(lines.map((l) => l.text).join(' ')).not.toMatch(/558|4 min|4 دقائق/)
      }
      const cards = reasoning(current, lang)[0].comparisons
      if (!exertion) expect(cards).toEqual([])
      else {
        expect(cards[0].support).toEqual([current.episodes[0].view.read('exertion')!.id])
        expect(cards[0].context).toEqual([])
        expect(cards[0].gaps.map((g) => g.q.key)).toContain('rest')
      }
    }
  }
})

test('disagreement, missing states, explicit contrasts and zero stay distinct across episodes', () => {
  let e = enter(addComplaint(addComplaint(blank(), 'chest'), 'chest'), {
    exertion: true,
    rest: false,
    course: 'constant',
    sweat: true,
  })
  e = enter(e, { exertion: true, rest: true, restTime: 0, now: true, current: 9, peak: 3 }, 1)
  const c = e.complaints[0],
    q = byKey.get('rest')!
  for (const status of ['unasked', 'unknown', 'declined', 'unsure', 'na'] as const) {
    e = record(e, c, 'breath', { status })
    const all = overview(e)
    const [first, second] = reasoning(all, 'ar')
    const [acute, stable] = first.comparisons
    expect(acute.differences).toEqual([])
    expect(all.episodes[0].view.read('breath')?.status).toBe(status)
    expect(acute.gaps.some((i) => i.q.key === 'breath')).toBe(status !== 'na')
    expect(stable.differences).toHaveLength(2)
    expect(second.comparisons[0].context).toEqual([all.episodes[1].view.read('restTime')!.id])
  }
  e = record(e, c, 'rest', { status: 'answered', value: true }, 'collateral')
  const all = overview(e)
  expect(all.conflicts.map((i) => i.q.key)).toEqual(expect.arrayContaining(['current', 'peak', 'rest']))
  for (const lang of languages) {
    const first = reasoning(all, lang)[0].comparisons[1]
    expect(first.differences).toEqual([all.episodes[0].view.read('course')!.id])
    expect(first.gaps.map((g) => g.q.key)).toContain('rest')
    for (const format of factual) {
      const lines = presentAll(all, lang, format)
      expect(
        lines
          .filter((l) => l.complaintId === c.id)
          .map((l) => l.text)
          .join(' '),
      ).not.toMatch(/rest|راحة/)
      expect(lines.map((l) => l.text).join(' ')).not.toMatch(/9\/10|3\/10|9 من|3 من/)
      expect(lines.flatMap((l) => l.sources)).toContain(all.episodes[1].view.read('restTime')!.id)
    }
  }
  const chosen = all.episodes[0].view.accounts(q)!.entries[1]
  e = resolve(e, c, q, chosen.id)
  expect(reasoning(overview(e), 'en')[0].comparisons[1].support).toContain(chosen.id)
  for (const format of factual)
    expect(
      presentAll(overview(e), 'en', format).find((l) => l.sources.includes(chosen.id))?.text,
    ).toMatch(/informant/)
})

test('all critical and cross-episode trigger answers survive the oral budgets', () => {
  let e = blank()
  const paths: Symptom[] = ['chest', 'chest', 'dyspnoea', 'other']
  for (const path of paths) e = addComplaint(e, path, 'fictional unclassified')
  for (const i of [0, 1])
    e = enter(
      e,
      {
        now: true,
        prolonged: true,
        radiation: true,
        breath: true,
        breathRest: true,
        sweat: true,
        syncope: true,
        quality: 'pressure',
        sudden: true,
        nausea: true,
        vomit: true,
        blood: true,
      },
      i,
    )
  e = enter(e, { dyspNow: true }, 2)
  const all = overview(e)
  const critical = all.items
    .filter((i) => i.view.rank(i.q) === 'critical' && i.view.read(i.q.key)?.status === 'answered')
    .map((i) => i.view.read(i.q.key)!.id)
  expect(critical.length).toBeGreaterThan(14)
  expect(all.warnings.some((w) => new Set(w.triggers.map((t) => t.c.id)).size > 1)).toBe(true)
  for (const format of factual) {
    const ids = presentAll(all, 'en', format).flatMap((l) => l.sources)
    expect(ids).toEqual(
      expect.arrayContaining([
        ...critical,
        ...all.warnings.flatMap((w) => w.triggers.map((t) => t.answer.id)),
      ]),
    )
    expect(presentAll(all, 'ar', format).flatMap((l) => l.sources)).toEqual(ids)
  }
  expect(reasoning(all, 'ar').at(-1)).toMatchObject({ covered: false, comparisons: [] })
})

test('episode openings use the direct answer once, preserve its source and revert to a concern on dispute', () => {
  for (const [path, key] of Object.entries(presentingFeatures)) {
    const h = history(path as Symptom, path as Symptom)
    const volume = key === 'voidDailyAmount'
    h.set(key, volume ? 'more' : true)
    h.set(key, volume ? 'same' : false, 1, 'collateral')
    const all = h.all()
    const [first, second] = all.episodes
    const disputed = record(h.encounter(), second.c, key, {
      status: 'answered',
      value: volume ? 'more' : true,
    })
    const conflict = overview(disputed)
    expect(conflict.conflicts.map((i) => i.c)).toEqual([second.c])
    for (const lang of languages) {
      for (const format of factual) {
        const lines = presentAll(all, lang, format)
        expect(lines.map((l) => l.sources)).toEqual([
          [first.c.id, first.view.read(key)!.id],
          [second.c.id, second.view.read(key)!.id],
        ])
        if (volume) {
          expect(lines[0].text).toContain(lang === 'ar' ? 'أكثر من المعتاد' : 'more than usual')
          expect(lines[1].text).toContain(lang === 'ar' ? 'أفاد المرافق' : 'informant reports')
          expect(lines[1].text).toContain(lang === 'ar' ? 'مماثل للمعتاد' : 'similar to usual')
        } else {
          expect(lines[0].text).toContain(lang === 'ar' ? 'أُبلغ عن' : 'patient reports')
          expect(lines[1].text).toContain(lang === 'ar' ? 'ينفي المرافق' : 'informant denies')
        }
        expect(lines[1].text).toContain(lang === 'ar' ? 'نوبة منفصلة' : 'a separate episode')
        expect(lines[1].text).not.toMatch(
          /during (this|the) episode|during sleep during|خلال (هذه )?النوبة|أثناء النوبة/,
        )
        const corrected = presentAll(conflict, lang, format)
        expect(corrected[0]).toEqual(lines[0])
        expect(corrected[1].sources).toEqual([second.c.id])
        expect(corrected[1].text).not.toMatch(/denies|reports|ينفي|نُفي|أُبلغ/)
      }
      expect(reasoning(conflict, lang)[1].comparisons).toEqual([])
    }
  }
})

test('a sparse brief retains explicit associated denials and never fills gaps with negatives', () => {
  const h = history('headache', 'headache')
  h.set('light', true)
  h.set('sound', false)
  h.set('light', true, 1)
  h.set('peak', 0, 1)
  for (const status of ['unasked', 'unknown', 'unsure', 'declined', 'na'] as const) {
    h.write('sound', { status }, 1)
    const all = h.all()
    const [first, second] = all.episodes
    const negative = first.view.read('sound')!.id
    const other = second.view.read('sound')!.id
    for (const lang of languages) {
      for (const format of factual) {
        const lines = presentAll(all, lang, format)
        const paired = lines.find((l) => l.sources.includes(negative))!
        expect(paired.complaintId).toBe(first.c.id)
        expect(paired.sources).toEqual([first.view.read('light')!.id, negative])
        expect(paired.text).toContain(
          lang === 'ar' ? 'ونُفي وجود حساسية للصوت' : 'but denies sensitivity to sound',
        )
        const sibling = lines.filter((l) => l.complaintId === second.c.id)
        expect(sibling.flatMap((l) => l.sources)).not.toContain(other)
        expect(sibling.map((l) => l.text).join(' ')).not.toMatch(/sound|denies|الصوت|نُفي/)
        expect(sibling.map((l) => l.text).join(' ')).toMatch(/0\/10|0 من ١٠/)
      }
      const [a, b] = reasoning(all, lang).map((x) => x.comparisons[0])
      expect([a.ref, b.ref]).toEqual(['head', 'head'])
      expect(a.differences).toEqual([negative])
      expect(b.differences).toEqual([])
      expect(b.gaps.some((g) => g.q.key === 'sound' && g.c === second.c)).toBe(status !== 'na')
    }
  }
})

test('baseline comparisons require two current answers from the same patient account and episode', () => {
  const h = history('urinaryFrequency', 'urinaryFrequency')
  h.set('usualNightVoids', 0)
  h.set('nightVoids', 1, 1)
  h.set('usualNightVoids', 2, 1, 'collateral')
  h.set('dayVoids', 1)
  h.set('usualDayVoids', 4)
  const all = h.all()
  for (const lang of languages)
    for (const format of factual) {
      const lines = presentAll(all, lang, format)
      const night = lines.filter((l) => /الاستيقاظ|awakenings/.test(l.text))
      expect(night).toHaveLength(3)
      expect(night.every((l) => l.sources.length === 1)).toBe(true)
      expect(
        night.find((l) => l.sources.includes(h.view(1).read('usualNightVoids')!.id))!.text,
      ).toContain(lang === 'ar' ? 'بحسب المرافق' : 'Collateral account')
      const day = lines.find((l) => l.sources.includes(h.view().read('dayVoids')!.id))!
      expect(day.sources).toEqual([h.view().read('dayVoids')!.id, h.view().read('usualDayVoids')!.id])
      expect(day.text).toContain(lang === 'ar' ? 'مقابل نحو 4' : '1 void per day, compared with about 4')
    }
})

test('location, character and timing retain independent sources in every factual format', () => {
  const h = history('chest')
  h.set('site', 'diffuse')
  h.set('quality', 'sharp')
  h.set('course', 'intermittent', 0, 'collateral')
  h.write('onset', { status: 'answered', value: '٢٠٢٦-٠٣', approximate: true }, 0, 'collateral')
  h.set('duration', 'three days')
  for (const lang of languages)
    for (const format of factual) {
      const lines = presentAll(h.all(), lang, format)
      const [lead, start, duration, pain, course] = lines
      expect(lead.sources).toEqual([h.encounter().complaints[0].id])
      expect(start.text).toContain(lang === 'ar' ? 'بحسب المرافق' : 'Collateral account')
      expect(start.text).toContain(lang === 'ar' ? 'نحو' : 'approximately')
      expect(start.text).toContain('٢٠٢٦-٠٣')
      expect(duration.sources).toEqual([h.view().read('duration')!.id])
      expect(pain.sources).toEqual([h.view().read('site')!.id, h.view().read('quality')!.id])
      expect(pain.text).toContain(
        lang === 'ar' ? 'في كامل الصدر بأنه حاد' : 'sharp pain across the chest',
      )
      expect(course.text).toContain(lang === 'ar' ? 'بحسب المرافق' : 'Collateral account')
      expect(course.sources).toEqual([h.view().read('course')!.id])
    }
})
