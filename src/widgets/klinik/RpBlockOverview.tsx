import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { BLOCKS, type Region } from './models/rp'

/** Übersicht der gängigen peripheren Blockaden, nach Körperregion gefiltert. */

const REGIONS: { id: Region; label: string }[] = [
  { id: 'obere', label: 'obere Extremität' },
  { id: 'untere', label: 'untere Extremität' },
  { id: 'rumpf', label: 'Rumpfwand' },
]

export default function RpBlockOverview(props: FigureProps) {
  const [r, setR] = useState<Region>('obere')
  const rows = BLOCKS.filter((b) => b.region === r)
  return (
    <Figure title="Periphere Blockaden im Überblick" interactive {...props}>
      <div className="chips row">
        {REGIONS.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === r ? 'on' : ''}`} onClick={() => setR(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Blockade</th>
              <th>Zielstruktur</th>
              <th>Indikation</th>
              <th>Cave</th>
              <th>Volumen</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((b) => (
              <tr key={b.id}>
                <th scope="row">{b.name}</th>
                <td>{b.ziel}</td>
                <td>{b.indikation}</td>
                <td>{b.cave}</td>
                <td>{b.ml} ml</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted small">
        Volumina sind typische Richtwerte beim Erwachsenen unter Ultraschallsicht; die Dosis richtet sich nach der Grenzdosis des gewählten
        Lokalanästhetikums.
      </p>
    </Figure>
  )
}
