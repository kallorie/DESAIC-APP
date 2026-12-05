import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { netFiltrationPressure } from './models/renal'

/**
 * Autoregulation der Nierendurchblutung über dem arteriellen Mitteldruck und
 * die Druckbilanz am Glomerulus, die den effektiven Filtrationsdruck ergibt.
 */

const W = 700
const H = 360
const PAD = { l: 58, r: 18, t: 26, b: 44 }
const PW = W - PAD.l - PAD.r
const PH = H - PAD.t - PAD.b

const MAP_MIN = 40
const MAP_MAX = 220
const PLATEAU = [80, 180]

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

/** Relativer Nierenblutfluss: linear bis 80 mmHg, Plateau, darüber leichter Anstieg. */
function flowFor(map: number) {
  if (map <= PLATEAU[0]) return Math.max(0, (map - 25) / (PLATEAU[0] - 25))
  if (map <= PLATEAU[1]) return 1
  return 1 + (map - PLATEAU[1]) / 400
}

const x = (map: number) => PAD.l + ((map - MAP_MIN) / (MAP_MAX - MAP_MIN)) * PW
const y = (rel: number) => PAD.t + PH - (rel / 1.2) * PH

export default function RenalAutoregulation(props: FigureProps) {
  const [map, setMap] = useState(80)
  const [oncotic, setOncotic] = useState(25)
  const [bowman, setBowman] = useState(10)

  const rel = flowFor(map)
  // Der glomeruläre Kapillardruck folgt dem Mitteldruck nur im Rahmen der Autoregulation.
  const capillary = 20 + 28 * rel
  const nfp = netFiltrationPressure(capillary, oncotic, bowman)
  const gfr = Math.max(0, nfp * 9)

  const path = []
  for (let m = MAP_MIN; m <= MAP_MAX; m += 2) path.push(`${path.length ? 'L' : 'M'}${x(m)},${y(flowFor(m))}`)

  return (
    <Figure title="Autoregulation und Filtrationsdruck" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Nierenblutfluss über dem arteriellen Mitteldruck mit Autoregulationsplateau">
        <rect x={x(PLATEAU[0])} y={PAD.t} width={x(PLATEAU[1]) - x(PLATEAU[0])} height={PH} fill="var(--fig-fill)" />
        <text x={(x(PLATEAU[0]) + x(PLATEAU[1])) / 2} y={PAD.t + 16} textAnchor="middle" className="fig-note">
          Autoregulation 80–180 mmHg
        </text>

        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {de(v * 100)} %
            </text>
          </g>
        ))}
        {[40, 80, 120, 160, 200].map((m) => (
          <text key={m} x={x(m)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {m}
          </text>
        ))}
        <text x={PAD.l + PW / 2} y={H - 8} textAnchor="middle" className="fig-note">
          arterieller Mitteldruck (mmHg)
        </text>

        <path d={path.join(' ')} fill="none" stroke="var(--fig-art)" strokeWidth="2.6" />
        <line x1={x(map)} x2={x(map)} y1={PAD.t} y2={PAD.t + PH} stroke="var(--fig-line)" strokeWidth="1.4" strokeDasharray="4 3" />
        <circle cx={x(map)} cy={y(rel)} r="5.5" fill="var(--fig-art)" />
        <text x={x(map) + (map > 170 ? -10 : 10)} y={y(rel) + 24} textAnchor={map > 170 ? 'end' : 'start'} className="fig-value">
          {de(rel * 100)} % des normalen Flusses
        </text>
      </svg>

      <div className="readout">
        <div>
          <span className="muted small">Glomerulärer Kapillardruck</span>
          <strong>{de(capillary)} mmHg</strong>
          <span className="muted small">treibende Kraft</span>
        </div>
        <div>
          <span className="muted small">Effektiver Filtrationsdruck</span>
          <strong className={nfp <= 0 ? 'right' : ''}>{de(nfp)} mmHg</strong>
          <span className="muted small">Kapillardruck − onkotisch − Bowman</span>
        </div>
        <div>
          <span className="muted small">Geschätzte GFR</span>
          <strong className={gfr < 60 ? 'right' : ''}>{de(gfr)} ml/min</strong>
          <span className="muted small">normal etwa 120 ml/min</span>
        </div>
      </div>

      <div className="controls">
        <Slider label="Arterieller Mitteldruck" value={map} min={MAP_MIN} max={MAP_MAX} step={1} unit="mmHg" onChange={setMap} />
        <Slider label="Onkotischer Druck im Kapillar" value={oncotic} min={10} max={40} step={1} unit="mmHg" onChange={setOncotic} />
        <Slider label="Druck in der Bowman-Kapsel" value={bowman} min={5} max={40} step={1} unit="mmHg" onChange={setBowman} />
      </div>
    </Figure>
  )
}
