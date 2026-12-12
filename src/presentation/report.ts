import {
  L,
  type Answer,
  type Lang,
  type Question,
  type Statement,
  type Status,
  type Complaint,
  type Section,
  version,
} from '../domain/model.ts'
import { chest } from '../content/questions.ts'
import type { View } from '../engine/session.ts'
export const states: Record<Exclude<Status, 'answered'>, ReturnType<typeof L>> = {
  unasked: L('Not asked', 'لم يُسأل'),
  unknown: L('Unknown', 'غير معروف'),
  unsure: L('Patient unsure', 'غير متأكد'),
  declined: L('Declined', 'فضّل عدم الإجابة'),
  na: L('Not applicable', 'لا ينطبق'),
}
export const yes = L('Yes', 'نعم'),
  no = L('No', 'لا')
export function display(q: Question, a: Answer | undefined, lang: Lang) {
  if (!a) return states.unasked[lang]
  if (a.status !== 'answered') return states[a.status][lang]
  if (typeof a.value === 'boolean') return (a.value ? yes : no)[lang]
  if (q.field.type === 'choice') return q.field.options[String(a.value)][lang]
  return String(a.value)
}
function join(list: string[], lang: Lang) {
  if (list.length < 2) return list.join('')
  if (lang === 'ar') return list.join('، و')
  return list.slice(0, -1).join(', ') + ' and ' + list.at(-1)
}
export function present(v: View, c: Complaint | undefined, lang: Lang) {
  const lines: Statement[] = []
  const ar = lang === 'ar'
  function add(section: Section | 'chief', text: string, sources: string[]) {
    lines.push({
      id: section + '-' + sources.join('-'),
      section,
      language: lang,
      text,
      sources,
      version,
      templateVersion: '1',
      kind: 'reported',
    })
  }
  if (c) {
    const name = c.symptom === 'chest' ? chest.label[lang].toLowerCase() : '«' + c.wording + '»'
    add('chief', ar ? 'الشكوى الرئيسية هي ' + name + '.' : 'The patient presents with ' + name + '.', [
      c.id,
    ])
  }
  // Combine linked facts only when each part is explicit.
  const consumed = new Set<string>()
  const answer = (key: string) => {
    const a = v.read(key)
    return a?.status === 'answered' ? a : undefined
  }
  const groups: Section[] = [
    'profile',
    'urgent',
    'pain',
    'effort',
    'associated',
    'other',
    'risk',
    'history',
    'ice',
  ]
  for (const section of groups) {
    if (section === 'effort' && answer('exertion')?.value === true) {
      const rest = answer('rest'),
        time = answer('restTime')
      const phrase = ar ? 'يبدأ ألم الصدر مع المجهود' : 'Physical exertion brings on chest pain'
      let relief = ''
      const refs = [answer('exertion')!.id]
      consumed.add('exertion')
      if (rest) {
        consumed.add('rest')
        refs.push(rest.id)
        if (rest.value === false) relief = ar ? ' ولا يخف بالراحة' : ' and rest does not relieve it'
        else {
          relief = ar ? ' ويخف بالراحة' : ', relieved by rest'
          if (time) {
            relief += ar ? ' بعد ' + time.value + ' دقيقة' : ' after ' + time.value + ' min'
            consumed.add('restTime')
            refs.push(time.id)
          }
        }
      }
      add(section, phrase + relief + '.', refs)
    }
    const items = v.visible.filter(
      (q) => q.section === section && !v.conflicts.has(q.key) && !consumed.has(q.key),
    )
    const positives: Question[] = [],
      negatives: Question[] = []
    for (const q of items) {
      const a = v.read(q.key)
      if (a?.status !== 'answered') continue
      if (typeof a.value === 'boolean') {
        ;(a.value ? positives : negatives).push(q)
        continue
      }
      const val = display(q, a, lang)
      const printed = q.field.type === 'text' ? '«\u2068' + val + '\u2069»' : val
      add(
        section,
        q.report[lang].replace('{}', () => printed),
        [a.id],
      )
    }
    for (const list of [positives, negatives]) {
      const verb =
        list === positives
          ? ar
            ? 'تفيد القصة بوجود '
            : 'The patient reports '
          : ar
            ? 'بحسب الإفادة، لا يوجد '
            : 'The patient denies '
      for (let i = 0; i < list.length; i += 3) {
        const chunk = list.slice(i, i + 3)
        add(
          section,
          verb +
            join(
              chunk.map((q) => q.report[lang]),
              lang,
            ) +
            '.',
          chunk.map((q) => v.read(q.key)!.id),
        )
      }
    }
  }
  return lines
}
