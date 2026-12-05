import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Rating, type Grade } from 'ts-fsrs'
import { chapterById, chapters, loadCards, type WithChapter } from '../content/registry'
import type { Flashcard } from '../content/types'
import { db } from '../db/db'
import { formatInterval, previewIntervals, reviewCard } from '../db/progress'
import { useAsync } from '../hooks'

const NEW_PER_SESSION = 20

const GRADES: { grade: Grade; label: string; cls: string }[] = [
  { grade: Rating.Again, label: 'Nochmal', cls: 'again' },
  { grade: Rating.Hard, label: 'Schwer', cls: 'hard' },
  { grade: Rating.Good, label: 'Gut', cls: 'good' },
  { grade: Rating.Easy, label: 'Leicht', cls: 'easy' },
]

export default function CardsPage() {
  const [params, setParams] = useSearchParams()
  const chapterId = params.get('k') ?? ''
  const { data: all } = useAsync(() => loadCards(), [])
  const states = useLiveQuery(() => db.cards.toArray(), [])
  const [queue, setQueue] = useState<WithChapter<Flashcard>[] | null>(null)
  const [flipped, setFlipped] = useState(false)
  const [done, setDone] = useState(0)

  const stateById = new Map(states?.map((s) => [s.id, s]))
  const scoped = (all ?? []).filter((c) => !chapterId || c.chapterId === chapterId)
  const now = Date.now()
  const due = scoped.filter((c) => stateById.has(c.uid) && stateById.get(c.uid)!.due <= now)
  const fresh = scoped.filter((c) => !stateById.has(c.uid))

  function start() {
    const dueSorted = [...due].sort((a, b) => stateById.get(a.uid)!.due - stateById.get(b.uid)!.due)
    setQueue([...dueSorted, ...fresh.slice(0, NEW_PER_SESSION)])
    setFlipped(false)
    setDone(0)
  }

  async function rate(card: WithChapter<Flashcard>, grade: Grade) {
    const next = await reviewCard(card.uid, card.chapterId, grade)
    setQueue((q) => {
      if (!q) return q
      const rest = q.slice(1)
      // Short-term relearning: if the card is due again within 20 minutes, keep it in this session.
      if (next.due.getTime() - Date.now() < 20 * 60 * 1000) rest.splice(Math.min(rest.length, 3), 0, card)
      return rest
    })
    setDone((d) => d + 1)
    setFlipped(false)
  }

  if (queue) {
    const card = queue[0]
    if (!card)
      return (
        <div className="page">
          <h1>Geschafft</h1>
          <p>{done} Wiederholungen in dieser Runde. Die nächsten Karten werden automatisch fällig.</p>
          <button className="btn" onClick={() => setQueue(null)}>Zurück</button>
        </div>
      )
    const preview = previewIntervals(stateById.get(card.uid))
    return (
      <div className="page">
        <div className="quiz-head">
          <span className="muted small">
            Noch {queue.length} · <Link to={`/kapitel/${card.chapterId}`}>{chapterById.get(card.chapterId)?.title}</Link>
          </span>
          <button className="btn small secondary" onClick={() => setQueue(null)}>Beenden</button>
        </div>
        <div className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => !flipped && setFlipped(true)}>
          <div className="fc-front">{card.front}</div>
          {flipped ? <div className="fc-back">{card.back}</div> : <div className="muted small fc-hint">Tippen, um die Antwort zu zeigen</div>}
        </div>
        {flipped && (
          <div className="grades">
            {GRADES.map((g) => (
              <button key={g.grade} className={`grade ${g.cls}`} onClick={() => rate(card, g.grade)}>
                <span>{g.label}</span>
                <span className="small">{formatInterval(preview[g.grade])}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="page">
      <h1>Karteikarten</h1>
      <p className="muted">
        Wiederholung in wachsenden Abständen (FSRS). Bewerte ehrlich, wie gut du die Antwort wusstest: Der Algorithmus legt danach fest, wann die
        Karte wiederkommt.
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
        <p>
          <strong>{due.length}</strong> fällig · <strong>{fresh.length}</strong> neu (max. {NEW_PER_SESSION} pro Runde)
        </p>
        <button className="btn" disabled={!all || due.length + fresh.length === 0} onClick={start}>
          {due.length + fresh.length === 0 ? 'Heute nichts fällig' : 'Lernen starten'}
        </button>
      </div>
    </div>
  )
}
