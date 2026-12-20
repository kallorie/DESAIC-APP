import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/bronchialbaum.webp'

/**
 * Trachea und Bronchialbaum bis zu den Lappenbronchien, von vorn gesehen,
 * mit den für Intubation und Doppellumentubus wichtigen Maßen. Die rechte
 * Patientenseite liegt links im Bild.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 44, y: 20, label: 'Trachea: 10–13 cm lang, Ø 15–20 mm, beginnt am Ringknorpel (C6)' },
  { n: 2, x: 44, y: 52, label: 'Carina (Th4/5)' },
  { n: 3, x: 31, y: 60, label: 'Rechter Hauptbronchus: kurz (etwa 2,5 cm), steil (etwa 25°)' },
  { n: 4, x: 16, y: 54, label: 'Oberlappenbronchus rechts: 1,5–2 cm nach der Carina' },
  { n: 5, x: 22, y: 76, label: 'Bronchus intermedius → Mittel- und Unterlappen' },
  { n: 6, x: 62, y: 61, label: 'Linker Hauptbronchus: lang (etwa 5 cm), flacher (etwa 45°)' },
  { n: 7, x: 86, y: 57, label: 'Oberlappenbronchus links' },
  { n: 8, x: 80, y: 82, label: 'Unterlappenbronchus links' },
  { n: 9, x: 73, y: 44, label: 'Aortenbogen über dem linken Hauptbronchus' },
]

export default function AnatBronchialTree(props: FigureProps) {
  return (
    <Figure title="Trachea und Bronchialbaum" {...props}>
      <AnatomyImage
        src={img}
        alt="Trachea und Bronchialbaum von vorn, rechte Patientenseite links im Bild, mit Aortenbogen über dem linken Hauptbronchus"
        width={1270}
        height={1509}
        marks={MARKS}
      />
      <p className="muted small" style={{ margin: '0.6rem 0 0' }}>
        Ansicht von vorn, die rechte Patientenseite liegt links im Bild. Kurz und steil rechts: Fehlintubation und Aspiration meist rechts; linksseitiger Doppellumentubus mit größerem
        Sicherheitsabstand.
      </p>
    </Figure>
  )
}
