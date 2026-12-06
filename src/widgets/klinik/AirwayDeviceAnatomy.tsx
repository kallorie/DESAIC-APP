import { useState, type ReactNode } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { AIRWAY_DEVICES } from './models/airway'

/**
 * Mediansagittaler Schnitt durch den oberen Atemweg mit den vier Geräten, die
 * im Algorithmus aufeinander folgen. Der Luftweg ist als Kanal gezeichnet,
 * die Knorpel liegen seiner Vorderwand an.
 */

const W = 700
const H = 430

/** Weichteile des Kopfes im Profil, Gesicht nach links. */
const HEAD =
  'M150 40 C210 42 256 76 278 128 C292 164 298 198 300 240 L304 410 L120 410 ' +
  'C120 356 116 322 110 300 C104 278 96 266 90 250 C84 236 80 228 78 216 ' +
  'C76 206 68 202 66 194 C64 186 72 180 74 172 C76 168 80 167 82 166 ' +
  'L44 154 L84 138 C88 124 90 112 97 100 C112 62 124 40 150 40 Z'

/** Luftweg von der Nase über den Rachen in die Trachea. */
const PIPE_NASAL = 'M74 150 C106 140 150 138 176 152 C196 160 198 188 196 218 C194 246 200 264 204 286 L206 400'
/** Weg vom Mund in den Rachen. */
const PIPE_ORAL = 'M74 196 C104 194 142 196 170 204 C184 208 190 214 193 224'
/** Speiseröhre, im Ruhezustand kollabiert. */
const OESOPHAGUS = 'M216 256 C226 272 230 286 230 304 L232 400'

const TONGUE = 'M78 186 C100 172 144 170 170 182 C180 188 180 202 166 208 C130 218 86 212 80 202 Z'

function Pipe({ d }: { d: string }) {
  return (
    <>
      <path d={d} fill="none" stroke="var(--fig-line)" strokeWidth={26} strokeLinecap="round" opacity={0.5} />
      <path d={d} fill="none" stroke="var(--surface)" strokeWidth={22} strokeLinecap="round" />
    </>
  )
}

const DEVICE_DRAW: Record<string, ReactNode> = {
  maske: (
    <g>
      <ellipse cx={30} cy={172} rx={23} ry={62} transform="rotate(-8 30 172)" fill="var(--brand-soft)" fillOpacity={0.55} stroke="var(--fig-art)" strokeWidth={2.4} />
      <path d="M74 194 C110 192 158 200 188 220" fill="none" stroke="var(--fig-art)" strokeWidth={8} strokeLinecap="round" />
      <text x={30} y={256} textAnchor="middle" className="fig-label">
        Maske
      </text>
      <text x={124} y={250} textAnchor="middle" className="fig-note">
        Guedel-Tubus
      </text>
    </g>
  ),
  sga1: (
    <g>
      <path d="M74 198 C110 194 156 202 182 218" fill="none" stroke="var(--fig-art)" strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={203} cy={244} rx={15} ry={32} transform="rotate(-6 203 244)" fill="var(--brand-soft)" stroke="var(--fig-art)" strokeWidth={2.4} />
    </g>
  ),
  sga2: (
    <g>
      <path d="M74 198 C110 194 156 202 182 218" fill="none" stroke="var(--fig-art)" strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={203} cy={244} rx={15} ry={32} transform="rotate(-6 203 244)" fill="var(--brand-soft)" stroke="var(--fig-art)" strokeWidth={2.4} />
      <path d="M78 208 C124 210 170 226 200 262 C212 276 218 290 219 304" fill="none" stroke="var(--fig-ven)" strokeWidth={4} />
    </g>
  ),
  tubus: (
    <g>
      <path d="M74 198 C110 194 156 204 182 224 C196 246 200 266 204 310" fill="none" stroke="var(--fig-art)" strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={203} cy={292} rx={13} ry={11} fill="var(--brand-soft)" stroke="var(--fig-art)" strokeWidth={2} />
    </g>
  ),
}

