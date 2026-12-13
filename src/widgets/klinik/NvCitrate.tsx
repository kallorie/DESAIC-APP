import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { citrateCheck } from './models/nierenersatz'

/**
 * Regionale Citratantikoagulation: Citrat bindet ionisiertes Kalzium im
 * extrakorporalen Kreislauf, Kalzium wird vor der Rückgabe ersetzt. Die
 * Ca-Ratio (Gesamt- zu ionisiertem Kalzium) zeigt eine Citratakkumulation.
 */

export default function NvCitrate(props: FigureProps) {
  const [postCa, setPostCa] = useState(0.32)
  const [sysCa, setSysCa] = useState(1.1)
  const [totCa, setTotCa] = useState(2.3)
  const c = citrateCheck({ postFilterCa: postCa, systemicCa: sysCa, totalCa: totCa })
  const fColor = c.filter === 'im Ziel' ? 'var(--brand)' : 'var(--fig-cond)'
  const sColor = c.systemic === 'im Ziel' ? 'var(--brand)' : 'var(--bad)'
  const rColor = c.accumulation ? 'var(--bad)' : 'var(--brand)'
  const box = (x: number, w: number, label: string, fill: string) => (
    <g>
      <rect x={x} y={70} width={w} height={44} rx={8} fill={`color-mix(in srgb, ${fill} 16%, var(--surface))`} stroke={fill} />
      <text x={x + w / 2} y={97} textAnchor="middle" className="fig-label" style={{ fontSize: 12 }}>
        {label}
      </text>
    </g>
  )
  return (
    <Figure title="Regionale Citratantikoagulation" interactive {...props}>
      <svg
        viewBox="0 0 720 270"
        className="chart"
        role="img"
        aria-label={`Postfilter-Ca ${de(postCa, 2)}, systemisch ${de(sysCa, 2)} mmol/l, Ca-Ratio ${de(c.ratio, 2)}`}
      >
        <defs>
          <marker id="nvc-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--fig-line)" />
          </marker>
        </defs>
        {box(14, 110, 'Patient', 'var(--fig-ven)')}
        {box(300, 120, 'Filter', 'var(--fig-cond)')}
        <line x1={124} y1={84} x2={298} y2={84} stroke="var(--fig-art)" strokeWidth={3} markerEnd="url(#nvc-arr)" />
        <line x1={300} y1={104} x2={126} y2={104} stroke="var(--fig-ven)" strokeWidth={3} markerEnd="url(#nvc-arr)" />
        <line x1={170} y1={36} x2={170} y2={80} stroke="var(--fig-cond)" strokeWidth={2} markerEnd="url(#nvc-arr)" />
        <text x={170} y={28} textAnchor="middle" className="fig-note">
          Citrat (früh, arterieller Schenkel)
        </text>
        <line x1={250} y1={150} x2={250} y2={108} stroke="var(--fig-ven)" strokeWidth={2} markerEnd="url(#nvc-arr)" />
        <text x={250} y={166} textAnchor="middle" className="fig-note">
          Kalzium vor Rückgabe
        </text>
        <line x1={420} y1={92} x2={470} y2={92} stroke="var(--fig-line)" strokeWidth={1.5} strokeDasharray="4 3" />
        <text x={476} y={80} className="fig-note">
          Postfilter-Ca²⁺ (Ziel 0,25–0,35)
        </text>
        <text x={476} y={102} className="fig-label" style={{ fill: fColor }}>
          {de(postCa, 2)} mmol/l: {c.filter}
        </text>
        <text x={476} y={124} className="fig-note">
          → Citratdosis {c.filter === 'zu wenig Citrat' ? 'erhöhen' : c.filter === 'im Ziel' ? 'belassen' : 'senken'}
        </text>
        <g transform="translate(14 200)">
          <text x={0} y={0} className="fig-note">
            Systemisches Ca²⁺ (Ziel 1,0–1,2)
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 18, fill: sColor }}>
            {de(sysCa, 2)} mmol/l: {c.systemic}
          </text>
          <text x={300} y={0} className="fig-note">
            Ca-Ratio gesamt / ionisiert (Grenze 2,5)
          </text>
          <text x={300} y={24} className="fig-value" style={{ fontSize: 18, fill: rColor }}>
            {de(c.ratio, 2)}
          </text>
          <text x={300} y={48} className="fig-note" style={{ fill: rColor }}>
            {c.accumulation
              ? 'Citratakkumulation: Citratzufuhr senken oder pausieren, Kalzium ersetzen'
              : 'keine Akkumulation; Laktat und Säure-Basen-Status mitbeachten'}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider
          label="Postfilter ionisiertes Ca²⁺"
          min={0.15}
          max={0.6}
          step={0.01}
          value={postCa}
          onChange={setPostCa}
          format={(v) => `${de(v, 2)} mmol/l`}
        />
        <Slider
          label="Systemisches ionisiertes Ca²⁺"
          min={0.7}
          max={1.35}
          step={0.01}
          value={sysCa}
          onChange={setSysCa}
          format={(v) => `${de(v, 2)} mmol/l`}
        />
        <Slider
          label="Gesamtkalzium"
          min={1.8}
          max={3.2}
          step={0.05}
          value={totCa}
          onChange={setTotCa}
          format={(v) => `${de(v, 2)} mmol/l`}
        />
        <p className="muted small">
          Citrat wird in Leber, Muskel und Niere zu Bikarbonat verstoffwechselt. Bei Leberversagen oder schwerem Schock mit Laktatanstieg
          akkumuliert es: Gesamtkalzium steigt, ionisiertes fällt, es entsteht eine metabolische Azidose. Bei zu viel Citratumsatz droht
          umgekehrt eine Alkalose.
        </p>
      </div>
    </Figure>
  )
}
