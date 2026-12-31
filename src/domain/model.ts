export const version = '0.28.0'
export type Lang = 'en' | 'ar'
export type Label = Record<Lang, string>
export const L = (en: string, ar: string): Label => ({ en, ar })
export const sections = {
  profile: L('Patient context', 'بيانات الحالة'),
  urgent: L('Initial assessment', 'التقييم الأولي'),
  personalSafety: L('Personal safety', 'السلامة الشخصية'),
  suicidalThoughts: L('Suicide history', 'تاريخ أفكار الانتحار وأفعاله'),
  harm: L('Self-harm history', 'تاريخ إيذاء النفس'),
  behaviour: L('Behaviour and routine', 'السلوك والروتين'),
  substances: L('Substance use', 'استخدام المواد'),
  sleepPattern: L('Sleep pattern', 'نمط النوم'),
  activity: L('Mood and activity', 'المزاج والنشاط'),
  mood: L('Mood and interest', 'المزاج والاهتمام'),
  anxiety: L('Worry and fear', 'القلق والخوف'),
  panic: L('Panic episodes', 'نوبات الهلع'),
  perceptions: L('Sensory experiences', 'التجارب الحسيّة'),
  beliefs: L('Beliefs and concerns', 'الأفكار والمخاوف'),
  skin: L('Skin history', 'تاريخ الأعراض الجلدية'),
  oral: L('Mouth ulcers', 'قرح الفم'),
  joints: L('Joint history', 'تاريخ أعراض المفاصل'),
  weight: L('Weight history', 'تاريخ تغيّر الوزن'),
  urinary: L('Urinary history', 'تاريخ الأعراض البولية'),
  balance: L('Sensation and timing', 'الإحساس والتوقيت'),
  triggers: L('Triggers and aggravation', 'المحفّزات وما يزيد الأعراض'),
  burning: L('Burning symptoms', 'تاريخ الحرقة'),
  swallowing: L('Swallowing history', 'تاريخ البلع'),
  distension: L('Bloating and size', 'الإحساس بالانتفاخ والحجم'),
  bowel: L('Bowel history', 'تاريخ التبرّز'),
  digestive: L('Nausea and vomiting', 'الغثيان والقيء'),
  intake: L('Intake and losses', 'السوائل والفاقد'),
  bleeding: L('Possible blood', 'احتمال وجود دم'),
  colour: L('Colour history', 'تاريخ تغيّر اللون'),
  exposures: L('Exposures', 'التعرّضات'),
  function: L('Daily function', 'القدرة على النشاط اليومي'),
  effort: L('Exertional pattern', 'العلاقة بالمجهود'),
  pain: L('Pain profile', 'خصائص الألم'),
  rhythm: L('Heartbeat pattern', 'نمط الخفقان'),
  before: L('Before the event', 'قبل النوبة'),
  during: L('During the event', 'أثناء النوبة'),
  witness: L('Witness account', 'إفادة الشاهد'),
  recovery: L('Recovery', 'التعافي'),
  respiratory: L('Breathing history', 'تاريخ التنفس'),
  sleep: L('Position and sleep', 'الوضعية والنوم'),
  distribution: L('Swelling distribution', 'توزّع التورّم'),
  course: L('Swelling over time', 'تغيّر التورّم مع الوقت'),
  sputum: L('Cough and sputum', 'السعال والبلغم'),
  vaccines: L('Vaccination details', 'تفاصيل التطعيم'),
  animals: L('Animal contact', 'تفاصيل مخالطة الحيوان'),
  foodWater: L('Food and water details', 'تفاصيل الطعام والماء'),
  contacts: L('Contact circumstances', 'تفاصيل المخالطة'),
  journey: L('Travel details', 'تفاصيل السفر'),
  spells: L('Chills and shaking', 'القشعريرة والرجفة'),
  infections: L('Infection history', 'تاريخ العدوى'),
  infection: L('Fever history', 'تاريخ الحمى'),
  associated: L('Associated symptoms', 'الأعراض المصاحبة'),
  other: L('Symptom history', 'تاريخ العرض'),
  anatomy: L('Body map', 'خريطة الجسم'),
  risk: L('Risk factors', 'عوامل الخطورة'),
  history: L('Medical history', 'التاريخ الطبي'),
  medicines: L('Medicines', 'الأدوية'),
  allergies: L('Allergies', 'الحساسية'),
  family: L('Family history', 'تاريخ العائلة'),
  social: L('Social history', 'التاريخ الاجتماعي'),
  ice: L('Patient perspective', 'وجهة نظر المريض'),
}
export type Section = keyof typeof sections
export type Priority = 'critical' | 'important' | 'optional'
export type Value = boolean | number | string
export type Status = 'unasked' | 'answered' | 'unknown' | 'unsure' | 'declined' | 'na'
export type Input =
  | { status: 'answered'; value: Value; regions?: string[]; approximate?: true }
  | { status: Exclude<Status, 'answered'> }
