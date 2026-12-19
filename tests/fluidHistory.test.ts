import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { questions, byKey } from '../src/content/questions'
import { pathwayAlerts, referenceFor, sources } from '../src/content/sources'
import { acknowledge, overview } from '../src/engine/overview'
import { applies, record, resolve } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'
import { answered, history } from './history'

const paths = ['orthopnoea', 'oedema'] as const

test('bilingual search is a proposal only and dedicated episode questions have references', () => {
  for (const term of ['orthopnea', 'orthopnoea', 'يضيق نفسي إذا انسدحت', 'wake up breathless'])
    expect(suggest(term)[0].id).toBe('orthopnoea')
  for (const term of ['edema', 'swollen ankles', 'peripheral oedema', 'تورّم الساقين', 'رجلي وارمة'])
    expect(suggest(term)[0].id).toBe('oedema')
  for (const path of paths) {
    const { all, text, lines } = history(path)
    expect(all().warnings).toEqual([])
    expect(all().done).toBe(1)
    expect(lines()).toHaveLength(1)
    expect(text()).toMatch(/concern/)
    expect(text()).not.toMatch(/reports|denies|orthopnoea|oedema|heart failure/i)
    expect(text('ar')).not.toMatch(/تفيد|لا يوجد|نُفي|أُبلغ|قصور القلب/)
    for (const q of questions.filter((q) => q.scope === 'complaint' && applies(q, path)))
      expect(Object.keys(sources)).toContain(referenceFor(q, path))
  }
})

test('lying flat and waking are independent, including zero pillows, unavailable answers and re-entry', () => {
  const { set, write, all, view, text } = history('orthopnoea')
  const gaps = () => all().gaps.map((i) => i.q.key)
  expect(all().queue[0].q.key).toBe('speech')
  expect(gaps()).not.toContain('pillows')
  const baseline = all().total
  for (const status of ['unasked', 'unknown', 'unsure', 'declined', 'na'] as const) {
    write('flat', { status })
    expect(all().total).toBe(baseline)
    expect(all().safety.some((i) => i.q.key === 'flat')).toBe(status !== 'na')
    expect(text()).not.toMatch(/lying flat|pillows|denies/)
  }
  set('wake', true)
  set('wakeGasping', true)
  set('wakeDelay', 'about two hours')
  set('wakeRelief', true)
  set('wakeRecovery', 'several minutes')
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['wake', 'wakeGasping'])
  expect(gaps()).not.toContain('sitRelief')
  set('flat', true)
  expect(gaps()).toEqual(expect.arrayContaining(['flatDelay', 'pillows', 'sitRelief', 'flatWorse']))
  expect(gaps()).not.toContain('sitDelay')
  set('pillows', 0)
  set('usualPillows', 1)
  for (const invalid of [-1, 1.5, 31]) expect(() => set('pillows', invalid)).toThrow('Invalid')
  set('sitRelief', true)
  set('sitDelay', 'a few moments')
  set('flatWorse', true)
  expect(text()).toMatch(/comfort was 0/)
  expect(text('ar')).toContain('لتسهيل التنفس 0')
  expect(all().warnings).toHaveLength(2)
  set('flat', false)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['wakeGasping'])
  expect(text()).toContain('denies worse breathing when lying flat')
  expect(text()).toMatch(/two hours.*several minutes/)
  expect(text()).not.toMatch(/pillow|few moments|new or worsening|nocturnal dyspnoea|diagnosis/i)
  expect(text('ar')).not.toMatch(/الوسائد|few moments/)
  set('flat', true)
  expect(view().read('pillows')).toBeUndefined()
  expect(gaps()).toContain('pillows')
  expect(all().stale.map((i) => i.q.key)).toContain('sitDelay')
  set('sitRelief', true)
  expect(gaps()).toContain('sitDelay')
  set('wake', false)
  expect(all().warnings).toEqual([])
  expect(text()).not.toMatch(/several minutes|two hours|gasping/)
  expect(text('ar')).not.toMatch(/لهاث|several minutes/)
})

