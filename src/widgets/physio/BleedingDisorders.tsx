import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Angeborene und erworbene Gerinnungsstörungen lassen sich an vier Befunden
 * auseinanderhalten: Thrombozytenzahl, Quick, aPTT und Fibrinogen.
 */

const W = 700
const ROW = 42
const P = { l: 214, t: 92 }
const COLS = [
  { id: 'thrombo', label: 'Thrombozyten', x: 228 },
  { id: 'quick', label: 'Quick / INR', x: 336 },
  { id: 'aptt', label: 'aPTT', x: 436 },
  { id: 'fib', label: 'Fibrinogen', x: 528 },
  { id: 'dd', label: 'D-Dimere', x: 628 },
]

type Level = 'hoch' | 'normal' | 'niedrig' | 'verlängert'

interface Disorder {
  id: string
  label: string
  values: Record<string, Level>
  leit: string
}

const DISORDERS: Disorder[] = [
  {
    id: 'haemophilie_a',
    label: 'Hämophilie A',
    values: { thrombo: 'normal', quick: 'normal', aptt: 'verlängert', fib: 'normal', dd: 'normal' },
    leit: 'X-chromosomal; Gelenk- und Muskelblutungen, keine Schleimhautblutungen. Desmopressin nur bei milder Form, sonst Faktorkonzentrat.',
  },
  {
    id: 'vwd',
    label: 'von-Willebrand-Syndrom',
    values: { thrombo: 'normal', quick: 'normal', aptt: 'verlängert', fib: 'normal', dd: 'normal' },
    leit: 'häufigste angeborene Blutungsneigung, etwa ein Prozent der Bevölkerung; Schleimhaut- und Nachblutungen. Typ 1 spricht auf Desmopressin an, Typ 2B nicht.',
  },
  {
    id: 'itp',
    label: 'Immunthrombozytopenie',
    values: { thrombo: 'niedrig', quick: 'normal', aptt: 'normal', fib: 'normal', dd: 'normal' },
    leit: 'Petechien und Schleimhautblutungen; Thrombozytenkonzentrate wirken nur kurz, weil sie ebenso abgebaut werden.',
  },
  {
    id: 'leber',
    label: 'Lebersynthesestörung',
    values: { thrombo: 'niedrig', quick: 'verlängert', aptt: 'verlängert', fib: 'niedrig', dd: 'normal' },
    leit: 'Faktoren und Inhibitoren fallen gemeinsam ab; die INR misst nur eine Seite und sagt wenig über das Blutungsrisiko.',
  },
  {
    id: 'vka',
    label: 'Vitamin-K-Antagonist',
    values: { thrombo: 'normal', quick: 'verlängert', aptt: 'verlängert', fib: 'normal', dd: 'normal' },
    leit: 'II, VII, IX und X vermindert; Aufhebung mit Prothrombinkomplexkonzentrat und Vitamin K, nicht mit Plasma allein.',
  },
  {
    id: 'dic',
    label: 'disseminierte intravasale Gerinnung',
    values: { thrombo: 'niedrig', quick: 'verlängert', aptt: 'verlängert', fib: 'niedrig', dd: 'hoch' },
    leit: 'Verbrauch und Fibrinolyse gleichzeitig; behandelt wird die Ursache, die Gerinnung nur bei Blutung.',
  },
  {
    id: 'dilution',
    label: 'Verdünnungskoagulopathie',
    values: { thrombo: 'niedrig', quick: 'verlängert', aptt: 'verlängert', fib: 'niedrig', dd: 'normal' },
    leit: 'Fibrinogen fällt als Erstes unter den kritischen Wert von 1,5 g/l, lange bevor Quick und aPTT auffällig werden.',
  },
  {
    id: 'urämie',
    label: 'urämische Thrombozytopathie',
    values: { thrombo: 'normal', quick: 'normal', aptt: 'normal', fib: 'normal', dd: 'normal' },
    leit: 'die Zahl stimmt, die Funktion nicht; Desmopressin und Dialyse helfen, Thrombozytenkonzentrate kaum.',
  },
]

