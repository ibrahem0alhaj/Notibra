import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { resolve } from '../src/engine/session'
import { episodeLabels } from '../src/features/episodeLabels'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const langs = ['en', 'ar'] as const
const formats = ['brief', 'standard', 'long'] as const
const q = (key: string) => byKey.get(key)!

test('a search term or an uncertain appearance cannot supply the source or a confirmed bleed', () => {
  for (const term of ['bleeding', 'nosebleed', 'bleeding gums', 'رعاف', 'نزيف ما يوقف', 'لثتي تنزف'])
    expect(suggest(term)[0].id).toBe('bleeding')
  expect(suggest('rectal bleeding')[0].id).toBe('rectalBleeding')
  const { all, view, set, write, text } = history('bleeding')
  expect(view().visible).not.toContain(q('bleedAmount'))
  write('bleedEpisode', { status: 'unsure' })
  set('bleedLook', 'red streaks')
  set('bleedOrigin', 'unclear')
  set('bleedAmount', 'a few drops')
  expect(view().visible).not.toContain(q('bleedDuration'))
  expect(view().visible).not.toContain(q('bleedStopped'))
  expect(all().warnings).toEqual([])
  for (const lang of langs) {
    expect(reasoning(all(), lang)[0].comparisons).toEqual([])
    expect(text(lang)).toContain('red streaks')
    for (const mode of formats) {
      const amount = presentAll(all(), lang, mode).find((line) =>
        line.sources.includes(view().read('bleedAmount')!.id),
      )
      expect(amount?.text).toContain('a few drops')
      expect(amount?.text).not.toMatch(/blood loss|كمية الدم|فقد الدم/i)
    }
    expect(text(lang)).toContain(lang === 'en' ? 'possible bleeding' : 'احتمال وجود نزف')
  }
  set('bleedEpisode', true)
  expect(view().gaps).toContain(q('bleedAmount'))
  expect(text()).not.toContain('red streaks')
  for (const status of ['declined', 'unknown', 'unsure', 'na', 'unasked'] as const) {
    write('bleedNow', { status })
    expect(view().visible).not.toContain(q('bleedStopped'))
    expect(all().warnings).toEqual([])
  }
  set('bleedNow', false)
  set('bleedStopped', 'overnight')
  set('bleedNow', true)
  expect(view().stale).toContain(q('bleedStopped'))
  expect(text()).not.toContain('overnight')
})

test('site, procedure and recurrence details follow only their own active parent', () => {
  const { all, view, set, text } = history('bleeding')
  set('bleedEpisode', true)
  set('bleedDuration', 'several minutes')
  set('duration', 'three weeks')
  set('bleedTrend', 'varies')
  set('bleedSpontaneous', true)
  for (const [key, child] of [
    ['bleedProcedure', 'bleedDelay'],
    ['bleedNose', 'bleedNoseDetail'],
    ['bleedGums', 'bleedGumsDetail'],
    ['bleedRestart', 'bleedIntervals'],
    ['bleedInjury', 'bleedInjuryDetail'],
    ['bleedPrior', 'bleedPriorDetail'],
  ]) {
    set(key, true)
    set(child, 'old detail')
    expect(view().conflicts.size).toBe(0)
    for (const lang of langs) expect(text(lang)).toContain('old detail')
    set(key, false)
    expect(view().stale).toContain(q(child))
    set(key, true)
    expect(view().gaps).toContain(q(child))
    for (const lang of langs) {
      expect(text(lang)).not.toContain('old detail')
      expect(text(lang)).toContain('several minutes')
      expect(text(lang)).toContain('three weeks')
    }
    set(key, false)
  }
  expect(all().warnings).toEqual([])
})

