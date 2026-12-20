import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/hf-chirurgie.webp'

/**
 * In der monopolaren Hochfrequenzchirurgie fließt der Strom von der kleinen
 * aktiven Elektrode durch den Patienten zur großflächigen Neutralelektrode.
 * Die Wärmewirkung entsteht dort, wo die Stromdichte hoch ist; bei der
 * bipolaren Technik fließt der Strom nur zwischen den Branchen der Pinzette.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 10, y: 15, label: <><b>Generator</b>, 0,3–3 MHz</> },
  { n: 2, x: 27, y: 38, label: <><b>Aktive Elektrode</b>: kleine Fläche, hohe Stromdichte, Wärme</> },
  { n: 3, x: 18, y: 66, label: <><b>Neutralelektrode</b>: große Fläche, niedrige Stromdichte, gut durchblutete Haut</> },
  { n: 1, x: 60, y: 15, label: '', noLegend: true },
  { n: 4, x: 78, y: 40, label: <><b>Bipolare Pinzette</b>: Strom nur zwischen den Branchen, keine Neutralelektrode nötig</> },
]

export default function ElectrosurgeryCircuit(props: FigureProps) {
  return (
    <Figure title="Monopolare und bipolare Hochfrequenzchirurgie" {...props}>
      <AnatomyImage
        src={img}
        width={1600}
        height={608}
        alt="Links monopolare Hochfrequenzchirurgie mit Neutralelektrode am Oberschenkel, rechts bipolare Pinzette"
        marks={MARKS}
      />
      <p className="muted small">Links monopolar, rechts bipolar.</p>
    </Figure>
  )
}
