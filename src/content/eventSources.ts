import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-20'
const handbook = {
  publisher: 'Vanderbilt University Medical Center, Internal Medicine Housestaff Handbook',
  accessed,
  setting: 'Archived adult teaching. Supervisory review prompts are precautionary adaptations.',
}
const book =
  'https://github.com/vanderbilt-internal-medicine/vanderbilt-internal-medicine.github.io/blob/d0f0108757c7cef37db2203c373495316b8652ee/docs/infectious-diseases/'

export const eventSources = {
  returnTraveller: {
    ...handbook,
    title: 'Fever in a Return Traveler',
    date: 'chapter revision 2024-05-15',
    url: book + 'infectious-diseases-fever-travel.md',
    part: 'Background, Presentation (severity and History Pearls), Evaluation (serious infections, incubation periods and unrelated causes)',
    rationale: L(
      'Clarify the route, dates, activities and hospital stays. Fever during or after travel can have serious causes, including malaria in some regions. It may also be unrelated to the trip.',
      'استوضح خطّ السير والتواريخ والأنشطة ودخول المستشفى. قد تكون للحمّى أثناء السفر أو بعده أسباب خطيرة، منها الملاريا في بعض المناطق. وقد لا ترتبط الحمّى بالسفر.',
    ),
  },
  transmissionRoutes: {
    publisher: 'OpenStax, Rice University',
    title: 'Epidemiological Approaches',
    date: 'repository revision 2026-05-05',
    accessed,
    url: 'https://github.com/openstax/osbooks-nursing-external-bundle/blob/128c6c3e0ee66850bd8cbb3aa02be736f10db74e/modules/m00161/index.cnxml',
    part: 'Natural history of disease and chain of infection, Portal of Exit, Mode of Transmission, Portal of Entry and Host',
    setting:
      'Public health nursing. Applied to self-reported events, without estimating transmission risk.',
    rationale: L(
      'Clarify the setting, timing, barriers and route. Direct skin contact, shared objects, airborne particles and bites are different routes. A possible exposure does not establish infection.',
      'استوضح الظروف والتوقيت ووسائل الحماية وطريقة التعرّض. تختلف ملامسة الجلد والأغراض المشتركة والجسيمات المحمولة بالهواء واللدغات. احتمال التعرّض لا يثبت حدوث عدوى.',
    ),
  },
  fluidRoutes: {
    publisher: 'World Health Organization',
    title: 'SMART HIV implementation guide, HIV.C7.DT',
    date: 'draft 0.4.4, repository revision 2026-11-19',
    accessed,
    url: 'https://github.com/WorldHealthOrganization/smart-hiv/blob/c54273a9f5db405449d6d2a830cc7990baaae10e/input/cql/HIVC7DTLogic.cql',
    part: 'Check suitability for PrEP or PEP, narrative on recent exposure, body fluids, mucous membranes, splashes and parenteral exposures',
    setting:
      'Draft decision support material. Only history and prompt clinical assessment adapted. No eligibility rule. Broken skin included as a precaution.',
    rationale: L(
      'Clarify time, route, fluid and site privately. Some exposures require time-sensitive assessment. A clinician must assess the actual circumstances. Do not infer anyone’s infection status.',
      'استوضح التوقيت وطريقة التعرّض ونوع السائل وموضع الملامسة على انفراد. بعض التعرّضات تتطلّب تقييمًا عاجلًا من الطبيب حسب ظروفها. لا تفترض إصابة أي شخص بعدوى.',
    ),
  },
  contactPattern: {
    publisher: 'World Health Organization',
    title: 'SMART TB digital adaptation kit, diagnosis workflow',
    date: 'repository revision 2026-11-19',
    accessed,
    url: 'https://github.com/WorldHealthOrganization/smart-dak-tb/blob/9b85003e5f3d6aeb314c542a9951a749228f11f6/input/business-processes/BPMN%20files/c-diagnosis.tasks.json',
    part: 'TB.C3 Assess TB contact history, shared spaces and contacts outside the household',
    setting:
      'Contact settings adapted for a general adult interview. The workflow references paediatric material. No diagnostic criteria or thresholds imported.',
    rationale: L(
      'Ask about shared living, work or study spaces, caregiving and repeated contact outside the home. Record what was reported without identifying anyone or assuming transmission.',
      'استوضح مشاركة المسكن أو مكان العمل أو الدراسة وتقديم الرعاية وتكرار المخالطة خارج المنزل. سجّل ما ذُكر دون تحديد هوية أي شخص أو افتراض انتقال العدوى.',
    ),
  },
  contactCluster: {
    publisher: 'OpenStax, Rice University',
    title: 'Infectious Disease Prevention and Control',
    date: 'repository revision 2026-05-05',
    accessed,
    url: 'https://github.com/openstax/osbooks-nursing-external-bundle/blob/128c6c3e0ee66850bd8cbb3aa02be736f10db74e/modules/m00170/index.cnxml',
    part: 'Outbreak Investigation and Nurse’s Role During an Infectious Disease Outbreak, contact tracing',
    setting:
      'Public health nursing adapted to a non-identifying adult history. No case definition or reporting decision.',
    rationale: L(
      'Ask about similar illnesses, time, place and any previous notification. Reports of a cluster alone cannot confirm an outbreak or its source.',
      'اسأل عن الحالات المتشابهة والوقت والمكان وأي إشعار سابق. لا تكفي المعلومات عن تجمّع حالات لتأكيد حدوث تفشٍّ أو تحديد مصدره.',
    ),
  },
  pulmonaryContact: {
    ...handbook,
    title: 'Mycobacterium Tuberculosis (MTB) and Non-tubercular mycobacterium (NTM)',
    date: 'chapter revision 2024-05-16',
    url: book + 'infectious-diseases-tb.md',
    part: 'Mycobacterium Tuberculosis, Terminology, Transmission, Presentations and Testing & Diagnosis (symptomatic disease precautions)',
    rationale: L(
      'Distinguish reported active lung disease from latent infection. Ask about cough, fever and the contact setting. Neither contact nor symptoms confirm tuberculosis.',
      'ميّز بين ما ذُكر عن السلّ الرئوي النشط والعدوى الكامنة. اسأل عن السعال والحمّى وظروف المخالطة. لا تكفي المخالطة ولا الأعراض لتأكيد السلّ.',
    ),
  },
} satisfies Record<string, Citation>
