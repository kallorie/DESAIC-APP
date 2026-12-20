import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/sono-tap-esp.webp'

/**
 * Faszienebenenblockaden des Rumpfs als schematische Ultraschallbilder:
 * links der TAP-Block (Querschnitt der seitlichen Bauchwand), rechts der
 * Erector-spinae-Plane-Block (parasagittal über den Querfortsätzen).
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 44, y: 34, label: 'M. obliquus externus abdominis' },
  { n: 2, x: 44, y: 44, label: 'M. obliquus internus abdominis' },
  { n: 3, x: 44, y: 56, label: 'M. transversus abdominis' },
  { n: 4, x: 31, y: 51, label: 'TAP-Ebene mit Lokalanästhetikum: ventrale Äste Th10–L1' },
  { n: 5, x: 12, y: 74, label: 'Peritoneum und Darm' },
  { n: 6, x: 93, y: 31, label: 'M. trapezius' },
  { n: 7, x: 93, y: 42, label: 'M. rhomboideus major' },
  { n: 8, x: 93, y: 52, label: 'M. erector spinae' },
  { n: 9, x: 94, y: 67, label: 'Querfortsätze mit Schallschatten' },
  { n: 10, x: 79, y: 56, label: 'ESP: Kanülenspitze unter dem M. erector spinae am Querfortsatz' },
]

export default function RpTruncalPlanes(props: FigureProps) {
  return (
    <Figure title="Faszienebenenblockaden: TAP und Erector-spinae-Plane" {...props}>
      <AnatomyImage
        src={img}
        alt="Schematische Ultraschallbilder von TAP-Block an der seitlichen Bauchwand und Erector-spinae-Plane-Block über den Querfortsätzen"
        width={1600}
        height={638}
        maxHeight={380}
        marks={MARKS}
      />
      <p className="muted small" style={{ margin: '0.6rem 0 0' }}>
        Links TAP-Block, rechts ESP-Block. TAP: Interfaszialraum zwischen M. obliquus internus und M. transversus, somatische Analgesie der Bauchwand. ESP:
        Ausbreitung über mehrere Segmente, Wirkort variabel. Gezeichnete Darstellung.
      </p>
    </Figure>
  )
}
