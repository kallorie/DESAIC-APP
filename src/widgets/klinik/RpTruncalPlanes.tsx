import Figure, { type FigureProps } from '../../components/Figure'
import { SONO, SonoFrame, SonoLabel } from './rp/sono'

/**
 * Faszienebenenblockaden des Rumpfs als schematische Ultraschallbilder:
 * links der TAP-Block (Querschnitt der seitlichen Bauchwand), rechts der
 * Erector-spinae-Plane-Block (parasagittal über den Querfortsätzen).
 * Gezeichnete Darstellung.
 */

const W = 330
const H = 250
const Y = 16

function Layer({ x, y, w, h, id }: { x: number; y: number; w: number; h: number; id: string }) {
  return (
    <path
      d={`M${x},${y} Q${x + w / 2},${y - 6} ${x + w},${y + 4} L${x + w},${y + h + 4} Q${x + w / 2},${y + h - 4} ${x},${y + h} Z`}
      fill={`url(#speckle-${id})`}
      stroke={SONO.bright}
      strokeWidth={1.6}
    />
  )
}

export default function RpTruncalPlanes(props: FigureProps) {
  const L = 16
  const R = 374
  return (
    <Figure title="Faszienebenenblockaden: TAP und Erector-spinae-Plane" {...props}>
      <svg
        viewBox="0 0 720 316"
        className="chart"
        role="img"
        aria-label="Schematische Sonobilder: TAP-Block zwischen M. obliquus internus und M. transversus abdominis; ESP-Block unter dem M. erector spinae über den Querfortsätzen"
      >
        <SonoFrame x={L} y={Y} w={W} h={H} id="tap">
          <rect x={L} y={Y} width={W} height={34} fill={SONO.mid} opacity={0.5} />
          <Layer x={L} y={Y + 44} w={W} h={36} id="tap" />
          <Layer x={L} y={Y + 92} w={W} h={50} id="tap" />
          <Layer x={L} y={Y + 154} w={W} h={26} id="tap" />
          <path d={`M${L},${Y + 196} Q${L + W / 2},${Y + 190} ${L + W},${Y + 198}`} fill="none" stroke={SONO.bright} strokeWidth={2.4} />
          <rect x={L} y={Y + 202} width={W} height={50} fill={SONO.soft} opacity={0.5} />
          <ellipse cx={L + 190} cy={Y + 150} rx={52} ry={6} fill={SONO.la} stroke="#8fb3d9" strokeWidth={1} strokeDasharray="2 2" />
          <line x1={L + 20} y1={Y + 30} x2={L + 168} y2={Y + 148} stroke={SONO.needle} strokeWidth={2.2} />
        </SonoFrame>
        <SonoLabel x={L + 8} y={Y + 18}>
          medial
        </SonoLabel>
        <SonoLabel x={L + W - 8} y={Y + 18} anchor="end">
          lateral
        </SonoLabel>
        <SonoLabel x={L + W - 10} y={Y + 66} anchor="end">
          M. obliquus externus
        </SonoLabel>
        <SonoLabel x={L + W - 10} y={Y + 120} anchor="end">
          M. obliquus internus
        </SonoLabel>
        <SonoLabel x={L + W - 10} y={Y + 172} anchor="end">
          M. transversus
        </SonoLabel>
        <SonoLabel x={L + 248} y={Y + 147}>
          LA
        </SonoLabel>
        <SonoLabel x={L + 10} y={Y + 216}>
          Peritoneum, Darm
        </SonoLabel>

        <SonoFrame x={R} y={Y} w={W} h={H} id="esp">
          <rect x={R} y={Y} width={W} height={30} fill={SONO.mid} opacity={0.5} />
          <Layer x={R} y={Y + 38} w={W} h={26} id="esp" />
          <Layer x={R} y={Y + 72} w={W} h={22} id="esp" />
          <Layer x={R} y={Y + 102} w={W} h={66} id="esp" />
          {[40, 150, 260].map((dx) => (
            <g key={dx}>
              <path
                d={`M${R + dx - 34},${Y + 186} Q${R + dx},${Y + 172} ${R + dx + 34},${Y + 186}`}
                fill="none"
                stroke={SONO.bright}
                strokeWidth={4}
              />
              <rect x={R + dx - 34} y={Y + 188} width={68} height={70} fill={SONO.fluid} />
            </g>
          ))}
          <ellipse cx={R + 150} cy={Y + 172} rx={120} ry={6} fill={SONO.la} stroke="#8fb3d9" strokeWidth={1} strokeDasharray="2 2" />
          <line x1={R + 20} y1={Y + 20} x2={R + 138} y2={Y + 168} stroke={SONO.needle} strokeWidth={2.2} />
        </SonoFrame>
        <SonoLabel x={R + 8} y={Y + 18}>
          kranial
        </SonoLabel>
        <SonoLabel x={R + W - 8} y={Y + 18} anchor="end">
          kaudal
        </SonoLabel>
        <SonoLabel x={R + W - 10} y={Y + 56} anchor="end">
          M. trapezius
        </SonoLabel>
        <SonoLabel x={R + W - 10} y={Y + 88} anchor="end">
          M. rhomboideus
        </SonoLabel>
        <SonoLabel x={R + W - 10} y={Y + 140} anchor="end">
          M. erector spinae
        </SonoLabel>
        <SonoLabel x={R + 200} y={Y + 224}>
          Querfortsätze
        </SonoLabel>
        <SonoLabel x={R + 40} y={Y + 162}>
          LA
        </SonoLabel>

        <text x={L} y={Y + H + 22} className="fig-label">
          TAP: Interfaszialraum Obliquus internus/Transversus
        </text>
        <text x={L} y={Y + H + 38} className="fig-note">
          Ventrale Äste Th10–L1 (lateral), somatische Analgesie der Bauchwand
        </text>
        <text x={R} y={Y + H + 22} className="fig-label">
          ESP: unter dem M. erector spinae am Querfortsatz
        </text>
        <text x={R} y={Y + H + 38} className="fig-note">
          Ausbreitung über mehrere Segmente, Wirkort variabel
        </text>
      </svg>
    </Figure>
  )
}
