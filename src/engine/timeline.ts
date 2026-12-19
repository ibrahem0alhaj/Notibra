import { starts, durations, type dateProblems } from '../content/timeline.ts'
import type { Answer, Complaint, Question } from '../domain/model.ts'
import type { View } from './session.ts'

type Event = {
  c?: Complaint
  view: View
  start: Question
  duration?: Question
  problems: Set<keyof typeof dateProblems>
}

// Compare only whole calendar strings. A partial date denotes an interval,
// never a day to display or save. No wall clock, locale guessing or prose parsing.
function calendar(answer?: Answer) {
  if (answer?.status !== 'answered') return
  const text = String(answer.value)
    .trim()
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
  if (!/^\d{4}(-\d{1,2}(-\d{1,2})?)?$/.test(text)) return
  const [year, month, day] = text.split('-').map(Number)
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  if (
    !year ||
    (month !== undefined && !(month >= 1 && month <= 12)) ||
    (day !== undefined && !(day >= 1 && day <= days[month - 1]))
  )
    return 'invalid'
  if (answer.approximate) return
  return {
    first: year * 10000 + (month ?? 1) * 100 + (day ?? 1),
    last: year * 10000 + (month ?? 12) * 100 + (day ?? days[(month ?? 12) - 1]),
  }
}

export function timeline(episodes: { c: Complaint; view: View }[], shared: View) {
  const events: Event[] = episodes.map(({ c, view }) => ({
    c,
    view,
    problems: new Set(),
    start: view.visible.find((q) => starts.has(q.key))!,
    duration: view.visible.find((q) => durations.has(q.key)),
  }))
  events.push({
    view: shared,
    start: shared.visible.find((q) => q.key === 'visitDate')!,
    problems: new Set(),
  })
  const dates = events.map(({ view, start }) => calendar(view.read(start.key)))
  dates.forEach((date, i) => {
    if (!date) return
    if (date === 'invalid') {
      events[i].problems.add('invalid')
      return
    }
    for (let j = 0; j < i; j++) {
      const prior = dates[j]
      if (!prior || prior === 'invalid' || prior.first <= date.last) continue
      const issue = events[i].c ? 'order' : 'visit'
      events[i].problems.add(issue)
      events[j].problems.add(issue)
    }
  })
  return events
}
