import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { ERROR_BARRIERS, MEDICATION_ERROR_TYPES, SYRINGE_LABELS, residualErrorRisk } from './models/komplikationen'

/**
 * Medikationsfehler in der Anästhesie: Verteilung der Fehlerarten, Farbcode
 * der Spritzenetiketten und die Wirkung der Schranken auf das Restrisiko.
 */

const BASELINE = 1 / 150

export default function PcMedicationError(props: FigureProps) {
  const [on, setOn] = useState<string[]>(['etikett'])
  const risk = residualErrorRisk(BASELINE, on)
  const oneIn = Math.round(1 / risk)
  const maxShare = Math.max(...MEDICATION_ERROR_TYPES.map((t) => t.share))

  return (
    <Figure title="Medikationsfehler: Arten, Etiketten, Schranken" interactive {...props}>
      <svg viewBox="0 0 720 260" className="chart" role="img" aria-label="Anteil der Fehlerarten an allen gemeldeten Medikationsfehlern">
        <text x={16} y={22} className="fig-label">
          Anteil an den gemeldeten Fehlern
        </text>
        {MEDICATION_ERROR_TYPES.map((t, i) => {
          const w = (t.share / maxShare) * 300
          return (
            <g key={t.id} transform={`translate(16 ${40 + i * 36})`}>
              <text x={0} y={16} className="fig-note">
                {t.label}
              </text>
              <rect x={240} y={2} width={w} height={18} rx={4} fill="var(--fig-ven)" opacity={0.75} />
              <text x={240 + w + 8} y={16} className="fig-note">
                {t.share} %
              </text>
            </g>
          )
        })}
        <g transform="translate(600 40)">
          <text className="fig-label">ISO 26825</text>
          {SYRINGE_LABELS.map((l, i) => (
            <g key={l.id} transform={`translate(0 ${16 + i * 26})`}>
              <rect width={18} height={14} rx={3} fill={l.hex} />
              <text x={24} y={12} className="fig-note">
                {l.group}
              </text>
            </g>
          ))}
        </g>
      </svg>

      <div className="controls">
        <div className="chips row">
          {ERROR_BARRIERS.map((b) => (
            <button
              key={b.id}
              type="button"
              className={`chip ${on.includes(b.id) ? 'on' : ''}`}
              onClick={() => setOn(on.includes(b.id) ? on.filter((x) => x !== b.id) : [...on, b.id])}
            >
              {b.label}
            </button>
          ))}
        </div>
        <div className="readout">
          <div>
            <span className="fig-value">1 : {oneIn}</span>
            <span>Fehler je Anästhesie mit den gewählten Schranken</span>
          </div>
          <div>
            <span className="fig-value">1 : 150</span>
            <span>Ausgangswert ohne Schranken</span>
          </div>
        </div>
        <ul className="muted small">
          {ERROR_BARRIERS.filter((b) => on.includes(b.id)).map((b) => (
            <li key={b.id}>{b.note}</li>
          ))}
        </ul>
        <p className="fig-note">
          Die Schranken wirken wie Käsescheiben: Jede fängt einen Teil der Fehler ab, die verbleibenden Lücken multiplizieren sich.
          Der gefährlichste Fehler ist der falsche Applikationsweg.
        </p>
      </div>
    </Figure>
  )
}
