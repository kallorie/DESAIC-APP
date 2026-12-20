import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/aortokaval.webp'
import { AORTOCAVAL } from './models/lebensphasen'

/**
 * Ab etwa der 20. Woche komprimiert der Uterus in Rückenlage die V. cava inferior
 * und die Aorta. Der venöse Rückstrom fällt, Herzzeitvolumen und uteroplazentare
 * Durchblutung sinken. Die Linksseitenlage oder ein Keil unter die rechte Hüfte
 * verlagert den Uterus und stellt den Rückstrom wieder her.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 25, y: 22, label: 'Gravider Uterus' },
  { n: 2, x: 20, y: 66, label: <>V. cava inferior: in Rückenlage abgeflacht, in Linksseitenlage frei</> },
  { n: 3, x: 29, y: 66, label: 'Aorta abdominalis' },
  { n: 4, x: 24, y: 80, label: 'Lendenwirbelkörper' },
  { n: 2, x: 72, y: 59, label: '', noLegend: true },
  { n: 3, x: 79, y: 62, label: '', noLegend: true },
  { n: 5, x: 60, y: 88, label: 'Keil unter der rechten Hüfte, etwa 15°' },
]

export default function AortocavalCompression(props: FigureProps) {
  return (
    <Figure title="Aortokavale Kompression und Linksseitenlage" {...props}>
      <AnatomyImage
        src={img}
        width={1600}
        height={626}
        alt="Querschnitt durch das Abdomen einer Schwangeren: links in Rückenlage mit abgeflachter V. cava, rechts mit Keil unter der rechten Hüfte und freier V. cava"
        marks={MARKS}
      />
      <p className="muted small">
        Links Rückenlage: Herzzeitvolumen und uteroplazentare Perfusion sinken. Rechts Linksseitenlage oder Keil: der
        Rückstrom ist wiederhergestellt. {AORTOCAVAL.massnahme}; ab etwa der 20. Woche nicht mehr flach auf dem Rücken
        lagern.
      </p>
    </Figure>
  )
}
