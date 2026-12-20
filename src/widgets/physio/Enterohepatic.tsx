import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/enterohepatisch.webp'
import { de } from './lib/scale'
import { ENTEROHEPATIC } from './models/leber'

/**
 * Gallensäuren werden in der Leber gebildet, mit der Galle in den Darm
 * abgegeben und im terminalen Ileum zu 95 % rückresorbiert. Dieser Kreislauf
 * erhält einen kleinen Pool und erklärt, warum eine Ileumresektion oder ein
 * Gallensäurenbinder die Fettverdauung stört.
 */

export default function Enterohepatic(props: FigureProps) {
  const loss = Math.round((1 - ENTEROHEPATIC.reabsorption) * 100)
  const marks: AnatomyMark[] = [
    { n: 1, x: 18, y: 22, label: <><b>Leber</b>: Synthese der Gallensäuren aus Cholesterin</> },
    { n: 2, x: 28, y: 36, label: <><b>Gallenblase</b> und Ductus choledochus</> },
    { n: 3, x: 33, y: 50, label: <><b>Duodenum</b>: Galle {de(ENTEROHEPATIC.dailySecretion, 0)} g/Tag, Mizellen für die Fettverdauung</> },
    { n: 4, x: 31, y: 77, label: <><b>Terminales Ileum</b>: {de(ENTEROHEPATIC.reabsorption * 100, 0)} % werden rückresorbiert</> },
    { n: 5, x: 50, y: 37, label: <><b>Pfortader</b> mit Mesenterialvenen: Rückweg zur Leber</> },
    { n: 6, x: 13, y: 62, label: <><b>Kolon</b>: {loss} % gehen mit dem Stuhl verloren</> },
  ]
  return (
    <Figure title="Enterohepatischer Kreislauf der Gallensäuren" {...props}>
      <AnatomyImage
        src={img}
        width={1178}
        height={1600}
        maxHeight={500}
        alt="Oberbauch mit Leber, Gallenblase, Duodenum, Dünndarm, terminalem Ileum und Pfortadersystem"
        marks={marks}
      />
      <p className="muted small">
        Pool etwa {de(ENTEROHEPATIC.pool, 0)} g, {de(ENTEROHEPATIC.cyclesPerMeal, 0)} Kreisläufe je Mahlzeit; der Verlust
        von {loss} % wird durch Neusynthese ersetzt. Ileumresektion oder Colestyramin unterbrechen den Kreislauf und
        führen zu Fettmalabsorption.
      </p>
    </Figure>
  )
}
