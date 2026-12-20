import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { AnatomyLegend, type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/rotameter.webp'

/**
 * Das Rotameter ist ein Flowmeter mit variabler Öffnung und konstanter
 * Druckdifferenz: Der Schwimmer steigt im konischen Rohr so weit, bis der
 * Ringspalt den Fluss mit einem Druckabfall passieren lässt, der seinem Gewicht
 * entspricht. Im engen unteren Bereich ist die Strömung laminar (Viskosität),
 * im weiten oberen turbulent (Dichte).
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 50, y: 4, label: 'Gasaustritt zum Mischer' },
  { n: 2, x: 50, y: 26, label: <><b>Oben</b>: Ringspalt weit, kurz wie eine Blende; turbulente Strömung, abhängig von der Dichte</> },
  { n: 3, x: 55, y: 42, label: <><b>Schwimmer</b>: Ablesung an der Oberkante; konstante Druckdifferenz = Gewicht / Querschnittsfläche</> },
  { n: 4, x: 50, y: 63, label: <><b>Unten</b>: Ringspalt eng, lang wie ein Rohr; laminare Strömung, abhängig von der Viskosität</> },
  { n: 5, x: 22, y: 87, label: <><b>Nadelventil</b> mit Drehknopf</> },
  { n: 6, x: 55, y: 97, label: 'Gaseintritt von der Versorgung' },
]

export default function Rotameter(props: FigureProps) {
  return (
    <Figure title="Rotameter" {...props}>
      <AnatomyImage
        src={img}
        width={342}
        height={1600}
        maxHeight={460}
        alt="Konisches Glasrohr eines Rotameters mit Schwimmer und Nadelventil"
        marks={MARKS}
        aside={
          <div>
            <AnatomyLegend marks={MARKS} />
            <p className="muted small">
              Mehr Fluss braucht einen größeren Ringspalt, der Schwimmer steigt. Kalibriert für ein Gas, eine Temperatur
              und einen Druck.
            </p>
          </div>
        }
      />
    </Figure>
  )
}
