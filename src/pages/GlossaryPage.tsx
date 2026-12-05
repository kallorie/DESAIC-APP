import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { GLOSSARY } from '../../content/glossary'
import { chapterById } from '../content/registry'
import { normalize } from '../search'

export default function GlossaryPage() {
  const [q, setQ] = useState('')

  const groups = useMemo(() => {
    const needle = normalize(q.trim())
    const matching = GLOSSARY.filter(
      (e) => !needle || normalize(`${e.term} ${(e.aliases ?? []).join(' ')} ${e.short}`).includes(needle),
    ).sort((a, b) => a.term.localeCompare(b.term, 'de'))
    const byLetter = new Map<string, typeof matching>()
    for (const entry of matching) {
      const letter = entry.term[0].toUpperCase()
      if (!byLetter.has(letter)) byLetter.set(letter, [])
      byLetter.get(letter)!.push(entry)
    }
    return [...byLetter.entries()]
  }, [q])

  return (
    <div className="page">
      <h1>Fachbegriffe</h1>
      <p className="muted">
        Jeder Begriff führt zu dem Abschnitt, der ihn erklärt. Im Kapiteltext sind dieselben Begriffe gestrichelt unterstrichen und
        direkt anklickbar.
      </p>
      <input
        className="search-input"
        type="search"
        placeholder="Begriff suchen"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Begriff suchen"
      />
      {groups.length === 0 && <p className="muted">Kein Begriff gefunden.</p>}
      {groups.map(([letter, entries]) => (
        <section key={letter}>
          <h2>{letter}</h2>
          <ul className="glossary">
            {entries.map((e) => (
              <li key={e.term}>
                <Link to={`/kapitel/${e.chapter}?s=${e.section}`}>{e.term}</Link>
                <span className="muted small"> {e.short}</span>
                <span className="muted small glossary-src">{chapterById.get(e.chapter)?.title}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
