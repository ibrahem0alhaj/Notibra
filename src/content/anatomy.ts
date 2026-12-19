import { L, type Lang } from '../domain/model.ts'

// Order and identifiers are shared by both illustrations and the native list.
const shapes = [
  ['head', 'Head', 'الرأس'],
  ['neck', 'Neck', 'الرقبة'],
  ['shoulder', 'Shoulder', 'الكتف', true],
  ['chest', 'Chest', 'الصدر', true],
  ['arm', 'Upper arm', 'العضد', true],
  ['forearm', 'Forearm', 'الساعد', true],
  ['hand', 'Hand', 'اليد', true],
  ['abdomen', 'Abdomen', 'البطن', true],
  ['hip', 'Pelvis', 'الحوض', true],
  ['thigh', 'Thigh', 'الفخذ', true],
  ['knee', 'Knee', 'الركبة', true],
  ['leg', 'Lower leg', 'الساق', true],
  ['foot', 'Foot', 'القدم', true],
] as const
export const mapRoles = { origin: L('Origin', 'البداية'), spread: L('Spread', 'الانتشار') }
export const views = { front: L('Front', 'الأمام'), back: L('Back', 'الخلف') }
export const sides = {
  right: L('Patient’s right', 'يمين المريض'),
  left: L('Patient’s left', 'يسار المريض'),
}
export const regions = (['front', 'back'] as const).flatMap((view) =>
  shapes.flatMap(([key, en, ar, paired]) =>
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
        key,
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
