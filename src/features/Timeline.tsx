import { useState } from 'react'
import { ArrowUp, ArrowDown, CalendarDays, Link2, PencilLine } from 'lucide-react'
import {
  L,
  informants,
  type Complaint,
  type Encounter,
  type Informant,
  type Lang,
  type Question,
} from '../domain/model'
import { approximate, dateProblems } from '../content/timeline'
import { defaultSource, record, resolve } from '../engine/session'
import { move, position, relate } from '../engine/episodes'
import type { Overview } from '../engine/overview'
import { display, states } from '../presentation/report'
import { entryLabel, type Scope } from './episodeLabels'
import { labels as t } from './language'

type Props = {
  e: Encounter
  all: Overview
  scope: Scope
  ui: Lang
  update: (next: Encounter) => void
  jump: (q: Question, c?: Complaint) => void
}
type Event = Overview['events'][number]
const eventId = (event: Event) => event.c?.id ?? 'visit'

function TimeField({ e, all, ui, jump, update, event, q }: Props & { event: Event; q: Question }) {
  const { view, c } = event
  const [slot, setSlot] = useState<string>()
  const entries = view.accounts(q)?.entries ?? []
  const sources = (Object.keys(informants) as Informant[]).filter(
    (s) => !entries.some((a) => a.source === s),
  )
  const active = view.read(q.key)
  const source = defaultSource(q, all.shared.read('informant'))
  const selected = slot ?? (active ? String(entries.indexOf(active)) : entries.length ? '0' : source)
  const index = sources.includes(selected as Informant) ? entries.length : Number(selected)
  const a = entries[index]
  const author = a?.source ?? (selected as Informant)
  const value = a?.status === 'answered' ? String(a.value) : ''
  const estimate = a?.status === 'answered' && !!a.approximate
  const conflict = view.conflicts.has(q.key)
  function write(text: string, approx = estimate) {
    // A correction can reopen a dispute. Keep typing into the chosen account.
    setSlot(String(index))
    update(
      record(
        e,
        c,
        q.key,
        text.trim()
          ? { status: 'answered', value: text, approximate: approx ? true : undefined }
          : { status: 'unasked' },
        author,
        a?.id,
      ),
    )
  }
  return (
    <fieldset className="timeField">
      <legend>{q.label[ui]}</legend>
      <div className="between">
        <select
          aria-label={t.sourceLabel[ui] + ' · ' + q.label[ui]}
          value={a ? String(index) : author}
          onChange={(ev) => setSlot(ev.target.value)}
        >
          {entries.map((answer, i) => (
            <option key={i} value={i}>
              {informants[answer.source][ui]} · r{answer.revision}
            </option>
          ))}
          {sources.map((s) => (
            <option key={s} value={s}>
              {entries.length ? '+ ' : ''}
              {informants[s][ui]}
            </option>
          ))}
        </select>
        <button type="button" className="link" onClick={() => jump(q, c)}>
          {t.interview[ui]}
        </button>
      </div>
      <input
        type="text"
        dir="auto"
        autoComplete="off"
        spellCheck={false}
        aria-label={q.label[ui]}
        maxLength={200}
        value={value}
        aria-invalid={conflict}
        placeholder={value ? undefined : display(q, a, ui)}
        onChange={(ev) => write(ev.target.value)}
      />
      <div className="answers">
        <button
          type="button"
          className="option"
          aria-pressed={estimate}
          disabled={!value}
          onClick={() => write(value, !estimate)}
        >
          {approximate[ui]}
        </button>
        <button
          type="button"
          className="option"
          aria-pressed={a?.status === 'unknown'}
          onClick={() => {
            setSlot(String(index))
            update(record(e, c, q.key, { status: 'unknown' }, author, a?.id))
          }}
        >
          {states.unknown[ui]}
        </button>
      </div>
      {view.disputes.has(q.key) && (
        <div>
          <strong className="danger">{t.conflict[ui]}</strong>
          {entries
            .filter((x) => x.status !== 'unasked')
            .map((x) => (
              <button
                type="button"
                key={x.id}
                className="row"
                onClick={() => {
                  setSlot(undefined)
                  update(resolve(e, c, q, x.id))
                }}
              >
                <span>
                  {L('Use this account', 'اعتماد هذه الإفادة')[ui]} · {informants[x.source][ui]} · r
                  {x.revision}
                  {x.origin && x.origin !== c?.episode && ' · ' + entryLabel(x.origin, ui)}
                  <small>
                    <bdi>{display(q, x, ui)}</bdi>
                  </small>
                </span>
              </button>
            ))}
        </div>
      )}
    </fieldset>
  )
}

