import Figure, { type FigureProps } from '../../components/Figure'
import { MAPLESON } from './models/narkosegeraet'

/**
 * Die halboffenen Atemsysteme nach Mapleson unterscheiden sich in der Lage von
 * Frischgaseinlass, Überdruckventil und Reservoirbeutel. Daraus folgt der
 * Frischgasfluss, der Rückatmung verhindert — getrennt für Spontanatmung und
 * kontrollierte Beatmung (AMV = Atemminutenvolumen).
 */

const W = 720
const COL = { aufbau: 130, spontan: 430, kontr: 560 }
const ROW_H = 46
const TOP = 58

export default function MaplesonSystems(props: FigureProps) {
  return (
    <Figure title="Atemsysteme nach Mapleson" {...props}>
      <svg
        viewBox={`0 0 ${W} ${TOP + MAPLESON.length * ROW_H + 10}`}
        className="chart"
        role="img"
        aria-label="Mapleson-Systeme A bis F mit Frischgasbedarf"
      >
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Typ
        </text>
        <text x={COL.aufbau} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Aufbau
        </text>
        <text x={COL.spontan} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          FGF spontan
        </text>
        <text x={COL.kontr} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          FGF kontrolliert
        </text>
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {MAPLESON.map((m, i) => {
          const y = TOP + i * ROW_H
          const effSpontan = m.typ.startsWith('A')
          const effKontr = m.typ.startsWith('D')
          return (
            <g key={m.typ}>
              <text x={16} y={y + 14} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 11.5 }}>
                {m.typ}
              </text>
              <text x={COL.aufbau} y={y + 14} className="fig-note" style={{ fontSize: 10.5 }}>
                {m.aufbau}
              </text>
              <text x={COL.aufbau} y={y + 30} className="fig-note" style={{ fontSize: 10, fontStyle: 'italic' }}>
                {m.einsatz}
              </text>
              <text
                x={COL.spontan}
                y={y + 14}
                className="fig-value"
                style={{ fill: effSpontan ? 'var(--brand)' : 'var(--text)', fontSize: 11 }}
              >
                {m.spontan}
              </text>
              <text
                x={COL.kontr}
                y={y + 14}
                className="fig-value"
                style={{ fill: effKontr ? 'var(--brand)' : 'var(--text)', fontSize: 11 }}
              >
                {m.kontrolliert}
              </text>
              <line x1={16} y1={y + 40} x2={W - 16} y2={y + 40} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
