import { L, type Citation } from '../domain/model.ts'

const accessed = '2026-12-20'
const hpo = {
  publisher: 'Human Phenotype Ontology project',
  title: 'Human Phenotype Ontology',
  date: 'release 2026-12-09',
  url: 'https://github.com/obophenotype/human-phenotype-ontology/blob/c4d36cbb9e567363432f784ae04ef71436c1d9f9/hp.obo',
  accessed,
  setting: 'Definitions adapted to an adult interview. No diagnostic or escalation criteria.',
}
const book =
  'https://github.com/vanderbilt-internal-medicine/vanderbilt-internal-medicine.github.io/blob/d0f0108757c7cef37db2203c373495316b8652ee/docs/'
const handbook = {
  publisher: 'Vanderbilt University Medical Center, Internal Medicine Housestaff Handbook',
  accessed,
  setting:
    'Archived adult teaching. Timing questions and supervisory warnings are precautionary adaptations.',
}

export const spellSources = {
  chillPattern: {
    ...hpo,
    part: 'HP:0025143 Chills, HP:0025144 Shivering, HP:0001945 Fever and HP:0025303 Episodic, definitions and comments',
    rationale: L(
      'Ask separately about a sudden cold sensation, shivering and feeling feverish. Establish the sequence, duration and intervals. These features can occur separately.',
      'اسأل بشكل منفصل عن الإحساس المفاجئ بالبرد والرجفة والشعور بالحمّى. استوضح التسلسل والمدّة والفواصل بين النوبات، فقد يحدث كل عرض على حدة.',
    ),
  },
  rigorPattern: {
    ...hpo,
    part: 'HP:0025145 Rigors, HP:0025144 Shivering, HP:0025143 Chills and HP:0031796 Recurrent, definitions and comments',
    rationale: L(
      'Clarify severe uncontrollable shaking and its relation to chills and fever. Rigors can accompany infection. The description alone cannot establish a cause.',
      'استوضح الرجفة الشديدة التي يصعب إيقافها وعلاقتها بالقشعريرة والحمّى. قد تصاحب الرجفة الشديدة عدوى، ولا يكفي الوصف لتحديد السبب.',
    ),
  },
  shakeAwareness: {
    ...handbook,
    title: 'Seizure without Status Epilepticus',
    date: 'chapter revision 2024-07-15',
    url: book + 'neurology/neurology-basic-seizures.md',
    part: 'Background (onset, offset, movements and awareness) and Evaluation (description of the event)',
    rationale: L(
      'Clarify responsiveness during the event and recovery. Keep a witness account separate. A change in awareness needs immediate assessment. Shaking alone does not identify a seizure.',
      'استوضح الاستجابة وقت النوبة والتعافي بعدها وسجّل إفادة الشاهد بشكل منفصل. يستدعي تغيّر الوعي تقييمًا فوريًا. لا تكفي الرجفة وحدها لإثبات حدوث نوبة صرعية.',
    ),
  },
  coldExposure: {
    ...handbook,
    title: 'Temperature Abnormalities',
    date: 'chapter revision 2024-05-15',
    url: book + 'critical-care/critical-care-temperature-abnormalities.md',
    part: 'Hypothermia (Background, Evaluation and Management) and Fever and Hyperthermia (Background, infectious and drug causes)',
    rationale: L(
      'Ask about the environment, medicines, ongoing cold and how temperature was measured. Dangerous cooling is possible after exposure. A recalled reading may differ from core temperature.',
      'استوضح الظروف المحيطة والأدوية واستمرار البرد وطريقة قياس الحرارة. قد تنخفض حرارة الجسم بشكل خطير بعد التعرّض للبرد. وقد تختلف القراءة المذكورة عن حرارة الجسم الداخلية.',
    ),
  },
  transfusionSymptoms: {
    ...handbook,
    title: 'Transfusion Medicine',
    date: 'chapter revision 2024-05-16',
    url: book + 'hematology-oncology/hematologyoncology-transfusion-medicine.md',
    part: 'Transfusion Premedication and Reactions, opening precautions and table (Febrile Non-Hemolytic and Acute Hemolytic)',
    rationale: L(
      'Chills or shaking around transfusion can occur in different reactions, including serious ones. Establish timing and seek immediate review without assigning a cause.',
      'قد ترافق القشعريرة أو الرجفة قرب وقت نقل الدم تفاعلات مختلفة منها الخطير. استوضح التوقيت واطلب تقييمًا فوريًا دون الجزم بالسبب.',
    ),
  },
} satisfies Record<string, Citation>
