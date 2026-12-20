import { expect, test } from 'vitest'
import { rheumPaths, suggest } from '../src/content/catalog'
import { byKey, questions } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { reasoning } from '../src/engine/reasoning'
import { applies } from '../src/engine/session'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { episodeLabels } from '../src/features/episodeLabels'
import { history } from './history'

const langs = ['en', 'ar'] as const
const formats = ['brief', 'standard', 'long'] as const
const q = (key: string) => byKey.get(key)!

test('the four histories have bilingual episode prompts, applicable references and draft rules', () => {
  for (const path of ['restrictedMovement', ...rheumPaths] as const) {
    for (const item of questions.filter((item) => item.scope === 'complaint' && applies(item, path))) {
      expect(item.prompt.ar).toMatch(/[ء-ي]/)
      expect(item.prompt.en).toMatch(/[a-z]/i)
      expect(referenceFor(item, path) in sources, item.key).toBe(true)
    }
    for (const rule of pathwayAlerts[path]) {
      expect(rule.review).toBe('draft')
      for (const ref of rule.refs) {
        expect(ref in sources).toBe(true)
        if (ref !== 'practice') expect(sources[ref].part).toBeTruthy()
      }
    }
  }
  for (const term of [
    "Raynaud's phenomenon",
    'white fingers',
    'fingers turn blue in the cold',
    'أصابعي تزرق مع البرد',
    'ظاهرة رينو',
    'أصابعي تبيض مع البرد',
  ])
    expect(suggest(term)[0].id).toBe('raynaud')
  const { text, all } = history('raynaud')
  for (const lang of langs) {
    expect(text(lang)).not.toMatch(/Raynaud|رينو/i)
    expect(reasoning(all(), lang)[0].comparisons).toEqual([])
  }
  expect(all().warnings).toEqual([])
})

test('digit danger does not depend on a cold trigger, a sequence, or confirmation of discolouration', () => {
  const { all, set, write, view } = history('raynaud')
  for (const key of ['rayPersistent', 'raySevere', 'rayFeeling', 'rayPower', 'rayUlcer']) {
    const sore = key === 'rayUlcer'
    const detail = sore ? 'rayUlcerDetail' : 'rayLastUsual'
    for (const status of ['unknown', 'unsure', 'declined', 'na', 'unasked'] as const) {
      write(key, { status })
      expect(view().safety.includes(q(key))).toBe(status !== 'na')
      expect(all().warnings).toEqual([])
    }
    set(key, true)
    expect(all().immediate).toBe(true)
    expect(all().warnings.map((w) => [w.rule.id, w.triggers[0].answer.id])).toEqual([
      [sore ? 'digitSore' : 'digitFlow', view().read(key)!.id],
    ])
    expect(view().safety).toContain(q(detail))
    set(detail, 'earlier today')
    set(key, false)
    expect(all().warnings).toEqual([])
    expect(view().read(detail)).toBeUndefined()
    expect(view().stale).toContain(q(detail))
  }
  set('rayEpisode', false)
  set('rayPersistent', true)
  expect(view().conflicts).toEqual(new Set(['rayEpisode', 'rayPersistent']))
  expect(all().immediate).toBe(true)
  set('rayPersistent', false)
  expect(view().conflicts.size).toBe(0)
})

