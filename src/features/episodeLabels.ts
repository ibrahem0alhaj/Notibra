import { pathsFor } from '../content/episodeFamilies'
import { catalog } from '../content/catalog'
import { byKey } from '../content/questions'
import type { Complaint, Lang } from '../domain/model'
import type { Overview } from '../engine/overview'
import { display } from '../presentation/report'
import { labels } from './language'

export function entryLabel(n: number, lang: Lang) {
  return lang === 'ar' ? 'الإدخال ' + n.toLocaleString('ar-EG') : 'Entry ' + n
}

// Prefer short, active location or timing answers. Never truncate a reported detail
// or turn a disputed account into the label for an episode.
const contextKeys = [
  'site',
  'abdLocation',
  'headLocation',
  'muscleSites',
  'weakSites',
  'backSites',
  'infectionSites',
  'nodeSites',
  'paleSites',
  'bruiseSites',
  'bleedSites',
  'skinSites',
  'oralSites',
  'raySites',
  'jointSites',
  'legSite',
  'swallowPainSite',
  'burnLocation',
  'eventStart',
  'eventDuration',
  'duration',
  'onset',
  'painStart',
  'respOnset',
  'mskStart',
  'jointStart',
  'weightStart',
  'waterStart',
  'urinaryStart',
  'giOnset',
  'looseOnset',
]
type Episode = Overview['episodes'][number]
type Detail = { key: string; text: string }
function context({ view }: Episode, lang: Lang) {
  const details: Detail[] = []
  for (const key of contextKeys) {
    const answer = view.read(key)
    if (answer?.status !== 'answered' || view.conflicts.has(key)) continue
    const q = byKey.get(key)!
    const value = display(q, answer, lang).trim()
    if (value.length <= 28)
      details.push({ key, text: q.field.type === 'text' ? '«\u2068' + value + '\u2069»' : value })
  }
  return details
}

export function episodeLabels(episodes: Overview['episodes']) {
  const details = { en: new Map<string, Detail>(), ar: new Map<string, Detail>() }
  for (const symptom of new Set(episodes.map(({ c }) => c.symptom))) {
    const group = episodes.filter(({ c }) => c.symptom === symptom)
    if (group.length < 2) continue
    for (const lang of ['en', 'ar'] as const) {
      const choices = group.map((episode) => context(episode, lang))
      group.forEach(({ c }, i) => {
        const unique = choices[i].find(({ text }) =>
          choices.every((other, j) => i === j || other.every((item) => item.text !== text)),
        )
        details[lang].set(c.id, unique ?? { key: 'entry', text: entryLabel(c.episode, lang) })
      })
    }
  }

  return (c: Complaint | undefined, lang: Lang, placement?: 'option' | 'order') => {
    if (!c) return labels.shared[lang]
    const name = pathsFor(c)
      .map((path) => (path === 'other' ? labels.custom : catalog[path].label)[lang])
      .join(' + ')
    const detail = details[lang].get(c.id)
    // The ordering list already shows duration on its own line.
    if (!detail || (placement === 'order' && detail.key === 'duration')) return name
    // Put the distinguishing part first in a narrow native picker.
    return placement === 'option' ? detail.text + ' · ' + name : name + ' · ' + detail.text
  }
}
export type Scope = ReturnType<typeof episodeLabels>
