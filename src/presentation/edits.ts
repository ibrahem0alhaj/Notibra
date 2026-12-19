import { informants, L } from '../domain/model.ts'
import type { Overview } from '../engine/overview.ts'
import { display } from './report.ts'
import type { Lang, Statement } from '../domain/model.ts'
import type { Format } from '../content/formats.ts'
import type { reasoning } from '../engine/reasoning.ts'

export function groupStatements(lines: Statement[]) {
  const groups: Statement[][] = []
  for (const line of lines) {
    const last = groups.at(-1)
    if (last && last[0].section === line.section && last[0].complaintId === line.complaintId)
      last.push(line)
    else groups.push([line])
  }
  return groups
}

// Identity follows the section, not its changing sentence or answer IDs.
export function sectionKey(format: Format, lang: Lang, episode: string | undefined, section: string) {
  return [format, lang, episode ?? 'shared', section].join('/')
}

export type Original = { text: string; sources: string[]; evidence?: string }
export type Edit = { original: Original; title: string; text: string }
export type Edits = Record<string, Edit>

export function factualOriginal(lines: Statement[]): Original {
  return { text: lines.map((l) => l.text).join(' '), sources: lines.flatMap((l) => l.sources) }
}

export function teachingOriginal(
  comparisons: ReturnType<typeof reasoning>[number]['comparisons'],
  fallback: string,
  all: Overview,
  lang: Lang,
): Original {
  // A comparison can still match after its supporting answers change.
  // Keep the before/after evidence readable without copying it into editable prose.
  const listed = new Set(
    comparisons.flatMap((item) => [...item.support, ...item.differences, ...item.context]),
  )
  const gaps = new Set(comparisons.flatMap((item) => item.gaps.map((g) => g.id)))
  const evidence = all.items.flatMap(({ q, view, id }) => {
    const answer = view.read(q.key)
    if (!gaps.has(id) && !(answer && listed.has(answer.id))) return []
    const conflict = view.conflicts.has(q.key)
    const value = conflict ? L('Conflicting accounts', 'تعارض')[lang] : display(q, answer, lang)
    const unit =
      !conflict && q.field.type === 'number' && answer?.status === 'answered'
        ? ' ' + q.field.unit[lang]
        : ''
    const source =
      answer && !conflict ? ' · ' + informants[answer.source][lang] + ' · r' + answer.revision : ''
    return [q.label[lang] + ' · \u2068' + value + unit + '\u2069' + source]
  })
  return {
    evidence: evidence.join('\n'),
    text: comparisons.map((item) => item.title + '\n' + item.pattern).join('\n\n') || fallback,
    sources: comparisons.flatMap((item) => [
      item.id,
      item.ref,
      ...item.support,
      ...item.differences,
      ...item.context,
      ...item.gaps.map(
        ({ id, view, q }) =>
          id + ':' + (view.conflicts.has(q.key) ? 'conflict' : (view.read(q.key)?.id ?? '')),
      ),
    ]),
  }
}

export function changed(before: Original, after: Original) {
  return (
    before.text !== after.text ||
    before.sources.length !== after.sources.length ||
    before.sources.some((source, i) => source !== after.sources[i])
  )
}

// Highlight the changed span in each version, respecting Unicode code points.
export function difference(before: string, after: string) {
  const a = Array.from(before),
    b = Array.from(after)
  let start = 0,
    end = 0
  while (start < Math.min(a.length, b.length) && a[start] === b[start]) start++
  while (end < Math.min(a.length, b.length) - start && a.at(-1 - end) === b.at(-1 - end)) end++
  return {
    prefix: a.slice(0, start).join(''),
    removed: a.slice(start, a.length - end).join(''),
    added: b.slice(start, b.length - end).join(''),
    suffix: a.slice(a.length - end).join(''),
  }
}
