import Figure, { type FigureProps } from '../../components/Figure'
import { Root, SONO, SonoFrame, SonoLabel } from './rp/sono'

/**
 * Schematisches Ultraschallbild der interskalenären Region in Höhe C6, Schallkopf
 * quer: Die Wurzeln C5 bis C7 liegen als runde, dunkle Strukturen übereinander
 * zwischen M. scalenus anterior und medius. Gezeichnete Darstellung.
 */

const X = 16
const Y = 16
const W = 460
const H = 290

export default function RpInterscaleneSono(props: FigureProps) {
  return (
    <Figure title="Interskalenäre Plexusanästhesie im Ultraschall" {...props}>
      <svg
        viewBox="0 0 720 322"
        className="chart"
        role="img"
        aria-label="Schematisches Sonobild: Wurzeln C5 bis C7 zwischen den Skalenusmuskeln"
      >
        <SonoFrame x={X} y={Y} w={W} h={H} id="isb">
          <rect x={X} y={Y} width={W} height={28} fill={SONO.mid} opacity={0.55} />
          <path
            d={`M${X},${Y + 28} Q${X + 150},${Y + 20} ${X + 260},${Y + 34} L${X + 260},${Y + 92} Q${X + 140},${Y + 110} ${X},${Y + 86} Z`}
            fill="url(#speckle-isb)"
            stroke={SONO.bright}
            strokeWidth={1.4}
          />
          <path
            d={`M${X + 110},${Y + 120} Q${X + 175},${Y + 104} ${X + 205},${Y + 130} L${X + 210},${Y + 250} Q${X + 150},${Y + 268} ${X + 100},${Y + 245} Z`}
            fill="url(#speckle-isb)"
            stroke={SONO.bright}
            strokeWidth={1.4}
          />
          <path
            d={`M${X + 290},${Y + 60} Q${X + 380},${Y + 50} ${X + 460},${Y + 70} L${X + 460},${Y + 250} Q${X + 360},${Y + 262} ${X + 285},${Y + 240} Z`}
            fill="url(#speckle-isb)"
            stroke={SONO.bright}
            strokeWidth={1.4}
          />
          <ellipse cx={X + 45} cy={Y + 150} rx={30} ry={26} fill={SONO.fluid} stroke={SONO.mid} />
          <ellipse cx={X + 55} cy={Y + 105} rx={36} ry={14} fill={SONO.fluid} stroke={SONO.mid} />
          <Root cx={X + 247} cy={Y + 120} r={11} />
          <Root cx={X + 248} cy={Y + 158} r={13} />
          <Root cx={X + 246} cy={Y + 200} r={14} />
          <path
            d={`M${X},${Y + 268} Q${X + 230},${Y + 280} ${X + 460},${Y + 262}`}
            fill="none"
            stroke={SONO.bright}
            strokeWidth={2}
            opacity={0.7}
          />
          <line x1={X + 460} y1={Y + 40} x2={X + 266} y2={Y + 138} stroke={SONO.needle} strokeWidth={2.2} />
          <ellipse cx={X + 258} cy={Y + 140} rx={12} ry={7} fill={SONO.la} stroke="#8fb3d9" strokeWidth={1} strokeDasharray="2 2" />
        </SonoFrame>
        <SonoLabel x={X + 8} y={Y + 18}>
          medial
        </SonoLabel>
        <SonoLabel x={X + W - 8} y={Y + 18} anchor="end">
          lateral
        </SonoLabel>
        <SonoLabel x={X + 70} y={Y + 64}>
          M. sternocleidomastoideus
        </SonoLabel>
        <SonoLabel x={X + 118} y={Y + 200}>
          M. scal. ant.
        </SonoLabel>
        <SonoLabel x={X + 330} y={Y + 200}>
          M. scal. med.
        </SonoLabel>
        <SonoLabel x={X + 36} y={Y + 109}>
          V. jug.
        </SonoLabel>
        <SonoLabel x={X + 22} y={Y + 154}>
          A. car.
        </SonoLabel>
        <SonoLabel x={X + 266} y={Y + 124}>
          C5
        </SonoLabel>
        <SonoLabel x={X + 268} y={Y + 172}>
          C6
        </SonoLabel>
        <SonoLabel x={X + 268} y={Y + 216}>
          C7
        </SonoLabel>
        <SonoLabel x={X + 350} y={Y + 140}>
          Nadel in-plane
        </SonoLabel>

        <g transform="translate(500 40)">
          <text x={0} y={0} className="fig-label">
            Merkmale
          </text>
          {[
            'Wurzeln als „Ampel“ übereinander',
            'zwischen M. scalenus anterior und medius',
            'Nadel in-plane von lateral',
            'Ziel: zwischen C5 und C6, extraneural',
            'kleines Volumen (5–10 ml) reicht',
            '',
            'Folgen der Ausbreitung:',
            'N. phrenicus auf M. scal. ant.:',
            'Zwerchfellparese, fast regelhaft',
            'Ganglion stellatum: Horner',
            'N. laryngeus recurrens: Heiserkeit',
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
