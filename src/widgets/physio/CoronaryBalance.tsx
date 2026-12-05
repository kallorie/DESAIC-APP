import Figure, { type FigureProps } from '../../components/Figure'
import { useState } from 'react'
import Slider from '../Slider'
import { coronaryPerfusionPressure, diastolicFraction, diastolicTime } from './models/cardio'

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

/** Sauerstoffbilanz des Myokards: Angebot in der Diastole gegen Verbrauch. */
export default function CoronaryBalance(props: FigureProps) {
  const [hr, setHr] = useState(70)
  const [dia, setDia] = useState(80)
  const [lvedp, setLvedp] = useState(10)
  const [sys, setSys] = useState(120)

  const cpp = coronaryPerfusionPressure(dia, lvedp)
  const tDia = diastolicTime(hr)
  const diaPerMin = tDia * hr
  const rpp = hr * sys
  /** Grobes Angebotsmaß: Perfusionsdruck mal Diastolendauer pro Minute. */
  const supply = cpp * diaPerMin
  const normalSupply = coronaryPerfusionPressure(80, 10) * diastolicTime(70) * 70
  const normalRpp = 70 * 120
  const supplyPct = (supply / normalSupply) * 100
  const demandPct = (rpp / normalRpp) * 100
  const critical = cpp < 50 || supplyPct < 60 || demandPct > 150

  return (
    <Figure title="Sauerstoffbilanz des Myokards" interactive {...props}>

      <div className="volbars">
        <div className="volbar">
          <span className="volbar-label">Angebot</span>
          <div className="volbar-track">
            <div className="volbar-fill frc" style={{ width: `${Math.min(100, supplyPct / 2)}%` }} />
          </div>
          <span className="volbar-val">{de(supplyPct)} %</span>
        </div>
        <div className="volbar">
          <span className="volbar-label">Bedarf</span>
          <div className="volbar-track">
            <div className="volbar-fill cc" style={{ width: `${Math.min(100, demandPct / 2)}%` }} />
          </div>
          <span className="volbar-val">{de(demandPct)} %</span>
        </div>
      </div>

      <p className={`verdict ${critical ? 'bad' : 'good'}`} role="status">
        {critical
          ? 'Die Bilanz kippt: zu wenig Perfusionsdruck oder Diastolenzeit bei zu hohem Verbrauch. Genau diese Konstellation führt zur Ischämie.'
          : 'Angebot und Bedarf sind im Gleichgewicht.'}
      </p>

      <div className="readout">
        <div>
          <span className="muted small">Koronarperfusionsdruck</span>
          <strong className={cpp < 50 ? 'right' : ''}>{de(cpp)} mmHg</strong>
          <span className="muted small">Aorta diastolisch − LVEDP</span>
        </div>
        <div>
          <span className="muted small">Diastolendauer</span>
          <strong>{de(tDia, 2)} s</strong>
          <span className="muted small">{de(diastolicFraction(hr) * 100)} % des Zyklus</span>
        </div>
        <div>
          <span className="muted small">Druck-Frequenz-Produkt</span>
          <strong className={rpp > 12000 ? 'right' : ''}>{de(rpp)}</strong>
          <span className="muted small">kritisch über 12000</span>
        </div>
      </div>

      <div className="controls">
        <Slider label="Herzfrequenz" value={hr} min={40} max={160} step={1} unit="/min" onChange={setHr} />
        <Slider label="Diastolischer Aortendruck" value={dia} min={30} max={120} step={1} unit="mmHg" onChange={setDia} />
        <Slider label="Systolischer Aortendruck" value={sys} min={70} max={200} step={1} unit="mmHg" onChange={setSys} />
        <Slider label="LVEDP" value={lvedp} min={2} max={40} step={1} unit="mmHg" onChange={setLvedp} />
      </div>
      <p className="muted small">
        Angebot und Bedarf sind als Prozent des Normalzustands dargestellt (70/min, 120/80 mmHg, LVEDP 10 mmHg). Das Angebot nähert sich über
        Perfusionsdruck mal Diastolendauer, der Bedarf über das Druck-Frequenz-Produkt. Beides sind Näherungen zum Verständnis, keine Messwerte.
      </p>
    </Figure>
  )
}
