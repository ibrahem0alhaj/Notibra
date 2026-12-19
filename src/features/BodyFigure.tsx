import { useState, type KeyboardEvent } from 'react'
import { L, type Lang } from '../domain/model'
import type { mapRoles, regions, views } from '../content/anatomy'

type Region = (typeof regions)[number]
type Shape = { front: string; back?: string; marker: [number, number] }

// Original 280 × 560 drawing. Paired contours start on the viewer's left.
// Adjacent regions share their edges so there are no dead strips between them.
const shapes: Record<Region['key'], Shape> = {
  head: {
    front:
      'M140 6 C122 6 113 18 115 39 C108 35 112 53 117 53 C119 62 131 75 140 75 C149 75 161 62 163 53 C168 53 172 35 165 39 C167 18 158 6 140 6Z',
    back: 'M140 6 C121 6 112 19 115 39 C108 36 112 53 117 53 L124 63 Q140 59 156 63 L163 53 C168 53 172 36 165 39 C168 19 159 6 140 6Z',
    marker: [140, 26],
  },
  neck: {
    front: 'M124 66 Q125 86 108 92 Q128 97 140 110 Q152 97 172 92 Q155 86 156 66 Q140 84 124 66Z',
    back: 'M124 63 Q124 83 108 92 Q129 97 140 110 Q151 97 172 92 Q156 83 156 63 Q140 59 124 63Z',
    marker: [140, 88],
  },
  shoulder: {
    front: 'M108 92 C93 98 73 96 69 119 L66 134 Q80 131 91 140 Q92 110 140 110 Q128 97 108 92Z',
    back: 'M108 92 C92 97 73 99 69 119 L66 134 Q81 129 91 140 Q98 115 140 110 Q129 97 108 92Z',
    marker: [86, 114],
  },
  chest: {
    front: 'M140 110 Q92 110 91 140 Q96 165 99 176 Q122 178 140 166Z',
    back: 'M140 110 Q98 115 91 140 Q96 165 99 176 Q121 181 140 178Z',
    marker: [116, 143],
  },
  arm: {
    front: 'M66 134 C60 151 61 167 52 186 L49 198 Q62 198 72 205 C75 184 89 166 91 140 Q80 131 66 134Z',
    back: 'M66 134 C60 151 61 167 52 186 L49 198 Q60 212 72 205 C75 184 89 166 91 140 Q81 129 66 134Z',
    marker: [72, 164],
  },
  forearm: {
    front: 'M49 198 C37 213 36 236 24 262 L39 268 C48 246 67 231 72 205 Q62 198 49 198Z',
    back: 'M49 198 C37 213 36 236 24 262 L39 268 C48 246 67 231 72 205 Q60 212 49 198Z',
    marker: [50, 226],
  },
  hand: {
    front:
      'M24 262 Q15 269 8 279 L3 288 Q4 292 10 287 L17 280 L10 309 Q12 313 16 308 L22 293 L17 317 Q18 322 22 317 L28 295 L25 315 Q27 320 30 314 L34 294 L33 307 Q36 312 38 306 Q43 286 39 268Z',
    back: 'M24 262 Q18 266 8 278 Q1 291 11 285 L17 280 L10 306 Q10 311 15 308 L21 291 L16 315 Q17 320 21 315 L27 293 L24 317 Q26 322 29 316 L33 293 L32 310 Q34 315 37 309 Q43 288 39 268Z',
    marker: [26, 281],
  },
  abdomen: {
    front: 'M99 176 C104 202 97 216 91 238 Q114 243 140 254 V166 Q122 178 99 176Z',
    back: 'M99 176 C104 202 97 216 91 238 Q119 230 140 246 V178 Q121 181 99 176Z',
    marker: [119, 207],
  },
  hip: {
    front: 'M91 238 Q86 254 87 277 Q113 263 137 288 H140 V254 Q114 243 91 238Z',
    back: 'M91 238 Q85 260 87 277 Q115 299 137 288 H140 V246 Q119 230 91 238Z',
    marker: [111, 259],
  },
  thigh: {
    front: 'M87 277 C84 321 96 350 96 381 Q112 374 128 381 C126 357 140 325 137 288 Q113 263 87 277Z',
    back: 'M87 277 C84 321 96 350 96 381 Q112 389 128 381 C126 357 140 325 137 288 Q115 299 87 277Z',
    marker: [112, 330],
  },
  knee: {
    front: 'M96 381 Q94 399 98 414 Q112 421 127 414 Q131 396 128 381 Q112 374 96 381Z',
    back: 'M96 381 Q94 399 98 414 Q111 409 127 414 Q131 396 128 381 Q112 389 96 381Z',
    marker: [112, 398],
  },
  leg: {
    front: 'M98 414 C88 445 105 477 103 512 Q113 518 124 512 C120 479 138 450 127 414 Q112 421 98 414Z',
    back: 'M98 414 C87 445 105 477 103 512 Q113 507 124 512 C120 479 138 450 127 414 Q111 409 98 414Z',
    marker: [113, 450],
  },
  foot: {
    front:
      'M103 512 Q102 522 88 536 C80 544 87 548 94 548 Q117 557 123 548 C128 540 123 526 124 512 Q113 518 103 512Z',
    back: 'M103 512 C102 527 85 530 87 542 Q87 547 101 545 C106 556 126 553 125 543 L124 512 Q113 507 103 512Z',
    marker: [112, 535],
  },
}

