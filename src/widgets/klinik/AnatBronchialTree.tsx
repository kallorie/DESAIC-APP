import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Trachea und Bronchialbaum bis zu den Lappenbronchien, von vorn gesehen,
 * mit den für Intubation und Doppellumentubus wichtigen Maßen.
 */

export default function AnatBronchialTree(props: FigureProps) {
  return (
    <Figure title="Trachea und Bronchialbaum" {...props}>
      <svg viewBox="0 0 640 360" className="chart" role="img" aria-label="Schema von Trachea und Hauptbronchien">
        {/* Trachea */}
        <rect x={290} y={20} width={60} height={150} rx={10} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={1.4} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line key={i} x1={292} x2={348} y1={34 + i * 17} y2={34 + i * 17} stroke="var(--fig-line)" strokeOpacity={0.4} />
        ))}
        <text x={360} y={40} className="fig-note">
          Ringknorpel (C6)
        </text>
        <line x1={240} x2={290} y1={20} y2={20} className="fig-dash" />
        <line x1={240} x2={290} y1={172} y2={172} className="fig-dash" />
        <line x1={248} x2={248} y1={20} y2={172} className="fig-line" />
        <text x={242} y={92} textAnchor="end" className="fig-note">
          10–13 cm
        </text>
        <text x={242} y={106} textAnchor="end" className="fig-note">
          Ø 15–20 mm
        </text>
        {/* Carina */}
        <text x={320} y={196} textAnchor="middle" className="fig-label">
          Carina (Th4/5)
        </text>
        {/* Rechter Hauptbronchus: kurz, steil */}
        <path d="M300,170 L260,226" stroke="var(--fig-line)" strokeWidth={28} strokeLinecap="round" opacity={0.25} />
        <path d="M300,170 L260,226" stroke="var(--fig-line)" strokeWidth={1.4} />
        <text x={150} y={190} className="fig-label">
          rechter Hauptbronchus
        </text>
        <text x={150} y={204} className="fig-note">
          etwa 2,5 cm, Winkel etwa 25°
        </text>
        {/* RUL */}
        <path d="M282,196 L220,170" stroke="var(--fig-art)" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
        <text x={110} y={160} className="fig-note">
          Oberlappenbronchus rechts
        </text>
        <text x={110} y={174} className="fig-note">
          1,5–2 cm nach der Carina
        </text>
        <path d="M260,226 L230,290" stroke="var(--fig-line)" strokeWidth={18} strokeLinecap="round" opacity={0.25} />
        <path d="M260,226 L230,290" stroke="var(--fig-line)" strokeWidth={1.4} />
        <path d="M252,244 L200,256" stroke="var(--fig-line)" strokeWidth={8} strokeLinecap="round" opacity={0.25} />
        <text x={150} y={276} className="fig-note">
          Bronchus intermedius → Mittel- und Unterlappen
        </text>
        {/* Linker Hauptbronchus: lang, flach */}
        <path d="M340,170 L430,222" stroke="var(--fig-line)" strokeWidth={24} strokeLinecap="round" opacity={0.25} />
        <path d="M340,170 L430,222" stroke="var(--fig-line)" strokeWidth={1.4} />
        <path d="M430,222 L470,190" stroke="var(--fig-line)" strokeWidth={10} strokeLinecap="round" opacity={0.25} />
        <path d="M430,222 L462,290" stroke="var(--fig-line)" strokeWidth={12} strokeLinecap="round" opacity={0.25} />
        <text x={450} y={168} className="fig-note">
          Oberlappen links
        </text>
        <text x={470} y={290} className="fig-note">
          Unterlappen links
        </text>
        <text x={420} y={250} className="fig-label">
          linker Hauptbronchus
        </text>
        <text x={420} y={264} className="fig-note">
          etwa 5 cm, Winkel etwa 45°
        </text>
        {/* Aortenbogen */}
        <path d="M370,150 C390,110 450,110 470,140" fill="none" stroke="var(--fig-art)" strokeWidth={6} opacity={0.5} />
        <text x={480} y={130} className="fig-note">
          Aortenbogen über dem linken Hauptbronchus
        </text>
        <text x={320} y={340} textAnchor="middle" className="fig-note">
          Kurz und steil rechts: Fehlintubation und Aspiration meist rechts; linksseitiger Doppellumentubus mit größerem Sicherheitsabstand.
        </text>
      </svg>
    </Figure>
  )
}
