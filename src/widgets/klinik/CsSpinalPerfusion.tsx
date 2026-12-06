import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { spinalPerfusionPressure } from './models/cs'

/**
 * Spinaler Perfusionsdruck bei thorakoabdominaler Aortenchirurgie: MAP minus
 * dem höheren Gegendruck aus Liquordruck und zentralem Venendruck.
 */

const W = 620
const H = 280

export default function CsSpinalPerfusion(props: FigureProps) {
  const [map, setMap] = useState(80)
  const [csf, setCsf] = useState(14)
  const [cvp, setCvp] = useState(8)
  const scpp = spinalPerfusionPressure(map, csf, cvp)
  const counter = Math.max(csf, cvp)
  const base = 240
  const k = 1.7 // px pro mmHg
  const ok = scpp >= 70
  return (
    <Figure title="Spinaler Perfusionsdruck" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Spinaler Perfusionsdruck ${scpp} mmHg`}>
        {[0, 40, 80, 120].map((v) => (
          <g key={v}>
            <line x1="60" x2="300" y1={base - v * k} y2={base - v * k} className="grid" />
            <text x="52" y={base - v * k + 4} textAnchor="end" className="tick">{v}</text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(16 ${base - 60 * k}) rotate(-90)`} textAnchor="middle">Druck [mmHg]</text>
        {/* MAP-Säule zerlegt */}
        <rect x="100" y={base - counter * k} width="70" height={counter * k} fill="var(--fig-ven)" opacity="0.55" />
        <rect x="100" y={base - map * k} width="70" height={Math.max(0, scpp) * k} fill={ok ? 'var(--fig-art)' : 'var(--fig-cond)'} opacity="0.75" />
        <text x="135" y={base + 18} textAnchor="middle" className="fig-label">MAP {map}</text>
        <text x="180" y={base - (counter + Math.max(0, scpp) / 2) * k + 4} className="fig-value">SCPP {scpp}</text>
        <text x="180" y={base - (counter / 2) * k + 4} className="fig-note">Gegendruck {counter} ({csf >= cvp ? 'Liquor' : 'ZVD'})</text>
        <line x1="60" x2="300" y1={base - 70 * k} y2={base - 70 * k} className="fig-dash" />
        <text x="300" y={base - 70 * k - 5} textAnchor="end" className="fig-note">Ziel SCPP ≥ 70–80</text>

        <text x="340" y="40" className="fig-label">Rückenmarksprotektion</text>
        {[
          'MAP anheben (≥ 80–90 mmHg)',
          'Liquordrainage: Druck ≤ 10–12 mmHg,',
          '   höchstens 10–15 ml/h ablassen',
          'ZVD niedrig halten',
          'MEP/SSEP: früher Ischämienachweis',
          'distale Perfusion (Linksherzbypass)',
          'Interkostalarterien reimplantieren',
          'milde Hypothermie, Hb > 8–9 g/dl',
        ].map((t, i) => (
          <text key={t} x="340" y={62 + i * 19} className="fig-note">{t.startsWith(' ') ? t : `• ${t}`}</text>
        ))}
        <text x="340" y="232" className="fig-note">Komplikationen der Drainage: Subduralhämatom,</text>
        <text x="340" y="247" className="fig-note">Infektion, postpunktioneller Kopfschmerz</text>
      </svg>
      <div className="controls">
        <Slider label="Mittlerer arterieller Druck" value={map} min={50} max={120} step={1} unit="mmHg" onChange={setMap} />
        <Slider label="Liquordruck" value={csf} min={0} max={30} step={1} unit="mmHg" onChange={setCsf} />
        <Slider label="Zentraler Venendruck" value={cvp} min={0} max={25} step={1} unit="mmHg" onChange={setCvp} />
        <p className="muted small">{ok ? 'Perfusionsdruck im Zielbereich.' : 'Perfusionsdruck zu niedrig: MAP anheben und/oder Liquor drainieren.'}</p>
      </div>
    </Figure>
  )
}
