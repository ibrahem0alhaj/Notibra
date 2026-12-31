import { pathsFor } from '../content/episodeFamilies.ts'
import { isTiming } from '../content/timeline.ts'
import { regions, mapped } from '../content/anatomy.ts'
import { catalog } from '../content/catalog.ts'
import { byKey, questions } from '../content/questions.ts'
import { animalRoutes, concurrentAlerts, pathwayAlerts } from '../content/sources.ts'
import {
  version,
  informants,
  type Accounts,
  type Answer,
  type Encounter,
  type Complaint,
  type Question,
  type Input,
  type Value,
  type Priority,
  type Symptom,
  type Informant,
} from '../domain/model.ts'
import { evaluate, keys, evidence, type Lookup } from './rules.ts'
export function blank(): Encounter {
  return {
    id: crypto.randomUUID(),
    revision: 0,
    facts: {},
    version,
    complaints: [],
    related: [],
    nextEpisode: 1,
    seen: [],
  }
}
export function addComplaint(e: Encounter, symptom: Symptom, wording = ''): Encounter {
  if (
    typeof wording !== 'string' ||
    wording.length > 200 ||
    (symptom === 'other' ? !wording.trim() : !Object.hasOwn(catalog, symptom))
  )
    throw Error('Invalid complaint')
  return {
    ...e,
    revision: e.revision + 1,
    nextEpisode: e.nextEpisode + 1,
    complaints: [
      ...e.complaints,
      { id: crypto.randomUUID(), episode: e.nextEpisode, symptom, wording, merged: [] },
    ],
  }
}
export function address(q: Question, c?: Complaint) {
  return (q.scope === 'encounter' ? 'shared' : c?.id) + ':' + q.key
}
export function accepts(q: Question, value: Value) {
  const f = q.field
  switch (f.type) {
    case 'binary':
      return typeof value === 'boolean'
    case 'text':
      return typeof value === 'string' && value.trim() !== '' && value.length <= 200
    case 'number':
      return typeof value === 'number' && Number.isInteger(value) && value >= f.min && value <= f.max
    case 'choice':
      return typeof value === 'string' && Object.hasOwn(f.options, value)
  }
}
export const priority: Record<Priority, number> = { critical: 0, important: 1, optional: 2 }
// For equal priorities, keep follow-ups first. Current personal safety is
// shared, but should not fall behind every episode's earlier history.
function focused(q: Question) {
  return q.scope === 'complaint' || (q.section === 'personalSafety' && q.priority === 'critical')
}
export function compareFollowUps(a: Question, b: Question) {
  return Number(!!b.gate) - Number(!!a.gate) || Number(focused(b)) - Number(focused(a))
}
export const dependencies = new Map(questions.map((q) => [q.key, q.gate ? keys(q.gate.when) : []]))
export function applies(q: Question, symptom?: Symptom) {
  return q.symptom === 'shared' || q.symptom === symptom || !!(symptom && q.also?.includes(symptom))
}
function same(a: Answer, b: Input) {
  return (
    a.status === b.status &&
    (a.status !== 'answered' ||
      (b.status === 'answered' &&
        a.value === b.value &&
        a.approximate === b.approximate &&
        a.regions?.join() === b.regions?.join()))
  )
}
function agreed(accounts?: Accounts) {
  if (!accounts) return
  const { entries, selected } = accounts
  if (selected) return entries.find((a) => a.id === selected)
  const reported = entries.filter((a) => a.status !== 'unasked')
  if (!reported.length) return entries[0]
  if (reported.every((a) => same(a, reported[0]))) return reported.find((a) => !a.stale) ?? reported[0]
}
// Definitions are validated in topological order. No disputed source enters the active map.
export function project(e: Encounter, c?: Complaint) {
  if (c && !e.complaints.includes(c)) throw Error('Unknown episode')
  const active = new Map<string, Answer>()
  const read: Lookup = (k) => active.get(k)
  const visible: Question[] = []
  const stale: Question[] = []
  const disputes = new Set<string>()
  const accounts = (q: Question): Accounts | undefined => e.facts[address(q, c)]
  const raw = (q: Question) => agreed(accounts(q))
  const encounterPaths = new Set(e.complaints.flatMap(pathsFor))
  for (const q of questions) {
    if (!applies(q, c?.symptom) && !c?.additional?.some((item) => applies(q, item.symptom))) continue
    if (q.relevantTo && !q.relevantTo.some((p) => encounterPaths.has(p))) continue
    const fact = raw(q)
    if (accounts(q)?.entries.some((a) => a.stale)) stale.push(q)
    if (q.gate && evaluate(q.gate.when, read) !== true) continue
    visible.push(q)
    if (!fact && accounts(q)) disputes.add(q.key)
    if (fact && !fact.stale) active.set(q.key, fact)
  }
  return { visible, read, stale, raw, accounts, disputes }
}
// Invalidate the entire dependency subtree, including currently hidden branches.
export function invalidate(facts: Encounter['facts'], affected: Set<string>, c?: Complaint) {
  for (const q of questions) {
    if (!dependencies.get(q.key)?.some((k) => affected.has(k))) continue
    affected.add(q.key)
    const id = address(q, c)
    if (!facts[id]) continue
    facts[id] = {
      entries: facts[id].entries.map((a) => (a.status === 'unasked' ? a : { ...a, stale: true })),
    }
  }
}
function change(e: Encounter, c: Complaint | undefined, q: Question, accounts: Accounts) {
  const facts = { ...e.facts, [address(q, c)]: accounts }
  if (q.scope === 'encounter') {
    invalidate(facts, new Set([q.key]))
    for (const episode of e.complaints) invalidate(facts, new Set([q.key]), episode)
  } else invalidate(facts, new Set([q.key]), c)
  return { ...e, revision: e.revision + 1, facts }
}
export function defaultSource(q: Question, historySource?: Answer): Informant {
  if (q.witness) return 'collateral'
  if (q.section === 'profile') return 'student'
  if (historySource?.status === 'answered' && historySource.value === 'collateral') return 'collateral'
  return q.observerOnly ? 'student' : 'patient'
}
export function record(
  e: Encounter,
  c: Complaint | undefined,
  key: string,
  input: Input,
  source?: Informant,
  editId?: string,
): Encounter {
  const q = byKey.get(key)
  if (!q || !project(e, c).visible.includes(q)) throw Error('Inactive question')
  if (input.status === 'answered' && input.approximate && !isTiming(key)) throw Error('Invalid timing')
  if (input.status === 'answered' && input.regions?.length) {
    const ids = input.regions
    if (
      !mapped(key) ||
      typeof input.value !== 'string' ||
      input.value.length > 200 ||
      new Set(ids).size !== ids.length ||
      ids.some((id) => !regions.some((r) => r.id === id))
    )
      throw Error('Invalid map')
  } else if (
    input.status === 'answered'
      ? !accepts(q, input.value)
      : !['unknown', 'unsure', 'na', 'unasked', 'declined'].includes(input.status)
  )
    throw Error('Invalid answer')
  source ??= defaultSource(q, project(e).read('informant'))
  if (q.observerOnly && source === 'patient') throw Error('Observer account required')
  if (q.witness && source !== 'collateral') throw Error('Witness account required')
  if (!Object.hasOwn(informants, source)) throw Error('Unknown informant')
  const entries = e.facts[address(q, c)]?.entries ?? []
  const matching = entries.filter((a) => a.source === source && (!editId || a.id === editId))
  if (matching.length > 1 || (editId && !matching.length)) throw Error('Select an account first')
  const old = matching[0]
  if (old && !old.stale && same(old, input)) return e
  const revision = e.revision + 1
  const scoped = q.scope === 'complaint'
  const data: Input =
    input.status === 'answered'
      ? {
          status: input.status,
          value: input.value,
          ...(input.approximate ? { approximate: true } : {}),
          ...(input.regions?.length ? { regions: [...input.regions] } : {}),
        }
      : { status: input.status }
  const answer: Answer = {
    ...data,
    id: e.id + '@' + revision,
    key,
    revision,
    scope: scoped ? c!.id : e.id,
    origin: old?.origin ?? (scoped ? c!.episode : undefined),
    source,
    stale: false,
  }
  return change(e, c, q, {
    entries: old ? entries.map((a) => (a === old ? answer : a)) : [...entries, answer],
  })
}
export function resolve(e: Encounter, c: Complaint | undefined, q: Question, id: string) {
  const view = project(e, c),
    entries = view.accounts(q)?.entries
  const a = entries?.find((x) => x.id === id)
  if (!view.visible.includes(q) || !entries || !a || a.status === 'unasked')
    throw Error('Invalid selection')
  // Choosing a stale account also explicitly reconfirms that single value.
  const confirmed = a.stale
    ? { ...a, stale: false, id: e.id + '@' + (e.revision + 1), revision: e.revision + 1 }
    : a
  return change(e, c, q, {
    entries: entries.map((x) => (x === a ? confirmed : x)),
    selected: confirmed.id,
  })
}
// A reused definition can be a safety input in only some of its pathways.
const alertInputs = new Map(
  Object.entries(pathwayAlerts).map(([path, rules]) => [
    path,
    new Set(rules.flatMap((rule) => keys(rule.when))),
  ]),
)
// A rule or question reused across paths contributes only once to this episode.
export function episodeAlerts(c: Complaint) {
  if (!c.additional?.length) return pathwayAlerts[c.symptom]
  const rules = pathsFor(c).flatMap((path) => pathwayAlerts[path])
  // Combining paths must preserve any acute pair previously seen across episodes.
  return [
    ...new Set([
      ...rules,
      ...concurrentAlerts.filter((rule) =>
        keys(rule.when).every((k) => pathsFor(c).some((p) => applies(byKey.get(k)!, p))),
      ),
    ]),
  ]
}

