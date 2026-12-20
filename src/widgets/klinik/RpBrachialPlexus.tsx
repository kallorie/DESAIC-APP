import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage from '../../components/AnatomyImage'
import img from '../../assets/anatomie/plexus-brachialis.webp'

/**
 * Plexus brachialis von den Wurzeln bis zu den Endästen. Je nach Zugang wird
 * der Plexus auf einer anderen Ebene erreicht; daraus folgen die typischen
 * Lücken (Ulnaris beim interskalenären, Musculocutaneus und Axillaris beim
 * axillären Zugang).
 */

type State = 'voll' | 'teil' | 'aus'

interface Node {
  id: string
  label: string
  x: number
  y: number
  level: number
}

const COLS = [
  { x: 70, t: 'Radices' },
  { x: 185, t: 'Trunci' },
  { x: 295, t: 'Divisiones' },
  { x: 400, t: 'Fasciculi' },
  { x: 520, t: 'Endäste' },
]

const NODES: Node[] = [
  { id: 'C5', label: 'C5', x: 70, y: 70, level: 0 },
  { id: 'C6', label: 'C6', x: 70, y: 115, level: 0 },
  { id: 'C7', label: 'C7', x: 70, y: 160, level: 0 },
  { id: 'C8', label: 'C8', x: 70, y: 205, level: 0 },
  { id: 'T1', label: 'Th1', x: 70, y: 250, level: 0 },
  { id: 'TS', label: 'sup.', x: 185, y: 92, level: 1 },
  { id: 'TM', label: 'med.', x: 185, y: 160, level: 1 },
  { id: 'TI', label: 'inf.', x: 185, y: 228, level: 1 },
  { id: 'TSa', label: 'a', x: 295, y: 76, level: 2 },
  { id: 'TSp', label: 'p', x: 295, y: 108, level: 2 },
  { id: 'TMa', label: 'a', x: 295, y: 145, level: 2 },
  { id: 'TMp', label: 'p', x: 295, y: 176, level: 2 },
  { id: 'TIa', label: 'a', x: 295, y: 214, level: 2 },
  { id: 'TIp', label: 'p', x: 295, y: 244, level: 2 },
  { id: 'FL', label: 'lat.', x: 400, y: 88, level: 3 },
  { id: 'FP', label: 'post.', x: 400, y: 168, level: 3 },
  { id: 'FM', label: 'med.', x: 400, y: 238, level: 3 },
  { id: 'MC', label: 'N. musculocutaneus', x: 520, y: 62, level: 4 },
  { id: 'AX', label: 'N. axillaris', x: 520, y: 114, level: 4 },
  { id: 'RAD', label: 'N. radialis', x: 520, y: 166, level: 4 },
  { id: 'MED', label: 'N. medianus', x: 520, y: 214, level: 4 },
  { id: 'ULN', label: 'N. ulnaris', x: 520, y: 262, level: 4 },
]

const EDGES: [string, string][] = [
  ['C5', 'TS'],
  ['C6', 'TS'],
  ['C7', 'TM'],
  ['C8', 'TI'],
  ['T1', 'TI'],
  ['TS', 'TSa'],
  ['TS', 'TSp'],
  ['TM', 'TMa'],
  ['TM', 'TMp'],
  ['TI', 'TIa'],
  ['TI', 'TIp'],
  ['TSa', 'FL'],
  ['TMa', 'FL'],
  ['TSp', 'FP'],
  ['TMp', 'FP'],
  ['TIp', 'FP'],
  ['TIa', 'FM'],
  ['FL', 'MC'],
  ['FL', 'MED'],
  ['FM', 'MED'],
  ['FP', 'AX'],
  ['FP', 'RAD'],
  ['FM', 'ULN'],
]

const ALL = NODES.map((n) => n.id)

interface Approach {
  id: string
  label: string
  level: number
  state: Record<string, State>
  note: string
}

const fill = (ids: string[], s: State) => Object.fromEntries(ids.map((i) => [i, s])) as Record<string, State>

const APPROACHES: Approach[] = [
  {
    id: 'isb',
    label: 'interskalenär',
    level: 0,
    state: {
      ...fill(ALL, 'voll'),
      ...fill(['C8', 'T1', 'TI', 'TIa', 'TIp', 'FM', 'ULN'], 'aus'),
      ...fill(['FP', 'RAD', 'MED'], 'teil'),
    },
    note: 'Schulter und proximaler Oberarm; die unteren Wurzeln C8/Th1 und damit der N. ulnaris bleiben oft ausgespart.',
  },
  {
    id: 'scb',
    label: 'supraklavikulär',
    level: 1,
    state: { ...fill(ALL, 'voll'), ...fill(['C5', 'C6', 'C7', 'C8', 'T1'], 'aus'), ...fill(['ULN'], 'teil') },
    note: 'Kompakter Plexus auf Ebene der Trunci und Divisionen: ganzer Arm, gelegentlich unvollständig im Ulnaris-Gebiet.',
  },
  {
    id: 'icb',
    label: 'infraklavikulär',
    level: 3,
    state: fill(['FL', 'FP', 'FM', 'MC', 'AX', 'RAD', 'MED', 'ULN'], 'voll'),
    note: 'Fasciculi um die A. axillaris: Ellenbogen bis Hand einschließlich N. musculocutaneus und N. axillaris.',
  },
  {
    id: 'axb',
    label: 'axillär',
    level: 4,
    state: { ...fill(['RAD', 'MED', 'ULN'], 'voll'), ...fill(['MC'], 'teil'), ...fill(['AX'], 'aus') },
    note: 'Endäste um die A. axillaris: Unterarm und Hand. Der N. musculocutaneus verlässt die Gefäß-Nerven-Scheide früh und braucht eine eigene Injektion.',
  },
]

