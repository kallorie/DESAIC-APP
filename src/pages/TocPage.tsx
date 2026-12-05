import { Link } from 'react-router'
import ProgressBar from '../components/ProgressBar'
import { chaptersForSyllabus, SYLLABUS } from '../content/registry'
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
              <span className="muted small">
                {areaChapters.length} {areaChapters.length === 1 ? 'Kapitel' : 'Kapitel'}
              </span>
              {areaChapters.length > 0 && <ProgressBar value={areaProgress} />}
            </summary>
            <ul className="toc-topics">
              {area.children?.map((topic) => {
                const list = chaptersForSyllabus(topic.id)
                return (
                  <li key={topic.id} className={list.length ? '' : 'empty'}>
                    <span className="toc-topic">{topic.title}</span>
                    {list.length === 0 ? (
                      <span className="muted small">noch kein Inhalt</span>
                    ) : (
                      <ul>
                        {list.map((c) => (
                          <li key={c.id}>
                            <Link to={`/kapitel/${c.id}`}>{c.title}</Link>
                            <ProgressBar value={chapterProgress(read, c.id)} />
                          </li>
                        ))}
                      </ul>
                    )}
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
