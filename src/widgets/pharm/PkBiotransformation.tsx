import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Wege der Biotransformation: hepatische Phase-I- und Phase-II-Reaktionen,
 * extrahepatische Abbauwege und die Ausscheidung.
 */

const W = 720
const H = 380

function Box({ x, y, w, h, title, lines, fill }: { x: number; y: number; w: number; h: number; title: string; lines: string[]; fill: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} stroke="var(--fig-line)" strokeWidth="1.2" />
      <text x={x + 10} y={y + 20} className="fig-label">
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={l} x={x + 10} y={y + 38 + i * 15} className="fig-note">
          {l}
        </text>
      ))}
    </g>
  )
}

export default function PkBiotransformation(props: FigureProps) {
  return (
    <Figure title="Biotransformation und Ausscheidung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Schema der Biotransformation mit Phase I, Phase II, extrahepatischen Wegen und Ausscheidung">
        <defs>
          <marker id="bt-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        <Box x={10} y={30} w={150} h={70} title="Pharmakon" lines={['lipophil,', 'tubulär rückresorbiert']} fill="var(--fig-fill)" />

        <rect x={185} y={14} width={370} height={180} rx="10" fill="none" stroke="var(--fig-line)" strokeDasharray="5 4" />
        <text x={195} y={32} className="fig-note">
          Leber (glattes endoplasmatisches Retikulum, Zytosol)
        </text>
        <Box x={200} y={44} w={160} h={136} title="Phase I" lines={['Oxidation (CYP450)', 'Reduktion', 'Hydrolyse', '→ funktionelle Gruppe', 'Metabolit oft aktiv']} fill="var(--fig-tissue)" />
        <Box x={385} y={44} w={160} h={136} title="Phase II" lines={['Glucuronidierung', 'Sulfatierung', 'Acetylierung', '→ Konjugat, polar', 'meist inaktiv¹']} fill="var(--fig-muscle)" />

        <Box x={585} y={30} w={125} h={70} title="Niere" lines={['wasserlösliche', 'Metabolite']} fill="var(--fig-fill)" />
        <Box x={585} y={120} w={125} h={70} title="Galle, Stuhl" lines={['große Konjugate', 'enterohepatisch']} fill="var(--fig-fill)" />

        <g stroke="var(--fig-line)" strokeWidth="1.6" markerEnd="url(#bt-arrow)" fill="none">
          <line x1={160} y1={65} x2={198} y2={95} />
          <line x1={360} y1={112} x2={383} y2={112} />
          <line x1={545} y1={90} x2={583} y2={70} />
          <line x1={545} y1={140} x2={583} y2={150} />
          <path d={`M85 100 L85 246`} />
        </g>

        <Box
          x={10}
          y={250}
          w={340}
          h={112}
          title="Extrahepatischer Abbau"
          lines={['Plasmacholinesterase: Succinylcholin, Mivacurium, Ester-LA', 'unspezifische Esterasen: Remifentanil, Esmolol', 'Hofmann-Elimination: Atracurium, Cisatracurium', 'organunabhängig, kaum kumulierend']}
          fill="var(--fig-fill)"
        />
        <Box
          x={370}
          y={250}
          w={340}
          h={112}
          title="Einflussgrößen"
          lines={['Induktion (Rifampicin, Carbamazepin, Alkohol chronisch)', 'Hemmung (Makrolide, Azole, Amiodaron)', 'Pharmakogenetik: CYP2D6, Cholinesterase', 'Alter, Leberfunktion, Leberblutfluss']}
          fill="var(--fig-fill)"
        />
        <text x={W - 6} y={H - 2} textAnchor="end" className="fig-note">
          ¹ Ausnahme: Morphin-6-Glucuronid ist stärker wirksam als Morphin.
        </text>
      </svg>
    </Figure>
  )
}
