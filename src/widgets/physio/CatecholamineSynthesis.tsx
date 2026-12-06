import Figure, { type FigureProps } from '../../components/Figure'
import { CATECHOLAMINE_SYNTHESIS } from './models/endokrin'

/**
 * Die Katecholamine entstehen in einer festen Reihenfolge aus Tyrosin. Der
 * letzte Schritt zum Adrenalin läuft fast nur im Nebennierenmark ab, das
 * damit das wichtigste adrenerge Organ ist. Ein Phäochromozytom setzt diese
 * Produkte unkontrolliert frei.
 */

const W = 700
const H = 300
const ENZYMES = ['Tyrosinhydroxylase', 'DOPA-Decarboxylase', 'Dopamin-β-Hydroxylase', 'PNMT (nur Mark)']

export default function CatecholamineSynthesis(props: FigureProps) {
  return (
    <Figure title="Katecholaminsynthese und Phäochromozytom" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Synthesekette der Katecholamine">
        <text x={16} y={26} className="fig-label">
          Vom Tyrosin zum Adrenalin
        </text>

        <defs>
          <marker id="catArrow" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {CATECHOLAMINE_SYNTHESIS.map((s, i) => {
          const y = 70 + i * 48
          const last = i === CATECHOLAMINE_SYNTHESIS.length - 1
          return (
            <g key={s}>
              <rect x={40} y={y - 20} width={170} height={38} rx={8} style={{ fill: last ? 'var(--fig-art)' : 'var(--brand-soft)' }} opacity={last ? 0.2 : 1} stroke="var(--fig-line)" />
              <text x={125} y={y + 4} textAnchor="middle" className="fig-value" style={{ fill: last ? 'var(--fig-art)' : undefined }}>
                {s}
              </text>
              {i < CATECHOLAMINE_SYNTHESIS.length - 1 && (
                <>
                  <line x1={125} y1={y + 18} x2={125} y2={y + 28} stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#catArrow)" />
                  <text x={225} y={y + 28} className="fig-note">
                    {ENZYMES[i]}
                  </text>
                </>
              )}
            </g>
          )
        })}

        {/* Phäochromozytom-Hinweis rechts */}
        <g transform="translate(420 70)">
          <rect x={0} y={0} width={250} height={180} rx={10} style={{ fill: 'var(--warn)' }} opacity={0.12} stroke="var(--fig-line)" />
          <text x={16} y={28} className="fig-value" style={{ fill: 'var(--warn)' }}>
            Phäochromozytom
          </text>
          <text x={16} y={54} className="fig-note">
            · paroxysmale Hypertonie
          </text>
          <text x={16} y={76} className="fig-note">
            · Kopfschmerz, Schwitzen, Palpitation
          </text>
          <text x={16} y={98} className="fig-note">
            · Diagnose: Metanephrine im Plasma
          </text>
          <text x={16} y={126} className="fig-value" style={{ fill: 'var(--bad)' }}>
            Vorbereitung
          </text>
          <text x={16} y={148} className="fig-note">
            erst α-Blockade (Phenoxybenzamin),
          </text>
          <text x={16} y={166} className="fig-note">
            dann β-Blockade. Nie umgekehrt.
          </text>
        </g>
      </svg>
    </Figure>
  )
}
