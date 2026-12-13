import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { DLT_POSITIONS, type Sound, type Test } from './models/thorax'

/**
 * Lagekontrolle eines links-endobronchialen Doppellumentubus durch
 * wechselndes Abklemmen der Lumina. Schematische Ansicht von vorn: die rechte
 * Patientenseite liegt links im Bild.
 */

const CARINA: [number, number] = [300, 150]
const LEFT_END: [number, number] = [430, 262]
const RIGHT_END: [number, number] = [200, 236]
const LUL_AT = 0.55
const RUL_AT = 0.22

const lerp = (a: [number, number], b: [number, number], t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

const TESTS: { id: Test; label: string }[] = [
  { id: 'beide', label: 'beide Lumina offen' },
  { id: 'tracheal-zu', label: 'tracheales Lumen abgeklemmt' },
  { id: 'bronchial-zu', label: 'bronchiales Lumen abgeklemmt' },
]

const FILL: Record<Sound, string> = {
  gut: 'color-mix(in srgb, var(--fig-ven) 45%, var(--surface))',
  vermindert: 'color-mix(in srgb, var(--fig-cond) 40%, var(--surface))',
  fehlt: 'color-mix(in srgb, var(--fig-line) 18%, var(--surface))',
}

export default function ThDltPosition(props: FigureProps) {
  const [pid, setPid] = useState('korrekt')
  const [test, setTest] = useState<Test>('tracheal-zu')
  const p = DLT_POSITIONS.find((x) => x.id === pid)!
  const s = p.sounds[test]
  const end = p.bronchus === 'links' ? LEFT_END : RIGHT_END
  const tip = p.depth < 0 ? ([CARINA[0], CARINA[1] + p.depth * 200] as [number, number]) : lerp(CARINA, end, p.depth)
  const cuff = p.depth < 0 ? tip : lerp(CARINA, end, Math.max(0, p.depth - 0.12))
  const angle = (Math.atan2(end[1] - CARINA[1], end[0] - CARINA[0]) * 180) / Math.PI
  const lul = lerp(CARINA, LEFT_END, LUL_AT)
  const rul = lerp(CARINA, RIGHT_END, RUL_AT)
  const bronchialPath = p.depth < 0 ? `M300,8 L${tip[0]},${tip[1]}` : `M300,8 L${CARINA[0]},${CARINA[1] - 6} L${tip[0]},${tip[1]}`
  const label = (v: Sound) => (v === 'gut' ? 'Atemgeräusch' : v === 'vermindert' ? 'abgeschwächt' : 'still')
  return (
    <Figure title="Lagekontrolle des Doppellumentubus" interactive {...props}>
      <div className="chips row">
        {DLT_POSITIONS.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === pid ? 'on' : ''}`} onClick={() => setPid(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="chips row">
        {TESTS.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === test ? 'on' : ''}`} onClick={() => setTest(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 720 340"
        className="chart"
        role="img"
        aria-label={`${p.label}, ${test}: rechts ${s.r}, linker Oberlappen ${s.lul}, linker Unterlappen ${s.lll}`}
      >
        {/* Lungen */}
        <ellipse cx={100} cy={205} rx={78} ry={100} fill={FILL[s.r]} stroke="var(--fig-line)" />
        <ellipse cx={530} cy={165} rx={66} ry={54} fill={FILL[s.lul]} stroke="var(--fig-line)" />
        <ellipse cx={530} cy={275} rx={66} ry={44} fill={FILL[s.lll]} stroke="var(--fig-line)" />
        <text x={100} y={326} textAnchor="middle" className="fig-note">
          rechte Lunge: {label(s.r)}
        </text>
        <text x={600} y={100} className="fig-note">
          li. Oberlappen
        </text>
        <text x={600} y={116} className="fig-note">
          {label(s.lul)}
        </text>
        <text x={600} y={318} className="fig-note">
          li. Unterlappen
        </text>
        <text x={600} y={334} className="fig-note">
          {label(s.lll)}
        </text>
        {/* Atemwege */}
        <g stroke="var(--fig-line)" strokeLinecap="round" fill="none">
          <path d={`M300,4 L300,${CARINA[1]}`} strokeWidth={34} opacity={0.35} />
          <path d={`M${CARINA[0]},${CARINA[1]} L${LEFT_END[0]},${LEFT_END[1]}`} strokeWidth={22} opacity={0.35} />
          <path d={`M${CARINA[0]},${CARINA[1]} L${RIGHT_END[0]},${RIGHT_END[1]}`} strokeWidth={26} opacity={0.35} />
          <path d={`M${lul[0]},${lul[1]} L${lul[0] + 50},${lul[1] - 50}`} strokeWidth={14} opacity={0.35} />
          <path d={`M${rul[0]},${rul[1]} L${rul[0] - 50},${rul[1] - 40}`} strokeWidth={14} opacity={0.35} />
        </g>
        <text x={CARINA[0] + 18} y={CARINA[1] - 4} textAnchor="start" className="fig-note">
          Carina
        </text>
        {/* Tubus */}
        <path d="M300,8 L300,104" stroke="var(--text)" strokeWidth={14} strokeLinecap="round" opacity={0.25} fill="none" />
        <ellipse cx={300} cy={72} rx={20} ry={9} fill="var(--surface)" stroke="var(--text)" strokeWidth={1.5} />
        <text x={330} y={76} className="fig-note">
          trachealer Cuff
        </text>
        <path d={bronchialPath} stroke="var(--fig-ven)" strokeWidth={9} strokeLinecap="round" fill="none" />
        <ellipse
          cx={cuff[0]}
          cy={cuff[1]}
          rx={16}
          ry={8}
          transform={`rotate(${p.depth < 0 ? 0 : angle} ${cuff[0]} ${cuff[1]})`}
          fill="var(--surface)"
          stroke="var(--fig-ven)"
          strokeWidth={3}
        />
        <text
          x={cuff[0] + (p.bronchus === 'links' ? -20 : 20)}
          y={cuff[1] + 24}
          textAnchor={p.bronchus === 'links' ? 'end' : 'start'}
          className="fig-note"
        >
          bronchialer Cuff
        </text>
        {test !== 'beide' && (
          <text x={20} y={26} className="fig-label">
            {test === 'tracheal-zu' ? 'Beatmung nur über das bronchiale Lumen' : 'Beatmung nur über das tracheale Lumen'}
          </text>
        )}
      </svg>
      <div className="controls">
        <p className="muted small">
          {p.hint} Die Auskultation ersetzt die bronchoskopische Kontrolle nicht; sie deckt viele Fehllagen nicht auf.
        </p>
      </div>
    </Figure>
  )
}
