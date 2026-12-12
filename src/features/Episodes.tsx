import { useState } from 'react'
import { Plus, ArrowUp, ArrowDown, GitFork, Combine } from 'lucide-react'
import { L, type Complaint, type Lang, type Encounter } from '../domain/model'
import { complaintName, episodeOption } from '../content/catalog'
import { merge, split, roots, move } from '../engine/episodes'
import { assess } from '../engine/session'
import { display } from '../presentation/report'
import { labels as t } from './language'

type Props = { e: Encounter; c: Complaint; ui: Lang }
export function Switcher({
  e,
  c,
  ui,
  select,
  add,
}: Props & { select: (c: Complaint) => void; add: () => void }) {
  return (
    <div className="episodebar">
      <select
        aria-label={t.episodes[ui]}
        value={c.id}
        onChange={(ev) => select(e.complaints.find((x) => x.id === ev.target.value)!)}
      >
        {e.complaints.map((x) => (
          <option key={x.id} value={x.id}>
            {episodeOption(x, ui)}
          </option>
        ))}
      </select>
      <button className="link" aria-label={t.add[ui]} onClick={add}>
        <Plus />
        <span className="longLabel">{t.add[ui]}</span>
        <span className="shortLabel">{L('Add', 'إضافة')[ui]}</span>
      </button>
    </div>
  )
}
export function Episodes({
  e,
  c,
  ui,
  change,
  select,
}: Props & {
  change: (e: Encounter, c: Complaint, review?: boolean) => void
  select: (c: Complaint) => void
}) {
  const [keys, setKeys] = useState<string[]>([])
  const [other, setOther] = useState('')
  const candidates = e.complaints.filter((x) => x.symptom === c.symptom && x !== c)
  const target = candidates.find((x) => x.id === other)
  const preview = target && merge(e, c, target)
  const after =
    preview &&
    assess(
      preview,
      preview.complaints.find((x) => x.id === c.id),
    )
  const groups = roots(e, c),
    view = assess(e, c)
  return (
    <section className="card pad episodes">
      <h3>{L('Complaint order', 'ترتيب الشكاوى')[ui]}</h3>
      <small>
        {
          L(
            'Arrange by reported onset. Numbers identify episodes, not dates.',
            'رتّب حسب البداية المذكورة. الأرقام تميّز النوبات ولا تعبّر عن التواريخ.',
          )[ui]
        }
      </small>
      {e.complaints.map((x, i) => {
        const duration = assess(e, x).read('duration')
        return (
          <div className="between episode" key={x.id}>
            <button className="link" aria-current={x === c} onClick={() => select(x)}>
              <span>
                {complaintName(x, ui)}
                {duration?.status === 'answered' && (
                  <small>
                    <bdi>{duration.value}</bdi>
                  </small>
                )}
                {x.wording && (
                  <small>
                    <bdi>{x.wording}</bdi>
                  </small>
                )}
                {x.merged.map((m) => (
                  <small key={m.episode}>
                    + #{m.episode} <bdi>{m.wording}</bdi>
                  </small>
                ))}
              </span>
            </button>
            <div className="flex">
              {([-1, 1] as const).map((d) => (
                <button
                  key={d}
                  className="icon"
                  disabled={!e.complaints[i + d]}
                  aria-label={
                    (d === -1 ? L('Earlier', 'أسبق') : L('Later', 'لاحق'))[ui] + ' #' + x.episode
                  }
                  onClick={() => change(move(e, x, d), c)}
                >
                  {d === -1 ? <ArrowUp /> : <ArrowDown />}
                </button>
              ))}
            </div>
          </div>
        )
      })}
      {groups.length > 0 && (
        <details>
          <summary>
            <GitFork className="inline" />
            {t.split[ui]} · #{c.episode}
          </summary>
          <p>
            {
              L(
                'Move the selected answers and their follow-ups to a new episode. Shared history stays in place.',
                'انقل الإجابات المحددة وأسئلتها التابعة إلى نوبة جديدة. تبقى القصة المشتركة كما هي.',
              )[ui]
            }
          </p>
          {groups.map((q) => (
            <label key={q.key}>
              <input
                type="checkbox"
                checked={keys.includes(q.key)}
                onChange={(ev) =>
                  setKeys(ev.target.checked ? [...keys, q.key] : keys.filter((k) => k !== q.key))
                }
              />
              {q.label[ui]} ·{' '}
              <bdi>{view.disputes.has(q.key) ? t.conflict[ui] : display(q, view.raw(q), ui)}</bdi>
            </label>
          ))}
          <button
            className="option"
            disabled={!keys.length}
            onClick={() => {
              const next = split(e, c, keys)
              change(next, next.complaints.at(-1)!)
            }}
          >
            {t.split[ui]}
          </button>
        </details>
      )}
      {!!candidates.length && (
        <details>
          <summary>
            <Combine className="inline" />
            {t.merge[ui]} · #{c.episode}
          </summary>
          <p>
            {
              L(
                'Only combine records of the same event. Keep separate events apart. Conflicting accounts need review before reporting.',
                'ادمج فقط سجلات نفس الحدث. افصل الأحداث المختلفة. راجع التعارضات قبل العرض.',
              )[ui]
            }
          </p>
          <select aria-label={t.merge[ui]} value={other} onChange={(ev) => setOther(ev.target.value)}>
            <option value="">{t.start[ui]}</option>
            {candidates.map((x) => (
              <option key={x.id} value={x.id}>
                {episodeOption(x, ui)}
              </option>
            ))}
          </select>
          {preview && after && (
            <div className="hint">
              <p>
                {t.conflict[ui]} · {after.conflicts.size}
              </p>
              {after.visible
                .filter((q) => after.conflicts.has(q.key))
                .map((q) => (
                  <p key={q.key}>
                    {q.label[ui]} ·{' '}
                    {after
                      .accounts(q)
                      ?.entries.map((a) => display(q, a, ui))
                      .join(' / ')}
                  </p>
                ))}
              <p>
                {t.inactive[ui]} · {after.stale.length}
              </p>
              <button className="option" onClick={() => change(preview, c, true)}>
                {t.merge[ui]}
              </button>
            </div>
          )}
        </details>
      )}
    </section>
  )
}
