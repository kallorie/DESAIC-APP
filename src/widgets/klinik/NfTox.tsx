import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { toxidromeMatch, type ToxSigns } from './models/notfaelle'

/**
 * Zuordnung klinischer Befunde zu den klassischen Toxidromen mit
 * Beispielen und Antidot bzw. Leitmaßnahme.
 */

type Key = keyof ToxSigns
const ROWS: { key: Key; label: string; opts: [string, string][] }[] = [
  {
    key: 'pupils',
    label: 'Pupillen',
    opts: [
      ['eng', 'eng'],
      ['normal', 'normal'],
      ['weit', 'weit'],
    ],
  },
  {
    key: 'mental',
    label: 'Bewusstsein',
    opts: [
      ['niedrig', 'somnolent'],
      ['normal', 'normal'],
      ['hoch', 'agitiert'],
    ],
  },
  {
    key: 'hr',
    label: 'Herzfrequenz',
    opts: [
      ['niedrig', 'niedrig'],
      ['normal', 'normal'],
      ['hoch', 'hoch'],
    ],
  },
  {
    key: 'rr',
    label: 'Atemfrequenz',
    opts: [
      ['niedrig', 'niedrig'],
      ['normal', 'normal'],
      ['hoch', 'hoch'],
    ],
  },
  {
    key: 'skin',
    label: 'Haut',
    opts: [
      ['trocken', 'trocken'],
      ['normal', 'normal'],
      ['feucht', 'schweißig'],
    ],
  },
  {
    key: 'bowel',
    label: 'Darmgeräusche',
    opts: [
      ['niedrig', 'vermindert'],
      ['normal', 'normal'],
      ['hoch', 'vermehrt'],
    ],
  },
]

export default function NfTox(props: FigureProps) {
  const [s, setS] = useState<ToxSigns>({ pupils: 'weit', mental: 'hoch', hr: 'hoch', rr: 'normal', skin: 'trocken', bowel: 'niedrig' })
  const ranked = toxidromeMatch(s)
  const best = ranked[0]
  return (
    <Figure title="Toxidrome" interactive {...props}>
      <div className="tox-rows">
        {ROWS.map((r) => (
          <div key={r.key} className="chips row">
            <span className="muted small" style={{ minWidth: '7.5em', alignSelf: 'center' }}>
              {r.label}
            </span>
            {r.opts.map(([v, label]) => (
              <button
                key={v}
                type="button"
                className={`chip ${s[r.key] === v ? 'on' : ''}`}
                onClick={() => setS({ ...s, [r.key]: v } as ToxSigns)}
              >
                {label}
              </button>
            ))}
          </div>
        ))}
      </div>
      <svg viewBox="0 0 720 250" className="chart" role="img" aria-label={`Wahrscheinlichstes Toxidrom: ${best.tox.label}`}>
        {ranked.map((m, i) => {
          const y0 = 12 + i * 34
          const top = i === 0 && m.score >= 0.6
          return (
            <g key={m.tox.id}>
              <text x={10} y={y0 + 17} className="fig-label" style={{ fontSize: 12 }}>
                {m.tox.label}
              </text>
              <rect x={160} y={y0 + 4} width={300} height={18} rx={4} fill="var(--fig-grid)" opacity={0.5} />
              <rect
                x={160}
                y={y0 + 4}
                width={300 * m.score}
                height={18}
                rx={4}
                fill={top ? 'var(--bad)' : 'var(--fig-line)'}
                opacity={top ? 0.85 : 0.5}
              />
              <text x={470} y={y0 + 17} className="fig-note">
                {Math.round(m.score * 100)} %
              </text>
            </g>
          )
        })}
        <text x={10} y={204} className="fig-note">
          {best.score >= 0.6
            ? `Am ehesten ${best.tox.label}: ${best.tox.examples}`
            : 'Kein eindeutiges Muster: Mischintoxikation oder andere Ursache bedenken'}
        </text>
        <text x={10} y={228} className="fig-label">
          {best.score >= 0.6 ? `Antidot / Leitmaßnahme: ${best.tox.antidote}` : 'Glukose, Temperatur, EKG, Blutgase, Spiegel'}
        </text>
      </svg>
      <div className="controls">
        <p className="muted small">
          Anticholinerg und sympathomimetisch ähneln sich; die trockene Haut trennt sie. Opioid und cholinerg haben beide enge Pupillen;
          Schweiß, Speichel und Durchfall sprechen für cholinerg. Die Prozentzahl gibt den Anteil übereinstimmender Merkmale an, nicht eine
          Wahrscheinlichkeit.
        </p>
      </div>
    </Figure>
  )
}
