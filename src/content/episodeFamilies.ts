import type { Complaint, Symptom } from '../domain/model.ts'
import {
  jointPaths,
  urinaryPaths,
  waterPaths,
  emesisPaths,
  swallowPaths,
  spellPaths,
  stoolPaths,
  musclePaths,
  deficitPaths,
  movementPaths,
  neuroEvents,
  dizzyPaths,
  sleepPaths,
  haemPaths,
  fatiguePallorPaths,
  nodeSweatPaths,
  surfacePaths,
  habitPaths,
} from './catalog.ts'

// Only a deliberate choice of one history with the same timing and sites
// can share these questions. A timeline link alone never changes scope.
// Each family uses a single start / duration pair and compatible definitions.
export const episodeFamilies: readonly (readonly Symptom[])[] = [
  jointPaths,
  urinaryPaths,
  waterPaths,
  emesisPaths,
  swallowPaths,
  spellPaths,
  [...stoolPaths, 'haematemesis'],
  ['diarrhoea', ...habitPaths],
  musclePaths,
  [...deficitPaths, ...movementPaths],
  neuroEvents,
  dizzyPaths,
  sleepPaths,
  haemPaths,
  fatiguePallorPaths,
  nodeSweatPaths,
  surfacePaths,
  ['chest', 'pleuritic'],
  ['claudication', 'exercise'],
  ['cough', 'fever', 'dyspnoea', 'wheeze', 'orthopnoea', 'sputum', 'haemoptysis'],
]

export function pathsFor(c: Complaint): Symptom[] {
  return [c.symptom, ...(c.additional ?? []).map((item) => item.symptom)]
}

export function companions(c: Complaint) {
  const current = pathsFor(c)
  return (episodeFamilies.find((family) => family.includes(c.symptom)) ?? []).filter(
    (path) => !current.includes(path),
  )
}

export function canCombine(a: Complaint, b: Complaint) {
  if (a.id === b.id) return false
  const allowed = [...pathsFor(a), ...companions(a)]
  return pathsFor(b).every((p) => allowed.includes(p))
}
