import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, possible, fluidRouteKeys } from './sources.ts'

const check = group('urgent', 'fluidRoutes', 'critical', 'exposureHistory')
const history = group('exposures', 'transmissionRoutes', 'important', 'exposureHistory')
const detail = (key: string) => ({ field: free, when: is(key) })

// Operationally independent of the person's own assessment of exposure.
// Do not require the identity or infection status of another person.
export const exposureChecks = [
  check(
    'exposureConcern',
    L('Possible exposure', 'احتمال التعرّض'),
    L(
      'Are you concerned about a possible exposure to infection? We can talk privately and you can skip any question.',
      'فيه موقف مقلقك من ناحية احتمال التعرّض لعدوى؟ نقدر نتكلّم على انفراد ومن حقّك تتجاوز أي سؤال.',
    ),
    L('concern about a possible exposure to infection', 'قلق من احتمال التعرّض لعدوى'),
    { ref: 'transmissionRoutes' },
  ),
  check(
    'usedSharp',
    L('Injury from a used sharp · private', 'إصابة بأداة حادّة مستعملة · على انفراد'),
    L(
      'If comfortable answering privately, did a needle or sharp object used on someone else recently pierce or cut your skin?',
      'على انفراد وإذا يناسبك، انوخزت أو انجرحت مؤخّرًا بإبرة أو أداة حادّة استُعملت لشخص آخر؟',
    ),
    L(
      'a recent skin injury from a sharp used on another person',
      'إصابة جلدية حديثة بأداة حادّة استُعملت لشخص آخر',
    ),
  ),
  check(
    'fluidSplash',
    L('Splash to eyes, nose or mouth · private', 'رذاذ في العين أو الأنف أو الفم · على انفراد'),
    L(
      'In private, did blood or another potentially infectious fluid from someone else recently splash into your eyes, nose or mouth?',
      'على انفراد، هل وصل رذاذ دم أو سائل آخر قد ينقل عدوى من شخص آخر إلى عينك أو أنفك أو فمك مؤخّرًا؟',
    ),
    L(
      'a recent splash of another person’s blood or potentially infectious fluid into the eyes, nose or mouth',
      'وصول رذاذ دم أو سائل قد ينقل عدوى من شخص آخر إلى العين أو الأنف أو الفم مؤخّرًا',
    ),
  ),
  check(
    'brokenSkin',
    L('Fluid on broken skin · private', 'سائل على جلد متشقّق أو مجروح · على انفراد'),
    L(
      'In private, did another person’s blood or potentially infectious fluid recently reach a cut, sore or broken skin?',
      'على انفراد، هل لامس دم أو سائل قد ينقل عدوى من شخص آخر جرحًا أو تقرّحًا أو تشقّقًا في جلدك مؤخّرًا؟',
    ),
    L(
      'recent contact of broken skin with another person’s blood or potentially infectious fluid',
      'ملامسة دم أو سائل قد ينقل عدوى من شخص آخر لجلد مجروح أو متشقّق مؤخّرًا',
    ),
  ),
  check(
    'intimateExposure',
    L('Possible sexual exposure · private', 'احتمال التعرّض عبر اتصال جنسي · على انفراد'),
    L(
      'Only in private and if you wish to answer, was there recent sexual contact that might have exposed you to infection? No personal details are needed.',
      'على انفراد وفقط إذا رغبت بالإجابة، هل حصل مؤخّرًا اتصال جنسي قد يعرّضك لعدوى؟ ما نحتاج تفاصيل شخصية.',
    ),
    L('a possible recent sexual exposure to infection', 'احتمال التعرّض لعدوى عبر اتصال جنسي حديث'),
  ),
  check(
    'fluidTime',
    L('Timing of possible exposure · private', 'توقيت التعرّض المحتمل · على انفراد'),
    L(
      'If you wish to answer privately, when did each event happen and how long ago was the most recent one?',
      'على انفراد وإذا رغبت بالإجابة، متى صار كل موقف وكم مضى على آخر واحد؟',
    ),
    L(
      'Timing of the possible exposures was reported as {}.',
      'توقيت التعرّضات المحتملة بحسب الإفادة {}.',
    ),
    { field: free, when: possible(...fluidRouteKeys) },
  ),
  check(
    'fluidAssessment',
    L('Previous assessment · private', 'تقييم سابق · على انفراد'),
    L(
      'In private, has a health professional already assessed this possible exposure?',
      'على انفراد، سبق وقيّم أحد من الفريق الصحي هالتعرّض المحتمل؟',
    ),
    L(
      'previous professional assessment of this possible exposure',
      'تقييم صحي سابق لهذا التعرّض المحتمل',
    ),
    { when: possible(...fluidRouteKeys), priority: 'important' },
  ),
]

