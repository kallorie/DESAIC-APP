import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Entwöhnung von der Herz-Lungen-Maschine: Voraussetzungen, schrittweise
 * Flussreduktion und Differenzialdiagnose der Kreislaufinsuffizienz nach EKZ.
 */

const W = 720
const H = 440

function Node({ x, y, w, h, title, lines, accent }: { x: number; y: number; w: number; h: number; title: string; lines: string[]; accent?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="7" fill="var(--surface)" stroke={accent ?? 'var(--fig-line)'} strokeWidth={accent ? 2 : 1.2} />
      <text x={x + 10} y={y + 18} className="fig-label">{title}</text>
      {lines.map((l, i) => (
        <text key={l} x={x + 10} y={y + 35 + i * 15} className="fig-note">{l}</text>
      ))}
    </g>
  )
}

export default function CsWeaning(props: FigureProps) {
  const arrow = (d: string) => <path d={d} fill="none" stroke="var(--fig-line)" strokeWidth="1.4" markerEnd="url(#cs-w)" />
  return (
    <Figure title="Entwöhnung von der extrakorporalen Zirkulation" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Ablauf der Entwöhnung von der Herz-Lungen-Maschine mit Differenzialdiagnose bei Kreislaufinsuffizienz">
        <defs>
          <marker id="cs-w" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        <Node x={20} y={14} w={330} h={124} title="Voraussetzungen prüfen" lines={[
          'Temperatur: Kern ≥ 36 °C, Wiedererwärmung abgeschlossen',
          'Rhythmus und Frequenz: Sinus oder Schrittmacher 80–90/min',
          'Beatmung wieder aufgenommen, Lunge gebläht',
          'Labor: K⁺, ionisiertes Ca²⁺, Hb, pH, Glukose',
          'Entlüftung des Herzens (TEE), Druckwandler genullt',
        ]} />
        <Node x={380} y={14} w={320} h={124} title="Schrittweise Flussreduktion" lines={[
          'venösen Rückfluss drosseln, Herz füllt sich',
          'Pumpfluss in Stufen senken, Füllung titrieren',
          'Beurteilung: MAP, Vorhofdrücke, TEE (LV, RV)',
          'stabil → Bypass aus, Dekanülierung, Protamin',
        ]} accent="var(--fig-art)" />
        {arrow('M350 76 L376 76')}
        {arrow('M540 138 L540 170')}
        <text x="360" y="186" textAnchor="middle" className="fig-label">instabil: Ursache eingrenzen</text>
        {arrow('M360 192 L110 222')}
        {arrow('M360 192 L280 222')}
        {arrow('M360 192 L450 222')}
        {arrow('M360 192 L620 222')}
        <Node x={20} y={226} w={168} h={120} title="Hypovolämie" lines={['kleiner LV im TEE', 'niedrige Füllungsdrücke', '→ Volumen aus der', '   HLM nachgeben']} />
        <Node x={196} y={226} w={168} h={120} title="LV-Versagen" lines={['LV dilatiert, EF ↓', 'Wandbewegungsstörung?', '→ Inotropika, Graft prüfen', '→ IABP, ECLS']} />
        <Node x={372} y={226} w={168} h={120} title="RV-Versagen" lines={['RV dilatiert, ZVD ↑', 'Luft in der RCA?', '→ PVR senken (iNO)', '→ Inotropie, Perfusions-', '   druck halten']} />
        <Node x={548} y={226} w={152} h={120} title="Vasoplegie" lines={['gute Pumpfunktion', 'SVR sehr niedrig', '→ Noradrenalin,', '   Vasopressin,', '   Methylenblau']} />
        <text x="360" y="380" textAnchor="middle" className="fig-note">Gelingt die Entwöhnung nicht, wird die EKZ wieder aufgenommen, das Herz entlastet (Reperfusion) und die Strategie angepasst.</text>
        <text x="360" y="398" textAnchor="middle" className="fig-note">Merkhilfe der Voraussetzungen: Temperatur – Rhythmus – Ventilation – Labor – Entlüftung – Monitoring.</text>
      </svg>
    </Figure>
  )
}
