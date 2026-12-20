import { L } from '../domain/model.ts'
import { free, group } from './builder.ts'
import { eventPaths } from './catalog.ts'

// The timeline tracks the concern even if the suspected event is later denied.
// Keep actual travel dates, contact intervals and symptom onset separate.
const timing = group('associated', 'practice', 'important', 'travelHistory')
const context = { field: free, also: eventPaths.filter((path) => path !== 'travelHistory') }
export const eventHistory = [
  timing(
    'eventStart',
    L('Start of this concern', 'بداية الموضوع الحالي'),
    L('When did this first become a concern for you?', 'متى بدأ هالموضوع يشغلك؟'),
    L('The concern first arose {}.', 'بداية الموضوع الحالي بحسب الإفادة {}.'),
    context,
  ),
  timing(
    'eventDuration',
    L('Duration of this concern', 'مدّة الانشغال بهذا الموضوع'),
    L('For how long has this been a concern?', 'كم لك وأنت منشغل بهالموضوع؟'),
    L('The reported duration of concern was {}.', 'مدّة الانشغال بهذا الموضوع بحسب الإفادة {}.'),
    context,
  ),
]
