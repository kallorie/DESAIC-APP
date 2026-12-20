import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/erregungsleitung.webp'

/**
 * Frontalschnitt des Herzens mit Reizbildungs- und Erregungsleitungssystem.
 * Blau: rechtes Herz, rot: linkes Herz, gelb: Erregungsleitung.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 21, y: 43, label: <><b>Sinusknoten</b>, Eigenfrequenz 60–100/min</> },
  { n: 2, x: 33, y: 54, label: <><b>AV-Knoten</b>, Eigenfrequenz 40–60/min</> },
  { n: 3, x: 40, y: 58, label: <><b>His-Bündel</b>, Überleitungsverzögerung 0,04 s</> },
  { n: 4, x: 30, y: 82, label: <><b>Rechter Tawara-Schenkel</b></> },
  { n: 5, x: 58, y: 70, label: <><b>Linker Tawara-Schenkel</b>, mit anteriorem und posteriorem Faszikel</> },
  { n: 6, x: 88, y: 80, label: <><b>Purkinje-Fasern</b>, Eigenfrequenz 20–40/min</> },
]

export default function ConductionSystem(props: FigureProps) {
  return (
    <Figure title="Reizbildung und Erregungsleitung" {...props}>
      <AnatomyImage
        src={img}
        width={1242}
        height={1600}
        maxHeight={480}
        alt="Frontalschnitt des Herzens mit Sinusknoten, AV-Knoten, His-Bündel, Tawara-Schenkeln und Purkinje-Fasern"
        marks={MARKS}
      />
    </Figure>
  )
}
