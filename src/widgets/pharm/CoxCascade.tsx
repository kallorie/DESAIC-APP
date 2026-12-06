import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Arachidonsäurekaskade mit den Angriffspunkten der Nichtopioidanalgetika und
 * den Organwirkungen, die aus der Hemmung von COX-1 und COX-2 folgen.
 */

const W = 720
const H = 430

const BOX = { w: 150, h: 42 }

function Box({ x, y, title, sub, fill }: { x: number; y: number; title: string; sub?: string; fill?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={BOX.w} height={BOX.h} rx="7" fill={fill ?? 'var(--surface)'} stroke="var(--fig-line)" strokeWidth="1.5" />
      <text x={x + BOX.w / 2} y={sub ? y + 19 : y + 26} textAnchor="middle" className="fig-label">
        {title}
      </text>
      {sub && (
        <text x={x + BOX.w / 2} y={y + 34} textAnchor="middle" className="fig-note">
          {sub}
        </text>
      )}
    </g>
  )
}

export default function CoxCascade(props: FigureProps) {
  const mid = W / 2 - BOX.w / 2
  return (
    <Figure title="Arachidonsäurekaskade und Angriffspunkte" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Arachidonsäurekaskade von den Membranphospholipiden über COX-1 und COX-2 zu den Prostaglandinen, mit den Angriffspunkten der Nichtopioidanalgetika"
      >
        <defs>
          <marker id="cox-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
          <marker id="cox-block" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
            <line x1="4" y1="0.5" x2="4" y2="7.5" stroke="var(--fig-art)" strokeWidth="2.2" />
          </marker>
        </defs>

        <Box x={mid} y={14} title="Membranphospholipide" fill="var(--fig-fill)" />
        <line x1={W / 2} y1={56} x2={W / 2} y2={82} stroke="var(--fig-line)" strokeWidth="1.5" markerEnd="url(#cox-arrow)" />
        <text x={W / 2 + 10} y={74} className="fig-note">
          Phospholipase A₂
        </text>
        <text x={W / 2 - 170} y={74} className="fig-note">
          Glukokortikoide hemmen hier
        </text>

        <Box x={mid} y={86} title="Arachidonsäure" fill="var(--fig-fill)" />

        {/* Verzweigung */}
        <line x1={W / 2} y1={128} x2={W / 2} y2={146} stroke="var(--fig-line)" strokeWidth="1.5" />
        <line x1={190} y1={146} x2={530} y2={146} stroke="var(--fig-line)" strokeWidth="1.5" />
        <line x1={190} y1={146} x2={190} y2={176} stroke="var(--fig-line)" strokeWidth="1.5" markerEnd="url(#cox-arrow)" />
        <line x1={530} y1={146} x2={530} y2={176} stroke="var(--fig-line)" strokeWidth="1.5" markerEnd="url(#cox-arrow)" />

        <Box x={115} y={180} title="COX-1" sub="konstitutiv: Magen, Niere, Thrombozyten" fill="var(--fig-muscle)" />
        <Box x={455} y={180} title="COX-2" sub="induzierbar: Entzündung, ZNS" fill="var(--fig-tissue)" />

        <line x1={190} y1={222} x2={190} y2={252} stroke="var(--fig-line)" strokeWidth="1.5" markerEnd="url(#cox-arrow)" />
        <line x1={530} y1={222} x2={530} y2={252} stroke="var(--fig-line)" strokeWidth="1.5" markerEnd="url(#cox-arrow)" />

        <Box x={115} y={256} title="Schutzprostaglandine" sub="Schleimhaut, renale Perfusion, TXA₂" />
        <Box x={455} y={256} title="PGE₂" sub="Schmerzsensibilisierung, Fieber" />

        {/* Angriffspunkte */}
        <g>
          <line x1={300} y1={196} x2={268} y2={196} stroke="var(--fig-art)" strokeWidth="2.2" markerEnd="url(#cox-block)" />
          <text x={306} y={192} className="fig-value">
            ASS irreversibel
          </text>
          <text x={306} y={206} className="fig-note">
            Acetylierung, Wirkung über eine Woche
          </text>

          <line x1={420} y1={234} x2={452} y2={234} stroke="var(--fig-art)" strokeWidth="2.2" markerEnd="url(#cox-block)" />
          <text x={414} y={230} textAnchor="end" className="fig-value">
            Coxibe selektiv
          </text>
          <text x={414} y={244} textAnchor="end" className="fig-note">
            keine Thrombozytenhemmung
          </text>
        </g>

        <line x1={300} y1={300} x2={300} y2={300} stroke="none" />
        <g>
          <rect x={mid - 40} y={330} width={BOX.w + 80} height={44} rx="7" fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.5" />
          <text x={W / 2} y={350} textAnchor="middle" className="fig-label">
            Paracetamol und Metamizol
          </text>
          <text x={W / 2} y={366} textAnchor="middle" className="fig-note">
            vorwiegend zentral, kaum antiphlogistisch
          </text>
          <line x1={W / 2 + 115} y1={340} x2={530} y2={300} stroke="var(--fig-art)" strokeWidth="2" markerEnd="url(#cox-block)" strokeDasharray="4 3" />
        </g>

        <text x={115} y={318} className="fig-note">
          Hemmung erklärt Ulkus, Blutung und Nierenfunktionsstörung
        </text>
        <text x={W - 20} y={318} textAnchor="end" className="fig-note">
          Hemmung erklärt Analgesie, Antipyrese, Antiphlogese
        </text>
        <text x={W / 2} y={H - 8} textAnchor="middle" className="fig-note">
          Erwünschte und unerwünschte Wirkungen entstehen am selben Enzym; die Selektivität verschiebt nur, welche überwiegt.
        </text>
      </svg>
    </Figure>
  )
}
