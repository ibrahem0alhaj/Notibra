import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { reasoning } from '../src/engine/reasoning'
import { changed, factualOriginal, teachingOriginal } from '../src/presentation/edits'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const q = (key: string) => byKey.get(key)!
const langs = ['en', 'ar'] as const
const factual = ['brief', 'standard', 'long'] as const

test('severe shaking requires a direct report, independent of cold, a fever complaint or its teeth question', () => {
  for (const term of ['rigours', 'shaking chills', 'رجفة قوية', 'نوافض', 'أسناني تضرب ببعض'])
    expect(suggest(term)[0].id).toBe('rigors')
  for (const term of ['shivering', 'رجفة برد'])
    expect(suggest(term).map((s) => s.id)).toEqual(['chills', 'rigors'])
  const { set, view, all, write, text } = history('rigors', 'fever', 'rigors')
  set('rigors', true, 1)
  expect(text()).toContain('possible severe shaking')
  expect(text('ar')).toContain('احتمال حدوث رجفة شديدة')
  for (const status of ['unasked', 'unknown', 'unsure', 'declined', 'na'] as const) {
    write('shakeEpisode', { status })
    expect(view().safety.includes(q('shakeEpisode'))).toBe(status !== 'na')
    expect(view().visible.includes(q('shakeDescription'))).toBe(['unknown', 'unsure'].includes(status))
    expect(view().visible).not.toContain(q('shakeTeeth'))
    expect(all().warnings).toEqual([])
    expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
  }
  set('chillEpisode', false)
  set('shakeEpisode', true)
  expect(view().visible).not.toContain(q('shakeOverlap'))
  expect(view().read('shakeTeeth')).toBeUndefined()
  expect(view(2).read('shakeEpisode')).toBeUndefined()
  expect(view(1).read('rigors')).toMatchObject({ value: true })
  expect(all().warnings[0].triggers.map((t) => t.c.episode)).toEqual([1])
  set('shakeEpisode', false)
  expect(all().warnings).toEqual([])
})

test('cold, shaking, distribution, recurrence and recovery require their own evidence', () => {
  const { set, view, all, write } = history('rigors')
  set('shakeEpisode', true)
  set('chillEpisode', true)
  expect(view().gaps).toContain(q('shakeOverlap'))
  set('shakeOverlap', true)
  set('shakeSequence', 'cold')
  set('chillShiver', false)
  expect(view().conflicts).toEqual(new Set(['chillShiver', 'shakeOverlap', 'shakeSequence']))
  set('chillEpisode', false)
  expect(view().read('shakeSequence')).toBeUndefined()
  set('shakeDistribution', 'part')
  set('shakeSites', 'arms')
  set('shakeDistribution', 'whole')
  expect(view().visible).not.toContain(q('shakeSites'))
  set('shakeDistribution', 'varies')
  expect(view().gaps).toContain(q('shakeSites'))
  set('shakeRepeated', true)
  set('shakeFrequency', 'three spells')
  set('shakeTeeth', false)
  write('shakeNow', { status: 'unsure' })
  expect(view().visible).not.toContain(q('shakeRecovery'))
  set('shakeNow', false)
  set('shakeRecovery', false)
  set('shakeResidual', 'sleepy afterwards')
  set('shakeNow', true)
  expect(view().read('shakeResidual')).toBeUndefined()
  set('shakeEpisode', false)
  expect(view().conflicts).toEqual(new Set(['shakeEpisode', 'shakeNow']))
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['shakeNow'])
  for (const lang of langs) {
    expect(reasoning(all(), lang)[0].comparisons).toEqual([])
    for (const format of factual) {
      const rows = presentAll(all(), lang, format)
      expect(rows.flatMap((r) => r.sources)).not.toContain(view().read('shakeNow')!.id)
      expect(rows.map((r) => r.text).join(' ')).not.toMatch(/arms|three spells|sleepy afterwards/)
    }
  }
  set('shakeNow', false)
  set('shakeEpisode', true)
  for (const key of ['shakeRecovery', 'shakeTeeth', 'shakeRepeated', 'shakeDistribution']) {
    expect(view().gaps).toContain(q(key))
    expect(view().stale).toContain(q(key))
  }
})

test('a direct witness has separate provenance and a disputed denial cannot hide a safety observation', () => {
  const { set, view, all, encounter } = history('rigors')
  set('shakeWitness', true)
  expect(() => set('shakeAccount', 'not witnessed', 0, 'patient')).toThrow('Witness account required')
  set('shakeAccount', 'both arms moving')
  set('shakeUnresponsive', true)
  set('shakeWitnessRecovery', 'responded after one minute')
  expect(view().read('shakeAccount')?.source).toBe('collateral')
  const seen = overview(acknowledge(encounter(), all().warnings[0].fingerprint))
  expect(seen.warnings[0].seen).toBe(true)
  expect(seen.immediate).toBe(true)
  set('shakeAwareness', false)
  expect(view().conflicts).toEqual(
    new Set(['shakeAwareness', 'shakeUnresponsive', 'shakeWitnessRecovery']),
  )
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['shakeUnresponsive'])
  for (const lang of langs) {
    const ids = presentAll(all(), lang).flatMap((l) => l.sources)
    for (const key of view().conflicts) expect(ids).not.toContain(view().read(key)!.id)
  }
  set('shakeAwareness', true)
  set('shakeAwarenessDetail', 'lost track of time')
  set('shakeWitness', false)
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['shakeAwareness'])
  set('shakeAwareness', false)
  expect(all().warnings).toEqual([])
  set('shakeWitness', true)
  for (const key of [
    'shakeAccount',
    'shakeUnresponsive',
    'shakeAwarenessDetail',
    'shakeWitnessRecovery',
  ]) {
    expect(view().read(key)).toBeUndefined()
    expect(view().stale).toContain(q(key))
  }
})

