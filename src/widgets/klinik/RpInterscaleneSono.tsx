import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/sono-interskalenaer.webp'

/**
 * Querschnitt und Ultraschallbild der interskalenären Region in Höhe C6,
 * Schallkopf quer: Die Wurzeln C5 bis C7 liegen als runde, dunkle Strukturen
 * übereinander zwischen M. scalenus anterior und medius.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 27, y: 14, label: 'M. sternocleidomastoideus' },
  { n: 2, x: 7, y: 30, label: 'A. carotis communis' },
  { n: 3, x: 14, y: 38, label: 'V. jugularis interna' },
  { n: 4, x: 21, y: 36, label: 'M. scalenus anterior, darauf der N. phrenicus' },
  { n: 5, x: 41, y: 68, label: 'M. scalenus medius' },
  { n: 'C5', x: 34, y: 41, label: 'Wurzeln C5, C6, C7 übereinander („Ampel“)' },
  { n: 'C6', x: 36, y: 50, label: '', noLegend: true },
  { n: 'C7', x: 38, y: 59, label: '', noLegend: true },
  { n: 6, x: 18, y: 72, label: 'A. vertebralis' },
  { n: 'C5', x: 75, y: 40, label: '', noLegend: true },
  { n: 'C7', x: 78, y: 60, label: '', noLegend: true },
]

export default function RpInterscaleneSono(props: FigureProps) {
  return (
    <Figure title="Interskalenäre Plexusanästhesie im Ultraschall" {...props}>
      <AnatomyImage
        src={img}
        width={1600}
        height={687}
        alt="Querschnitt des Halses in Höhe C6 und zugehöriges Ultraschallbild mit den Wurzeln C5 bis C7 zwischen den Skalenusmuskeln"
        marks={MARKS}
      />
      <p className="muted small">
        Links Schema, rechts Sonobild; medial jeweils links. Nadel in-plane von lateral, Ziel zwischen C5 und C6,
        extraneural; ein kleines Volumen (5–10 ml) reicht. Folgen der Ausbreitung: N. phrenicus auf dem M. scalenus
        anterior, Zwerchfellparese fast regelhaft; Ganglion stellatum, Horner-Syndrom; N. laryngeus recurrens,
        Heiserkeit.
      </p>
    </Figure>
  )
}
