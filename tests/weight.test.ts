import { expect, test } from 'vitest'
import { suggest, weightPaths } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { referenceFor } from '../src/content/sources'
import { reasoning } from '../src/engine/reasoning'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

const languages = ['en', 'ar'] as const
const factual = ['brief', 'standard', 'long'] as const

test('weight concerns preserve direction, intent and episode without inferring a measurement or a cause', () => {
  for (const term of ['weight loss', 'نحفت', 'فقدان الوزن'])
    expect(suggest(term)[0].id).toBe('weightLoss')
  for (const term of ['gaining weight', 'زاد وزني']) expect(suggest(term)[0].id).toBe('weightGain')
  const { all, view, set, write } = history('weightLoss', 'weightGain', 'weightLoss')
  for (const path of weightPaths) {
    expect(referenceFor(byKey.get('duration')!, path)).toBe(
      path === 'weightLoss' ? 'lossHistory' : 'gainHistory',
    )
  }
  expect(view().visible).not.toContain(byKey.get('gainAmount'))
  expect(view(1).visible).not.toContain(byKey.get('mealAccess'))
  expect(all().warnings).toHaveLength(0)
  expect(view().gaps).toContain(byKey.get('weightDown'))
  set('weightDown', true)
  set('weightStart', '2026-03')
  set('lossAmount', '4 kg / 3 months')
  set('weightAppetite', 'more')
  set('lossIntent', 'partial')
  set('weightUp', true, 1)
  set('gainAmount', '2 kg / 1 month', 1)
  set('gainIntent', 'planned', 1)
  write('pregnancy', { status: 'declined' }, 1)
  set('weightDown', false, 2)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['unplannedLoss'])
  expect(view(2).read('lossIntent')).toBeUndefined()
  for (const lang of languages) {
    for (const format of factual) {
      const lines = presentAll(all(), lang, format)
      const text = lines.map((l) => l.text).join(' ')
      expect(text).toContain('4 kg')
      expect(text).toContain('2 kg')
      expect(text).toContain(lang === 'en' ? 'only partly intentional' : 'مقصودًا جزئيًا')
      expect(text).toContain(lang === 'en' ? 'denies' : 'نُفي')
      expect(text).not.toMatch(/pregnan|fluid retention|حمل|احتباس السوائل|diagnos/i)
      for (const [i, key] of ['lossAmount', 'gainAmount', 'weightDown'].entries())
        expect(lines.find((l) => l.sources.includes(view(i).read(key)!.id))?.complaintId).toBe(
          all().episodes[i].c.id,
        )
    }
    expect(reasoning(all(), lang).map((r) => r.comparisons.map((x) => x.ref))).toEqual([
      ['lossHistory'],
      ['gainHistory'],
      [],
    ])
  }
  set('weightDown', false)
  expect(all().warnings).toHaveLength(0)
  set('weightDown', true)
  expect(view().gaps).toContain(byKey.get('lossIntent'))
  expect(view().stale.map((q) => q.key)).toEqual(['lossIntent', 'lossAmount'])
  for (const lang of languages)
    for (const format of factual) {
      const text = presentAll(all(), lang, format)
        .map((l) => l.text)
        .join(' ')
      expect(text).not.toContain('4 kg')
      expect(text).toContain('2 kg')
    }
})

test('unmeasured estimates, private barriers and associated risk do not depend on a recorded weight', () => {
  const { set, view, all, write, text } = history('weightLoss')
  set('weightMeasured', false)
  set('weightClues', 'fictional loose clothing')
  set('weightMeasured', true)
  set('weightReadings', 'fictional pair')
  set('weightMeasured', false)
  expect(view().read('weightClues')).toBeUndefined()
  set('mealAccess', true)
  set('mealBarriers', 'fictional barrier')
  write('mealAccess', { status: 'declined' })
  set('weightDown', true)
  set('lossIntent', 'unplanned')
  for (const key of ['giFever', 'nightSweats', 'swallowTrouble']) {
    set(key, true)
    expect(
      all()
        .warnings.find((w) => w.rule.id === 'lossAssociated')
        ?.triggers.map((t) => t.q.key),
    ).toEqual(['weightDown', key])
    set(key, false)
    expect(all().warnings.map((w) => w.rule.id)).toEqual(['unplannedLoss'])
  }
  set('lossIntent', 'planned')
  expect(all().warnings).toHaveLength(0)
  for (const lang of languages) expect(text(lang)).not.toContain('fictional')
})

test('independent acute changes survive disagreement and correction of a gain history', () => {
  const { all, set, view, write } = history('weightGain')
  set('weightUp', true)
  set('gainIntent', 'unplanned')
  set('suddenGain', true)
  set('oedemaNow', true)
  set('gainSwelling', 'fictional ankles')
  set('dyspNow', true)
  expect(all().warnings.map((w) => w.rule.id)).toEqual([
    'suddenGain',
    'currentSwellingBreath',
    'unplannedGain',
  ])
  set('weightUp', false)
  expect(view().conflicts).toEqual(new Set(['suddenGain', 'weightUp']))
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['suddenGain', 'currentSwellingBreath'])
  for (const lang of languages)
    for (const format of factual) {
      const ids = presentAll(all(), lang, format).flatMap((l) => l.sources)
      expect(ids).not.toContain(view().read('suddenGain')!.id)
      expect(ids).not.toContain(view().read('weightUp')!.id)
      expect(ids).toContain(view().read('dyspNow')!.id)
    }
  set('suddenGain', false)
  write('oedemaNow', { status: 'unsure' })
  expect(view().read('gainSwelling')).toBeUndefined()
  expect(all().warnings).toHaveLength(0)
  set('giBreathing', true)
  set('giAlertness', true)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['giAlertness', 'giBreathing'])
  set('giBreathing', false)
  set('giAlertness', false)
  expect(all().warnings).toHaveLength(0)
})
