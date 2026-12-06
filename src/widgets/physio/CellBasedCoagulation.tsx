import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/scale'
import { HAEMOSTASIS_PHASES } from './models/haemostase'

/**
 * Das zellbasierte Modell löst das alte Kaskadenschema ab: Die Gerinnung
 * läuft auf Zelloberflächen ab, und der weitaus größte Teil des Thrombins
 * entsteht erst in der dritten Phase auf dem aktivierten Thrombozyten.
 */

const W = 700
const H = 400
const BOX_W = 206
const BOX_H = 176
const BOX_Y = 86
const GAP = 22

/** Thrombinmenge als kumulativer Anteil über den drei Phasen. */
const CUM = HAEMOSTASIS_PHASES.reduce<number[]>((acc, p) => [...acc, (acc.at(-1) ?? 0) + p.thrombinShare], [])

export default function CellBasedCoagulation(props: FigureProps) {
  const [sel, setSel] = useState('propagation')
  const idx = HAEMOSTASIS_PHASES.findIndex((p) => p.id === sel)
  const current = HAEMOSTASIS_PHASES[idx]

  const barY = BOX_Y + BOX_H + 44
  const barX = 16
  const barW = W - 32

  return (
    <Figure title="Zellbasiertes Modell der Hämostase" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Zellbasiertes Modell, Phase ${current.label}`}>
        <text x={16} y={26} className="fig-label">
          Drei Phasen auf zwei Oberflächen
        </text>
        <text x={16} y={46} className="fig-note">
          Die Breite des Balkens zeigt, wie viel Thrombin in der jeweiligen Phase entsteht.
        </text>

        {HAEMOSTASIS_PHASES.map((p, i) => {
          const x = 16 + i * (BOX_W + GAP)
          const active = p.id === sel
          return (
            <g key={p.id} onClick={() => setSel(p.id)} style={{ cursor: 'pointer' }}>
              <rect
                x={x}
                y={BOX_Y}
                width={BOX_W}
                height={BOX_H}
                rx={6}
                fill={active ? 'var(--brand-soft)' : 'var(--fig-fill)'}
                stroke={active ? 'var(--brand)' : 'var(--fig-line)'}
                strokeWidth={active ? 1.4 : 0.8}
              />
              <text x={x + 14} y={BOX_Y + 24} className="fig-label">
                {i + 1}. {p.label}
              </text>
              <text x={x + 14} y={BOX_Y + 42} className="fig-note" style={{ fill: 'var(--fig-art)' }}>
                {p.cell}
              </text>
              {p.steps.map((s, j) => (
                <g key={s}>
                  <circle cx={x + 20} cy={BOX_Y + 64 + j * 26} r={2.6} fill="var(--fig-line)" />
                  <text x={x + 30} y={BOX_Y + 68 + j * 26} className="fig-note">
                    {s}
                  </text>
                </g>
              ))}
              {i < HAEMOSTASIS_PHASES.length - 1 && (
                <path
                  d={`M${x + BOX_W + 4},${BOX_Y + BOX_H / 2}l${GAP - 8},0`}
                  stroke="var(--fig-line)"
                  strokeWidth={1.6}
                  markerEnd="url(#cbc-arrow)"
                />
              )}
            </g>
          )
        })}

        <defs>
          <marker id="cbc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {/* Thrombinbalken */}
        <rect x={barX} y={barY} width={barW} height={26} rx={3} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={0.7} />
        {HAEMOSTASIS_PHASES.map((p, i) => {
          const x0 = barX + ((CUM[i] - p.thrombinShare) / 100) * barW
          const w = (p.thrombinShare / 100) * barW
          return (
            <g key={p.id}>
              <rect x={x0} y={barY} width={w} height={26} fill="var(--fig-art)" opacity={0.3 + i * 0.3} />
              {p.thrombinShare > 8 && (
                <text x={x0 + w / 2} y={barY + 18} textAnchor="middle" className="fig-value" style={{ fill: 'var(--surface)' }}>
                  {de(p.thrombinShare, 0)} %
                </text>
              )}
            </g>
          )
        })}
        <text x={barX} y={barY + 44} className="fig-note">
          Anteil am gebildeten Thrombin: Initiation, Amplifikation, Propagation
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          {HAEMOSTASIS_PHASES.map((p) => (
            <button key={p.id} type="button" className={p.id === sel ? 'is-active' : ''} onClick={() => setSel(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
        <p className="fig-note">
          Aus dem Modell folgt zweierlei: Ohne Thrombozyten gibt es keine nennenswerte Thrombinbildung, auch wenn alle
          Faktoren vorhanden sind, und die Globaltests messen nur die Initiation, also die ersten fünf Prozent. Das
          erklärt, warum eine normale Prothrombinzeit eine schwere Blutungsneigung nicht ausschließt.
        </p>
      </div>
    </Figure>
  )
}