export const exposureHistory = [
  history(
    'exposureAccount',
    L('Circumstances · private', 'ملابسات الموقف · على انفراد'),
    L(
      'If comfortable in private, what happened and where, in general terms? No names or addresses, please.',
      'على انفراد وإذا يناسبك، وش صار وفي أي نوع من الأماكن؟ بدون أسماء أو عناوين.',
    ),
    L(
      'The circumstances of the possible exposure were described as {}.',
      'ملابسات التعرّض المحتمل بحسب الإفادة {}.',
    ),
    { field: free, when: possible('exposureConcern') },
  ),
  history(
    'exposureWork',
    L('Work or care setting', 'العمل أو تقديم الرعاية'),
    L(
      'Did the situation arise at work, during training or while caring for someone?',
      'صار هالموقف في العمل أو وقت التدريب أو وأنت تعتني بأحد؟',
    ),
    L(
      'a possible exposure at work, in training or while providing care',
      'تعرّض محتمل في العمل أو التدريب أو أثناء تقديم الرعاية',
    ),
  ),
  history(
    'exposureTask',
    L('Task and surroundings', 'المهمّة والمكان'),
    L(
      'What task were you doing and what were the surroundings like? Please leave out workplace names.',
      'وش كنت تسوي وكيف كان المكان حولك؟ بدون اسم جهة العمل.',
    ),
    L('The task and surroundings were described as {}.', 'المهمّة والظروف المحيطة بحسب الإفادة {}.'),
    detail('exposureWork'),
  ),
  history(
    'exposureObject',
    L('Shared items or equipment', 'أدوات أو معدّات مشتركة'),
    L(
      'Did you handle any shared items or equipment you thought might be contaminated?',
      'لمست أغراض أو معدّات مشتركة شكّيت إنها ملوّثة؟',
    ),
    L('handling possibly contaminated shared items', 'التعامل مع أغراض مشتركة يُحتمل تلوّثها'),
  ),
  history(
    'exposureObjectDetail',
    L('Item and type of contact', 'نوع الأداة وكيفية الملامسة'),
    L(
      'What was the item, what was on it and which part of your body touched it?',
      'وش كان الغرض ووش كان عليه؟ وأي جزء من جسمك لمسه؟',
    ),
    L('The item and contact were described as {}.', 'وصف الغرض وملامسته بحسب الإفادة {}.'),
    detail('exposureObject'),
  ),
  history(
    'exposureOutdoor',
    L('Soil contact', 'ملامسة التربة'),
    L('Did bare skin come into contact with soil during this event?', 'لامست التربة بجلد مكشوف وقتها؟'),
    L('direct skin contact with soil', 'ملامسة الجلد للتربة مباشرة'),
  ),
  history(
    'exposureSoil',
    L('Skin and activity', 'الجلد والنشاط'),
    L(
      'What were you doing, which area touched the soil and was the skin intact?',
      'وش كنت تسوي وأي منطقة لامست التربة؟ وهل كان الجلد سليم؟',
    ),
    L('Skin contact with soil was described as {}.', 'تفاصيل ملامسة الجلد للتربة بحسب الإفادة {}.'),
    detail('exposureOutdoor'),
  ),
  history(
    'exposureBites',
    L('Mosquito or tick bites', 'لدغات البعوض أو القراد'),
    L('Did you notice mosquito or tick bites around that time?', 'لاحظت لدغات بعوض أو قراد في هالفترة؟'),
    L('mosquito or tick bites around that time', 'لدغات بعوض أو قراد في تلك الفترة'),
  ),
  history(
    'exposureBiteDetail',
    L('Bite timing and site', 'توقيت اللدغات وموضعها'),
    L(
      'What did you notice, where on your body and when? What region were you in?',
      'وش لاحظت ووين في جسمك ومتى؟ وفي أي منطقة كنت؟',
    ),
    L('The account of possible bites was {}.', 'تفاصيل اللدغات المحتملة بحسب الإفادة {}.'),
    { field: free, when: possible('exposureBites') },
  ),
  history(
    'exposurePattern',
    L('Frequency and continuation', 'التكرار والاستمرار'),
    L(
      'Was this a single event, repeated events that have stopped, or is the exposure still possible?',
      'صار الموقف مرّة وحدة، أو تكرّر ووقف، أو احتمال التعرّض للحين موجود؟',
    ),
    L('The possible exposure was described as {}.', 'وُصف التعرّض المحتمل بأنه {}.'),
    {
      when: is('exposureConcern'),
      field: choice({
        once: L('a single event', 'موقف واحد'),
        repeated: L('repeated but no longer ongoing', 'متكرّر وانتهى'),
        ongoing: L('still possible', 'ما زال ممكنًا'),
      }),
    },
  ),
  history(
    'exposureSingle',
    L('Single event timing', 'توقيت الموقف'),
    L('When did it happen and how long did it last?', 'متى صار وكم استمرّ؟'),
    L(
      'The timing and duration of the single event were described as {}.',
      'توقيت الموقف ومدّته بحسب الإفادة {}.',
    ),
    { field: free, when: is('exposurePattern', 'once') },
  ),
  history(
    'exposureTiming',
    L('First and last events', 'أول تعرّض وآخره'),
    L(
      'When was the first time, when was the last and how often did it happen?',
      'متى أول مرّة وآخر مرّة وكم كان يتكرّر؟',
    ),
    L('Exposure intervals were described as {}.', 'فترات التعرّض بحسب الإفادة {}.'),
    {
      field: free,
      when: { op: 'any', terms: [is('exposurePattern', 'repeated'), is('exposurePattern', 'ongoing')] },
    },
  ),
  history(
    'exposureProtection',
    L('Barriers and any gaps', 'وسائل الحماية وأي خلل فيها'),
    L(
      'What protection was in place, if any, and did it stay in place throughout?',
      'وش وسائل الحماية اللي استخدمتها إن وُجدت؟ وهل ظلّت بمكانها طول الوقت؟',
    ),
    L('Protection and any gaps were described as {}.', 'وسائل الحماية وأي خلل فيها بحسب الإفادة {}.'),
    { field: free, when: possible('exposureConcern') },
  ),
  history(
    'sharpDetail',
    L('Object and injury · private', 'الأداة والإصابة · على انفراد'),
    L(
      'In private, what sort of sharp was it? How deep was the injury, where was it and was any blood visible?',
      'على انفراد، وش نوع الأداة الحادّة؟ وين الإصابة ووش عمقها؟ وهل شفت دم؟',
    ),
    L('The sharp and injury were described as {}.', 'تفاصيل الأداة الحادّة والإصابة بحسب الإفادة {}.'),
    { field: free, when: possible('usedSharp'), ref: 'fluidRoutes' },
  ),
  history(
    'fluidDetail',
    L('Fluid and site · private', 'السائل وموضع الملامسة · على انفراد'),
    L(
      'If comfortable in private, what fluid was involved, where did it reach and for how long?',
      'على انفراد وإذا يناسبك، وش نوع السائل ووين وصل وكم استمرّت الملامسة؟',
    ),
    L(
      'The fluid, site and duration of contact were described as {}.',
      'نوع السائل وموضع الملامسة ومدّتها بحسب الإفادة {}.',
    ),
    { field: free, when: possible('fluidSplash', 'brokenSkin'), ref: 'fluidRoutes' },
  ),
  history(
    'fluidReview',
    L('Care already received · private', 'الرعاية السابقة · على انفراد'),
    L(
      'In private, when were you assessed and what care or follow-up do you recall? No names, please.',
      'على انفراد، متى قيّموك ووش تتذكّر من رعاية أو متابعة؟ بدون أسماء.',
    ),
    L(
      'Prior exposure assessment and follow-up were recalled as {}.',
      'التقييم السابق للتعرّض والمتابعة بحسب الإفادة {}.',
    ),
    { ...detail('fluidAssessment'), ref: 'fluidRoutes' },
  ),
  history(
    'exposureSymptoms',
    L('Symptoms in relation to the event', 'توقيت الأعراض بالنسبة للموقف'),
    L(
      'Were there any symptoms before or since the event? What changed and when?',
      'لاحظت أي أعراض قبل الموقف أو بعده؟ وش تغيّر ومتى؟',
    ),
    L(
      'Symptoms relative to the event were described as {}.',
      'الأعراض وتوقيتها بالنسبة للموقف بحسب الإفادة {}.',
    ),
    { field: free },
  ),
]
