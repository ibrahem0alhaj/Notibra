import { useState } from 'react'
import { CircleHelp, MessageCircle, Check, CornerDownRight } from 'lucide-react'
import { type Question, type Input, type Answer, L } from '../domain/model'
import { rationale } from '../content/sources'
import { accepts } from '../engine/session'
import { display, yes, no, states } from '../presentation/report'
import { labels, direction, type Languages } from './language'
type Props = {
  q: Question
  a?: Answer
  languages: Languages
  save: (input: Input) => void
  conflict: boolean
}
export function QuestionCard({ q, a, languages, save, conflict }: Props) {
  const [draft, setDraft] = useState('')
  const [help, setHelp] = useState(false)
  const { ui, patient } = languages
  const field = q.field
  const value = a && !a.stale && a.status === 'answered' ? a.value : undefined
  const status = a && !a.stale ? a.status : 'unasked'
  const stateLabel = L('Answer status', 'حالة الإجابة')[ui]
  function pick(v: string | boolean, label: string) {
    return (
      <button
        key={String(v)}
        type="button"
        aria-pressed={value === v}
        className="option"
        onClick={() => save({ status: 'answered', value: v })}
      >
        {value === v && <Check />}
        {label}
      </button>
    )
  }
  return (
    <article
      tabIndex={-1}
      id={'q-' + q.key}
      aria-labelledby={'title-' + q.key}
      className={'question card ' + (conflict ? 'conflict' : '')}
    >
      <div className="between">
        <h3 id={'title-' + q.key}>
          {q.gate && <CornerDownRight className="inline accent" />} {q.label[ui]}
        </h3>
        <button
          className="icon"
          aria-label={L('Why ask?', 'لماذا نسأل؟')[ui]}
          aria-expanded={help}
          onClick={() => setHelp(!help)}
        >
          <CircleHelp />
        </button>
      </div>
      {help && (
        <div className="hint">
          {rationale(q.ref)[ui]}{' '}
          <small>
            {' '}
            · {q.ref} · {labels.unreviewed[ui]}
          </small>
        </div>
      )}
      <p className="prompt" lang={patient} dir={direction(patient)}>
        <MessageCircle />
        {q.prompt[patient]}
      </p>
      {a?.stale && (
        <div className="hint">
          {labels.inactive[ui]} · <bdi>{display(q, a, ui)}</bdi>{' '}
          <button className="link" onClick={() => save(a)}>
            {labels.confirm[ui]}
          </button>
        </div>
      )}
      {conflict && (
        <p role="alert" className="danger">
          {labels.conflict[ui]}
        </p>
      )}
      <div className="answers">
        {field.type === 'binary' && (
          <>
            {pick(true, yes[ui])}
            {pick(false, no[ui])}
            <button
              className="option"
              aria-pressed={status === 'unknown'}
              onClick={() => save({ status: 'unknown' })}
            >
              {states.unknown[ui]}
            </button>
          </>
        )}
        {field.type === 'choice' && Object.entries(field.options).map(([v, text]) => pick(v, text[ui]))}
        {field.type === 'text' && (
          <input
            dir="auto"
            className="entry"
            autoComplete="off"
            spellCheck={false}
            aria-label={q.label[ui]}
            maxLength={200}
            placeholder={L('Fictional details only', 'تفاصيل افتراضية فقط')[ui]}
            value={String(value ?? '')}
            onChange={(event) => {
              const text = event.target.value
              save(text.trim() ? { status: 'answered', value: text } : { status: 'unasked' })
            }}
          />
        )}
        {field.type === 'number' && (
          <label className="number">
            <input
              aria-label={q.label[ui]}
              value={value === undefined ? draft : String(value)}
              type="number"
              inputMode="numeric"
              min={field.min}
              max={field.max}
              placeholder={field.min + '–' + field.max}
              onChange={(event) => {
                const target = event.currentTarget
                setDraft('')
                const next = target.valueAsNumber
                if (target.value === '' || accepts(q, next))
                  save(target.value === '' ? { status: 'unasked' } : { status: 'answered', value: next })
                else {
                  setDraft(target.value)
                  save({ status: 'unasked' })
                }
              }}
            />
            {field.unit[ui]}{' '}
            {draft && (
              <small className="danger">
                {field.min} – {field.max}
              </small>
            )}
          </label>
        )}
        <select
          className="state"
          aria-label={stateLabel + ' · ' + q.label[ui]}
          value={status === 'answered' ? '' : status}
          onChange={(e) => {
            setDraft('')
            save({ status: e.target.value as Exclude<Input['status'], 'answered'> })
          }}
        >
          <option value="" disabled>
            {L('Change status', 'تغيير الحالة')[ui]}
          </option>
          {Object.entries(states).map(([k, l]) => (
            <option key={k} value={k}>
              {l[ui]}
            </option>
          ))}
        </select>
      </div>
    </article>
  )
}
