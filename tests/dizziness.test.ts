import { expect, test } from 'vitest'
import { dizzyPaths, suggest } from '../src/content/catalog'
import { byKey, questions } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { reasoning } from '../src/engine/reasoning'
import { applies, resolve } from '../src/engine/session'
import { acknowledge, overview } from '../src/engine/overview'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const languages = ['en', 'ar'] as const
const factual = ['brief', 'standard', 'long'] as const

test('standing and near-faint details are independent of loss and never establish a blood pressure change', () => {
  for (const alias of ['lightheaded', 'dizzy', 'دوخة', 'راسي خفيف'])
    expect(suggest(alias)[0].id).toBe('dizziness')
  const { set, write, view, all } = history('dizziness')
  set('standingTrigger', true)
  set('nearFaint', true)
  set('riseDelay', 'about 20 seconds')
  set('faintSequence', 'fictional queue')
  set('lyingRelief', false)
  set('posturalLosses', 'fictional bed rest')
  set('posturalMeals', 'after lunch')
  write('loss', { status: 'unsure' })
  set('dizzyAwareness', 'fictional recollection')
  expect(all().warnings).toHaveLength(0)
  expect(all().safety.map((i) => i.q.key)).toContain('loss')
  for (const lang of languages) {
    const card = reasoning(all(), lang)[0].comparisons[0]
    expect(card.ref).toBe('dizzyStanding')
    expect(card.differences).toEqual([view().read('lyingRelief')!.id])
    expect(card.gaps.map((i) => i.q.key)).toContain('loss')
    for (const format of factual) {
      const lines = presentAll(all(), lang, format)
      expect(lines.flatMap((l) => l.sources)).toContain(view().read('standingTrigger')!.id)
      expect(lines.map((l) => l.text).join(' ')).not.toMatch(/hypotension|syncope|هبوط ضغط|فقدان الوعي/i)
    }
  }
  set('standingTrigger', false)
  set('nearFaint', false)
  set('loss', false)
  set('standingTrigger', true)
  expect(all().stale).toHaveLength(6)
  expect(reasoning(all(), 'en')[0].comparisons[0].context).toEqual([view().read('loss')!.id])
  expect(view().read('riseDelay')).toBeUndefined()
})

