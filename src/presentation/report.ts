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
  version,
} from '../domain/model.ts'
import {
  arabicMeasure,
  attribution,
  chestLocation,
  introduction,
  incompleteRecovery,
  concerns,
  presentingFeatures,
  separateEpisode,
  outputOpening,
  voidingCounts,
  painScores,
  terminology,
  templateVersion,
  type FactualFormat,
} from '../content/formats.ts'
import { starts, durations } from '../content/timeline.ts'
import { selection } from './relevance.ts'
import { byKey } from '../content/questions.ts'
import { catalog } from '../content/catalog.ts'
import { pathsFor } from '../content/episodeFamilies.ts'
import type { Overview } from '../engine/overview.ts'
import type { View } from '../engine/session.ts'
export const states: Record<Exclude<Status, 'answered'>, ReturnType<typeof L>> = {
  unasked: L('Not asked', 'لم يُسأل'),
  unknown: L('Unknown', 'غير معروف'),
  unsure: L('Patient unsure', 'المريض غير متأكد'),
  declined: L('Declined', 'فضّل عدم الإجابة'),
  na: L('Not applicable', 'لا ينطبق'),
}
export const yes = L('Yes', 'نعم'),
  no = L('No', 'لا')
// A leading number can detach from its Latin unit next to an Arabic label.
// Isolate only at display time, including inside an already quoted map answer.
function isolate(value: string) {
  return '\u2068' + value + '\u2069'
}
export function display(q: Question, a: Answer | undefined, lang: Lang) {
  if (!a) return states.unasked[lang]
  if (a.status !== 'answered') return states[a.status][lang]
  if (typeof a.value === 'boolean') return (a.value ? yes : no)[lang]
  if (q.field.type === 'choice') return q.field.options[String(a.value)][lang]
  if (a.regions?.length)
    return regionText(a.regions, lang) + (a.value ? ' · ' + isolate(String(a.value)) : '')
  if (a.approximate) return (lang === 'ar' ? 'نحو ' : 'approximately ') + isolate(String(a.value))
  return String(a.value)
}
type Recorded = Extract<Answer, { status: 'answered' }>
function quote(a: Recorded, text: string, lang: Lang) {
  const prefix = a.approximate ? (lang === 'ar' ? 'نحو ' : 'approximately ') : ''
  const original = a.approximate ? String(a.value) : text
  return prefix + '«' + isolate(original) + '»'
}
function join(list: string[], lang: Lang) {
  if (list.length < 2) return list.join('')
  if (lang === 'ar') return list.join(list.length === 2 ? ' و' : '، و')
  return list.slice(0, -1).join(', ') + ' and ' + list.at(-1)
}
export function present(
  v: View,
  c: Complaint | undefined,
  lang: Lang,
  {
    scopedOnly,
    selected,
    additional,
    repeated,
    clinical,
  }: {
    scopedOnly?: boolean
    selected?: Set<string>
    additional?: boolean
    repeated?: boolean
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
  function observation(q: Question, a: Recorded) {
    const value = display(q, a, lang)
    const printed =
      q.field.type === 'text'
        ? quote(a, value, lang)
        : q.key === 'site'
          ? chestLocation(value, a.value === 'diffuse', lang)
          : value
    const prefix =
      a.source === 'collateral'
        ? L('Collateral account — ', 'بحسب المرافق، ')
        : a.source === 'student' && q.section !== 'profile'
          ? L('Student account — ', 'بحسب توثيق الطالب، ')
          : undefined
    const unit = q.field.type === 'number' && q.field.unit.ar
    const sentence =
      ar && (unit === 'دقيقة' || unit === 'متر')
        ? q.report.ar.replace('{} ' + unit, arabicMeasure(Number(a.value), unit))
        : q.report[lang].replace('{}', () => printed)
    return (prefix?.[lang] ?? '') + sentence
  }
  function finding(a: Recorded, phrase: string) {
    const verb = attribution[a.source][a.value === true ? 'positive' : 'negative']
    return verb[lang] + phrase + '.'
  }
  if (c) {
    const key = presentingFeatures[c.symptom]
    const feature = key && answer(key)
    // A chosen path is a reason to ask. Only a direct answer can affirm or
    // deny it. Keep confirmed findings in their normal sections when other
    // reasons for exploring this episode still need a neutral introduction.
    const pending = c.additional?.length
      ? pathsFor(c).filter((path) => {
          const key = presentingFeatures[path]
          return !key || !answer(key)
        })
      : []
    if (pending.length) {
      const intro = repeated ? introduction.separateGroup : introduction.grouped
      const names = pending.map((path) =>
        path === 'other' ? c.wording : catalog[path].label[lang].toLowerCase(),
      )
      add('chief', intro[lang] + join(names, lang) + '.', [c.id])
    } else if (feature) {
      const q = byKey.get(feature.key)!
      const phrase = phraseFor(q)
      // A direct comparison (such as 24-hour output) is neither a yes nor a denial.
      const opening =
        q.field.type === 'choice'
          ? outputOpening(feature.source, display(q, feature, lang), !!repeated, lang)
          : finding(feature, repeated ? separateEpisode(phrase, lang) : phrase)
      add('chief', opening, [c.id, feature.id])
      consumed.add(feature.key)
    } else {
      const name =
        c.symptom === 'other'
          ? '«' + isolate(c.wording) + '»'
          : (concerns[c.symptom]?.[lang] ?? catalog[c.symptom].label[lang].toLowerCase())
      const intro = repeated
        ? introduction.repeated
        : additional
          ? introduction.additional
          : introduction.initial
      add('chief', intro[lang] + name + '.', [c.id])
    }
    // Keep independent accounts separate. Duration may describe the broader
    // episode even when the presenting symptom was specifically denied.
    for (const timing of [starts, durations]) {
      for (const key of timing) {
        const a = answer(key)
        if (!a) continue
        add('chief', observation(byKey.get(key)!, a), [a.id])
        consumed.add(key)
      }
    }
  }
  const groups: Section[] = [
    'profile',
    'urgent',
    'personalSafety',
    'suicidalThoughts',
    'harm',
    'behaviour',
    'substances',
    'sleepPattern',
    'activity',
    'mood',
    'anxiety',
    'panic',
    'perceptions',
    'beliefs',
    'skin',
    'oral',
    'joints',
    'weight',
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
    'during',
    'witness',
    'recovery',
    'respiratory',
    'sleep',
    'distribution',
    'course',
    'sputum',
    'vaccines',
    'animals',
    'foodWater',
    'contacts',
    'journey',
    'spells',
    'infections',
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
    if (section === 'joints') {
      // A more precise estimate replaces the broad interval only within the same account.
      const length = answer('stiffLength')
      const minutes = answer('stiffMinutes')
      if (length?.value === 'timed' && minutes && length.source === minutes.source) {
        add(section, observation(byKey.get(minutes.key)!, minutes), [length.id, minutes.id])
        consumed.add(length.key)
        consumed.add(minutes.key)
      }
    }
    if (section === 'urinary') {
      for (const [currentKey, usualKey] of [
        ['dayVoids', 'usualDayVoids'],
        ['nightVoids', 'usualNightVoids'],
      ]) {
        const current = answer(currentKey),
          usual = answer(usualKey)
        if (current?.source !== 'patient' || usual?.source !== 'patient') continue
        add(
          section,
          voidingCounts(currentKey === 'dayVoids', Number(current.value), Number(usual.value), lang),
          [current.id, usual.id],
        )
        consumed.add(current.key)
        consumed.add(usual.key)
      }
    }
    if (section === 'pain') {
      for (const area of ['joint', 'back', 'muscle'] as const) {
        const worst = answer(area + 'Peak')
        const current = answer(area + 'Current')
        if (worst?.source !== 'patient' || current?.source !== 'patient') continue
        add(section, painScores(area, Number(worst.value), Number(current.value), lang), [
          worst.id,
          current.id,
        ])
        consumed.add(worst.key)
        consumed.add(current.key)
      }
      const radiation = answer('backLegPain')
      const side = answer('backLegSide')
      if (radiation?.value === true && side && radiation.source === side.source) {
        add(section, observation(byKey.get(side.key)!, side), [radiation.id, side.id])
        consumed.add(radiation.key)
        consumed.add(side.key)
      }
      const site = answer('site'),
        quality = answer('quality'),
        course = answer('course')
      if (site?.source === 'patient' && quality?.source === 'patient') {
        const value = (a: Answer) => display(byKey.get(a.key)!, a, lang)
        const facts = [site, quality]
        let description = value(quality)
        if (course?.source === 'patient') {
          description = ar ? description + ' و' + value(course) : value(course) + ', ' + description
          facts.push(course)
        }
        const location = chestLocation(value(site), site.value === 'diffuse', lang)
        add(
          section,
          ar
            ? 'وُصف الألم ' + location + ' بأنه ' + description + '.'
            : 'The patient describes ' + description + ' pain ' + location + '.',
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
      const phrase = ar ? 'يبدأ ألم الصدر مع المجهود' : 'Exertion brings on the chest pain'
      let relief = ''
      const refs = [answer('exertion')!.id]
      consumed.add('exertion')
      if (rest) {
        consumed.add('rest')
        refs.push(rest.id)
        if (rest.value === false) relief = ar ? ' ولا يخف بالراحة' : ' and rest does not relieve it'
        else {
          relief = ar ? ' ويخف بالراحة' : ' and rest relieves it'
          if (time) {
            const minutes = Number(time.value)
            relief += ar ? ' بعد ' + arabicMeasure(minutes, 'دقيقة') : ' after ' + minutes + ' min'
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
      if (!a) continue
      if (typeof a.value !== 'boolean') {
        add(section, observation(q, a), [a.id])
      } else if (q.key === 'eventRecovered' || q.key === 'witnessRecovered') {
        const recovery = a.value ? phraseFor(q) : incompleteRecovery[lang]
        add(section, attribution[a.source].positive[lang] + recovery + '.', [a.id])
      } else if (a.source !== 'patient' || section === 'personalSafety') {
        // Keep present safety, earlier concerns and available support independently traceable.
        add(section, finding(a, phraseFor(q)), [a.id])
      } else {
        const list = a.value ? positives : negatives
        list.push(q)
      }
    }
    if (
      section === 'associated' &&
      positives.length &&
      negatives.length &&
      positives.length + negatives.length <= 3
    ) {
      const positive = join(positives.map(phraseFor), lang)
      const negative = join(negatives.map(phraseFor), lang)
      const contrast = introduction.contrast[lang]
      add(
        section,
        attribution.patient.positive[lang] + positive + contrast + negative + '.',
        [...positives, ...negatives].map((q) => v.read(q.key)!.id),
      )
      continue
    }
    for (const list of [positives, negatives]) {
      for (let i = 0; i < list.length; i += 3) {
        const chunk = list.slice(i, i + 3)
        const phrases = chunk.map(phraseFor)
        // Share a time qualifier only across matching authored findings in the same episode.
        const suffix =
          c?.symptom === 'functionalImpairment' && section === 'function'
            ? L(' during this period', ' خلال هذه الفترة')[lang]
            : chunk.every((q) => ['jointAche', 'jointSwell', 'jointMorning'].includes(q.key))
              ? L(' during this episode', ' خلال هذه النوبة')[lang]
              : undefined
        if (suffix && chunk.length > 1 && phrases.every((p) => p.endsWith(suffix))) {
          for (let j = 0; j < phrases.length - 1; j++) phrases[j] = phrases[j].slice(0, -suffix.length)
        }
        const phrase = join(phrases, lang)
        add(
          section,
          section === 'history' && list === positives
            ? introduction.history[lang] + phrase + '.'
            : finding(answer(chunk[0].key)!, phrase),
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
  const seen = new Set<Symptom>()
  return [
    ...shared.filter((l) => l.section === 'profile'),
    ...all.episodes.flatMap(({ view, c }, index) => {
      const repeated = pathsFor(c).some((path) => seen.has(path))
      for (const path of pathsFor(c)) seen.add(path)
      return present(view, c, lang, {
        scopedOnly: true,
        selected,
        clinical,
        additional: index > 0,
        repeated,
      })
    }),
    ...shared.filter((l) => l.section !== 'profile'),
  ]
}
