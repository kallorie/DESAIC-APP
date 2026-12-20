import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/hals-querschnitt.webp'

/**
 * Querschnitt der rechten Halsseite in Höhe des Ringknorpels, ausgerichtet wie
 * im Ultraschall bei der Punktion der V. jugularis interna: Haut oben, Mittellinie
 * links im Bild.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 62, y: 28, label: 'M. sternocleidomastoideus' },
  { n: 2, x: 52, y: 38, label: 'V. jugularis interna: lateral, oberflächlich; komprimierbar, atemvariabel, größer in Kopftieflage' },
  { n: 3, x: 37, y: 42, label: 'A. carotis communis: medial und tiefer; pulsatil, nicht komprimierbar' },
  { n: 4, x: 47, y: 50, label: 'N. vagus in der Gefäß-Nerven-Scheide' },
  { n: 5, x: 26, y: 26, label: 'Schilddrüse' },
  { n: 6, x: 8, y: 25, label: 'Trachea' },
  { n: 7, x: 9, y: 42, label: 'Ösophagus' },
  { n: 8, x: 62, y: 57, label: 'M. scalenus anterior mit N. phrenicus' },
  { n: 9, x: 30, y: 66, label: 'A. und V. vertebralis im Querfortsatz' },
  { n: 10, x: 8, y: 56, label: 'Wirbelkörper (C6)' },
]

export default function AnatNeckVessels(props: FigureProps) {
  return (
    <Figure title="Rechte Halsseite im Querschnitt: Lage der V. jugularis interna" {...props}>
      <AnatomyImage
        src={img}
        alt="Querschnitt der rechten Halsseite in Höhe des Ringknorpels mit V. jugularis interna lateral der A. carotis communis"
        width={995}
        height={1401}
        maxHeight={500}
        marks={MARKS}
        overlay={<line x1={88} y1={12} x2={56} y2={36} stroke="#2a333c" strokeWidth={2.5} strokeDasharray="6 4" />}
      />
      <p className="muted small" style={{ margin: '0.6rem 0 0' }}>
        Gestrichelt: Stichrichtung in plane von lateral. Die Pleurakuppel liegt weiter kaudal; je tiefer punktiert wird,
        desto größer die Pneumothoraxgefahr.
      </p>
    </Figure>
  )
}
