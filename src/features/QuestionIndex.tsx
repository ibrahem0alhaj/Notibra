import { L, type Lang, type Question } from '../domain/model'
import type { View } from '../engine/session'
import { display } from '../presentation/report'
import { labels } from './language'

export function QuestionIndex({
  ui,
  group,
  current,
  view,
  pick,
}: {
  ui: Lang
  group: Question[]
  current: Question
  view: View
  pick: (q: Question) => void
}) {
  function summary(q: Question) {
    if (view.conflicts.has(q.key)) return labels.conflict[ui]
    if (view.raw(q)?.stale) return labels.confirm[ui]
    const answer = view.read(q.key)
    const text = display(q, answer, ui)
    // Native options cannot use <bdi>. Keep mixed-direction estimates with their units.
    return q.field.type === 'text' && answer?.status === 'answered' ? '\u2068' + text + '\u2069' : text
  }
  const position = group.indexOf(current) + 1
  const answered = group.filter((q) => !view.gaps.includes(q)).length
  return (
    <div className="questionIndex">
      <div className="between">
        <label htmlFor="questionIndex">{L('Questions & answers', 'الأسئلة والإجابات')[ui]}</label>
        <small aria-live="polite">
          {labels.coverage[ui]}{' '}
          <bdi>
            {answered}/{group.length}
          </bdi>
        </small>
      </div>
      <select
        id="questionIndex"
        value={current.key}
        onChange={(event) => pick(group[event.target.selectedIndex])}
      >
        {group.map((q, i) => (
          <option key={q.key} value={q.key}>
            {i + 1}. {q.label[ui]} · {summary(q)}
          </option>
        ))}
      </select>
      <progress
        value={position}
        max={group.length}
        aria-label={L('Question position', 'موضع السؤال')[ui]}
      />
    </div>
  )
}
