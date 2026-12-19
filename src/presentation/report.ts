import { regionText } from '../content/anatomy.ts'
import {
  L,
  type Answer,
  type Lang,
  type Question,
  type Statement,
  type Status,
  type Complaint,
  type Section,
  type Symptom,
  type Label,
  version,
} from '../domain/model.ts'
import { terminology, templateVersion, type FactualFormat } from '../content/formats.ts'
import { selection } from './relevance.ts'
import { byKey } from '../content/questions.ts'
import { catalog } from '../content/catalog.ts'
import type { Overview } from '../engine/overview.ts'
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
  if (a.regions?.length) return [regionText(a.regions, lang), a.value].filter(Boolean).join(' · ')
  if (a.approximate) return (lang === 'ar' ? 'نحو ' : 'approximately ') + a.value
  return String(a.value)
}
function quote(a: Answer, text: string, lang: Lang) {
  const prefix =
    a.status === 'answered' && a.approximate ? (lang === 'ar' ? 'نحو ' : 'approximately ') : ''
  const original = a.status === 'answered' && a.approximate ? String(a.value) : text
  return prefix + '«\u2068' + original + '\u2069»'
}
function join(list: string[], lang: Lang) {
  if (list.length < 2) return list.join('')
  if (lang === 'ar') return list.join('، و')
  return list.slice(0, -1).join(', ') + ' and ' + list.at(-1)
}
// A selected history may still be denied or uncertain on questioning.
const concerns: Partial<Record<Symptom, Label>> = {
  dysuria: L('possible pain or burning on urination', 'احتمال وجود ألم أو حرقة عند التبوّل'),
  urinaryFrequency: L('a possible increase in urinary frequency', 'احتمال زيادة عدد مرّات التبوّل'),
  urinaryUrgency: L('possible urinary urgency', 'احتمال وجود إلحاح بولي'),
  vertigo: L('a concern about possible vertigo', 'شكوى تتعلق باحتمال وجود دوار'),
  dizziness: L('a concern about dizziness', 'شكوى تتعلق بالدوخة'),
  jaundice: L(
    'a concern about possible yellowing of the eyes or skin',
    'شكوى تتعلق باحتمال اصفرار العينين أو الجلد',
  ),
  heartburn: L('a concern about a burning sensation', 'شكوى تتعلق بإحساس بالحرقة'),
  dysphagia: L('a concern about difficulty swallowing', 'شكوى تتعلق بصعوبة البلع'),
  odynophagia: L('a concern about pain on swallowing', 'شكوى تتعلق بألم عند البلع'),
  distension: L(
    'a concern about bloating or a possible change in abdominal size',
    'شكوى تتعلق بالانتفاخ أو احتمال تغيّر حجم البطن',
  ),
  constipation: L('a concern about possible constipation', 'شكوى تتعلق باحتمال وجود إمساك'),
  bowelHabit: L(
    'a concern about a possible change in bowel habit',
    'شكوى تتعلق باحتمال تغيّر عادات التبرّز',
  ),
  diarrhoea: L('a concern about possible diarrhoea', 'شكوى تتعلق باحتمال وجود إسهال'),
  melaena: L('a concern about stool colour or texture', 'شكوى تتعلق بلون البراز أو قوامه'),
  rectalBleeding: L('a concern about possible rectal bleeding', 'شكوى تتعلق باحتمال نزف من الشرج'),
  nausea: L('a concern about possible nausea', 'شكوى تتعلق باحتمال وجود غثيان'),
  vomiting: L('a concern about possible vomiting', 'شكوى تتعلق باحتمال حدوث قيء'),
  haematemesis: L('a concern about possible blood in vomit', 'شكوى تتعلق باحتمال وجود دم في القيء'),
  snoring: L('a concern about possible snoring', 'شكوى تتعلق باحتمال وجود شخير'),
  sleepBreathing: L('a concern about breathing during sleep', 'شكوى تتعلق بالتنفس أثناء النوم'),
  wheeze: L('a concern about a possible breathing sound', 'شكوى تتعلق باحتمال وجود صوت مع التنفس'),
  pleuritic: L(
    'a concern about chest pain and its possible relation to breathing',
    'شكوى تتعلق بألم الصدر وعلاقته المحتملة بالتنفس',
  ),
  sputum: L('a concern about phlegm', 'شكوى تتعلق بالبلغم'),
  haemoptysis: L(
    'a concern about possibly bringing up blood',
    'شكوى تتعلق باحتمال خروج دم عن طريق الفم',
  ),
  cyanosis: L('a concern about a possible colour change', 'شكوى تتعلق باحتمال تغيّر اللون'),
  claudication: L(
    'a concern about leg symptoms on activity',
    'شكوى تتعلق بأعراض في الطرف السفلي عند المجهود',
  ),
  exercise: L('a concern about a change in activity tolerance', 'شكوى تتعلق بتغيّر تحمّل المجهود'),
  syncope: L('a concern about possible loss of consciousness', 'اشتباه بفقدان الوعي'),
  orthopnoea: L('a concern about breathing when lying down', 'شكوى تتعلق بالتنفس عند الاستلقاء'),
  oedema: L('a concern about possible limb swelling', 'اشتباه بتورّم الأطراف'),
}
export function present(
  v: View,
  c: Complaint | undefined,
  lang: Lang,
  {
    scopedOnly,
    selected,
    additional,
    clinical,
  }: {
    scopedOnly?: boolean
    selected?: Set<string>
    additional?: boolean
    clinical?: boolean
  } = {},
) {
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
      templateVersion,
      complaintId: c?.id,
      kind: 'reported',
    })
  }
  const phraseFor = (q: Question) => ((clinical && terminology.get(q.key)) || q.report)[lang]
  // Combine linked facts only when each part is explicit.
  const consumed = new Set<string>()
  const answer = (key: string) => {
    if (v.conflicts.has(key)) return
    const a = v.read(key)
    return a?.status === 'answered' && (!selected || selected.has(a.id)) ? a : undefined
  }
  if (c) {
    const name =
      c.symptom === 'other'
        ? '«\u2068' + c.wording + '\u2069»'
        : (concerns[c.symptom]?.[lang] ?? catalog[c.symptom].label[lang].toLowerCase())
    const intro = additional
      ? L('The history also includes ', 'ومن الشكاوى الأخرى ')
      : L('The patient presents with ', 'الشكوى الرئيسية هي ')
    const refs = [c.id]
    let text = intro[lang] + name
    // Keep approximate timing verbatim. Other informants retain separate attribution.
    const timing = selected && answer('duration')
    if (timing?.source === 'patient') {
      text =
        (ar
          ? text + '، والمدة المذكورة '
          : (additional ? 'The history also includes ' : 'The presenting concern is ') +
            name +
            ', reported to have lasted ') + quote(timing, String(timing.value), lang)
      refs.push(timing.id)
      consumed.add('duration')
    }
    add('chief', text + '.', refs)
  }
  const groups: Section[] = [
    'profile',
    'urgent',
    'urinary',
    'balance',
    'triggers',
    'burning',
    'swallowing',
    'distension',
    'bowel',
    'digestive',
    'intake',
    'bleeding',
    'colour',
    'exposures',
    'pain',
    'function',
    'effort',
    'rhythm',
    'before',
    'witness',
    'recovery',
    'respiratory',
    'sleep',
    'distribution',
    'course',
    'sputum',
    'infection',
    'associated',
    'other',
    'anatomy',
    'risk',
    'history',
    'medicines',
    'allergies',
    'family',
    'social',
    'ice',
  ]
  for (const section of groups) {
    if (selected && section === 'pain') {
      const site = answer('site'),
        quality = answer('quality'),
        course = answer('course')
      if (
        site?.status === 'answered' &&
        quality?.status === 'answered' &&
        site.source === 'patient' &&
        quality.source === 'patient' &&
        site.value !== 'diffuse'
      ) {
        const value = (a: Answer) => display(byKey.get(a.key)!, a, lang)
        const facts = [site, quality]
        let description = value(quality)
        if (course?.source === 'patient') {
          description = ar ? description + ' و' + value(course) : value(course) + ', ' + description
          facts.push(course)
        }
        const place = value(site)
        add(
          section,
          ar
            ? 'وُصف الألم في ' + place + ' بأنه ' + description + '.'
            : 'The patient describes ' + description + ' pain in the ' + place + '.',
          facts.map((a) => a.id),
        )
        facts.forEach((a) => consumed.add(a.key))
      }
    }
    // Keep the two observations linked only if they describe the same source account.
    if (section === 'urgent') {
      const now = answer('palNow')
      const persistent = answer('palPersistent')
      if (now?.value === true && persistent?.value === true && now.source === persistent.source) {
        const phrase = {
          patient: L(
            'The patient reports ongoing palpitations that have not settled.',
            'تفيد القصة باستمرار الخفقان حتى الآن دون أن يهدأ.',
          ),
          collateral: L(
            'The informant reports ongoing palpitations that have not settled.',
            'يذكر المرافق استمرار الخفقان حتى الآن دون أن يهدأ.',
          ),
          student: L(
            'The student records ongoing palpitations that have not settled.',
            'وثّق الطالب استمرار الخفقان حتى الآن دون أن يهدأ.',
          ),
        }
        add(section, phrase[now.source][lang], [now.id, persistent.id])
        consumed.add(now.key)
        consumed.add(persistent.key)
      }
    }
    if (
      section === 'effort' &&
      answer('exertion')?.value === true &&
      ['exertion', 'rest', 'restTime'].every((k) => !answer(k) || answer(k)?.source === 'patient')
    ) {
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
            const minutes = Number(time.value)
            const interval =
              minutes === 1
                ? 'دقيقة واحدة'
                : minutes === 2
                  ? 'دقيقتين'
                  : minutes + (minutes % 100 >= 3 && minutes % 100 <= 10 ? ' دقائق' : ' دقيقة')
            relief += ar ? ' بعد ' + interval : ' after ' + minutes + ' min'
            consumed.add('restTime')
            refs.push(time.id)
          }
        }
      }
      add(section, phrase + relief + '.', refs)
    }
    const items = v.visible.filter(
      (q) =>
        (!scopedOnly || q.scope === 'complaint') &&
        q.section === section &&
        !v.conflicts.has(q.key) &&
        !consumed.has(q.key),
    )
    const positives: Question[] = [],
      negatives: Question[] = []
    for (const q of items) {
      const a = answer(q.key)
      if (!a || a.status !== 'answered') continue
      const collateral = a.source === 'collateral'
      if (typeof a.value === 'boolean' && a.source === 'student') {
        const verb = a.value
          ? ar
            ? 'وثّق الطالب وجود '
            : 'The student records '
          : ar
            ? 'وثّق الطالب غياب '
            : 'The student records absence of '
        add(section, verb + phraseFor(q) + '.', [a.id])
        continue
      }
      if (typeof a.value === 'boolean' && collateral) {
        const verb = a.value
          ? ar
            ? 'يذكر المرافق وجود '
            : 'The informant reports '
          : ar
            ? 'ينفي المرافق وجود '
            : 'The informant denies '
        add(section, verb + phraseFor(q) + '.', [a.id])
        continue
      }
      if (typeof a.value === 'boolean') {
        ;(a.value ? positives : negatives).push(q)
        continue
      }
      const val = display(q, a, lang)
      const printed = q.field.type === 'text' ? quote(a, val, lang) : val
      add(
        section,
        (collateral
          ? ar
            ? 'بحسب المرافق، '
            : 'Collateral account — '
          : a.source === 'student' && q.section !== 'profile'
            ? ar
              ? 'بحسب توثيق الطالب، '
              : 'Student account — '
            : '') + q.report[lang].replace('{}', () => printed),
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
            ? selected
              ? 'ورد في القصة نفي '
              : 'بحسب الإفادة، لا يوجد '
            : 'The patient denies '
      for (let i = 0; i < list.length; i += 3) {
        const chunk = list.slice(i, i + 3)
        add(
          section,
          verb + join(chunk.map(phraseFor), lang) + '.',
          chunk.map((q) => v.read(q.key)!.id),
        )
      }
    }
  }
  return lines
}

export function presentAll(all: Overview, lang: Lang, format: FactualFormat = 'long', clinical = false) {
  const selected = selection(all, format)
  const shared = present(all.shared, undefined, lang, { selected, clinical })
  return [
    ...shared.filter((l) => l.section === 'profile'),
    ...all.episodes.flatMap(({ view, c }, index) =>
      present(view, c, lang, { scopedOnly: true, selected, clinical, additional: index > 0 }),
    ),
    ...shared.filter((l) => l.section !== 'profile'),
  ]
}
