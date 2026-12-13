import { Link } from 'react-router'
import ProgressBar from '../components/ProgressBar'
import { chaptersForSyllabus, SYLLABUS } from '../content/registry'
import type { Chapter } from '../content/types'
import { chapterProgress, useReadSections } from '../hooks'

export default function TocPage() {
  const read = useReadSections()
  return (
    <div className="page">
      <h1>Inhalt</h1>
      <p className="muted">
        Gegliedert nach dem EDAIC Part I: Paper A (Grundlagen) und Paper B (Klinik). Einzelne Fachbegriffe sind im{' '}
        <Link to="/begriffe">Verzeichnis der Fachbegriffe</Link> aufgeführt.
      </p>
      <div className="toc-grid">
        {SYLLABUS.map((area) => {
          const areaChapters = chaptersForSyllabus(area.id)
          const areaProgress = areaChapters.length
            ? areaChapters.reduce((s, c) => s + chapterProgress(read, c.id), 0) / areaChapters.length
            : 0
          return (
            <details key={area.id} className="toc-area" open={areaChapters.length > 0}>
              <summary>
                <span className="toc-title">
                  {area.title} {area.paper && <span className="badge">Paper {area.paper}</span>}
                </span>
                <span className="muted small">{areaChapters.length} Kapitel</span>
                {areaChapters.length > 0 && <ProgressBar value={areaProgress} />}
              </summary>
              <ul className="toc-topics">
                {area.children?.map((topic) => {
                  const list = chaptersForSyllabus(topic.id)
                  return (
                    <li key={topic.id} className={list.length ? '' : 'empty'}>
                      {list.length !== 1 && <span className="toc-topic">{topic.title}</span>}
                      {list.length === 0 && <span className="muted small">noch kein Inhalt</span>}
                      {list.map((c) => (
                        <ChapterEntry key={c.id} c={c} read={read} />
                      ))}
                    </li>
                  )
                })}
              </ul>
            </details>
          )
        })}
      </div>
    </div>
  )
}

type Read = ReturnType<typeof useReadSections>

/** Kapitel als einklappbarer Eintrag: Titel mit Fortschritt, darunter die Abschnitte als Sprungziele. */
function ChapterEntry({ c, read }: { c: Chapter; read: Read }) {
  const done = read?.get(c.id)
  return (
    <details className="toc-chapter">
      <summary>
        <span className="toc-chapter-title">{c.title}</span>
        <span className="muted small">{c.sections.length} Abschnitte</span>
        <ProgressBar value={chapterProgress(read, c.id)} />
      </summary>
      <ul className="toc-sections">
        {c.sections.map((s) => (
          <li key={s.id} className={done?.has(s.id) ? 'read' : ''}>
            <Link to={`/kapitel/${c.id}?s=${s.id}`}>{s.title}</Link>
          </li>
        ))}
      </ul>
    </details>
  )
}
