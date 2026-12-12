import { useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ChevronRight,
  FileText,
  Search,
  ShieldAlert,
} from 'lucide-react'
import {
  type Complaint,
  type Question,
  type Lang,
  type Statement,
  L,
  sections,
  version,
} from '../domain/model'
import { chest, suggestsChest, byKey } from '../content/questions'
import { sources, alerts } from '../content/sources'
import { type View } from '../engine/session'
import { display } from '../presentation/report'
import { labels as t, ranks, direction } from './language'
type Jump = (q: Question) => void
type Props = { v: View; ui: Lang; jump: Jump }
export function Chief({
  ui,
  choose,
  query,
  setQuery,
}: {
  ui: Lang
  choose: (id: 'chest' | 'other') => void
  query: string
  setQuery: (value: string) => void
}) {
  return (
    <section className="card choose">
      <label htmlFor="complaint">{L('What brings the patient in?', 'ما سبب الزيارة؟')[ui]}</label>
      <div className="search">
        <Search />
        <input
          id="complaint"
          autoComplete="off"
          spellCheck={false}
          dir="auto"
          maxLength={200}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={L('Search in English or Arabic…', 'ابحث بالعربية أو الإنجليزية…')[ui]}
        />
      </div>
      <div className="eyebrow">{L('Available pathway', 'المسار المتاح')[ui]}</div>
      {suggestsChest(query) ? (
        <button className="pathway" onClick={() => choose('chest')}>
          <svg
            aria-hidden="true"
            viewBox="0 0 80 76"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.65"
          >
            <path
              d="M31 3c1 10-6 10-16 13S4 30 4 48m45-45c-1 10 6 10 16 13s11 14 11 32M14 32q6 15 4 37m48-37q-6 15-4 37M23 19l14 4m6 0 14-4"
              opacity=".65"
            />
            <path d="M39 58C6 37 33 23 40 37c8-14 32 0-1 21" fill="currentColor" fillOpacity=".11" />
            <path d="M13 45h20l4-6 5 13 4-7h21" strokeWidth="2.6" />
          </svg>
          <span>
            <strong>{chest.label[ui]}</strong>
            <small>
              {L('Focused history', 'قصة مرضية مركزة')[ui]} ·{' '}
              <bdi>{chest.label[ui === 'ar' ? 'en' : 'ar']}</bdi>
            </small>
          </span>
          <ArrowRight className="forward" />
        </button>
      ) : (
        <p>
          {
            L(
              'No matching pathway. Try “chest pain” or “ألم الصدر”.',
              'لا يوجد مسار مطابق. جرّب «ألم الصدر».',
            )[ui]
          }
        </p>
      )}
      {query.trim() && (
        <button className="custom" onClick={() => choose('other')}>
          {t.custom[ui]} · <bdi>{query}</bdi>
          <small>{t.unsupported[ui]}</small>
        </button>
      )}
    </section>
  )
}
export function ReferenceList({ ui }: { ui: Lang }) {
  return (
    <div className="references">
      <p>
        {t.unreviewed[ui]} · v{version}
      </p>
      {Object.entries(sources).map(([key, s]) => (
        <section lang="en" dir="ltr" key={key}>
          <h3>
            <BookOpen className="inline" /> {key} · {s.publisher}
          </h3>
          <p>
            {s.title} ({s.date}) · {s.part}
          </p>
          <p>
            {s.setting} · Accessed {s.accessed}
          </p>
          <p dir={direction(ui)} lang={ui}>
            {s.rationale[ui]}
          </p>
          <small>{s.url}</small>
        </section>
      ))}
      <p>{L('Warning rules · Draft adaptations', 'قواعد التنبيه · مسودات مقتبسة بالمعنى')[ui]}</p>
      {alerts.map((a) => (
        <p key={a.id}>
          {a.id} · {a.refs.join(', ')} · {a.reason[ui]}
        </p>
      ))}
    </div>
  )
}
export function Warnings({ ui, v, jump }: Props) {
  return (
    <div className={'card safety ' + (v.warnings.length ? 'alarm' : '')}>
      <h3>
        <ShieldAlert className="inline" /> {t.safety[ui]}
      </h3>
      {v.warnings.length > 0 && <strong>{t.escalate[ui]}</strong>}
      {v.warnings.map(({ rule, triggers }) => (
        <div className="warning" key={rule.id}>
          <b>{chest.label[ui]} + </b>
          {triggers.map((k) => (
            <button key={k} className="link" onClick={() => jump(byKey.get(k)!)}>
              {byKey.get(k)!.label[ui]} · {display(byKey.get(k)!, v.read(k), ui)}{' '}
            </button>
          ))}
          <p>
            {rule.reason[ui]} <small>({rule.refs.join(', ')})</small>
          </p>
        </div>
      ))}
      <p>
        {L('Unassessed safety questions', 'أسئلة السلامة غير المحسومة')[ui]} · {v.safety.length}
      </p>
      <div className="chips">
        {v.safety.map((q) => (
          <button key={q.key} onClick={() => jump(q)}>
            {q.label[ui]}
          </button>
        ))}
      </div>
      <small>
        {t.incomplete[ui]} {t.unreviewed[ui]}
      </small>
    </div>
  )
}
export function Gaps({ ui, v, jump }: Props) {
  return (
    <>
      {v.stale.length > 0 && (
        <section className="card pad">
          <h3>{t.inactive[ui]}</h3>
          <p>
            {
              L(
                'Excluded until the branch returns and you reconfirm.',
                'مستبعدة لحين عودة الفرع وتأكيدك مجددًا.',
              )[ui]
            }
          </p>
          {v.stale.map((q) => (
            <p key={q.key}>
              {q.label[ui]} · <bdi>{display(q, v.raw(q), ui)}</bdi>
            </p>
          ))}
        </section>
      )}
      <section className="card pad">
        <h3>
          {t.missing[ui]} · {v.gaps.length}
        </h3>
        {v.gaps.map((q) => (
          <button key={q.key} className="row" onClick={() => jump(q)}>
            <span>
              <small className={q.priority === 'critical' ? 'amber' : ''}>{ranks[q.priority][ui]}</small>
              {q.label[ui]}
            </span>
            <small>{v.conflicts.has(q.key) ? t.conflict[ui] : display(q, v.read(q.key), ui)}</small>
            <ChevronRight className="forward" />
          </button>
        ))}
        <p>{t.incomplete[ui]}</p>
      </section>
    </>
  )
}
export function Report({
  ui,
  v,
  c,
  lines,
  lang,
  jump,
}: { c?: Complaint; lines: Statement[]; lang: Lang } & Props) {
  const [open, setOpen] = useState('')
  return (
    <section className="card pad narrative" dir={direction(lang)} lang={lang}>
      <h3>
        <FileText className="inline" /> {t.report[lang]}
      </h3>
      <small>
        {
          L(
            'Reported history only. Select a sentence to inspect its sources. Quoted text stays in the original language.',
            'التاريخ المروي فقط. اختر جملة لعرض مصادرها. يبقى النص المقتبس بلغته الأصلية.',
          )[lang]
        }
      </small>
      {[...new Set(lines.map((l) => l.section))].map((section) => (
        <section key={section}>
          <h4>{(section === 'chief' ? t.chief : sections[section])[lang]}</h4>
          {lines
            .filter((l) => l.section === section)
            .map((line) => (
              <div key={line.id}>
                <button
                  className="statement"
                  aria-expanded={open === line.id}
                  onClick={() => setOpen(open === line.id ? '' : line.id)}
                >
                  {line.text}
                </button>
                {open === line.id && (
                  <div className="evidence" lang={ui} dir={direction(ui)}>
                    <b>{t.source[ui]}</b>
                    {line.sources.map((id) => {
                      if (c && id === c.id)
                        return (
                          <p key={id}>
                            {(c.symptom === 'chest' ? chest.label : t.custom)[ui]} <bdi>{c.wording}</bdi>
                          </p>
                        )
                      const q = v.visible.find((item) => v.read(item.key)?.id === id)!
                      const a = v.read(q.key)!
                      return (
                        <button className="row" key={id} onClick={() => jump(q)}>
                          <span>
                            {q.label[ui]} · <bdi>{display(q, a, ui)}</bdi>{' '}
                            <small>
                              {q.key} · r{a.revision}
                            </small>
                          </span>
                          <ChevronRight className="forward" />
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            ))}
        </section>
      ))}
    </section>
  )
}
export function WarningStrip({ ui, v, review }: { ui: Lang; v: View; review: () => void }) {
  return (
    <div role="alert">
      {!!v.warnings.length && (
        <button className="strip" onClick={review}>
          <AlertTriangle />
          <span>
            <strong>
              {v.warnings.length} · {t.safety[ui]} —{' '}
              {v.warnings[0].triggers
                .map((key) => {
                  const q = byKey.get(key)!
                  return q.field.type === 'binary' ? q.label[ui] : display(q, v.read(key), ui)
                })
                .join(' + ')}
              .
            </strong>{' '}
            {t.escalate[ui]}
          </span>
          <ChevronRight className="forward" />
        </button>
      )}
    </div>
  )
}
