import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/atemweg-kind-erwachsener.webp'

/**
 * Atemweg des Säuglings und des Erwachsenen im Sagittalschnitt. Links der
 * Säugling mit hoch stehendem Kehlkopf (C3–C4), großer Zunge und
 * trichterförmigem Larynx, rechts der Erwachsene mit Kehlkopf auf Höhe C5–C6
 * und eher zylindrischem Larynx. Die Halswirbel dienen als Höhenmaßstab.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 11, y: 64, label: 'Säugling: Zunge füllt fast die ganze Mundhöhle' },
  { n: 2, x: 19, y: 71, label: 'Säugling: Epiglottis lang, Ω-förmig, weich' },
  { n: 3, x: 24, y: 74, label: 'Säugling: Glottis hoch, etwa C3–C4' },
  { n: 4, x: 18, y: 86, label: 'Säugling: Larynx trichterförmig, engste Stelle funktionell der Ringknorpel' },
  { n: 5, x: 63, y: 63, label: 'Erwachsener: Zunge im Verhältnis kleiner' },
  { n: 6, x: 71, y: 71, label: 'Erwachsener: Epiglottis flach, breit' },
  { n: 7, x: 79, y: 84, label: 'Erwachsener: Glottis tief, etwa C5–C6' },
  { n: 8, x: 73, y: 91, label: 'Erwachsener: Larynx eher zylindrisch, engste Stelle die Glottis' },
]

export default function PdAirwayCompare(props: FigureProps) {
  return (
    <Figure title="Atemweg des Säuglings und des Erwachsenen" {...props}>
      <AnatomyImage
        src={img}
        alt="Sagittalschnitte von Kopf und Hals eines Säuglings und eines Erwachsenen im Vergleich"
        width={1600}
        height={965}
        maxHeight={480}
        marks={MARKS}
      />
    </Figure>
  )
}
