import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/leberlaeppchen.webp'

/**
 * Das Leberläppchen ist um die Zentralvene gebaut; an den Ecken liegen die
 * Portalfelder. Von dort fließt das Blut nach innen, sodass ein Gradient von
 * Sauerstoff, Nährstoffen und Medikamenten entsteht. Die drei Zonen erklären,
 * warum Schädigungen zonal auftreten.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 47, y: 49, label: <><b>Zentralvene</b>, Abfluss zur V. hepatica</> },
  { n: 2, x: 5, y: 24, label: <><b>Portalfeld</b> mit Pfortaderast (blau), Leberarterie (rot) und Gallengang (grün)</> },
  { n: 3, x: 10, y: 46, label: <><b>Zone 1, periportal</b>: O₂-reich, Glukoneogenese, β-Oxidation</> },
  { n: 4, x: 22, y: 40, label: <><b>Zone 2, intermediär</b></> },
  { n: 5, x: 33, y: 50, label: <><b>Zone 3, perizentral</b>: O₂-arm, Biotransformation (CYP)</> },
  { n: 6, x: 72, y: 37, label: <><b>Sinusoide</b>: Mischblut fließt von außen nach innen</> },
  { n: 7, x: 18, y: 54, label: <><b>Gallenkanälchen</b>: Galle fließt nach außen zum Portalfeld</> },
]

export default function LiverLobule(props: FigureProps) {
  return (
    <Figure title="Leberläppchen und metabolische Zonierung" {...props}>
      <AnatomyImage
        src={img}
        width={1518}
        height={1600}
        maxHeight={460}
        alt="Sechseckiges Leberläppchen mit Zentralvene, Portalfeldern und drei Zonen"
        marks={MARKS}
      />
      <p className="muted small">
        Zone 3 trifft ein O₂-Mangel zuerst: zentrolobuläre Nekrose bei Schock und Paracetamol-Toxizität.
      </p>
    </Figure>
  )
}