export const informants = {
  patient: L('Patient', 'المريض'),
  collateral: L('Collateral', 'مرافق'),
  student: L('Student', 'الطالب'),
}
export type Informant = keyof typeof informants
export type Answer = Input & {
  id: string
  key: string
  scope: string
  source: Informant
  origin?: number
  revision: number
  stale: boolean
}
export type Symptom =
  | 'gaitDisturbance'
  | 'tremor'
  | 'numbness'
  | 'neurologicalWeakness'
  | 'seizure'
  | 'lossOfConsciousness'
  | 'functionalImpairment'
  | 'suicide'
  | 'selfHarm'
  | 'behaviourChange'
  | 'substanceUse'
  | 'sleepDisturbance'
  | 'mania'
  | 'depressiveSymptoms'
  | 'anxiety'
  | 'delusions'
  | 'hallucinations'
  | 'panicAttacks'
  | 'chest'
  | 'other'
  | 'orthopnoea'
  | 'oedema'
  | 'claudication'
  | 'cyanosis'
  | 'exercise'
  | 'dyspnoea'
  | 'sputum'
  | 'haemoptysis'
  | 'wheeze'
  | 'pleuritic'
  | 'nausea'
  | 'vomiting'
  | 'haematemesis'
  | 'melaena'
  | 'rectalBleeding'
  | 'constipation'
  | 'dysphagia'
  | 'odynophagia'
  | 'jaundice'
  | 'heartburn'
  | 'distension'
  | 'bowelHabit'
  | 'diarrhoea'
  | 'snoring'
  | 'sleepBreathing'
  | 'cough'
  | 'fever'
  | 'abdomen'
  | 'polyuria'
  | 'polydipsia'
  | 'muscleWeakness'
  | 'musclePain'
  | 'backPain'
  | 'jointPain'
  | 'jointSwelling'
  | 'morningStiffness'
  | 'fatigue'
  | 'pallor'
  | 'lymphadenopathy'
  | 'nightSweats'
  | 'vaccinationHistory'
  | 'animalExposure'
  | 'foodWaterExposure'
  | 'exposureHistory'
  | 'contactHistory'
  | 'travelHistory'
  | 'chills'
  | 'rigors'
  | 'recurrentInfections'
  | 'easyBruising'
  | 'bleeding'
  | 'skinChanges'
  | 'oralUlcers'
  | 'raynaud'
  | 'restrictedMovement'
  | 'weightLoss'
  | 'weightGain'
  | 'dysuria'
  | 'urinaryFrequency'
  | 'urinaryUrgency'
  | 'dizziness'
  | 'vertigo'
  | 'headache'
  | 'palpitations'
  | 'syncope'
export type Complaint = {
  id: string
  episode: number
  symptom: Symptom
  wording: string
  // Additional interview paths explicitly chosen for this single episode.
  additional?: { symptom: Symptom; wording: string }[]
  merged: { episode: number; wording: string; additional?: string[] }[]
}
export type Accounts = { entries: Answer[]; selected?: string }
export type Acknowledgement = {
  fingerprint: string
  ruleId: string
  episodes: number[]
  triggers: { key: string; answer: Answer }[]
  revision: number
}
export type Encounter = {
  id: string
  version: string
  revision: number
  complaints: Complaint[]
  facts: Record<string, Accounts>
  related: [string, string][]
  nextEpisode: number
  seen: Acknowledgement[]
}
export type Predicate =
  | { op: 'eq'; key: string; value: Value }
  | { op: 'gt'; key: string; value: number }
  | { op: 'state'; key: string; value: Status }
  | { op: 'not'; term: Predicate }
  | { op: 'any' | 'all'; terms: Predicate[] }