test('digital changes have independent triggers, sides, spell length, earlier sores and episode labels', () => {
  const { set, write, all, view, text } = history('raynaud', 'raynaud')
  write('rayEpisode', { status: 'unsure' })
  expect(view().visible).toContain(q('rayColours'))
  expect(view().visible).not.toContain(q('rayPain'))
  set('rayEpisode', true)
  set('raySites', 'right thumb')
  set('raySides', 'both')
  set('raySymmetry', false)
  set('raySides', 'one')
  expect(view().read('raySymmetry')).toBeUndefined()
  set('rayRecurs', true)
  set('rayBetween', false)
  set('rayFrequency', 'weekly')
  set('rayDuration', 'half an hour')
  set('duration', 'two months')
  set('rayCold', false)
  set('rayStress', true)
  set('rayEpisode', true, 1)
  set('raySites', 'left foot', 1)
  const label = () => episodeLabels(all().episodes)(all().episodes[1].c, 'ar')
  expect(label()).toContain('left foot')
  set('raySites', 'right foot', 1, 'collateral')
  expect(label()).not.toContain('foot')
  const card = reasoning(all(), 'en')[0].comparisons[0]
  expect(card.differences).toEqual([view().read('rayCold')!.id])
  expect(card.support).toContain(view().read('rayStress')!.id)
  for (const [parent, key] of [
    ['rayCold', 'rayWarm'],
    ['rayPain', 'rayPainDetail'],
    ['raySensation', 'rayRecovery'],
    ['rayPriorSores', 'rayHealing'],
  ]) {
    set(parent, true)
    set(key, 'old detail')
    set(parent, false)
    set(parent, true)
    expect(view().gaps).toContain(q(key))
  }
  set('rayRecurs', false)
  expect(view().read('rayBetween')).toBeUndefined()
  for (const lang of langs) {
    expect(text(lang)).toContain('half an hour')
    expect(text(lang)).toContain('two months')
    expect(text(lang)).not.toMatch(/weekly|old detail|left foot|right foot|Raynaud|رينو/i)
  }
})

test('shared connective tissue history links to each relevant episode while tight skin remains local', () => {
  const { set, write, all, view } = history('skinChanges', 'raynaud', 'raynaud', 'oralUlcers')
  set('skinTight', true)
  set('rayEpisode', true, 1)
  expect(all().warnings).toEqual([])
  set('connectiveHistory', true)
  set('connectiveDetails', 'prior diagnosis')
  for (let i = 0; i < 4; i++) set('connectiveTiming', 'timing ' + i, i)
  expect(all().items.filter((i) => i.q.key === 'connectiveHistory')).toHaveLength(1)
  expect(all().warnings[0].triggers.map((t) => [t.c.episode, t.answer.id])).toEqual([
    [2, view(1).read('rayEpisode')!.id],
    [2, all().shared.read('connectiveHistory')!.id],
  ])
  expect(all().immediate).toBe(false)
  set('skinTight', true, 1)
  set('skinTightDetail', 'left hand', 1)
  write('connectiveHistory', { status: 'unknown' })
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['rayEpisode', 'skinTight'])
  set('skinTight', false, 1)
  expect(all().warnings).toEqual([])
  set('connectiveHistory', true)
  for (let i = 0; i < 4; i++) {
    expect(view(i).gaps).toContain(q('connectiveTiming'))
    expect(view(i).read('connectiveTiming')).toBeUndefined()
  }
  expect(all().shared.gaps).toContain(q('connectiveDetails'))
  expect(view(1).read('skinTightDetail')).toBeUndefined()
})

