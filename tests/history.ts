import type { Informant, Input, Lang, Symptom, Value } from '../src/domain/model'
import { overview } from '../src/engine/overview'
import { addComplaint, assess, blank, record } from '../src/engine/session'
import { presentAll } from '../src/presentation/report'

export const answered = (value: Value): Input => ({ status: 'answered', value })
export function history(...paths: Symptom[]) {
  let e = paths.reduce((e, path) => addComplaint(e, path), blank())
  const at = (index: number) => e.complaints[index]
  const all = () => overview(e)
  const view = (i = 0) => assess(e, at(i))
  const write = (key: string, input: Input, i = 0, source?: Informant) => {
    e = record(e, at(i), key, input, source)
  }
  const set = (key: string, value: Value, i = 0, source?: Informant) =>
    write(key, answered(value), i, source)
  const lines = (lang: Lang = 'en') => presentAll(all(), lang)
  const text = (lang: Lang = 'en') =>
    lines(lang)
      .map((l) => l.text)
      .join(' ')
  return { all, view, write, set, lines, text, encounter: () => e }
}
