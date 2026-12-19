import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { reasoning } from '../src/engine/reasoning'
import { acknowledge, overview } from '../src/engine/overview'
import { resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
const langs = ['en', 'ar'] as const
const formats = ['brief', 'standard', 'long'] as const

test('bilingual search, concerns and independently sourced back danger signs', () => {
  for (const term of ['LBP', 'backache', 'ألم أسفل الظهر', 'ظهري يعورني'])
    expect(suggest(term)[0].id).toBe('backPain')
  const { all, view, write, set } = history('backPain')
  expect(referenceFor(q('activeCancer'), 'backPain')).toBe('spinalCompression')
  expect(referenceFor(q('duration'), 'backPain')).toBe('backHistory')
  for (const rule of pathwayAlerts.backPain) {
    expect(rule.review).toBe('draft')
    for (const ref of rule.refs) {
      expect(ref).not.toBe('practice')
      if (ref !== 'practice') expect(sources[ref].accessed).toBe('2026-12-19')
    }
  }
  write('backEpisode', { status: 'unsure' })
  expect(view().visible).not.toContain(q('backPeak'))
  expect(reasoning(all(), 'en')[0].comparisons).toHaveLength(0)
  for (const [id, keys] of Object.entries({
    backSphincter: ['backSaddle', 'backUrge', 'backEmpty', 'backUrineLeak', 'backBowel'],
    backNeurology: ['backLegPower', 'backLegFeeling', 'backWalking'],
    backInfection: ['backFever'],
    backInjury: ['backTrauma'],
  }))
    for (const key of keys) {
      for (const status of ['unknown', 'unsure', 'na', 'declined', 'unasked'] as const) {
        write(key, { status })
        expect(view().safety.includes(q(key))).toBe(status !== 'na')
        expect(all().warnings).toHaveLength(0)
      }
      set(key, true)
      expect(all().immediate).toBe(true)
      expect(all().warnings.map((w) => [w.rule.id, w.triggers.map((t) => t.answer.id)])).toEqual([
        [id, [view().read(key)!.id]],
      ])
      if (id === 'backSphincter' || id === 'backNeurology') {
        expect(view().safety).toContain(q('backNeuroTime'))
        set('backNeuroTime', 'fictional onset')
      }
      if (key === 'backTrauma') set('backInjuryDetails', 'fictional injury')
      set(key, false)
      expect(all().warnings).toHaveLength(0)
      expect(view().read('backNeuroTime')).toBeUndefined()
      expect(view().read('backInjuryDetails')).toBeUndefined()
    }
})

test.each(['activeCancer', 'pastCancer'])(
  'one shared %s history, two distinct episodes and independent evidence',
  (key) => {
    const { all, set, write, view } = history('backPain', 'backPain', 'oedema')
    set(key, true)
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
    expect(all().warnings).toHaveLength(0)
    set('backEpisode', true, 1)
    set('backEpisode', false)
    set('backCancerDetails', 'earlier course', 1)
    expect(
      all().warnings.map((w) => [w.rule.id, w.triggers.map((t) => [t.c.episode, t.answer.scope])]),
    ).toEqual([
      [
        'backMalignancy',
        [
          [2, all().episodes[1].c.id],
          [2, all().shared.read(key)!.scope],
        ],
      ],
    ])
    set('backSaddle', true)
    write(key, { status: 'unknown' })
    expect(all().warnings.map((w) => w.rule.id)).toEqual(['backSphincter'])
    expect(view(1).gaps).toContain(q('backCancerDetails'))
    set(key, true)
    expect(view(1).stale).toContain(q('backCancerDetails'))
    for (const lang of langs)
      for (const format of formats) {
        const rows = presentAll(all(), lang, format)
        expect(rows.flatMap((r) => r.sources).filter((id) => id === view().read(key)!.id)).toHaveLength(
          1,
        )
        expect(rows.map((r) => r.text).join(' ')).not.toContain('earlier course')
      }
  },
)

test('pain, radiation and stiffness gates, stale details and activity history follow only their own episode', () => {
  const { all, set, view } = history('backPain', 'backPain')
  set('backEpisode', true)
  set('backPeak', 8)
  set('backCurrent', 0)
  set('backSites', 'lower back')
  set('backQuality', 'aching')
  set('backMovement', 'worse at rest')
  set('backFlexion', false)
  set('backNight', false)
  set('backMorning', true)
  set('backStiffCourse', 'twenty minutes')
  set('backLegPain', true)
  set('backLegSide', 'both')
  set('backBelowKnee', true)
  set('backLegEnd', 'ankles')
  set('backEpisode', true, 1)
  set('backPeak', 3, 1)
  set('backCurrent', 2, 1)
  expect(view(1).visible).not.toContain(q('backLegSide'))
  for (const [parent, child] of [
    ['mskCare', 'mskCareDetails'],
    ['mskBefore', 'mskPrevious'],
    ['mskBreaks', 'mskSpells'],
  ]) {
    set(parent, true)
    set(child, 'old detail')
    set(parent, false)
    expect(view().read(child)).toBeUndefined()
  }
  for (const lang of langs) {
    const card = reasoning(all(), lang)[0].comparisons[0]
    expect(card.support).toContain(view().read('backBelowKnee')!.id)
    expect(card.context).toContain(view().read('backLegEnd')!.id)
    for (const format of formats) {
      const rows = presentAll(all(), lang, format)
      for (const i of [0, 1])
        for (const key of ['backPeak', 'backCurrent']) {
          expect(rows.find((r) => r.sources.includes(view(i).read(key)!.id))?.complaintId).toBe(
            all().episodes[i].c.id,
          )
        }
      expect(rows.map((r) => r.text).join(' ')).not.toMatch(/old detail|compression|انضغاط/i)
    }
  }
  set('backLegPain', false)
  set('backLegPain', true)
  expect(view().gaps).toContain(q('backBelowKnee'))
  expect(view().visible).not.toContain(q('backLegEnd'))
  set('backMorning', false)
  set('backEpisode', false)
  set('backEpisode', true)
  expect(view().read('backPeak')).toBeUndefined()
  expect(view(1).read('backPeak')).toMatchObject({ value: 3 })
  for (const lang of langs) {
    expect(reasoning(all(), lang)[0].comparisons[0].context).toEqual([])
    expect(
      presentAll(all(), lang)
        .map((r) => r.text)
        .join(' '),
    ).not.toMatch(/ankles|twenty minutes|lower back/)
  }
})

test('disagreement and contradictory pain ratings withhold facts, preserve direct safety and seen history', () => {
  const { set, all, view, encounter } = history('backPain')
  set('backEpisode', true)
  set('backPeak', 2)
  set('backCurrent', 3)
  expect(view().conflicts).toEqual(new Set(['backPeak', 'backCurrent']))
  set('backCurrent', 0)
  set('backPeak', 0)
  expect(view().conflicts.has('backEpisode')).toBe(true)
  set('backEpisode', false)
  set('backFever', true)
  set('backSaddle', true)
  set('backSaddle', false, 0, 'collateral')
  expect(all().disputedSafety.map((i) => i.q.key)).toEqual(['backSaddle'])
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['backInfection'])
  for (const lang of langs) {
    expect(reasoning(all(), lang)[0].comparisons).toEqual([])
    expect(presentAll(all(), lang).flatMap((r) => r.sources)).toEqual([all().episodes[0].c.id])
  }
  const seen = acknowledge(encounter(), all().warnings[0].fingerprint)
  const revised = resolve(
    seen,
    seen.complaints[0],
    q('backSaddle'),
    view().accounts(q('backSaddle'))!.entries[0].id,
  )
  expect(overview(revised).warnings.map((w) => [w.rule.id, w.seen])).toEqual([
    ['backSphincter', false],
    ['backInfection', true],
  ])
})

test('radiation and ratings combine only within the same account', () => {
  const { set, view, all } = history('backPain')
  set('backEpisode', true)
  set('backLegPain', true)
  set('backLegSide', 'left', 0, 'collateral')
  set('backPeak', 7, 0, 'collateral')
  set('backCurrent', 0)
  for (const lang of langs)
    for (const format of formats) {
      const rows = presentAll(all(), lang, format)
      for (const key of ['backPeak', 'backCurrent', 'backLegPain', 'backLegSide']) {
        const a = view().read(key)!
        const row = rows.find((r) => r.sources.includes(a.id))!
        expect(row.sources).toEqual([a.id])
        expect(row.text.includes(lang === 'en' ? 'Collateral account' : 'بحسب المرافق')).toBe(
          a.source === 'collateral',
        )
      }
    }
})
