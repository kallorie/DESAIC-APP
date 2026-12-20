import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/endplatte.webp'

/**
 * Motorische Endplatte: Nervenendigung mit Vesikeln, synaptischer Spalt,
 * postsynaptische Faltung mit nikotinergen Rezeptoren auf den Faltenkämmen
 * und Acetylcholinesterase.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 50, y: 10, label: <><b>Motorisches Axon</b>: das Aktionspotenzial öffnet spannungsabhängige Ca²⁺-Kanäle</> },
  { n: 2, x: 64, y: 47, label: <><b>Ca²⁺-Kanäle</b> an der aktiven Zone</> },
  { n: 3, x: 48, y: 41, label: <><b>Vesikel mit Acetylcholin</b>, etwa 10 000 Moleküle je Quant</> },
  { n: 4, x: 55, y: 57, label: <><b>Synaptischer Spalt</b>, etwa 50 nm breit</> },
  { n: 5, x: 37, y: 55, label: <><b>Acetylcholinesterase</b>, spaltet ACh in Millisekunden</> },
  { n: 6, x: 47, y: 62, label: <><b>Nikotinerger Rezeptor</b> (2 α, β, δ, ε) auf den Faltenkämmen; öffnet erst bei zwei besetzten α</> },
  { n: 7, x: 63, y: 73, label: <><b>Postsynaptische Faltung</b>, vergrößert die Rezeptorfläche</> },
  { n: 8, x: 50, y: 88, label: 'Muskelfaser' },
]

export default function Endplate(props: FigureProps) {
  return (
    <Figure title="Motorische Endplatte" {...props}>
      <AnatomyImage
        src={img}
        width={1600}
        height={1386}
        maxHeight={480}
        alt="Motorische Endplatte mit Nervenendigung, Vesikeln, synaptischem Spalt und gefalteter Muskelmembran mit Rezeptoren"
        marks={MARKS}
      />
      <p className="muted small">
        Ein Aktionspotenzial setzt etwa 200 Quanten frei, ein Vielfaches der zur Auslösung nötigen Menge.
      </p>
    </Figure>
  )
}
