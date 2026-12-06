import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Atemmuster und Atemantrieb unter volatiler Anästhesie: flache, schnelle
 * Atmung mit steigendem Totraumanteil, abgeflachte CO₂-Antwortkurve.
 */

const W = 660
const H = 350

/** Linker Teil: Atemzugvolumen und Frequenz. */
const L = { x: 56, y: 76, w: 230, h: 170 }
/** Rechter Teil: CO₂-Antwortkurve. */
const R = { x: 390, y: 76, w: 220, h: 170 }

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

/** Atemminutenvolumen als Antwort auf den CO₂-Partialdruck, Steigung je Dosis. */
const antwort = (paco2: number, steigung: number) => Math.max(0, steigung * (paco2 - 4.7) + 6)

export default function VolatileAtmung(props: FigureProps) {
  const xl = (i: number) => L.x + 30 + i * 62
  /** Skala bis 180 % des Wachwerts. */
  const yl = (rel: number) => L.y + L.h - (rel / 1.8) * L.h
  const xr = (kpa: number) => R.x + ((kpa - 4) / 6) * R.w
  const yr = (mv: number) => R.y + R.h - (mv / 30) * R.h

  const kurve = (steigung: number) => {
    let d = ''
    for (let p = 4; p <= 10; p += 0.1) d += `${p === 4 ? 'M' : 'L'}${xr(p).toFixed(1)},${yr(Math.min(30, antwort(p, steigung))).toFixed(1)}`
    return d
  }

  // Atemzugvolumen und Atemfrequenz, jeweils als Anteil am Wachwert.
  const zustaende = [
    { label: 'wach', vt: 1, af: 1, farbe: 'var(--fig-ven)' },
    { label: '1 MAC', vt: 0.6, af: 1.48, farbe: 'var(--fig-cond)' },
    { label: '1,5 MAC', vt: 0.42, af: 1.71, farbe: 'var(--fig-art)' },
  ]

  return (
    <Figure title="Atemmuster und CO₂-Antwort" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Atemzugvolumen und Atemfrequenz unter Anästhesie sowie abgeflachte CO2-Antwortkurve">
        <text x={L.x} y={30} className="fig-label">
          Atemzugvolumen und Frequenz
        </text>
        <line x1={L.x + 6} x2={L.x + L.w} y1={L.y + L.h} y2={L.y + L.h} className="fig-line" />
        <line x1={L.x + 6} x2={L.x + 6} y1={L.y} y2={L.y + L.h} className="fig-line" />
        {[0, 100, 180].map((v) => (
          <text key={v} x={L.x - 6} y={yl(v / 100) + 4} textAnchor="end" className="tick">
            {v}
          </text>
        ))}
        <line x1={L.x + 6} x2={L.x + L.w} y1={yl(1)} y2={yl(1)} className="fig-dash" />
        <text x={18} y={L.y + L.h / 2} textAnchor="middle" className="axis-label" transform={`rotate(-90 18 ${L.y + L.h / 2})`}>
          Anteil am Wachwert [%]
        </text>

        {zustaende.map((z, i) => (
          <g key={z.label}>
            <rect x={xl(i) - 22} y={yl(z.vt)} width={20} height={L.y + L.h - yl(z.vt)} fill={z.farbe} opacity={0.85} />
            <rect x={xl(i) + 2} y={yl(z.af)} width={20} height={L.y + L.h - yl(z.af)} fill={z.farbe} opacity={0.4} stroke={z.farbe} strokeWidth="1.2" />
            <text x={xl(i)} y={L.y + L.h + 16} textAnchor="middle" className="fig-label">
              {z.label}
            </text>
            <text x={xl(i)} y={L.y + L.h + 31} textAnchor="middle" className="fig-note">
              AMV {de(z.vt * z.af * 100)} %
            </text>
          </g>
        ))}
        <text x={L.x} y={52} className="fig-note">
          voll: Atemzugvolumen · blass: Atemfrequenz
        </text>

        <text x={R.x} y={30} className="fig-label">
          CO₂-Antwortkurve
        </text>
        <line x1={R.x} x2={R.x + R.w} y1={R.y + R.h} y2={R.y + R.h} className="fig-line" />
        <line x1={R.x} x2={R.x} y1={R.y} y2={R.y + R.h} className="fig-line" />
        {[4, 6, 8, 10].map((p) => (
          <text key={p} x={xr(p)} y={R.y + R.h + 16} textAnchor="middle" className="tick">
            {p}
          </text>
        ))}
        <text x={R.x + R.w / 2} y={R.y + R.h + 34} textAnchor="middle" className="axis-label">
          PaCO₂ [kPa]
        </text>
        {[0, 10, 20, 30].map((mv) => (
          <text key={mv} x={R.x - 6} y={yr(mv) + 4} textAnchor="end" className="tick">
            {mv}
          </text>
        ))}
        <text x={R.x - 44} y={R.y + R.h / 2} textAnchor="middle" className="axis-label" transform={`rotate(-90 ${R.x - 44} ${R.y + R.h / 2})`}>
          AMV [l/min]
        </text>

        <path d={kurve(4)} className="fig-ven" />
        <path d={kurve(1.6)} stroke="var(--fig-cond)" strokeWidth="2.4" fill="none" />
        <path d={kurve(0.6)} className="fig-art" />
        <text x={xr(9.6)} y={yr(antwort(9.6, 4)) - 6} textAnchor="end" className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
          wach
        </text>
        <text x={xr(9.8)} y={yr(antwort(9.8, 1.6)) - 6} textAnchor="end" className="fig-note" style={{ fill: 'var(--fig-cond)' }}>
          1 MAC
        </text>
        <text x={xr(9.8)} y={yr(antwort(9.8, 0.6)) - 6} textAnchor="end" className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          1,5 MAC
        </text>

        <text x={36} y={H - 26} className="fig-note">
          Schnelle, flache Atmung: das Atemminutenvolumen bleibt annähernd erhalten, der Totraumanteil steigt,
        </text>
        <text x={36} y={H - 10} className="fig-note">
          die alveoläre Ventilation sinkt — es resultiert eine Hyperkapnie.
        </text>
      </svg>
    </Figure>
  )
}
