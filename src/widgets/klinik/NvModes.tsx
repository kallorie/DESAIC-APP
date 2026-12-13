import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { RRT_MODES } from './models/nierenersatz'

/**
 * Nierenersatzverfahren im Vergleich: Diffusion über einen
 * Konzentrationsgradienten gegen Konvektion durch Ultrafiltration mit
 * Substitution; kontinuierlich, hybrid oder intermittierend.
 */

const bar = (v: number) => '●'.repeat(v) + '○'.repeat(3 - v)

export default function NvModes(props: FigureProps) {
  const [id, setId] = useState('cvvhdf')
  const m = RRT_MODES.find((x) => x.id === id)!
  const diff = m.principle !== 'Konvektion'
  const conv = m.principle !== 'Diffusion'
  // Filter schematisch: Blut von links nach rechts, Dialysat im Gegenstrom
  const fx = 150
  const fw = 300
  return (
    <Figure title="Nierenersatzverfahren: Diffusion und Konvektion" interactive {...props}>
      <div className="chips row">
        {RRT_MODES.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === id ? 'on' : ''}`} onClick={() => setId(x.id)}>
            {x.name}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 300" className="chart" role="img" aria-label={`${m.name}: ${m.long}, ${m.principle}`}>
        <defs>
          <marker id="nv-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--fig-line)" />
          </marker>
        </defs>
        {/* Blutweg */}
        <rect
          x={fx}
          y={60}
          width={fw}
          height={50}
          rx={6}
          fill="color-mix(in srgb, var(--fig-art) 18%, var(--surface))"
          stroke="var(--fig-art)"
        />
        <text x={fx + fw / 2} y={90} textAnchor="middle" className="fig-label">
          Blut
        </text>
        <line x1={40} y1={85} x2={fx - 4} y2={85} stroke="var(--fig-art)" strokeWidth={3} markerEnd="url(#nv-arr)" />
        <line x1={fx + fw + 4} y1={85} x2={680} y2={85} stroke="var(--fig-ven)" strokeWidth={3} markerEnd="url(#nv-arr)" />
        <text x={40} y={74} className="fig-note">
          vom Patienten
        </text>
        <text x={680} y={74} textAnchor="end" className="fig-note">
          zum Patienten
        </text>
        {/* Membran */}
        <line x1={fx} y1={116} x2={fx + fw} y2={116} stroke="var(--fig-line)" strokeWidth={2} strokeDasharray="6 4" />
        <text x={fx + fw + 8} y={120} className="fig-note">
          Membran
        </text>
        {/* Dialysat / Filtrat-Seite */}
        <rect
          x={fx}
          y={122}
          width={fw}
          height={50}
          rx={6}
          fill="color-mix(in srgb, var(--fig-cond) 16%, var(--surface))"
          stroke="var(--fig-cond)"
        />
        <text x={fx + fw / 2} y={152} textAnchor="middle" className="fig-label">
          {diff ? (conv ? 'Dialysat + Ultrafiltrat' : 'Dialysat (Gegenstrom)') : 'Ultrafiltrat'}
        </text>
        {diff && (
          <>
            <line
              x1={fx + fw + 70}
              y1={147}
              x2={fx + fw + 4}
              y2={147}
              stroke="var(--fig-cond)"
              strokeWidth={2.5}
              markerEnd="url(#nv-arr)"
            />
            <text x={fx + fw + 74} y={151} className="fig-note">
              Dialysat ein
            </text>
          </>
        )}
        <line x1={fx - 4} y1={147} x2={60} y2={147} stroke="var(--fig-cond)" strokeWidth={2.5} markerEnd="url(#nv-arr)" />
        <text x={60} y={140} className="fig-note">
          Effluent
        </text>
        {/* Teilchen */}
        {diff &&
          [0, 1, 2, 3].map((i) => (
            <g key={`d${i}`}>
              <circle cx={fx + 40 + i * 70} cy={102} r={4} fill="var(--fig-art)" />
              <line
                x1={fx + 40 + i * 70}
                y1={106}
                x2={fx + 40 + i * 70}
                y2={132}
                stroke="var(--fig-art)"
                strokeWidth={1.4}
                markerEnd="url(#nv-arr)"
              />
            </g>
          ))}
        {conv &&
          [0, 1, 2].map((i) => (
            <g key={`c${i}`}>
              <rect x={fx + 66 + i * 80} y={96} width={10} height={10} fill="var(--fig-ven)" />
              <line
                x1={fx + 71 + i * 80}
                y1={108}
                x2={fx + 71 + i * 80}
                y2={134}
                stroke="var(--fig-ven)"
                strokeWidth={3}
                markerEnd="url(#nv-arr)"
              />
            </g>
          ))}
        {conv && (
          <>
            <line x1={fx + fw / 2} y1={20} x2={fx + fw / 2} y2={56} stroke="var(--fig-ven)" strokeWidth={2.5} markerEnd="url(#nv-arr)" />
            <text x={fx + fw / 2 + 8} y={30} className="fig-note">
              Substitutionslösung (prä- oder postdilutional)
            </text>
          </>
        )}
        <g transform="translate(14 200)">
          <text x={0} y={0} className="fig-label">
            {m.name}: {m.long}
          </text>
          <text x={0} y={24} className="fig-note">
            Prinzip: {m.principle} · Dauer: {m.hours}
          </text>
          <text x={0} y={46} className="fig-note">
            Kreislaufstabilität {bar(m.stable)} · kleine Moleküle (Harnstoff, K⁺) {bar(m.small)} · mittelgroße Moleküle {bar(m.middle)}
          </text>
          <text x={0} y={68} className="fig-note" style={{ fill: 'var(--brand)' }}>
            {m.note}
          </text>
        </g>
      </svg>
      <div className="controls">
        <p className="muted small">
          Diffusion entfernt vor allem kleine Moleküle entlang des Konzentrationsgefälles; Konvektion zieht gelöste Stoffe mit dem
          Wasserstrom durch die Membran („solvent drag“) und erreicht auch mittelgroße Moleküle. Für das Überleben ist die Wahl zwischen
          kontinuierlich und intermittierend nicht entscheidend; sie richtet sich nach Kreislauf, Hirndruck und Verfügbarkeit.
        </p>
      </div>
    </Figure>
  )
}
