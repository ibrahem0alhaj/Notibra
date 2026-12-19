import { useState } from 'react'
import { L, type Lang, type Input, type Question, type Answer } from '../domain/model'
import { mapped, mapRoles, regions, regionText, sides, views } from '../content/anatomy'
import { BodyFigure } from './BodyFigure'

export type RelatedMap = { question: Question; answer?: Answer; open: () => void }
export function BodyMap({
  ui,
  question,
  related,
  ids,
  note,
  save,
}: {
  ui: Lang
  question: Question
  related?: RelatedMap
  ids: string[]
  note: string
  save: (input: Input) => void
}) {
  const [view, setView] = useState<keyof typeof views>(() =>
    ids.length && ids.every((id) => id.startsWith('back-')) ? 'back' : 'front',
  )
  const visible = regions.filter((r) => r.view === view)
  const role = question.key === 'bodyOrigin' ? 'origin' : 'spread'
  const otherRole = role === 'origin' ? 'spread' : 'origin'
  // Only the current account is editable. The other layer comes from this
  // episode's active projection. A pending radiation question has no regions.
  const otherIds = related?.answer?.status === 'answered' ? (related.answer.regions ?? []) : []
  const label = views[view][ui] + ' · ' + mapRoles[role][ui]
  function change(next: string[], text = note) {
    save(
      next.length || text.trim()
        ? { status: 'answered', value: text, regions: next }
        : { status: 'unasked' },
    )
  }
  function toggle(id: string) {
    change(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id].sort())
  }
  const left = view === 'front' ? 'right' : 'left'
  return (
    <div className="bodyMap">
      <div className="mapTools">
        <div className="mapModes" role="group" aria-label={L('Editing', 'تعديل')[ui]}>
          {(['origin', 'spread'] as const).map((mode) => {
            const active = mode === role
            const target = active ? question : related?.question
            if (!target) return null
            const available = mapped(target.key)
            return (
              <button
                key={mode}
                className="link"
                aria-pressed={available ? active : undefined}
                onClick={active ? undefined : related?.open}
              >
                {available && <span className={'symbol ' + mode} aria-hidden="true" />}
                {target.label[ui]}
              </button>
            )
          })}
        </div>
        <div className="mapViews" role="group" aria-label={L('Body view', 'جهة الجسم')[ui]}>
          {(['front', 'back'] as const).map((v) => (
            <button key={v} className="option" aria-pressed={view === v} onClick={() => setView(v)}>
              {views[v][ui]}
            </button>
          ))}
        </div>
      </div>
      <div className="mapLayout">
        <div className="figure">
          <div className="mapSides" dir="ltr">
            <bdi>{sides[left][ui]}</bdi>
            <span className="mapKey" dir="auto">
              <span className={'symbol ' + role} aria-hidden="true" />
              {mapRoles[role][ui]}
            </span>
            <bdi>{sides[left === 'right' ? 'left' : 'right'][ui]}</bdi>
          </div>
          <BodyFigure {...{ ui, view, label, visible, ids, otherIds, role, toggle }} />
        </div>
        <fieldset>
          <legend>
            {label} · {L('Region list', 'قائمة المواضع')[ui]}
          </legend>
          <div className="regionList" key={view}>
            {visible.map((r) => {
              const other = otherIds.includes(r.id)
              return (
                <label key={r.id}>
                  <input
                    type="checkbox"
                    checked={ids.includes(r.id)}
                    onChange={() => toggle(r.id)}
                    aria-describedby={other ? 'otherRole' : undefined}
                  />
                  {r.label[ui]}
                  {other && <span className={'symbol ' + otherRole} aria-hidden="true" />}
                </label>
              )
            })}
          </div>
        </fieldset>
      </div>
      <span className="sr-only" id="otherRole">
        {L('Marked as', 'محدّد ضمن')[ui]} {mapRoles[otherRole][ui]}
      </span>
      <div className="mapSummary" role="status" aria-atomic="true">
        <p>
          <span className={'symbol ' + role} aria-hidden="true" />
          <strong>{mapRoles[role][ui]}</strong> ·{' '}
          {regionText(ids, ui) ||
            L('Select regions on the figure or in the list.', 'اختر المواضع على الرسم أو من القائمة.')[
              ui
            ]}
        </p>
        {!!otherIds.length && (
          <p>
            <span className={'symbol ' + otherRole} aria-hidden="true" />
            <strong>{mapRoles[otherRole][ui]}</strong> · {regionText(otherIds, ui)}
          </p>
        )}
      </div>
      <label className="mapNote">
        {L('Details (optional)', 'تفاصيل (اختيارية)')[ui]}
        <input
          className="entry"
          autoComplete="off"
          spellCheck={false}
          dir="auto"
          maxLength={200}
          value={note}
          onChange={(e) => change(ids, e.target.value)}
        />
      </label>
    </div>
  )
}