export function Timeline(props: Props) {
  const { e, all, ui, scope, update } = props
  const { events } = all
  const [form, setForm] = useState(false)
  const [selected, select] = useState<string>()
  const current = events.find((event) => eventId(event) === selected)
  const active = current ?? events[0]
  const caption = (event: Event) => (event.c ? scope(event.c, ui) : event.start.label[ui])
  const linked = (a: Complaint, b: Complaint) =>
    a !== b && e.related.some((pair) => pair.includes(a.id) && pair.includes(b.id))
  const title = L('Clinical timeline', 'التسلسل الزمني للحالة')[ui]
  const issues = events.filter(
    ({ view, start, duration }) =>
      view.conflicts.has(start.key) || (duration && view.conflicts.has(duration.key)),
  )
  function problems(event: Event) {
    return [...event.problems].map((issue) => (
      <small className="danger" key={issue}>
        {dateProblems[issue][ui]}
      </small>
    ))
  }
  function editor(event: Event) {
    const { c, start, duration } = event
    return (
      <div className="timeEditor" key={eventId(event)}>
        {form && c && e.complaints.length > 1 && (
          <label>
            {L('Position', 'الترتيب')[ui]}
            <select
              value={e.complaints.indexOf(c)}
              onChange={(ev) => {
                select(c.id)
                update(position(e, c, Number(ev.target.value)))
              }}
            >
              {e.complaints.map((other, i) => (
                <option key={other.id} value={i}>
                  {i + 1}
                </option>
              ))}
            </select>
          </label>
        )}
        <TimeField {...props} event={event} q={start} />
        {duration && <TimeField {...props} event={event} q={duration} />}
        {c && e.complaints.length > 1 && (
          <fieldset>
            <legend>
              <Link2 className="inline" /> {L('Related complaints', 'شكاوى مرتبطة')[ui]}
            </legend>
            {e.complaints
              .filter((other) => other !== c)
              .map((other) => (
                <label className="termChoice" key={other.id}>
                  <input
                    type="checkbox"
                    checked={linked(c, other)}
                    onChange={() => update(relate(e, c, other))}
                  />
                  {scope(other, ui)}
                </label>
              ))}
          </fieldset>
        )}
      </div>
    )
  }
  return (
    <details className="card timeline">
      <summary>
        <CalendarDays className="inline" />
        {title}
        {!!issues.length && (
          <span className="danger">
            {' '}
            · {t.missing[ui]} ({issues.length})
          </span>
        )}
      </summary>
      <div className="answers">
        <button className="option" aria-pressed={!form} onClick={() => setForm(false)}>
          {L('Graphic', 'المخطط')[ui]}
        </button>
        <button
          className="option"
          aria-pressed={form}
          onClick={() => {
            select(eventId(active))
            setForm(true)
          }}
        >
          {L('Form', 'النموذج')[ui]}
        </button>
      </div>
      <small>
        {
          L(
            'Arrange by reported onset. Spacing does not imply elapsed time. Enter YYYY-MM-DD, a partial date or the original wording.',
            'رتّب حسب البداية المذكورة. المسافات لا تمثّل المدة. أدخل التاريخ بصيغة سنة-شهر-يوم أو تاريخًا جزئيًا أو العبارة الأصلية.',
          )[ui]
        }
      </small>
      <div role="status">{!!issues.length && t.conflict[ui]}</div>
      {form ? (
        <form onSubmit={(ev) => ev.preventDefault()}>
          <label>
            {L('Event', 'الحدث')[ui]}
            <select value={eventId(active)} onChange={(ev) => select(ev.target.value)}>
              {events.map((event) => (
                <option value={eventId(event)} key={eventId(event)}>
                  {caption(event)}
                </option>
              ))}
            </select>
          </label>
          {problems(active)}
          {editor(active)}
        </form>
      ) : (
        <ol aria-label={title}>
          {events.map((event, i) => {
            const { c, view, start, duration } = event
            const name = caption(event)
            const summary = (q: Question) =>
              view.disputes.has(q.key) ? t.conflict[ui] : display(q, view.read(q.key), ui)
            return (
              <li key={eventId(event)}>
                <div className="between">
                  <button
                    className="timeNode"
                    aria-expanded={current === event}
                    onClick={() => select(current === event ? undefined : eventId(event))}
                  >
                    <span>
                      {name} <PencilLine className="inline" />
                      {c?.symptom === 'other' && (
                        <small>
                          <bdi>{c.wording}</bdi>
                        </small>
                      )}
                      <small>
                        <bdi>{summary(start)}</bdi>
                      </small>
                      {duration && (
                        <small>
                          {duration.label[ui]} · <bdi>{summary(duration)}</bdi>
                        </small>
                      )}
                    </span>
                  </button>
                  {c && e.complaints.length > 1 && (
                    <div className="flex">
                      {([-1, 1] as const).map((d) => (
                        <button
                          key={d}
                          className="icon"
                          disabled={!e.complaints[i + d]}
                          aria-label={
                            (d === -1 ? L('Earlier', 'أسبق') : L('Later', 'لاحق'))[ui] + ' · ' + name
                          }
                          onClick={() => update(move(e, c, d))}
                        >
                          {d === -1 ? <ArrowUp /> : <ArrowDown />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {problems(event)}
                {c &&
                  e.complaints
                    .filter((other) => linked(c, other))
                    .map((other) => (
                      <small key={other.id}>
                        <Link2 className="inline" /> {scope(other, ui)}
                      </small>
                    ))}
                {current === event && editor(event)}
              </li>
            )
          })}
        </ol>
      )}
    </details>
  )
}
