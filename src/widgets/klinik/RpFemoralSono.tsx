import Figure, { type FigureProps } from '../../components/Figure'
import { NerveCross, SONO, SonoFrame, SonoLabel } from './rp/sono'

/**
 * Schematisches Ultraschallbild der Leiste: Von medial nach lateral liegen
 * V. femoralis, A. femoralis und N. femoralis; der Nerv liegt unter der Fascia
 * iliaca auf dem M. iliopsoas. Gezeichnete Darstellung.
 */

const X = 16
const Y = 16
const W = 460
const H = 270

export default function RpFemoralSono(props: FigureProps) {
  return (
    <Figure title="N.-femoralis-Blockade im Ultraschall" {...props}>
      <svg viewBox="0 0 720 302" className="chart" role="img" aria-label="Schematisches Sonobild: Vene, Arterie und Nerv in der Leiste">
        <SonoFrame x={X} y={Y} w={W} h={H} id="fnb">
          <rect x={X} y={Y} width={W} height={46} fill={SONO.mid} opacity={0.5} />
          <path d={`M${X},${Y + 60} Q${X + 230},${Y + 50} ${X + W},${Y + 64}`} fill="none" stroke={SONO.bright} strokeWidth={1.4} />
          <path
            d={`M${X + 160},${Y + 118} Q${X + 300},${Y + 104} ${X + W},${Y + 118}`}
            fill="none"
            stroke={SONO.bright}
            strokeWidth={2.2}
          />
          <path
            d={`M${X + 180},${Y + 122} Q${X + 320},${Y + 110} ${X + W},${Y + 124} L${X + W},${Y + 230} Q${X + 320},${Y + 250} ${X + 180},${Y + 220} Z`}
            fill="url(#speckle-fnb)"
            stroke={SONO.bright}
            strokeWidth={1.2}
          />
          <ellipse cx={X + 80} cy={Y + 112} rx={34} ry={22} fill={SONO.fluid} stroke={SONO.mid} />
          <circle cx={X + 160} cy={Y + 108} r={24} fill={SONO.fluid} stroke={SONO.bright} strokeWidth={1.6} />
          <g transform={`translate(${X + 232} ${Y + 132}) scale(1.6 0.8)`}>
            <NerveCross cx={0} cy={0} r={12} />
          </g>
          <rect x={X} y={Y + 236} width={W} height={34} fill={SONO.soft} opacity={0.5} />
          <line x1={X + W} y1={Y + 56} x2={X + 262} y2={Y + 124} stroke={SONO.needle} strokeWidth={2.2} />
        </SonoFrame>
        <SonoLabel x={X + 8} y={Y + 18}>
          medial
        </SonoLabel>
        <SonoLabel x={X + W - 8} y={Y + 18} anchor="end">
          lateral
        </SonoLabel>
        <SonoLabel x={X + 62} y={Y + 150}>
          V. fem.
        </SonoLabel>
        <SonoLabel x={X + 140} y={Y + 150}>
          A. fem.
        </SonoLabel>
        <SonoLabel x={X + 212} y={Y + 160}>
          N. fem.
        </SonoLabel>
        <SonoLabel x={X + 360} y={Y + 136}>
          Fascia iliaca
        </SonoLabel>
        <SonoLabel x={X + 330} y={Y + 190}>
          M. iliopsoas
        </SonoLabel>

        <g transform="translate(500 40)">
          <text x={0} y={0} className="fig-label">
            Merkmale
          </text>
          {[
            'Schallkopf in der Leistenbeuge, quer',
            'von medial: Vene, Arterie, Nerv',
            '(„VAN“ zur Seite des Nervs hin)',
            'Nerv dreieckig-oval, lateral der Arterie',
            'unter der Fascia iliaca auf dem Iliopsoas',
            'Nadel in-plane von lateral',
            'LA unter die Fascia iliaca',
            '',
            'Folge: Quadrizepsschwäche,',
            'Sturzgefahr bei Mobilisation',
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
