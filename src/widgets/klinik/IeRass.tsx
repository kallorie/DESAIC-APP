import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { RASS_LEVELS, rassAssess } from './models/icuweitere'

/**
 * Richmond Agitation-Sedation Scale mit Zielbereich der Analgosedierung
 * (RASS 0 bis −1) und der Grenze, ab der die CAM-ICU nicht durchführbar ist.
 */

const W = 720
const N = RASS_LEVELS.length
const CW = (W - 20) / N
const ordered = [...RASS_LEVELS].reverse()
const cellX = (score: number) => 10 + ordered.findIndex((l) => l.score === score) * CW

export default function IeRass(props: FigureProps) {
  const [score, setScore] = useState(-3)
  const a = rassAssess(score)
  const color = a.zone === 'Ziel' ? 'var(--brand)' : a.zone === 'agitiert' ? 'var(--bad)' : 'var(--fig-cond)'
  const xTarget = cellX(-1)
  const xCam = cellX(-3)
  return (
    <Figure title="Richmond Agitation-Sedation Scale" interactive {...props}>
      <svg viewBox={`0 0 ${W} 230`} className="chart" role="img" aria-label={`RASS ${score}: ${a.level.label}, ${a.zone}`}>
        <rect
          x={xTarget - 3}
          y={20}
          width={2 * CW + 6}
          height={96}
          rx={10}
          fill="none"
          stroke="var(--brand)"
          strokeWidth={2}
          strokeDasharray="5 4"
        />
        <text x={xTarget + CW} y={14} textAnchor="middle" className="fig-note" style={{ fill: 'var(--brand)' }}>
          Ziel der Regel
        </text>
        {ordered.map((l, i) => {
          const on = l.score === score
          const x0 = 10 + i * CW
          const words = l.label.split(' ')
          return (
            <g key={l.score}>
              <rect
                x={x0 + 3}
                y={26}
                width={CW - 6}
                height={84}
                rx={7}
                fill={on ? `color-mix(in srgb, ${color} 20%, var(--surface))` : 'var(--surface)'}
                stroke={on ? color : 'var(--fig-line)'}
                strokeWidth={on ? 2.5 : 1}
              />
              <text x={x0 + CW / 2} y={54} textAnchor="middle" className="fig-value" style={{ fontSize: 17 }}>
                {l.score > 0 ? `+${l.score}` : l.score < 0 ? `−${-l.score}` : '0'}
              </text>
              {(words.length > 2 ? [words.slice(0, 2).join(' '), words[2]] : words).map((w, k) => (
                <text key={k} x={x0 + CW / 2} y={78 + k * 14} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
                  {w}
                </text>
              ))}
            </g>
          )
        })}
        <line x1={xCam - 1} x2={xCam - 1} y1={118} y2={140} stroke="var(--fig-line)" strokeWidth={1.5} />
        <text x={xCam + 4} y={136} className="fig-note">
          ab hier CAM-ICU durchführbar →
        </text>
        <text x={xCam - 6} y={136} textAnchor="end" className="fig-note">
          ← nur Weckbarkeit prüfbar
        </text>
        <text x={10} y={176} className="fig-value" style={{ fontSize: 17, fill: color }}>
          RASS {score > 0 ? `+${score}` : score < 0 ? `−${-score}` : '0'}: {a.level.label}
        </text>
        <text x={10} y={198} className="fig-note">
          {a.level.desc}
        </text>
        <text x={10} y={220} className="fig-label">
          {a.zone === 'Ziel'
            ? 'Zielbereich: wach, ruhig, kooperativ'
            : a.zone === 'agitiert'
              ? 'Ursache suchen: Schmerz, Delir, Entzug, Hypoxie; dann gezielt behandeln'
              : 'Tiefer als nötig: Sedativa reduzieren, sofern keine Indikation zur tiefen Sedierung'}
        </text>
      </svg>
      <div className="controls">
        <Slider label="RASS" min={-5} max={4} step={1} value={score} onChange={setScore} format={(v) => (v > 0 ? `+${v}` : `${v}`)} />
        <p className="muted small">
          Tiefe Sedierung ist nur bei eigener Indikation gerechtfertigt, etwa bei erhöhtem Hirndruck, schwerem ARDS mit Relaxierung oder
          Status epilepticus. Sonst gilt: erst Analgesie, dann nur so viel Sedierung wie nötig; der RASS wird mindestens alle 8 h
          dokumentiert.
        </p>
      </div>
    </Figure>
  )
}
