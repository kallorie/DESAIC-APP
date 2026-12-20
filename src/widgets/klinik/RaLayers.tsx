import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/schichten-lumbal.webp'

/**
 * Schichten, die eine Kanüle bei medianem lumbalem Zugang durchdringt, im
 * Sagittalschnitt zwischen zwei Dornfortsätzen. Die Tuohy-Kanüle endet im
 * Periduralraum, die Spinalkanüle im Subarachnoidalraum. Haut links,
 * Spinalkanal rechts im Bild.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 16, y: 22, label: 'Haut' },
  { n: 2, x: 23, y: 34, label: 'Subkutanes Fettgewebe' },
  { n: 3, x: 29, y: 88, label: 'Lig. supraspinale' },
  { n: 4, x: 44, y: 24, label: 'Dornfortsatz' },
  { n: 5, x: 42, y: 60, label: 'Lig. interspinale, zwischen den Dornfortsätzen' },
  { n: 6, x: 61, y: 31, label: 'Lig. flavum: deutlicher Widerstand' },
  { n: 7, x: 72, y: 74, label: 'Periduralraum: Fett, Venenplexus; lumbal etwa 5 mm' },
  { n: 8, x: 79, y: 22, label: 'Dura mater, innen liegt ihr die Arachnoidea an' },
  { n: 9, x: 91, y: 70, label: 'Subarachnoidalraum: Liquor und Cauda equina' },
  { n: 'T', x: 77, y: 34, label: 'Tuohy-Kanüle: Spitze im Periduralraum' },
  { n: 'S', x: 88, y: 51, label: 'Spinalkanüle: Spitze im Subarachnoidalraum' },
]

export default function RaLayers(props: FigureProps) {
  return (
    <Figure title="Schichten beim lumbalen Zugang" {...props}>
      <AnatomyImage
        src={img}
        alt="Sagittalschnitt zwischen zwei lumbalen Dornfortsätzen mit Tuohy-Kanüle im Periduralraum und Spinalkanüle im Subarachnoidalraum"
        width={1600}
        height={1484}
        maxHeight={480}
        marks={MARKS}
      />
    </Figure>
  )
}
