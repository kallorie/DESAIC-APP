import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/scale'
import { arterialBufferFlow, LIVER_SUPPLY } from './models/leber'

/**
 * Die Leber hat als einziges Organ eine doppelte Blutversorgung. Fällt der
 * Pfortaderfluss, steigt der arterielle Fluss gegenläufig: die hepatische
 * arterielle Pufferantwort. Der Schieber senkt den Pfortaderanteil und zeigt,
 * wie die Arterie einen Teil des Verlustes auffängt.
 */

const W = 700
const H = 300
const CX = 300
const CY = 150

export default function HepaticSupply(props: FigureProps) {
  const [portal, setPortal] = useState(0.7)
  const arterial = arterialBufferFlow(portal)
  const total = portal + arterial
  const bufferActive = portal < LIVER_SUPPLY.portal.flowShare - 0.001

  const barW = 180
  const portalW = portal * barW
  const arterialW = arterial * barW

  return (
    <Figure title="Doppelte Blutversorgung und arterielle Pufferantwort" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Doppelte Blutversorgung der Leber">
        <text x={16} y={26} className="fig-label">
          Anteile am Lebergesamtfluss
        </text>

        {/* Leberarterie (arteriell, wenig Fluss) */}
        <path d={`M150 ${CY - 42} L${CX - 58} ${CY - 22}`} stroke="var(--fig-art)" strokeWidth={Math.max(2, arterial * 26)} strokeLinecap="round" />
        <text x={16} y={CY - 50} className="fig-value" style={{ fill: 'var(--fig-art)' }}>
          Leberarterie
        </text>
        <text x={16} y={CY - 32} className="fig-note">
          sauerstoffreich
        </text>

        {/* Pfortader (venös, viel Fluss) */}
        <path d={`M150 ${CY + 42} L${CX - 58} ${CY + 26}`} stroke="var(--fig-ven)" strokeWidth={Math.max(2, portal * 26)} strokeLinecap="round" />
        <text x={16} y={CY + 68} className="fig-value" style={{ fill: 'var(--fig-ven)' }}>
          Pfortader
        </text>
        <text x={16} y={CY + 86} className="fig-note">
          sauerstoffarm, nährstoffreich
        </text>

        {/* Leber als Organ */}
        <ellipse cx={CX} cy={CY} rx={92} ry={62} fill="var(--fig-tissue)" opacity={0.25} stroke="var(--fig-line)" />
        <text x={CX} y={CY + 4} textAnchor="middle" className="fig-label">
          Leber
        </text>

        {/* Lebervene ab */}
        <path d={`M${CX + 90} ${CY} L468 ${CY}`} stroke="var(--fig-ven)" strokeWidth={Math.max(2, total * 20)} strokeLinecap="round" />
        <text x={CX + 96} y={CY - 14} className="fig-note">
          Lebervene
        </text>

        {/* Balken der Anteile */}
        <g transform="translate(492 62)">
          <text x={0} y={-12} className="fig-note">
            Flussanteil
          </text>
          <rect x={0} y={0} width={portalW} height={22} rx={3} style={{ fill: 'var(--fig-ven)' }} />
          <rect x={portalW} y={0} width={arterialW} height={22} rx={3} style={{ fill: 'var(--fig-art)' }} />
          <text x={portalW / 2} y={16} textAnchor="middle" className="fig-value" style={{ fill: 'var(--surface)' }}>
            {de(portal * 100, 0)} %
          </text>
          {arterial > 0.12 && (
            <text x={portalW + arterialW / 2} y={16} textAnchor="middle" className="fig-value" style={{ fill: 'var(--surface)' }}>
              {de(arterial * 100, 0)} %
            </text>
          )}
          <text x={0} y={46} className="fig-note">
            Pfortader
          </text>
          <text x={barW} y={46} textAnchor="end" className="fig-note">
            Arterie
          </text>

          <text x={0} y={80} className="fig-label" style={{ fill: bufferActive ? 'var(--brand)' : 'var(--fig-note)' }}>
            {bufferActive ? 'Pufferantwort aktiv' : 'Ruhebedingung'}
          </text>
          <text x={0} y={100} className="fig-note">
            Gesamtfluss {de(total * 100, 0)} % des Ausgangs
          </text>
          <text x={0} y={132} className="fig-note">
            Sauerstoff: beide Zuflüsse
          </text>
          <text x={0} y={150} className="fig-note">
            tragen je etwa die Hälfte.
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider
          label="Pfortaderanteil"
          value={portal}
          min={0.2}
          max={0.7}
          step={0.05}
          format={(v) => de(v * 100, 0)}
          unit="%"
          onChange={setPortal}
        />
        <p className="fig-note">
          Die Pufferantwort wird durch Adenosin vermittelt, das sich bei fallendem Pfortaderfluss im periportalen Raum
          anreichert und die Leberarterie weitstellt. Sie fängt etwa die Hälfte eines Pfortaderverlustes auf; umgekehrt
          gibt es keine portale Antwort auf einen arteriellen Abfall.
        </p>
      </div>
    </Figure>
  )
}
