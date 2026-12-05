import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Kreislauf aus Hypotonie und Myokardischämie bei eingeschränkter
 * Pumpfunktion: Die Narkoseeinleitung kann ihn anstoßen, Vasopressor und
 * Frequenzkontrolle durchbrechen ihn.
 */

const W = 680
const H = 400
const CX = 250
const CY = 205
const R = 135

const NODES = [
  { t: 'Blutdruckabfall', s: 'Vasodilatation, Sympathikolyse' },
  { t: 'Koronarperfusionsdruck ↓', s: 'diast. Aortendruck − LVEDP' },
  { t: 'Myokardischämie', s: 'subendokardial zuerst' },
  { t: 'Kontraktilität ↓', s: 'LVEDP ↑, Dilatation' },
  { t: 'Schlagvolumen ↓', s: 'HZV ↓' },
]

export default function CsIschemiaSpiral(props: FigureProps) {
  const pos = NODES.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / NODES.length
    return [CX + R * Math.cos(a), CY + R * Math.sin(a)] as const
  })
  return (
    <Figure title="Teufelskreis aus Hypotonie und Ischämie" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Kreislauf aus Blutdruckabfall, sinkendem Koronarperfusionsdruck, Ischämie, Kontraktilitätsverlust und Abfall des Schlagvolumens">
        <defs>
          <marker id="cs-sp" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-art)" />
          </marker>
          <marker id="cs-sp2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-ven)" />
          </marker>
        </defs>
        {pos.map(([x, y], i) => {
          const [x2, y2] = pos[(i + 1) % pos.length]
          const mx = (x + x2) / 2
          const my = (y + y2) / 2
          // leicht nach außen gebogener Pfeil zwischen den Knoten
          const ox = (mx - CX) * 0.25
          const oy = (my - CY) * 0.25
          const sx = x + (x2 - x) * 0.28
          const sy = y + (y2 - y) * 0.28
          const ex = x + (x2 - x) * 0.72
          const ey = y + (y2 - y) * 0.72
          return <path key={i} d={`M${sx},${sy} Q${mx + ox},${my + oy} ${ex},${ey}`} className="fig-art" markerEnd="url(#cs-sp)" />
        })}
        {pos.map(([x, y], i) => (
          <g key={NODES[i].t}>
            <rect x={x - 82} y={y - 22} width="164" height="44" rx="8" fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.2" />
            <text x={x} y={y - 3} textAnchor="middle" className="fig-label">{NODES[i].t}</text>
            <text x={x} y={y + 13} textAnchor="middle" className="fig-note">{NODES[i].s}</text>
          </g>
        ))}

        {/* Auslöser und Gegenmaßnahmen */}
        <text x="500" y="60" className="fig-label">Auslöser bei der Einleitung</text>
        {['Hypnotikum: Vasodilatation, negative Inotropie', 'Tachykardie: Diastolendauer ↓, O₂-Bedarf ↑', 'Hypovolämie, Nüchternheit', 'Beatmung: venöser Rückstrom ↓'].map((t, i) => (
          <text key={t} x="500" y={80 + i * 18} className="fig-note">• {t}</text>
        ))}
        <text x="500" y="200" className="fig-label">Durchbrechen</text>
        {['Vasopressor früh (Noradrenalin)', 'Frequenz senken, Sinusrhythmus erhalten', 'titrierte, reduzierte Hypnotikadosis', 'Inotropikum bei Pumpversagen'].map((t, i) => (
          <text key={t} x="500" y={220 + i * 18} className="fig-note">• {t}</text>
        ))}
        <path d="M494 230 C440 240 420 250 400 245" fill="none" stroke="var(--fig-ven)" strokeWidth="2" markerEnd="url(#cs-sp2)" />
      </svg>
    </Figure>
  )
}
