import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Clinical Frailty Scale (Rockwood, Version 2.0) als anklickbare Stufenleiter.
 * Die Skala selbst ist urheberrechtlich geschützt (© Dalhousie University, Halifax).
 * Die Stufenbeschreibungen hier sind eigene deutsche Zusammenfassungen, nicht die
 * offizielle Übersetzung; die Abbildung nennt die Rechteinhaberin als Quelle.
 */

const LEVELS: [string, string][] = [
  ['Sehr fit', 'robust, aktiv, energiegeladen; treibt regelmäßig Sport, gehört zu den Fittesten der Altersgruppe'],
  ['Fit', 'keine aktiven Krankheitssymptome, aber weniger fit als Stufe 1; gelegentlich körperlich aktiv'],
  ['Gut zurechtkommend', 'Erkrankungen gut kontrolliert, über Gehen hinaus nicht regelmäßig aktiv'],
  ['Sehr leicht gebrechlich', 'nicht auf Hilfe angewiesen, aber Symptome schränken Aktivitäten ein; wirkt verlangsamt, tagsüber müde'],
  ['Leicht gebrechlich', 'braucht Hilfe bei anspruchsvollen Alltagsaktivitäten (Finanzen, Transport, schwere Hausarbeit, Medikamente)'],
  ['Mittelgradig gebrechlich', 'braucht Hilfe bei allen Aktivitäten außer Haus und im Haushalt, Probleme mit Treppen, Hilfe beim Baden'],
  ['Schwer gebrechlich', 'vollständig auf Hilfe bei der Körperpflege angewiesen, aber stabil; Sterberisiko in 6 Monaten nicht hoch'],
  ['Sehr schwer gebrechlich', 'vollständig abhängig, nähert sich dem Lebensende; erholt sich typischerweise nicht von leichten Erkrankungen'],
  ['Terminal erkrankt', 'Lebenserwartung unter 6 Monaten, ohne sonst ausgeprägte Gebrechlichkeit'],
]

const SHORT = ['sehr fit', 'fit', 'stabil', 'sehr leicht', 'leicht', 'mittel', 'schwer', 'sehr schwer', 'terminal']

const W = 640
const H = 250
const X0 = 30
const STEP = 64
const BASE = 210

export default function GerFrailtyScale(props: FigureProps) {
  const [sel, setSel] = useState(5)
  return (
    <Figure title="Clinical Frailty Scale" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Clinical Frailty Scale, Stufe ${sel}: ${LEVELS[sel - 1][0]}`}>
        {LEVELS.map((_, i) => {
          const lvl = i + 1
          const h = 30 + i * 18
          const x = X0 + i * STEP
          const frail = lvl >= 5
          const active = lvl === sel
          return (
            <g key={lvl} onClick={() => setSel(lvl)} style={{ cursor: 'pointer' }}>
              <rect
                x={x}
                y={BASE - h}
                width={STEP - 8}
                height={h}
                fill={frail ? 'var(--fig-art)' : 'var(--fig-ven)'}
                opacity={active ? 0.95 : 0.35}
                stroke={active ? 'var(--fig-line)' : 'none'}
                strokeWidth={2}
              />
              <text x={x + (STEP - 8) / 2} y={BASE - h + 20} textAnchor="middle" className="fig-label" style={{ fill: active ? 'var(--surface)' : 'var(--text)' }}>
                {lvl}
              </text>
              <text x={x + (STEP - 8) / 2} y={BASE + 16} textAnchor="middle" className="fig-note">
                {SHORT[i]}
              </text>
            </g>
          )
        })}
        <line x1={X0 + 4 * STEP - 4} x2={X0 + 4 * STEP - 4} y1={20} y2={BASE} className="fig-dash" />
        <text x={X0 + 4 * STEP + 4} y={22} className="fig-note">
          ab Stufe 5: gebrechlich (frail)
        </text>
        <text x={X0} y={22} className="fig-note">
          zunehmende Abhängigkeit →
        </text>
      </svg>
      <div className="controls">
        <p className="small">
          <strong>
            Stufe {sel}: {LEVELS[sel - 1][0]}.
          </strong>{' '}
          {LEVELS[sel - 1][1]}.
        </p>
        <p className="muted small">Eingestuft wird der Zustand etwa zwei Wochen vor der akuten Erkrankung oder Aufnahme.</p>
      </div>
    </Figure>
  )
}
