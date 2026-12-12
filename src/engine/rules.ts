import type { Answer, Predicate } from '../domain/model.ts'
export type Truth = boolean | 'unknown'
export function keys(p: Predicate): string[] {
  if ('key' in p) return [p.key]
  if (p.op === 'not') return keys(p.term)
  return p.terms.flatMap(keys)
}
export type Lookup = (key: string) => Answer | undefined
export function evaluate(p: Predicate, read: Lookup): Truth {
  switch (p.op) {
    case 'not': {
      const value = evaluate(p.term, read)
      return value === 'unknown' ? value : !value
    }
    case 'all':
    case 'any': {
      const results = p.terms.map((t) => evaluate(t, read))
      const decisive = p.op === 'any'
      return results.includes(decisive) ? decisive : results.includes('unknown') ? 'unknown' : !decisive
    }
    default: {
      const a = read(p.key)
      if (p.op === 'state') return (a?.status ?? 'unasked') === p.value
      if (a?.status !== 'answered') return 'unknown'
      return p.op === 'eq'
        ? a.value === p.value
        : typeof a.value === 'number'
          ? a.value > p.value
          : 'unknown'
    }
  }
}

// Return the supporting leaves of satisfied rules, not unrelated alternatives.
export function evidence(p: Predicate, read: Lookup): string[] {
  if (evaluate(p, read) !== true) return []
  if ('key' in p) return [p.key]
  if (p.op === 'not') return keys(p.term)
  return p.terms.flatMap((t) => evidence(t, read))
}
