import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { CHILD_TRAUMA_RULES, compensationCurve, decompensationPoint } from './models/trauma'

const W = 720
const H = 300
const X0 = 58
const X1 = 680
const Y0 = 250
const Y1 = 40

/** Warum das verletzte Kind den Blutdruck lange hält und dann plötzlich abfällt. */
export default function TraumaChildShock(props: FigureProps) {
  const [loss, setLoss] = useState(25)
  const child = compensationCurve('kind')
  const adult = compensationCurve('erwachsen')
  const x = (l: number) => X0 + (l / 45) * (X1 - X0)
  const y = (v: number) => Y0 - (v / 200) * (Y0 - Y1)
  const at = (c: typeof child) => c.reduce((a, b) => (Math.abs(b.loss - loss) < Math.abs(a.loss - loss) ? b : a))
  const c = at(child)
  const a = at(adult)
  const knee = decompensationPoint('kind')
  const line = (data: typeof child, key: 'hr' | 'sys') => data.map((p) => `${x(p.loss)},${y(p[key])}`).join(' ')

  return (
    <Figure title="Kreislaufreserve des Kindes" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Bei ${loss} Prozent Blutverlust systolisch ${Math.round(c.sys)} mmHg beim Kind`}>
        {[0, 50, 100, 150, 200].map((v) => (
          <g key={v}>
            <line x1={X0} y1={y(v)} x2={X1} y2={y(v)} className="grid" />
            <text x={X0 - 8} y={y(v) + 4} className="tick" textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        {[0, 10, 20, 30, 40].map((v) => (
          <text key={v} x={x(v)} y={Y0 + 18} className="tick" textAnchor="middle">
            {v}
          </text>
        ))}
        <text x={X0} y={Y0 + 36} className="axis-label">
          Blutverlust in Prozent des Blutvolumens
        </text>
        <text x={16} y={30} className="axis-label">
          Herzfrequenz /min und systolischer Druck mmHg
        </text>

        <line x1={x(knee)} y1={Y1} x2={x(knee)} y2={Y0} stroke="var(--fig-cond)" strokeWidth={1.2} strokeDasharray="4 3" />
        <text x={x(knee) + 6} y={Y1 + 14} className="fig-note">
          Kind: Dekompensation ab etwa {knee} %
        </text>

        <polyline points={line(child, 'sys')} fill="none" stroke="var(--fig-art)" strokeWidth={2.2} />
        <polyline points={line(adult, 'sys')} fill="none" stroke="var(--fig-art)" strokeWidth={1.4} strokeDasharray="5 4" />
        <polyline points={line(child, 'hr')} fill="none" stroke="var(--fig-ven)" strokeWidth={2.2} />
        <polyline points={line(adult, 'hr')} fill="none" stroke="var(--fig-ven)" strokeWidth={1.4} strokeDasharray="5 4" />
        <circle cx={x(loss)} cy={y(c.sys)} r={5} fill="var(--fig-art)" />
        <circle cx={x(loss)} cy={y(c.hr)} r={5} fill="var(--fig-ven)" />

        <text x={X1 - 230} y={Y1 + 4} className="fig-note">
          durchgezogen: Kind · gestrichelt: Erwachsener
        </text>
        <text x={X1 - 230} y={Y1 + 20} className="fig-value" style={{ fontSize: 13, fill: 'var(--fig-art)' }}>
          Kind systolisch {Math.round(c.sys)} mmHg
        </text>
        <text x={X1 - 230} y={Y1 + 38} className="fig-value" style={{ fontSize: 13, fill: 'var(--fig-ven)' }}>
          Kind Herzfrequenz {Math.round(c.hr)} /min
        </text>
        <text x={X1 - 230} y={Y1 + 56} className="fig-note">
          Erwachsener: {Math.round(a.sys)} mmHg, {Math.round(a.hr)} /min
        </text>
      </svg>

      <div className="controls">
        <Slider label="Blutverlust" value={loss} min={0} max={45} step={1} unit="%" onChange={setLoss} />
        <p className="fig-note">
          {loss < knee
            ? 'Das Kind hält den Druck durch Tachykardie und Vasokonstriktion: Eine normale Blutdruckmessung schließt einen erheblichen Verlust nicht aus.'
            : 'Jenseits des Knickpunkts fällt der Druck steil ab; von hier an bleiben nur Minuten bis zum Kreislaufstillstand.'}
        </p>
        <ul className="muted small">
          {CHILD_TRAUMA_RULES.map((r) => (
            <li key={r.topic}>
              <strong>{r.topic}:</strong> {r.rule}
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
