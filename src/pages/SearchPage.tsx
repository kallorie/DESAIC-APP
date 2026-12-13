import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { chapterById } from '../content/registry'
import { excerpt, search, type SearchHit } from '../search'

const KIND = { section: 'Text', question: 'Frage', card: 'Karte' }

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState(params.get('q') ?? '')
  const [hits, setHits] = useState<SearchHit[]>([])

  useEffect(() => {
    const t = window.setTimeout(() => {
      search(q).then(setHits)
      setParams(q ? { q } : {}, { replace: true })
    }, 150)
    return () => window.clearTimeout(t)
  }, [q, setParams])

  return (
    <div className="page">
      <h1>Suche</h1>
      <input
        className="search-input"
        type="search"
        autoFocus
        placeholder="z. B. Bohr-Effekt, P50, Shunt …"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Suchbegriff"
      />
      {q.trim().length >= 2 && <p className="muted small">{hits.length} Treffer</p>}
      <ul className="hits">
        {hits.map((h) => {
          const to =
            h.kind === 'section'
              ? `/kapitel/${h.chapterId}?s=${h.sectionId}`
              : h.kind === 'question'
                ? `/fragen?k=${h.chapterId}&id=${encodeURIComponent(h.id.slice(2))}`
                : `/karten?k=${h.chapterId}&id=${encodeURIComponent(h.id.slice(2))}`
          return (
            <li key={h.id}>
              <Link to={to} className="card card-link">
                <span className="eyebrow">
                  {KIND[h.kind]} · {chapterById.get(h.chapterId)?.title}
                </span>
                <strong>{h.title}</strong>
                <span className="muted small">{excerpt(h.text, q)}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
