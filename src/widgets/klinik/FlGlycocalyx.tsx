import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Klassisches gegenüber revidiertem Starling-Prinzip an der Kapillare.
 * Klassisch: Filtration arteriell, Rückresorption venös. Revidiert: Die
 * Glykokalyx ist die eigentliche Barriere für Proteine, der onkotische
 * Gradient wirkt über die Glykokalyx zum proteinarmen Subglykokalyxraum,
 * es wird überall wenig filtriert und kaum rückresorbiert; der Rückfluss
 * erfolgt über die Lymphe.
 */

const W = 680
const H = 340
const LX0 = 70
const LX1 = 610
const LUMEN_TOP = 90
const LUMEN_BOT = 150
const ENDO_BOT = 168

export default function FlGlycocalyx(props: FigureProps) {
  const [revised, setRevised] = useState(true)
  const hairs = []
  for (let x = LX0 + 6; x < LX1; x += 9) {
    hairs.push(<line key={`b${x}`} x1={x} x2={x + 2} y1={LUMEN_BOT} y2={LUMEN_BOT - 9} stroke="var(--fig-cond)" strokeWidth="1.6" />)
    hairs.push(<line key={`t${x}`} x1={x} x2={x + 2} y1={LUMEN_TOP} y2={LUMEN_TOP + 9} stroke="var(--fig-cond)" strokeWidth="1.6" />)
  }
  const filtX = revised ? [130, 230, 330, 430, 530] : [130, 210, 290]
  const reabsX = revised ? [] : [420, 500, 570]

  return (
    <Figure title="Starling-Prinzip an der Kapillare" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={revised ? 'Revidiertes Starling-Prinzip mit Glykokalyx' : 'Klassisches Starling-Prinzip'}>
        <defs>
          <linearGradient id="fl-gly-lumen" x1="0" x2="1">
            <stop offset="0" stopColor="var(--fig-art)" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--fig-ven)" stopOpacity="0.55" />
          </linearGradient>
          <marker id="fl-gly-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {/* Endothel oben und unten */}
        <rect x={LX0} y={LUMEN_TOP - 18} width={LX1 - LX0} height={18} fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth="1" />
        <rect x={LX0} y={LUMEN_BOT} width={LX1 - LX0} height={ENDO_BOT - LUMEN_BOT} fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth="1" />
        {/* Interzellularspalten */}
        {[160, 290, 420, 550].map((x) => (
          <line key={x} x1={x} x2={x} y1={LUMEN_BOT} y2={ENDO_BOT} stroke="var(--surface)" strokeWidth="3" />
        ))}
        <rect x={LX0} y={LUMEN_TOP} width={LX1 - LX0} height={LUMEN_BOT - LUMEN_TOP} fill="url(#fl-gly-lumen)" />
        {revised && hairs}

        <text x={LX0} y={LUMEN_TOP - 26} className="fig-label">
          arteriolär
        </text>
        <text x={LX1} y={LUMEN_TOP - 26} textAnchor="end" className="fig-label">
          venulär
        </text>
        <text x={(LX0 + LX1) / 2} y={LUMEN_TOP + 34} textAnchor="middle" className="fig-label">
          Kapillarlumen, Plasma mit Proteinen
        </text>

        {/* Filtration */}
        {filtX.map((x, i) => (
          <line
            key={`f${x}`}
            x1={x}
            x2={x}
            y1={ENDO_BOT + 4}
            y2={ENDO_BOT + (revised ? 34 : 54 - i * 10)}
            stroke="var(--fig-line)"
            strokeWidth="2"
            markerEnd="url(#fl-gly-arrow)"
          />
        ))}
        {reabsX.map((x, i) => (
          <line
            key={`r${x}`}
            x1={x}
            x2={x}
            y1={ENDO_BOT + 34 + i * 8}
            y2={ENDO_BOT + 4}
            stroke="var(--fig-ven)"
            strokeWidth="2"
            markerEnd="url(#fl-gly-arrow)"
          />
        ))}

        {/* Interstitium */}
        <rect x={LX0} y={ENDO_BOT + 62} width={LX1 - LX0} height={56} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1" strokeDasharray="4 4" />
        <text x={LX0 + 10} y={ENDO_BOT + 84} className="fig-label">
          Interstitium
        </text>
        <text x={LX0 + 10} y={ENDO_BOT + 102} className="fig-note">
          {revised ? 'Filtrat fließt über die Lymphe zurück in den Kreislauf' : 'Filtrat wird venulär größtenteils rückresorbiert'}
        </text>
        {revised && (
          <g>
            <path d={`M${LX1 - 40} ${ENDO_BOT + 90} q 30 0 34 -40`} fill="none" stroke="var(--fig-ven)" strokeWidth="2" markerEnd="url(#fl-gly-arrow)" />
            <text x={LX1 + 4} y={ENDO_BOT + 34} className="fig-note">
              Lymphe
            </text>
          </g>
        )}

        {/* Beschriftungen */}
        {revised ? (
          <g>
            <text x={LX0} y={30} className="fig-note">
              Glykokalyx (endothelial surface layer) hält Proteine zurück
            </text>
            <line x1={LX0 + 120} x2={LX0 + 110} y1={34} y2={LUMEN_TOP - 2} className="fig-line" />
            <text x={LX0} y={H - 12} className="fig-note">
              Maßgeblich: onkotischer Gradient zwischen Plasma und proteinarmem Subglykokalyxraum
            </text>
          </g>
        ) : (
          <g>
            <text x={LX0} y={30} className="fig-note">
              Hydrostatischer Druck fällt entlang der Kapillare, onkotischer Druck bleibt gleich
            </text>
            <text x={LX0} y={H - 12} className="fig-note">
              Klassisches Modell: Filtration im arteriellen, Rückresorption im venösen Schenkel.
            </text>
          </g>
        )}
      </svg>
      <div className="controls">
        <div className="row">
          <button className={`btn small ${revised ? 'secondary' : ''}`} onClick={() => setRevised(false)}>
            klassisches Modell
          </button>
          <button className={`btn small ${revised ? '' : 'secondary'}`} onClick={() => setRevised(true)}>
            revidiertes Modell mit Glykokalyx
          </button>
        </div>
      </div>
    </Figure>
  )
}