export default function AirwayDeviceAnatomy(props: FigureProps) {
  const [id, setId] = useState(AIRWAY_DEVICES[0].id)
  const device = AIRWAY_DEVICES.find((d) => d.id === id) ?? AIRWAY_DEVICES[0]

  return (
    <Figure title="Oberer Atemweg und die Geräte des Algorithmus" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Sagittalschnitt mit ${device.label}`}>
        <path d={HEAD} fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth={1.2} />

        {/* Halswirbelsäule als Orientierung hinten */}
        {[232, 274, 316, 358].map((y) => (
          <rect key={y} x={246} y={y} width={38} height={34} rx={5} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={1} />
        ))}

        <Pipe d={PIPE_NASAL} />
        <Pipe d={PIPE_ORAL} />
        <path d={OESOPHAGUS} fill="none" stroke="var(--fig-line)" strokeWidth={14} strokeLinecap="round" opacity={0.45} />

        {/* Harter und weicher Gaumen trennen Nasen- und Mundweg */}
        <path d="M70 164 L160 167 C178 171 190 180 191 196" fill="none" stroke="var(--fig-tissue)" strokeWidth={9} strokeLinecap="round" />
        <path d="M70 164 L160 167 C178 171 190 180 191 196" fill="none" stroke="var(--fig-line)" strokeWidth={1.2} />

        <path d={TONGUE} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth={1} />

        {/* Epiglottis und Kehlkopfgerüst an der Vorderwand */}
        <path d="M184 224 C195 232 201 244 202 254" fill="none" stroke="var(--fig-cond)" strokeWidth={5} strokeLinecap="round" />
        <path d="M181 256 L181 280" stroke="var(--fig-cond)" strokeWidth={7} strokeLinecap="round" />
        <path d="M181 283 L181 290" stroke="var(--warn)" strokeWidth={7} strokeLinecap="round" />
        <path d="M181 293 L181 304" stroke="var(--fig-cond)" strokeWidth={7} strokeLinecap="round" />
        {[318, 334, 350, 366, 382].map((cy) => (
          <path key={cy} d={`M190 ${cy} C182 ${cy + 4} 182 ${cy + 8} 190 ${cy + 12}`} fill="none" stroke="var(--fig-cond)" strokeWidth={3.4} />
        ))}
        {/* Beschriftung der Strukturen in der Zeichnung */}
        <text x={150} y={126} textAnchor="middle" className="fig-note">
          Nasenweg
        </text>
        <text x={116} y={238} textAnchor="middle" className="fig-note">
          Zunge
        </text>
        <text x={174} y={344} textAnchor="end" className="fig-note">
          Trachea
        </text>

        {/* Stimmlippenebene */}
        <line x1={192} y1={266} x2={214} y2={266} stroke="var(--fig-line)" strokeWidth={2.4} />

        {DEVICE_DRAW[id]}

        {/* Beschriftung rechts, frei von der Zeichnung */}
        <g transform="translate(360 56)">
          <text className="fig-label">{device.label}</text>
          <text y={26} className="fig-note">
            Dichtigkeit: {device.seal}
          </text>
          <text y={48} className="fig-note">
            Aspirationsschutz: {device.aspiration}
          </text>
        </g>

        {/* Hinweislinien auf die Strukturen */}
        <g>
          <line x1={214} y1={266} x2={352} y2={224} stroke="var(--fig-line)" strokeWidth={1.2} />
          <text x={358} y={228} className="fig-note">
            Stimmlippenebene
          </text>
          <line x1={188} y1={286} x2={352} y2={286} stroke="var(--warn)" strokeWidth={1.2} />
          <text x={358} y={290} className="fig-note">
            Ligamentum cricothyroideum, Zugang für Plan D
          </text>
          <line x1={238} y1={344} x2={352} y2={344} stroke="var(--fig-line)" strokeWidth={1.2} />
          <text x={358} y={348} className="fig-note">
            Speiseröhre hinter der Trachea
          </text>
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {AIRWAY_DEVICES.map((d) => (
            <button key={d.id} type="button" className={d.id === id ? 'is-active' : ''} onClick={() => setId(d.id)}>
              {d.label}
            </button>
          ))}
        </div>
        <p className="fig-note">{device.note}</p>
      </div>
    </Figure>
  )
}
