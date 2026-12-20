import { upperPaths, swallowPaths, emesisPaths, sleepPaths } from './catalog.ts'
import { L } from '../domain/model.ts'
import { choice, free, group } from './builder.ts'
import { is, colourLimbChange } from './sources.ts'

const urgent = group('urgent', 'blueGrey', 'critical', 'cyanosis')
const colour = group('colour', 'blueGrey', 'important', 'cyanosis')
const exposure = group('exposures', 'blueGrey', 'important', 'cyanosis')
const witness = group('witness', 'observer', 'important', 'cyanosis')
const text = { field: free }

// Keep direct urgent concerns independent of the current colour answer. A person may describe an earlier change,
// or be unable to see it themselves, and still report a serious symptom.
export const colourInitial = [
  urgent(
    'blueNow',
    L('Blue or grey now', 'لون أزرق أو رمادي الآن'),
    L(
      'Does any area look blue or grey compared with its usual colour right now?',
      'هل فيه مكان لونه الآن أزرق أو رمادي مقارنة بلونه المعتاد؟',
    ),
    L('a blue or grey change from usual colour now', 'تغيّر حالي عن اللون المعتاد إلى الأزرق أو الرمادي'),
    { also: ['sputum', 'haemoptysis', 'wheeze', 'pleuritic', ...sleepPaths] },
  ),
  urgent(
    'blueSudden',
    L('Sudden colour change', 'تغيّر مفاجئ في اللون'),
    L(
      'Did a blue or grey change come on suddenly, especially on the lips, tongue or face?',
      'ظهر لون أزرق أو رمادي فجأة، خصوصًا على الشفايف أو اللسان أو الوجه؟',
    ),
    L(
      'a sudden change to blue or grey during this episode',
      'تغيّر مفاجئ إلى الأزرق أو الرمادي خلال هذه النوبة',
    ),
  ),
  urgent(
    'blueLastUsual',
    L('Last usual appearance', 'آخر ظهور باللون المعتاد'),
    L(
      'Where did the sudden change start and when did that area last look as usual?',
      'وين بدأ التغيّر المفاجئ ومتى آخر مرة كان لون هالمكان مثل المعتاد؟',
    ),
    L(
      'The first site and last usual appearance were described as {}.',
      'وصف أول موضع وآخر مرة بدا فيها بلونه المعتاد {}.',
    ),
    { ...text, when: is('blueSudden') },
  ),
]

