import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Leitung des Geburtsschmerzes: In der Eröffnungsphase viszeral über C-Fasern
 * nach Th10–L1, in der Austreibungsphase zusätzlich somatisch über Aδ-Fasern
 * des N. pudendus nach S2–S4. Für die Sectio ist eine Blockade bis Th4 nötig.
 */

const SEGS = ['Th4', 'Th5', 'Th6', 'Th7', 'Th8', 'Th9', 'Th10', 'Th11', 'Th12', 'L1', 'L2', 'L3', 'L4', 'L5', 'S1', 'S2', 'S3', 'S4', 'S5']

interface Phase {
  id: string
  label: string
  visceral: string[]
  somatic: string[]
  lines: string[]
}

const range = (a: string, b: string) => SEGS.slice(SEGS.indexOf(a), SEGS.indexOf(b) + 1)

const PHASES: Phase[] = [
  {
    id: 'eroeffnung',
    label: 'Eröffnungsphase',
    visceral: range('Th10', 'L1'),
    somatic: [],
    lines: [
      'Dehnung von Zervix und unterem Uterinsegment',
      'viszeral, marklose C-Fasern',
      'dumpf, schlecht lokalisierbar,',
      'in Rücken und Unterbauch projiziert',
      '',
      'erreicht durch: Periduralanalgesie,',
      'Spinalanalgesie, CSE',
    ],
  },
  {
    id: 'austreibung',
    label: 'Austreibungsphase',
    visceral: range('Th10', 'L1'),
    somatic: range('S2', 'S4'),
    lines: [
      'zusätzlich Dehnung von Vagina und Perineum',
      'somatisch, myelinisierte Aδ-Fasern',
      'des N. pudendus',
      'stark, stechend, gut lokalisierbar',
      '',
      'erreicht durch: Periduralanalgesie',
      '(sakrale Ausbreitung), Pudendusblock',
    ],
  },
  {
    id: 'sectio',
    label: 'Sectio caesarea',
    visceral: range('Th4', 'L1'),
    somatic: range('L2', 'S5'),
    lines: [
      'Peritoneum und Eingeweide reichen',
      'weit nach kranial',
      'sensible Blockade bis Th4 nötig',
      '(Kältetest, Berührung)',
      '',
      'erreicht durch: Spinal-, Peridural-',
      'oder kombinierte Anästhesie',
    ],
  },
]

const X = 60
const Y0 = 22
const ROW = 14

export default function ObPainPathways(props: FigureProps) {
  const [id, setId] = useState('eroeffnung')
  const p = PHASES.find((x) => x.id === id) ?? PHASES[0]
  return (
    <Figure title="Leitung des Geburtsschmerzes" interactive {...props}>
      <div className="chips row">
        {PHASES.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === id ? 'on' : ''}`} onClick={() => setId(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 720 300"
        className="chart"
        role="img"
        aria-label={`${p.label}: viszeral ${p.visceral.join(', ') || 'keine'}, somatisch ${p.somatic.join(', ') || 'keine'}`}
      >
        {SEGS.map((s, i) => {
          const v = p.visceral.includes(s)
          const so = p.somatic.includes(s)
          const fill = v ? 'var(--fig-ven)' : so ? 'var(--fig-art)' : 'var(--fig-fill)'
          return (
            <g key={s}>
              <rect
                x={X}
                y={Y0 + i * ROW}
                width={120}
                height={ROW - 2}
                rx={3}
                fill={fill}
                opacity={v || so ? 0.85 : 1}
                stroke="var(--fig-line)"
                strokeWidth={0.6}
              />
              <text x={X - 8} y={Y0 + i * ROW + 10} textAnchor="end" className="fig-note" style={{ fontSize: 10 }}>
                {s}
              </text>
            </g>
          )
        })}
        <text x={X + 60} y={14} textAnchor="middle" className="fig-label">
          Rückenmarkssegmente
        </text>
        <g transform="translate(220 30)">
          <rect x={0} y={0} width={14} height={10} fill="var(--fig-ven)" opacity={0.85} />
          <text x={20} y={9} className="fig-note">
            viszerale Afferenzen
          </text>
          <rect x={170} y={0} width={14} height={10} fill="var(--fig-art)" opacity={0.85} />
          <text x={190} y={9} className="fig-note">
            somatische Afferenzen
          </text>
          <text x={0} y={48} className="fig-label">
            {p.label}
          </text>
          {p.lines.map((l, i) => (
            <text key={i} x={0} y={74 + i * 22} className="fig-note" style={{ fontSize: 12 }}>
              {l}
            </text>
          ))}
        </g>
      </svg>
    </Figure>
  )
}