export function assess(e: Encounter, c?: Complaint) {
  const view = project(e, c),
    { visible, read } = view
  const bank = c ? episodeAlerts(c) : []
  const value = (k: string) => {
    const a = read(k)
    return a?.status === 'answered' ? a.value : undefined
  }
  const peak = value('peak'),
    current = value('current')
  const conflicts = new Set(view.disputes)
  const legPeak = value('legPeak')
  for (const [maximum, present] of [
    ['peak', 'current'],
    ['peak', 'abdIntensity'],
    ['legPeak', 'legCurrent'],
    ['swallowPeak', 'swallowLatest'],
    ['burnPeak', 'burnCurrent'],
    ['voidPeak', 'voidLatest'],
    ['musclePeak', 'muscleCurrent'],
    ['backPeak', 'backCurrent'],
    ['jointPeak', 'jointCurrent'],
  ]) {
    const worst = value(maximum),
      now = value(present)
    if (typeof now === 'number' && typeof worst === 'number' && now > worst) {
      conflicts.add(maximum)
      conflicts.add(present)
    }
  }
  for (const [peakKey, episodeKey] of [
    ['musclePeak', 'muscleAche'],
    ['backPeak', 'backEpisode'],
    ['jointPeak', 'jointAche'],
    ['voidPeak', 'voidPain'],
    ['burnPeak', 'burnEpisode'],
    ['swallowPeak', 'swallowPain'],
  ]) {
    if (value(peakKey) === 0 && value(episodeKey) === true) {
      conflicts.add(peakKey)
      conflicts.add(episodeKey)
    }
  }
  for (const [key, nowKey, peakKey] of [
    ['jointSevere', 'jointCurrent', 'jointPeak'],
    ['jointBlocked', 'jointCurrent', 'jointPeak'],
    ['muscleSevere', 'muscleCurrent', 'musclePeak'],
  ]) {
    if (value(key) === true && (value(nowKey) === 0 || value(peakKey) === 0)) {
      if (value(nowKey) === 0) conflicts.add(nowKey)
      conflicts.add(key)
    }
  }
  if (value('burnCurrent') === 0 && value('chestBurnNow') === true) {
    conflicts.add('burnCurrent')
    conflicts.add('chestBurnNow')
  }
  if (legPeak === 0) {
    for (const key of ['suddenLegPain', 'legRestPain']) {
      if (value(key) === true) {
        conflicts.add('legPeak')
        conflicts.add(key)
      }
    }
  }
  const pattern = value('dizzyCourse')
  if (
    (pattern === 'single' && value('dizzyNow') === true) ||
    (pattern === 'continuous' && value('dizzyNow') === false)
  ) {
    conflicts.add('dizzyCourse')
    conflicts.add('dizzyNow')
  }
  // Only compare explicit accounts of the same endpoint. Failing to respond
  // or remember is not proof of loss of consciousness.
  for (const [reported, observed] of [
    ['eventRecovered', 'witnessRecovered'],
    ['blackoutFall', 'observedFall'],
  ]) {
    const a = value(reported),
      b = value(observed)
    if (typeof a === 'boolean' && typeof b === 'boolean' && a !== b) {
      conflicts.add(reported)
      conflicts.add(observed)
    }
  }
  for (const key of ['eventRecovered', 'witnessRecovered']) {
    if (value(key) !== true) continue
    for (const current of ['unresponsiveNow', 'convulsingNow']) {
      if (value(current) === true) {
        conflicts.add(key)
        conflicts.add(current)
      }
    }
  }
  // Either loss can explain a combined report. A denial of just one cannot contradict it.
  if (value('muscleLoss') === false && value('senseLoss') === false) {
    for (const key of ['neuroWake', 'neuroFocal']) {
      if (value(key) !== true) continue
      conflicts.add(key)
      conflicts.add('muscleLoss')
      conflicts.add('senseLoss')
    }
  }
  // A recent fall is still a safety signal when the recorded annual count is zero.
  const noFalls =
    value('gaitFallCount') === 0
      ? 'gaitFallCount'
      : value('gaitFallRecall') === false
        ? 'gaitFallRecall'
        : undefined
  if (noFalls) {
    for (const key of ['gaitFallHead', 'gaitFallInjury', 'gaitFallBlackout']) {
      if (value(key) === true) {
        conflicts.add(noFalls)
        conflicts.add(key)
      }
    }
  }
  // Withhold contradictory statements, but keep direct positive safety signals.
  for (const [positive, denied] of [
    ['loss', 'awarenessChange'],
    ['voiceSelf', 'hearVoices'],
    ['voiceOthers', 'hearVoices'],
    ['voicePressure', 'hearVoices'],
    ['observedConfusion', 'dizzyConfusion'],
    ['functionLoss', 'dailyLimit'],
    ['workImpact', 'dailyLimit'],
    ['observedDrop', 'activityDrop'],
    ['observedNeeds', 'basicNeeds'],
    ['observedActivity', 'overactivity'],
    ['heardSuicide', 'spokeOfSuicide'],
    ['observedInjury', 'injuryConcern'],
    ['observedSudden', 'suddenBehaviour'],
    ['observedSudden', 'behaviourEpisode'],
    ['suddenBehaviour', 'behaviourEpisode'],
    ['observedSlowing', 'slowerResponses'],
    ['observedUseBreathing', 'useBreathing'],
    ['opioidOverlap', 'useOverlap'],
    ['tremorSudden', 'tremorEpisode'],
    ['tremorRapid', 'tremorEpisode'],
    ['tremorAfterReduction', 'tremorEpisode'],
    ['gaitSudden', 'gaitChange'],
    ['gaitUnable', 'gaitChange'],
    ['gaitRapid', 'gaitChange'],
    ['numbSudden', 'senseLoss'],
    ['numbRapid', 'senseLoss'],
    ['backSaddle', 'senseLoss'],
    ['muscleSudden', 'muscleLoss'],
    ['muscleAscending', 'muscleLoss'],
    ['muscleRapid', 'muscleLoss'],
    ['muscleSevere', 'muscleAche'],
    ['backFever', 'backEpisode'],
    ['backTrauma', 'backEpisode'],
    ['jointSevere', 'jointAche'],
    ['jointBlocked', 'jointAche'],
    ['jointShape', 'jointInjured'],
    ['nodeCollar', 'nodeEpisode'],
    ['nodeGrowing', 'nodeEpisode'],
    ...animalRoutes.map((key) => [key, 'animalContact']),
    ['contactTB', 'contactEpisode'],
    ['shakeNow', 'shakeEpisode'],
    ['shakeOverlap', 'chillShiver'],
    ['shakeUnresponsive', 'shakeAwareness'],
    ['surfaceFever', 'tripFever'],
    ['surfaceFever', 'giFever'],
    ['paleSudden', 'paleEpisode'],
    ['paleNow', 'paleEpisode'],
    ['colourLimbPale', 'paleEpisode'],
    ['fatigueRapid', 'haemFatigue'],
    ['bleedUncontrolled', 'bleedNow'],
    ['bleedUncontrolled', 'bleedEpisode'],
    ['haemDisorder', 'bleedingTendency'],
    ['bleedHeavy', 'bleedEpisode'],
    ['bleedProcedure', 'bleedEpisode'],
    ['bleedNose', 'bleedEpisode'],
    ['bleedGums', 'bleedEpisode'],
    ['haemRectal', 'bleedEpisode'],
    ['bleedNow', 'bleedEpisode'],
    ['rayPersistent', 'rayEpisode'],
    ['skinPeel', 'skinEpisode'],
    ['skinDusky', 'skinEpisode'],
    ['skinSpotsNow', 'skinEpisode'],
    ['skinRapid', 'skinEpisode'],
    ['skinTight', 'skinEpisode'],
    ['oralPersistent', 'oralEpisode'],
    ['moveAfterInjury', 'jointInjured'],
    ['jointBlocked', 'moveLimited'],
    ['jointBlocked', 'moveStill'],
    ['suddenGain', 'weightUp'],
    ['veryNauseous', 'giNausea'],
    ['salivaBlocked', 'swallowTrouble'],
    ['noDrinksNow', 'swallowTrouble'],
    ['noDrinksNow', 'liquidTrouble'],
    ['swallowBegin', 'swallowTrouble'],
    ['solidTrouble', 'swallowTrouble'],
    ['liquidTrouble', 'swallowTrouble'],
    ['pillTrouble', 'swallowTrouble'],
    ['chestBurnNow', 'burnEpisode'],
    ['burnEarlier', 'burnEpisode'],
    ['burnExertion', 'burnEpisode'],
    ['backWithVomit', 'abdVomiting'],
    ['now', 'giChest'],
    ['effortChest', 'giChest'],
    ['frequentVomiting', 'giVomit'],
    ['rectalOngoing', 'rectalNow'],
    ['profuseLoose', 'giLoose'],
    ['bloodyLoose', 'giLoose'],
    ['haemNow', 'giVomit'],
    ['haemEarlier', 'giVomit'],
    ['greenVomit', 'giVomit'],
    ['vomitAfterInjury', 'giVomit'],
    ['vomitBlood', 'giVomit'],
    ['severeAbd', 'giPain'],
    ['suddenBellyPain', 'giPain'],
    ['noUrineNow', 'lessUrine'],
    ['constantBellyPain', 'giPain'],
    ['abdNow', 'giPain'],
    ['severeAbd', 'abdNow'],
    ['pinkFroth', 'cough'],
    ['pinkFroth', 'productive'],
    ['pinkFroth', 'phlegmRaised'],
    ['bloodNow', 'cough'],
    ['coughWorse', 'cough'],
  ]) {
    if (value(positive) === true && value(denied) === false) {
      conflicts.add(positive)
      conflicts.add(denied)
    }
  }
  if (value('paleSudden') === true && value('paleExtent') === 'local') {
    conflicts.add('paleSudden')
    conflicts.add('paleExtent')
  }
  // A complete block now and a partial limit at worst must refer to the same joint.
  if (value('jointBlocked') === true && value('jointMultiple') === false) {
    if (value('moveExtent') === 'some') {
      conflicts.add('jointBlocked')
      conflicts.add('moveExtent')
    }
    if (value('movePain') === false) {
      conflicts.add('jointBlocked')
      conflicts.add('movePain')
    }
  }
  if (value('oralPersistent') === true && value('oralCourse') === 'healed') {
    conflicts.add('oralPersistent')
    conflicts.add('oralCourse')
  }
  // A completely uniform account cannot also alternate between hard and loose.
  // A zero count this week says nothing about earlier weeks or current ability.
  const bowelForm = value('bowelForm')
  if (value('alternating') === true && ['hard', 'formed', 'loose'].includes(String(bowelForm))) {
    conflicts.add('alternating')
    conflicts.add('bowelForm')
  }
  if (value('bloodyLoose') === true && (bowelForm === 'hard' || bowelForm === 'formed')) {
    conflicts.add('bloodyLoose')
    conflicts.add('bowelForm')
  }
  if (value('habitCourse') === 'unchanged' && value('calibreChange') === true) {
    conflicts.add('habitCourse')
    conflicts.add('calibreChange')
  }
  const count = value('looseCount')
  // A formed-only account conflicts with a positive loose-stool observation.
  // Zero in the last day can coexist with symptoms earlier in the episode.
  const form = value('looseForm')
  const looseEvidence = ['looseEpisode', 'bloodyLoose', 'looseNight'].filter((k) => value(k) === true)
  if (typeof count === 'number' && count > 0) looseEvidence.push('looseCount')
  if (value('looseDuration') !== undefined) looseEvidence.push('looseDuration')
  if (form === 'water') looseEvidence.push('looseForm')
  if (looseEvidence.length && (form === 'formed' || value('looseEpisode') === false)) {
    looseEvidence.forEach((k) => conflicts.add(k))
    if (form === 'formed') conflicts.add('looseForm')
    if (value('looseEpisode') === false) conflicts.add('looseEpisode')
  }
  if (value('speech') === true && value('dyspNow') === false) {
    conflicts.add('speech')
    conflicts.add('dyspNow')
  }
  if (value('abdIntensity') === 0 && value('abdNow') === true) {
    conflicts.add('abdIntensity')
    conflicts.add('abdNow')
  }
  if (current === 0 && value('now') === true) {
    conflicts.add('current')
    conflicts.add('now')
  }
  if (peak === 0) {
    // In an abdominal interview 'now' is an independent chest symptom.
    const painSignals =
      c?.symptom === 'abdomen' ? ['severeAbd', 'abdNow', 'backWithVomit', 'abdExertion'] : ['now']
    for (const key of painSignals) {
      if (value(key) === true) {
        conflicts.add('peak')
        conflicts.add(key)
      }
    }
  }
  if (value('vomitBlood') === true && value('abdVomiting') === false) {
    conflicts.add('vomitBlood')
    conflicts.add('abdVomiting')
  }
  // A detail such as waking with rest pain cannot substantiate a report
  // while its parent is disputed. Preserve direct safety triggers even when statements conflict.
  for (const q of visible) {
    if (read(q.key)?.status === 'answered' && dependencies.get(q.key)?.some((key) => conflicts.has(key)))
      conflicts.add(q.key)
  }
  // Match the cross-episode policy for pairs within one episode.
  const warnings = bank
    .filter((r) => evaluate(r.when, read) === true)
    .map((rule) => ({ rule, triggers: evidence(rule.when, read) }))
    .filter(
      ({ rule, triggers }) =>
        !concurrentAlerts.includes(rule) || !triggers.some((key) => conflicts.has(key)),
    )
  const activePaths = e.complaints.flatMap(pathsFor)
  const localInputs = c?.additional?.length
    ? new Set(bank.flatMap((r) => keys(r.when)))
    : c && alertInputs.get(c.symptom)
  const rank = (q: Question): Priority => {
    const safetyInput =
      q.scope === 'encounter'
        ? activePaths.some((path) => alertInputs.get(path)?.has(q.key))
        : (q.also || c?.additional?.length) && localInputs?.has(q.key)
    return safetyInput ? 'critical' : q.priority
  }
  const gaps = visible
    .filter((q) => {
      // An active Not applicable documents the question without supplying a clinical value.
      const status = read(q.key)?.status
      return conflicts.has(q.key) || (status !== 'answered' && status !== 'na')
    })
    .sort((a, b) => priority[rank(a)] - priority[rank(b)] || compareFollowUps(a, b))
  const queue = gaps.filter(
    (q) => !read(q.key) || read(q.key)?.status === 'unasked' || conflicts.has(q.key),
  )
  const safety = gaps.filter((q) => rank(q) === 'critical')
  return { ...view, rank, gaps, queue, safety, warnings, conflicts }
}
export type View = ReturnType<typeof assess>
