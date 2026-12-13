import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { VTE_GROUPS, vteGroup } from './models/komplikationen'

/**
 * Thromboserisiko als Summe aus dem Expositionsrisiko des Eingriffs und
 * dispositionellen Faktoren des Patienten, mit der Häufigkeit von distalen
 * und proximalen Beinvenenthrombosen und Lungenembolien ohne Prophylaxe.
 */

const PROCS = ['kleiner Eingriff', 'mittlerer Eingriff', 'großer Eingriff, Endoprothetik']
const FACTORS = ['frühere Thrombose oder LE', 'Malignom', 'Alter über 60 Jahre', 'Thrombophilie', 'Adipositas', 'Östrogene, Schwangerschaft']

export default function PcVteRisk(props: FigureProps) {
  const [proc, setProc] = useState<0 | 1 | 2>(1)
  const [on, setOn] = useState<boolean[]>([false, false, true, false, false, false])
  const n = on.filter(Boolean).length
  const g = VTE_GROUPS.find((x) => x.id === vteGroup(proc, n))!
  const color = g.id === 'hoch' ? 'var(--bad)' : g.id === 'mittel' ? 'var(--fig-cond)' : 'var(--brand)'
  const rows: [string, string][] = [
    ['distale Thrombose', g.distal],
    ['proximale Thrombose', g.proximal],
    ['tödliche Lungenembolie', g.pe],
  ]
  return (
    <Figure title="Risiko venöser Thromboembolien" interactive {...props}>
      <div className="chips row">
        {PROCS.map((p, i) => (
          <button key={p} type="button" className={`chip ${proc === i ? 'on' : ''}`} onClick={() => setProc(i as 0 | 1 | 2)}>
            {p}
          </button>
        ))}
      </div>
      <div className="chips row">
        {FACTORS.map((f, i) => (
          <button key={f} type="button" className={`chip ${on[i] ? 'on' : ''}`} onClick={() => setOn(on.map((v, k) => (k === i ? !v : v)))}>
            {f}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 200" className="chart" role="img" aria-label={`Risikogruppe ${g.id}`}>
        <text x={30} y={34} className="fig-value" style={{ fontSize: 20, fill: color }}>
          {g.id === 'mittel' ? 'mittleres' : g.id === 'hoch' ? 'hohes' : 'niedriges'} Risiko
        </text>
        <text x={30} y={56} className="fig-note">
          Beispiel: {g.examples}
        </text>
        {rows.map(([k, v], i) => (
          <g key={k} transform={`translate(${30 + i * 225} 80)`}>
            <rect width={210} height={58} rx={8} fill={color} opacity={0.12} />
            <text x={12} y={22} className="fig-note">
              {k}
            </text>
            <text x={12} y={46} className="fig-value" style={{ fontSize: 17, fill: 'var(--text)' }}>
              {v}
            </text>
          </g>
        ))}
        <text x={30} y={172} className="fig-note">
          Maßnahmen: {g.measures}
        </text>
      </svg>
      <div className="controls">
        <p className="muted small">
          Häufigkeiten ohne Prophylaxe nach der Risikoeinteilung der Leitlinie. Die Zuordnung hier ist vereinfacht: Ein großer Eingriff oder ein
          mittlerer Eingriff mit mehreren dispositionellen Faktoren gilt als hohes Risiko.
        </p>
      </div>
    </Figure>
  )
}
