import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/nephron.webp'

/**
 * Nephron mit den Hauptorten der Natriumrückresorption und den
 * Angriffspunkten der Diuretika.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 34, y: 15, label: <><b>Glomerulus</b>: GFR 120 ml/min, 180 l/Tag</> },
  {
    n: 2,
    x: 20,
    y: 31,
    label: (
      <>
        <b>Proximaler Tubulus</b>, Na⁺-Rückresorption 65 %: Na⁺/H⁺-Austauscher, Glukose, Aminosäuren, Bikarbonat.
        Angriffspunkt: Acetazolamid, Mannitol
      </>
    ),
  },
  { n: 3, x: 39, y: 72, label: <><b>Absteigender Teil der Henle-Schleife</b>, wasserdurchlässig</> },
  {
    n: 4,
    x: 52,
    y: 48,
    label: (
      <>
        <b>Aufsteigender Teil der Henle-Schleife</b>, 25 %: Na⁺-K⁺-2Cl⁻-Cotransporter, wasserundurchlässig.
        Angriffspunkt: Schleifendiuretika
      </>
    ),
  },
  {
    n: 5,
    x: 66,
    y: 12,
    label: (
      <>
        <b>Distaler Tubulus</b>, 5 %: Na⁺-Cl⁻-Cotransporter, Calciumrückresorption. Angriffspunkt: Thiazide
      </>
    ),
  },
  {
    n: 6,
    x: 82,
    y: 64,
    label: (
      <>
        <b>Sammelrohr</b>, 3 %: ENaC unter Aldosteron, Aquaporine unter ADH. Angriffspunkt: Amilorid, Spironolacton;
        Endharn 1–2 l/Tag
      </>
    ),
  },
]

export default function NephronMap(props: FigureProps) {
  return (
    <Figure title="Nephron und Angriffspunkte der Diuretika" {...props}>
      <AnatomyImage
        src={img}
        width={1219}
        height={1600}
        maxHeight={480}
        alt="Nephron mit Glomerulus, proximalem Tubulus, Henle-Schleife, distalem Tubulus und Sammelrohr"
        marks={MARKS}
      />
      <p className="muted small">Die gestrichelte Linie trennt Rinde (oben) und Mark (unten).</p>
    </Figure>
  )
}
