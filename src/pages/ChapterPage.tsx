import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useRef, useState, type ComponentType } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { IconCheck } from '../components/Icons'
import { ChapterContext, mdxComponents } from '../components/mdx'
import DepthControl from '../components/DepthControl'
import { DepthContext, setChapterDepth, useChapterDepth } from '../depth'
import ProgressBar from '../components/ProgressBar'
import { chapterById, loadChapterContent } from '../content/registry'
import { db } from '../db/db'
import { recordVisit } from '../db/progress'
import { SOURCES } from '../../content/sources'

export default function ChapterPage() {
  const { id = '' } = useParams()
  const [params] = useSearchParams()
  const chapter = chapterById.get(id)
  const [Content, setContent] = useState<ComponentType<{ components?: object }> | null>(null)
  const [error, setError] = useState<string>()
  const [activeSection, setActiveSection] = useState<string>()
  const articleRef = useRef<HTMLElement>(null)

  const { depth, own } = useChapterDepth(id)
  const readRows = useLiveQuery(() => db.sections.where('chapterId').equals(id).toArray(), [id])
  const readSet = new Set(readRows?.filter((r) => r.read).map((r) => r.sectionId))

  useEffect(() => {
    setContent(null)
    loadChapterContent(id).then((C) => setContent(() => C), (e: Error) => setError(e.message))
    recordVisit(id)
  }, [id])

  // Jump to the requested section once the content is rendered.
  const target = params.get('s')
  useEffect(() => {
    if (!Content) return
    if (target) document.getElementById(target)?.scrollIntoView({ block: 'start' })
    else window.scrollTo(0, 0)
  }, [Content, target])

  // Mark the section currently in view in the outline. Die Überschrift gilt als
  // erreicht, sobald sie den oberen Rand des Lesebereichs passiert hat; aktiv ist
  // damit die letzte passierte Überschrift.
  useEffect(() => {
    if (!Content || !articleRef.current) return
    const article = articleRef.current
    let frame = 0
    const update = () => {
      frame = 0
      const headings = Array.from(article.querySelectorAll<HTMLElement>('h2[data-section]'))
      if (!headings.length) return
      const bar = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--topbar-h')) || 0
      const line = bar + 24
      let current = headings[0].id
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= line) current = h.id
        else break
      }
      // Am Ende der Seite den letzten Abschnitt markieren, auch wenn seine
      // Überschrift die Linie nicht mehr erreicht.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = headings[headings.length - 1].id
      }
      setActiveSection(current)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [Content, depth])

  // Remember the section currently being read, to resume later.
  useEffect(() => {
    if (!Content || !articleRef.current) return
    const headings = Array.from(articleRef.current.querySelectorAll<HTMLElement>('h2[data-section]'))
    let timer: number | undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target.id)
        if (visible.length) {
          window.clearTimeout(timer)
          timer = window.setTimeout(() => recordVisit(id, visible[0]), 800)
        }
      },
      { rootMargin: '0px 0px -60% 0px' },
    )
    headings.forEach((h) => observer.observe(h))
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [Content, id])

  if (!chapter) return <p className="page">Kapitel nicht gefunden.</p>
  const progress = chapter.sections.length ? chapter.sections.filter((s) => readSet.has(s.id)).length / chapter.sections.length : 0

  return (
    <div className="page chapter">
      <nav className="crumbs">
        <Link to="/inhalt">Inhalt</Link> / <span>{chapter.title}</span>
      </nav>
      <header className="chapter-head">
        <h1>{chapter.title}</h1>
        <p className="muted">
          {chapter.summary} · ca. {chapter.minutes} min lesen, dazu {chapter.practiceMinutes} min für Fragen und Karten
        </p>
        <ProgressBar value={progress} />
        <DepthControl
          value={depth}
          own={own}
          onChange={(d) => void setChapterDepth(id, d)}
          onReset={() => void setChapterDepth(id, undefined)}
        />
      </header>

      <div className="chapter-grid">
      <div>
      <details className="mini-toc">
        <summary>Abschnitte ({chapter.sections.filter((s) => readSet.has(s.id)).length}/{chapter.sections.length} gelesen)</summary>
        <ol>
          {chapter.sections.map((s) => (
            <li key={s.id} className={[readSet.has(s.id) ? 'is-read' : '', s.id === activeSection ? 'is-active' : ''].filter(Boolean).join(' ')}>
              <a
                href={`#/kapitel/${id}?s=${s.id}`}
                aria-current={s.id === activeSection ? 'true' : undefined}
                onClick={(e) => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }) }}
              >
                {s.title}
              </a>
              {readSet.has(s.id) && <IconCheck />}
            </li>
          ))}
        </ol>
      </details>

      <article ref={articleRef} className="prose">
        <ChapterContext.Provider value={id}>
          <DepthContext.Provider value={depth}>
          {error && <p>Fehler beim Laden: {error}</p>}
          {Content ? <Content components={mdxComponents} /> : !error && <p className="muted">Lade …</p>}
          </DepthContext.Provider>
        </ChapterContext.Provider>
      </article>

      </div>

      <aside className="chapter-aside">
        <h2>Abschnitte</h2>
        <ol>
          {chapter.sections.map((s) => (
            <li key={s.id} className={[readSet.has(s.id) ? 'is-read' : '', s.id === activeSection ? 'is-active' : ''].filter(Boolean).join(' ')}>
              <a
                href={`#/kapitel/${id}?s=${s.id}`}
                aria-current={s.id === activeSection ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                {s.title}
              </a>
            </li>
          ))}
        </ol>
      </aside>
      </div>

      <section className="chapter-footer card">
        <h2>Gelerntes festigen</h2>
        <div className="row">
          <Link className="btn" to={`/fragen?k=${id}`}>Prüfungsfragen zu diesem Kapitel</Link>
          <Link className="btn secondary" to={`/karten?k=${id}`}>Karteikarten zu diesem Kapitel</Link>
        </div>
        <p className="muted small">
          Quellen:{' '}
          {chapter.sources.map((s, i) => (
            <span key={i}>
              {i > 0 && '; '}
              {SOURCES[s.book]?.short ?? s.book},{' '}
              {s.url ? (
                <a href={s.url} target="_blank" rel="noreferrer noopener">
                  {s.chapter}
                </a>
              ) : (
                s.chapter
              )}
              {s.pages && `, S. ${s.pages}`}
            </span>
          ))}
          . Inhalte in eigenen Worten zusammengefasst.
        </p>
      </section>
    </div>
  )
}
