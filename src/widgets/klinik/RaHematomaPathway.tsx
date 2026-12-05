import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Vorgehen bei Verdacht auf spinales Hämatom oder epiduralen Abszess.
 */

const W = 700
const H = 400

function Box({ x, y, w, h, title, lines, tone }: { x: number; y: number; w: number; h: number; title: string; lines: string[]; tone: 'art' | 'ven' | 'neutral' }) {
  const stroke = tone === 'art' ? 'var(--fig-art)' : tone === 'ven' ? 'var(--fig-ven)' : 'var(--fig-line)'
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill="var(--surface)" stroke={stroke} strokeWidth="1.8" />
      <text x={x + 10} y={y + 18} className="fig-label">
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={l} x={x + 10} y={y + 34 + i * 14} className="fig-note" style={{ fontSize: 11 }}>
          {l}
        </text>
      ))}
    </g>
  )
}

const Arrow = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--fig-line)" strokeWidth="1.5" markerEnd="url(#ra-hp-arrow)" />
)

export default function RaHematomaPathway(props: FigureProps) {
  return (
    <Figure title="Neue neurologische Ausfälle nach rückenmarknaher Blockade" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Ablauf bei Verdacht auf spinales Hämatom oder Abszess">
        <defs>
          <marker id="ra-hp-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        <Box x={170} y={10} w={360} h={62} tone="neutral" title="Warnzeichen" lines={['neue oder zunehmende Beinschwäche, Taubheit,', 'Rückenschmerz, Blasen- oder Mastdarmstörung']} />
        <Arrow x1={350} y1={72} x2={350} y2={92} />
        <Box x={170} y={94} w={360} h={62} tone="neutral" title="Sofort" lines={['Epiduralinfusion stoppen, Neurostatus dokumentieren,', 'Gerinnung, Medikation und Zeitpunkte prüfen']} />
        <Arrow x1={300} y1={156} x2={180} y2={186} />
        <Arrow x1={400} y1={156} x2={520} y2={186} />
        <Box x={20} y={188} w={320} h={92} tone="art" title="Hämatom wahrscheinlich" lines={['Antikoagulation, schwierige/blutige Punktion,', 'Katheterentfernung unter Wirkspiegel;', 'Erstsymptom meist motorische Schwäche,', 'Beginn innerhalb von Stunden']} />
        <Box x={360} y={188} w={320} h={92} tone="ven" title="Abszess wahrscheinlich" lines={['Katheterliegedauer über Tage, Immunsuppression,', 'Diabetes; Fieber, Rückenschmerz, lokale', 'Entzündung; Entwicklung über Tage,', 'Infektparameter erhöht']} />
        <Arrow x1={180} y1={280} x2={300} y2={312} />
        <Arrow x1={520} y1={280} x2={400} y2={312} />
        <Box x={170} y={314} w={360} h={62} tone="art" title="Notfall-MRT ohne Verzögerung" lines={['Neurochirurgische Dekompression, beim Hämatom', 'möglichst innerhalb von 8 h; Abszess: plus Antibiose']} />
        <text x={20} y={H - 4} className="fig-note">
          Bessert sich eine motorische Schwäche nach Stopp der Infusion nicht innerhalb kurzer Zeit (Richtwert 1 h), wird nicht weiter abgewartet.
        </text>
      </svg>
    </Figure>
  )
}