test('changing sides closes only dependent branches, including left to right and intermittent swelling', () => {
  const { set, write, all, view, text } = history('oedema')
  const gaps = () => all().gaps.map((i) => i.q.key)
  expect(all().queue[0].q.key).toBe('oedemaBreath')
  set('legSide', 'left')
  set('legTender', true)
  set('legExtent', 'to left knee')
  set('armSide', 'right')
  set('armExtent', 'right hand')
  set('dependent', false)
  set('oedemaCourse', 'variable')
  set('oedemaIntervals', true)
  set('oedemaFrequency', 'twice weekly')
  set('dailyPattern', 'mostly evenings')
  expect(text()).toMatch(/left only.*left knee.*right hand.*twice weekly.*mostly evenings/)
  expect(text('ar')).toContain('اليسرى فقط')
  expect(gaps()).not.toContain('legDifference')
  expect(all().warnings[0].triggers.map((t) => t.q.key)).toEqual(['legSide', 'legTender'])
  set('legSide', 'right')
  expect(gaps()).toEqual(expect.arrayContaining(['legTender', 'legExtent', 'dependent']))
  expect(all().warnings).toEqual([])
  expect(text()).not.toMatch(/left knee|tenderness|standing/)
  set('legUnexplained', true)
  set('legSide', 'both')
  expect(all().warnings).toEqual([])
  expect(gaps()).toContain('legDifference')
  expect(gaps()).not.toContain('legTender')
  set('legDifference', 'right')
  expect(text()).toContain('greater on the right')
  expect(text('ar')).toContain('أشد في الجهة اليمنى')
  set('oedemaCourse', 'better')
  write('legSide', { status: 'declined' })
  expect(text()).not.toMatch(/twice weekly|greater on|one-sided|neither|lower limb/i)
  expect(text('ar')).not.toMatch(/twice weekly|أشد في الجهة/)
  expect(text()).toMatch(/right hand.*mostly evenings/)
  expect(view().read('oedemaIntervals')).toBeUndefined()
  set('legSide', 'neither')
  expect(gaps()).not.toContain('legExtent')
  expect(text()).toContain('neither side')
  expect(text()).not.toMatch(/pitting|DVT|infection|assessment|heart failure/i)
})

test('shared history is counted once, event evidence stays local and disputed sources require review', () => {
  const { all, view, set, lines, text, encounter } = history(
    'orthopnoea',
    'dyspnoea',
    'oedema',
    'oedema',
  )
  for (const key of ['heartFailure', 'kidneyDisease', 'activeCancer', 'sleepApnoea', 'vte', 'meds'])
    expect(all().items.filter((i) => i.q.key === key)).toHaveLength(1)
  expect(all().items.filter((i) => i.q.key === 'flat')).toHaveLength(2)
  expect(
    all()
      .safety.filter((i) => i.q.key === 'wake')
      .map((i) => i.c?.episode),
  ).toEqual([1])
  expect(all().safety.filter((i) => i.q.key === 'swelling')).toHaveLength(2)
  set('flat', true)
  set('pillows', 3)
  set('flat', false, 1)
  set('oedemaNow', true, 2)
  set('oedemaNow', false, 3)
  set('heartFailure', true, 0, 'collateral')
  const shared = view(3).read('heartFailure')!
  expect(view(0).read('heartFailure')).toBe(shared)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['oedemaHistory'])
  expect(all().warnings[0].triggers.map((t) => t.c.episode)).toEqual([3, 3])
  expect(view(1).read('pillows')).toBeUndefined()
  for (const lang of ['en', 'ar'] as const) {
    const output = lines(lang)
    expect(output.filter((l) => l.sources.includes(shared.id))).toHaveLength(1)
    expect(output.find((l) => l.sources.includes(shared.id))?.text).toMatch(/informant|المرافق/)
    const expected = all().items.flatMap(({ q, view }) => view.read(q.key)?.id ?? [])
    expect(
      output
        .filter((l) => l.section !== 'chief')
        .flatMap((l) => l.sources)
        .sort(),
    ).toEqual(expected.sort())
    expect(output.find((l) => l.sources.includes(view(0).read('pillows')!.id))?.complaintId).toBe(
      encounter().complaints[0].id,
    )
  }
  set('heartFailure', false, 3, 'patient')
  expect(all().disputedSafety.map((i) => i.q.key)).toEqual(['heartFailure'])
  expect(all().warnings).toEqual([])
  expect(text()).not.toContain('heart failure')
  expect(text('ar')).not.toContain('قصور القلب')
  const reconciled = resolve(encounter(), undefined, byKey.get('heartFailure')!, shared.id)
  expect(overview(reconciled).warnings[0].rule.id).toBe('oedemaHistory')
  expect(presentAll(overview(reconciled), 'en').some((l) => l.sources.includes(shared.id))).toBe(true)
})

