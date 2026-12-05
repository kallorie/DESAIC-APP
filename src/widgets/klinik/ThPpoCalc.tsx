import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { SEGMENTS, TOTAL_SEGMENTS, ppo, ppoRisk, vo2Risk, type Lobe } from './th'

/**
 * Postoperativ vorhergesagte Lungenfunktion nach der Segmentmethode mit
 * Einordnung in den Abklärungsalgorithmus vor Lungenresektion.
 */

const W = 620
const H = 260
const de = (v: number) => v.toLocaleString('de-DE', { maximumFractionDigits: 0 })

/** Lappen als vereinfachte Blöcke: rechte Lunge links im Bild (Ansicht von vorn). */
const LAYOUT: { lobe: Lobe; x: number; y: number; w: number; h: number }[] = [
  { lobe: 'rechter Oberlappen', x: 60, y: 30, w: 130, h: 62 },
  { lobe: 'Mittellappen', x: 60, y: 96, w: 130, h: 42 },
  { lobe: 'rechter Unterlappen', x: 60, y: 142, w: 130, h: 84 },
  { lobe: 'linker Oberlappen (ohne Lingula)', x: 260, y: 30, w: 120, h: 70 },
  { lobe: 'Lingula', x: 260, y: 104, w: 120, h: 38 },
  { lobe: 'linker Unterlappen', x: 260, y: 146, w: 120, h: 80 },
]

export default function ThPpoCalc(props: FigureProps) {
  const [removed, setRemoved] = useState<Set<Lobe>>(new Set(['rechter Unterlappen']))
  const [fev1, setFev1] = useState(70)
  const [dlco, setDlco] = useState(65)
  const [vo2, setVo2] = useState(16)
  const segs = [...removed].reduce((a, l) => a + SEGMENTS[l], 0)
  const pf = ppo(fev1, segs)
  const pd = ppo(dlco, segs)
  const risk = ppoRisk(pf, pd)
  const toggle = (l: Lobe) =>
    setRemoved((s) => {
      const n = new Set(s)
      if (n.has(l)) n.delete(l)
      else n.add(l)
      return n
    })
  const short = (l: Lobe) => (l === 'linker Oberlappen (ohne Lingula)' ? 'linker OL' : l.replace('Oberlappen', 'OL').replace('Unterlappen', 'UL'))

  return (
    <Figure title="Postoperativ vorhergesagte Lungenfunktion" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Resektion von ${segs} Segmenten: ppoFEV1 ${de(pf)} Prozent, ppoDLCO ${de(pd)} Prozent`}>
        <text x="125" y="18" textAnchor="middle" className="fig-note">rechts</text>
        <text x="320" y="18" textAnchor="middle" className="fig-note">links</text>
        {LAYOUT.map((b) => {
          const on = removed.has(b.lobe)
          return (
            <g key={b.lobe} onClick={() => toggle(b.lobe)} style={{ cursor: 'pointer' }}>
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="10" fill={on ? 'var(--fig-art)' : 'var(--fig-tissue)'} opacity={on ? 0.55 : 0.9} stroke="var(--fig-line)" strokeWidth="1.2" />
              <text x={b.x + b.w / 2} y={b.y + b.h / 2 - 2} textAnchor="middle" className="fig-label">{short(b.lobe)}</text>
              <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 13} textAnchor="middle" className="fig-note">{SEGMENTS[b.lobe]} Segmente</text>
            </g>
          )
        })}
        <text x="220" y="248" textAnchor="middle" className="fig-note">Lappen antippen, um sie zur Resektion zu markieren (rot)</text>

        <text x="420" y="44" className="fig-label">entfernt: {segs} von {TOTAL_SEGMENTS}</text>
        <text x="420" y="74" className="fig-note">ppoFEV₁</text>
        <text x="600" y="74" textAnchor="end" className="fig-value">{de(pf)} %</text>
        <text x="420" y="98" className="fig-note">ppoDLCO</text>
        <text x="600" y="98" textAnchor="end" className="fig-value">{de(pd)} %</text>
        <line x1="420" x2="600" y1="112" y2="112" className="grid" />
        <text x="420" y="132" className="fig-label">{risk}</text>
        {risk !== 'niedrig' && (
          <>
            <text x="420" y="156" className="fig-note">
              {risk === 'weitere Belastungstestung' ? 'Treppensteigen/Shuttle-Walk;' : 'VO₂max bestimmen:'}
            </text>
            <text x="420" y="172" className="fig-note">{risk === 'weitere Belastungstestung' ? 'bei schlechtem Ergebnis Spiroergometrie' : `${vo2} ml/kg/min →`}</text>
          </>
        )}
      </svg>
      <div className="controls">
        <Slider label="FEV₁ präoperativ" value={fev1} min={20} max={110} step={1} unit="% Soll" onChange={setFev1} />
        <Slider label="DLCO präoperativ" value={dlco} min={20} max={110} step={1} unit="% Soll" onChange={setDlco} />
        <Slider label="VO₂max (Spiroergometrie)" value={vo2} min={6} max={30} step={1} unit="ml/kg/min" onChange={setVo2} />
        {risk === 'Spiroergometrie erforderlich' && <p className="small">VO₂max {vo2} ml/kg/min: {vo2Risk(vo2)}.</p>}
        <p className="muted small">ppo = präoperativer Wert · (1 − entfernte funktionelle Segmente / 19). Grenzwerte nach ERS/ESTS: beide ppo-Werte über 60 % niedriges Risiko, einer unter 30 % Spiroergometrie.</p>
      </div>
    </Figure>
  )
}