// Non-interactive surface landmarks follow the same centerline as the hit areas.
function Landmarks({ front }: { front: boolean }) {
  return (
    <g aria-hidden="true" pointerEvents="none" className="landmarks">
      {front ? (
        <path d="M137 42 L135 51 Q140 54 143 51 M133 60 Q140 59 147 60 M137 63 H143 M140 117 V144 M140 185 V202 M138 214 Q140 218 142 214" />
      ) : (
        <path d="M115 38 Q120 42 121 53 Q140 45 159 53 Q160 42 165 38 M140 72 V224 M136 102 Q140 98 144 102 M140 256 V282" />
      )}
      {[false, true].map((mirror) => (
        <g key={String(mirror)} transform={mirror ? 'translate(280 0) scale(-1 1)' : undefined}>
          {front ? (
            <>
              <path d="M119 33 Q126 29 134 34 M120 40 Q127 35 133 40 Q126 44 120 40 M126 39 v2 M128 77 L136 98 M90 104 Q103 103 120 108 L134 111" />
              <path d="M97 123 Q94 136 99 145 Q115 157 136 147 M104 169 Q119 165 129 157 M106 190 Q115 209 107 228 M98 247 Q122 255 134 277" />
              <path d="M76 143 Q77 166 63 186 M59 209 Q45 228 38 251 M19 275 Q28 277 25 285 M19 288 Q28 285 36 288 M101 292 Q116 313 119 346 M92 310 Q95 355 106 371 M125 346 Q118 364 121 374" />
              <path d="M102 388 Q111 383 122 389 Q123 403 112 408 Q102 405 102 388 M109 424 Q115 443 110 498 M119 452 L116 473 M103 526 L97 536 M114 542 L113 551 M106 542 L104 550 M99 542 L97 548 M93 542 L91 547" />
            </>
          ) : (
            <>
              <path d="M128 67 Q131 90 107 102 M94 109 Q109 109 130 124 M101 132 Q114 119 126 129 Q130 141 119 160 Q105 154 101 132 M132 163 Q123 185 108 194 M130 187 Q122 207 128 228 M109 222 Q118 225 123 233" />
              <path d="M72 148 Q71 168 64 173 L58 192 M55 194 Q60 203 66 197 M58 216 L36 254 M27 270 L22 287 M32 272 L29 288 M93 268 Q98 281 125 281 Q135 280 137 270" />
              <path d="M109 301 Q101 331 106 371 M120 321 Q119 355 115 371 M101 391 Q111 397 124 393 M105 402 L118 405 M113 424 Q111 444 117 459 M101 423 Q94 455 109 470 L111 505 M126 425 Q132 452 119 470 L116 505 M102 539 Q111 530 123 539" />
            </>
          )}
        </g>
      ))}
    </g>
  )
}

