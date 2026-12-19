import { useState } from 'react'
import { PencilLine } from 'lucide-react'
import { L, type Lang } from '../domain/model'
import { changed, difference, type Edit, type Edits, type Original } from '../presentation/edits'
import { direction } from './language'

export type Editing = {
  edits: Edits
  changeEdit: (key: string, value?: Edit) => void
}

const manual = L('Manual edit · unverified', 'تعديل يدوي غير متحقق منه')
const stale = L(
  'Wording or evidence changed · review your edit',
  'تغيّرت الصياغة أو الأدلة · راجع تعديلك',
)
const current = L('Current wording', 'الصياغة الحالية')

export function SectionEditor({
  ui,
  lang,
  id,
  title,
  original,
  edits,
  changeEdit,
}: Editing & {
  ui: Lang
  lang: Lang
  id: string
  title: string
  original?: Original
}) {
  const [editing, setEditing] = useState(false)
  const edit = edits[id]
  const outdated = edit && (!original || changed(edit.original, original))
  const comparison = (source: Original) => [source.text, source.evidence].filter(Boolean).join('\n\n')
  const diff = outdated && difference(comparison(edit.original), original ? comparison(original) : '')
  const prose = { lang, dir: direction(lang) }
  const label = L('Edit section', 'تعديل القسم')[ui]
  const regenerate = original
    ? L('Regenerate section', 'إعادة توليد القسم')
    : L('Discard edit', 'حذف التعديل')
  const [confirm, setConfirm] = useState(false)
  return (
    <div className="sectionEditor" dir={direction(ui)} lang={ui}>
      {edit && (
        <div className="manual">
          <strong>{manual[ui]}</strong>
          {!editing && (
            <div {...prose} className="draftText">
              {edit.text || L('Empty edit', 'تعديل فارغ')[ui]}
            </div>
          )}
          {outdated && diff && (
            <div className="comparison">
              <strong className="danger" role="status">
                {stale[ui]}
              </strong>
              <small>{L('Previously generated', 'الصياغة السابقة')[ui]}</small>
              <div {...prose}>
                {diff.prefix}
                <del>{diff.removed}</del>
                {diff.suffix}
              </div>
              <small>{current[ui]}</small>
              {original ? (
                <div {...prose}>
                  {diff.prefix}
                  <ins>{diff.added}</ins>
                  {diff.suffix}
                </div>
              ) : (
                <p>
                  {
                    L(
                      'This section is no longer generated. Your text is kept separately.',
                      'لم يعد هذا القسم ضمن العرض. حُفظ نصّك على حدة.',
                    )[ui]
                  }
                </p>
              )}
              {original && edit.original.text === original.text && (
                <p>
                  {
                    L(
                      'The wording is unchanged. Check the updated evidence.',
                      'لم تتغيّر الصياغة. راجع الأدلة المحدّثة.',
                    )[ui]
                  }
                </p>
              )}
              {original && (
                <button className="option" onClick={() => changeEdit(id, { ...edit, original })}>
                  {L('Keep my edit', 'الاحتفاظ بتعديلي')[ui]}
                </button>
              )}
            </div>
          )}
        </div>
      )}
      {editing && (
        <label>
          <small>
            {
              L(
                'Manual wording stays separate from answers and evidence.',
                'تبقى الصياغة اليدوية منفصلة عن الإجابات والأدلة.',
              )[ui]
            }
          </small>
          <textarea
            {...prose}
            autoFocus
            autoComplete="off"
            spellCheck={false}
            aria-label={label + ' · ' + title}
            value={edit?.text ?? original?.text}
            onChange={(event) => {
              setConfirm(false)
              changeEdit(id, { title, original: edit?.original ?? original!, text: event.target.value })
            }}
          />
        </label>
      )}
      <div className="answers">
        <button
          className="link"
          aria-expanded={editing}
          aria-label={(editing ? L('Done', 'تم')[ui] : label) + ' · ' + title}
          onClick={() => {
            setEditing(!editing)
            setConfirm(false)
          }}
        >
          {!editing && <PencilLine />}
          {editing ? L('Done', 'تم')[ui] : label}
        </button>
        {edit && !confirm && (
          <button className="link" onClick={() => setConfirm(true)}>
            {regenerate[ui]}
          </button>
        )}
        {edit && confirm && (
          <div className="answers">
            <span>{L('Remove your manual wording?', 'هل تريد حذف صياغتك اليدوية؟')[ui]}</span>
            <button
              className="option"
              onClick={() => {
                changeEdit(id)
                setConfirm(false)
                setEditing(false)
              }}
            >
              {L('Remove edit', 'حذف التعديل')[ui]}
            </button>
            <button className="link" onClick={() => setConfirm(false)}>
              {L('Cancel', 'إلغاء')[ui]}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
