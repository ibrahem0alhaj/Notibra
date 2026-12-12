import { useEffect, useRef, useState } from 'react'
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Globe2,
  HeartPulse,
  History,
  Lightbulb,
  ListChecks,
  LockKeyhole,
  Menu,
  MessagesSquare,
  Moon,
  NotebookPen,
  PanelLeft,
  PanelRight,
  Search,
  ShieldAlert,
  Stethoscope,
  Sun,
  Trash2,
  UserRound,
  X,
} from 'lucide-react'
import { type Section, type Question, type Symptom, L, sections } from '../domain/model'
import { addComplaint, blank, assess, record } from '../engine/session'
import { chest } from '../content/questions'
import { present } from '../presentation/report'
import { defaults, direction, labels as t, ranks } from './language'
import { QuestionCard } from './QuestionCard'
import { Chief, Warnings, WarningStrip, Gaps, Report, ReferenceList } from './Views'

const icons = {
  chief: Stethoscope,
  profile: UserRound,
  urgent: HeartPulse,
  effort: Activity,
  pain: NotebookPen,
  associated: ListChecks,
  other: NotebookPen,
  risk: ShieldAlert,
  history: History,
  ice: MessagesSquare,
}
const tabs = { interview: NotebookPen, review: ClipboardCheck, presentation: FileText }
type Tab = keyof typeof tabs
type Page = 'chief' | Section
type Overlay = 'languages' | 'sources' | 'sections' | 'search'
const title = (page: Page) => (page === 'chief' ? t.chief : sections[page])
export default function App() {
  const [languages, setLanguages] = useState(defaults)
  const [dark, setDark] = useState(false)
  const [session, setSession] = useState(0)
  const { ui } = languages
  useEffect(() => {
    document.documentElement.dir = direction(ui)
    document.documentElement.lang = ui
    document.documentElement.classList.toggle('dark', dark)
  }, [ui, dark])
  return (
    <Workspace
      key={session}
      languages={languages}
      change={setLanguages}
      dark={dark}
      theme={() => setDark(!dark)}
      clear={() => {
        setSession(session + 1)
        window.scrollTo(0, 0)
      }}
    />
  )
}
function Workspace({
  languages,
  change,
  dark,
  theme,
  clear,
}: {
  languages: typeof defaults
  change: (l: typeof defaults) => void
  dark: boolean
  theme: () => void
  clear: () => void
}) {
  const [e, update] = useState(blank)
  const [page, setPage] = useState<Page>('chief')
  const [tab, setTab] = useState<Tab>('interview')
  const [modal, setModal] = useState<Overlay>()
  const [left, setLeft] = useState(true),
    [right, setRight] = useState(true)
  const [query, setQuery] = useState(''),
    [filter, setFilter] = useState('')
  const [back, setBack] = useState<{ tab: Tab; page: Page; y: number }>()
  const dialog = useRef<HTMLDialogElement>(null)
  const { ui, report } = languages
  const c = e.complaints[0],
    v = assess(e, c)
  const lines = present(v, c, report)
  const pages: Page[] = ['chief', ...new Set(v.visible.map((q) => q.section))]
  const selected = page === 'chief' ? 'profile' : page
  const group = v.visible.filter((q) => q.section === selected)
  const gaps = v.gaps.length + Number(!c)
  const total = v.visible.length + 1,
    done = total - gaps
  const forward = pages[pages.indexOf(page) + (page === 'chief' ? 2 : 1)]
  const previous = pages[pages.indexOf(page) - 1]
  function open(m: Overlay) {
    setModal(m)
    setFilter('')
    dialog.current?.showModal()
  }
  function close() {
    dialog.current?.close()
    setModal(undefined)
  }
  function go(next: Tab, target = page, focus?: string) {
    close()
    setTab(next)
    setPage(target)
    if (!focus) setBack(undefined)
    requestAnimationFrame(() => {
      const el = focus ? document.getElementById('q-' + focus) : null
      if (el) {
        el.focus({ preventScroll: true })
        el.scrollIntoView({ block: 'center' })
      } else {
        window.scrollTo(0, 0)
        document.getElementById('heading')?.focus({ preventScroll: true })
      }
    })
  }
  function jump(q: Question) {
    setBack({ tab, page, y: window.scrollY })
    go('interview', q.section, q.key)
  }
  function choose(id: Symptom) {
    update(addComplaint(e, id, query))
    setQuery('')
    go('interview', id === 'chest' ? 'urgent' : 'other')
  }
  const name =
    c?.symptom === 'chest' ? chest.label[ui] : c ? t.custom[ui] : L('New encounter', 'حالة جديدة')[ui]
  const actions = { ui: t.ui, patient: t.patient, report: t.report }
  const nav = (
    <>
      <div className="patient">
        <span className="avatar">
          <UserRound />
        </span>
        <div>
          <strong>
            {L('Case', 'حالة')[ui]} <bdi>#{e.id.slice(0, 5).toUpperCase()}</bdi>
          </strong>
          <small>{name}</small>
        </div>
      </div>
      <div className="progress">
        <div className="between">
          <b>{t.coverage[ui]}</b>
          <span>
            {done} / {total}
          </span>
        </div>
        <progress aria-label={t.coverage[ui]} value={done} max={total} />
      </div>
      <p className="eyebrow">{t.sections[ui]}</p>
      <nav aria-label={t.sections[ui]} className="sections">
        {pages.map((p) => {
          const Icon = icons[p],
            items = v.visible.filter((q) => q.section === p),
            n = p === 'chief' ? Number(!!c) : items.length - v.gaps.filter((q) => q.section === p).length
          return (
            <button
              className="navbtn"
              key={p}
              aria-current={tab === 'interview' && p === page ? 'step' : undefined}
              onClick={() => go('interview', p)}
            >
              <Icon />
              {title(p)[ui]}
              <small>
                {n}/{p === 'chief' ? 1 : items.length}
              </small>
            </button>
          )
        })}
      </nav>
      <button className="navbtn refs" onClick={() => open('sources')}>
        <BookOpen />
        {t.sources[ui]}
      </button>
      <div className="aside-note">
        <b>
          <LockKeyhole className="inline" /> {t.privacy[ui]}
        </b>
        <p>{t.loss[ui]}</p>
      </div>
    </>
  )
  const tabList = Object.entries(tabs).map(([key, Icon]) => (
    <button aria-current={key === tab ? 'page' : undefined} key={key} onClick={() => go(key as Tab)}>
      <Icon />
      {t[key as Tab][ui]}
      {key === 'review' && <span>{gaps}</span>}
    </button>
  ))
  const guide = (
    <>
      <section className="card guide">
        <h3>
          <Lightbulb className="inline accent" /> {t.guide[ui]}
        </h3>
        <p className="eyebrow">{L('Suggested next', 'الأسئلة المقترحة')[ui]}</p>
        <div aria-live="polite">
          {!c && (
            <button className="row" onClick={() => go('interview', 'chief')}>
              <span className="step">1</span>
              {t.start[ui]}
              <ChevronRight className="forward" />
            </button>
          )}
          {v.queue.slice(0, c ? 3 : 2).map((q, i) => (
            <button className="row" key={q.key} onClick={() => jump(q)}>
              <span className="step">{i + (c ? 1 : 2)}</span>
              <span>
                {q.label[ui]}
                {c && (
                  <small>
                    {ranks[q.priority][ui]} · {sections[q.section][ui]}
                  </small>
                )}
              </span>
              <ChevronRight className="forward" />
            </button>
          ))}
        </div>
        <button className="link spaced" onClick={() => go('review')}>
          {t.missing[ui]} ({gaps}) <ArrowRight className="forward" />
        </button>
      </section>
      {c?.symptom === 'chest' && (
        <button
          className={'card mini-safety ' + (v.warnings.length ? 'danger' : '')}
          onClick={() => go('review')}
        >
          <ShieldAlert />
          <span>
            {t.safety[ui]}
            <small>
              {v.safety.length} {L('unassessed', 'غير محسومة')[ui]} · {v.warnings.length}{' '}
              {v.warnings.length === 1 ? L('alert', 'تنبيه')[ui] : L('alerts', 'تنبيهات')[ui]}
            </small>
          </span>
          <ChevronRight className="forward" />
        </button>
      )}
      <section className="card guide">
        <h3>
          <FileText className="inline accent" /> {t.live[ui]}
        </h3>
        {lines.length ? (
          <p className="preview" lang={report} dir={direction(report)}>
            {lines
              .slice(0, 3)
              .map((l) => l.text)
              .join(' ')}
          </p>
        ) : (
          <div className="empty">
            <div className="sheet">
              <FileText />
            </div>
            <p>
              {
                L(
                  'Your summary will take shape as you record answers.',
                  'يظهر الملخص هنا عند توثيق الإجابات.',
                )[ui]
              }
            </p>
          </div>
        )}
        <button className="link spaced" onClick={() => go('presentation')}>
          {t.presentation[ui]} <ArrowRight className="forward" />
        </button>
      </section>
      <p className="disclaimer">
        {t.unreviewed[ui]}. {t.incomplete[ui]}
      </p>
    </>
  )
  const viewProps = { v, ui, jump }
  const question = (q: Question) => (
    <QuestionCard
      key={q.key}
      q={q}
      a={v.raw(q)}
      languages={languages}
      save={(input) => update(record(e, c, q.key, input))}
      conflict={v.conflicts.has(q.key)}
    />
  )
  const notChosen = !c && (
    <button className="card row pad" onClick={() => go('interview', 'chief')}>
      {t.start[ui]} <ArrowRight className="forward" />
    </button>
  )
  return (
    <>
      <header>
        <div className="top">
          <button className="icon mobile" aria-label={t.sections[ui]} onClick={() => open('sections')}>
            <Menu />
          </button>
          <div className="brand">
            <img src="./pulse.svg" alt="" />
            Notibra
          </div>
          <nav className="tabs">{tabList}</nav>
          <div className="tools">
            <button aria-label={t.languages[ui]} onClick={() => open('languages')}>
              <Globe2 />
              <span>{t.languages[ui]}</span>
            </button>
            <button className="icon" aria-label={L('Toggle theme', 'تغيير المظهر')[ui]} onClick={theme}>
              {dark ? <Sun /> : <Moon />}
            </button>
            <button className="clear" aria-label={t.clear[ui]} title={t.clear[ui]} onClick={clear}>
              <Trash2 />
              <span>{t.clear[ui]}</span>
            </button>
          </div>
        </div>
        <WarningStrip ui={ui} v={v} review={() => go('review')} />
      </header>
      <div className={'layout ' + (!left ? 'hideLeft ' : '') + (!right ? 'hideRight' : '')}>
        <aside className="left">{nav}</aside>
        <main>
          <div className="subbar between">
            <button
              className="icon desktop"
              aria-label={t.sections[ui]}
              aria-expanded={left}
              onClick={() => setLeft(!left)}
            >
              <PanelLeft />
            </button>
            <span className="badge">
              <Stethoscope />
              {t.practice[ui]}
            </span>
            <small className="case mobile">
              <bdi>#{e.id.slice(0, 5).toUpperCase()}</bdi> · {done}/{total}
            </small>
            <button className="icon searchBtn" aria-label={t.search[ui]} onClick={() => open('search')}>
              <Search />
            </button>
            <button
              className="icon wide"
              aria-label={t.guide[ui]}
              aria-expanded={right}
              onClick={() => setRight(!right)}
            >
              <PanelRight />
            </button>
          </div>
          {back && (
            <button
              className="link"
              onClick={() => {
                setPage(back.page)
                setTab(back.tab)
                setBack(undefined)
                requestAnimationFrame(() => window.scrollTo(0, back.y))
              }}
            >
              <ArrowLeft className="forward" />
              {L('Return', 'رجوع')[ui]} ·{' '}
              {back.tab === 'interview' ? title(back.page)[ui] : t[back.tab][ui]}
            </button>
          )}
          <h1 id="heading" tabIndex={-1}>
            {tab === 'interview' ? title(page)[ui] : t[tab][ui]}
          </h1>
          {c && (
            <p className="subtitle">
              {name} · {t.unreviewed[ui]}
            </p>
          )}
          {c?.symptom === 'other' && <p className="hint">{t.unsupported[ui]}</p>}
          {tab === 'interview' && c?.symptom === 'chest' && (
            <button className="mobile safetyLink" onClick={() => go('review')}>
              <ShieldAlert />
              {t.safety[ui]} · {v.safety.length} {L('unassessed', 'غير محسومة')[ui]}{' '}
              <ChevronRight className="forward" />
            </button>
          )}
          <div className="stack">
            {tab === 'interview' ? (
              <>
                {page === 'chief' && (
                  <>
                    {!c ? (
                      <>
                        <p className="subtitle">
                          {
                            L(
                              'Start an anonymous adult history. Select a pathway to tailor the interview.',
                              'ابدأ قصة لشخص بالغ دون تحديد الهوية. اختر مسارًا لتخصيص المقابلة.',
                            )[ui]
                          }
                        </p>
                        <small className="mobile privacy">{t.loss[ui]}</small>
                        <Chief ui={ui} query={query} setQuery={setQuery} choose={choose} />
                      </>
                    ) : (
                      <section className="card pad">
                        <h3>{name}</h3>
                        {c.wording && (
                          <p>
                            {t.original[ui]} · <bdi>{c.wording}</bdi>
                          </p>
                        )}
                        <button
                          className="link spaced"
                          onClick={() => go('interview', c.symptom === 'chest' ? 'urgent' : 'other')}
                        >
                          {L('Continue history', 'متابعة القصة')[ui]} <ArrowRight className="forward" />
                        </button>
                      </section>
                    )}
                    <h2>{sections.profile[ui]}</h2>
                  </>
                )}
                {group.map(question)}
                <div className="between controls">
                  {previous ? (
                    <button className="link" onClick={() => go('interview', previous)}>
                      <ArrowLeft className="forward" />
                      {title(previous)[ui]}
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    className="primary"
                    onClick={() => (forward ? go('interview', forward) : go('review'))}
                  >
                    {forward ? title(forward)[ui] : t.review[ui]}
                    <ArrowRight className="forward" />
                  </button>
                </div>
              </>
            ) : (
              <>
                {notChosen}
                {tab === 'presentation' && lines.length > 0 && (
                  <Report {...viewProps} lines={lines} lang={report} c={c} />
                )}
                {c?.symptom === 'chest' && <Warnings {...viewProps} />}
                <Gaps {...viewProps} />
              </>
            )}
          </div>
          {import.meta.env.DEV && (
            <details className="mt-6">
              <summary>Rule inspector · Fictional data only</summary>
              <pre className="whitespace-pre-wrap text-xs">
                {JSON.stringify(
                  {
                    active: v.visible.flatMap((q) => q.gate?.id ?? []),
                    warnings: v.warnings.map((w) => w.rule.id),
                    inactive: v.stale.map((q) => q.key),
                  },
                  null,
                  2,
                )}
              </pre>
            </details>
          )}
          <div className="compactGuide stack">{guide}</div>
        </main>
        <aside className="right stack">{guide}</aside>
      </div>
      <nav className="bottom">{tabList}</nav>
      <dialog ref={dialog} aria-labelledby="dialog-title" onCancel={() => setModal(undefined)}>
        {modal && (
          <>
            <div className="between">
              <h2 id="dialog-title">{t[modal][ui]}</h2>
              <button className="icon" aria-label={L('Close', 'إغلاق')[ui]} onClick={close}>
                <X />
              </button>
            </div>
            {modal === 'sections' && nav}
            {modal === 'languages' &&
              Object.entries(actions).map(([k, l]) => (
                <div className="langrow" key={k}>
                  <strong>{l[ui]}</strong>
                  <div className="answers">
                    {(['en', 'ar'] as const).map((code) => (
                      <button
                        key={code}
                        className="option"
                        lang={code}
                        aria-pressed={languages[k as keyof typeof languages] === code}
                        onClick={() => change({ ...languages, [k]: code })}
                      >
                        {code === 'en' ? 'English' : 'العربية'}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            {modal === 'search' && (
              <>
                <input
                  autoFocus
                  className="entry"
                  aria-label={t.search[ui]}
                  value={filter}
                  onChange={(ev) => setFilter(ev.target.value)}
                  placeholder={t.search[ui]}
                />
                {v.visible
                  .filter((q) =>
                    [...Object.values(q.label), ...Object.values(q.prompt)]
                      .join(' ')
                      .toLowerCase()
                      .includes(filter.trim().toLowerCase()),
                  )
                  .map((q) => (
                    <button className="row" key={q.key} onClick={() => jump(q)}>
                      {q.label[ui]}
                      <ChevronRight className="forward" />
                    </button>
                  ))}
              </>
            )}
            {modal === 'sources' && <ReferenceList ui={ui} />}
          </>
        )}
      </dialog>
    </>
  )
}
