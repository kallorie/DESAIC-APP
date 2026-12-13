import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { budapest, CRPS_CATEGORIES, type CrpsCategory } from './models/chronschmerz'

/**
 * Klinische Budapest-Kriterien des komplexen regionalen Schmerzsyndroms:
 * Symptome in mindestens 3 und Befunde in mindestens 2 von 4 Kategorien.
 */

const toggle = (list: CrpsCategory[], c: CrpsCategory) => (list.includes(c) ? list.filter((x) => x !== c) : [...list, c])

export default function ChBudapest(props: FigureProps) {
  const [symptoms, setSymptoms] = useState<CrpsCategory[]>(['sensorisch', 'vasomotorisch', 'sudomotorisch'])
  const [signs, setSigns] = useState<CrpsCategory[]>(['sensorisch'])
  const [disproportionate, setDisproportionate] = useState(true)
  const [noOther, setNoOther] = useState(true)
  const r = budapest({ symptoms, signs, disproportionate, noOther })
  const ok = 'var(--brand)'
  const no = 'var(--bad)'
  return (
    <Figure title="CRPS: Budapest-Kriterien" interactive {...props}>
      <svg viewBox="0 0 720 300" className="chart" role="img" aria-label={`Budapest-Kriterien ${r.met ? 'erfüllt' : 'nicht erfüllt'}`}>
        <text x={330} y={20} textAnchor="middle" className="fig-note">
          Symptom (berichtet)
        </text>
        <text x={450} y={20} textAnchor="middle" className="fig-note">
          Befund (untersucht)
        </text>
        {CRPS_CATEGORIES.map((c, i) => {
          const y0 = 32 + i * 44
          const s = symptoms.includes(c.id)
          const b = signs.includes(c.id)
          return (
            <g key={c.id}>
              <rect x={10} y={y0} width={530} height={38} rx={6} fill="var(--surface)" stroke="var(--fig-grid)" />
              <text x={20} y={y0 + 16} className="fig-label" style={{ fontSize: 12 }}>
                {c.label}
              </text>
              <text x={20} y={y0 + 31} className="fig-note" style={{ fontSize: 10 }}>
                {c.examples}
              </text>
              {[
                [330, s, () => setSymptoms(toggle(symptoms, c.id))],
                [450, b, () => setSigns(toggle(signs, c.id))],
              ].map(([cx, on, fn], k) => (
                <g key={k} onClick={fn as () => void} style={{ cursor: 'pointer' }} role="button" aria-pressed={on as boolean}>
                  <rect
                    x={(cx as number) - 22}
                    y={y0 + 7}
                    width={44}
                    height={24}
                    rx={12}
                    fill={on ? 'color-mix(in srgb, var(--brand) 25%, var(--surface))' : 'var(--surface)'}
                    stroke={on ? 'var(--brand)' : 'var(--fig-line)'}
                  />
                  <text x={cx as number} y={y0 + 24} textAnchor="middle" className="fig-label" style={{ fontSize: 12 }}>
                    {on ? 'ja' : 'nein'}
                  </text>
                </g>
              ))}
            </g>
          )
        })}
        <text x={330} y={226} textAnchor="middle" className="fig-label" style={{ fill: r.symptomsOk ? ok : no }}>
          {new Set(symptoms).size} von 4 (≥ 3)
        </text>
        <text x={450} y={226} textAnchor="middle" className="fig-label" style={{ fill: r.signsOk ? ok : no }}>
          {new Set(signs).size} von 4 (≥ 2)
        </text>
        <g transform="translate(570,60)">
          <text x={0} y={0} className="fig-note">
            Ergebnis
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 18, fill: r.met ? no : ok }}>
            {r.met ? 'CRPS' : 'nicht erfüllt'}
          </text>
          <text x={0} y={52} className="fig-note" style={{ fontSize: 10.5 }}>
            {r.met ? 'klinische Kriterien' : 'Kriterien fehlen'}
          </text>
          <text x={0} y={68} className="fig-note" style={{ fontSize: 10.5 }}>
            {r.met ? 'erfüllt' : 'oder Zusatzbedingung'}
          </text>
        </g>
        <text x={10} y={262} className="fig-note">
          Zusätzlich nötig: anhaltender, unverhältnismäßiger Schmerz und keine andere Diagnose, die die Beschwerden besser erklärt.
        </text>
        <text x={10} y={286} className="fig-label" style={{ fill: disproportionate && noOther ? ok : no }}>
          {disproportionate && noOther ? 'Zusatzbedingungen erfüllt' : 'Zusatzbedingung fehlt'}
        </text>
      </svg>
      <div className="chips row">
        <button type="button" className={`chip ${disproportionate ? 'on' : ''}`} onClick={() => setDisproportionate(!disproportionate)}>
          unverhältnismäßiger Schmerz
        </button>
        <button type="button" className={`chip ${noOther ? 'on' : ''}`} onClick={() => setNoOther(!noOther)}>
          andere Ursache ausgeschlossen
        </button>
      </div>
      <div className="controls">
        <p className="muted small">
          Die Felder ja/nein sind anklickbar. CRPS Typ I tritt ohne, Typ II mit nachweisbarer Nervenläsion auf. Frühe Physio- und
          Ergotherapie mit schmerzadaptierter Belastung ist die Basis; Bisphosphonate, Glukokortikoide in der Frühphase und
          Sympathikusblockaden ergänzen.
        </p>
      </div>
    </Figure>
  )
}
