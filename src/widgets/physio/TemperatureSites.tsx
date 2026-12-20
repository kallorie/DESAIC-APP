import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { AnatomyLegend, type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/temperaturmessorte.webp'
import { TEMPERATURE_SITES } from './models/thermoreg'

/**
 * Die Temperaturmessung zielt auf die Kerntemperatur. Kernnahe Orte wie der
 * distale Ösophagus oder der Nasopharynx folgen raschen Änderungen; Blase und
 * Rektum sind träge, Haut und Axilla unterschätzen den Kern.
 */

/** Lage der Messorte im Bild (Prozent); das Trommelfell ist nicht abgebildet. */
const POS: Partial<Record<(typeof TEMPERATURE_SITES)[number]['ort'], [number, number][]>> = {
  Pulmonalarterie: [[60, 40]],
  'distaler Ösophagus': [[67, 51]],
  Nasopharynx: [[51, 18]],
  'Blase, Rektum': [
    [55, 86],
    [77, 84],
  ],
  'Haut, Axilla': [[28, 41]],
}

export default function TemperatureSites(props: FigureProps) {
  const marks: AnatomyMark[] = []
  TEMPERATURE_SITES.forEach((s, i) => {
    const label = (
      <>
        <b>{s.ort}</b> ({s.typ}): {s.hinweis}
      </>
    )
    const pos = POS[s.ort]
    if (!pos) {
      marks.push({ n: i + 1, x: -100, y: -100, label })
      return
    }
    pos.forEach(([x, y], k) => marks.push({ n: i + 1, x, y, label: k ? '' : label, noLegend: k > 0 }))
  })
  return (
    <Figure title="Orte der Temperaturmessung" {...props}>
      <AnatomyImage
        src={img}
        width={720}
        height={1600}
        maxHeight={520}
        alt="Medianschnitt von Kopf und Rumpf mit den Messorten der Temperatur"
        marks={marks.filter((m) => m.x >= 0)}
        aside={
          <div>
            <AnatomyLegend marks={marks} />
            <p className="muted small">
              Das Trommelfell ist nicht abgebildet. Für den intraoperativen Alltag gilt der distale Ösophagus als
              praktikabler Standard; die Pulmonalarterie ist der Goldstandard.
            </p>
          </div>
        }
      />
    </Figure>
  )
}
