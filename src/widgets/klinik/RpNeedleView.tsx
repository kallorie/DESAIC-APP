import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/nadelfuehrung.webp'

/**
 * Nadelführung im Ultraschall: In-plane liegt die Nadel in der Schallebene und
 * ist mit Schaft und Spitze sichtbar; out-of-plane kreuzt sie die Ebene und
 * erscheint nur als heller Punkt, der Schaft oder Spitze sein kann.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 12, y: 23, label: <><b>In-plane</b>: Nadel längs zur Schallkopfachse, in der Schallebene</> },
  { n: 2, x: 14, y: 76, label: 'Schaft und Spitze im Bild sichtbar' },
  { n: 3, x: 25, y: 89, label: 'Zielstruktur' },
  { n: 4, x: 63, y: 55, label: <><b>Out-of-plane</b>: Nadel quer zur Schallebene</> },
  { n: 5, x: 75, y: 75, label: 'Heller Punkt: Spitze oder Schaft?' },
  { n: 3, x: 82, y: 89, label: '', noLegend: true },
]

export default function RpNeedleView(props: FigureProps) {
  return (
    <Figure title="Nadelführung in-plane und out-of-plane" {...props}>
      <AnatomyImage
        src={img}
        width={1600}
        height={1065}
        maxHeight={480}
        alt="Links In-plane-Technik mit ganz sichtbarer Nadel im Sonobild, rechts Out-of-plane-Technik mit der Nadel als Punkt"
        marks={MARKS}
      />
      <p className="muted small">
        In-plane: Spitze stets sichtbar, längerer Stichweg. Out-of-plane: kurzer Weg, Spitze nur durch Gewebebewegung
        oder Hydrodissektion erkennbar. Ein steiler Stichwinkel verschlechtert die Sichtbarkeit (Reflexion vom
        Schallkopf weg); echogene Nadeln helfen.
      </p>
    </Figure>
  )
}
