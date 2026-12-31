import { Timeline } from './Timeline'
import { useEffect, useLayoutEffect, useRef, useState, useMemo } from 'react'
import {
  Syringe,
  PawPrint,
  Utensils,
  MapPin,
  ChevronsLeft,
  ChevronsRight,
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  Eye,
  FileText,
  Footprints,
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
import { type Section, type Question, type Symptom, type Complaint, L, sections } from '../domain/model'
import { extendEpisode } from '../engine/episodes'
import { pathsFor } from '../content/episodeFamilies'
import { addComplaint, blank, record, resolve, address, applies } from '../engine/session'
import { episodeLabels } from './episodeLabels'
import { sectionFor, sectionOrder } from '../content/catalog'
import { Switcher, Episodes } from './Episodes'
import { overview, acknowledge } from '../engine/overview'
import type { Format } from '../content/formats'
import type { Edits } from '../presentation/edits'
import { presentAll } from '../presentation/report'
import { defaults, direction, labels as t, ranks } from './language'
import pulse from '../pulse.svg?inline'
import { QuestionIndex } from './QuestionIndex'
import { QuestionCard } from './QuestionCard'
import { Chief, Warnings, WarningStrip, Gaps, Report, ReferenceList } from './Views'

const icons = {
  chief: Stethoscope,
  profile: UserRound,
  urgent: HeartPulse,
  personalSafety: ShieldAlert,
  suicidalThoughts: MessagesSquare,
  harm: MessagesSquare,
  behaviour: MessagesSquare,
  substances: NotebookPen,
  sleepPattern: NotebookPen,
  activity: MessagesSquare,
  mood: MessagesSquare,
  anxiety: MessagesSquare,
  panic: MessagesSquare,
  perceptions: MessagesSquare,
  beliefs: MessagesSquare,
  skin: Eye,
  oral: NotebookPen,
  joints: Activity,
  weight: NotebookPen,
  urinary: NotebookPen,
  balance: Activity,
  triggers: NotebookPen,
  burning: Activity,
  swallowing: NotebookPen,
  distension: Activity,
  bowel: NotebookPen,
  digestive: Activity,
  intake: NotebookPen,
  bleeding: NotebookPen,
  colour: Eye,
  exposures: History,
  function: Footprints,
  effort: Activity,
  pain: NotebookPen,
  rhythm: HeartPulse,
  before: History,
  during: Activity,
  witness: MessagesSquare,
  recovery: Activity,
  respiratory: Activity,
  sleep: Moon,
  distribution: UserRound,
  course: History,
  sputum: NotebookPen,
  vaccines: Syringe,
  animals: PawPrint,
  foodWater: Utensils,
  contacts: MessagesSquare,
  journey: Globe2,
  spells: Activity,
  infections: History,
  infection: Activity,
  associated: ListChecks,
  anatomy: MapPin,
  other: NotebookPen,
  risk: ShieldAlert,
  history: History,
  medicines: NotebookPen,
  allergies: ShieldAlert,
  family: UserRound,
  social: MessagesSquare,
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
  const [back, setBack] = useState<{ tab: Tab; page: Page; y: number; id?: string; key?: string }>()
  const [destination, setDestination] = useState<{ y: number; anchor?: string }>()
  // Remember question keys, since branching can insert or remove earlier prompts.
  const [positions, setPositions] = useState<Record<string, string>>({})
  const [lastSection, setLastSection] = useState<Record<string, Section>>({})
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const dialog = useRef<HTMLDialogElement>(null)
  const { ui, report } = languages
  const [active, setActive] = useState<string>()
  const [extension, setExtension] = useState<{ previous: Complaint; revision: number }>()
  const all = useMemo(() => overview(e), [e])
  const scope = useMemo(() => episodeLabels(all.episodes), [all])
  const current = all.episodes.find((x) => x.c.id === active) ?? all.episodes[0]
  const c = current?.c,
    v = current?.view ?? all.shared
  const [format, setFormat] = useState<Format>('long')
  const [edits, setEdits] = useState<Edits>({})
  const [clinical, setClinical] = useState(false)
  // The sidebar is always a factual preview, including during teaching.
  const lines = useMemo(
    () => presentAll(all, report, format === 'reasoning' ? 'brief' : format, clinical),
    [all, report, format, clinical],
  )
  const pages: Page[] = [
    'chief',
    ...sectionOrder(c?.symptom).filter((s) => v.visible.some((q) => q.section === s)),
  ]
  const group = v.visible.filter((q) => q.section === page)
  const position = (p: Page, episode = c) => (episode?.id ?? 'shared') + ':' + p
  const focused = group.find((q) => q.key === positions[position(page)]) ?? group[0]
  const relatedMapQuestion =
    focused?.key === 'bodyOrigin'
      ? (v.visible.find((q) => q.key === 'whereTo' || q.key === 'bodySpread') ??
        v.visible.find((q) => q.key === 'radiation'))
      : ['bodySpread', 'whereTo'].includes(focused?.key)
        ? v.visible.find((q) => q.key === 'bodyOrigin')
        : undefined
  const hasSafety = all.episodes.some((x) => x.c.symptom !== 'other')
  const activeQuestion = tab === 'interview' && focused ? address(focused, c) : undefined
  const suggestions = all.queue.filter(({ id }) => id !== activeQuestion)
  const index = group.indexOf(focused)
  const { total, done } = all
  const gaps = total - done
  const forward = pages[pages.indexOf(page) + 1]
  const previous = pages[pages.indexOf(page) - 1]
  // Warning text can wrap to several lines in either language. Reserve the
  // actual space occupied by sticky navigation, including enlarged text.
  useLayoutEffect(() => {
    const root = document.documentElement
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const key = target.matches('header') ? '--header-height' : '--tabs'
        root.style.setProperty(key, target.getBoundingClientRect().height + 'px')
      }
    })
    document.querySelectorAll('header, nav.bottom').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Focus once when navigation commits. Waiting for the next frame can steal
  // focus from a control the user has already reached with the keyboard.
  useLayoutEffect(() => {
    if (!destination) return
    window.scrollTo(0, destination.y)
    const card = document.querySelector<HTMLElement>('main .question')
    const anchor = destination.anchor && document.getElementById(destination.anchor)
    const el = anchor || card || document.getElementById('heading')
    el?.focus({ preventScroll: true })
    if (anchor) anchor.scrollIntoView({ block: 'start' })
    else card?.scrollIntoView({ block: 'nearest' })
  }, [destination])

  function open(m: Overlay) {
    setModal(m)
    setFilter('')
    dialog.current?.showModal()
  }
  function close() {
    dialog.current?.close()
    setModal(undefined)
  }
  function remember(p: Page, episode?: Complaint, key?: string) {
    if (p === 'chief') return
    if (episode) setLastSection((prev) => ({ ...prev, [episode.id]: p }))
    if (key) setPositions((prev) => ({ ...prev, [position(p, episode)]: key }))
  }
  function go(next: Tab, target = page, key?: string, episode = c) {
    // A new episode's first card can render before its position is saved.
    // Keep the actual card on departure so switching back restores it.
    if (tab === 'interview' && focused) remember(page, c, focused.key)
    close()
    setTab(next)
    setPage(target)
    setActive(episode?.id)
    if (next === 'interview') {
      const view = episode ? all.episodes.find((it) => it.c === episode)?.view : all.shared
      const first = view?.visible.find((q) => q.section === target && view.queue.includes(q))
      remember(target, episode, key ?? positions[position(target, episode)] ?? first?.key)
    }
    if (!key) setBack(undefined)
    setDestination({ y: 0 })
  }
  function reviewAt(anchor: 'safety' | 'clarify') {
    go('review')
    setDestination({ y: 0, anchor })
  }
  function bookmark() {
    setBack({ tab, page, y: window.scrollY, id: c?.id, key: focused?.key })
  }
  function jump(q: Question, episode = c) {
    bookmark()
    go('interview', q.section, q.key, episode)
  }
  function select(episode: Complaint) {
    const last = lastSection[episode.id]
    const view = all.episodes.find((x) => x.c.id === episode.id)?.view
    const target = view?.visible.some((q) => q.section === last) ? last : sectionFor(episode.symptom)
    go('interview', target, undefined, episode)
  }
  const remaining = group.slice(index + 1).find((q) => v.queue.includes(q))
  const nextSection = pages
    .slice(pages.indexOf(page) + 1)
    .find((p) => v.queue.some((q) => q.section === p))
  function step(delta: number) {
    if (delta > 0) {
      const next = remaining ?? v.visible.find((q) => q.section === nextSection && v.queue.includes(q))
      if (next) go('interview', next.section, next.key)
      else go('review')
      return
    }
    const target = group[index - 1] ?? v.visible.filter((q) => q.section === previous).at(-1)
    go('interview', target?.section ?? 'chief', target?.key)
  }
  function extend(id: Symptom) {
    if (!c) return
    const next = extendEpisode(e, c, id, query)
    setExtension({ previous: c, revision: next.revision })
    const episode = next.complaints.find((item) => item.id === c.id)!
    const view = overview(next).episodes.find((item) => item.c === episode)!.view
    const first = view.queue.find((q) => q.scope === 'complaint' && applies(q, id))
    update(next)
    setQuery('')
    if (first) go('interview', first.section, first.key, episode)
    else go('review', 'chief', undefined, episode)
  }
  function choose(id: Symptom) {
    const next = addComplaint(e, id, query)
    update(next)
    setQuery('')
    select(next.complaints.at(-1)!)
  }
  const name = c ? scope(c, ui) : L('New encounter', 'حالة جديدة')[ui]
  const actions = { ui: t.ui, patient: t.patient, report: t.report }
  const nav = (
    <>
      <div className="patient">
        <span className="avatar">
          <UserRound />
        </span>
        <strong>{name}</strong>
      </div>
      <div className="progress">
        <div className="between">
          <b>{t.coverage[ui]}</b>
          <span dir="ltr">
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
            n =
              p === 'chief'
                ? e.complaints.length
                : items.length - v.gaps.filter((q) => q.section === p).length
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
                {n}/{p === 'chief' ? Math.max(1, e.complaints.length) : items.length}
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
    <button
      aria-current={key === tab ? 'page' : undefined}
      aria-label={key === 'review' ? t.review[ui] + ' · ' + t.missing[ui] + ' ' + gaps : undefined}
      key={key}
      onClick={() => go(key as Tab)}
    >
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
        {!!suggestions.length && (
          <p className="eyebrow">{L('Suggested next', 'الأسئلة المقترحة')[ui]}</p>
        )}
        <div aria-live="polite">
          {!c && (
            <button className="row" onClick={() => go('interview', 'chief')}>
              <span className="step">1</span>
              {t.start[ui]}
              <ChevronRight className="forward" />
            </button>
          )}
          {suggestions.slice(0, c ? 3 : 2).map(({ q, c: episode, id, view }, i) => (
            <button className="row" key={id} onClick={() => jump(q, episode)}>
              <span className="step">{i + (c ? 1 : 2)}</span>
              <span>
                {q.label[ui]}
                {c && (
                  <small>
                    {ranks[view.rank(q)][ui]} · {episode ? scope(episode, ui) : sections[q.section][ui]}
                  </small>
                )}
              </span>
              <ChevronRight className="forward" />
            </button>
          ))}
        </div>
        {tab !== 'review' && (
          <button className="link spaced" onClick={() => reviewAt('clarify')}>
            {t.missing[ui]} ({gaps}) <ArrowRight className="forward" />
          </button>
        )}
      </section>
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
      <p className="disclaimer">{t.incomplete[ui]}</p>
    </>
  )
  const viewProps = { all, ui, jump, scope }
  const question = (q: Question) => (
    <QuestionCard
      key={address(q, c)}
      q={q}
      relatedMap={
        relatedMapQuestion && {
          question: relatedMapQuestion,
          answer: v.read(relatedMapQuestion.key),
          open: () => jump(relatedMapQuestion),
        }
      }
      drafts={drafts}
      accounts={v.accounts(q)}
      current={v.raw(q)}
      historySource={all.shared.read('informant')}
      symptom={
        c && pathsFor(c).find((p) => applies(q, p) && (!q.relevantTo || q.relevantTo.includes(p)))
      }
      resolve={(id) => update(resolve(e, c, q, id))}
      languages={languages}
      save={(input, source, id, partial) => {
        const next = record(e, c, q.key, input, source, id)
        update(next)
        if (q.field.type === 'number') {
          const account = next.facts[address(q, c)].entries.find(
            (a) => a.source === source && (a.id === id || a.revision === next.revision),
          )
          if (account) setDrafts((prev) => ({ ...prev, [account.id]: partial ?? '' }))
        }
      }}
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
            <img src={pulse} alt="" />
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
        <WarningStrip ui={ui} all={all} scope={scope} review={() => reviewAt('safety')} />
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
            <h1 id="heading" tabIndex={-1}>
              {tab === 'interview' ? title(page)[ui] : t[tab][ui]}
            </h1>
            <small className="case mobile">
              <span className="sr-only">{t.coverage[ui]}</span>
              <bdi>
                {done}/{total}
              </bdi>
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
              className="link return"
              onClick={() => {
                setActive(back.id)
                // Editing a parent can remove the entire witness or recovery section.
                const prior = all.episodes.find(({ c }) => c.id === back.id)
                const removed =
                  prior &&
                  back.page !== 'chief' &&
                  !prior.view.visible.some((q) => q.section === back.page)
                const target = removed ? sectionFor(prior.c.symptom) : back.page
                remember(target, prior?.c, removed ? undefined : back.key)
                setPage(target)
                setTab(back.tab)
                setBack(undefined)
                setDestination({ y: removed ? 0 : back.y })
              }}
            >
              <ArrowLeft className="forward" />
              {L('Return', 'رجوع')[ui]} ·{' '}
              {back.tab === 'interview' ? title(back.page)[ui] : t[back.tab][ui]}
            </button>
          )}
          {c && tab === 'interview' && (
            <Switcher
              scope={scope}
              e={e}
              c={c}
              ui={ui}
              select={select}
              add={() => go('interview', 'chief')}
            />
          )}
          {extension && extension.revision === e.revision && c?.id === extension.previous.id && (
            <button
              className="link undoExtension"
              onClick={() => {
                const original = extension.previous
                update({
                  ...e,
                  revision: e.revision + 1,
                  complaints: e.complaints.map((x) => (x === c ? original : x)),
                })
                setExtension(undefined)
                go('interview', 'chief', undefined, original)
              }}
            >
              {L('Undo adding to this episode', 'تراجع عن الإضافة إلى هذه النوبة')[ui]}
            </button>
          )}
          {c?.symptom === 'other' && <p className="hint">{t.unsupported[ui]}</p>}
          {tab === 'presentation' && c && (
            <small className="subtitle">
              {t.episodes[ui]} · {e.complaints.length}
            </small>
          )}
          {tab === 'review' && c && (
            <div className="between reviewLinks">
              <small>
                {t.episodes[ui]} · {e.complaints.length}
              </small>
              <button className="link" onClick={() => reviewAt('clarify')}>
                {t.missing[ui]} ({gaps}) <ArrowRight className="forward" />
              </button>
            </div>
          )}
          {tab === 'interview' && hasSafety && !all.alertCount && (
            <button className="safetyLink" onClick={() => reviewAt('safety')}>
              <ShieldAlert />
              {t.safety[ui]} · {all.safety.length} {L('unassessed', 'غير محسومة')[ui]}
              <ChevronRight className="forward" />
            </button>
          )}
          <div className="stack">
            {tab === 'interview' ? (
              <>
                {page === 'chief' && (
                  <>
                    {!c && (
                      <>
                        <p className="subtitle">
                          {
                            L(
                              'Start an anonymous adult history. Select a pathway to tailor the interview.',
                              'ابدأ بأخذ التاريخ المرضي لشخص بالغ دون تسجيل بيانات تعريفية. اختر مسارًا لتخصيص المقابلة.',
                            )[ui]
                          }
                        </p>
                        <small className="mobile privacy">{t.loss[ui]}</small>
                      </>
                    )}
                    <Chief
                      ui={ui}
                      query={query}
                      setQuery={setQuery}
                      choose={choose}
                      episode={c}
                      scope={scope}
                      extend={extend}
                    />
                    {c && (
                      <Episodes
                        key={c.id}
                        scope={scope}
                        c={c}
                        e={e}
                        ui={ui}
                        select={select}
                        change={(next, episode, review) => {
                          update(next)
                          setActive(episode.id)
                          if (review) go('review', 'chief')
                          else if (episode.id !== c.id) select(episode)
                        }}
                      />
                    )}
                  </>
                )}
                {focused && (
                  <>
                    <QuestionIndex
                      ui={ui}
                      group={group}
                      current={focused}
                      view={v}
                      pick={(q) => {
                        if (
                          !back ||
                          (back.tab === 'interview' && back.page === page && back.key === q.key)
                        )
                          bookmark()
                        remember(page, c, q.key)
                      }}
                    />
                    {question(focused)}
                    <div className="between steps">
                      <button className="option" onClick={() => step(-1)}>
                        <ArrowLeft className="forward" />
                        {L('Back', 'السابق')[ui]}
                      </button>
                      <span>
                        <span className="sr-only">{L('Question position', 'موضع السؤال')[ui]}</span>
                        <bdi dir="ltr">
                          {index + 1} / {group.length}
                        </bdi>
                      </span>
                      <button className="primary" onClick={() => step(1)}>
                        {remaining ? L('Next', 'التالي')[ui] : nextSection ? t.next[ui] : t.review[ui]}
                        <ArrowRight className="forward" />
                      </button>
                    </div>
                  </>
                )}
                <nav
                  className="between controls"
                  aria-label={L('Adjacent sections', 'الأقسام المجاورة')[ui]}
                >
                  {previous ? (
                    <button className="link" onClick={() => go('interview', previous)}>
                      <ChevronsLeft className="forward" />
                      {title(previous)[ui]}
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    className="link nextSection"
                    onClick={() => (forward ? go('interview', forward) : go('review'))}
                  >
                    {forward ? title(forward)[ui] : t.review[ui]}
                    <ChevronsRight className="forward" />
                  </button>
                </nav>
              </>
            ) : (
              <>
                {notChosen}
                {c && tab === 'presentation' && <Timeline {...viewProps} e={e} update={update} />}
                {tab === 'presentation' && (
                  <Report
                    {...viewProps}
                    lines={lines}
                    lang={report}
                    format={format}
                    choose={setFormat}
                    clinical={clinical}
                    setClinical={setClinical}
                    edits={edits}
                    changeEdit={(key, value) =>
                      setEdits((prev) => {
                        const next = { ...prev }
                        if (value) next[key] = value
                        else delete next[key]
                        return next
                      })
                    }
                  />
                )}
                {hasSafety && (
                  <Warnings {...viewProps} e={e} mark={(id) => update(acknowledge(e, id))} />
                )}
                <Gaps {...viewProps} />
              </>
            )}
          </div>
          {import.meta.env.DEV && (
            <details className="mt-6">
              <summary>Rule inspector</summary>
              <pre className="whitespace-pre-wrap text-xs">
                {JSON.stringify(
                  {
                    active: v.visible.flatMap((q) => q.gate?.id ?? []),
                    warnings: all.warnings.map((w) => w.rule.id),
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
                        dir={direction(code)}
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
                {all.items
                  .filter(({ q }) =>
                    [...Object.values(q.label), ...Object.values(q.prompt)]
                      .join(' ')
                      .toLowerCase()
                      .includes(filter.trim().toLowerCase()),
                  )
                  .map(({ q, c: episode, id }) => (
                    <button className="row" key={id} onClick={() => jump(q, episode)}>
                      {q.label[ui]} · {scope(episode, ui)}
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