const H = P.t + DISORDERS.length * ROW + 72

const MARK: Record<Level, { fill: string; text: string }> = {
  hoch: { fill: 'var(--fig-art)', text: '↑' },
  niedrig: { fill: 'var(--fig-ven)', text: '↓' },
  verlängert: { fill: 'var(--fig-cond)', text: '↑' },
  normal: { fill: 'var(--fig-line)', text: '–' },
}

/** Text auf Zeilen umbrechen, ohne Wörter zu zerschneiden. */
function wrap(text: string, max: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > max) {
      lines.push(line)
      line = word
    } else {
      line = line ? line + ' ' + word : word
    }
  }
  if (line) lines.push(line)
  return lines
}

export default function BleedingDisorders(props: FigureProps) {
  const [sel, setSel] = useState('vwd')
  const current = DISORDERS.find((d) => d.id === sel)!

  return (
    <Figure title="Gerinnungsstörungen im Befundmuster" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Befundmuster der Gerinnungsstörungen, ausgewählt ${current.label}`}>
        <text x={16} y={26} className="fig-label">
          Vier Globalbefunde trennen die häufigen Störungen
        </text>
        <text x={16} y={46} className="fig-note">
          ↓ vermindert · ↑ erhöht oder verlängert · – unauffällig
        </text>
        {COLS.map((c) => (
          <text key={c.id} x={c.x} y={P.t - 18} textAnchor="middle" className="fig-label">
            {c.label}
          </text>
        ))}
        {DISORDERS.map((d, i) => {
          const y = P.t + i * ROW
          const active = d.id === sel
          return (
            <g key={d.id} onClick={() => setSel(d.id)} style={{ cursor: 'pointer' }}>
              <rect
                x={14}
                y={y - 14}
                width={W - 28}
                height={ROW - 6}
                rx={4}
                fill={active ? 'var(--brand-soft)' : i % 2 ? 'var(--fig-fill)' : 'transparent'}
                stroke={active ? 'var(--brand)' : 'transparent'}
                strokeWidth={1.2}
              />
              <text x={26} y={y + 5} className="fig-label">
                {d.label}
              </text>
              {COLS.map((c) => {
                const m = MARK[d.values[c.id]]
                return (
                  <g key={c.id}>
                    <circle cx={c.x} cy={y} r={11} style={{ fill: m.fill }} opacity={d.values[c.id] === 'normal' ? 0.18 : 0.75} />
                    <text x={c.x} y={y + 5} textAnchor="middle" className="fig-value" style={{ fill: d.values[c.id] === 'normal' ? 'var(--muted)' : 'var(--surface)' }}>
                      {m.text}
                    </text>
                  </g>
                )
              })}
            </g>
          )
        })}
        <text x={16} y={H - 46} className="fig-label">
          {current.label}
        </text>
        {wrap(current.leit, 108).map((line, i) => (
          <text key={line} x={16} y={H - 28 + i * 15} className="fig-note">
            {line}
          </text>
        ))}
      </svg>

      <div className="controls">
        <div className="segmented">
          {DISORDERS.map((d) => (
            <button key={d.id} type="button" className={d.id === sel ? 'is-active' : ''} onClick={() => setSel(d.id)}>
              {d.label}
            </button>
          ))}
        </div>
        <p className="fig-note">
          Hämophilie A und von-Willebrand-Syndrom zeigen dasselbe Globalmuster. Unterschieden werden sie an der
          Blutungsart und an der Einzelbestimmung: Faktor VIII allein vermindert spricht für die Hämophilie, ein
          vermindertes von-Willebrand-Antigen mit verminderter Ristocetin-Kofaktor-Aktivität für das von-Willebrand-Syndrom.
        </p>
      </div>
    </Figure>
  )
}
