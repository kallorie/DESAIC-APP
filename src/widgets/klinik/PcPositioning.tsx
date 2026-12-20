import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { POSITIONS, SITES, sitesFor, type SiteId } from './models/komplikationen'
import AnatomyImage from '../../components/AnatomyImage'
import img from '../../assets/anatomie/lagerung.webp'

/**
 * Lagerungsschäden: gefährdete Nerven, Augen und Hautareale je nach
 * Lagerung, auf einer schematischen Körperfigur markiert.
 */

/** Prädilektionsstellen im Bild (Prozent); rechte Körperseite. */
const POS: Record<SiteId, [number, number]> = {
  auge: [18, 9],
  plexus: [24, 21],
  radialis: [22, 40],
  ulnaris: [28, 50],
  femoralis: [47, 43],
  ischiadicus: [53, 50],
  peronaeus: [62, 64],
  haut: [86, 74],
}

export default function PcPositioning(props: FigureProps) {
  const [pos, setPos] = useState('steinschnitt')
  const active = sitesFor(pos)
  const p = POSITIONS.find((x) => x.id === pos)!
  return (
    <Figure title="Lagerungsschäden" interactive {...props}>
      <div className="chips row">
        {POSITIONS.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === pos ? 'on' : ''}`} onClick={() => setPos(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <AnatomyImage
        src={img}
        alt={`Patient in Rückenlage auf dem OP-Tisch mit markierten Prädilektionsstellen; ${p.label}: gefährdet ${active.map((x) => SITES[x]).join(', ')}`}
        width={1600}
        height={1113}
        maxHeight={400}
        marks={(Object.keys(POS) as SiteId[]).map((x) => ({
          x: POS[x][0],
          y: POS[x][1],
          label: SITES[x],
          active: active.includes(x),
          noLegend: true,
        }))}
        aside={
          <>
            <p style={{ margin: 0 }}>
              <strong>Gefährdet bei {p.label}</strong>
            </p>
            <ul style={{ margin: '0.4rem 0', paddingLeft: '1.1rem' }}>
              {active.map((x) => (
                <li key={x}>{SITES[x]}</li>
              ))}
            </ul>
            <p style={{ margin: 0 }}>{p.note}</p>
          </>
        }
      />
      <div className="controls">
        <p className="muted small">
          Rote Punkte: gefährdete Stellen, unabhängig von der Lagerung an einer Figur in Rückenlage gezeigt. Druck, Dehnung und Minderperfusion wirken zusammen; Hypotension, lange OP-Dauer, Diabetes,
          sehr schlanker oder adipöser Habitus erhöhen das Risiko.
        </p>
      </div>
    </Figure>
  )
}