test('procedure and system-specific danger signals remain independent of a denial or uncertain origin', () => {
  const { all, view, set, write, lines } = history('bleeding')
  set('bleedEpisode', false)
  for (const [key, id] of Object.entries({
    bleedProcedure: 'recentProcedure',
    bloodNow: 'haemCoughConcern',
    haemCough: 'haemCoughConcern',
    haemBlack: 'haemStoolChange',
    haemRectal: 'haemStoolChange',
    vomitBlood: 'possibleVomitBlood',
    possibleUrineBlood: 'urinaryBlood',
  })) {
    write(key, { status: 'unsure' })
    expect(view().safety).toContain(q(key))
    expect(all().warnings).toEqual([])
    set(key, true)
    expect(all().immediate).toBe(true)
    expect(all().warnings.map((w) => [w.rule.id, w.triggers[0].answer.id])).toEqual([
      [id, view().read(key)!.id],
    ])
    expect(view().conflicts.has(key)).toBe(['bleedProcedure', 'haemRectal'].includes(key))
    set(key, false)
    expect(all().warnings).toEqual([])
  }
  for (const key of ['bleedGums', 'bleedNose']) {
    set(key, true)
    set(key + 'Detail', 'in dispute')
    expect(view().conflicts).toEqual(new Set([key, key + 'Detail', 'bleedEpisode']))
    for (const lang of langs) expect(lines(lang).some((l) => l.text.includes('in dispute'))).toBe(false)
    set(key, false)
    expect(view().conflicts.size).toBe(0)
  }
})

test('different entries do not establish overlap and a changed parent invalidates the overlap answer', () => {
  const { all, set, view } = history('easyBruising', 'bleeding')
  set('bruiseEasy', true)
  set('bleedEpisode', true, 1)
  expect(all().warnings).toEqual([])
  for (const i of [0, 1]) expect(view(i).visible).not.toContain(q('haemTogether'))
  set('bruiseEasy', true, 1)
  expect(all().warnings).toEqual([])
  set('haemTogether', true, 1)
  expect(all().warnings[0].triggers.map((t) => [t.c.episode, t.q.key])).toEqual([[2, 'haemTogether']])
  set('bleedEpisode', false, 1)
  expect(all().warnings).toEqual([])
  set('bleedEpisode', true, 1)
  expect(view(1).gaps).toContain(q('haemTogether'))
  expect(all().warnings).toEqual([])
})

test('shared risks link to current bleeding only and medicine timing stays separate across three entries', () => {
  const { set, write, view, all, encounter, text } = history('easyBruising', 'bleeding', 'bleeding')
  set('bleedEpisode', true, 1)
  set('bleedEpisode', true, 2)
  set('bleedSites', 'gums', 1)
  set('bleedSites', 'nose', 2)
  set('bleedNow', false, 1)
  set('antithrombotic', true)
  set('giNsaid', true)
  set('haemDisorder', true)
  expect(all().warnings).toEqual([])
  set('bleedNow', true, 2)
  expect(all().warnings[0].triggers.map((t) => [t.c.episode, t.answer.id])).toEqual([
    [3, view(2).read('bleedNow')!.id],
    [3, all().shared.read('antithrombotic')!.id],
    [3, all().shared.read('haemDisorder')!.id],
  ])
  write('haemDisorder', { status: 'declined' })
  expect(all().warnings[0].triggers).toHaveLength(2)
  for (const [key, child] of [
    ['giNsaid', 'giNsaidTiming'],
    ['antithrombotic', 'bloodMedicineTiming'],
  ]) {
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
    for (let i = 0; i < 3; i++) set(child, 'dose ' + i, i)
    for (let i = 0; i < 3; i++)
      expect(view(i).read(child)).toMatchObject({ value: 'dose ' + i, origin: i + 1 })
    expect(text()).toContain('dose 2')
    set(key, false)
    set(key, true)
    for (let i = 0; i < 3; i++) expect(view(i).gaps).toContain(q(child))
    expect(text()).not.toContain('dose')
  }
  const before = all().shared.read('antithrombotic')!.id
  set('antithrombotic', false, 0, 'collateral')
  expect(all().warnings).toEqual([])
  expect(all().shared.conflicts.has('antithrombotic')).toBe(true)
  const revised = overview(resolve(encounter(), undefined, q('antithrombotic'), before))
  expect(revised.warnings[0].triggers[1].answer.id).toBe(before)
  expect(revised.episodes[2].view.read('bloodMedicineTiming')).toBeUndefined()
  const label = () => episodeLabels(all().episodes)(all().episodes[2].c, 'ar')
  expect(label()).toContain('nose')
  set('bleedSites', 'mouth', 2, 'collateral')
  expect(label()).not.toMatch(/nose|mouth/)
  for (const lang of langs) expect(text(lang)).not.toMatch(/nose|mouth/)
})

