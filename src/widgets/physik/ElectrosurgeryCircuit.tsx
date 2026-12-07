import Figure, { type FigureProps } from '../../components/Figure'

/**
 * In der monopolaren Hochfrequenzchirurgie fließt der Strom von der kleinen
 * aktiven Elektrode durch den Patienten zur großflächigen Neutralelektrode.
 * Die Wärmewirkung entsteht dort, wo die Stromdichte hoch ist; bei der
 * bipolaren Technik fließt der Strom nur zwischen den Branchen der Pinzette.
 */

const W = 720
const H = 270

export default function ElectrosurgeryCircuit(props: FigureProps) {
  return (
    <Figure title="Monopolare und bipolare Hochfrequenzchirurgie" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Stromkreis der monopolaren und bipolaren Hochfrequenzchirurgie"
      >
        {/* Monopolar */}
        <text x={20} y={24} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          monopolar
        </text>
        <rect x={20} y={40} width={90} height={50} rx={6} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={1.2} />
        <text x={65} y={62} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 10.5 }}>
          Generator
        </text>
        <text x={65} y={78} textAnchor="middle" className="fig-note" style={{ fontSize: 9.5 }}>
          0,3–3 MHz
        </text>
        <rect x={150} y={150} width={240} height={46} rx={23} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={1} />
        <text x={350} y={178} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
          Patient
        </text>
        {/* aktive Elektrode */}
        <path d="M110 55 L250 55 L250 140" fill="none" stroke="var(--fig-art)" strokeWidth={1.6} />
        <path d="M244 132 L256 132 L250 150 Z" fill="var(--fig-art)" />
        {Array.from({ length: 7 }, (_, i) => {
          const a = (Math.PI * (i + 1)) / 8
          return (
            <line
              key={i}
              x1={250}
              y1={150}
              x2={250 + Math.cos(a) * 44}
              y2={150 + Math.sin(a) * 34}
              stroke="var(--fig-art)"
              strokeWidth={0.8}
              opacity={0.7}
            />
          )
        })}
        <text x={262} y={120} className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 10.5 }}>
          aktive Elektrode: hohe Stromdichte → Wärme
        </text>
        {/* Neutralelektrode */}
        <rect x={160} y={198} width={220} height={10} rx={2} fill="var(--fig-ven)" opacity={0.8} />
        <path d="M160 203 L65 203 L65 90" fill="none" stroke="var(--fig-ven)" strokeWidth={1.6} />
        <text x={270} y={228} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-ven)', fontSize: 10.5 }}>
          Neutralelektrode: große Fläche, niedrige Stromdichte
        </text>

        {/* Bipolar */}
        <text x={500} y={24} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          bipolar
        </text>
        <rect x={500} y={40} width={90} height={50} rx={6} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={1.2} />
        <text x={545} y={70} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 10.5 }}>
          Generator
        </text>
        <path d="M530 90 L600 160" stroke="var(--fig-art)" strokeWidth={1.6} />
        <path d="M560 90 L616 160" stroke="var(--fig-ven)" strokeWidth={1.6} />
        <rect x={560} y={160} width={100} height={36} rx={18} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={1} />
        <line x1={600} y1={168} x2={616} y2={168} stroke="var(--fig-art)" strokeWidth={3} />
        <text x={500} y={228} className="fig-note" style={{ fontSize: 10.5 }}>
          Strom nur zwischen den Branchen;
        </text>
        <text x={500} y={244} className="fig-note" style={{ fontSize: 10.5 }}>
          keine Neutralelektrode nötig
        </text>
      </svg>
    </Figure>
  )
}
