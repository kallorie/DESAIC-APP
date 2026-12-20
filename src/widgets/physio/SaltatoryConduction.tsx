import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/saltatorisch.webp'

/**
 * Erregungsleitung in markhaltigen und marklosen Fasern: saltatorische
 * Fortleitung von Schnürring zu Schnürring gegenüber kontinuierlicher
 * Fortleitung.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 7, y: 25, label: <><b>Markhaltige Faser</b>: Aα, 12–20 µm, 70–120 m/s; die Erregung springt von Schnürring zu Schnürring</> },
  { n: 2, x: 19, y: 42, label: <><b>Schnürring</b>: hohe Dichte an Na⁺-Kanälen</> },
  { n: 3, x: 35, y: 12, label: <><b>Myelinscheide</b>: hoher Widerstand, geringe Kapazität</> },
  { n: 4, x: 7, y: 85, label: <><b>Marklose Faser</b>: C, 0,4–1,2 µm, 0,5–2 m/s; Na⁺-Kanäle gleichmäßig verteilt</> },
]

export default function SaltatoryConduction(props: FigureProps) {
  return (
    <Figure title="Saltatorische und kontinuierliche Erregungsleitung" {...props}>
      <AnatomyImage
        src={img}
        width={1600}
        height={495}
        alt="Längsschnitt einer markhaltigen Faser mit Schnürringen über einer marklosen Faser"
        marks={MARKS}
      />
      <p className="muted small">
        In der marklosen Faser muss jeder Membranabschnitt einzeln umgeladen werden: langsam, aber mit geringem
        Platzbedarf.
      </p>
    </Figure>
  )
}
