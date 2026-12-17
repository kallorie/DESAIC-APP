import Figure, { type FigureProps } from '../../components/Figure'

/** Monosynaptischer Dehnungsreflex und polysynaptischer Beugereflex im Vergleich. */

export default function ReflexArcs(props: FigureProps) {
  const cordX = 430
  return (
    <Figure title="Monosynaptischer und polysynaptischer Reflexbogen" {...props}>
      <svg viewBox="0 0 720 260" className="chart" role="img" aria-label="Reflexbögen im Rückenmark">
        <rect x={cordX} y={20} width={120} height={220} rx={50} fill="var(--fig-tissue)" opacity={0.18} />
        <text x={cordX + 60} y={16} textAnchor="middle" className="fig-label">
          Rückenmark
        </text>

        <text x={20} y={46} className="fig-value" style={{ fontSize: 14 }}>
          Dehnungsreflex, monosynaptisch
        </text>
        <text x={20} y={66} className="fig-note">
          Muskelspindel · Ia-Afferenz
        </text>
        <path d={`M 150 76 H ${cordX + 35}`} stroke="var(--fig-ven)" strokeWidth={2.5} fill="none" markerEnd="" />
        <circle cx={cordX + 45} cy={76} r={7} fill="var(--fig-ven)" />
        <path d={`M ${cordX + 52} 86 V 108 H 150`} stroke="var(--fig-art)" strokeWidth={2.5} fill="none" />
        <text x={20} y={112} className="fig-note">
          α-Motoneuron · Kontraktion
        </text>
        <text x={cordX + 70} y={80} className="fig-note">
          eine Synapse
        </text>

        <text x={20} y={164} className="fig-value" style={{ fontSize: 14 }}>
          Beugereflex, polysynaptisch
        </text>
        <text x={20} y={184} className="fig-note">
          Nozizeptor · Aδ- und C-Faser
        </text>
        <path d={`M 150 194 H ${cordX + 20}`} stroke="var(--fig-ven)" strokeWidth={2.5} fill="none" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={cordX + 30 + i * 22} cy={194} r={6} fill="var(--fig-cond)" />
        ))}
        <path d={`M ${cordX + 82} 204 V 226 H 150`} stroke="var(--fig-art)" strokeWidth={2.5} fill="none" />
        <text x={20} y={230} className="fig-note">
          Beuger an, Strecker gehemmt
        </text>
        <text x={cordX + 20} y={178} className="fig-note">
          Interneurone, mehrere Segmente
        </text>
      </svg>
      <p className="muted small">
        Der Dehnungsreflex läuft über eine einzige Synapse zwischen Ia-Afferenz und α-Motoneuron; seine Latenz beträgt wenige
        Millisekunden, und er ist durch Anästhetika erst spät zu unterdrücken. Der nozizeptive Beugereflex schaltet über Interneurone mehrere
        Segmente um, hemmt zugleich die Antagonisten und ist das spinale Korrelat der Bewegungsantwort auf den Hautschnitt. Die mit der MAC
        gemessene Immobilität beruht überwiegend auf der Dämpfung dieses spinalen Reflexes, nicht auf einer kortikalen Wirkung.
      </p>
    </Figure>
  )
}