test('a denied general bleeding history cannot substantiate a conflicting diagnosis', () => {
  const { all, set, text } = history('bleeding', 'haematemesis')
  set('haemDisorder', true)
  set('haemDiagnosis', 'previous assessment')
  set('bleedingTendency', false)
  expect(all().shared.conflicts).toEqual(new Set(['haemDisorder', 'haemDiagnosis', 'bleedingTendency']))
  expect(text()).not.toContain('previous assessment')
  set('bleedingTendency', true)
  expect(text()).toContain('previous assessment')
})

test('four bilingual formats link to active revisions and separate history, teaching and missing facts after edits', () => {
  const { all, set, write, view } = history('easyBruising', 'bleeding')
  set('age', 41)
  set('newBruises', false)
  set('bruiseEasy', true)
  write('otherStart', { status: 'answered', value: '2026-03', approximate: true })
  set('bruiseSites', 'both shins')
  set('bruiseFrequency', 'weekly')
  set('bruiseBaseline', 'later')
  set('bruiseCount', 0)
  set('bruiseKnock', true)
  set('bruiseMinor', false)
  set('bruiseInjury', 'bumped a chair')
  set('haemFamily', true)
  set('haemRelative', 'uncle with nosebleeds')
  write('haemPeriods', { status: 'declined' })
  set('antithrombotic', true)
  set('bloodMedicineTiming', 'before onset')
  set('bleedEpisode', true, 1)
  set('bleedNow', true, 1)
  set('bleedSites', 'left nostril', 1)
  set('bleedNose', true, 1)
  set('bleedNoseDetail', 'at the front', 1)
  set('bleedAmount', 'two tissues', 1, 'collateral')
  set('bleedDuration', 'about ten minutes', 1)
  set('bleedTrend', 'less', 1)
  set('bleedRestart', true, 1)
  set('bleedIntervals', 'after a short pause', 1)
  set('bleedGums', false, 1)
  set('bloodMedicineTiming', 'earlier today', 1)
  write('bleedSpontaneous', { status: 'unsure' }, 1)
  const before = all()
  const key = (id: string) => {
    const item = before.items.find((i) => i.view.read(i.q.key)?.id === id)
    if (!item) return 'entry.' + before.episodes.find((e) => e.c.id === id)!.c.episode
    expect(item.view.read(item.q.key)).toMatchObject({ status: 'answered', stale: false })
    expect(item.view.conflicts.has(item.q.key)).toBe(false)
    return (item.c?.episode ?? 'shared') + '.' + item.q.key
  }
  const old = [
    view().read('bruiseMinor')!.id,
    view(1).read('bleedAmount')!.id,
    before.shared.read('antithrombotic')!.id,
  ]
  set('bruiseKnock', false)
  set('antithrombotic', false)
  set('bleedNow', false, 1)
  set('bleedNose', false, 1)
  write('bleedEpisode', { status: 'unsure' }, 1)
  const after = all()
  expect(after.warnings).toEqual([])
  for (const lang of langs) {
    for (const format of formats) {
      const rows = presentAll(before, lang, format)
      const ids = rows.flatMap((l) => l.sources)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((l) => l.sources))
      expect(new Set(ids).size).toBe(ids.length)
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      expect(rows.map((l) => l.text).join(' ')).not.toMatch(
        /platelet problems|leukemia|menstrual|اضطرابات الصفائح|ابيضاض|الطمث/i,
      )
      expect(rows.map((l) => l.sources.map(key).join('+') + ' | ' + l.text).join('\n')).toMatchSnapshot(
        lang + ' ' + format,
      )
      const revised = presentAll(after, lang, format)
      for (const id of old) expect(revised.flatMap((l) => l.sources)).not.toContain(id)
      expect(changed(factualOriginal(rows), factualOriginal(revised))).toBe(true)
      expect(revised.map((l) => l.text).join(' ')).not.toMatch(
        /after a short pause|left nostril|two tissues|at the front|bumped a chair|earlier today|before onset/,
      )
    }
    const cards = reasoning(before, lang).flatMap((e) => e.comparisons)
    expect(cards[1].gaps.map((i) => i.q.key)).toContain('bleedSpontaneous')
    expect(
      cards.map((c) => [
        c.title,
        c.pattern,
        c.ref,
        c.support.map(key),
        c.differences.map(key),
        c.context.map(key),
        c.gaps.map((g) => g.q.key),
      ]),
    ).toMatchSnapshot(lang + ' reasoning')
    const revised = reasoning(after, lang).flatMap((e) => e.comparisons)
    expect(revised.map((t) => t.id)).toEqual(['bruisePattern'])
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
  }
})
