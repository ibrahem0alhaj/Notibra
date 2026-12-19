import { expect, test } from 'vitest'
import { addComplaint, blank, record, project } from '../src/engine/session'
import { overview } from '../src/engine/overview'
import { presentAll } from '../src/presentation/report'
import { regions } from '../src/content/anatomy'

test('region IDs persist by episode and revision, with independent gated spread', () => {
  expect(new Set(regions.map((r) => r.id)).size).toBe(regions.length)
  let e = addComplaint(addComplaint(blank(), 'chest'), 'headache')
  const [a, b] = e.complaints
  const answer = (...regions: string[]) => ({ status: 'answered' as const, value: '', regions })
  expect(() => record(e, a, 'bodyOrigin', answer('unknown'))).toThrow()
  e = record(e, a, 'bodyOrigin', answer('front-chest-left'))
  const prior = project(e, a).read('bodyOrigin')!
  e = record(e, a, 'bodyOrigin', answer('front-chest-right'))
  e = record(e, b, 'bodySpread', answer('back-head'))
  e = record(e, a, 'radiation', { status: 'answered', value: true })
  e = record(e, a, 'whereTo', answer('front-neck', 'back-arm-left'))
  const spread = project(e, a).read('whereTo')!
  for (const lang of ['en', 'ar'] as const) {
    const lines = presentAll(overview(e), lang, 'long')
    expect(lines.flatMap((l) => l.sources)).not.toContain(prior.id)
    expect(lines.find((l) => l.sources.includes(spread.id))?.text).toContain(
      lang === 'en' ? 'Upper arm' : 'العضد',
    )
  }
  e = record(e, a, 'radiation', { status: 'answered', value: false })
  expect(presentAll(overview(e), 'en', 'long').flatMap((l) => l.sources)).not.toContain(spread.id)
  expect(project(e, b).read('bodySpread')).toMatchObject({ regions: ['back-head'] })
  expect(project(e, a).read('bodyOrigin')).toMatchObject({ regions: ['front-chest-right'] })
})
