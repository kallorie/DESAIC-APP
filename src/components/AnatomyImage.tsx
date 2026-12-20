import type { ReactNode } from 'react'
import './AnatomyImage.css'

/**
 * Anatomische Abbildung als Rasterbild mit darübergelegten Markierungen.
 *
 * Die Bilder enthalten bewusst keine Schrift. Nummern und Fachbegriffe kommen
 * aus dem Code, damit sie korrekt, scharf, durchsuchbar und im dunklen
 * Erscheinungsbild lesbar bleiben. Koordinaten sind Prozent der Bildbreite (x)
 * und Bildhöhe (y).
 */

export interface AnatomyMark {
  /** Nummer in Bild und Legende; ohne Nummer erscheint nur ein Punkt. */
  n?: number | string
  x: number
  y: number
  label: ReactNode
  /** Hervorgehoben, etwa weil die Auswahl darauf zeigt. */
  active?: boolean
  /** Nur im Bild zeigen, nicht in der Legende. */
  noLegend?: boolean
}

interface Props {
  src: string
  alt: string
  /** Pixelmaße des Bildes, für das Seitenverhältnis. */
  width: number
  height: number
  marks?: AnatomyMark[]
  /**
   * Zusätzliche Zeichnung über dem Bild, als SVG-Inhalt in Prozent-
   * koordinaten (0–100 in beiden Richtungen).
   */
  overlay?: ReactNode
  /** Größte Anzeigehöhe in Pixeln, damit Hochformate nicht ausufern. */
  maxHeight?: number
  /** Inhalt neben dem Bild statt der Legende darunter, etwa eine Erklärung. */
  aside?: ReactNode
}

export default function AnatomyImage({ src, alt, width, height, marks = [], overlay, maxHeight = 460, aside }: Props) {
  const legend = marks.filter((m) => m.n !== undefined && !m.noLegend)
  const maxWidth = Math.round((maxHeight * width) / height)
  return (
    <div className={`anat ${aside ? 'anat-with-aside' : ''}`}>
      <div className="anat-plate" style={{ maxWidth }}>
        <div className="anat-stage" style={{ aspectRatio: `${width} / ${height}` }}>
          <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" draggable={false} />
          {overlay && (
            <svg className="anat-overlay" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {overlay}
            </svg>
          )}
          {marks.map((m, i) => (
            <span
              key={i}
              className={`anat-mark ${m.active ? 'on' : ''} ${m.n === undefined ? 'dot' : ''}`}
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
              aria-hidden="true"
            >
              {m.n}
            </span>
          ))}
        </div>
      </div>
      {aside ? (
        <div className="anat-aside">{aside}</div>
      ) : (
        legend.length > 0 && (
          <ol className="anat-legend">
            {legend.map((m, i) => (
              <li key={i} className={m.active ? 'on' : ''}>
                <span className="anat-num">{m.n}</span>
                <span>{m.label}</span>
              </li>
            ))}
          </ol>
        )
      )}
    </div>
  )
}

/** Legende als eigene Liste, für Abbildungen mit Text neben dem Bild. */
export function AnatomyLegend({ marks }: { marks: AnatomyMark[] }) {
  return (
    <ol className="anat-legend anat-legend-compact">
      {marks
        .filter((m) => m.n !== undefined && !m.noLegend)
        .map((m, i) => (
          <li key={i} className={m.active ? 'on' : ''}>
            <span className="anat-num">{m.n}</span>
            <span>{m.label}</span>
          </li>
        ))}
    </ol>
  )
}