type Props = {
  ui: Lang
  view: keyof typeof views
  label: string
  visible: Region[]
  ids: string[]
  otherIds: string[]
  role: keyof typeof mapRoles
  toggle: (id: string) => void
}

export function BodyFigure({ ui, view, label, visible, ids, otherIds, role, toggle }: Props) {
  const [cursor, setCursor] = useState(0)
  const front = view === 'front'
  const originIds = role === 'origin' ? ids : otherIds
  const spreadIds = role === 'spread' ? ids : otherIds
  const marks = visible.filter(({ id }) => ids.includes(id) || otherIds.includes(id))
  function navigate(e: KeyboardEvent<SVGPathElement>, i: number) {
    const { key, currentTarget: path } = e
    if (key === 'Enter' || key === ' ') {
      e.preventDefault()
      if (!e.repeat) toggle(visible[i].id)
      return
    }
    const positions: Record<string, number> = {
      Home: 0,
      End: visible.length - 1,
      ArrowDown: i + 1,
      ArrowRight: i + 1,
      ArrowUp: i - 1,
      ArrowLeft: i - 1,
    }
    const next = positions[key]
    if (next === undefined) return
    e.preventDefault()
    const paths = path.ownerSVGElement!.querySelectorAll<SVGPathElement>('[data-region]')
    paths[(next + visible.length) % visible.length].focus()
  }

  return (
    <div className="drawing">
      <svg viewBox="0 0 280 560" role="toolbar" aria-label={label} aria-describedby="figureKeys">
        <defs>
          <linearGradient id="surface">
            <stop stopColor="var(--edgeShade)" />
            <stop offset=".45" stopColor="var(--centerShade)" />
            <stop offset="1" stopColor="var(--edgeShade)" />
          </linearGradient>
          <pattern id="spread" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="var(--spread)" />
            <path d="M0 8 L8 0" stroke="var(--paper)" opacity=".5" />
          </pattern>
        </defs>
        {visible.map(({ id, key, mirror, label: name }, i) => {
          const shape = shapes[key]
          const selected = ids.includes(id)
          const other = otherIds.includes(id)
          const origin = originIds.includes(id)
          const spread = spreadIds.includes(id)
          return (
            <path
              key={id}
              role="button"
              tabIndex={cursor === i ? 0 : -1}
              aria-pressed={selected}
              aria-label={name[ui]}
              aria-describedby={other ? 'otherRole' : undefined}
              onFocus={() => setCursor(i)}
              onKeyDown={(e) => navigate(e, i)}
              data-region={id}
              transform={mirror ? 'translate(280 0) scale(-1 1)' : undefined}
              d={front ? shape.front : (shape.back ?? shape.front)}
              fill={spread ? 'url(#spread)' : origin ? 'var(--teal)' : 'url(#surface)'}
              onClick={() => toggle(id)}
            >
              <title>{name[ui]}</title>
            </path>
          )
        })}
        <Landmarks front={front} />
        <g aria-hidden="true" pointerEvents="none" className="marks">
          {marks.map(({ id, key, mirror }) => {
            const [x, y] = shapes[key].marker
            const origin = originIds.includes(id)
            const spread = spreadIds.includes(id)
            return (
              <g key={id} transform={`translate(${mirror ? 280 - x : x} ${y})`}>
                {origin && <circle cy={spread ? -8 : 0} r="8" fill="var(--teal)" />}
                {spread && (
                  <path
                    transform={origin ? 'translate(0 9)' : undefined}
                    d="M0 -10 L10 0 0 10 -10 0Z"
                    fill="var(--spread)"
                  />
                )}
              </g>
            )
          })}
        </g>
      </svg>
      <small id="figureKeys">
        {L('Arrow keys to move. Space to select.', 'تنقّل بالأسهم واختر بمفتاح المسافة.')[ui]}
      </small>
    </div>
  )
}
