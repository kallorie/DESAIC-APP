import Figure, { type FigureProps } from '../../components/Figure'
import { Root, SONO, SonoFrame, SonoLabel } from './rp/sono'

/**
 * Schematisches Ultraschallbild der supraklavikulären Region: Der Plexus liegt
 * als traubenartiges Bündel lateral und oberhalb der A. subclavia auf der
 * ersten Rippe; darunter die Pleura. Gezeichnete Darstellung.
 */

const X = 16
const Y = 16
const W = 460
const H = 290

const GRAPES = [
  [250, 128],
  [272, 120],
  [292, 132],
  [262, 146],
  [284, 152],
  [305, 148],
  [246, 160],
  [270, 168],
  [293, 172],
]

export default function RpSupraclavicularSono(props: FigureProps) {
  return (
    <Figure title="Supraklavikuläre Plexusanästhesie im Ultraschall" {...props}>
      <svg
        viewBox="0 0 720 322"
        className="chart"
        role="img"
        aria-label="Schematisches Sonobild: Plexus lateral der A. subclavia über der ersten Rippe und Pleura"
      >
        <SonoFrame x={X} y={Y} w={W} h={H} id="scb">
          <rect x={X} y={Y} width={W} height={30} fill={SONO.mid} opacity={0.55} />
          <rect x={X} y={Y + 30} width={W} height={70} fill="url(#speckle-scb)" />
          <circle cx={X + 190} cy={Y + 178} r={30} fill={SONO.fluid} stroke={SONO.bright} strokeWidth={1.6} />
          {GRAPES.map(([gx, gy], i) => (
            <Root key={i} cx={X + gx} cy={Y + gy} r={8} />
          ))}
          <path
            d={`M${X + 140},${Y + 222} Q${X + 210},${Y + 206} ${X + 280},${Y + 220}`}
            fill="none"
            stroke={SONO.bright}
            strokeWidth={5}
          />
          <path d={`M${X + 140},${Y + 226} L${X + 280},${Y + 226} L${X + 280},${Y + H} L${X + 140},${Y + H} Z`} fill={SONO.fluid} />
          <path d={`M${X},${Y + 236} Q${X + 70},${Y + 232} ${X + 140},${Y + 238}`} fill="none" stroke={SONO.bright} strokeWidth={2.4} />
          <path
            d={`M${X + 280},${Y + 238} Q${X + 370},${Y + 230} ${X + W},${Y + 240}`}
            fill="none"
            stroke={SONO.bright}
            strokeWidth={2.4}
          />
          <rect x={X} y={Y + 240} width={140} height={50} fill={SONO.soft} opacity={0.6} />
          <rect x={X + 280} y={Y + 242} width={180} height={50} fill={SONO.soft} opacity={0.6} />
          <line x1={X + W} y1={Y + 70} x2={X + 252} y2={Y + 196} stroke={SONO.needle} strokeWidth={2.2} />
        </SonoFrame>
        <SonoLabel x={X + 8} y={Y + 18}>
          medial
        </SonoLabel>
        <SonoLabel x={X + W - 8} y={Y + 18} anchor="end">
          lateral
        </SonoLabel>
        <SonoLabel x={X + 165} y={Y + 182}>
          A. subcl.
        </SonoLabel>
        <SonoLabel x={X + 250} y={Y + 102}>
          Plexus
        </SonoLabel>
        <SonoLabel x={X + 180} y={Y + 255}>
          1. Rippe
        </SonoLabel>
        <SonoLabel x={X + 20} y={Y + 262}>
          Pleura
        </SonoLabel>
        <SonoLabel x={X + 214} y={Y + 210}>
          „Corner pocket“
        </SonoLabel>

        <g transform="translate(500 40)">
          <text x={0} y={0} className="fig-label">
            Merkmale
          </text>
          {[
            'Schallkopf in der Fossa supraclavicularis',
            'A. subclavia als Leitstruktur',
            'Plexus lateral und oberhalb',
            'als „Traubenbündel“ (Trunci/Divisionen)',
            'Rippe mit Schallschatten schützt',
            'Pleura gleitet atemsynchron',
            '',
            'Injektion auch im Winkel zwischen',
            'Arterie und Rippe (Truncus inferior)',
            'Risiko: Pneumothorax, Gefäßpunktion',
            'Phrenikusparese seltener als interskalenär',
          ].map((t, i) => (
            <text key={i} x={0} y={24 + i * 18} className="fig-note" style={{ fontSize: 10.5 }}>
              {t}
            </text>
          ))}
        </g>
      </svg>
    </Figure>
  )
}