for (const path of dizzyPaths) {
  test(
    path + ' has sourced bilingual questions and reversible independent and compound warnings',
    () => {
      for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path))) {
        expect(referenceFor(q, path) in sources, q.key).toBe(true)
        expect(q.prompt.ar).toMatch(/[ء-ي]/)
        expect(q.prompt.en).toMatch(/[a-z]/)
      }
      const cases: Record<string, string[][]> = {
        dizzyFocal: [
          'suddenFace',
          'suddenSide',
          'suddenSpeech',
          'dizzyConfusion',
          'dizzyLimb',
          'doubleVision',
          'visionLoss',
        ].map((k) => [k]),
        dizzyBalance: [['newUnsteady'], ['hearingLoss']],
        dizzyDanger: [['giHeadache'], ['dizzyNeck'], ['loss'], ['severeHour']],
        dizzySickness: ['giVomit', 'giFever', 'veryNauseous'].map((k) => ['spinning', k]),
        suddenVestibular: ['giNausea', 'giVomit'].map((k) => [
          'dizzySudden',
          'spinning',
          'newUnsteady',
          k,
        ]),
        ongoing: [['now']],
      }
      expect(pathwayAlerts[path].map((r) => r.id)).toEqual(Object.keys(cases))
      for (const [id, sets] of Object.entries(cases))
        for (const keys of sets) {
          const { all, set, write } = history(path, path)
          const warning = () => all().warnings.find((w) => w.rule.id === id)
          expect(warning()).toBeUndefined()
          for (const key of keys) set(key, true, 1)
          const w = warning()!
          expect(w.triggers.map((t) => t.q.key)).toEqual(keys)
          expect(w.triggers.every((t) => t.c.episode === 2)).toBe(true)
          for (const key of keys) {
            write(key, { status: 'unknown' }, 1)
            expect(warning()).toBeUndefined()
            expect(all().safety.some((i) => i.q.key === key && i.c?.episode === 2)).toBe(true)
            set(key, false, 1)
            expect(warning()).toBeUndefined()
            set(key, true, 1)
          }
        }
    },
  )
  test(
    path + ' separates spell length, onset and worsening, withholding contradictions and stale details',
    () => {
      const { all, set, view, write } = history(path)
      set('duration', 'roughly two weeks')
      set('dizzyCourse', 'spells')
      set('spellLength', 'roughly 30 seconds')
      set('spellFrequency', 'twice a day')
      set('betweenSpells', 'fictional interval')
      set('headTrigger', true)
      set('headTriggerDetail', 'fictional roll')
      set('motionWorse', false)
      set('dizzyPrevious', true)
      set('dizzyPreviousDetail', 'fictional previous spell')
      set('dizzyFalls', true)
      set('fallDetail', 'fictional fall')
      for (const lang of languages)
        for (const format of factual) {
          const lines = presentAll(all(), lang, format)
          const ids = lines.flatMap((l) => l.sources)
          for (const key of ['duration', 'spellLength', 'headTrigger', 'motionWorse'])
            expect(ids).toContain(view().read(key)!.id)
          expect(lines.map((l) => l.text).join(' ')).toContain(
            lang === 'ar' ? 'ازدياد الأعراض' : 'worsening existing symptoms',
          )
        }
      set('dizzyCourse', 'single')
      set('spellLength', 'fictional single')
      set('dizzyNow', true)
      set('dizzyPrevious', false)
      set('dizzyFalls', false)
      set('headTrigger', false)
      set('motionWorse', true)
      expect(view().conflicts).toEqual(new Set(['dizzyCourse', 'dizzyNow', 'spellLength']))
      for (const lang of languages)
        for (const format of factual) {
          const lines = presentAll(all(), lang, format)
          expect(lines.map((l) => l.text).join(' ')).not.toMatch(/fictional|30 seconds|twice a day/)
          expect(lines.flatMap((l) => l.sources)).toContain(view().read('motionWorse')!.id)
        }
      set('dizzyNow', false)
      expect(view().conflicts.size).toBe(0)
      set('dizzyCourse', 'continuous')
      expect(view().conflicts.has('dizzyCourse')).toBe(true)
      expect(() => set('spellLength', 'hidden')).toThrow('Inactive')
      set('dizzyCourse', 'mixed')
      write('headTrigger', { status: 'unsure' })
      expect(view().gaps.map((q) => q.key)).toEqual(
        expect.arrayContaining(['headTriggerDetail', 'spellLength', 'betweenSpells', 'spellFrequency']),
      )
      expect(all().stale).toHaveLength(6)
    },
  )
  test(
    path +
      ' keeps headache, blackout and recurrent episodes distinct through disagreement and correction',
    () => {
      const { all, set, view, encounter } = history(path, 'headache', 'syncope', path)
      set('diabetes', true, 1)
      set('rapidPeak', true, 1)
      set('loss', true, 2)
      set('recoveryState', 'incomplete', 2)
      set('giHeadache', false)
      set('loss', false)
      set('spinning', true)
      set('giNausea', true)
      set('dizzySudden', true)
      set('newUnsteady', true, 3)
      expect(all().items.filter((i) => i.q.key === 'diabetes')).toHaveLength(1)
      expect(view().warnings).toHaveLength(0)
      expect(view(1).warnings[0].rule.id).toBe('rapidHeadache')
      expect(view(2).warnings[0].triggers).toContain('recoveryState')
      set('newUnsteady', true)
      set('dizzyChangeTime', 'fictional onset')
      const original = view().read('newUnsteady')!
      const w = all().warnings.find((w) => w.rule.id === 'suddenVestibular')!
      const seen = acknowledge(encounter(), w.fingerprint)
      expect(overview(seen).warnings.find((x) => x.fingerprint === w.fingerprint)?.seen).toBe(true)
      for (const lang of languages) {
        const cards = reasoning(all(), lang)[0].comparisons
        expect(cards[0].support).toEqual([view().read('dizzySudden')!.id, original.id])
        expect(cards[0].context).toContain(view().read('dizzyChangeTime')!.id)
        for (const format of factual) {
          const lines = presentAll(all(), lang, format)
          for (const trigger of w.triggers)
            expect(lines.find((l) => l.sources.includes(trigger.answer.id))?.complaintId).toBe(
              trigger.c.id,
            )
          expect(lines.map((l) => l.text).join(' ')).not.toMatch(/stroke|HINTS|سكتة|فحص|تشخيص/i)
        }
      }
      set('newUnsteady', false, 0, 'collateral')
      expect(all().disputedSafety.map((i) => i.q.key)).toContain('newUnsteady')
      expect(view().warnings).toHaveLength(0)
      for (const lang of languages) {
        expect(reasoning(all(), lang)[0].comparisons).toHaveLength(0)
        for (const format of factual) {
          const lines = presentAll(all(), lang, format)
          expect(lines.flatMap((l) => l.sources)).not.toContain(original.id)
          expect(lines.map((l) => l.text).join(' ')).not.toContain('fictional onset')
        }
      }
      const corrected = resolve(
        encounter(),
        encounter().complaints[0],
        byKey.get('newUnsteady')!,
        original.id,
      )
      expect(overview(corrected).warnings.map((w) => w.rule.id)).toContain('suddenVestibular')
      expect(overview(corrected).stale.map((i) => i.q.key)).toContain('dizzyChangeTime')
      expect(view(1).read('rapidPeak')?.status).toBe('answered')
      expect(view(2).read('loss')?.status).toBe('answered')
    },
  )
}

