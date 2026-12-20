import { expect, test } from 'vitest'
import { suggest } from '../src/content/catalog'
import { byKey } from '../src/content/questions'
import { reasoning } from '../src/engine/reasoning'
import { presentAll } from '../src/presentation/report'
import { history } from './history'

test('restricted movement separates history of assistance, locking, pain and recovery', () => {
  for (const term of ['limited range of motion', 'ما أقدر أثني ركبتي', 'مفصلي يعلق'])
    expect(suggest(term)[0].id).toBe('restrictedMovement')
  const { view, set, write, all, text } = history('restrictedMovement', 'jointPain')
  write('moveLimited', { status: 'unsure' })
  expect(view().gaps).toContain(byKey.get('moveTasks'))
  expect(view().visible).not.toContain(byKey.get('moveExtent'))
  expect(reasoning(all(), 'ar')[0].comparisons).toEqual([])
  set('moveLimited', true)
  set('moveExtent', 'some')
  set('moveCatch', true)
  set('moveRelease', 'one minute')
  set('moveHelp', true)
  set('moveHelpDetail', 'higher with help')
  set('moveStill', false)
  set('moveReturn', 'yesterday')
  set('moveWeak', false)
  set('moveRepeat', true)
  set('moveLoad', 'overhead activity')
  expect(view().visible).not.toContain(byKey.get('movePain'))
  set('jointAche', true, 1)
  expect(view().visible).not.toContain(byKey.get('movePain'))
  set('jointAche', true)
  set('movePain', false)
  expect(text()).toContain('higher with help')
  expect(text('ar')).toContain('one minute')
  set('moveStill', true)
  set('moveCatch', false)
  set('moveRepeat', false)
  set('moveLimited', false)
  set('moveLimited', true)
  for (const key of ['moveHelp', 'moveExtent', 'movePain', 'moveStill', 'moveCatch', 'moveWeak'])
    expect(view().gaps).toContain(byKey.get(key))
  for (const lang of ['en', 'ar'] as const) {
    expect(text(lang)).not.toMatch(/one minute|higher with help|yesterday|overhead activity/)
    expect(reasoning(all(), lang)[0].comparisons[0].context).toEqual([view().read('jointAche')!.id])
  }
})

test('injury and complete pain block remain visible for urgent review when history conflicts', () => {
  const { view, set, all, write } = history('restrictedMovement', 'restrictedMovement')
  set('moveAfterInjury', true)
  set('jointInjured', false)
  set('jointBlocked', true)
  set('moveLimited', false)
  set('moveLimited', true, 1)
  set('moveTasks', 'other elbow', 1)
  expect(view().conflicts).toEqual(
    new Set(['moveAfterInjury', 'jointInjured', 'jointBlocked', 'moveLimited']),
  )
  expect(all().warnings.map((w) => w.rule.id)).toEqual(['movementInjury', 'jointAcutePain'])
  for (const lang of ['en', 'ar'] as const)
    for (const mode of ['brief', 'standard', 'long'] as const) {
      const rows = presentAll(all(), lang, mode)
      expect(rows.find((l) => l.text.includes('other elbow'))?.complaintId).toBe(all().episodes[1].c.id)
      for (const key of view().conflicts)
        expect(rows.flatMap((l) => l.sources)).not.toContain(view().read(key)!.id)
    }
  set('moveLimited', true)
  set('moveStill', false)
  expect(view().conflicts.has('moveStill')).toBe(true)
  set('jointBlocked', false)
  write('moveAfterInjury', { status: 'unknown' })
  expect(view().safety).toContain(byKey.get('moveAfterInjury'))
  expect(all().warnings).toHaveLength(0)
  set('moveAfterInjury', true)
  expect(all().immediate).toBe(true)
  set('moveAfterInjury', false)
  expect(all().warnings).toHaveLength(0)
})

test('a complete pain block contradicts partial movement or a non-pain limit in the same joint', () => {
  const { set, view, all } = history('restrictedMovement')
  set('jointBlocked', true)
  set('jointAche', true)
  set('moveLimited', true)
  set('moveExtent', 'some')
  set('movePain', false)
  // The most affected joint need not be the one that hurts when several are involved.
  set('jointMultiple', true)
  expect(view().conflicts.size).toBe(0)
  set('jointMultiple', false)
  expect(view().conflicts).toEqual(new Set(['jointBlocked', 'moveExtent', 'movePain']))
  expect(all().immediate).toBe(true)
  const block = view().read('jointBlocked')!.id
  expect(all().warnings[0].triggers[0].answer.id).toBe(block)
  for (const lang of ['en', 'ar'] as const)
    for (const mode of ['brief', 'standard', 'long'] as const) {
      const ids = presentAll(all(), lang, mode).flatMap((line) => line.sources)
      for (const key of view().conflicts) expect(ids).not.toContain(view().read(key)!.id)
    }
  set('movePain', true)
  expect(view().conflicts).toEqual(new Set(['jointBlocked', 'moveExtent']))
  set('moveExtent', 'none')
  expect(view().conflicts.size).toBe(0)
  expect(presentAll(all(), 'ar', 'brief').flatMap((line) => line.sources)).toContain(block)
  set('jointBlocked', false)
  expect(all().warnings).toHaveLength(0)
})
