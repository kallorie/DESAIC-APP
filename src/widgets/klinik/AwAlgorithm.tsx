import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Stufenalgorithmus für die unerwartet schwierige Intubation beim Erwachsenen
 * (Plan A bis D), vereinfacht in Anlehnung an die Leitlinien der Difficult
 * Airway Society und die S1-Leitlinie Atemwegsmanagement der DGAI.
 */

const W = 720
const H = 520

interface BoxProps {
  x: number
  y: number
  w: number
  h: number
  title: string
  lines: string[]
  tone?: 'main' | 'ok' | 'alarm'
}

function Box({ x, y, w, h, title, lines, tone = 'main' }: BoxProps) {
  const stroke = tone === 'alarm' ? 'var(--fig-art)' : tone === 'ok' ? 'var(--fig-ven)' : 'var(--fig-line)'
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={tone === 'alarm' ? 'var(--fig-muscle)' : 'var(--surface)'} stroke={stroke} strokeWidth={tone === 'main' ? 1.2 : 2} />
      <text x={x + 10} y={y + 18} className="fig-label">
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={i} x={x + 10} y={y + 34 + i * 14} className="fig-note">
          {l}
        </text>
      ))}
    </g>
  )
}

function Arrow({ x1, y1, x2, y2, label }: { x1: number; y1: number; x2: number; y2: number; label?: string }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--fig-line)" strokeWidth="1.4" markerEnd="url(#aw-alg-arrow)" />
      {label && (
        <text x={(x1 + x2) / 2 + 6} y={(y1 + y2) / 2 + 4} className="fig-note">
          {label}
        </text>
      )}
    </g>
  )
}

export default function AwAlgorithm(props: FigureProps) {
  const L = 20
  const LW = 360
  const R = 450
  const RW = 250
  return (
    <Figure title="Unerwartet schwierige Intubation: Plan A bis D" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Algorithmus Plan A Intubation, Plan B supraglottischer Atemweg, Plan C Maskenbeatmung, Plan D Notfallkoniotomie">
        <defs>
          <marker id="aw-alg-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        <Box x={L} y={10} w={LW} h={86} title="Plan A: Maskenbeatmung und Intubation" lines={['optimale Lagerung, Präoxygenierung, apnoeische Oxygenierung', 'vollständige Relaxierung, Videolaryngoskop, Bougie', 'höchstens 3 Versuche (+1 durch die erfahrenste Person)']} />
        <Box x={R} y={18} w={RW} h={70} title="Erfolg" tone="ok" lines={['Tubuslage mit Kapnographie', 'bestätigen (sechs Atemzüge)']} />
        <Arrow x1={L + LW} y1={53} x2={R - 4} y2={53} />
        <Arrow x1={L + LW / 2} y1={96} x2={L + LW / 2} y2={130} label="Intubation misslingt: Hilfe rufen" />

        <Box x={L} y={132} w={LW} h={86} title="Plan B: supraglottischer Atemweg" lines={['Larynxmaske der 2. Generation', 'höchstens 3 Versuche', 'Oxygenierung über SGA möglich?']} />
        <Box x={R} y={124} w={RW} h={102} title="Innehalten und entscheiden" tone="ok" lines={['• Patient aufwachen lassen', '• fiberoptisch über SGA intubieren', '• Eingriff mit SGA fortsetzen (selten)', '• chirurgischer Atemweg']} />
        <Arrow x1={L + LW} y1={175} x2={R - 4} y2={175} label="ja" />
        <Arrow x1={L + LW / 2} y1={218} x2={L + LW / 2} y2={252} label="nein" />

        <Box x={L} y={254} w={LW} h={86} title="Plan C: letzter Versuch Maskenbeatmung" lines={['zwei Personen, Guedel- oder Wendl-Tubus', 'vollständige Relaxierung sicherstellen', 'Oxygenierung möglich?']} />
        <Box x={R} y={262} w={RW} h={70} title="Aufwachen lassen" tone="ok" lines={['Relaxans antagonisieren', '(Rocuronium: Sugammadex 16 mg/kg)']} />
        <Arrow x1={L + LW} y1={297} x2={R - 4} y2={297} label="ja" />
        <Arrow x1={L + LW / 2} y1={340} x2={L + LW / 2} y2={374} label="nein: CICO ausrufen" />

        <Box x={L} y={376} w={LW} h={100} tone="alarm" title="Plan D: Notfallkoniotomie (front of neck access)" lines={['Skalpell, Bougie, Tubus 6,0 mm mit Cuff', 'Kopf überstreckt, Relaxierung vollständig', 'O₂ weiter über Maske/SGA von oben', 'Lage mit Kapnographie bestätigen']} />
        <text x={R} y={410} className="fig-note">
          Grundsatz bei jedem Schritt:
        </text>
        <text x={R} y={426} className="fig-label">
          Oxygenierung vor Intubation.
        </text>
        <text x={R} y={444} className="fig-note">
          Wiederholte Versuche derselben Technik
        </text>
        <text x={R} y={458} className="fig-note">
          verursachen Schwellung und Blutung.
        </text>
        <text x={L} y={505} className="fig-note">
          SGA supraglottischer Atemweg · CICO cannot intubate, cannot oxygenate
        </text>
      </svg>
    </Figure>
  )
}