test('concurrent swelling and breathing require two explicit current accounts, with independent seen history', () => {
  const { all, view, set, write, text, encounter } = history('oedema', 'orthopnoea', 'dyspnoea', 'chest')
  set('oedemaNow', true)
  set('wake', true, 1)
  set('flat', true, 1)
  set('dyspNow', false, 2)
  write('dyspNow', { status: 'unsure' }, 1)
  expect(all().warnings).toEqual([])
  set('dyspNow', true, 1)
  const [joint] = all().warnings
  expect(joint.rule.id).toBe('currentSwellingBreath')
  expect(joint.triggers.map((t) => t.c.episode)).toEqual([1, 2])
  const seen = acknowledge(encounter(), joint.fingerprint)
  expect(overview(seen).warnings[0].seen).toBe(true)
  set('dyspNow', true, 2)
  set('now', true, 3)
  expect(all().warnings.filter((w) => w.rule.id === 'currentChestBreath')).toHaveLength(2)
  set('dyspNow', false, 1, 'collateral')
  expect(view(1).disputes.has('dyspNow')).toBe(true)
  const pairs = () => all().warnings.filter((w) => w.rule.id === 'currentSwellingBreath')
  expect(pairs().map((w) => w.triggers.map((t) => t.c.episode))).toEqual([[1, 3]])
  write('oedemaNow', { status: 'unknown' })
  expect(pairs()).toEqual([])
  expect(text()).not.toMatch(/caused by|heart failure|both reported now|while swelling/)
})

test('direct concerns stay visible while inconsistent breathing statements are excluded', () => {
  const { all, set, text } = history('orthopnoea')
  set('speech', true)
  set('dyspNow', false)
  set('pinkFroth', true)
  set('cough', true)
  set('productive', false)
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['speech', 'pinkFroth'])
  expect(all().conflicts).toHaveLength(4)
  expect(text()).not.toMatch(/preventing speech|current breathlessness|frothy|sputum/)
  expect(text('ar')).not.toMatch(/يمنع الكلام|بلغم/)
  set('dyspNow', true)
  set('productive', true)
  expect(all().conflicts).toEqual([])
  expect(text()).toMatch(/preventing speech.*frothy.*sputum production/)
})

test('every routed alert and alternative reverses, carries exact evidence and requires a fresh acknowledgement', () => {
  const routes: Record<string, string[]> = {
    speech: ['speech'],
    dyspRest: ['dyspRest'],
    dyspPain: ['dyspPain'],
    respBlood: ['blood'],
    flatChange: ['flatWorse'],
    wakeGasping: ['wakeGasping'],
    pinkFroth: ['pinkFroth'],
    colourChange: ['colourChange'],
    breathSingleLeg: ['singleLeg'],
    suddenGain: ['suddenGain'],
    oedemaCardiopulmonary: ['oedemaBreath', 'oedemaChest'],
    oedemaAcute: ['oedemaSudden', 'oedemaPain', 'oedemaSevere'],
    oedemaInflammation: ['oedemaHot', 'oedemaFever'],
    oedemaUnilateral: ['legTender', 'legUnexplained'],
    oedemaSpread: ['extraSwelling'],
    oedemaHistory: ['heartFailure'],
  }
  const parents: Record<string, string> = {
    dyspRest: 'dyspNow',
    flatChange: 'flat',
    wakeGasping: 'wake',
    breathSingleLeg: 'swelling',
    oedemaUnilateral: 'legSide',
    oedemaHistory: 'oedemaNow',
  }
  for (const path of [...paths, 'dyspnoea'] as const) {
    for (const rule of pathwayAlerts[path]) {
      for (const key of routes[rule.id]) {
        const { all, set, write, encounter } = history(path, path)
        const parent = parents[rule.id]
        if (parent) set(parent, parent === 'legSide' ? 'left' : true, 1)
        write(key, { status: 'unknown' }, 1)
        expect(all().warnings).toEqual([])
        expect(all().safety.some((i) => i.q.key === key && (!i.c || i.c.episode === 2))).toBe(true)
        set(key, true, 1)
        const [warning] = all().warnings
        expect(warning.rule.id).toBe(rule.id)
        expect(warning.triggers.map((t) => t.q.key)).toEqual(
          parent && rule.id !== 'dyspRest' ? [parent, key] : [key],
        )
        expect(warning.triggers.every((t) => t.c.episode === 2)).toBe(true)
        const seen = acknowledge(encounter(), warning.fingerprint)
        expect(overview(seen).warnings[0].seen).toBe(true)
        const episode = seen.complaints[1]
        const corrected = record(seen, episode, key, answered(false))
        expect(overview(corrected).warnings).toEqual([])
        const renewed = record(corrected, episode, key, answered(true))
        expect(renewed.seen).toHaveLength(1)
        const [next] = overview(renewed).warnings
        expect(next.fingerprint).not.toBe(warning.fingerprint)
        expect(next.seen).toBe(false)
      }
    }
  }
})
