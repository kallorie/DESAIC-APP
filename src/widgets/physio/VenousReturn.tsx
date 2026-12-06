import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { cardiacFunction, operatingPoint, venousReturn } from './models/cardio'

/**
 * Herzfunktionskurve und Kurve des venösen Rückstroms über demselben
 * rechtsatrialen Druck. Der Schnittpunkt ist der Arbeitspunkt: Nur dort
 * sind Herzzeitvolumen und venöser Rückstrom gleich groß.
 */

const W = 760
const H = 360
const PAD = { l: 74, r: 244, t: 38, b: 56 }
const X_MIN = -4
const X_MAX = 18
const Y_MAX = 11

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

const x = (v: number) => PAD.l + ((v - X_MIN) / (X_MAX - X_MIN)) * (W - PAD.l - PAD.r)
const y = (v: number) => H - PAD.b - (v / Y_MAX) * (H - PAD.t - PAD.b)

export default function VenousReturn(props: FigureProps) {
  const [pmsf, setPmsf] = useState(8)
  const [rvr, setRvr] = useState(1.2)
  const [contractility, setContractility] = useState(1)
  const [pleural, setPleural] = useState(0)

  const op = operatingPoint(pmsf, rvr, contractility, pleural)

  const path = (f: (p: number) => number) => {
    const pts: string[] = []
    for (let p = X_MIN; p <= X_MAX + 0.001; p += 0.25) pts.push(`${x(p)},${y(Math.min(Y_MAX, f(p)))}`)
    return `M ${pts.join(' L ')}`
  }

  return (
    <Figure title="Venöser Rückstrom und Herzfunktion" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Herzfunktionskurve und Kurve des venösen Rückstroms mit ihrem Schnittpunkt">
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke="var(--fig-line)" strokeWidth="1.4" />
        <line x1={x(0)} x2={x(0)} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" strokeWidth="1.4" />
        {[-4, 0, 4, 8, 12, 16].map((v) => (
          <g key={v}>
            <line x1={x(v)} x2={x(v)} y1={H - PAD.b} y2={H - PAD.b + 5} stroke="var(--fig-line)" strokeWidth="1" />
            <text x={x(v)} y={H - PAD.b + 20} textAnchor="middle" className="fig-note">
              {v}
            </text>
          </g>
        ))}
        {[0, 2, 4, 6, 8, 10].map((v) => (
          <g key={v}>
            <line x1={PAD.l - 5} x2={PAD.l} y1={y(v)} y2={y(v)} stroke="var(--fig-line)" strokeWidth="1" />
            <text x={PAD.l - 10} y={y(v) + 4} textAnchor="end" className="fig-note">
              {v}
            </text>
          </g>
        ))}
        <text x={PAD.l - 10} y={PAD.t - 14} className="fig-note">
          Fluss (l/min)
        </text>
        <text x={PAD.l + 92} y={PAD.t - 14} className="fig-note">
          Näherung nach Guyton: Rückstrom = (P_msf − RAP) / R_venös
        </text>
        <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 40} textAnchor="middle" className="fig-note">
          rechtsatrialer Druck (mmHg)
        </text>

        <path d={path((p) => cardiacFunction(p, contractility, pleural))} className="fig-art" strokeWidth="2.2" />
        <path d={path((p) => venousReturn(p, pmsf, rvr))} className="fig-ven" strokeWidth="2.2" />

        <circle cx={x(op.rap)} cy={y(op.flow)} r="6" fill="var(--fig-cond)" stroke="var(--fig-line)" strokeWidth="1.2" />
        <line x1={x(op.rap)} x2={x(op.rap)} y1={y(op.flow)} y2={H - PAD.b} stroke="var(--fig-line)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={PAD.l} x2={x(op.rap)} y1={y(op.flow)} y2={y(op.flow)} stroke="var(--fig-line)" strokeWidth="1" strokeDasharray="3 3" />

        <circle cx={x(pmsf)} cy={y(0)} r="4" fill="var(--fig-ven)" />
        <text x={x(pmsf) + 8} y={y(0) - 10} className="fig-note">
          P_msf {de(pmsf, 0)}
        </text>

        <line x1={W - PAD.r + 24} x2={W - PAD.r + 54} y1={PAD.t + 6} y2={PAD.t + 6} className="fig-art" strokeWidth="2.2" />
        <text x={W - PAD.r + 62} y={PAD.t + 10} className="fig-label">
          Herzfunktion
        </text>
        <line x1={W - PAD.r + 24} x2={W - PAD.r + 54} y1={PAD.t + 30} y2={PAD.t + 30} className="fig-ven" strokeWidth="2.2" />
        <text x={W - PAD.r + 62} y={PAD.t + 34} className="fig-label">
          venöser Rückstrom
        </text>

        <text x={W - PAD.r + 24} y={PAD.t + 70} className="fig-note">
          Der Schnittpunkt ist der Arbeitspunkt:
        </text>
        <text x={W - PAD.r + 24} y={PAD.t + 88} className="fig-note">
          Nur dort sind Auswurf und Rückstrom
        </text>
        <text x={W - PAD.r + 24} y={PAD.t + 106} className="fig-note">
          gleich groß.
        </text>
        <text x={W - PAD.r + 24} y={PAD.t + 138} className="fig-note">
          Volumen und Venentonus verschieben
        </text>
        <text x={W - PAD.r + 24} y={PAD.t + 156} className="fig-note">
          die blaue Kurve nach rechts,
        </text>
        <text x={W - PAD.r + 24} y={PAD.t + 174} className="fig-note">
          Kontraktilität hebt die rote,
        </text>
        <text x={W - PAD.r + 24} y={PAD.t + 192} className="fig-note">
          Überdruckbeatmung schiebt sie
        </text>
        <text x={W - PAD.r + 24} y={PAD.t + 210} className="fig-note">
          nach rechts.
        </text>
        <text x={W - PAD.r + 24} y={PAD.t + 242} className="fig-note">
          Unter 0 mmHg kollabieren die großen
        </text>
        <text x={W - PAD.r + 24} y={PAD.t + 260} className="fig-note">
          Venen: die blaue Kurve flacht ab.
        </text>


      </svg>

      <div className="controls">
        <Slider
          label="mittlerer systemischer Füllungsdruck (Volumen, Venentonus)"
          value={pmsf}
          min={3}
          max={18}
          step={0.5}
          unit="mmHg"
          onChange={setPmsf}
        />
        <Slider label="venöser Widerstand" value={rvr} min={0.6} max={3} step={0.1} unit="mmHg je l/min" onChange={setRvr} format={(v) => de(v)} />
        <Slider label="Kontraktilität" value={contractility} min={0.3} max={1.8} step={0.05} onChange={setContractility} format={(v) => `${de(v * 100, 0)} %`} />
        <Slider label="Pleuradruck (Überdruckbeatmung, PEEP)" value={pleural} min={0} max={10} step={0.5} unit="mmHg" onChange={setPleural} />
      </div>

      <div className="readout">
        <div>
          <span className="muted small">Herzzeitvolumen</span>
          <strong className={op.flow < 3.5 ? 'right' : ''}>{de(op.flow)} l/min</strong>
          <span className="muted small">normal etwa 5</span>
        </div>
        <div>
          <span className="muted small">rechtsatrialer Druck</span>
          <strong>{de(op.rap)} mmHg</strong>
          <span className="muted small">normal 0 bis 5</span>
        </div>
        <div>
          <span className="muted small">Gradient P_msf − RAP</span>
          <strong>{de(Math.max(0, pmsf - op.rap))} mmHg</strong>
          <span className="muted small">treibt den Rückstrom an</span>
        </div>
      </div>
      <p className="muted small">
        {pleural > 0 && op.flow < 4.2
          ? 'Unter Überdruckbeatmung steigt der gemessene rechtsatriale Druck, während der Fluss fällt: Der hohe Wert zeigt hier keine Füllung an, sondern den Druck von außen. Volumengabe oder ein höherer Venentonus verschiebt die blaue Kurve nach rechts und fängt den Einbruch auf.'
          : contractility < 0.7
            ? 'Bei verminderter Kontraktilität steigt der rechtsatriale Druck, während der Fluss fällt. Volumengabe hilft hier wenig: Der Arbeitspunkt wandert auf einer flachen Herzfunktionskurve nach rechts oben.'
            : 'Volumengabe hebt Fluss und rechtsatrialen Druck zugleich; gesteigerte Kontraktilität hebt den Fluss und senkt dabei den rechtsatrialen Druck. Daran lassen sich die beiden Richtungen der Kreislauftherapie unterscheiden.'}
      </p>
    </Figure>
  )
}
