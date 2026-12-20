import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/reflexbogen.webp'

/** Monosynaptischer Dehnungsreflex und polysynaptischer Beugereflex im Vergleich. */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 12, y: 15, label: <><b>Muskelspindel</b> im M. quadriceps</> },
  { n: 2, x: 28, y: 16, label: <><b>Ia-Afferenz</b>: Dehnungsreflex, monosynaptisch</> },
  { n: 3, x: 52, y: 39, label: <><b>Spinalganglion</b> der Hinterwurzel, nur afferente Fasern</> },
  { n: 4, x: 66, y: 56, label: <><b>α-Motoneuron der Strecker</b>: eine Synapse, Kontraktion des gedehnten Muskels</> },
  { n: 5, x: 4, y: 70, label: <><b>Nozizeptor</b> der Haut, Aδ- und C-Faser: Beugereflex, polysynaptisch</> },
  { n: 6, x: 77, y: 45, label: <><b>Interneurone</b>, über mehrere Segmente</> },
  { n: 7, x: 77, y: 63, label: <><b>α-Motoneuron der Beuger</b>: Beuger an, Strecker gehemmt</> },
  { n: 8, x: 56, y: 75, label: <><b>Vorderwurzel</b>, nur efferente Fasern</> },
]

export default function ReflexArcs(props: FigureProps) {
  return (
    <Figure title="Monosynaptischer und polysynaptischer Reflexbogen" {...props}>
      <AnatomyImage
        src={img}
        width={1600}
        height={848}
        alt="Kniegelenk mit Muskelspindel und Hautnozizeptor, verbunden über Hinter- und Vorderwurzel mit dem Rückenmarksquerschnitt"
        marks={MARKS}
      />
      <p className="muted small">
        Der Dehnungsreflex läuft über eine einzige Synapse zwischen Ia-Afferenz und α-Motoneuron; seine Latenz beträgt wenige
        Millisekunden, und er ist durch Anästhetika erst spät zu unterdrücken. Der nozizeptive Beugereflex schaltet über Interneurone mehrere
        Segmente um, hemmt zugleich die Antagonisten und ist das spinale Korrelat der Bewegungsantwort auf den Hautschnitt. Die mit der MAC
        gemessene Immobilität beruht überwiegend auf der Dämpfung dieses spinalen Reflexes, nicht auf einer kortikalen Wirkung.
      </p>
    </Figure>
  )
}
