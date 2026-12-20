import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/defi-elektroden.webp'

/**
 * Elektrodenpositionen zur Defibrillation: Standard ist die anterolaterale
 * Lage, bei refraktärem Kammerflimmern der Wechsel auf die anteroposteriore
 * Lage (Vektorwechsel). Ansicht von vorn und von hinten.
 */

const MARKS: AnatomyMark[] = [
  { n: 'A1', x: 12, y: 46, label: 'Anterolateral (Standard): rechts unter der Klavikula, neben dem Sternum' },
  { n: 'A2', x: 38, y: 64, label: 'Anterolateral: links seitlich unterhalb der Achsel, Mitte in der mittleren Axillarlinie (V6)' },
  { n: 'P1', x: 34, y: 50, label: 'Anteroposterior (Vektorwechsel): links präkordial (gestrichelt)' },
  { n: 'P2', x: 80, y: 54, label: 'Anteroposterior: links paravertebral unterhalb der Skapula' },
]

export default function ReaPadPositions(props: FigureProps) {
  return (
    <Figure title="Elektrodenposition bei der Defibrillation" {...props}>
      <AnatomyImage
        src={img}
        alt="Oberkörper von vorn mit anterolateralen Defibrillationselektroden und von hinten mit linker paravertebraler Elektrode"
        width={1600}
        height={1010}
        maxHeight={420}
        marks={MARKS}
        overlay={
          <>
            <rect x={26} y={49} width={5.5} height={10.5} rx={1.2} fill="none" stroke="#2a333c" strokeWidth={2} strokeDasharray="5 3" />
          </>
        }
      />
      <p className="muted small" style={{ margin: '0.6rem 0 0' }}>
        Links die Ansicht von vorn, rechts von hinten. Abstand zu implantierten Geräten über 8 cm. In der Ansicht von hinten liegt die linke Körperseite links im Bild.
      </p>
    </Figure>
  )
}
