import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { SHUNT_LESIONS, type ShuntLesion, inductionSpeed } from './models/pd'

/**
 * Shuntvitien und die Narkoseeinleitung: Ein Rechts-links-Shunt verzögert die
 * inhalative und beschleunigt die intravenöse Anflutung; der systemische
 * Widerstand entscheidet über die Shuntrichtung.
 */

const W = 720
const H = 300
const X0 = 150
const BAR = 240

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function PdShunt(props: FigureProps) {
  const [lesion, setLesion] = useState<ShuntLesion>(SHUNT_LESIONS[2])
  const [svr, setSvr] = useState(0)

  const inhalativ = inductionSpeed(lesion, 'inhalativ')
  const intravenoes = inductionSpeed(lesion, 'intravenös')
  const rightToLeft = lesion.id === 'rechts-links'
  // Ein Abfall des systemischen Widerstands verstärkt den Rechts-links-Shunt.
  const shunt = rightToLeft ? Math.max(0, Math.min(0.8, lesion.fraction - svr / 100)) : lesion.fraction
  const sat = rightToLeft ? Math.round(100 - shunt * 45) : 99
  const danger = rightToLeft && sat < 80

  const rows = [
    { t: 'inhalative Einleitung', v: inhalativ },
    { t: 'intravenöse Einleitung', v: intravenoes },
  ]

  return (
    <Figure title="Shuntvitien: Einleitung und Shuntrichtung" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${lesion.label}, Sättigung ${sat} Prozent`}>
        <text x={20} y={26} className="fig-label">
          Anflutungsgeschwindigkeit, bezogen auf das herzgesunde Kind
        </text>
        {rows.map((r, i) => {
          const y = 52 + i * 46
          const width = Math.max(3, (r.v / 1.5) * BAR)
          const fast = r.v > 1.02
          const slow = r.v < 0.98
          return (
            <g key={r.t}>
              <text x={20} y={y + 16} className="fig-note">
                {r.t}
              </text>
              <rect x={X0} y={y} width={width} height={22} rx={4} fill={slow ? 'var(--bad)' : fast ? 'var(--brand)' : 'var(--fig-ven)'} opacity={0.75} />
              <text x={X0 + width + 10} y={y + 17} className="fig-value" style={{ fontSize: 13 }}>
                {de(r.v * 100)} %
              </text>
            </g>
          )
        })}
        <line x1={X0 + (1 / 1.5) * BAR} x2={X0 + (1 / 1.5) * BAR} y1={46} y2={146} stroke="var(--fig-line)" strokeDasharray="3 3" />
        <text x={X0 + (1 / 1.5) * BAR} y={160} textAnchor="middle" className="fig-note">
          herzgesundes Kind
        </text>

        <text x={20} y={196} className="fig-label">
          {rightToLeft ? 'Shuntfluss und Sättigung' : 'Keine zyanotische Komponente'}
        </text>
        {rightToLeft ? (
          <>
            <rect x={X0} y={206} width={Math.max(3, shunt * 300)} height={22} rx={4} fill="var(--fig-ven)" opacity={0.75} />
            <text x={X0 + Math.max(3, shunt * 300) + 10} y={223} className="fig-value" style={{ fontSize: 13, fill: danger ? 'var(--bad)' : 'var(--text)' }}>
              {de(shunt * 100)} % des Herzzeitvolumens umgehen die Lunge · SpO₂ etwa {de(sat)} %
            </text>
          </>
        ) : (
          <text x={X0} y={223} className="fig-note">
            Das Blut fließt vermehrt durch die Lunge; die Sättigung bleibt normal, die Lunge wird überflutet.
          </text>
        )}

        <text x={20} y={H - 28} className="fig-note">
          {lesion.label} · {lesion.example}
        </text>
        <text x={20} y={H - 8} className="fig-note" style={{ fill: danger ? 'var(--bad)' : 'var(--muted)' }}>
          {rightToLeft
            ? 'Jeder Abfall des systemischen Widerstands – Anästhetika, Hypovolämie – verstärkt den Rechts-links-Shunt und senkt die Sättigung.'
            : 'Ein Abfall des systemischen Widerstands vermindert den Links-rechts-Shunt und entlastet die Lunge.'}
        </text>
      </svg>
      <div className="controls">
        <div className="chips row">
          {SHUNT_LESIONS.map((l) => (
            <button key={l.id} type="button" className={l.id === lesion.id ? 'chip on' : 'chip'} onClick={() => setLesion(l)}>
              {l.label}
            </button>
          ))}
        </div>
        <Slider
          label="Änderung des systemischen Gefäßwiderstands"
          min={-30}
          max={30}
          step={5}
          value={svr}
          onChange={setSvr}
          format={(v) => (v === 0 ? 'unverändert' : `${v > 0 ? '+' : '−'}${Math.abs(v)} %`)}
        />
        <p className="muted small">
          Beim Rechts-links-Shunt wird der systemische Widerstand gehalten oder angehoben – mit Volumen, Noradrenalin oder Phenylephrin – und
          alles vermieden, was den pulmonalen Widerstand steigert: Hypoxie, Hyperkapnie, Azidose, Schmerz und hohe Beatmungsdrücke. Beim
          Links-rechts-Shunt gilt das Umgekehrte: Ein hoher systemischer Widerstand und ein niedriger pulmonaler überfluten die Lunge.
        </p>
      </div>
    </Figure>
  )
}
