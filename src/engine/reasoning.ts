import type { Lang } from '../domain/model.ts'
import { pathsFor } from '../content/episodeFamilies.ts'
import { teaching } from '../content/teaching.ts'
import { templateVersion } from '../content/formats.ts'
import type { Overview } from './overview.ts'
import { evidence, keys } from './rules.ts'

// A separate read-only projection. Do not interpret complaint labels, prose,
// warnings or acknowledgements as evidence for a differential.
export function reasoning(all: Overview, lang: Lang) {
  return all.episodes.map(({ c, view }) => {
    const read = (key: string) => (view.conflicts.has(key) ? undefined : view.read(key))
    const paths = pathsFor(c)
    const topics = teaching.filter((t) => paths.some((p) => t.paths.includes(p)))
    const comparisons = topics.flatMap((t) => {
      const matched = evidence(t.when, read)
      if (!matched.length) return []
      const support = new Set(matched)
      const differences = new Set(t.contrast ? evidence(t.contrast, read) : [])
      const context = new Set<string>()
      const relevant = new Set([...keys(t.when), ...t.compare, ...t.context])
      for (const key of t.compare) {
        const a = read(key)
        if (a?.status === 'answered') (a.value === true ? support : differences).add(key)
      }
      for (const key of t.context) {
        const a = read(key)
        if (a?.status !== 'answered') continue
        if (!differences.has(key)) context.add(key)
      }
      const ids = (fields: Set<string>) => Array.from(fields, (key) => read(key)!.id)
      return [
        {
          kind: 'educational' as const,
          id: t.id,
          complaintId: c.id,
          language: lang,
          templateVersion,
          version: t.version,
          ref: t.ref,
          checked: t.checked,
          title: t.title[lang],
          pattern: t.pattern[lang],
          support: ids(support),
          differences: ids(differences),
          context: ids(context),
          gaps: all.gaps.filter((i) => (!i.c || i.c === c) && relevant.has(i.q.key)),
        },
      ]
    })
    return { c, covered: topics.length > 0, comparisons }
  })
}
