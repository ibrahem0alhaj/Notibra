import { expect, test } from 'vitest'
import { eventPaths, suggest } from '../src/content/catalog'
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

test('contact is not the interviewee’s illness or a diagnosis and notification is independent', () => {
  for (const term of ['sick contact', 'contact history', 'مخالطة', 'خالطت مريض'])
    expect(suggest(term)[0].id).toBe('contactHistory')
  const { all, set, view, write, text } = history('contactHistory', 'fever')
  expect(text()).toContain('possible infectious contact')
  expect(text('ar')).toContain('احتمال مخالطة')
  expect(referenceFor(q('eventStart'), 'contactHistory')).toBe('contactPattern')
  write('contactEpisode', { status: 'unsure' })
  set('contactAccount', 'someone coughing with fever')
  set('contactNotification', true)
  set('contactFollowup', 'telephone review')
  expect(view().visible).not.toContain(q('contactSetting'))
  expect(view(1).read('contact')).toBeUndefined()
  for (const key of ['contactCough', 'surfaceFever', 'contactTB'])
    expect(view().read(key)).toBeUndefined()
  expect(reasoning(all(), 'en')[0].comparisons).toEqual([])
  expect(all().warnings).toEqual([])
  set('contactEpisode', false)
  expect(text()).not.toContain('someone coughing')
  expect(text()).toContain('telephone review')
  set('contactNotification', false)
  expect(text()).not.toContain('telephone review')
})

test('contact settings, repeated encounters, care and clusters need fresh details after correction', () => {
  const { set, view, text } = history('contactHistory')
  set('contactEpisode', true)
  for (const [setting, key] of [
    ['work', 'contactWork'],
    ['home', 'contactHome'],
    ['other', 'contactSettingDetail'],
  ]) {
    set('contactSetting', setting)
    expect(view().gaps).toContain(q(key))
    set(key, 'old setting')
    set('contactSetting', 'social')
    expect(view().visible).not.toContain(q(key))
    expect(text()).not.toContain('old setting')
  }
  for (const [parent, key] of [
    ['contactRepeated', 'contactFrequency'],
    ['contactCare', 'contactCareDetail'],
    ['contactCluster', 'contactClusterDetail'],
    ['contactCough', 'contactCoughCourse'],
  ]) {
    set(parent, true)
    set(key, 'old detail')
    set(parent, false)
    expect(view().visible).not.toContain(q(key))
    set(parent, true)
    expect(view().stale).toContain(q(key))
    expect(view().read(key)).toBeUndefined()
  }
  set('contactSetting', 'home')
  expect(view().stale).toContain(q('contactHome'))
})

test('a contradictory general denial withholds both statements but preserves direct TB warning evidence', () => {
  const { set, view, all, write, encounter } = history('contactHistory')
  set('contactEpisode', false)
  write('contactTB', { status: 'unknown' })
  expect(view().gaps).toContain(q('contactTBDetail'))
  expect(all().warnings).toEqual([])
  set('contactTB', true)
  set('contactTBDetail', 'old account')
  expect(view().conflicts).toEqual(new Set(['contactEpisode', 'contactTB', 'contactTBDetail']))
  const w = all().warnings[0]
  expect(w.rule.id).toBe('tbContactReview')
  expect(w.triggers.map((t) => t.q.key)).toEqual(['contactTB'])
  expect(overview(acknowledge(encounter(), w.fingerprint)).warnings[0].seen).toBe(true)
  for (const lang of langs) {
    expect(reasoning(all(), lang)[0].comparisons).toEqual([])
    for (const f of factual)
      expect(presentAll(all(), lang, f).flatMap((l) => l.sources)).toEqual([
        encounter().complaints[0].id,
      ])
  }
  set('contactEpisode', true)
  expect(view().conflicts.size).toBe(0)
  set('contactTB', false)
  expect(all().warnings).toEqual([])
  expect(view().read('contactTBDetail')).toBeUndefined()
})

