import { SectionEditor, type Editing } from './SectionEditor'
import { factualOriginal, teachingOriginal, groupStatements, sectionKey } from '../presentation/edits'
import { useState } from 'react'
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  BookOpen,
  ChevronRight,
  FileText,
  Link2,
  Search,
  ShieldAlert,
} from 'lucide-react'
import {
  type Complaint,
  type Symptom,
  type Encounter,
  informants,
  type Question,
  type Lang,
  type Statement,
  L,
  sections,
  version,
} from '../domain/model'
import { byKey } from '../content/questions'
import { sources, alerts } from '../content/sources'
import { type Item, type Overview } from '../engine/overview'
import { entryLabel, type Scope } from './episodeLabels'
import { companions } from '../content/episodeFamilies'
import { suggest, catalog } from '../content/catalog'
import { formats, guidance, type Format } from '../content/formats'
import { reasoning } from '../engine/reasoning'
import { display } from '../presentation/report'
import { labels as t, ranks, direction } from './language'
type Jump = (q: Question, c?: Complaint) => void
type Props = { all: Overview; ui: Lang; jump: Jump; scope: Scope }
const shortcuts = [
  catalog.chest,
  catalog.dyspnoea,
  catalog.cough,
  catalog.fever,
  catalog.abdomen,
  catalog.headache,
]

