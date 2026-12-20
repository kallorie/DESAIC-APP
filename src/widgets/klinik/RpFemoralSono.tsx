import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/sono-femoralis.webp'

/**
 * Querschnitt und Ultraschallbild der rechten Leiste: Von medial nach lateral
 * liegen V. femoralis, A. femoralis und N. femoralis; der Nerv liegt unter der
 * Fascia iliaca auf dem M. iliopsoas.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 10, y: 46, label: 'V. femoralis, komprimierbar' },
  { n: 2, x: 21, y: 46, label: 'A. femoralis' },
  { n: 3, x: 31, y: 44, label: 'N. femoralis, dreieckig-oval, lateral der Arterie' },
  { n: 4, x: 44, y: 41, label: 'Fascia iliaca' },
  { n: 5, x: 36, y: 65, label: 'M. iliopsoas' },
  { n: 6, x: 20, y: 20, label: 'Fascia lata' },
  { n: 1, x: 61, y: 49, label: '', noLegend: true },
  { n: 2, x: 71, y: 49, label: '', noLegend: true },
  { n: 3, x: 81, y: 44, label: '', noLegend: true },
]

export default function RpFemoralSono(props: FigureProps) {
  return (
    <Figure title="N.-femoralis-Blockade im Ultraschall" {...props}>
      <AnatomyImage
        src={img}
        width={1600}
        height={642}
        alt="Querschnitt der Leiste und zugehöriges Ultraschallbild mit V. femoralis, A. femoralis und N. femoralis unter der Fascia iliaca"
        marks={MARKS}
      />
      <p className="muted small">
        Links Schema, rechts Sonobild; medial jeweils links. Schallkopf quer in der Leistenbeuge, von medial Vene,
        Arterie, Nerv („VAN“ zur Seite des Nervs hin). Nadel in-plane von lateral, Lokalanästhetikum unter die Fascia
        iliaca. Folge: Quadrizepsschwäche, Sturzgefahr bei Mobilisation.
      </p>
    </Figure>
  )
}
