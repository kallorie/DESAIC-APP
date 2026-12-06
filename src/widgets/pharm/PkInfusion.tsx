import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { DRUGS, simulate } from './models/pkpd'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'

/**
 * Simulation im Drei-Kompartiment-Modell: Bolus, Erhaltungsinfusion und Ausleitung,
 * Plasma- und Effektkompartimentkonzentration.
 */

const KG = 70
const T_END = 180

const SETUP = {
  propofol: { drug: DRUGS.propofol, bolusMax: 2.5, bolusStep: 0.1, bolusUnit: 'mg/kg', bolus: 2, rateMax: 12, rateStep: 0.5, rateUnit: 'mg/kg/h', rate: 6, perMin: 1 / 60, yMax: 10 },
  remifentanil: { drug: DRUGS.remifentanil, bolusMax: 1, bolusStep: 0.1, bolusUnit: 'µg/kg', bolus: 0, rateMax: 0.5, rateStep: 0.05, rateUnit: 'µg/kg/min', rate: 0.2, perMin: 1, yMax: 12 },
  fentanyl: { drug: DRUGS.fentanyl, bolusMax: 5, bolusStep: 0.5, bolusUnit: 'µg/kg', bolus: 3, rateMax: 0.1, rateStep: 0.01, rateUnit: 'µg/kg/min', rate: 0.03, perMin: 1, yMax: 8 },
}
type Key = keyof typeof SETUP

export default function PkInfusion(props: FigureProps) {
  const [key, setKey] = useState<Key>('propofol')
  const cfg = SETUP[key]
  const [bolus, setBolus] = useState(cfg.bolus)
  const [rate, setRate] = useState(cfg.rate)
  const [stop, setStop] = useState(90)

  const choose = (k: Key) => {
    setKey(k)
    setBolus(SETUP[k].bolus)
    setRate(SETUP[k].rate)
  }

  const sim = useMemo(
    () => simulate(cfg.drug, bolus * KG, rate * KG * cfg.perMin, stop, T_END, 0.1).filter((_, i) => i % 5 === 0),
    [cfg, bolus, rate, stop],
  )
  const F: Frame = { w: 600, h: 330, pad: { l: 56, r: 20, t: 20, b: 50 }, x: [0, T_END], y: [0, cfg.yMax] }
  const { sx, sy } = scales(F)
  const atStop = sim.find((p) => p.t >= stop)!
  const half = sim.find((p) => p.t > stop && p.cp <= atStop.cp / 2)
  const yTicks = Array.from({ length: 5 }, (_, i) => (cfg.yMax / 4) * i)

  return (
    <Figure title="Bolus, Infusion und Ausleitung" interactive {...props}>
      <svg viewBox={`0 0 ${F.w} ${F.h}`} className="chart" role="img" aria-label={`${cfg.drug.name}: Plasmakonzentration am Infusionsende ${de(atStop.cp, 1)} ${cfg.drug.unit}`}>
        <Axes f={F} xTicks={[0, 30, 60, 90, 120, 150, 180]} yTicks={yTicks} xLabel="Zeit [min]" yLabel={`Konzentration [${cfg.drug.unit}]`} yFormat={(v) => de(v, v % 1 ? 1 : 0)}>
          <rect x={sx(0)} y={F.pad.t} width={sx(stop) - sx(0)} height={sy(0) - F.pad.t} fill="var(--fig-fill)" />
          <text x={sx(stop) - 4} y={F.pad.t + 12} textAnchor="end" className="fig-note">
            Infusion
          </text>
          <path d={path(F, sim.map((p) => [p.t, p.cp]))} className="fig-art" />
          <path d={path(F, sim.map((p) => [p.t, p.ce]))} className="fig-ven" strokeDasharray="6 4" />
          {half && (
            <>
              <line x1={sx(stop)} x2={sx(half.t)} y1={sy(half.cp)} y2={sy(half.cp)} stroke="var(--fig-cond)" strokeWidth="2" />
              <text x={sx(half.t) + 6} y={sy(half.cp) - 6} className="fig-value">
                −50 % nach {de(half.t - stop)} min
              </text>
            </>
          )}
          <g transform={`translate(${F.w - 170} ${F.pad.t + 30})`}>
            <line x1="0" x2="22" y1="0" y2="0" stroke="var(--fig-art)" strokeWidth="2.6" />
            <text x="28" y="4" className="fig-note">
              Plasma (Cp)
            </text>
            <line x1="0" x2="22" y1="18" y2="18" stroke="var(--fig-ven)" strokeWidth="2.6" strokeDasharray="6 4" />
            <text x="28" y="22" className="fig-note">
              Effektort (Ce)
            </text>
          </g>
        </Axes>
      </svg>
      <div className="controls">
        <div className="row">
          {(Object.keys(SETUP) as Key[]).map((k) => (
            <button key={k} className={`btn ${k === key ? '' : 'secondary'}`} onClick={() => choose(k)}>
              {SETUP[k].drug.name}
            </button>
          ))}
        </div>
        <Slider label="Bolus" value={bolus} min={0} max={cfg.bolusMax} step={cfg.bolusStep} unit={cfg.bolusUnit} format={(v) => de(v, 1)} onChange={setBolus} />
        <Slider label="Infusionsrate" value={rate} min={0} max={cfg.rateMax} step={cfg.rateStep} unit={cfg.rateUnit} format={(v) => de(v, 2)} onChange={setRate} />
        <Slider label="Infusionsende" value={stop} min={10} max={150} step={5} unit="min" onChange={setStop} />
        <p className="muted small">
          Populationsmodelle für 70 kg (Propofol nach Marsh, Fentanyl nach Scott und Stanski, Remifentanil nach Minto). Nach dem Bolus fällt die
          Konzentration trotz Infusion zunächst ab, weil die peripheren Kompartimente aufgefüllt werden. Lernmodell, keine Dosierungsempfehlung.
        </p>
      </div>
    </Figure>
  )
}
