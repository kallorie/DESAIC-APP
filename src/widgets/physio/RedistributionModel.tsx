import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/umverteilung.webp'

/**
 * Die Umverteilungshypothermie ist der Hauptmechanismus des frühen Kernabfalls.
 * Anästhetika heben den vasokonstriktorischen Tonus auf; warmes Kernblut fließt
 * in die kühle Peripherie, der Gesamtwärmegehalt bleibt zunächst gleich, der
 * Kern kühlt dennoch um etwa 1 °C ab.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 20, y: 30, label: <><b>Wach</b>: warmer Kern, durch Vasokonstriktion abgegrenzt</> },
  { n: 2, x: 15, y: 86, label: <><b>Wach</b>: kühle Schale, Extremitäten 2–4 °C unter der Kerntemperatur</> },
  { n: 3, x: 80, y: 30, label: <><b>Nach Einleitung</b>: Kern um etwa 1 °C kühler</> },
  { n: 4, x: 75, y: 86, label: <><b>Nach Einleitung</b>: Vasodilatation, Wärme fließt in die Peripherie</> },
]

export default function RedistributionModel(props: FigureProps) {
  return (
    <Figure title="Umverteilung von Wärme bei Narkosebeginn" {...props}>
      <AnatomyImage
        src={img}
        width={1600}
        height={1316}
        maxHeight={440}
        alt="Wärmebild zweier Körper: links wach mit warmem Kern und kühlen Extremitäten, rechts nach Einleitung mit gleichmäßig verteilter, etwas niedrigerer Temperatur"
        marks={MARKS}
      />
      <p className="muted small">Links wach, rechts nach Narkoseeinleitung. Rot: warm, blau: kühl.</p>
    </Figure>
  )
}
