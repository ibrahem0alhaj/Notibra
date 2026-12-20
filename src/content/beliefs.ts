import { L } from '../domain/model.ts'
import { group, free } from './builder.ts'
import { is, possible } from './sources.ts'

const check = group('urgent', 'psychosisAssessment', 'critical', 'delusions')
const ask = group('beliefs', 'saudiSymptoms', 'important', 'delusions')
const experience = possible('beliefConcern', 'specialMeaning', 'thoughtControl', 'perceivedThreat')
const detail = { field: free, when: experience }

export const beliefsOpening = [
  check(
    'beliefConcern',
    L('Ideas others find hard to understand', 'أفكار يصعب على الآخرين فهمها'),
    L(
      'We can talk privately and skip any question. Is there something important to you that others seem to find hard to understand?',
      'نقدر نتكلّم على انفراد وتتجاوز أي سؤال. فيه فكرة تهمّك وتحس إن اللي حولك يصعب عليهم يفهمونها؟',
    ),
    L(
      'an idea that others seem to find hard to understand',
      'فكرة يبدو أن الآخرين يجدون صعوبة في فهمها',
    ),
    { priority: 'important' },
  ),
  check(
    'urgentAction',
    L('Possible harmful action for protection', 'احتمال تصرّف مؤذٍ طلبًا للحماية'),
    L(
      'Do you feel you need to do something right now to protect yourself or others that could lead to someone getting hurt?',
      'تحس إنك مضطر تسوّي شي الحين عشان تحمي نفسك أو غيرك وممكن أحد يتأذّى بسببه؟',
    ),
    L(
      'a current urge to act for protection in a way that could cause harm',
      'شعور حالي بضرورة القيام بتصرّف للحماية قد يسبّب أذى',
    ),
  ),
  check(
    'actionTiming',
    L('Actions taken and immediate needs', 'ما حصل والاحتياجات العاجلة'),
    L(
      'Has anything happened already? What help do you need right now? No names or details of methods, please.',
      'صار شي بالفعل؟ وش المساعدة اللي تحتاجها الحين؟ بدون أسماء أو تفاصيل عن طرق الإيذاء.',
    ),
    L(
      'Actions and immediate needs were described as {}.',
      'التصرّفات والاحتياجات العاجلة بحسب الإفادة {}.',
    ),
    { when: possible('urgentAction'), field: free },
  ),
]
// Keep these accounts descriptive. A reported fear does not establish the threat or its absence.
export const beliefsHistory = [
  ask(
    'perceivedThreat',
    L('Concern about being targeted', 'خشية من الاستهداف'),
    L(
      'Have you been worried that someone might be watching you or trying to harm you?',
      'خلال هالفترة، خفت إن أحد يراقبك أو يحاول يؤذيك؟',
    ),
    L('concern about being watched or harmed', 'خشية من التعرّض للمراقبة أو الأذى'),
    { ref: 'thoughtChanges' },
  ),
  ask(
    'threatDetail',
    L('Events and concern', 'الأحداث وسبب القلق'),
    L(
      'What happened that concerned you? What would help you feel protected? Please leave out names and places.',
      'وش اللي صار وخلّاك تقلق؟ وش يساعدك تحس بالأمان؟ بدون أسماء أو أماكن.',
    ),
    L(
      'The basis of the concern and support sought were described as {}.',
      'سبب القلق والدعم المطلوب بحسب الإفادة {}.',
    ),
    { field: free, when: possible('perceivedThreat'), ref: 'psychosisAssessment' },
  ),
  ask(
    'specialMeaning',
    L('Personal meaning in events', 'معنى شخصي للأحداث'),
    L(
      'Have ordinary things like a broadcast seemed to carry a message just for you?',
      'حسّيت إن أشياء عادية، مثل برنامج، فيها رسالة تخصّك أنت بالذات؟',
    ),
    L(
      'a sense that everyday events conveyed a personal message',
      'شعور بأن أحداثًا عادية تحمل رسالة شخصية',
    ),
    { ref: 'thoughtChanges', priority: 'critical' },
  ),
  ask(
    'messageExample',
    L('Example and interpretation', 'مثال وتفسيره'),
    L(
      'Could you give an example and tell me what it meant to you? No names, please.',
      'ممكن تعطيني مثال وتشرح وش كان يعني لك؟ بدون أسماء.',
    ),
    L('An example and its meaning were described as {}.', 'المثال ومعناه بحسب الإفادة {}.'),
    { field: free, when: is('specialMeaning'), ref: 'thoughtChanges' },
  ),
  ask(
    'thoughtControl',
    L('Sense of outside influence', 'الشعور بتأثير خارجي'),
    L(
      'Have you felt as though some thoughts were not your own or were being controlled from outside?',
      'حسّيت كأن بعض أفكارك مو منك أو كأن شي من برّا يتحكّم فيها؟',
    ),
    L(
      'a feeling that thoughts were unfamiliar or under outside control',
      'شعور بأن بعض الأفكار غريبة عن الشخص أو خاضعة لتحكّم خارجي',
    ),
    { priority: 'critical' },
  ),
  ask(
    'thoughtDetail',
    L('Experience of thought changes', 'وصف تغيّر الأفكار'),
    L(
      'What does that feel like, and when do you notice it most?',
      'كيف تحس وقتها؟ ومتى تلاحظ هالشي أكثر؟',
    ),
    L('The change in thinking was described as {}.', 'تغيّر التفكير بحسب الإفادة {}.'),
    { field: free, when: possible('thoughtControl') },
  ),
  ask(
    'beliefDescription',
    L('Understanding the experience', 'فهم التجربة'),
    L(
      'In your own words, how do you understand what has been happening? No identifying details, please.',
      'بكلامك أنت، كيف تفهم اللي يصير؟ بدون معلومات تعرّف بأي شخص.',
    ),
    L('The person’s understanding was described as {}.', 'تفسير الشخص للتجربة بحسب الإفادة {}.'),
    detail,
  ),
  ask(
    'beliefCourse',
    L('Development and change', 'البداية والتطوّر'),
    L(
      'Did this develop suddenly or gradually? How has it changed since then?',
      'بدأ هالشي فجأة أو بالتدريج؟ وكيف تغيّر من وقتها؟',
    ),
    L('The onset pattern and course were described as {}.', 'نمط البداية والمسار بحسب الإفادة {}.'),
    detail,
  ),
  ask(
    'beliefCertainty',
    L('Degree of certainty', 'مدى القناعة'),
    L(
      'How certain do you feel about this explanation, and does that change at times?',
      'إلى أي حد أنت مقتنع بهالتفسير؟ وهل قناعتك تتغيّر أحيانًا؟',
    ),
    L('Certainty and its variation were described as {}.', 'مدى القناعة وتغيّرها بحسب الإفادة {}.'),
    detail,
  ),
  ask(
    'beliefAlternatives',
    L('Other explanations considered', 'تفسيرات أخرى محتملة'),
    L('Are there other ways you have thought about what happened?', 'فكّرت في تفسيرات ثانية للي صار؟'),
    L('considering other explanations for the experience', 'التفكير في تفسيرات أخرى للتجربة'),
    { when: experience, ref: 'psychosisHistory' },
  ),
  ask(
    'beliefContext',
    L('Cultural or spiritual context', 'السياق الثقافي أو الروحي'),
    L(
      'Is there anything about your faith, culture or how people close to you see this that you would like me to understand?',
      'فيه شي من معتقداتك أو ثقافتك أو نظرة المقرّبين لك ودّك أفهمه عن هالتجربة؟',
    ),
    L(
      'The personal and cultural context was described as {}.',
      'السياق الشخصي والثقافي بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'psychosisAssessment' },
  ),
  ask(
    'beliefTime',
    L('Time occupied', 'الوقت المستغرق'),
    L(
      'How much of your day does this occupy? What helps you focus on other things?',
      'كم ياخذ التفكير في هالموضوع من يومك؟ وش يساعدك تركّز على شي ثاني؟',
    ),
    L(
      'Time spent thinking about this and coping were described as {}.',
      'الوقت المستغرق في التفكير وسبل التعامل معه بحسب الإفادة {}.',
    ),
    { ...detail, ref: 'psychosisAssessment' },
  ),
  ask(
    'beliefDistress',
    L('Distress related to thoughts', 'ضيق مرتبط بالأفكار'),
    L(
      'Have any of these thoughts or concerns been distressing to you?',
      'سبّبت لك أي من هالأفكار أو المخاوف ضيق؟',
    ),
    L('distress related to these thoughts or concerns', 'ضيق مرتبط بهذه الأفكار أو المخاوف'),
    { ref: 'psychosisAssessment', priority: 'critical' },
  ),
  ask(
    'beliefBehaviour',
    L('Changes in response', 'تغيّر التصرّف'),
    L(
      'Have you changed what you do because of these thoughts or concerns?',
      'غيّرت شي من تصرّفاتك بسبب هالأفكار أو المخاوف؟',
    ),
    L('a change in behaviour in response to these concerns', 'تغيّر التصرّف استجابةً لهذه المخاوف'),
  ),
  ask(
    'beliefResponse',
    L('Response and consequences', 'التصرّف وما ترتّب عليه'),
    L(
      'What did you do differently and what happened afterwards? Please leave out names.',
      'وش صرت تسوّي بشكل مختلف؟ وش صار بعدها؟ بدون أسماء.',
    ),
    L('The response and consequences were described as {}.', 'التصرّف وما ترتّب عليه بحسب الإفادة {}.'),
    { field: free, when: is('beliefBehaviour') },
  ),
]