test('four bilingual formats preserve episode evidence, denials and gaps across corrections', () => {
  const { set, write, all, view } = history('restrictedMovement', 'skinChanges', 'raynaud', 'oralUlcers')
  set('age', 36)
  set('moveLimited', true)
  set('jointSites', 'left shoulder')
  set('moveExtent', 'some')
  set('moveTasks', 'reaching overhead')
  set('moveCatch', false)
  set('skinEpisode', true, 1)
  write('otherStart', { status: 'answered', value: '2026-04', approximate: true }, 1)
  set('skinSites', 'both cheeks', 1)
  set('skinSun', true, 1)
  set('skinSunDetail', 'after an hour outside', 1)
  set('skinPeel', false, 1)
  set('rayEpisode', true, 2)
  set('raySites', 'left index finger', 2)
  set('rayColours', 'white then blue', 2, 'collateral')
  set('rayDuration', 'ten minutes', 2)
  set('rayCold', true, 2)
  set('rayStress', false, 2)
  set('rayUlcer', true, 2)
  set('oralEpisode', true, 3)
  set('oralSites', 'inner cheek', 3)
  set('oralPain', false, 3)
  set('oralCourse', 'more', 3)
  set('oralPrior', true, 3)
  write('otherSores', { status: 'declined' }, 3)
  write('oralIntervals', { status: 'unsure' }, 3)
  set('connectiveHistory', true)
  set('connectiveTiming', 'before diagnosis', 2)
  const before = all()
  const key = (id: string) => {
    const item = before.items.find((i) => i.view.read(i.q.key)?.id === id)
    if (!item) return 'chief.' + before.episodes.find((e) => e.c.id === id)!.c.episode
    expect(item.view.read(item.q.key)).toMatchObject({ status: 'answered', stale: false })
    expect(item.view.conflicts.has(item.q.key)).toBe(false)
    return (item.c?.episode ?? 'shared') + '.' + item.q.key
  }
  const old = ['moveExtent', 'skinSunDetail', 'rayColours', 'oralCourse'].map(
    (k, i) => view(i).read(k)!.id,
  )
  set('moveLimited', false)
  set('skinSun', false, 1)
  set('rayEpisode', false, 2)
  set('rayUlcer', false, 2)
  write('oralEpisode', { status: 'unsure' }, 3)
  const after = all()
  expect(after.warnings).toEqual([])
  for (const lang of langs) {
    for (const format of formats) {
      const rows = presentAll(before, lang, format)
      const ids = rows.flatMap((l) => l.sources)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((l) => l.sources))
      expect(new Set(ids).size).toBe(ids.length)
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      expect(rows.map((l) => l.text).join(' ')).not.toMatch(/Raynaud|lupus|genital|رينو|الذئبة|تناسلي/i)
      expect(rows.map((l) => l.sources.map(key).join('+') + ' | ' + l.text).join('\n')).toMatchSnapshot(
        lang + ' ' + format,
      )
      const updated = presentAll(after, lang, format)
      for (const id of old) expect(updated.flatMap((l) => l.sources)).not.toContain(id)
      expect(changed(factualOriginal(rows), factualOriginal(updated))).toBe(true)
      expect(updated.map((l) => l.text).join(' ')).not.toMatch(
        /overhead|after an hour outside|white then blue|inner cheek/,
      )
    }
    const cards = reasoning(before, lang).flatMap((e) => e.comparisons)
    expect(cards.map((c) => c.id)).toEqual([
      'movementPattern',
      'skinPattern',
      'rayPattern',
      'oralPattern',
    ])
    expect(cards[3].gaps.map((i) => i.q.key)).toContain('oralIntervals')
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
    const revised = reasoning(after, lang).flatMap((e) => e.comparisons)
    expect(revised.map((t) => t.id)).toEqual(['skinPattern'])
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
  }
})

test('associated skin and mouth descriptions stay with their own episode after edits', () => {
  const { set, view, all, text } = history('skinChanges', 'oralUlcers', 'raynaud')
  const details = [
    [0, 'skinEpisode', 'skinEvolution', 'faded overnight'],
    [0, 'oralEpisode', 'skinOralDetail', 'inside the lower lip'],
    [1, 'oralEpisode', 'oralAppearance', 'three small sores'],
    [1, 'skinEpisode', 'oralSkinDetail', 'spots on both arms'],
    [2, 'rayEpisode', 'rayOther', 'on the walk to work'],
  ] as const
  for (const [i, parent, key, detail] of details) {
    set(parent, true, i)
    set(key, detail, i)
  }
  for (const [i, parent, key, detail] of details) {
    const id = view(i).read(key)!.id
    for (const lang of langs) {
      const rows = presentAll(all(), lang, 'long').filter((l) => l.sources.includes(id))
      expect(rows).toHaveLength(1)
      expect(rows[0].complaintId).toBe(all().episodes[i].c.id)
      expect(rows[0].text).toContain(detail)
    }
    set(parent, false, i)
    expect(view(i).visible).not.toContain(q(key))
    set(parent, true, i)
    expect(view(i).gaps).toContain(q(key))
    for (const lang of langs) expect(text(lang)).not.toContain(detail)
  }
})
