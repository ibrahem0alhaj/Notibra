import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { referenceFor, sources } from '../src/content/sources'
import { reasoning } from '../src/engine/reasoning'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
const langs = ['en', 'ar'] as const

test('unintended loss extends the same history and never implies an assessment or missing cause', () => {
  for (const term of ['unintentional weight loss', 'نزل وزني بدون قصد', 'نحفت بدون رجيم'])
    expect(suggest(term).map((p) => p.id)).toEqual(['weightLoss'])
  const { set, write, view, all } = history('weightLoss', 'weightGain')
  expect(view().visible).not.toContain(q('haemFatigue'))
  expect(view().visible).toContain(q('waterFatigue'))
  expect(view().visible).not.toContain(q('weightLoss'))
  expect(view(1).visible).not.toContain(q('boneAche'))
  set('weightDown', true)
  for (const status of ['unasked', 'unknown', 'unsure', 'declined', 'na'] as const) {
    write('lossIntent', { status })
    expect(view().gaps.includes(q('lossIntent'))).toBe(status !== 'na')
    expect(view().visible).not.toContain(q('lossAssessed'))
    expect(all().warnings).toEqual([])
  }
  set('lossAmount', '5 kg in four months')
  set('lossIntent', 'partial')
  set('lossBeyondPlan', '2 kg extra')
  set('lossContinuing', false)
  set('lossAssessed', false)
  expect(view().visible).not.toContain(q('lossExplanation'))
  set('lossAssessed', true)
  expect(view().gaps).toContain(q('lossExplanation'))
  set('lossExplanation', 'unexplained')
  set('lossAssessmentDetail', 'review last month')
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['unplannedLoss'])
  for (const lang of langs) {
    const lines = presentAll(all(), lang, 'brief')
    expect(lines.map((l) => l.text).join(' ')).toContain(
      lang === 'en' ? 'still unexplained' : 'بقي نقص الوزن دون تفسير',
    )
  }
  set('lossIntent', 'planned')
  expect(all().warnings).toHaveLength(0)
  expect(view().visible).not.toContain(q('lossBeyondPlan'))
  set('lossIntent', 'unplanned')
  expect(view().stale.map((item) => item.key)).toEqual(
    expect.arrayContaining([
      'lossAssessed',
      'lossExplanation',
      'lossBeyondPlan',
      'lossContinuing',
      'lossAssessmentDetail',
    ]),
  )
  expect(view().read('lossAssessed')).toBeUndefined()
  expect(view().read('lossAmount')).toMatchObject({ value: '5 kg in four months' })
  for (const lang of langs) {
    const words = presentAll(all(), lang, 'long')
      .map((l) => l.text)
      .join(' ')
    expect(words).not.toMatch(/review last month|2 kg extra|unexplained|دون تفسير/)
  }
})

test('associated warnings use explicit features even with unclear intent, and link only active evidence', () => {
  const { set, write, view, all } = history('weightLoss')
  const triggers = () =>
    all()
      .warnings.find((w) => w.rule.id === 'lossAssociated')
      ?.triggers.map((t) => t.q.key)
  set('weightDown', true)
  write('lossIntent', { status: 'unsure' })
  for (const [key, ref, detail] of [
    ['earlyFull', 'lossFullness', 'lossFullDetail'],
    ['swallowTrouble', 'lossDigestive', 'lossSwallowCourse'],
    ['nodeEpisode', 'lossSystemic', 'nodeSites'],
    ['boneAche', 'boneSymptoms', 'boneAcheDetail'],
    ['haemInfections', 'bloodChanges', ''],
  ]) {
    expect(referenceFor(q(key), 'weightLoss')).toBe(ref)
    expect(sources[referenceFor(q(key), 'weightLoss') as keyof typeof sources].part).toBeTruthy()
    expect(view().safety).toContain(q(key))
    set(key, true)
    expect(triggers()).toEqual(['weightDown', key])
    if (detail) {
      expect(view().gaps).toContain(q(detail))
      set(detail, 'fictional detail')
    }
    set(key, false)
    expect(triggers()).toBeUndefined()
    if (detail) expect(view().read(detail)).toBeUndefined()
  }
  set('giVomit', true)
  expect(triggers()).toBeUndefined()
  set('lossOngoingVomit', true)
  expect(triggers()).toEqual(['weightDown', 'lossOngoingVomit'])
  set('giVomit', false)
  expect(triggers()).toBeUndefined()
  set('giVomit', true)
  expect(view().safety).toContain(q('lossOngoingVomit'))
  set('giBreathing', true)
  set('weightDown', false)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['giBreathing'])
})

test('family history, possible gland swelling and systemic symptoms retain their own evidence', () => {
  const { all, view, set, write } = history('weightLoss', 'weightLoss')
  set('upperCancerFamily', true)
  set('upperCancerRelative', 'aunt in her sixties')
  expect(all().items.filter((i) => i.q.key === 'upperCancerRelative')).toHaveLength(1)
  set('weightDown', true)
  set('nightSweats', true)
  set('sweatSoaked', false)
  set('nodeEpisode', true)
  set('nodeSites', 'left armpit')
  set('lossNodeOverlap', false)
  set('nodeEpisode', true, 1)
  expect(view(1).read('nodeSites')).toBeUndefined()
  expect(view(1).visible).not.toContain(q('lossNodeOverlap'))
  expect(all().warnings).toHaveLength(1)
  const card = () => reasoning(all(), 'ar')[0].comparisons.find((c) => c.id === 'weightSystemic')
  expect(card()?.support).toContain(view().read('nightSweats')!.id)
  expect(card()?.context).toContain(view().read('lossNodeOverlap')!.id)
  expect(card()?.gaps.map((i) => i.q.key)).toContain('giFever')
  set('nodeEpisode', false, 0, 'collateral')
  expect(view().conflicts.has('nodeEpisode')).toBe(true)
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['weightDown', 'nightSweats'])
  expect(card()?.gaps.map((i) => i.q.key)).toContain('nodeEpisode')
  write('upperCancerFamily', { status: 'declined' }, 1)
  write('nightSweats', { status: 'unknown' })
  expect(view().read('sweatSoaked')).toBeUndefined()
  expect(card()).toBeUndefined()
  expect(all().warnings).toHaveLength(0)
  for (const lang of langs)
    for (const format of ['brief', 'standard', 'long'] as const) {
      const text = presentAll(all(), lang, format)
        .map((l) => l.text)
        .join(' ')
      expect(text).not.toMatch(/left armpit|sixties|lymphoma|soaking|لمفومة|ابتلال/)
    }
})