test.each(eventPaths)(
  '%s retains independent safety reports, shared immune history and separate repeated episodes',
  (path) => {
    const { set, all, view, write } = history(path, path, 'chills')
    const seen = new Set<string>()
    for (const [key, id] of [
      ['giBreathing', 'giBreathing'],
      ['giAlertness', 'giAlertness'],
      ['rapidDecline', 'infectionDecline'],
    ]) {
      set(key, true, 1)
      const w = all().warnings[0]
      expect(w.rule.id).toBe(id)
      expect(w.triggers.map((t) => t.c.episode)).toEqual([2])
      seen.add(id)
      write(key, { status: 'unknown' }, 1)
      expect(all().warnings).toEqual([])
      expect(view(1).safety).toContain(q(key))
    }
    set('immuneHistory', true)
    expect(view(2).read('immuneHistory')!.id).toBe(view().read('immuneHistory')!.id)
    expect(all().items.filter((i) => i.q.key === 'immuneHistory')).toHaveLength(1)
    expect(referenceFor(q('immuneHistory'), path)).toBe('infectionTreatment')
    set('immuneDuring', true)
    set('eventStart', '2026-02')
    set('eventDuration', 'two days')
    expect(view(1).read('eventStart')).toBeUndefined()
    for (const key of ['surfaceFever', 'infectionUnwell']) {
      set(key, true, 1)
      expect(all().warnings).toEqual([])
      set('immuneDuring', true, 1)
      const w = all().warnings[0]
      expect(w.rule.id).toBe('infectionImmunity')
      expect(w.triggers.map((t) => [t.q.key, t.c.episode])).toEqual([
        [key, 2],
        ['immuneHistory', 2],
        ['immuneDuring', 2],
      ])
      seen.add(w.rule.id)
      set('immuneDuring', false, 1)
      expect(all().warnings).toEqual([])
      set('feverImmune', true, 1)
      expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual([key, 'feverImmune'])
      set('feverImmune', false, 1)
      set(key, false, 1)
    }
    set('immuneHistory', false)
    set('immuneHistory', true)
    expect(view().stale).toContain(q('immuneDuring'))
    const specific = pathwayAlerts[path].filter((rule) => !seen.has(rule.id))
    expect(specific.map((r) => r.id)).toEqual(
      (
        {
          vaccinationHistory: ['vaccineAirway', 'priorReactionReview'],
          animalExposure: ['animalReview'],
          foodWaterExposure: ['rapidFluidLoss', 'bloodyLoose', 'giIntake', 'abdSeverity'],
          travelHistory: ['travelFever'],
          exposureHistory: ['recentFluidExposure'],
          contactHistory: ['tbContactReview'],
        } as Record<string, string[]>
      )[path],
    )
  },
)

test('four bilingual formats preserve evidence and drop withdrawn details across histories', () => {
  const { all, set } = history('travelHistory', 'exposureHistory', 'contactHistory')
  set('immuneHistory', true)
  set('tripTaken', true)
  set('tripNights', 0)
  set('tripRoute', 'coastal region')
  set('tripFever', true)
  set('tripFeverCourse', 'on return')
  set('surfaceFever', false)
  set('exposureConcern', true, 1)
  set('usedSharp', true, 1)
  set('fluidTime', 'two hours earlier', 1)
  set('sharpDetail', 'finger', 1)
  set('exposureWork', false, 1)
  set('contactEpisode', true, 2)
  set('contactTB', true, 2)
  set('contactSetting', 'home', 2)
  set('contactHome', 'shared kitchen', 2)
  set('contactRepeated', false, 2)
  set('immuneDuring', true, 2)
  set('infectionUnwell', true, 2)
  const before = all()
  expect(before.warnings).toHaveLength(4)
  const names = new Map(before.episodes.map(({ c }) => [c.id, 'entry.' + c.episode]))
  for (const { q, view, c } of before.items) {
    const a = view.read(q.key)
    if (a?.status === 'answered') names.set(a.id, (c?.episode ?? 'shared') + '.' + q.key)
  }
  const name = (id: string) => {
    expect(names.has(id)).toBe(true)
    return names.get(id)!
  }
  set('tripTaken', false)
  set('usedSharp', false, 1)
  set('contactTB', false, 2)
  set('contactEpisode', false, 2)
  set('immuneHistory', false)
  const after = all()
  expect(after.warnings).toEqual([])
  for (const lang of langs) {
    for (const f of factual) {
      const rows = presentAll(before, lang, f)
      const ids = rows.flatMap((l) => l.sources)
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids).toEqual(presentAll(before, 'en', f).flatMap((l) => l.sources))
      for (const w of before.warnings) for (const t of w.triggers) expect(ids).toContain(t.answer.id)
      expect(rows.map((l) => l.text).join(' ')).not.toMatch(
        /malaria|ملاريا|HIV|sepsis|إنتان|transmission|انتقال العدوى/i,
      )
      expect(rows.map((l) => l.sources.map(name).join('+') + ' | ' + l.text).join('\n')).toMatchSnapshot(
        lang + ' ' + f,
      )
      const revised = presentAll(after, lang, f)
      expect(changed(factualOriginal(rows), factualOriginal(revised))).toBe(true)
      expect(revised.map((l) => l.text).join(' ')).not.toMatch(
        /coastal region|on return|finger|two hours earlier|shared kitchen/,
      )
    }
    const cards = reasoning(before, lang).flatMap((r) => r.comparisons)
    expect(cards).toHaveLength(3)
    expect(
      cards.map((c) => [
        c.title,
        c.pattern,
        c.ref,
        c.support.map(name),
        c.differences.map(name),
        c.context.map(name),
        c.gaps.map((g) => g.q.key),
      ]),
    ).toMatchSnapshot(lang + ' reasoning')
    const revised = reasoning(after, lang).flatMap((r) => r.comparisons)
    expect(revised.map((c) => c.id)).toEqual(['exposureComparison'])
    expect(revised[0].context).toEqual([])
    expect(
      changed(teachingOriginal(cards, '', before, lang), teachingOriginal(revised, '', after, lang)),
    ).toBe(true)
  }
})
