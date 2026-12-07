import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Das Rotameter ist ein Flowmeter mit variabler Öffnung und konstanter
 * Druckdifferenz: Der Schwimmer steigt im konischen Rohr so weit, bis der
 * Ringspalt den Fluss mit einem Druckabfall passieren lässt, der seinem Gewicht
 * entspricht. Im engen unteren Bereich ist die Strömung laminar (Viskosität),
 * im weiten oberen turbulent (Dichte).
 */

const W = 720
const H = 330
const CX = 180

export default function Rotameter(props: FigureProps) {
  return (
    <Figure title="Rotameter" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Konisches Messrohr mit Schwimmer, Nadelventil und Strömungsbereichen"
      >
        <defs>
          <marker id="rot-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-ven)" />
          </marker>
        </defs>

        {/* konisches Rohr: unten eng, oben weit */}
        <path
          d={`M${CX - 14} 270 L${CX - 34} 40 L${CX + 34} 40 L${CX + 14} 270 Z`}
          fill="var(--fig-fill)"
          stroke="var(--fig-line)"
          strokeWidth={1.4}
        />
        {/* Skala */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const y = 255 - i * 42
          return (
            <g key={i}>
              <line x1={CX + 40} y1={y} x2={CX + 52} y2={y} stroke="var(--fig-line)" strokeWidth={1} />
              <text x={CX + 58} y={y + 4} className="fig-note" style={{ fontSize: 10 }}>
                {i * 2}
              </text>
            </g>
          )
        })}
        <text x={CX + 58} y={24} className="fig-note" style={{ fontSize: 10 }}>
          L/min
        </text>

        {/* Schwimmer */}
        <path
          d={`M${CX - 20} 140 L${CX + 20} 140 L${CX + 8} 162 L${CX - 8} 162 Z`}
          fill="var(--fig-art)"
          stroke="var(--fig-line)"
          strokeWidth={1}
        />
        <line x1={CX - 70} y1={140} x2={CX - 24} y2={140} stroke="var(--fig-art)" strokeWidth={1} strokeDasharray="3 3" />
        <text x={CX - 74} y={137} textAnchor="end" className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 10.5 }}>
          Ablesung
        </text>
        <text x={CX - 74} y={151} textAnchor="end" className="fig-note" style={{ fontSize: 10 }}>
          Oberkante
        </text>

        {/* Nadelventil und Fluss */}
        <rect x={CX - 26} y={276} width={52} height={22} rx={4} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={1.2} />
        <text x={CX} y={291} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
          Ventil
        </text>
        <line x1={CX} y1={325} x2={CX} y2={302} stroke="var(--fig-ven)" strokeWidth={2} markerEnd="url(#rot-arrow)" />
        <line x1={CX} y1={36} x2={CX} y2={10} stroke="var(--fig-ven)" strokeWidth={2} markerEnd="url(#rot-arrow)" />

        {/* Erläuterungen */}
        <g transform="translate(330 0)">
          <text x={0} y={70} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
            oben: Ringspalt weit, kurz wie eine Blende
          </text>
          <text x={0} y={88} className="fig-note" style={{ fontSize: 10.5 }}>
            turbulente Strömung → abhängig von der Dichte
          </text>

          <text x={0} y={140} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
            konstante Druckdifferenz über dem Schwimmer
          </text>
          <text x={0} y={158} className="fig-note" style={{ fontSize: 10.5 }}>
            Gewicht des Schwimmers / Querschnittsfläche
          </text>
          <text x={0} y={174} className="fig-note" style={{ fontSize: 10.5 }}>
            → mehr Fluss braucht einen größeren Ringspalt
          </text>

          <text x={0} y={226} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
            unten: Ringspalt eng, lang wie ein Rohr
          </text>
          <text x={0} y={244} className="fig-note" style={{ fontSize: 10.5 }}>
            laminare Strömung → abhängig von der Viskosität
          </text>

          <text x={0} y={296} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
            Kalibriert für ein Gas, eine Temperatur und einen Druck.
          </text>
        </g>
      </svg>
    </Figure>
  )
}
