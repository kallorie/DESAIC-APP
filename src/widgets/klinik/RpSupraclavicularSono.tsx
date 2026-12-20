import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/sono-supraklavikulaer.webp'

/**
 * Supraklavikuläre Region links als anatomisches Schnittbild, rechts als
 * Ultraschallbild in derselben Orientierung (lateral links im Bild): Der Plexus
 * liegt als traubenartiges Bündel lateral und oberhalb der A. subclavia auf der
 * ersten Rippe; darunter die Pleura.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 17, y: 50, label: 'Plexus brachialis als „Traubenbündel“ (Trunci/Divisionen), lateral und oberhalb der Arterie' },
  { n: 2, x: 27, y: 46, label: 'A. subclavia als Leitstruktur' },
  { n: 3, x: 14, y: 74, label: 'Erste Rippe mit Schallschatten: schützt die Pleura' },
  { n: 4, x: 33, y: 85, label: 'Pleura und Lunge: Pleura gleitet atemsynchron' },
  { n: 5, x: 30, y: 62, label: '„Corner pocket“: Injektion im Winkel zwischen Arterie und Rippe (Truncus inferior)' },
  { n: 1, x: 66, y: 50, label: '', noLegend: true },
  { n: 2, x: 78, y: 48, label: '', noLegend: true },
  { n: 3, x: 63, y: 66, label: '', noLegend: true },
  { n: 5, x: 77, y: 61, label: '', noLegend: true },
]

export default function RpSupraclavicularSono(props: FigureProps) {
  return (
    <Figure title="Supraklavikuläre Plexusanästhesie im Ultraschall" {...props}>
      <AnatomyImage
        src={img}
        alt="Supraklavikuläre Region als Schnittbild und als Ultraschallbild mit Plexus, A. subclavia, erster Rippe und Pleura"
        width={1600}
        height={801}
        maxHeight={400}
        marks={MARKS}
      />
      <p className="muted small" style={{ margin: '0.6rem 0 0' }}>
        Schallkopf in der Fossa supraclavicularis. Risiko: Pneumothorax, Gefäßpunktion; Phrenikusparese seltener als
        interskalenär.
      </p>
    </Figure>
  )
}