test.each(['chills', 'rigors'] as const)(
  'all %s safety routes cite only supporting facts and reverse when a required input changes',
  (path) => {
    const cases: [string, string[]][] = [
      ['giAlertness', ['giAlertness']],
      ['giBreathing', ['giBreathing']],
      ['infectionDecline', ['rapidDecline']],
      ['severeShaking', ['shakeNow']],
      ['severeShaking', ['shakeEpisode']],
      ['spellAwareness', ['shakeAwareness']],
      ['spellAwareness', ['shakeUnresponsive']],
      ['persistentCold', ['coldStill']],
      ['spellTransfusion', ['spellTransfusion']],
      ['chillFever', ['chillEpisode', 'giFever']],
    ]
    for (const key of ['infectionUnwell', 'surfaceFever']) {
      cases.push(
        ['infectionImmunity', [key, 'feverImmune']],
        ['infectionImmunity', [key, 'immuneHistory', 'immuneDuring']],
      )
    }
    expect(new Set(cases.map(([id]) => id))).toEqual(new Set(pathwayAlerts[path].map((r) => r.id)))
    for (const [id, keys] of cases) {
      const { set, all, write } = history(path)
      if (keys.includes('shakeUnresponsive')) set('shakeWitness', true)
      for (const key of keys) {
        expect(all().warnings).toEqual([])
        set(key, true)
      }
      const [w] = all().warnings
      expect(w.rule.id).toBe(id)
      expect(w.triggers.map((t) => t.q.key)).toEqual(keys)
      expect(w.rule.review).toBe('draft')
      expect(w.rule.refs.length).toBeGreaterThan(0)
      for (const lang of langs)
        for (const format of factual) {
          const ids = presentAll(all(), lang, format).flatMap((r) => r.sources)
          for (const t of w.triggers) expect(ids).toContain(t.answer.id)
        }
      write(keys.at(-1)!, { status: 'unknown' })
      expect(all().warnings).toEqual([])
    }
  },
)

test('bilingual factual and teaching formats retain episode and shared evidence through corrections', () => {
  const { set, write, all, view } = history('chills', 'rigors')
  set('chillEpisode', true)
  set('chillLength', 'five minutes')
  set('chillRepeated', true)
  set('chillDays', 0)
  set('chillShiver', false)
  set('coldSetting', true)
  set('coldDetail', 'outdoors')
  set('giFever', true)
  set('spellFeverTiming', 'hot later')
  set('immuneHistory', true)
  set('immuneDuring', false)
  set('shakeEpisode', true, 1)
  set('shakeNow', false, 1)
  set('shakeLength', 'two minutes', 1)
  set('chillEpisode', true, 1)
  set('shakeOverlap', false, 1)
  set('shakeRecovery', false, 1)
  set('shakeResidual', 'tired afterwards', 1)
  set('shakeWitness', true, 1)
  set('shakeAccount', 'hands shaking', 1)
  set('shakeUnresponsive', false, 1)
  set('infectionUnwell', true, 1)
  set('immuneDuring', true, 1)
  write('giFever', { status: 'unknown' }, 1)
  expect(view(1).read('immuneHistory')!.id).toBe(view().read('immuneHistory')!.id)
  expect(referenceFor(q('otherStart'), 'rigors')).toBe('rigorPattern')
  const before = all()
  const refs = new Map(before.episodes.map(({ c }) => [c.id, 'entry.' + c.episode]))
  for (const { q, c, view } of before.items) {
    const a = view.read(q.key)
    if (a?.status === 'answered') refs.set(a.id, (c?.episode ?? 'shared') + '.' + q.key)
  }
  const key = (id: string) => {
    expect(refs.has(id)).toBe(true)
    return refs.get(id)!
  }
  set('giFever', false)
  set('coldSetting', false)
  set('immuneHistory', false)
  set('shakeEpisode', false, 1)
  set('shakeWitness', false, 1)
  const after = all()
  expect(after.warnings).toEqual([])
  expect(before.warnings).toHaveLength(3)
  for (const lang of langs) {
    for (const format of factual) {
      const rows = presentAll(before, lang, format)
      const ids = rows.flatMap((l) => l.sources)
      expect(ids).toEqual(presentAll(before, 'en', format).flatMap((l) => l.sources))
      expect(new Set(ids).size).toBe(ids.length)
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      expect(rows.map((l) => l.text).join(' ')).not.toMatch(/sepsis|seizure|إنتان|صرع/i)
      expect(rows.map((l) => l.sources.map(key).join('+') + ' | ' + l.text).join('\n')).toMatchSnapshot(
        lang + ' ' + format,
      )
      const revised = presentAll(after, lang, format)
      expect(changed(factualOriginal(rows), factualOriginal(revised))).toBe(true)
      expect(revised.map((r) => r.text).join(' ')).not.toMatch(
        /outdoors|hot later|two minutes|hands shaking|tired afterwards/,
      )
    }
    const cards = reasoning(before, lang).flatMap((e) => e.comparisons)
    expect(cards[1].gaps.map((g) => g.q.key)).toContain('giFever')
    expect(cards[1].differences.map(key)).toEqual(['2.shakeOverlap'])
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
    expect(revised.map((c) => c.id)).toEqual(['chillComparison'])
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
  }
})
