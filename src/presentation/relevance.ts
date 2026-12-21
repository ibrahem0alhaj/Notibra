import { neuroEvents } from '../content/catalog.ts'
import { starts, durations } from '../content/timeline.ts'
import { presentingFeatures, type FactualFormat } from '../content/formats.ts'
import type { Item, Overview } from '../engine/overview.ts'
import { dependencies } from '../engine/session.ts'

// Select before composing sentences. One observation must never pull unrelated
// findings into a shorter report just because they share a sentence.
const core = new Set([
  'sensorySide',
  'sensorySite',
  'sensoryExtent',
  'tinglingSite',
  'motorSite',
  'motorSide',
  'motorTask',
  'neuroBaseline',
  'neuroCourse',
  'neuroRemaining',
  'neuroRecovery',
  'lossBasis',
  'wakingCourse',
  'eventRecall',
  'awarenessChange',
  'observedBefore',
  'observedAfter',
  'observedResponse',
  'responseInterval',
  'movementSequence',
  'observedLength',
  'backToUsualTime',
  'eventResidual',
  'age',
  'informant',
  'reliability',
  ...starts,
  ...durations,
  'functionBaseline',
  'lostTask',
  'functionCourse',
  'workImpact',
  'supportGap',
  'observedFunction',
  'intentCourse',
  'earlierPlanTiming',
  'overlapSequence',
  'harmTime',
  'harmMeaning',
  'harmExpectation',
  'observedHarmTime',
  'harmUrgePattern',
  'priorHarmCourse',
  'useAgent',
  'lastUse',
  'useAmount',
  'useRoute',
  'usePattern',
  'useShiftTiming',
  'reductionTiming',
  'medicineSequence',
  'useOverlapTiming',
  'exposureCourse',
  'behaviourBaseline',
  'lastUsual',
  'behaviourExample',
  'behaviourCourse',
  'variationDetail',
  'observedBaseline',
  'sleepSchedule',
  'sleepOpportunity',
  'sleepTiming',
  'sleepContinuity',
  'sleepLonger',
  'activityCourse',
  'sleepNeed',
  'sleepDifficulty',
  'sampleSleep',
  'sleepComparison',
  'panicPeak',
  'panicRecovery',
  'panicAvoid',
  'panicAvoidDetail',
  'sensoryCourse',
  'sensoryMeaning',
  'beliefDescription',
  'beliefContext',
  'beliefCourse',
  'perceivedThreat',
  'worry',
  'worryControl',
  'avoidance',
  'avoidedActivities',
  'lostInterest',
  'dailyLimit',
  'dailyTasks',
  'selfCareChange',
  'selfCareNeeds',
  'sweatNights',
  'sweatSoaked',
  'sweatCool',
  'exposureAccount',
  'exposureTiming',
  'exposureSingle',
  'sharpDetail',
  'fluidDetail',
  'contactDates',
  'contactSetting',
  'contactProximity',
  'contactTBDetail',
  'tripRoute',
  'tripDates',
  'tripReturnDate',
  'tripFeverCourse',
  'vaccineTarget',
  'vaccineProduct',
  'vaccineDate',
  'vaccineSymptoms',
  'vaccineSevereDetail',
  'animalSpecies',
  'animalDates',
  'animalWoundSite',
  'animalRouteTime',
  'animalSalivaSite',
  'foodConcern',
  'foodMeal',
  'foodTime',
  'waterConcern',
  'waterSource',
  'waterTime',
  'waterRecreation',
  'waterActivity',
  'intakeTiming',
  'shakeLength',
  'shakeOverlap',
  'shakeRecovery',
  'chillLength',
  'chillShiver',
  'spellFeverTiming',
  'infectionSites',
  'infectionFrequency',
  'infectionClear',
  'infectionWeightOverlap',
  'nodeSites',
  'nodeSweatOverlap',
  'nodeSize',
  'nodeTender',
  'paleSites',
  'pallorCourse',
  'paleObserver',
  'fatigueCourse',
  'fatigueTasks',
  'fatigueEffort',
  'muscleSites',
  'weakSites',
  'musclePeak',
  'muscleCurrent',
  'weakUse',
  'muscleOverlap',
  'backSites',
  'backPeak',
  'backCurrent',
  'backLegSide',
  'bruiseSites',
  'bruiseAppearance',
  'bruiseMinor',
  'bleedSites',
  'bleedAmount',
  'bleedDuration',
  'bleedTrend',
  'skinSites',
  'skinAppearance',
  'skinSun',
  'oralSites',
  'oralCourse',
  'oralPain',
  'oralLongest',
  'raySites',
  'rayColours',
  'rayCold',
  'rayDuration',
  'jointSites',
  'moveTasks',
  'moveExtent',
  'swellSites',
  'stiffSites',
  'jointMultiple',
  'stiffLength',
  'stiffMinutes',
  'jointPeak',
  'jointCurrent',
  'drinkingMore',
  'voidEstimate',
  'lossAmount',
  'lossBeyondPlan',
  'lossExplanation',
  'lossNodeOverlap',
  'gainAmount',
  'lossIntent',
  'gainIntent',
  'voidPain',
  'voidFrequency',
  'voidUrgency',
  'voidPhase',
  'voidVolume',
  'dayVoids',
  'usualDayVoids',
  'usualNightVoids',
  'nightVoids',
  'voidDailyAmount',
  'voidPeak',
  'voidLatest',
  'voidLeak',
  'urgeDelay',
  'urgeLeak',
  'dizzyCourse',
  'spellLength',
  'spinLength',
  'positionalSpin',
  'headTrigger',
  'motionWorse',
  'standingTrigger',
  'site',
  'abdLocation',
  'upperSite',
  'headLocation',
  'headQuality',
  'legPeak',
  'legCurrent',
  'burnPeak',
  'burnCurrent',
  'swallowPeak',
  'swallowLatest',
  'abdIntensity',
  'peak',
  'current',
  'exertion',
  'rest',
  'restTime',
  'course',
  'bodyOrigin',
  'bodySpread',
  'whereTo',
  'allergy',
  'reaction',
])
function relevance({ q, c, view }: Item) {
  if (view.rank(q) === 'critical') return 0
  if (
    c &&
    neuroEvents.includes(c.symptom) &&
    ['lossDuration', 'prodromeDetails', 'eventContext'].includes(q.key)
  )
    return 1
  if (core.has(q.key) || (c && presentingFeatures[c.symptom] === q.key)) return 1
  if (q.priority === 'optional') return 5
  const a = view.read(q.key)
  if (a?.status !== 'answered') return 5
  if (a.value === true || ['meds', 'conditions', 'visit', 'sex'].includes(q.key)) return 2
  // Keep episode-level denials in a sparse oral history when there is room.
  if (c) return 3
  return 4
}
export function selection(all: Overview, format: FactualFormat) {
  if (format === 'long') return
  const active = all.items.filter(
    ({ q, view }) => !view.conflicts.has(q.key) && view.read(q.key)?.status === 'answered',
  )
  const selected = new Set<string>()
  function include({ view, q }: Item) {
    function add(key: string) {
      const a = view.read(key)
      if (a?.status !== 'answered' || view.conflicts.has(key) || selected.has(a.id)) return
      selected.add(a.id)
      for (const parent of dependencies.get(key) ?? []) add(parent)
    }
    add(q.key)
  }
  const ordered = active.sort((a, b) => relevance(a) - relevance(b))
  // Preserve warning inputs even for acknowledged and cross-episode warnings.
  const triggers = new Set(all.warnings.flatMap((w) => w.triggers.map((t) => t.answer.id)))
  const represented = new Set<string>()
  for (const item of ordered) {
    const { c, q, view } = item
    if (relevance(item) <= 1 || triggers.has(view.read(q.key)!.id) || (c && !represented.has(c.id))) {
      include(item)
      if (c) represented.add(c.id)
    }
  }
  // Approximate oral budgets, independent of output language. Do not pad sparse cases.
  const brief = format === 'brief'
  for (const item of ordered) {
    if (selected.size >= (brief ? 14 : 36) || relevance(item) > (brief ? 3 : 4)) break
    include(item)
  }
  return selected
}