export const cyanosis = [
  urgent(
    'airwayNow',
    L('Gasping or choking now', 'لهاث أو اختناق الآن'),
    L('Are you gasping for air or choking right now?', 'هل تلهث عشان تتنفس أو تحس باختناق الآن؟'),
    L('gasping or choking now', 'لهاث أو اختناق حاليًا'),
    {
      ref: 'breathing',
      also: ['sputum', 'haemoptysis', 'wheeze', 'pleuritic', ...sleepPaths, ...upperPaths],
    },
  ),
  urgent(
    'colourBreath',
    L('Breathing difficulty during the episode', 'صعوبة التنفس أثناء النوبة'),
    L(
      'Was breathing difficult at the time of the reported colour change?',
      'كان فيه صعوبة في التنفس وقت التغيّر المذكور في اللون؟',
    ),
    L(
      'difficulty breathing at the time of the reported colour change',
      'صعوبة في التنفس وقت تغيّر اللون المذكور',
    ),
  ),
  urgent(
    'colourChest',
    L('Chest pain during the episode', 'ألم الصدر أثناء النوبة'),
    L(
      'Was there chest pain at the time of the reported colour change?',
      'كان فيه ألم في الصدر وقت تغيّر اللون المذكور؟',
    ),
    L('chest pain at the time of the reported colour change', 'ألم في الصدر وقت تغيّر اللون المذكور'),
  ),
  urgent(
    'colourConfusion',
    L('Confusion during the episode', 'تشوّش أثناء النوبة'),
    L(
      'Did anyone notice new confusion during this episode?',
      'لاحظ أحد تشوّش أو ارتباك جديد وقت هالنوبة؟',
    ),
    L('new confusion during the episode', 'تشوّش مستجد أثناء النوبة'),
  ),
  urgent(
    'colourDizzy',
    L('Dizziness during the episode', 'دوخة أثناء النوبة'),
    L('Did you feel dizzy during this episode?', 'حسّيت بدوخة وقت هالنوبة؟'),
    L('dizziness during the episode', 'دوخة أثناء النوبة'),
  ),
  urgent(
    'colourFace',
    L('Blue or grey lips, mouth or face', 'لون أزرق أو رمادي في الشفتين أو الفم أو الوجه'),
    L(
      'Did the lips, tongue, gums or face look blue or grey compared with usual at any point in this episode?',
      'في أي وقت من هالنوبة، بان لون أزرق أو رمادي غير معتاد على الشفايف أو اللسان أو اللثة أو الوجه؟',
    ),
    L(
      'blue or grey change affecting the lips, mouth or face during the episode',
      'تغيّر إلى الأزرق أو الرمادي في الشفتين أو الفم أو الوجه أثناء النوبة',
    ),
  ),
  urgent(
    'faceSites',
    L('Exact oral or facial sites', 'المواضع في الفم أو الوجه'),
    L('Which parts changed and in what order?', 'أي أجزاء من الفم أو الوجه تغيّر لونها وبأي ترتيب؟'),
    L(
      'Oral or facial sites and sequence were described as {}.',
      'وصف المواضع في الفم أو الوجه وترتيب التغيّر {}.',
    ),
    { ...text, when: is('colourFace'), priority: 'important' },
  ),
  urgent(
    'colourDistal',
    L('Blue or grey hands or feet', 'لون أزرق أو رمادي في اليدين أو القدمين'),
    L(
      'Did the hands, feet, fingers, toes or skin under the nails look unusually blue or grey during this episode?',
      'بان لون أزرق أو رمادي غير معتاد في اليدين أو القدمين أو الأصابع أو تحت الأظافر خلال هالنوبة؟',
    ),
    L(
      'blue or grey change on the hands or feet during the episode',
      'تغيّر إلى الأزرق أو الرمادي في اليدين أو القدمين أثناء النوبة',
    ),
  ),
  urgent(
    'colourLimbPain',
    L('Sudden severe limb pain', 'ألم شديد مفاجئ في طرف'),
    L(
      'During this episode, did severe pain start suddenly in an arm, hand, leg or foot?',
      'أثناء هالنوبة، جاك ألم شديد فجأة في الذراع أو اليد أو الرجل أو القدم؟',
    ),
    L('sudden severe limb pain during this episode', 'ألم شديد مفاجئ في أحد الأطراف أثناء النوبة'),
    { ref: 'acuteLimb', also: ['pallor'] },
  ),
  urgent(
    'colourLimbPale',
    L('Sudden limb pallor', 'شحوب مفاجئ في طرف'),
    L(
      'Did any limb suddenly look much paler than usual during this episode?',
      'خلال هالنوبة، صار لون أي طرف فجأة أشحب بكثير من المعتاد؟',
    ),
    L('sudden limb pallor during this episode', 'شحوب مفاجئ في طرف أثناء النوبة'),
    { ref: 'acuteLimb', also: ['pallor'] },
  ),
  urgent(
    'colourLimbCold',
    L('Sudden limb coldness', 'برودة مفاجئة في طرف'),
    L(
      'Did any limb suddenly feel much colder than usual during this episode?',
      'أثناء هالنوبة، حسّيت فجأة إن أحد أطرافك أبرد بكثير من المعتاد؟',
    ),
    L(
      'sudden unusual limb coldness during this episode',
      'برودة مفاجئة غير معتادة في أحد الأطراف أثناء النوبة',
    ),
    { ref: 'acuteLimb', also: ['pallor'] },
  ),
  urgent(
    'colourLimbNumb',
    L('Sudden sensory loss', 'فقدان مفاجئ للإحساس'),
    L(
      'Did feeling suddenly decrease or disappear in any limb during this episode?',
      'أثناء هالنوبة، خفّ أو راح الإحساس فجأة في أي طرف؟',
    ),
    L(
      'sudden loss or reduction of limb sensation during the episode',
      'فقدان أو نقص مفاجئ في إحساس أحد الأطراف أثناء النوبة',
    ),
    { ref: 'acuteLimb', also: ['pallor'] },
  ),
  urgent(
    'colourLimbWeak',
    L('Sudden trouble moving a limb', 'صعوبة مفاجئة في تحريك طرف'),
    L(
      'Did you suddenly have trouble moving an arm, leg, finger or toe during this episode?',
      'أثناء هالنوبة، صعب عليك فجأة تحرّك أحد الأطراف أو الأصابع؟',
    ),
    L(
      'sudden difficulty moving a limb or digits during the episode',
      'صعوبة مفاجئة في تحريك طرف أو أصابع أثناء النوبة',
    ),
    { ref: 'acuteLimb', also: ['pallor'] },
  ),
  urgent(
    'colourLimbDetails',
    L('Limb symptoms and timing', 'أعراض الطرف وتوقيتها'),
    L(
      'Which limb and side, when did symptoms start and what continues now? How did the timing compare with the colour concern?',
      'أي طرف وأي جهة؟ متى بدأت الأعراض ووش المستمر الآن؟ وكيف كان توقيتها بالنسبة لتغيّر اللون المذكور؟',
    ),
    L('The limb symptoms, side and timing were described as {}.', 'وصف أعراض الطرف والجهة والتوقيت {}.'),
    { ...text, when: colourLimbChange, ref: 'acuteLimb', also: ['pallor'] },
  ),
  urgent(
    'harmfulExposure',
    L('Possible harmful exposure', 'احتمال التعرّض لمادة ضارة'),
    L(
      'Around this episode, could you have breathed in, touched or swallowed something harmful, including fumes, chemicals or too much medicine?',
      'حول وقت هالنوبة، ممكن تكون استنشقت أو لمست أو بلعت شيء ضار مثل أبخرة أو مواد كيميائية أو أخذت دواء بكمية زائدة؟',
    ),
    L(
      'possible exposure to a harmful substance around this episode',
      'احتمال التعرّض لمادة ضارة حول وقت النوبة',
    ),
    { ref: 'poisoning', also: [...emesisPaths, 'haematemesis', 'jaundice', ...swallowPaths] },
  ),
  urgent(
    'harmfulDetails',
    L('Substance and timing', 'المادة والتوقيت'),
    L(
      'What was it, how were you exposed and when? Is the exposure continuing?',
      'وش المادة وكيف تعرّضت لها ومتى؟ هل التعرّض مستمر؟',
    ),
    L('Details of the possible exposure were {}.', 'تفاصيل التعرّض المحتمل {}.'),
    {
      ...text,
      when: is('harmfulExposure'),
      ref: 'poisoning',
      also: [...emesisPaths, 'haematemesis', 'jaundice', ...swallowPaths],
    },
  ),

  colour(
    'colourUsual',
    L('Usual colour', 'اللون المعتاد'),
    L(
      'What does the area usually look like, including any long-standing differences?',
      'وش لون المنطقة عادةً؟ وهل فيه اختلاف قديم في اللون؟',
    ),
    L('Usual appearance was described as {}.', 'وصف اللون المعتاد {}.'),
    text,
  ),
  colour(
    'colourDescription',
    L('Appearance and distribution', 'المظهر والتوزّع'),
    L(
      'In your own words, what was seen, if anything? Include all sites, such as ears or skin elsewhere, and any spread.',
      'بكلامك، وش اللي بان إن وُجد؟ اذكر كل المواضع مثل الأذنين أو بقية الجلد وأي انتشار.',
    ),
    L('The account of appearance and distribution was {}.', 'وصف المظهر والتوزّع حسب الإفادة {}.'),
    { ...text, ref: 'colourLimits' },
  ),
  colour(
    'colourVisibility',
    L('Visibility across skin tones', 'وضوح التغيّر باختلاف لون البشرة'),
    L(
      'On brown or black skin a change may look grey or show more on palms, soles, lips, gums or inside the eyelids. Where, if anywhere, was it easiest to see?',
      'على البشرة البنية أو السوداء قد يكون التغيّر رماديًا أو أوضح في الكفّين أو باطن القدمين أو الشفايف أو اللثة أو داخل الجفن. وين كان أوضح، إن بان؟',
    ),
    L('Visibility of the possible change was described as {}.', 'وصف مدى وضوح التغيّر المحتمل {}.'),
    text,
  ),
  colour(
    'colourConfidence',
    L('Certainty about a difference', 'مدى التأكد من الاختلاف'),
    L(
      'How clear was the comparison with the usual colour?',
      'إلى أي درجة كانت المقارنة باللون المعتاد واضحة؟',
    ),
    L('Comparison with usual colour was {}.', 'المقارنة باللون المعتاد كانت {}.'),
    {
      field: choice({
        clear: L('clear', 'واضحة'),
        difficult: L('difficult', 'صعبة'),
        unavailable: L('not possible', 'غير ممكنة'),
      }),
    },
  ),
  colour(
    'colourLimits',
    L('Limits of observation', 'ما حدّ من وضوح الملاحظة'),
    L(
      'What made comparison difficult or impossible, such as lighting or not knowing the usual colour?',
      'وش صعّب المقارنة أو منعها، مثل الإضاءة أو عدم معرفة اللون المعتاد؟',
    ),
    L('Reported limits on observation were {}.', 'العوامل التي حدّت من الملاحظة حسب الإفادة {}.'),
    {
      ...text,
      when: {
        op: 'any',
        terms: [is('colourConfidence', 'difficult'), is('colourConfidence', 'unavailable')],
      },
    },
  ),
  colour(
    'colourObserver',
    L('Who noticed it?', 'من لاحظ التغيّر؟'),
    L(
      'Who noticed the possible change? No names, please.',
      'مين لاحظ احتمال تغيّر اللون؟ بدون أسماء لو سمحت.',
    ),
    L('The possible change was noticed by {}.', 'مصدر الملاحظة {}.'),
    {
      ref: 'observer',
      field: choice({
        self: L('the patient alone', 'المريض وحده'),
        other: L('someone else', 'شخص آخر'),
        both: L('the patient and another person', 'المريض وشخص آخر'),
      }),
    },
  ),
  colour(
    'colourWitnessAvailable',
    L('Direct account available', 'توفّر إفادة مباشرة'),
    L(
      'Can the other person tell us directly what they noticed?',
      'يقدر الشخص الآخر يوصف لنا بنفسه وش لاحظ؟',
    ),
    L('availability of a direct observer account', 'إمكانية أخذ إفادة مباشرة من الشاهد'),
    {
      ref: 'observer',
      when: { op: 'any', terms: [is('colourObserver', 'other'), is('colourObserver', 'both')] },
    },
  ),
  witness(
    'colourWitness',
    L('Observer’s own description', 'وصف الشاهد نفسه'),
    L(
      'What did you personally see, where and when? How certain are you compared with the usual colour?',
      'وش شفت بنفسك، وين ومتى؟ وقد إيش أنت متأكد من الفرق عن اللون المعتاد؟',
    ),
    L(
      'The observer described the appearance, timing and degree of certainty as {}.',
      'وصف الشاهد المظهر والتوقيت ودرجة التأكد كالتالي {}.',
    ),
    { ...text, witness: true, when: is('colourWitnessAvailable') },
  ),
  colour(
    'colourSide',
    L('Which side changed?', 'جهة التغيّر'),
    L('On which side did the hand or foot colour change?', 'في أي جهة تغيّر لون اليد أو القدم؟'),
    L('Hand or foot changes affected {}.', 'شمل تغيّر لون اليد أو القدم {}.'),
    {
      ref: 'digits',
      when: is('colourDistal'),
      field: choice({
        left: L('the left side only', 'الجهة اليسرى فقط'),
        right: L('the right side only', 'الجهة اليمنى فقط'),
        both: L('both sides', 'الجهتين'),
      }),
    },
  ),
  colour(
    'colourSymmetry',
    L('Comparison of sides', 'المقارنة بين الجهتين'),
    L(
      'How did the two sides compare in location, colour and timing?',
      'كيف كان الفرق بين الجهتين في الموضع واللون والتوقيت؟',
    ),
    L('Comparison of the two sides was described as {}.', 'وصف المقارنة بين الجهتين {}.'),
    { ...text, when: is('colourSide', 'both'), ref: 'digits' },
  ),
  colour(
    'digitSymptoms',
    L('Other changes in hands or feet', 'تغيّرات أخرى في اليدين أو القدمين'),
    L(
      'What else did you notice there, such as swelling, soreness or broken skin?',
      'وش لاحظت بعد في هالمكان، مثل تورّم أو ألم أو تقرّح الجلد؟',
    ),
    L(
      'Other observations about the hands or feet were {}.',
      'الملاحظات الأخرى عن اليدين أو القدمين {}.',
    ),
    { ...text, when: is('colourDistal'), ref: 'digits' },
  ),
  colour(
    'colourStart',
    L('First noticed', 'بداية الملاحظة'),
    L(
      'When was this first noticed and what was happening then?',
      'متى أول مرة انلاحظ هالشي ووش كان يصير وقتها؟',
    ),
    L('The first observation and circumstances were described as {}.', 'وصف أول ملاحظة وظروفها {}.'),
    text,
  ),
  colour(
    'colourCourse',
    L('Pattern over time', 'النمط مع الوقت'),
    L('How has the appearance changed over time?', 'كيف تغيّر المظهر مع الوقت؟'),
    L('The reported pattern was {}.', 'النمط المذكور هو {}.'),
    {
      ref: 'digits',
      field: choice({
        single: L('a single spell', 'نوبة واحدة'),
        recurrent: L('repeated spells', 'نوبات متكررة'),
        persistent: L('continuous while observed', 'مستمر طوال فترة الملاحظة'),
      }),
    },
  ),
  colour(
    'colourSpells',
    L('Frequency and duration', 'التكرار ومدة النوبات'),
    L(
      'How often does this happen, how long does each spell last and what is it like between spells?',
      'كم مرة يتكرر وكم تستمر كل مرة؟ وكيف يكون اللون بين النوبات؟',
    ),
    L('The spells and intervals were described as {}.', 'وصف النوبات والفترات بينها {}.'),
    { ...text, when: is('colourCourse', 'recurrent'), ref: 'digits' },
  ),
  colour(
    'colourPrevious',
    L('Prior episodes', 'نوبات سابقة'),
    L('Before this period, had anything similar been noticed?', 'قبل هالفترة، سبق انلاحظ شيء مشابه؟'),
    L('similar colour concerns before this period', 'ملاحظات مشابهة عن اللون قبل هذه الفترة'),
    { ref: 'digits' },
  ),
  colour(
    'colourComparison',
    L('Change from earlier episodes', 'الاختلاف عن النوبات السابقة'),
    L(
      'What was different this time in the sites, intensity or duration?',
      'وش اختلف هالمرة في المواضع أو شدة التغيّر أو مدته؟',
    ),
    L('Comparison with earlier episodes was described as {}.', 'وصف المقارنة بالنوبات السابقة {}.'),
    { ...text, when: is('colourPrevious'), ref: 'digits' },
  ),
  colour(
    'colourAfter',
    L('Last seen and recovery', 'آخر ملاحظة وعودة اللون'),
    L(
      'When was it last seen and how did the area look afterwards compared with usual?',
      'متى آخر مرة بان؟ وكيف صار اللون بعدها مقارنة بالمعتاد؟',
    ),
    L(
      'The last observation and subsequent appearance were described as {}.',
      'وصف آخر ملاحظة والمظهر بعدها {}.',
    ),
    { ...text, when: is('blueNow', false) },
  ),
  exposure(
    'colourCold',
    L('Cold air or water', 'هواء أو ماء بارد'),
    L(
      'Were you in cold air or water around the time of this episode?',
      'كنت في جو بارد أو ماء بارد وقت هالنوبة أو قريب منها؟',
    ),
    L('exposure to cold air or water around the episode', 'تعرّض لهواء أو ماء بارد حول وقت النوبة'),
  ),
  exposure(
    'colourColdCourse',
    L('Course around cold exposure', 'مسار اللون مع التعرّض للبرد'),
    L(
      'When did the appearance change in relation to the cold and what happened afterwards, if known?',
      'متى تغيّر المظهر بالنسبة للتعرّض للبرد ووش صار بعده إذا تعرف؟',
    ),
    L('The sequence around cold exposure was described as {}.', 'وصف التسلسل حول وقت التعرّض للبرد {}.'),
    { ...text, when: is('colourCold') },
  ),
  exposure(
    'colourTight',
    L('Local pressure', 'ضغط موضعي'),
    L(
      'Was anything tight around the affected area, such as jewellery or clothing?',
      'كان فيه شيء ضيّق على المنطقة مثل خاتم أو ملابس؟',
    ),
    L('local pressure from a tight item around the affected area', 'ضغط موضعي من شيء ضيّق حول المنطقة'),
    { when: is('colourDistal') },
  ),
  exposure(
    'colourAltitude',
    L('High altitude', 'المرتفعات'),
    L('Were you at high altitude during this episode?', 'كنت في مكان مرتفع عن سطح البحر وقت هالنوبة؟'),
    L('being at high altitude during the episode', 'التواجد على ارتفاع عالٍ أثناء النوبة'),
    { ref: 'altitude', priority: 'critical' },
  ),
  exposure(
    'colourAtAltitude',
    L('Colour change at altitude', 'تغيّر اللون في المرتفعات'),
    L(
      'Was a blue or grey change seen while you were at high altitude?',
      'انلاحظ تغيّر إلى الأزرق أو الرمادي وأنت في مكان مرتفع؟',
    ),
    L('a blue or grey change while at high altitude', 'تغيّر إلى الأزرق أو الرمادي في المرتفعات'),
    { when: is('colourAltitude'), ref: 'altitude', priority: 'critical' },
  ),
  exposure(
    'colourAscent',
    L('Ascent and timing', 'الصعود والتوقيت'),
    L(
      'How high did you go, how quickly and when did symptoms start in relation to the ascent?',
      'تقريبًا لأي ارتفاع وصلت وبأي سرعة؟ ومتى بدأت الأعراض بالنسبة للصعود؟',
    ),
    L('The ascent and symptom timing were described as {}.', 'وصف الصعود وتوقيت الأعراض {}.'),
    { ...text, when: is('colourAltitude'), ref: 'altitude' },
  ),
  exposure(
    'colourMedicine',
    L('Medicine timing', 'توقيت الدواء'),
    L(
      'Was any medicine started or changed shortly before this episode?',
      'بدأت دواء أو تغيّر دواؤك قبل هالنوبة بوقت قصير؟',
    ),
    L(
      'a medicine start or change shortly before the episode',
      'بدء دواء أو تغييره قبل النوبة بوقت قصير',
    ),
  ),
  exposure(
    'colourMedicineTime',
    L('Sequence of medicine changes', 'تسلسل تغيّرات الدواء'),
    L('Which medicine changed and how long before the episode?', 'أي دواء تغيّر وقبل النوبة بكم؟'),
    L(
      'Medicine changes relative to the episode were described as {}.',
      'وصف تغيّرات الدواء بالنسبة لوقت النوبة {}.',
    ),
    { ...text, when: is('colourMedicine') },
  ),
]
