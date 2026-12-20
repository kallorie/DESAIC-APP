import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { AnatomyLegend, type AnatomyMark } from '../../components/AnatomyImage'
import larynxImg from '../../assets/anatomie/larynx.webp'

/**
 * Larynx von lateral (schematisch) mit Knorpeln, Membranen und sensibler sowie
 * motorischer Innervation durch N. laryngeus superior und N. laryngeus recurrens.
 */

type Nerve = 'int' | 'ext' | 'rec' | 'glosso'

const NERVES: Record<Nerve, { label: string; text: string }> = {
  int: {
    label: 'R. internus (N. laryngeus sup.)',
    text: 'Sensibel für die Schleimhaut oberhalb der Stimmlippen einschließlich Epiglottis-Unterseite und Recessus piriformis. Durchtritt durch die Membrana thyrohyoidea; dort Ziel des Blocks für die Wachintubation.',
  },
  ext: {
    label: 'R. externus (N. laryngeus sup.)',
    text: 'Motorisch für den M. cricothyroideus, den einzigen äußeren Spanner der Stimmlippen. Läsion bei Schilddrüsenoperationen: monotone, leise Stimme.',
  },
  rec: {
    label: 'N. laryngeus recurrens',
    text: 'Motorisch für alle inneren Kehlkopfmuskeln einschließlich des einzigen Öffners, M. cricoarytaenoideus posterior; sensibel unterhalb der Stimmlippen. Links um den Aortenbogen, rechts um die A. subclavia.',
  },
  glosso: {
    label: 'N. glossopharyngeus',
    text: 'Sensibel für das hintere Zungendrittel, die Vallecula und die Vorderseite der Epiglottis; Auslöser des Würgereflexes beim Einführen des Laryngoskops.',
  },
}

/** Lage der Nerven im Bild, in Prozent von Breite und Höhe. */
const NERVE_POS: Record<Nerve, [number, number]> = {
  int: [44, 23],
  ext: [55, 57],
  rec: [77, 82],
  glosso: [37, 8],
}

const STRUCTURES: AnatomyMark[] = [
  { n: 1, x: 18, y: 16, label: 'Os hyoideum' },
  { n: 2, x: 33, y: 4, label: 'Epiglottis (Spitze)' },
  { n: 3, x: 22, y: 25, label: 'Membrana thyrohyoidea' },
  { n: 4, x: 33, y: 42, label: 'Cartilago thyroidea; Stimmlippen etwa in halber Höhe' },
  { n: 5, x: 17, y: 64, label: 'Lig. cricothyroideum (Koniotomie)' },
  { n: 6, x: 44, y: 66, label: 'M. cricothyroideus' },
  { n: 7, x: 26, y: 73, label: 'Cartilago cricoidea (einziger geschlossener Ring)' },
  { n: 8, x: 45, y: 88, label: 'Trachea' },
]

export default function AnatLarynx(props: FigureProps) {
  const [sel, setSel] = useState<Nerve>('rec')
  const nerveMarks: AnatomyMark[] = (Object.keys(NERVES) as Nerve[]).map((n) => ({
    x: NERVE_POS[n][0],
    y: NERVE_POS[n][1],
    label: NERVES[n].label,
    active: n === sel,
    noLegend: true,
  }))
  return (
    <Figure title="Larynx: Knorpel, Membranen und Innervation" interactive {...props}>
      <div className="chips row">
        {(Object.keys(NERVES) as Nerve[]).map((n) => (
          <button key={n} type="button" className={`chip ${sel === n ? 'on' : ''}`} onClick={() => setSel(n)}>
            {NERVES[n].label}
          </button>
        ))}
      </div>
      <AnatomyImage
        src={larynxImg}
        alt="Larynx von lateral mit Zungenbein, Schildknorpel, Ringknorpel, Trachea sowie N. laryngeus superior und recurrens"
        width={852}
        height={1534}
        maxHeight={520}
        marks={[...STRUCTURES, ...nerveMarks]}
        aside={
          <>
            <p style={{ margin: '0 0 0.4rem' }}>
              <strong>{NERVES[sel].label}</strong>
              <span className="muted"> (roter Punkt)</span>
            </p>
            <p style={{ margin: '0 0 0.9rem' }}>{NERVES[sel].text}</p>
            <AnatomyLegend marks={STRUCTURES} />
          </>
        }
      />
    </Figure>
  )
}
