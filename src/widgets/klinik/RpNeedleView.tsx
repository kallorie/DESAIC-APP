import Figure, { type FigureProps } from '../../components/Figure'
import { SONO, SonoFrame, SonoLabel } from './rp/sono'

/**
 * Nadelführung im Ultraschall: In-plane liegt die Nadel in der Schallebene und
 * ist mit Schaft und Spitze sichtbar; out-of-plane kreuzt sie die Ebene und
 * erscheint nur als heller Punkt, der Schaft oder Spitze sein kann.
 */

const W = 720

function Probe({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <rect x={x - 40} y={y - 16} width={80} height={16} rx={4} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={1.2} />
      <rect x={x - 14} y={y - 46} width={28} height={30} rx={4} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={1.2} />
    </g>
  )
}

export default function RpNeedleView(props: FigureProps) {
  return (
    <Figure title="Nadelführung in-plane und out-of-plane" {...props}>
      <svg viewBox={`0 0 ${W} 376`} className="chart" role="img" aria-label="In-plane: ganze Nadel sichtbar; out-of-plane: Nadel als Punkt">
        <text x={20} y={20} className="fig-label">
          In-plane
        </text>
        <Probe x={180} y={70} />
        <line x1={66} y1={30} x2={138} y2={62} stroke="var(--fig-art)" strokeWidth={2.4} />
        <text x={232} y={50} className="fig-note" style={{ fontSize: 10.5 }}>
          Nadel längs zur Schallkopfachse
        </text>
        <SonoFrame x={40} y={130} w={290} h={180} id="ip">
          <rect x={40} y={130} width={290} height={180} fill="url(#speckle-ip)" opacity={0.7} />
          <line x1={50} y1={150} x2={220} y2={250} stroke={SONO.needle} strokeWidth={2.6} />
          <circle cx={220} cy={250} r={4} fill={SONO.needle} />
          <ellipse cx={245} cy={262} rx={22} ry={14} fill={SONO.fluid} stroke={SONO.bright} strokeWidth={1.5} />
        </SonoFrame>
        <SonoLabel x={52} y={298}>
          Schaft und Spitze sichtbar
        </SonoLabel>
        <SonoLabel x={250} y={296}>
          Nerv
        </SonoLabel>

        <text x={390} y={20} className="fig-label">
          Out-of-plane
        </text>
        <Probe x={540} y={70} />
        <line x1={540} y1={26} x2={540} y2={112} stroke="var(--fig-art)" strokeWidth={2.4} strokeDasharray="0" />
        <circle cx={540} cy={112} r={3} fill="var(--fig-art)" />
        <text x={580} y={36} className="fig-note" style={{ fontSize: 10.5 }}>
          Nadel quer zur Schallebene
        </text>
        <SonoFrame x={400} y={130} w={290} h={180} id="oop">
          <rect x={400} y={130} width={290} height={180} fill="url(#speckle-oop)" opacity={0.7} />
          <circle cx={545} cy={212} r={4.5} fill={SONO.needle} />
          <rect x={541} y={217} width={8} height={93} fill={SONO.fluid} opacity={0.65} />
          <ellipse cx={545} cy={250} rx={24} ry={15} fill={SONO.fluid} stroke={SONO.bright} strokeWidth={1.5} />
        </SonoFrame>
        <SonoLabel x={558} y={200}>
          heller Punkt:
        </SonoLabel>
        <SonoLabel x={558} y={214}>
          Spitze oder Schaft?
        </SonoLabel>
        <SonoLabel x={575} y={262}>
          Nerv
        </SonoLabel>

        <text x={20} y={334} className="fig-note" style={{ fontSize: 10.5 }}>
          In-plane: Spitze stets sichtbar, längerer Stichweg.
        </text>
        <text x={20} y={350} className="fig-note" style={{ fontSize: 10.5 }}>
          Out-of-plane: kurzer Weg, Spitze nur durch Gewebebewegung oder Hydrodissektion erkennbar.
        </text>
        <text x={20} y={366} className="fig-note" style={{ fontSize: 10.5 }}>
          Steiler Stichwinkel verschlechtert die Sichtbarkeit (Reflexion vom Schallkopf weg); echogene Nadeln helfen.
        </text>
      </svg>
    </Figure>
  )
}
