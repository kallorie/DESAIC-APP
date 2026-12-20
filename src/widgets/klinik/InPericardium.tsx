import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { fixedStrokeOutput, PERICARDIAL_ENTITIES, type PericardialEntity } from './models/innere'

const W = 720
const H = 250
const X0 = 60
const X1 = 700
const Y0 = 150
const Y1 = 30

/** Kurvenform des zentralvenösen Drucks über zwei Herzzyklen. */
function wave(id: PericardialEntity['id']): string {
  const pts: [number, number][] = []
  const cycles = 2
  const n = 160
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * cycles
    const p = t % 1
    let v: number
    if (id === 'tamponade') {
      // a-Welle, tiefe x-Senke, flache v-Welle, keine y-Senke
      v = 0.75 + 0.25 * Math.cos(2 * Math.PI * p) - 0.45 * Math.exp(-(((p - 0.3) / 0.08) ** 2))
    } else {
      // a-Welle, x-Senke, steile y-Senke mit frühdiastolischem Stopp
      v =
        0.75 +
        0.2 * Math.cos(2 * Math.PI * p) -
        0.3 * Math.exp(-(((p - 0.28) / 0.07) ** 2)) -
        0.55 * Math.exp(-(((p - 0.62) / 0.05) ** 2))
    }
    pts.push([X0 + (i / n) * (X1 - X0), Y0 - v * (Y0 - Y1)])
  }
  return pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
}

/** Tamponade und konstriktive Perikarditis im Vergleich. */
export default function InPericardium(props: FigureProps) {
  const [id, setId] = useState<PericardialEntity['id']>('tamponade')
  const [rate, setRate] = useState(110)
  const e = PERICARDIAL_ENTITIES.find((x) => x.id === id) ?? PERICARDIAL_ENTITIES[0]
  const sv = 34
  const co = fixedStrokeOutput(sv, rate)

  return (
    <Figure title="Perikardtamponade und konstriktive Perikarditis" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${e.label}, Herzzeitvolumen ${de(co, 1)} Liter je Minute`}>
        <text x={16} y={20} className="fig-label">
          Zentralvenöser Druck über zwei Herzzyklen
        </text>
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="var(--fig-line)" strokeWidth={0.8} />
        <polyline points={wave(id)} fill="none" stroke="var(--fig-ven)" strokeWidth={2.4} />
        <text x={X0 - 8} y={Y1 + 6} textAnchor="end" className="tick">
          hoch
        </text>
        <text x={X0 - 8} y={Y0} textAnchor="end" className="tick">
          niedrig
        </text>
        <text x={16} y={Y0 + 26} className="fig-note">
          {id === 'tamponade'
            ? 'Die y-Senke fehlt: In der Diastole kann kein Blut mehr nachströmen.'
            : 'Steile y-Senke mit abruptem Stopp: Die frühe Füllung ist frei, dann greift die starre Hülle.'}
        </text>
        <text x={16} y={Y0 + 48} className="fig-note">
          Pulsus paradoxus: {e.pulsusParadoxus}
        </text>
        <text x={16} y={Y0 + 70} className="fig-note">
          Füllung: {e.filling}
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          {PERICARDIAL_ENTITIES.map((x) => (
            <button key={x.id} type="button" className={id === x.id ? 'on' : ''} onClick={() => setId(x.id)}>
              {x.label}
            </button>
          ))}
        </div>
        <Slider label="Herzfrequenz" min={50} max={150} step={5} value={rate} onChange={setRate} unit="/min" />
        <div className="readout">
          <div>
            <span>Schlagvolumen (festgelegt)</span>
            <strong>{sv} ml</strong>
          </div>
          <div>
            <span>Herzzeitvolumen</span>
            <strong>{de(co, 1)} l/min</strong>
          </div>
        </div>
        <p className="fig-note">
          Bei behinderter Füllung ist das Schlagvolumen nahezu fix: Das Herzzeitvolumen hängt fast nur noch an der
          Frequenz. Eine Bradykardie wird deshalb schlecht vertragen.
        </p>
        <p className="fig-note">Anästhesie: {e.anaesthesia}</p>
      </div>
    </Figure>
  )
}
