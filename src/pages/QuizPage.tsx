import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import QuestionView from '../components/QuestionView'
import { chapterById, chapters, loadQuestions, type WithChapter } from '../content/registry'
import type { Question } from '../content/types'
import { latestAttempts, recordAttempt } from '../db/progress'
import { useAsync } from '../hooks'

type Filter = 'alle' | 'neu' | 'falsch'

function shuffle<T>(arr: T[]) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function QuizPage() {
  const [params, setParams] = useSearchParams()
  const chapterId = params.get('k') ?? ''
  const singleId = params.get('id')
  const { data: all } = useAsync(() => loadQuestions(), [])
  const [filter, setFilter] = useState<Filter>('alle')
  const [ownSession, setSession] = useState<WithChapter<Question>[] | null>(null)
  const [pos, setPos] = useState(0)
  const [scores, setScores] = useState<number[]>([])
  const [answered, setAnswered] = useState(false)

  // Aus der Suche: genau diese Frage zeigen.
  const single = singleId ? all?.find((q) => q.uid === singleId) : undefined
  const session = ownSession ?? (single ? [single] : null)

  function leave() {
    setSession(null)
    if (singleId) setParams(chapterId ? { k: chapterId } : {}, { replace: true })
  }

  const scoped = useMemo(() => (all ?? []).filter((q) => !chapterId || q.chapterId === chapterId), [all, chapterId])

  async function start() {
    const latest = await latestAttempts()
    const pool = scoped.filter((q) => {
      const a = latest.get(q.uid)
      if (filter === 'neu') return !a
      if (filter === 'falsch') return !!a && a.score < 1
      return true
    })
    setSession(shuffle(pool))
    setPos(0)
    setScores([])
    setAnswered(false)
  }

  if (session) {
    if (session.length === 0)
      return (
        <div className="page">
          <p>Keine passenden Fragen gefunden.</p>
          <button className="btn" onClick={leave}>Zurück</button>
        </div>
      )
    if (pos >= session.length) {
      const avg = scores.reduce((s, x) => s + x, 0) / scores.length
      return (
        <div className="page">
          <h1>Ergebnis</h1>
          <p className="stat-num">{Math.round(avg * 100)} %</p>
          <p className="muted">
            {session.length} Fragen, davon {scores.filter((s) => s === 1).length} vollständig richtig.
          </p>
          <div className="row">
            <button className="btn" onClick={() => { setFilter('falsch'); leave() }}>Fehler wiederholen</button>
            <button className="btn secondary" onClick={leave}>Neue Runde</button>
          </div>
        </div>
      )
    }
    const q = session[pos]
    return (
      <div className="page">
        <div className="quiz-head">
          <span className="muted small">
            Frage {pos + 1} von {session.length} · <Link to={`/kapitel/${q.chapterId}`}>{chapterById.get(q.chapterId)?.title}</Link>
          </span>
          <button className="btn small secondary" onClick={leave}>Beenden</button>
        </div>
        <QuestionView
          key={q.uid}
          q={q}
          onAnswered={(score) => {
            setScores((s) => [...s, score])
            setAnswered(true)
            recordAttempt(q.uid, q.chapterId, score)
          }}
        />
        {answered && (
          <button className="btn next" onClick={() => { setPos((p) => p + 1); setAnswered(false); window.scrollTo(0, 0) }}>
            {pos + 1 < session.length ? 'Nächste Frage' : 'Zum Ergebnis'}
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="page">
      <h1>Prüfungsfragen</h1>
      <p className="muted">
        Im Format der EDAIC Part I: Multiple True/False (MTF) und Single Best Answer (Type A). Jede MTF-Aussage zählt einzeln.
      </p>
      <div className="card form">
        <label>
          Umfang
          <select value={chapterId} onChange={(e) => setParams(e.target.value ? { k: e.target.value } : {})}>
            <option value="">Alle Kapitel</option>
            {chapters.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </label>
        <fieldset className="segmented">
          <legend>Auswahl</legend>
          {(['alle', 'neu', 'falsch'] as Filter[]).map((f) => (
            <label key={f} className={filter === f ? 'on' : ''}>
              <input type="radio" name="filter" checked={filter === f} onChange={() => setFilter(f)} />
              {f === 'alle' ? 'Alle' : f === 'neu' ? 'Unbeantwortete' : 'Zuletzt falsch'}
            </label>
          ))}
        </fieldset>
        <button className="btn" onClick={start} disabled={!all}>
          {all ? `Starten (${scoped.length} Fragen im Umfang)` : 'Lade …'}
        </button>
      </div>
    </div>
  )
}
