import { L, type Lang } from '../domain/model.ts'

// Original paths in a 240 × 480 patient silhouette. Paired paths start on viewer left.
const shapes = [
  ['head', 'Head', 'الرأس', 'M120 6 C76 6 91 74 120 74 C149 74 164 6 120 6Z'],
  ['neck', 'Neck', 'الرقبة', 'M106 72 Q106 85 95 89 L120 102 145 89 Q134 85 134 72 Q120 82 106 72Z'],
  ['shoulder', 'Shoulder', 'الكتف', 'M94 90 Q59 95 58 122 L79 129 85 112 115 103Z', true],
  ['chest', 'Chest', 'الصدر', 'M118 106 L87 115 82 133 87 160 118 156Z', true],
  ['arm', 'Upper arm', 'العضد', 'M57 125 L78 132 60 192 39 185Z', true],
  ['forearm', 'Forearm', 'الساعد', 'M38 188 L59 195 31 251 17 245Z', true],
  ['hand', 'Hand', 'اليد', 'M16 248 L31 254 32 276 26 271 Q16 303 7 280Z', true],
  ['abdomen', 'Abdomen', 'البطن', 'M118 160 L88 164 Q94 190 84 211 L118 224Z', true],
  ['hip', 'Pelvis', 'الحوض', 'M83 214 L118 228 118 258 76 250Z', true],
  ['thigh', 'Thigh', 'الفخذ', 'M76 254 L117 262 111 334 83 334 Q72 283 76 254Z', true],
  ['knee', 'Knee', 'الركبة', 'M83 338 H111 L110 363 H84Z', true],
  ['leg', 'Lower leg', 'الساق', 'M84 367 H110 Q114 388 104 442 H87 Q78 383 84 367Z', true],
  ['foot', 'Foot', 'القدم', 'M87 446 H104 L106 473 H70 Q67 464 87 446Z', true],
] as const
export const views = { front: L('Front', 'الأمام'), back: L('Back', 'الخلف') }
export const sides = {
  right: L('Patient’s right', 'يمين المريض'),
  left: L('Patient’s left', 'يسار المريض'),
}
export const regions = (['front', 'back'] as const).flatMap((view) =>
  shapes.flatMap(([key, en, ar, path, paired]) =>
    (paired ? (['right', 'left'] as const) : ([null] as const)).map((side) => {
      const name =
        view === 'back' && key === 'chest'
          ? L('Upper back', 'أعلى الظهر')
          : view === 'back' && key === 'abdomen'
            ? L('Lower back', 'أسفل الظهر')
            : L(en, ar)
      return {
        id: [view, key, side].filter(Boolean).join('-'),
        view,
        path,
        mirror: side !== null && (side === 'left') === (view === 'front'),
        label: L(
          name.en + (side ? ' · ' + sides[side].en : ''),
          name.ar + (side ? ' · ' + sides[side].ar : ''),
        ),
      }
    }),
  ),
)
export function regionText(ids: string[], lang: Lang) {
  return (['front', 'back'] as const)
    .flatMap((view) => {
      const names = regions
        .filter((r) => r.view === view && ids.includes(r.id))
        .map((r) => r.label[lang])
      return names.length ? [views[view][lang] + ' — ' + names.join(lang === 'ar' ? '، ' : ', ')] : []
    })
    .join(' / ')
}
export const mapped = (key: string) => ['bodyOrigin', 'bodySpread', 'whereTo'].includes(key)
