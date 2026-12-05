import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router'
import ProgressBar from '../components/ProgressBar'
import { chapterById, chapters, loadCards } from '../content/registry'
import { db } from '../db/db'
import { chapterProgress, useAsync, useReadSections } from '../hooks'

export default function HomePage() {
  const read = useReadSections()
  const lastVisit = useLiveQuery(() => db.visits.orderBy('visitedAt').last(), [])
  const cards = useAsync(() => loadCards())
  const cardStates = useLiveQuery(() => db.cards.toArray(), [])
  const attempts = useLiveQuery(() => db.attempts.toArray(), [])

  const totalSections = chapters.reduce((n, c) => n + c.sections.length, 0)
  const readSections = chapters.reduce((n, c) => n + c.sections.filter((s) => read?.get(c.id)?.has(s.id)).length, 0)

  const now = Date.now()
  const seen = new Set(cardStates?.map((c) => c.id))
  const dueCount = (cardStates?.filter((c) => c.due <= now).length ?? 0)
  const newCount = cards.data?.filter((c) => !seen.has(c.uid)).length ?? 0

  const answered = new Set(attempts?.map((a) => a.questionUid)).size
  const avg = attempts?.length ? attempts.reduce((s, a) => s + a.score, 0) / attempts.length : 0

  const last = lastVisit ? chapterById.get(lastVisit.id) : undefined

  return (
    <div className="page">
      <section className="hero">
        <h1>Anästhesiologie und Intensivmedizin</h1>
        <p>Systematische Vorbereitung auf das EDAIC Part I, gegliedert nach dem Lernzielkatalog der ESAIC.</p>

        {last && (
          <Link className="continue" to={`/kapitel/${last.id}${lastVisit?.lastSectionId ? `?s=${lastVisit.lastSectionId}` : ''}`}>
            <span className="eyebrow">Weiterlesen</span>
            <strong>{last.title}</strong>
            <ProgressBar value={chapterProgress(read, last.id)} />
          </Link>
        )}
      </section>

      <div className="stats">
        <Link to="/karten" className="card card-link stat">
          <span className="stat-num">{dueCount}</span>
          <span>Karten fällig</span>
          <span className="muted small">{newCount} neu</span>
        </Link>
        <Link to="/fragen" className="card card-link stat">
          <span className="stat-num">{answered}</span>
          <span>Fragen beantwortet</span>
          <span className="muted small">{attempts?.length ? `Ø ${Math.round(avg * 100)} % richtig` : 'noch keine'}</span>
        </Link>
        <Link to="/inhalt" className="card card-link stat">
          <span className="stat-num">{totalSections ? Math.round((readSections / totalSections) * 100) : 0} %</span>
          <span>Inhalt gelesen</span>
          <span className="muted small">
            {readSections} von {totalSections} Abschnitten
          </span>
        </Link>
      </div>

      <h2>Kapitel</h2>
      <ul className="chapter-list">
        {chapters.map((c) => (
          <li key={c.id}>
            <Link to={`/kapitel/${c.id}`} className="card card-link">
              <strong>{c.title}</strong>
              <span className="muted small">{c.summary}</span>
              <ProgressBar value={chapterProgress(read, c.id)} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