export type Source =
  | 'fallHistory'
  | 'fallTrauma'
  | 'fallAwareness'
  | 'walkingBalance'
  | 'movementTypes'
  | 'movementFunction'
  | 'tremorAssociated'
  | 'tremorGlucose'
  | 'tremorWithdrawal'
  | 'movementHistory'
  | 'neuroTiming'
  | 'neuroSensation'
  | 'sensoryChanges'
  | 'eventSequence'
  | 'seizureFeatures'
  | 'seizureEmergency'
  | 'blackoutContext'
  | 'functionalStatus'
  | 'functionalRoles'
  | 'functionalChange'
  | 'accessBarriers'
  | 'essentialCare'
  | 'suicideInquiry'
  | 'suicideBehaviour'
  | 'harmContext'
  | 'crisisSupport'
  | 'behaviourSigns'
  | 'behaviourHistory'
  | 'suddenConfusion'
  | 'substanceHistory'
  | 'substanceGoals'
  | 'saudiSubstances'
  | 'poisoningSigns'
  | 'opioidExposure'
  | 'injectionExposure'
  | 'alcoholChange'
  | 'withdrawalHistory'
  | 'medicineReduction'
  | 'moodEpisodes'
  | 'activityHistory'
  | 'saudiMood'
  | 'afterBirth'
  | 'sleepOpportunity'
  | 'sleepInterview'
  | 'insomniaSymptoms'
  | 'saudiSleep'
  | 'drowsyDriving'
  | 'sensoryChanges'
  | 'thoughtChanges'
  | 'psychosisHistory'
  | 'acuteConfusion'
  | 'postnatalChange'
  | 'psychosisAssessment'
  | 'saudiSymptoms'
  | 'panicHistory'
  | 'panicAssessment'
  | 'privateSafety'
  | 'moodHistory'
  | 'anxietyHistory'
  | 'mentalFunction'
  | 'mentalHistory'
  | 'safetyInquiry'
  | 'selfHarmHistory'
  | 'othersSafety'
  | 'privateInterview'
  | 'vaccineAccount'
  | 'vaccineRecord'
  | 'airwaySwelling'
  | 'animalRisk'
  | 'animalWound'
  | 'animalRoutes'
  | 'foodRisk'
  | 'waterRisk'
  | 'sharedSources'
  | 'entericHistory'
  | 'transmissionRoutes'
  | 'fluidRoutes'
  | 'contactPattern'
  | 'contactCluster'
  | 'pulmonaryContact'
  | 'returnTraveller'
  | 'rigorPattern'
  | 'shakeAwareness'
  | 'chillPattern'
  | 'coldExposure'
  | 'transfusionSymptoms'
  | 'infectionPattern'
  | 'infectionSites'
  | 'infectionCourse'
  | 'infectionAcuity'
  | 'infectionCare'
  | 'infectionTreatment'
  | 'lossSystemic'
  | 'lossDigestive'
  | 'lossFullness'
  | 'boneSymptoms'
  | 'cancerContext'
  | 'lowOvernight'
  | 'nightAdvice'
  | 'nightHistory'
  | 'nodeHistory'
  | 'nodeFeatures'
  | 'nodeReview'
  | 'swollenGlands'
  | 'infectionRisk'
  | 'pallorHistory'
  | 'pallorSites'
  | 'energyHistory'
  | 'energyPattern'
  | 'energySleep'
  | 'energyThyroid'
  | 'systemicFeatures'
  | 'bloodContext'
  | 'anaemiaHistory'
  | 'bruiseHistory'
  | 'bleedHistory'
  | 'procedureBleeding'
  | 'bleedingPatterns'
  | 'bloodChanges'
  | 'acuteBleeding'
  | 'perfusionChanges'
  | 'bloodLoss'
  | 'bloodFaint'
  | 'muscleHistory'
  | 'muscleProgression'
  | 'muscleBreathing'
  | 'suddenDeficit'
  | 'muscleStatin'
  | 'muscleBreakdown'
  | 'muscleKidney'
  | 'muscleHeat'
  | 'backHistory'
  | 'spinalBladder'
  | 'spinalCompression'
  | 'jointHistory'
  | 'jointInflammation'
  | 'jointInfection'
  | 'jointInjury'
  | 'jointPainHistory'
  | 'jointAssessment'
  | 'jointImplant'
  | 'kneeHistory'
  | 'skinHistory'
  | 'skinReaction'
  | 'skinEmergency'
  | 'skinSpots'
  | 'skinAirway'
  | 'rheumFeatures'
  | 'skinTightness'
  | 'mucosalEyes'
  | 'oralHistory'
  | 'oralPattern'
  | 'oralPersistence'
  | 'oralSwallow'
  | 'oralIntake'
  | 'mucosalPattern'
  | 'rayHistory'
  | 'digitDanger'
  | 'shoulderMovement'
  | 'outputHistory'
  | 'thirstHistory'
  | 'dryMouth'
  | 'waterBalance'
  | 'diabetesSaudi'
  | 'diabetesUrgency'
  | 'metabolicDanger'
  | 'lossHistory'
  | 'lossReview'
  | 'gainHistory'
  | 'urinaryAdvice'
  | 'bladderHistory'
  | 'dysuriaHistory'
  | 'dysuriaAlternatives'
  | 'renalAssessment'
  | 'urinaryPregnancyHistory'
  | 'bladderPatterns'
  | 'retentionEmergency'
  | 'dizzyHistory'
  | 'dizzyTiming'
  | 'dizzyNeuro'
  | 'dizzyStanding'
  | 'vertigoAdvice'
  | 'painReview'
  | 'rightPain'
  | 'ribPain'
  | 'centralPain'
  | 'epigastricHistory'
  | 'yellowHistory'
  | 'yellowAdvice'
  | 'acute'
  | 'stable'
  | 'pe'
  | 'msd'
  | 'nhs'
  | 'medicines'
  | 'drug'
  | 'dyspnoea'
  | 'breathing'
  | 'cough'
  | 'fever'
  | 'abdomen'
  | 'stomach'
  | 'head'
  | 'headache'
  | 'palpitations'
  | 'palpitationsNhs'
  | 'syncope'
  | 'blackouts'
  | 'fainting'
  | 'chronicHF'
  | 'sleepSupport'
  | 'heartNhs'
  | 'oedema'
  | 'oedemaNhs'
  | 'peripheral'
  | 'artery'
  | 'legNhs'
  | 'acuteLimb'
  | 'limbReview'
  | 'activity'
  | 'fatigue'
  | 'blueGrey'
  | 'colourLimits'
  | 'observer'
  | 'digits'
  | 'poisoning'
  | 'altitude'
  | 'tbSaudi'
  | 'bloodNhs'
  | 'bloodHistory'
  | 'bloodReview'
  | 'vomitingBlood'
  | 'phlegmNhs'
  | 'phlegmChanges'
  | 'odour'
  | 'wheezing'
  | 'asthmaHistory'
  | 'asthmaSymptoms'
  | 'copdSaudi'
  | 'allergicEmergency'
  | 'pleuriticHistory'
  | 'pleurisy'
  | 'embolism'
  | 'emesis'
  | 'emesisHistory'
  | 'retch'
  | 'emesisReview'
  | 'constipationHistory'
  | 'constipationNiddk'
  | 'bowelRoutine'
  | 'bowelSymptoms'
  | 'swallowHistory'
  | 'swallowReview'
  | 'swallowNhs'
  | 'swallowAirway'
  | 'suddenNeuro'
  | 'painfulSwallow'
  | 'pillHistory'
  | 'oralChanges'
  | 'burnHistory'
  | 'burnOverlap'
  | 'chestEmergency'
  | 'upperSaudi'
  | 'gasSymptoms'
  | 'bloatingNhs'
  | 'bloatingReview'
  | 'habitHistory'
  | 'looseHistory'
  | 'acuteDiarrhoea'
  | 'chronicDiarrhoea'
  | 'diarrhoeaNiddk'
  | 'bowelFamily'
  | 'stoolNhs'
  | 'lowerBleeding'
  | 'giBleeding'
  | 'upperBleeding'
  | 'vomitNhs'
  | 'fluidLoss'
  | 'headInjury'
  | 'snoringHistory'
  | 'sleepHistory'
  | 'sleepOverlap'
  | 'sleepSymptoms'
  | 'sleepDriving'
  | 'sleepNhs'
  | 'response'
  | 'practice'
