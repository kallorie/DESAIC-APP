import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die vaskuläre Barriere als Doppelstruktur aus Endothelzellen und
 * endothelialer Glykokalyx. Der kolloidosmotische Gradient wirkt nur über
 * der Glykokalyx; ist sie geschädigt (Trauma, Ischämie, Hypervolämie mit
 * ANP-Freisetzung, Sepsis), gehen Flüssigkeit und Proteine ins Interstitium.
 */

export default function FlGlycocalyx(props: FigureProps) {
  const [intact, setIntact] = useState(true)
  const fibers = Array.from({ length: 22 }, (_, i) => 60 + i * 28)
  return (
    <Figure title="Endotheliale Glykokalyx und Gefäßbarriere" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${intact ? 'on' : ''}`} onClick={() => setIntact(true)}>
          intakte Glykokalyx
        </button>
        <button type="button" className={`chip ${!intact ? 'on' : ''}`} onClick={() => setIntact(false)}>
          geschädigte Glykokalyx
        </button>
      </div>
      <svg
        viewBox="0 0 720 260"
        className="chart"
        role="img"
        aria-label={intact ? 'Intakte Barriere' : 'Geschädigte Barriere mit Flüssigkeitsverschiebung'}
      >
        <rect x={40} y={20} width={640} height={70} fill="var(--fig-art)" opacity={0.12} />
        <text x={50} y={40} className="fig-label">
          Gefäßlumen
        </text>
        {fibers.map((x, i) => {
          const h = intact ? 38 : i % 3 === 0 ? 14 : 4
          return (
            <line
              key={x}
              x1={x}
              x2={x + (i % 2 ? 4 : -4)}
              y1={130}
              y2={130 - h}
              stroke="var(--fig-ven)"
              strokeWidth={3}
              strokeLinecap="round"
            />
          )
        })}
        {intact && fibers.filter((_, i) => i % 2 === 0).map((x) => <circle key={x} cx={x + 14} cy={104} r={5} fill="var(--fig-cond)" />)}
        <text x={670} y={40} textAnchor="end" className="fig-note">
          {intact ? 'Glykokalyx mit gebundenem Albumin' : 'Glykokalyx abgebaut'}
        </text>
        {Array.from({ length: 5 }, (_, i) => (
          <rect key={i} x={50 + i * 128} y={132} width={122} height={24} rx={8} fill="var(--fig-line)" opacity={0.35} />
        ))}
        <text x={360} y={149} textAnchor="middle" className="fig-note">
          Endothelzellen
        </text>
        <rect x={40} y={170} width={640} height={70} fill="var(--fig-ven)" opacity={intact ? 0.08 : 0.22} />
        <text x={50} y={232} className="fig-label">
          Interstitium{intact ? '' : ': Ödem'}
        </text>
        {intact ? (
          <text x={360} y={204} textAnchor="middle" className="fig-note">
            geringe Filtration, Rückfluss über die Lymphe
          </text>
        ) : (
          [180, 300, 420, 540].map((x) => (
            <g key={x}>
              <line x1={x} x2={x} y1={60} y2={200} stroke="var(--bad)" strokeWidth={2.2} />
              <path d={`M${x - 6} 194 L${x} 206 L${x + 6} 194 Z`} fill="var(--bad)" />
            </g>
          ))
        )}
      </svg>
      <div className="controls">
        <p className="muted small">
          Schematisch. Die Glykokalyx bindet Plasmaproteine und bildet mit ihnen die eigentliche onkotische Barriere. Schädigend wirken
          chirurgisches Trauma, Ischämie und Reperfusion, Entzündung und eine iatrogene Hypervolämie.
        </p>
      </div>
    </Figure>
  )
}
