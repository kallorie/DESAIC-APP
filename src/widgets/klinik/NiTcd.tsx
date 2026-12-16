import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { tcdSpasm } from './models/neurointensiv'

/**
 * Transkranieller Doppler nach Subarachnoidalblutung: Die mittlere
 * Flussgeschwindigkeit in der A. cerebri media steigt bei Vasospasmus und bei
 * Hyperämie. Erst der Lindegaard-Index (V_MCA / V_ICA) trennt beides.
 */

const X0 = 70
const Y0 = 250
const W = 400
const H = 210
const VMAX = 300
const RMAX = 8
const sx = (v: number) => X0 + (Math.min(v, VMAX) / VMAX) * W
const sy = (r: number) => Y0 - (Math.min(r, RMAX) / RMAX) * H

export default function NiTcd(props: FigureProps) {
  const [vMca, setVMca] = useState(170)
  const [vIca, setVIca] = useState(40)
  const r = tcdSpasm(vMca, vIca)
  const color =
    r.grade === 'normal' ? 'var(--brand)' : r.grade === 'Hyperämie' ? 'var(--fig-ven)' : r.grade === 'schwerer Vasospasmus' ? 'var(--bad)' : 'var(--fig-cond)'
  return (
    <Figure title="Transkranieller Doppler: Vasospasmus oder Hyperämie" interactive {...props}>
      <svg viewBox="0 0 720 290" className="chart" role="img" aria-label={`Lindegaard-Index ${r.ratio.toFixed(1)}: ${r.grade}`}>
        {/* Zonen */}
        <rect x={X0} y={sy(RMAX)} width={sx(120) - X0} height={H} fill="var(--fig-fill)" />
        <rect x={sx(120)} y={sy(3)} width={sx(VMAX) - sx(120)} height={sy(0) - sy(3)} fill="color-mix(in srgb, var(--fig-ven) 14%, var(--surface))" />
        <rect x={sx(120)} y={sy(RMAX)} width={sx(VMAX) - sx(120)} height={sy(3) - sy(RMAX)} fill="color-mix(in srgb, var(--fig-cond) 16%, var(--surface))" />
        <rect x={sx(200)} y={sy(RMAX)} width={sx(VMAX) - sx(200)} height={sy(3) - sy(RMAX)} fill="color-mix(in srgb, var(--fig-art) 14%, var(--surface))" />
        <line x1={sx(120)} x2={sx(120)} y1={sy(0)} y2={sy(RMAX)} stroke="var(--fig-line)" strokeDasharray="4 3" />
        <line x1={sx(200)} x2={sx(200)} y1={sy(3)} y2={sy(RMAX)} stroke="var(--fig-line)" strokeDasharray="4 3" />
        <line x1={sx(120)} x2={sx(VMAX)} y1={sy(3)} y2={sy(3)} stroke="var(--fig-line)" strokeDasharray="4 3" />
        <line x1={sx(120)} x2={sx(VMAX)} y1={sy(6)} y2={sy(6)} stroke="var(--fig-line)" strokeDasharray="2 3" />
        <text x={X0 + 8} y={sy(RMAX) + 16} className="fig-note">normal</text>
        <text x={sx(125)} y={sy(1.2)} className="fig-note">Hyperämie</text>
        <text x={sx(125)} y={sy(7.4)} className="fig-note">Vasospasmus</text>
        <text x={sx(205)} y={sy(7.4)} className="fig-note">schwer</text>
        {/* Achsen */}
        <line x1={X0} x2={X0 + W} y1={Y0} y2={Y0} stroke="var(--fig-line)" />
        <line x1={X0} x2={X0} y1={Y0} y2={Y0 - H} stroke="var(--fig-line)" />
        {[0, 50, 100, 150, 200, 250, 300].map((v) => (
          <text key={v} x={sx(v)} y={Y0 + 16} textAnchor="middle" className="fig-note">
            {v}
          </text>
        ))}
        {[0, 2, 3, 4, 6, 8].map((v) => (
          <text key={v} x={X0 - 8} y={sy(v) + 4} textAnchor="end" className="fig-note">
            {v}
          </text>
        ))}
        <text x={X0 + W / 2} y={Y0 + 34} textAnchor="middle" className="fig-label">
          mittlere Flussgeschwindigkeit A. cerebri media [cm/s]
        </text>
        <text x={18} y={Y0 - H / 2} textAnchor="middle" className="fig-label" transform={`rotate(-90 18 ${Y0 - H / 2})`}>
          Lindegaard-Index
        </text>
        <circle cx={sx(vMca)} cy={sy(r.ratio)} r={8} fill={color} stroke="var(--surface)" strokeWidth={2} />
        {/* Ablesung */}
        <g transform="translate(500 40)">
          <text x={0} y={0} className="fig-label">
            V<tspan baselineShift="sub" fontSize="9">MCA</tspan> {vMca.toLocaleString('de-DE')} cm/s
          </text>
          <text x={0} y={22} className="fig-label">
            V<tspan baselineShift="sub" fontSize="9">ICA</tspan> {vIca.toLocaleString('de-DE')} cm/s
          </text>
          <text x={0} y={52} className="fig-value" style={{ fontSize: 17 }}>
            Index {r.ratio.toLocaleString('de-DE', { maximumFractionDigits: 1 })}
          </text>
          <text x={0} y={80} className="fig-value" style={{ fontSize: 15, fill: color }}>
            {r.grade}
          </text>
          {wrapNote(r.note).map((l, i) => (
            <text key={l} x={0} y={104 + i * 16} className="fig-note" style={{ fontSize: 10.5 }}>
              {l}
            </text>
          ))}
        </g>
      </svg>
      <div className="controls">
        <Slider label="A. cerebri media" min={40} max={300} step={5} value={vMca} onChange={setVMca} format={(v) => `${v} cm/s`} />
        <Slider label="A. carotis interna extrakraniell" min={20} max={120} step={5} value={vIca} onChange={setVIca} format={(v) => `${v} cm/s`} />
        <p className="muted small">
          Die Flussgeschwindigkeit steigt, wenn sich das Gefäß verengt, aber auch, wenn mehr Blut fließt. Der Index setzt den intrakraniellen
          gegen den extrakraniellen Fluss: Ein Spasmus erhöht nur den Zähler, eine Hyperämie beide. Ein normaler Doppler schließt eine
          verzögerte Ischämie nicht aus, weil distale Gefäße und Mikrozirkulation nicht erfasst werden.
        </p>
      </div>
    </Figure>
  )
}

function wrapNote(s: string): string[] {
  const out: string[] = []
  let line = ''
  for (const w of s.split(' ')) {
    if (line && (line + ' ' + w).length > 34) {
      out.push(line)
      line = w
    } else line = line ? line + ' ' + w : w
  }
  if (line) out.push(line)
  return out
}
