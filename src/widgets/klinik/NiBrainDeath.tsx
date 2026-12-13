import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { ihaRequirements, type AgeGroup, type LesionType } from './models/neurointensiv'

/**
 * Feststellung des irreversiblen Hirnfunktionsausfalls in drei Schritten
 * nach der deutschen Richtlinie: Voraussetzungen, klinische
 * Ausfallsymptome, Nachweis der Irreversibilität.
 */

const AGES: { id: AgeGroup; label: string }[] = [
  { id: 'ab3', label: 'ab 3. Lebensjahr' },
  { id: 'kleinkind', label: '29 Tage bis 2 Jahre' },
  { id: 'neugeboren', label: 'Neugeborene' },
]
const LESIONS: { id: LesionType; label: string }[] = [
  { id: 'supratentoriell', label: 'primär supratentoriell' },
  { id: 'infratentoriell', label: 'primär infratentoriell' },
  { id: 'sekundär', label: 'sekundär (hypoxisch)' },
]

const STEPS = [
  {
    t: '1 Voraussetzungen',
    lines: [
      'schwere akute Hirnschädigung',
      'Ausschluss: Intoxikation, Sedativa,',
      'Relaxanzien, Schock, Hypothermie,',
      'metabolisches Koma, Enzephalitis',
    ],
  },
  {
    t: '2 Klinische Ausfallsymptome',
    lines: [
      'Koma',
      'Pupillen lichtstarr, mittelweit bis weit',
      'fehlende Hirnstammreflexe:',
      'Kornea, Okulozephal, Würgen, Husten',
      'Apnoetest: keine Atmung bei paCO₂ ≥ 60',
    ],
  },
  { t: '3 Irreversibilität', lines: [] as string[] },
]

export default function NiBrainDeath(props: FigureProps) {
  const [age, setAge] = useState<AgeGroup>('ab3')
  const [lesion, setLesion] = useState<LesionType>('supratentoriell')
  const r = ihaRequirements(age, lesion)
  const irrev = [r.hours ? `Beobachtung mindestens ${r.hours} h` : 'keine Mindestbeobachtungszeit', `Apparativ: ${r.apparative}`, r.note]
  return (
    <Figure title="Irreversibler Hirnfunktionsausfall: Ablauf" interactive {...props}>
      <div className="chips row">
        {AGES.map((a) => (
          <button key={a.id} type="button" className={`chip ${a.id === age ? 'on' : ''}`} onClick={() => setAge(a.id)}>
            {a.label}
          </button>
        ))}
      </div>
      {age === 'ab3' && (
        <div className="chips row">
          {LESIONS.map((l) => (
            <button key={l.id} type="button" className={`chip ${l.id === lesion ? 'on' : ''}`} onClick={() => setLesion(l.id)}>
              {l.label}
            </button>
          ))}
        </div>
      )}
      <svg viewBox="0 0 720 230" className="chart" role="img" aria-label={`Irreversibilität: ${irrev.join(', ')}`}>
        {STEPS.map((s, i) => {
          const x0 = 10 + i * 238
          const lines = i === 2 ? irrev : s.lines
          return (
            <g key={s.t}>
              <rect
                x={x0}
                y={14}
                width={226}
                height={176}
                rx={8}
                fill={i === 2 ? 'color-mix(in srgb, var(--brand) 12%, var(--surface))' : 'var(--surface)'}
                stroke={i === 2 ? 'var(--brand)' : 'var(--fig-line)'}
                strokeWidth={i === 2 ? 2 : 1}
              />
              <text x={x0 + 12} y={38} className="fig-label">
                {s.t}
              </text>
              {lines.map((l, j) => (
                <text key={j} x={x0 + 12} y={64 + j * 22} className="fig-note" style={{ fontSize: 10.5 }}>
                  {l}
                </text>
              ))}
              {i < 2 && <path d={`M${x0 + 228},102 l8,0`} stroke="var(--fig-line)" strokeWidth={2} />}
            </g>
          )
        })}
        <text x={10} y={216} className="fig-note">
          Zwei qualifizierte Fachärzte untersuchen unabhängig; die Reihenfolge der Schritte ist verbindlich.
        </text>
      </svg>
      <div className="controls">
        <p className="muted small">
          Spinale Reflexe und Bewegungen schließen die Diagnose nicht aus. Ein fehlender Diabetes insipidus, normale Temperatur oder ein
          ohne Katecholamine ausreichender Blutdruck widersprechen ihr ebenfalls nicht. Der festgestellte Hirnfunktionsausfall ist der Tod
          des Menschen.
        </p>
      </div>
    </Figure>
  )
}