export function Chief({
  ui,
  choose,
  query,
  setQuery,
  episode,
  scope,
  extend,
}: {
  ui: Lang
  episode?: Complaint
  scope: Scope
  extend: (id: Symptom) => void
  choose: (id: Symptom) => void
  query: string
  setQuery: (value: string) => void
}) {
  const [browse, setBrowse] = useState(false)
  const searching = !!query.trim()
  // Punctuation alone normalizes to an empty search in the catalog.
  const hasTerm = /[\p{L}\p{N}]/u.test(query.replaceAll('ـ', ''))
  const emptyChoices = browse ? Object.values(catalog) : shortcuts
  const candidates = searching ? (hasTerm ? suggest(query) : []) : emptyChoices
  const together = episode
    ? companions(episode).filter((path) => !searching || candidates.some((entry) => entry.id === path))
    : []
  const heading = browse ? L('All complaints', 'جميع الشكاوى') : L('Common complaints', 'شكاوى شائعة')
  const second = ui === 'en' ? 'ar' : 'en'
  return (
    <section className="card choose">
      <label htmlFor="complaint">{L('What brings the patient in?', 'ما سبب الزيارة؟')[ui]}</label>
      <div className="search">
        <Search />
        <input
          id="complaint"
          autoComplete="off"
          spellCheck={false}
          dir={query ? 'auto' : direction(ui)}
          maxLength={200}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setBrowse(false)
          }}
          type="search"
          placeholder={L('Search in English or Arabic…', 'ابحث بالعربية أو الإنجليزية…')[ui]}
        />
      </div>
      {episode && together.length > 0 && (
        <section className="sameEpisode" aria-labelledby="sameEpisodeLabel">
          <h3 id="sameEpisodeLabel">
            {L('Same episode', 'النوبة نفسها')[ui]} · {scope(episode, ui)}
          </h3>
          <small>
            {
              L(
                'Add here only if timing and sites match. Shared questions are asked once. No answers are assumed.',
                'أضف هنا فقط إذا تطابق التوقيت والموضع. تُطرح الأسئلة المشتركة مرة واحدة ولا تُفترض أي إجابة.',
              )[ui]
            }
          </small>
          <div className="chips">
            {together.map(
              (path) =>
                path !== 'other' && (
                  <button
                    key={path}
                    className="option"
                    data-together={path}
                    aria-label={
                      L('Add to this episode', 'أضف إلى هذه النوبة')[ui] +
                      ' · ' +
                      catalog[path].label[ui]
                    }
                    onClick={() => extend(path)}
                  >
                    <Link2 /> {catalog[path].label[ui]}
                  </button>
                ),
            )}
          </div>
        </section>
      )}
      <div className="between choiceHeader">
        <span className={candidates.length ? 'eyebrow' : undefined} role="status">
          {!candidates.length
            ? L(
                'No matching pathway. Try “chest pain” or “ألم الصدر”.',
                'لا يوجد مسار مطابق. جرّب «ألم الصدر».',
              )[ui]
            : episode && together.length > 0
              ? L('Start a separate episode', 'بدء نوبة منفصلة')[ui]
              : searching
                ? L('Confirm a pathway', 'اختر المسار المناسب')[ui] + ' · ' + candidates.length
                : heading[ui]}
        </span>
        {!searching && (
          <button
            className="link"
            aria-expanded={browse}
            aria-controls="complaints"
            onClick={() => setBrowse(!browse)}
          >
            {browse
              ? L('Show fewer', 'عرض أقل')[ui]
              : L('Browse all complaints', 'تصفّح جميع الشكاوى')[ui]}
            {browse ? <ChevronUp /> : <ChevronDown />}
          </button>
        )}
      </div>
      <div className="pathChoices" id="complaints">
        {candidates.map(({ id, label }) => (
          <button className="pathChoice" data-path={id} key={id} onClick={() => choose(id)}>
            <span>
              {label[ui]}
              <small lang={second} dir={direction(second)}>
                {label[second]}
              </small>
            </span>
            <ChevronRight className="forward" />
          </button>
        ))}
      </div>
      {searching && (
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
      <p dir="ltr">v{version}</p>
      {Object.entries(sources).map(([key, s]) => (
        <section lang="en" dir="ltr" key={key}>
          <h3>
            <BookOpen className="inline" /> {key} · {s.publisher}
          </h3>
          <p>
            {s.title} ({s.date}) · {s.part}
          </p>
          <p>
            {s.setting} ·{' '}
            {s.accessed ? (
              'Accessed ' + s.accessed
            ) : (
              <bdi lang={ui} dir={direction(ui)}>
                {L('Owner-supplied excerpt received', 'تاريخ استلام مقتطف من صاحب المشروع')[ui]}{' '}
                {s.excerptReceived}
              </bdi>
            )}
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
          <bdi dir="ltr">
            {a.id} · {a.refs.join(', ')}
          </bdi>{' '}
          · {a.reason[ui]}
        </p>
      ))}
    </div>
  )
}
export function Warnings({
  ui,
  all,
  jump,
  scope,
  e,
  mark,
}: Props & { e: Encounter; mark: (fingerprint: string) => void }) {
  const urgent = all.alertCount
  function safetyQuestion({ q, c, id }: Item) {
    return (
      <button key={id} onClick={() => jump(q, c)}>
        {c && scope(c, ui) + ' · '}
        {q.label[ui]}
        <ChevronRight className="forward" />
      </button>
    )
  }
  return (
    <section aria-labelledby="safety" className={'card safety ' + (urgent ? 'alarm' : '')}>
      <h3 id="safety" tabIndex={-1}>
        <ShieldAlert className="inline" /> {t.safety[ui]}
      </h3>
      {!!urgent && <strong>{(all.immediate ? t.escalate : t.supervisor)[ui]}</strong>}
      {all.disputedSafety.map(({ q, c, id }) => (
        <button key={id} className="row" onClick={() => jump(q, c)}>
          {scope(c, ui)} · {q.label[ui]} · {t.conflict[ui]}
        </button>
      ))}
      {all.warnings.map(({ rule, triggers, fingerprint, seen }) => (
        <div className="warning" key={fingerprint}>
          {triggers.map(({ q, c, answer }) => (
            <button
              key={answer.id}
              className="link"
              onClick={() => jump(q, rule.scope === 'encounter' ? undefined : c)}
            >
              <Link2 aria-hidden="true" />
              {rule.scope !== 'encounter' && scope(c, ui) + ' · '}
              {q.scope === 'encounter' && t.shared[ui] + ' · '}
              {q.label[ui]} · {display(q, answer, ui)} · {informants[answer.source][ui]}
            </button>
          ))}
          <p>
            {rule.reason[ui]}{' '}
            <small>
              <bdi dir="ltr">({rule.refs.join(', ')})</bdi>
            </small>
          </p>
          {seen ? (
            <b>{t.seen[ui]}</b>
          ) : (
            <button className="option" onClick={() => mark(fingerprint)}>
              {L('Mark as seen', 'تسجيل الاطلاع')[ui]}
            </button>
          )}
        </div>
      ))}
      <p>
        {L('Unassessed safety questions', 'أسئلة السلامة غير المحسومة')[ui]} · {all.safety.length}
      </p>
      <div className="chips safetyQuestions">
        {all.safety.slice(0, 3).map(safetyQuestion)}
        {all.safety.length > 3 && (
          <details>
            <summary>
              {L('More safety questions', 'المزيد من أسئلة السلامة')[ui]} · {all.safety.length - 3}
            </summary>
            {all.safety.slice(3).map(safetyQuestion)}
          </details>
        )}
      </div>
      <small>{t.incomplete[ui]}</small>
      {!!e.seen.length && (
        <details className="log">
          <summary>
            {L('Seen this session', 'سجل الاطلاع لهذه الجلسة')[ui]} · {e.seen.length}
          </summary>
          <strong>{t.seen[ui]}</strong>
          {e.seen.map((log) => (
            <p key={log.fingerprint}>
              r{log.revision} ·{' '}
              {log.episodes.length
                ? log.episodes.map((n) => entryLabel(n, ui)).join(' + ')
                : t.shared[ui]}{' '}
              · {alerts.find((r) => r.id === log.ruleId)?.reason[ui]}
              {log.triggers.map(({ key, answer }) => (
                <small key={answer.id}>
                  {byKey.get(key)!.label[ui]} · {display(byKey.get(key)!, answer, ui)} ·{' '}
                  {informants[answer.source][ui]} · r{answer.revision}
                </small>
              ))}
            </p>
          ))}
        </details>
      )}
    </section>
  )
}
export function Gaps({ ui, all, jump, scope }: Props) {
  const [expanded, setExpanded] = useState(false)
  const [priority, setPriority] = useState('')
  const gaps = all.gaps.filter(({ q, view }) => !priority || view.rank(q) === priority)
  const critical = all.items.filter(({ q, view }) => view.rank(q) === 'critical').length
  const associated = all.items.filter(({ q }) => q.section === 'associated')
  const otherNotApplicable = all.items.filter(
    ({ q, view }) => q.section !== 'associated' && view.read(q.key)?.status === 'na',
  )
  function reviewRow({ q, c, view, id }: Item) {
    return (
      <button className="row" key={id} onClick={() => jump(q, c)}>
        {scope(c, ui)} · {q.label[ui]} ·{' '}
        <bdi>{view.conflicts.has(q.key) ? t.conflict[ui] : display(q, view.read(q.key), ui)}</bdi>
      </button>
    )
  }
  return (
    <>
      {!!all.stale.length && (
        <section className="card pad">
          <h3>{t.inactive[ui]}</h3>
          <p>
            {
              L(
                'Excluded until the branch returns and you reconfirm.',
                'تُستبعد هذه الإجابات إلى أن تصبح الأسئلة ذات صلة مجددًا وتعيد تأكيد الإجابات.',
              )[ui]
            }
          </p>
          {all.stale.map(({ q, c, view, id }) => (
            <div key={id}>
              {view
                .accounts(q)
                ?.entries.filter((a) => a.stale)
                .map((a) => (
                  <p key={a.id}>
                    {scope(c, ui)} · {q.label[ui]} · {informants[a.source][ui]} · r{a.revision} ·{' '}
                    <bdi>{display(q, a, ui)}</bdi>
                  </p>
                ))}
            </div>
          ))}
        </section>
      )}
      <section className="card pad">
        <div className="between coverageHeader">
          <h3>
            {t.coverage[ui]} · {all.done}/{all.total}
          </h3>
          <button
            className="link"
            aria-expanded={expanded}
            aria-controls="coverage"
            onClick={() => setExpanded(!expanded)}
          >
            {L('By section', 'حسب القسم')[ui]}
            {expanded ? <ChevronUp /> : <ChevronDown />}
          </button>
        </div>
        <div className="chips coverage" id="coverage" hidden={!expanded}>
          <span>
            {t.chief[ui]} · {all.episodes.length}/{Math.max(1, all.episodes.length)}
          </span>
          {!!critical && (
            <span>
              {t.safety[ui]} · {critical - all.safety.length}/{critical}
            </span>
          )}
          {[...new Set(all.items.map((i) => i.q.section))].map((section) => {
            const n = all.items.filter((i) => i.q.section === section).length
            return (
              <span key={section}>
                {sections[section][ui]} · {n - all.gaps.filter((i) => i.q.section === section).length}/
                {n}
              </span>
            )
          })}
        </div>
        {!!associated.length && (
          <details>
            <summary>
              {L('Review of systems · associated symptoms', 'مراجعة الأجهزة · الأعراض المصاحبة')[ui]}
            </summary>
            {associated.map(reviewRow)}
          </details>
        )}
        {otherNotApplicable.map(reviewRow)}
        {!!all.conflicts.length && (
          <div className="danger">
            <strong>{t.conflict[ui]}</strong>
            {all.conflicts.map(({ q, c, id }) => (
              <button key={id} className="row" onClick={() => jump(q, c)}>
                {scope(c, ui)} · {q.label[ui]}
              </button>
            ))}
          </div>
        )}
      </section>
      <section className="card pad">
        <h3 id="clarify" tabIndex={-1}>
          {t.missing[ui]} · {all.gaps.length}
        </h3>
        {!!all.gaps.length && (
          <div className="between gapFilter">
            <select
              aria-label={L('Filter by priority', 'تصفية حسب الأولوية')[ui]}
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="">{L('All priorities', 'كل الأولويات')[ui]}</option>
              {Object.entries(ranks).map(([rank, label]) => (
                <option key={rank} value={rank}>
                  {label[ui]}
                </option>
              ))}
            </select>
            <small role="status">
              {L('Showing', 'المعروض')[ui]} {gaps.length} / {all.gaps.length}
            </small>
          </div>
        )}
        {gaps.map(({ q, c, id, view }) => (
          <button key={id} className="row" onClick={() => jump(q, c)}>
            <span>
              <small className={view.rank(q) === 'critical' ? 'amber' : ''}>
                {ranks[view.rank(q)][ui]} · {scope(c, ui)}
              </small>
              {q.label[ui]}
            </span>
            <small>
              {view.conflicts.has(q.key) ? t.conflict[ui] : display(q, view.read(q.key), ui)}
            </small>
            <ChevronRight className="forward" />
          </button>
        ))}
      </section>
    </>
  )
}
function Teaching({ all, ui, lang, jump, scope, ...editing }: Props & Editing & { lang: Lang }) {
  return (
    <div className="teaching">
      {reasoning(all, lang).map(({ c, covered, comparisons }) => {
        const fallback = (
          covered
            ? L(
                'No teaching pattern matches the available answers. Review the gaps below.',
                'لا تطابق الإجابات المتاحة أي نمط تعليمي هنا. راجع ما يحتاج إلى توضيح أدناه.',
              )
            : L(
                'No teaching patterns are available for this complaint.',
                'لا تتوفر أنماط تعليمية لهذه الشكوى.',
              )
        )[lang]
        const id = sectionKey('reasoning', lang, c.id, 'teaching')
        return (
          <section key={id}>
            <h4>{scope(c, lang)}</h4>
            {!comparisons.length && <p>{fallback}</p>}
            {comparisons.map((item) => {
              const citation = sources[item.ref]
              const groups = [
                [L('Supporting answers', 'معطيات داعمة'), item.support],
                [L('Absent or contrasting features', 'سمات منفية أو مخالفة للنمط'), item.differences],
                [L('Additional context', 'معلومات إضافية'), item.context],
              ] as const
              return (
                <article key={item.id}>
                  <h5>{item.title}</h5>
                  <p>{item.pattern}</p>
                  {groups.map(
                    ([label, ids]) =>
                      ids.length > 0 && (
                        <div key={label.en}>
                          <small>{label[lang]}</small>
                          {ids.map((id) => (
                            <AnswerLink key={id} id={id} all={all} ui={lang} jump={jump} scope={scope} />
                          ))}
                        </div>
                      ),
                  )}
                  {!!item.gaps.length && (
                    <div>
                      <small>{t.missing[lang]}</small>
                      {item.gaps.map(({ q, c: episode, id, view }) => (
                        <button key={id} className="row" onClick={() => jump(q, episode)}>
                          {q.label[lang]} ·{' '}
                          {view.conflicts.has(q.key)
                            ? t.conflict[lang]
                            : display(q, view.read(q.key), lang)}
                          <ChevronRight className="forward" />
                        </button>
                      ))}
                    </div>
                  )}
                  <details>
                    <summary>
                      <span>
                        {t.sources[lang]} ·{' '}
                        <bdi lang="en" dir="ltr">
                          {citation.publisher} · {item.ref}
                        </bdi>
                      </span>
                    </summary>
                    <div lang="en" dir="ltr">
                      <p>
                        {citation.title} ({citation.date}) · {citation.part}
                      </p>
                      <p>{citation.setting}</p>
                      <small>
                        {citation.excerptReceived ? (
                          <bdi lang={lang} dir={direction(lang)}>
                            {
                              L('Owner-supplied excerpt reviewed', 'تاريخ مراجعة مقتطف من صاحب المشروع')[
                                lang
                              ]
                            }{' '}
                            {item.checked}
                          </bdi>
                        ) : (
                          'Teaching source checked ' + item.checked
                        )}
                      </small>
                      <small>{citation.url}</small>
                    </div>
                  </details>
                </article>
              )
            })}
            <SectionEditor
              {...editing}
              id={id}
              ui={ui}
              lang={lang}
              title={scope(c, ui)}
              original={teachingOriginal(comparisons, fallback, all, lang)}
            />
          </section>
        )
      })}
    </div>
  )
}
function AnswerLink({ id, all, ui, jump, scope }: Props & { id: string }) {
  const { q, view, c: episode } = all.items.find((x) => x.view.read(x.q.key)?.id === id)!
  const a = view.read(q.key)!
  return (
    <button className="row" onClick={() => jump(q, episode)}>
      <span>
        {q.label[ui]} · <bdi>{display(q, a, ui)}</bdi>
        {q.field.type === 'number' && ' ' + q.field.unit[ui]}
        <small>
          {scope(episode, ui)} · {informants[a.source][ui]} ·{' '}
          <bdi>
            {q.key} · r{a.revision}
          </bdi>
          {a.origin &&
            a.origin !== episode?.episode &&
            ' · ' + L('From', 'من')[ui] + ' ' + entryLabel(a.origin, ui)}
        </small>
      </span>
      <ChevronRight className="forward" />
    </button>
  )
}
export function Report({
  ui,
  all,
  lines,
  lang,
  jump,
  scope,
  format,
  choose,
  clinical,
  setClinical,
  ...editing
}: {
  lines: Statement[]
  lang: Lang
  format: Format
  choose: (format: Format) => void
  clinical: boolean
  setClinical: (value: boolean) => void
} & Props &
  Editing) {
  const [open, setOpen] = useState('')
  const groups = format === 'reasoning' ? [] : groupStatements(lines)
  const keyFor = (line: Statement) => sectionKey(format, lang, line.complaintId, line.section)
  const active = new Set(
    format === 'reasoning'
      ? all.episodes.map(({ c }) => sectionKey(format, lang, c.id, 'teaching'))
      : groups.map((group) => keyFor(group[0])),
  )
  const detached = Object.entries(editing.edits).filter(
    ([id]) => id.startsWith(format + '/' + lang + '/') && !active.has(id),
  )
  return (
    <section className="card pad">
      <label className="format">
        <FileText className="inline" /> {L('Presentation format', 'صيغة العرض')[ui]}
        <select
          value={format}
          onChange={(event) => {
            setOpen('')
            choose(event.target.value as Format)
          }}
        >
          {Object.entries(formats).map(([id, label]) => (
            <option key={id} value={id}>
              {label[ui]}
            </option>
          ))}
        </select>
      </label>
      {format !== 'reasoning' && (
        <label className="termChoice">
          <input type="checkbox" checked={clinical} onChange={(ev) => setClinical(ev.target.checked)} />
          {L('Use clinical terms where equivalent', 'استخدام المصطلحات الطبية عند تطابق المعنى')[ui]}
        </label>
      )}
      <div
        className={format === 'reasoning' ? 'education' : 'narrative'}
        dir={direction(lang)}
        lang={lang}
      >
        <h3 aria-live="polite">{formats[format][lang]}</h3>
        <small>
          {guidance[format][lang]}{' '}
          {format !== 'reasoning' &&
            L(
              'Reported history only. Select a sentence to inspect its sources.',
              'يقتصر العرض على التاريخ المرضي كما ورد في الإفادات. اختر جملة لمراجعة مصادرها.',
            )[lang]}{' '}
          {L('Quoted text stays in the original language.', 'يبقى النص المقتبس بلغته الأصلية.')[lang]}
        </small>
        {!!all.conflicts.length && (
          <p className="danger">
            {t.conflict[lang]} · {all.conflicts.length}
          </p>
        )}
        {!!all.gaps.length && (
          <button
            className="link"
            onClick={() => {
              const el = document.getElementById('clarify')
              el?.focus()
              el?.scrollIntoView({ block: 'center' })
            }}
          >
            {t.missing[lang]} · {all.gaps.length}
          </button>
        )}
        {!lines.length && format !== 'reasoning' && (
          <p>
            {
              L('No findings to present in this format yet.', 'لا توجد معطيات للعرض بهذه الصيغة بعد.')[
                lang
              ]
            }
          </p>
        )}
        {format === 'reasoning' ? (
          <Teaching {...editing} ui={ui} all={all} lang={lang} jump={jump} scope={scope} />
        ) : (
          <>
            {groups.map((group, i) => {
              const first = group[0]
              const c = all.episodes.find((x) => x.c.id === first.complaintId)?.c
              const title = first.section === 'chief' ? t.chief : sections[first.section]
              const id = keyFor(first)
              return (
                <div key={id}>
                  {(!i || groups[i - 1][0].complaintId !== first.complaintId) && (
                    <h4 className="scope">{scope(c, lang)}</h4>
                  )}
                  {format !== 'brief' && first.section !== 'chief' && <h4>{title[lang]}</h4>}
                  {group.map((line) => (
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
                                  {scope(c, ui)} <bdi>{c.wording}</bdi>
                                  {c.additional?.map(
                                    (item) =>
                                      item.wording && (
                                        <small key={item.symptom}>
                                          <bdi>{item.wording}</bdi>
                                        </small>
                                      ),
                                  )}
                                  {c.merged.map((m) => (
                                    <small key={m.episode}>
                                      + {entryLabel(m.episode, ui)}{' '}
                                      <bdi>
                                        {[m.wording, ...(m.additional ?? [])]
                                          .filter(Boolean)
                                          .join(' · ')}
                                      </bdi>
                                    </small>
                                  ))}
                                </p>
                              )
                            return (
                              <AnswerLink key={id} id={id} all={all} ui={ui} jump={jump} scope={scope} />
                            )
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                  <SectionEditor
                    {...editing}
                    id={id}
                    ui={ui}
                    lang={lang}
                    title={scope(c, ui) + ' · ' + title[ui]}
                    original={factualOriginal(group)}
                  />
                </div>
              )
            })}
          </>
        )}
      </div>
      {detached.map(([id, edit]) => (
        <div key={id}>
          <h4>{edit.title}</h4>
          <SectionEditor {...editing} id={id} ui={ui} lang={lang} title={edit.title} />
        </div>
      ))}
    </section>
  )
}
export function WarningStrip({ ui, all, scope, review }: Omit<Props, 'jump'> & { review: () => void }) {
  const count = all.alertCount
  const first =
    all.warnings.find((w) => new Set(w.triggers.map((t) => t.c.id)).size > 1) ??
    (all.immediate ? all.warnings.find((w) => w.rule.priority === 'critical') : all.warnings[0])
  return (
    <div role="alert">
      {!!count && (
        <button className="strip" onClick={review}>
          <AlertTriangle />
          <span>
            <strong>
              {count} · {t.safety[ui]} —{' '}
              {first
                ? first.triggers
                    .map(
                      ({ c, q, answer }, i, triggers) =>
                        (first.rule.scope === 'encounter' || triggers[i - 1]?.c.id === c.id
                          ? ''
                          : scope(c, ui) + ' · ') +
                        (q.scope === 'encounter' && (!i || first.rule.scope !== 'encounter')
                          ? t.shared[ui] + ' · '
                          : '') +
                        q.label[ui] +
                        (q.field.type === 'binary' &&
                        answer.status === 'answered' &&
                        answer.value === true
                          ? ''
                          : ' · ' + display(q, answer, ui)),
                    )
                    .join(' + ')
                : t.conflict[ui]}
              .
            </strong>{' '}
            {(all.immediate ? t.escalate : t.supervisor)[ui]}
          </span>
          <ChevronRight className="forward" />
        </button>
      )}
    </div>
  )
}
