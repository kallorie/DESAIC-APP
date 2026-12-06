import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Schichten, die eine Kanüle bei medianem lumbalem Zugang durchdringt, im
 * Sagittalschnitt zwischen zwei Dornfortsätzen. Die Tuohy-Kanüle endet im
 * Periduralraum, die Spinalkanüle im Subarachnoidalraum.
 */

const W = 700
const H = 400
const X0 = 70
const X1 = 430
const LX = 470

interface Layer {
  y0: number
  y1: number
  name: string
  note?: string
  fill: string
}

const LAYERS: Layer[] = [
  { y0: 30, y1: 46, name: 'Haut', fill: 'var(--fig-muscle)' },
  { y0: 46, y1: 96, name: 'Subkutanes Fettgewebe', fill: 'var(--fig-tissue)' },
  { y0: 96, y1: 108, name: 'Lig. supraspinale', fill: 'var(--fig-fill)' },
  { y0: 108, y1: 178, name: 'Lig. interspinale', note: 'zwischen den Dornfortsätzen', fill: 'var(--fig-fill)' },
  { y0: 178, y1: 198, name: 'Lig. flavum', note: 'deutlicher Widerstand', fill: 'var(--fig-cond)' },
  { y0: 198, y1: 228, name: 'Periduralraum', note: 'Fett, Venenplexus; lumbal etwa 5 mm', fill: 'var(--fig-tissue)' },
  { y0: 228, y1: 234, name: 'Dura mater', fill: 'var(--fig-line)' },
  { y0: 234, y1: 238, name: 'Arachnoidea', note: 'liegt der Dura an', fill: 'var(--fig-ven)' },
  { y0: 238, y1: 318, name: 'Subarachnoidalraum', note: 'Liquor und Cauda equina', fill: 'var(--surface)' },
]

export default function RaLayers(props: FigureProps) {
  return (
    <Figure title="Schichten beim lumbalen Zugang" {...props}>
      <svg viewBox={`0 -18 ${W} ${H + 18}`} className="chart" role="img" aria-label="Sagittalschnitt der Schichten von der Haut bis zum Subarachnoidalraum mit Tuohy- und Spinalkanüle">
        {LAYERS.map((l) => (
          <rect key={l.name} x={X0} y={l.y0} width={X1 - X0} height={l.y1 - l.y0} fill={l.fill} stroke="var(--fig-line)" strokeWidth="0.6" opacity={l.name === 'Lig. flavum' ? 0.75 : 1} />
        ))}
        {/* Dornfortsätze links und rechts */}
        <path d={`M${X0} 100 L${X0 + 95} 104 Q${X0 + 112} 140 ${X0 + 95} 176 L${X0} 180 Z`} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.6" />
        <path d={`M${X1} 100 L${X1 - 95} 104 Q${X1 - 112} 140 ${X1 - 95} 176 L${X1} 180 Z`} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.6" />
        <text x={X0 + 40} y={144} textAnchor="middle" className="fig-note">
          Proc.
        </text>
        <text x={X0 + 40} y={156} textAnchor="middle" className="fig-note">
          spinosus
        </text>
        <text x={X1 - 40} y={144} textAnchor="middle" className="fig-note">
          Proc.
        </text>
        <text x={X1 - 40} y={156} textAnchor="middle" className="fig-note">
          spinosus
        </text>
        {/* Periduralvenen */}
        {[110, 170, 330, 390].map((cx) => (
          <ellipse key={cx} cx={cx} cy={214} rx="9" ry="5" fill="var(--fig-ven)" opacity="0.8" />
        ))}
        {/* Cauda-Fasern */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={i} d={`M${X0 + 20} ${250 + i * 8} C ${X0 + 140} ${246 + i * 9} ${X1 - 140} ${256 + i * 8} ${X1 - 20} ${250 + i * 8}`} fill="none" stroke="var(--fig-cond)" strokeWidth="1.8" />
        ))}
        {/* Wirbelkörper */}
        <rect x={X0} y={318} width={X1 - X0} height={46} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.6" />
        <text x={(X0 + X1) / 2} y={346} textAnchor="middle" className="fig-note">
          Lig. longitudinale posterius und Wirbelkörper
        </text>

        {/* Tuohy-Kanüle */}
        <g>
          <rect x={196} y={8} width={10} height={196} fill="var(--surface)" stroke="var(--fig-art)" strokeWidth="2" />
          <path d="M196 204 Q201 214 212 208" fill="none" stroke="var(--fig-art)" strokeWidth="2" />
          <text x={201} y={4} textAnchor="middle" className="fig-label">
            Tuohy
          </text>
        </g>
        {/* Spinalkanüle */}
        <g>
          <line x1={300} y1={10} x2={300} y2={262} stroke="var(--fig-ven)" strokeWidth="3" />
          <path d="M296 262 L300 272 L304 262 Z" fill="var(--fig-ven)" />
          <text x={300} y={4} textAnchor="middle" className="fig-label">
            Spinalkanüle
          </text>
        </g>

        {/* Beschriftung */}
        {LAYERS.map((l, i) => {
          const ly = 36 + i * 34
          const my = (l.y0 + l.y1) / 2
          return (
            <g key={`l-${l.name}`}>
              <line x1={X1} y1={my} x2={LX - 6} y2={ly - 4} stroke="var(--fig-line)" strokeWidth="0.8" />
              <text x={LX} y={ly} className="fig-label">
                {i + 1}. {l.name}
              </text>
              {l.note && (
                <text x={LX} y={ly + 13} className="fig-note">
                  {l.note}
                </text>
              )}
            </g>
          )
        })}
        <text x={X0} y={388} className="fig-note">
          Haut bis Periduralraum lumbal beim Erwachsenen meist 4–6 cm, bei Adipositas deutlich mehr.
        </text>
      </svg>
    </Figure>
  )
}
