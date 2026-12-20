import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/herz-lungen-maschine.webp'

/**
 * Extrakorporale Zirkulation: venöse Drainage aus dem rechten Vorhof,
 * Reservoir, Pumpe, Oxygenator mit Wärmetauscher, arterieller Filter und
 * Rückgabe in die Aorta ascendens; dazu Kardioplegie, Sauger und Vent.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 14, y: 66, label: <><b>Venöse Drainage</b> aus dem rechten Vorhof, durch Schwerkraft oder Sog</> },
  { n: 2, x: 75, y: 33, label: <><b>Reservoir</b>, venös und Kardiotomie</> },
  { n: 3, x: 90, y: 40, label: <><b>Pumpe</b>, Rollen- oder Zentrifugalpumpe</> },
  { n: 4, x: 88, y: 67, label: <><b>Oxygenator</b> mit Membran und Wärmetauscher; Frischgas O₂/Luft, ggf. Volatile</> },
  { n: 5, x: 77, y: 87, label: <><b>Arterieller Filter</b>, 40 µm</> },
  { n: 6, x: 45, y: 19, label: <><b>Arterielle Linie</b> zur Aortenkanüle, Fluss 2,2–2,5 l/min/m²</> },
  { n: 7, x: 26, y: 26, label: <><b>Aorta ascendens</b></> },
  { n: 8, x: 42, y: 32, label: <><b>Aortenklemme</b></> },
  { n: 9, x: 23, y: 43, label: <><b>Kardioplegie</b>, antegrad in die Aortenwurzel</> },
  { n: 10, x: 45, y: 57, label: <><b>Sauger und Vent</b>, zurück ins Kardiotomiereservoir</> },
]

export default function CsBypassCircuit(props: FigureProps) {
  return (
    <Figure title="Extrakorporale Zirkulation" {...props}>
      <AnatomyImage
        src={img}
        width={1600}
        height={913}
        alt="Eröffneter Thorax mit kanüliertem Herzen und Herz-Lungen-Maschine aus Reservoir, Pumpe, Oxygenator und arteriellem Filter"
        marks={MARKS}
      />
      <p className="muted small">Blau: venöses Blut zur Maschine, rot: oxygeniertes Blut zurück in die Aorta.</p>
    </Figure>
  )
}
