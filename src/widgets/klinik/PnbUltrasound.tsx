import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'

/**
 * Nadelführung im Ultraschall: In-plane zeigt den ganzen Schaft, Out-of-plane
 * nur einen Punkt. Der Einstrahlwinkel verändert die Echogenität von Nerv
 * und Nadel (Anisotropie).
 */

const W = 680
const H = 330

type Mode = 'in' | 'out'

export default function PnbUltrasound(props: FigureProps) {
  const [mode, setMode] = useState<Mode>('in')
  const [angle, setAngle] = useState(0)
  // Anisotropie: Rückstreuung fällt mit dem Abweichen vom senkrechten Einfall
  const echo = Math.max(0.15, Math.cos((angle * Math.PI) / 180) ** 6)

  // Linkes Feld: Aufsicht auf Schallkopf und Nadel
  // Rechtes Feld: Ultraschallbild
  const img = { x: 330, y: 40, w: 320, h: 250 }
  const nerve = { cx: img.x + 190, cy: img.y + 150 }

  return (
    <Figure title="In-plane und Out-of-plane" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Nadelführung ${mode === 'in' ? 'in-plane' : 'out-of-plane'}, Einstrahlwinkel ${angle} Grad`}>
        {/* Haut und Schallkopf, Seitenansicht */}
        <text x={20} y={22} className="fig-label">
          Schallkopf und Nadel
        </text>
        <rect x={20} y={110} width={280} height={180} fill="var(--fig-tissue)" opacity="0.6" />
        <line x1={20} x2={300} y1={110} y2={110} stroke="var(--fig-line)" strokeWidth="1.5" />
        <g transform={`rotate(${angle} 160 110)`}>
          {mode === 'in' ? (
            <>
              <rect x={100} y={70} width={120} height={40} rx="6" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.6" />
              <rect x={100} y={104} width={120} height={6} fill="var(--fig-ven)" />
              <path d="M100 110 L220 110 L220 250 L100 250 Z" fill="var(--fig-ven)" opacity="0.12" />
            </>
          ) : (
            <>
              <rect x={145} y={70} width={30} height={40} rx="6" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.6" />
              <rect x={145} y={104} width={30} height={6} fill="var(--fig-ven)" />
              <path d="M152 110 L168 110 L168 250 L152 250 Z" fill="var(--fig-ven)" opacity="0.2" />
            </>
          )}
        </g>
        <text x={160} y={60} textAnchor="middle" className="fig-note">
          Schallebene {mode === 'in' ? 'längs zur Nadel' : 'quer zur Nadel'}
        </text>
        {/* Nerv quer */}
        <circle cx={160} cy={210} r="16" fill="var(--fig-cond)" opacity="0.8" stroke="var(--fig-line)" />
        {/* Nadel */}
        {mode === 'in' ? <line x1={36} y1={130} x2={146} y2={204} stroke="var(--fig-art)" strokeWidth="3" /> : <line x1={160} y1={40} x2={170} y2={190} stroke="var(--fig-art)" strokeWidth="3" strokeDasharray="0" />}
        <text x={20} y={306} className="fig-note">
          {mode === 'in' ? 'Nadel in der Schallebene: Spitze und Schaft sichtbar' : 'Nadel kreuzt die Schallebene: nur ein Punkt sichtbar'}
        </text>

        {/* Ultraschallbild */}
        <text x={img.x} y={22} className="fig-label">
          Ultraschallbild
        </text>
        <rect x={img.x} y={img.y} width={img.w} height={img.h} fill="var(--fig-line)" opacity="0.72" />
        {/* Schichten */}
        <line x1={img.x} x2={img.x + img.w} y1={img.y + 40} y2={img.y + 40} stroke="var(--surface)" strokeOpacity="0.5" strokeWidth="3" />
        <line x1={img.x} x2={img.x + img.w} y1={img.y + 95} y2={img.y + 100} stroke="var(--surface)" strokeOpacity="0.4" strokeWidth="4" />
        {/* Gefäß */}
        <ellipse cx={img.x + 90} cy={img.y + 160} rx="26" ry="22" fill="var(--fig-line)" stroke="var(--surface)" strokeOpacity="0.5" />
        <text x={img.x + 90} y={img.y + 198} textAnchor="middle" fill="var(--surface)" fontSize="10.5">
          Arterie, anechogen
        </text>
        {/* Nerv: Honigwabe */}
        <g opacity={echo}>
          <ellipse cx={nerve.cx} cy={nerve.cy} rx="34" ry="26" fill="var(--surface)" fillOpacity="0.55" stroke="var(--surface)" strokeWidth="2" />
          {[[-14, -8], [2, -12], [16, -4], [-8, 8], [10, 10], [-20, 4], [22, 8]].map(([dx, dy]) => (
            <circle key={`${dx}${dy}`} cx={nerve.cx + dx} cy={nerve.cy + dy} r="6" fill="var(--fig-line)" />
          ))}
        </g>
        <text x={nerve.cx} y={nerve.cy + 44} textAnchor="middle" fill="var(--surface)" fontSize="10.5">
          Nerv, Honigwabenmuster
        </text>
        {/* Nadel im Bild */}
        {mode === 'in' ? (
          <>
            <line x1={img.x + 6} y1={img.y + 30} x2={nerve.cx - 38} y2={nerve.cy - 6} stroke="var(--surface)" strokeWidth={1.5 + 3 * echo} strokeOpacity={0.4 + 0.6 * echo} />
            <circle cx={nerve.cx - 38} cy={nerve.cy - 6} r="3.5" fill="var(--fig-art)" />
          </>
        ) : (
          <circle cx={nerve.cx - 4} cy={nerve.cy - 42} r="4" fill="var(--surface)" />
        )}
        {mode === 'out' && (
          <text x={nerve.cx + 10} y={nerve.cy - 46} fill="var(--surface)" fontSize="10.5">
            Spitze oder Schaft?
          </text>
        )}
      </svg>
      <div className="controls">
        <div className="row">
          <button className={`btn small ${mode === 'in' ? '' : 'secondary'}`} onClick={() => setMode('in')}>
            In-plane
          </button>
          <button className={`btn small ${mode === 'out' ? '' : 'secondary'}`} onClick={() => setMode('out')}>
            Out-of-plane
          </button>
        </div>
        <Slider label="Abweichung vom senkrechten Einfall" value={angle} min={0} max={40} step={1} unit="°" onChange={setAngle} />
        <p className="muted small">Nerven und Sehnen reflektieren richtungsabhängig: Schon wenige Grad Kippung lassen sie im Bild verschwinden.</p>
      </div>
    </Figure>
  )
}
