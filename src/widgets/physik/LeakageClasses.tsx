import Figure, { type FigureProps } from '../../components/Figure'
import { LEAKAGE } from './models/elektro'

/**
 * Schutzklassen beschreiben den Schutz gegen gefährliche Berührungsspannung am
 * Gehäuse, die Typen der Anwendungsteile die zulässigen Patientenableitströme.
 * Für Anwendungsteile mit direktem Kontakt zum Herzen (Typ CF) gelten die
 * strengsten Grenzwerte, weil schon Mikroampere Kammerflimmern auslösen können.
 */

const W = 720
const CLASSES = [
  { name: 'Schutzklasse I', text: 'Gehäuse über Schutzleiter geerdet; Fehlerstrom fließt zur Erde ab' },
  { name: 'Schutzklasse II', text: 'doppelte oder verstärkte Isolierung, kein Schutzleiter' },
  { name: 'Schutzklasse III', text: 'Versorgung mit Schutzkleinspannung, z. B. Akkugeräte' },
]

export default function LeakageClasses(props: FigureProps) {
  const top2 = 40 + CLASSES.length * 34 + 40
  const h = top2 + 30 + LEAKAGE.length * 46 + 10
  return (
    <Figure title="Schutzklassen und Anwendungsteile" {...props}>
      <svg
        viewBox={`0 0 ${W} ${h}`}
        className="chart"
        role="img"
        aria-label="Schutzklassen I bis III und Ableitstromgrenzen der Typen B, BF und CF"
      >
        <text x={16} y={24} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Schutz gegen Berührungsspannung (Gehäuse)
        </text>
        {CLASSES.map((c, i) => (
          <g key={c.name}>
            <text x={16} y={52 + i * 34} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 11 }}>
              {c.name}
            </text>
            <text x={160} y={52 + i * 34} className="fig-note" style={{ fontSize: 10.5 }}>
              {c.text}
            </text>
          </g>
        ))}

        <text x={16} y={top2} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Anwendungsteil
        </text>
        <text x={420} y={top2} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Patientenableitstrom
        </text>
        <text x={420} y={top2 + 16} className="fig-note" style={{ fontSize: 10 }}>
          Normalbetrieb / erster Fehler
        </text>
        <line x1={16} y1={top2 + 24} x2={W - 16} y2={top2 + 24} stroke="var(--fig-line)" strokeWidth={0.8} />
        {LEAKAGE.map((l, i) => {
          const y = top2 + 46 + i * 46
          const cf = l.typ === 'Typ CF'
          return (
            <g key={l.typ}>
              <text x={16} y={y} className="fig-value" style={{ fill: cf ? 'var(--bad)' : 'var(--brand)', fontSize: 11.5 }}>
                {l.typ}
              </text>
              <text x={16} y={y + 18} className="fig-note" style={{ fontSize: 10, fontStyle: 'italic' }}>
                {l.einsatz}
              </text>
              <text x={420} y={y} className="fig-value" style={{ fill: cf ? 'var(--bad)' : 'var(--text)', fontSize: 12 }}>
                {l.normal} µA / {l.fehler} µA
              </text>
              <line x1={16} y1={y + 28} x2={W - 16} y2={y + 28} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