test('motion alone never establishes positional vertigo and cannot displace a serious comparison', () => {
  for (const alias of ['room spinning', 'vertigo', 'الدنيا تلف فيني', 'الغرفة تدور'])
    expect(suggest(alias)[0].id).toBe('vertigo')
  expect(suggest('دوار').map((p) => p.id)).toEqual(dizzyPaths)
  const { set, all, write, view } = history('vertigo')
  expect(all().warnings).toHaveLength(0)
  set('motionWorse', true)
  set('spinning', true)
  set('spinLength', 'about 15 seconds')
  set('spinAfter', 'fictional residual rocking')
  set('headTrigger', false)
  expect(() => set('positionalSpin', true)).toThrow('Inactive')
  expect(reasoning(all(), 'ar')[0].comparisons).toEqual([])
  set('headTrigger', true)
  set('positionalSpin', true)
  set('spinRepeat', 'fictional turn')
  set('dizzyCourse', 'continuous')
  set('dizzySudden', true)
  set('hearingLoss', true)
  set('earFullness', true)
  set('earSide', 'fictional left')
  set('earSequence', 'fictional timing')
  for (const lang of languages) {
    const cards = reasoning(all(), lang)[0].comparisons
    expect(cards.map((c) => c.id)).toEqual(['posteriorStroke', 'positionalVertigo'])
    expect(cards[1].differences).toEqual([view().read('dizzyCourse')!.id])
    expect(cards[1].context).toContain(view().read('spinLength')!.id)
    for (const format of factual) {
      const lines = presentAll(all(), lang, format)
      expect(lines.map((l) => l.text).join(' ')).not.toMatch(
        /benign|حميد|سكتة|stroke|HINTS|nystagmus|رأرأة|تشخيص/i,
      )
      expect(lines.flatMap((l) => l.sources)).toContain(view().read('positionalSpin')!.id)
    }
  }
  write('spinning', { status: 'unsure' })
  expect(view().visible.map((q) => q.key)).not.toContain('positionalSpin')
  set('hearingLoss', false)
  expect(view().gaps.map((q) => q.key)).toContain('earSide')
  expect(all().warnings).toHaveLength(0)
  expect(all().stale).toHaveLength(6)
  for (const lang of languages) {
    expect(reasoning(all(), lang)[0].comparisons).toHaveLength(0)
    for (const format of factual)
      expect(
        presentAll(all(), lang, format)
          .map((l) => l.text)
          .join(' '),
      ).not.toMatch(/fictional|15 seconds/)
  }
})

test('shared recurrent headache history cannot fill episode timing or overwrite a headache complaint', () => {
  const { set, all, view } = history('vertigo', 'dizziness', 'headache')
  set('recurrentHeadache', true)
  set('rapidPeak', true, 2)
  set('dizzyCourse', 'spells')
  set('headacheRelation', 'fictional earlier')
  set('headacheRelation', 'fictional later', 1)
  set('giHeadache', false)
  expect(all().items.filter((i) => i.q.key === 'recurrentHeadache')).toHaveLength(1)
  const cards = reasoning(all(), 'ar')
  expect(cards[0].comparisons[0].id).toBe('vestibularMigraine')
  expect(cards[0].comparisons[0].context).not.toContain(view(1).read('headacheRelation')!.id)
  expect(cards[1].comparisons).toHaveLength(0)
  set('recurrentHeadache', false, 1)
  expect(all().stale.map((i) => i.c?.episode)).toEqual([1, 2])
  expect(reasoning(all(), 'en')[0].comparisons).toHaveLength(0)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['rapidHeadache'])
})

test('contradictory nausea remains a gap while a direct severe report still warns', () => {
  const { set, all, view } = history('vertigo')
  set('spinning', true)
  set('veryNauseous', true)
  set('giNausea', false)
  expect(view().conflicts).toEqual(new Set(['veryNauseous', 'giNausea']))
  expect(all().warnings[0].rule.id).toBe('dizzySickness')
  for (const lang of languages)
    for (const format of factual)
      expect(
        presentAll(all(), lang, format)
          .map((l) => l.text)
          .join(' '),
      ).not.toMatch(/nausea|غثيان/i)
  set('veryNauseous', false)
  expect(all().conflicts).toHaveLength(0)
  expect(all().warnings).toHaveLength(0)
})
