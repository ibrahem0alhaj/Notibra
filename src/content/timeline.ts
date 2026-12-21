import { L } from '../domain/model.ts'

// One ungated start and duration per pathway. Do not repurpose last-spell
// timing, time unconscious or a conditional observation as overall onset.
export const starts = new Set([
  'onset',
  'neuroStart',
  'episodeWhen',
  'respOnset',
  'painStart',
  'activityStart',
  'oedemaStart',
  'waterStart',
  'mskStart',
  'jointStart',
  'weightStart',
  'urinaryStart',
  'dizzyStart',
  'giOnset',
  'swallowStart',
  'bloatStart',
  'looseOnset',
  'colourStart',
  'eventStart',
  'otherStart',
])
export const durations = new Set(['duration', 'spellDuration', 'palDuration', 'eventDuration'])
// Last usual function and first observation can be estimates without becoming onset dates.
export const isTiming = (key: string) =>
  ['visitDate', 'neuroLastUsual', 'neuroNoticed'].includes(key) || starts.has(key) || durations.has(key)
export const approximate = L('Approximate', 'تقريبي')
export const dateProblems = {
  invalid: L('Check the calendar date.', 'تحقّق من صحة التاريخ.'),
  order: L(
    'Dates disagree with the order. Check dates or move the events.',
    'التواريخ لا تتفق مع الترتيب. راجعها أو غيّر ترتيب الأحداث.',
  ),
  visit: L(
    'Onset is after the encounter. Clarify both dates.',
    'تأتي البداية بعد المقابلة. راجع التاريخين.',
  ),
}