/** Injektionsort der Zugänge im anatomischen Bild (Prozent). */
const SITE: Record<string, { x: number; y: number; tag: string }> = {
  isb: { x: 70, y: 22, tag: 'IS' },
  scb: { x: 59, y: 38, tag: 'SC' },
  icb: { x: 41, y: 51, tag: 'IC' },
  axb: { x: 24, y: 72, tag: 'AX' },
}

const COLOR: Record<State, string> = { voll: 'var(--brand)', teil: 'var(--warn)', aus: 'var(--bad)' }
const pos = Object.fromEntries(NODES.map((n) => [n.id, n]))

export default function RpBrachialPlexus(props: FigureProps) {
  const [id, setId] = useState('isb')
  const a = APPROACHES.find((x) => x.id === id) ?? APPROACHES[0]
  const st = (n: string): State | undefined => (pos[n].level >= a.level ? a.state[n] : undefined)
  const bandX = COLS[a.level].x
  return (
    <Figure title="Plexus brachialis und Zugangsebenen" interactive {...props}>
      <div className="chips row">
        {APPROACHES.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === id ? 'on' : ''}`} onClick={() => setId(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <AnatomyImage
        src={img}
        alt="Rechter Plexus brachialis von vorn mit Skalenusmuskeln, Klavikula, A. und V. subclavia und M. pectoralis minor"
        width={1600}
        height={1419}
        maxHeight={420}
        marks={APPROACHES.map((x) => ({
          n: SITE[x.id]?.tag,
          x: SITE[x.id]?.x ?? 0,
          y: SITE[x.id]?.y ?? 0,
          label: x.label,
          active: x.id === id,
          noLegend: true,
        }))}
      />
      <p className="muted small" style={{ margin: '0.4rem 0 0.8rem', textAlign: 'center' }}>
        Rechter Plexus von vorn. IS interskalenär, SC supraklavikulär, IC infraklavikulär, AX axillär.
      </p>
      <svg viewBox="0 0 720 336" className="chart" role="img" aria-label={`Plexus brachialis, Zugang ${a.label}: ${a.note}`}>
        <rect x={bandX - 26} y={40} width={52} height={240} rx={8} fill="var(--brand-soft)" opacity={0.7} />
        <text x={bandX} y={298} textAnchor="middle" className="fig-note" style={{ fill: 'var(--brand)', fontWeight: 600 }}>
          Injektionsebene
        </text>
        {COLS.map((c) => (
          <text key={c.t} x={c.x} y={26} textAnchor="middle" className="fig-label">
            {c.t}
          </text>
        ))}
        {EDGES.map(([s, t]) => {
          const p = pos[s]
          const q = pos[t]
          const on = st(s) && st(t) && st(t) !== 'aus'
          return (
            <line
              key={s + t}
              x1={p.x}
              y1={p.y}
              x2={q.x}
              y2={q.y}
              stroke={on ? COLOR[st(t) as State] : 'var(--fig-line)'}
              strokeWidth={on ? 2.6 : 1.4}
              opacity={on ? 0.9 : 0.55}
            />
          )
        })}
        {NODES.map((n) => {
          const s = st(n.id)
          const term = n.level === 4
          return (
            <g key={n.id}>
              <circle
                cx={n.x}
                cy={n.y}
                r={term ? 7 : n.level === 2 ? 8 : 13}
                fill={s ? COLOR[s] : 'var(--surface)'}
                stroke={s ? COLOR[s] : 'var(--fig-line)'}
                strokeWidth={1.6}
                opacity={s === 'aus' ? 0.45 : 1}
              />
              {term ? (
                <text x={n.x + 14} y={n.y + 4} className="fig-label" style={{ fill: s ? COLOR[s] : 'var(--muted)' }}>
                  {n.label}
                </text>
              ) : (
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  style={{ fontSize: n.level === 2 ? 9.5 : 10.5, fontWeight: 600, fill: s && s !== 'aus' ? 'var(--surface)' : 'var(--text)' }}
                >
                  {n.label}
                </text>
              )}
            </g>
          )
        })}
        <g transform="translate(40 330)">
          {(['voll', 'teil', 'aus'] as State[]).map((s, i) => (
            <g key={s} transform={`translate(${i * 170} 0)`}>
              <circle cx={0} cy={-4} r={6} fill={COLOR[s]} opacity={s === 'aus' ? 0.45 : 1} />
              <text x={12} y={0} className="fig-note">
                {s === 'voll' ? 'zuverlässig erfasst' : s === 'teil' ? 'teilweise, variabel' : 'häufig ausgespart'}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <p className="muted small">{a.note} Schematisch; a = anteriore, p = posteriore Division.</p>
    </Figure>
  )
}
