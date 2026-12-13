import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { deliveredDose, filtrationFraction, predilutionFactor } from './models/nierenersatz'

/**
 * Dosis der kontinuierlichen Hämofiltration: Die verordnete Effluentrate
 * wird durch Prädilution und Ausfallzeiten vermindert. Eine hohe
 * Filtrationsfraktion bei Postdilution lässt den Filter gerinnen.
 */

const W = 640
const x = (v: number) => 30 + (Math.min(v, 45) / 45) * (W - 60)

export default function NvFiltration(props: FigureProps) {
  const [kg, setKg] = useState(80)
  const [qb, setQb] = useState(150)
  const [hct, setHct] = useState(30)
  const [pre, setPre] = useState(0)
  const [post, setPost] = useState(2000)
  const [down, setDown] = useState(4)
  const net = 100
  const ff = filtrationFraction(qb, hct / 100, pre, post, net)
  const pf = predilutionFactor(qb, hct / 100, pre)
  const prescribed = (pre + post + net) / kg
  const delivered = deliveredDose(kg, qb, hct / 100, pre, post, net, down)
  const ffColor = ff > 0.25 ? 'var(--bad)' : ff > 0.2 ? 'var(--fig-cond)' : 'var(--brand)'
  const doseColor = delivered < 20 ? 'var(--bad)' : delivered > 35 ? 'var(--fig-cond)' : 'var(--brand)'
  return (
    <Figure title="Dosis und Filtrationsfraktion bei Hämofiltration" interactive {...props}>
      <svg
        viewBox="0 0 720 230"
        className="chart"
        role="img"
        aria-label={`Verordnet ${de(prescribed)} ml/kg/h, erreicht ${de(delivered)} ml/kg/h, Filtrationsfraktion ${de(ff * 100)} %`}
      >
        <rect x={x(20)} y={30} width={x(25) - x(20)} height={70} fill="var(--brand)" opacity={0.15} />
        <text x={(x(20) + x(25)) / 2} y={24} textAnchor="middle" className="fig-note">
          Ziel 20–25
        </text>
        <rect x={x(0)} y={40} width={x(prescribed) - x(0)} height={20} rx={4} fill="var(--fig-line)" opacity={0.5} />
        <rect x={x(0)} y={70} width={x(delivered) - x(0)} height={20} rx={4} fill={doseColor} />
        <text x={x(prescribed) + 6} y={55} className="fig-note">
          verordnet {de(prescribed)} ml/kg/h
        </text>
        <text x={x(delivered) + 6} y={85} className="fig-label" style={{ fill: doseColor }}>
          erreicht {de(delivered)} ml/kg/h
        </text>
        {[0, 10, 20, 30, 40].map((t) => (
          <text key={t} x={x(t)} y={114} textAnchor="middle" className="fig-note">
            {t}
          </text>
        ))}
        <g transform="translate(30 150)">
          <text x={0} y={0} className="fig-note">
            Filtrationsfraktion
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 20, fill: ffColor }}>
            {de(ff * 100)} %
          </text>
          <text x={0} y={50} className="fig-note" style={{ fill: ffColor }}>
            {ff > 0.25 ? 'Hämokonzentration im Filter: Gerinnungsgefahr' : ff > 0.2 ? 'grenzwertig' : 'unkritisch'}
          </text>
          <text x={250} y={0} className="fig-note">
            Prädilutionsfaktor
          </text>
          <text x={250} y={26} className="fig-value" style={{ fontSize: 20, fill: 'var(--text)' }}>
            {de(pf, 2)}
          </text>
          <text x={250} y={50} className="fig-note">
            Anteil der Plasmakonzentration am Filter
          </text>
          <text x={500} y={0} className="fig-note">
            Effluent gesamt
          </text>
          <text x={500} y={26} className="fig-value" style={{ fontSize: 20, fill: 'var(--text)' }}>
            {de(pre + post + net)} ml/h
          </text>
          <text x={500} y={50} className="fig-note">
            inkl. Netto-Entzug {net} ml/h
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Körpergewicht" min={50} max={130} step={5} value={kg} onChange={setKg} format={(v) => `${v} kg`} />
        <Slider label="Blutfluss" min={80} max={300} step={10} value={qb} onChange={setQb} format={(v) => `${v} ml/min`} />
        <Slider label="Hämatokrit" min={20} max={45} step={1} value={hct} onChange={setHct} format={(v) => `${v} %`} />
        <Slider
          label="Substitution prädilutional"
          min={0}
          max={3000}
          step={100}
          value={pre}
          onChange={setPre}
          format={(v) => `${v} ml/h`}
        />
        <Slider
          label="Substitution postdilutional"
          min={0}
          max={3000}
          step={100}
          value={post}
          onChange={setPost}
          format={(v) => `${v} ml/h`}
        />
        <Slider label="Ausfallzeit pro Tag" min={0} max={12} step={1} value={down} onChange={setDown} format={(v) => `${v} h`} />
        <p className="muted small">
          Empfohlen ist eine erreichte Dosis von 20–25 ml/kg/h; dafür wird wegen Filterwechseln, Transporten und Prädilution meist 25–30
          ml/kg/h verordnet. Höhere Dosen verbesserten das Überleben nicht. Postdilution ist effizienter, Prädilution schont den Filter.
        </p>
      </div>
    </Figure>
  )
}
