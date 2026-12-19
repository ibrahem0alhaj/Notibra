import { useState } from 'react'
import { L, type Lang, type Input } from '../domain/model'
import { regions, regionText, sides, views } from '../content/anatomy'

export function BodyMap({
  ui,
  ids,
  note,
  save,
}: {
  ui: Lang
  ids: string[]
  note: string
  save: (input: Input) => void
}) {
  const [view, setView] = useState<keyof typeof views>('front')
  const visible = regions.filter((r) => r.view === view)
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
      <div className="mapViews">
        {(['front', 'back'] as const).map((v) => (
          <button key={v} className="option" aria-pressed={view === v} onClick={() => setView(v)}>
            {views[v][ui]}
          </button>
        ))}
      </div>
      <p role="status">
        {regionText(ids, ui) ||
          L(
            'Select one or more regions on the figure or in the list.',
            'اختر موضعًا أو أكثر على الرسم أو من القائمة.',
          )[ui]}
      </p>
      <div className="mapLayout">
        <div>
          <div className="mapSides" dir="ltr">
            <bdi>{sides[left][ui]}</bdi>
            <bdi>{sides[left === 'right' ? 'left' : 'right'][ui]}</bdi>
          </div>
          <svg viewBox="0 0 240 480" aria-hidden="true">
            <defs>
              <pattern id="selectedRegion" width="8" height="8" patternUnits="userSpaceOnUse">
                <rect width="8" height="8" fill="var(--teal)" />
                <path d="M0 8L8 0" stroke="var(--paper)" strokeWidth="1" />
              </pattern>
            </defs>
            {visible.map((r) => (
              <path
                key={r.id}
                data-region={r.id}
                transform={r.mirror ? 'translate(240 0) scale(-1 1)' : undefined}
                d={r.path}
                fill={ids.includes(r.id) ? 'url(#selectedRegion)' : 'var(--light)'}
                onClick={() => toggle(r.id)}
              >
                <title>{r.label[ui]}</title>
              </path>
            ))}
            <g
              pointerEvents="none"
              fill="none"
              stroke="var(--muted)"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              {view === 'front' ? (
                <path d="M104 34h7 M129 34h7 M120 38l-3 9h5 M114 57q6 3 12 0 M95 119l17 5 M145 119l-17 5 M119 193h2" />
              ) : (
                <path d="M99 56Q120 48 141 56 M120 104V214 M92 120Q110 118 109 147L94 137 M148 120Q130 118 131 147L146 137 M89 230Q120 244 151 230" />
              )}
            </g>
          </svg>
        </div>
        <fieldset>
          <legend>
            {views[view][ui]} · {L('Region list', 'قائمة المواضع')[ui]}
          </legend>
          <div className="regionList">
            {visible.map((r) => (
              <label key={r.id}>
                <input type="checkbox" checked={ids.includes(r.id)} onChange={() => toggle(r.id)} />
                {r.label[ui]}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <label>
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