export type Rule = {
  scope?: 'encounter'
  id: string
  version: string
  when: Predicate
  effect: 'show' | 'alert'
  priority: Priority
  reason: Label
  refs: Source[]
  review: 'draft'
}
export type Field =
  | { type: 'binary' | 'text' }
  | { type: 'number'; min: number; max: number; unit: Label }
  | { type: 'choice'; options: Record<string, Label> }
export type Question = {
  key: string
  section: Section
  scope: 'encounter' | 'complaint'
  symptom: Symptom | 'shared'
  priority: Priority
  label: Label
  prompt: Label
  field: Field
  gate?: Rule
  ref: Source
  review: 'draft'
  version: string
  // Additional pathways using this exact question, still scoped to each instance.
  also?: Symptom[]
  // Shared once, only in encounters containing a relevant pathway.
  relevantTo?: Symptom[]
  // A direct witness prompt starts a collateral account, even in a patient-led history.
  witness?: boolean
  observerOnly?: boolean
  // A boolean object phrase, or a statement with one value slot
  report: Label
}
export type Statement = {
  id: string
  language: Lang
  kind: 'reported'
  section: Section | 'chief'
  text: string
  sources: string[]
  version: string
  templateVersion: string
  complaintId?: string
}
export type Citation = {
  publisher: string
  title: string
  date: string
  part: string
  url: string
  setting: string
  rationale: Label
} & ({ accessed: string; excerptReceived?: never } | { excerptReceived: string; accessed?: never })
