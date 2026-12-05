import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'

/**
 * Risiko postoperativer Apnoen bei ehemaligen Frühgeborenen in Abhängigkeit
 * vom postkonzeptionellen Alter und Gestationsalter. Logistische Näherung an
 * die gepoolte Analyse von Coté et al. (1995): Risiko < 1 % etwa ab 54 (GA 35)
 * bzw. 56 Wochen (GA 32); Anämie erhöht das Risiko.
 */

const W = 600
const H = 300
const PAD = { l: 52, r: 20, t: 20, b: 46 }

function risk(pca: number, ga: number, anaemia: boolean) {
  const logit = 18.6 - 0.3 * pca - 0.2 * ga + (anaemia ? 1.2 : 0)
  return 1 / (1 + Math.exp(-logit))
}

export default function PdApneaRisk(props: FigureProps) {
  const [ga, setGa] = useState(32)
  const [pca, setPca] = useState(46)
  const [anaemia, setAnaemia] = useState(false)
  const x = (w: number) => PAD.l + ((w - 40) / 22) * (W - PAD.l - PAD.r)
  const y = (p: number) => H - PAD.b - (p / 0.6) * (H - PAD.t - PAD.b)
  const ws = Array.from({ length: 89 }, (_, i) => 40 + i * 0.25)
  const p = risk(pca, ga, anaemia)
  const de = (v: number) => v.toLocaleString('de-DE', { maximumFractionDigits: 1 })
  return (
    <Figure title="Postoperatives Apnoerisiko ehemaliger Frühgeborener" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Apnoerisiko ${de(p * 100)} Prozent`}>
        {[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {Math.round(v * 100)}
            </text>
          </g>
        ))}
        {[40, 44, 48, 52, 56, 60].map((w) => (
          <text key={w} x={x(w)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {w}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Postkonzeptionelles Alter [Wochen]
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Apnoerisiko [%]
        </text>
        <polyline className="fig-ven" strokeDasharray="5 4" points={ws.map((w) => `${x(w)},${y(risk(w, 35, false))}`).join(' ')} />
        <text x={x(41)} y={y(risk(41, 35, false)) + 16} className="fig-note">
          GA 35 SSW (Referenz)
        </text>
        <polyline className="fig-art" points={ws.map((w) => `${x(w)},${y(risk(w, ga, anaemia))}`).join(' ')} />
        <line x1={x(pca)} x2={x(pca)} y1={PAD.t} y2={H - PAD.b} className="fig-dash" />
        <circle cx={x(pca)} cy={y(p)} r="5" fill="var(--fig-art)" />
        <text x={x(pca) + 8} y={Math.max(y(p) - 8, PAD.t + 12)} className="fig-value">
          {de(p * 100)} %
        </text>
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0.01)} y2={y(0.01)} stroke="var(--fig-cond)" strokeWidth="1.2" />
        <text x={W - PAD.r - 4} y={y(0.01) - 5} textAnchor="end" className="fig-note">
          1 %
        </text>
      </svg>
      <div className="controls">
        <Slider label="Gestationsalter bei Geburt" value={ga} min={26} max={37} step={1} unit="SSW" onChange={setGa} />
        <Slider label="Postkonzeptionelles Alter bei OP" value={pca} min={40} max={62} step={1} unit="Wochen" onChange={setPca} />
        <div className="row">
          <button className={`btn ${anaemia ? '' : 'secondary'}`} onClick={() => setAnaemia(!anaemia)}>
            Anämie (Hkt &lt; 30 %) {anaemia ? 'ja' : 'nein'}
          </button>
        </div>
        <p className="muted small">
          Näherung zur Veranschaulichung, keine Risikoberechnung für den Einzelfall. Unter etwa 60 Wochen postkonzeptionell gilt in vielen
          Kliniken die stationäre Überwachung mit Apnoemonitor für 12–24 h.
        </p>
      </div>
    </Figure>
  )
}
