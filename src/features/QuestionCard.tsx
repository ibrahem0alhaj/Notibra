import { mentalPaths } from '../content/catalog'
import { interviewReminder } from '../content/mentalHistory'
import { approximate, isTiming } from '../content/timeline'
import { BodyMap, type RelatedMap } from './BodyMap'
import { mapped } from '../content/anatomy'
import { useState } from 'react'
import { CircleHelp, MessageCircle, Check, CornerDownRight } from 'lucide-react'
import {
  type Question,
  type Input,
  type Answer,
  type Symptom,
  type Accounts,
  type Informant,
  informants,
  L,
} from '../domain/model'
import { rationale, referenceFor } from '../content/sources'
import { accepts, defaultSource } from '../engine/session'
import { display, yes, no, states } from '../presentation/report'
import { entryLabel } from './episodeLabels'
import { labels, direction, type Languages } from './language'
type Props = {
  q: Question
  relatedMap?: RelatedMap
  drafts: Record<string, string>
  accounts?: Accounts
  current?: Answer
  historySource?: Answer
  symptom?: Symptom
  resolve: (id: string) => void
  languages: Languages
  save: (input: Input, source: Informant, id?: string, partial?: string) => void
  conflict: boolean
}
export function QuestionCard({
  q,
  relatedMap,
  drafts,
  accounts,
  current,
  historySource,
  symptom,
  languages,
  save: commit,
  conflict,
  resolve,
}: Props) {
  const [help, setHelp] = useState(false)
  const { ui, patient } = languages
  const entries = accounts?.entries ?? []
  const [slot, setSlot] = useState<number>()
  const [informant, setInformant] = useState<Informant>()
  const selected = entries.findIndex((x) => x.id === current?.id)
  const index = slot ?? (selected >= 0 ? selected : 0)
  const a = entries[index]
  const source = a?.source ?? informant ?? defaultSource(q, historySource)
  // An out-of-range partial number is never an answer. Tie it to the exact
  // unasked account so changing sources or revising the answer cannot leak it.
  const draft = a && !a.stale && a.status === 'unasked' ? (drafts[a.id] ?? '') : ''
  const privateInterview =
    q.scope === 'encounter'
      ? q.relevantTo?.some((path) => mentalPaths.includes(path))
      : symptom && mentalPaths.includes(symptom)
  const ref = referenceFor(q, symptom)
  function save(input: Input, partial?: string) {
    commit(input, source, a?.id, partial)
  }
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
        {label}
      </button>
    )
  }
  return (
    <article
      tabIndex={-1}
      id={'q-' + q.key}
      aria-labelledby={'title-' + q.key}
      aria-describedby={(privateInterview ? 'private-' + q.key + ' ' : '') + 'prompt-' + q.key}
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
          {q.section === 'anatomy'
            ? L(
                'Record only reported locations, if relevant. Example from pain history:',
                'سجّل فقط المواضع المذكورة إن كانت ذات صلة. مثال من تاريخ الألم:',
              )[ui]
            : rationale(ref)[ui]}{' '}
          {ref !== 'practice' && (
            <small>
              · <bdi>{ref}</bdi>
              {privateInterview && (
                <>
                  {' '}
                  · <bdi>privateInterview</bdi>
                </>
              )}
            </small>
          )}
        </div>
      )}
      {privateInterview && (
        <div className="hint" id={'private-' + q.key}>
          <small>{interviewReminder[ui]}</small>
        </div>
      )}
      <p id={'prompt-' + q.key} className="prompt" lang={patient} dir={direction(patient)}>
        <MessageCircle />
        {q.prompt[patient]}
      </p>
      <div className="accounts">
        <small>
          {q.witness && L('Direct witness', 'شاهد مباشر')[ui] + ' · '}
          {q.scope === 'encounter' && labels.shared[ui] + ' · '}
          {labels.sourceLabel[ui]} · {informants[source][ui]}
        </small>
        <details
          hidden={q.witness && entries.length < 2}
          open={conflict || entries.length > 1 ? true : undefined}
        >
          <summary>{labels.reviewSources[ui]}</summary>
          <small>
            {
              L(
                'Choose whose answer to edit. A different source adds a separate account.',
                'اختر مصدر الإجابة لتعديلها. تغيير المصدر يضيف إفادة منفصلة.',
              )[ui]
            }
          </small>
          <div className="chips">
            {entries.map((x, i) => (
              <div key={i}>
                <button
                  aria-pressed={index === i}
                  className="option"
                  onClick={() => {
                    setSlot(i)
                  }}
                >
                  {informants[x.source][ui]} {x.origin && entryLabel(x.origin, ui)} · r{x.revision} ·{' '}
                  <bdi>{display(q, x, ui)}</bdi>
                  {x.stale && labels.inactive[ui]}
                  {accounts?.selected === x.id && <Check />}
                </button>
                {entries.length > 1 && x.status !== 'unasked' && accounts?.selected !== x.id && (
                  <button
                    className="link"
                    onClick={() => {
                      setSlot(i)
                      resolve(x.id)
                    }}
                  >
                    {x.stale ? labels.confirm[ui] : L('Use this account', 'اعتماد هذه الإفادة')[ui]} · r
                    {x.revision}
                  </button>
                )}
              </div>
            ))}
            {(Object.keys(informants) as Informant[])
              .filter(
                (s) =>
                  !q.witness &&
                  !(q.observerOnly && s === 'patient') &&
                  !entries.some((x) => x.source === s),
              )
              .map((s) => (
                <button
                  className="option"
                  key={s}
                  aria-pressed={source === s}
                  onClick={() => {
                    setSlot(entries.length)
                    setInformant(s)
                  }}
                >
                  {informants[s][ui]}
                </button>
              ))}
          </div>
        </details>
      </div>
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
        {mapped(q.key) ? (
          <BodyMap
            question={q}
            related={relatedMap}
            ui={ui}
            ids={a?.status === 'answered' && !a.stale ? (a.regions ?? []) : []}
            note={String(value ?? '')}
            save={save}
          />
        ) : (
          field.type === 'text' && (
            <input
              dir="auto"
              className="entry"
              autoComplete="off"
              spellCheck={false}
              aria-label={q.label[ui]}
              maxLength={200}
              value={String(value ?? '')}
              onChange={(event) => {
                const text = event.target.value
                save(
                  text.trim()
                    ? {
                        status: 'answered',
                        value: text,
                        approximate: a?.status === 'answered' ? a.approximate : undefined,
                      }
                    : { status: 'unasked' },
                )
              }}
            />
          )
        )}
        {isTiming(q.key) && a?.status === 'answered' && !a.stale && (
          <button
            className="option"
            aria-pressed={!!a.approximate}
            onClick={() => save({ ...a, approximate: a.approximate ? undefined : true })}
          >
            {approximate[ui]}
          </button>
        )}
        {field.type === 'number' && (
          <label className="number">
            <input
              aria-label={q.label[ui]}
              value={value === undefined ? draft : String(value)}
              type="number"
              dir="ltr"
              inputMode="numeric"
              aria-invalid={!!draft}
              min={field.min}
              max={field.max}
              placeholder={field.min + '–' + field.max}
              onChange={(event) => {
                const target = event.currentTarget
                const next = target.valueAsNumber
                if (target.value === '' || accepts(q, next))
                  save(target.value === '' ? { status: 'unasked' } : { status: 'answered', value: next })
                else {
                  save({ status: 'unasked' }, target.value)
                }
              }}
            />
            {field.unit[ui]}{' '}
            {draft && (
              <small className="danger" dir="ltr">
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
