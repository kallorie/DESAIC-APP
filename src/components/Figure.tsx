import type { ReactNode } from 'react'

/**
 * Einheitlicher Rahmen für alle Abbildungen.
 *
 * Aufbau nach dem Vorbild gedruckter Lehrbücher: die Grafik in einem dünn
 * gerahmten Feld, darunter eine Legende aus fetter Nummer, Titel und einem
 * erklärenden Satz. `source` nennt die Vorlage, nach der die Abbildung in
 * eigener Darstellung neu gezeichnet wurde.
 */

export interface FigureProps {
  /** Abbildungsnummer innerhalb des Kapitels, z. B. "1.3". */
  nr?: string
  /** Erklärender Satz unter dem Titel. */
  legend?: ReactNode
  /** Vorlage, nach der neu gezeichnet wurde, z. B. "Striebel, Kap. 64, S. 1225". */
  source?: string
}

interface Props extends FigureProps {
  title: string
  /** Markiert Abbildungen, die sich bedienen lassen. */
  interactive?: boolean
  children: ReactNode
}

export default function Figure({ nr, title, legend, source, interactive, children }: Props) {
  return (
    <figure className="figure">
      <div className="figure-frame">{children}</div>
      <figcaption className="figure-caption">
        <strong>
          {nr ? `Abb. ${nr} ` : ''}
          {title}.
        </strong>{' '}
        {legend}
        {interactive && <span className="figure-tag">interaktiv</span>}
        {source && <span className="figure-source">Eigene Darstellung nach {source}.</span>}
      </figcaption>
    </figure>
  )
}
