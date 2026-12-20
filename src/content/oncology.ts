import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { oncologyPaths } from './catalog.ts'
import { possible } from './sources.ts'

const related = group('associated', 'boneSymptoms', 'important', 'weightLoss')
const past = group('history', 'cancerContext')
const shared = { relevantTo: oncologyPaths }
const both = { also: oncologyPaths.filter((p) => p !== 'weightLoss') }
const text = { field: free }

export const oncologyHistory = [
  related(
    'boneAche',
    L('Possible bone pain', 'ألم قد يكون في العظام'),
    L(
      'This time, have you had pain that felt as if it came from a bone?',
      'هالفترة، حسّيت بألم كأنه جاي من العظم؟',
    ),
    L('pain felt to be in a bone during this episode', 'ألم يبدو أنه في العظم خلال هذه النوبة'),
    both,
  ),
  related(
    'boneAcheDetail',
    L('Pain site and course', 'موضع الألم ومساره'),
    L(
      'Where did you feel it? When did it start, how severe was it and how has it changed?',
      'وين حسّيت بالألم؟ متى بدأ وكم كانت شدّته وكيف تغيّر؟',
    ),
    L('The site and course of the pain were described as {}.', 'وُصف موضع الألم ومساره كما يلي {}.'),
    { ...both, ...text, when: possible('boneAche') },
  ),
  past(
    'oncologyCare',
    L('Cancer history and care · private', 'تاريخ السرطان والرعاية · على انفراد'),
    L(
      'If comfortable speaking privately, what were you told about the type and date? What treatment, if any, have you had, including chemotherapy or radiotherapy?',
      'إذا يناسبك نتكلم على انفراد، وش قالوا لك عن نوع المرض ومتى شخّصوه؟ وش العلاج اللي تلقّيته إن وُجد، مثل الكيميائي أو الإشعاعي؟',
    ),
    L('The recalled cancer history and care were {}.', 'تاريخ السرطان والرعاية بحسب الإفادة {}.'),
    { ...shared, ...text, when: possible('activeCancer', 'pastCancer') },
  ),
  related(
    'oncologyTiming',
    L('Timing relative to cancer care', 'التوقيت بالنسبة لرعاية السرطان'),
    L(
      'When did these symptoms occur in relation to the diagnosis and any treatment or follow-up?',
      'متى ظهرت هالأعراض بالنسبة للتشخيص وأي علاج أو متابعة؟',
    ),
    L(
      'Timing relative to cancer care was described as {}.',
      'وُصف التوقيت بالنسبة لرعاية السرطان كما يلي {}.',
    ),
    { ...both, ...text, ref: 'cancerContext', when: possible('activeCancer', 'pastCancer') },
  ),
]
