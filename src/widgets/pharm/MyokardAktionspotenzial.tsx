import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { actionPotential, CLASSES, classByKey, type DrugClass, QT_LIMIT, torsadeRisk } from './models/antiarrhythmika'

/**
 * Aktionspotenzial des Ventrikelmyokards und die Angriffspunkte der
 * Antiarrhythmika: Die Schaltflächen legen eine Wirkstoffklasse über den
 * unbeeinflussten Verlauf und zeigen die Folgen für QRS-Breite, QT-Zeit
 * und Automatie.
 */

const W = 620
const H = 400
const PAD = { l: 52, r: 150, t: 24, b: 92 }
const T_MAX = 480
const V_MIN = -100
const V_MAX = 45
const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function MyokardAktionspotenzial(props: FigureProps) {
  const [klass, setKlass] = useState<DrugClass>('Ic')
  const info = classByKey(klass)
  const normal = actionPotential(classByKey('none'))
  const shaped = actionPotential(info)

  const x = (t: number) => PAD.l + (Math.min(t, T_MAX) / T_MAX) * (W - PAD.l - PAD.r)
  const y = (v: number) => PAD.t + ((V_MAX - v) / (V_MAX - V_MIN)) * (H - PAD.t - PAD.b)
  const line = (pts: { t: number; v: number }[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${x(p.t).toFixed(1)} ${y(p.v).toFixed(1)}`).join(' ')

  const phases = [
    { label: '0', t: 4, note: 'Na⁺ ein' },
    { label: '1', t: 14, note: '' },
    { label: '2', t: 110, note: 'Ca²⁺ ein, K⁺ aus' },
    { label: '3', t: 250, note: 'K⁺ aus' },
    { label: '4', t: 400, note: 'Ruhepotenzial' },
  ]

  return (
    <Figure title="Kardiales Aktionspotenzial und Antiarrhythmika" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={`Aktionspotenzial unter ${info.label}: Dauer ${de(shaped.apd90)} Millisekunden, QRS ${de(shaped.qrs)} Millisekunden, QT ${de(shaped.qt)} Millisekunden`}
      >
        {[-100, -80, -60, -40, -20, 0, 20, 40].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 100, 200, 300, 400].map((t) => (
          <text key={t} x={x(t)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {t}
          </text>
        ))}
        <text className="axis-label" transform={`translate(13 ${PAD.t + (H - PAD.t - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Potenzial [mV]
        </text>
        <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 36} textAnchor="middle" className="axis-label">
          Zeit [ms]
        </text>

        {/* Phasenbeschriftung am unbeeinflussten Verlauf */}
        {phases.map((p) => (
          <text key={p.label} x={x(p.t)} y={PAD.t + 12} textAnchor="middle" className="fig-note">
            {p.label}
          </text>
        ))}

        <path d={line(normal.points)} className="curve-ref" fill="none" />
        <path d={line(shaped.points)} className="curve" fill="none" stroke="var(--fig-art)" strokeWidth="2.4" />

        {/* Dauer als Hinweislinie */}
        <line x1={x(shaped.apd90)} x2={x(shaped.apd90)} y1={y(V_MAX)} y2={y(V_MIN)} className="fig-dash" />
        <text x={x(shaped.apd90) + 6} y={y(V_MIN) - 6} className="fig-note">
          APD₉₀ {de(shaped.apd90)} ms
        </text>

        {/* Kennzahlen rechts */}
        <g>
          <text x={W - PAD.r + 12} y={PAD.t + 14} className="fig-label">
            {info.label}
          </text>
          <text x={W - PAD.r + 12} y={PAD.t + 36} className="fig-note">
            QRS
          </text>
          <text x={W - PAD.r + 12} y={PAD.t + 52} className="fig-value">
            {de(shaped.qrs)} ms
          </text>
          <text x={W - PAD.r + 12} y={PAD.t + 76} className="fig-note">
            QT
          </text>
          <text x={W - PAD.r + 12} y={PAD.t + 92} className="fig-value" style={{ fill: shaped.qt > QT_LIMIT ? 'var(--fig-art)' : 'var(--fig-line)' }}>
            {de(shaped.qt)} ms
          </text>
          <text x={W - PAD.r + 12} y={PAD.t + 116} className="fig-note">
            Torsade-Risiko
          </text>
          <text x={W - PAD.r + 12} y={PAD.t + 132} className="fig-value">
            {torsadeRisk(shaped.qt)}
          </text>
          <text x={W - PAD.r + 12} y={PAD.t + 156} className="fig-note">
            Automatie
          </text>
          <text x={W - PAD.r + 12} y={PAD.t + 172} className="fig-value">
            {info.automaticity === 0 ? 'unverändert' : `− ${de(info.automaticity * 100)} %`}
          </text>
        </g>

        <text x={PAD.l} y={H - 38} className="fig-note">
          {info.substances === '–' ? 'unbeeinflusster Verlauf' : info.substances}
        </text>
        <text x={PAD.l} y={H - 22} className="fig-note">
          {info.indication === '–' ? '' : `Indikation: ${info.indication}`}
        </text>
        <text x={PAD.l} y={H - 6} className="fig-note">
          grau gestrichelt: ohne Antiarrhythmikum · farbig: unter der gewählten Klasse
        </text>
      </svg>

      <div className="controls">
        <div className="row">
          {CLASSES.map((c) => (
            <button key={c.klass} className={`btn small ${c.klass === klass ? '' : 'secondary'}`} onClick={() => setKlass(c.klass)}>
              {c.klass === 'none' ? 'ohne' : c.klass}
            </button>
          ))}
        </div>
      </div>
    </Figure>
  )
}
