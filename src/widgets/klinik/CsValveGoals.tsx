import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Hämodynamische Ziele bei Klappenvitien mit schematischen Druckkurven
 * eines Herzzyklus. Die Kurven sind qualitativ und zeigen den jeweils
 * typischen Gradienten bzw. die Regurgitation.
 */

type Lesion = 'AS' | 'AI' | 'MS' | 'MI'

const GOALS: Record<Lesion, { name: string; rows: [string, string][]; key: string }> = {
  AS: {
    name: 'Aortenstenose',
    rows: [
      ['Herzfrequenz', 'niedrig-normal (50–70/min)'],
      ['Rhythmus', 'Sinusrhythmus essenziell'],
      ['Vorlast', 'hoch halten'],
      ['Nachlast (SVR)', 'hoch halten, Hypotonie sofort behandeln'],
      ['Kontraktilität', 'erhalten'],
    ],
    key: 'Fixierte Obstruktion: Das Schlagvolumen ist begrenzt, der hypertrophierte Ventrikel braucht Vorhofkontraktion, Diastolendauer und einen hohen diastolischen Aortendruck für die Koronarperfusion.',
  },
  AI: {
    name: 'Aorteninsuffizienz',
    rows: [
      ['Herzfrequenz', 'hoch-normal (80–100/min)'],
      ['Rhythmus', 'Sinusrhythmus günstig'],
      ['Vorlast', 'hoch-normal'],
      ['Nachlast (SVR)', 'niedrig halten'],
      ['Kontraktilität', 'erhalten'],
    ],
    key: 'Kürzere Diastole und niedrigere Nachlast verringern das Regurgitationsvolumen; Bradykardie und Vasokonstriktion verschlechtern es.',
  },
  MS: {
    name: 'Mitralstenose',
    rows: [
      ['Herzfrequenz', 'niedrig (60–70/min)'],
      ['Rhythmus', 'Sinusrhythmus, bei Vorhofflimmern Frequenzkontrolle'],
      ['Vorlast', 'normal, keine Überinfusion'],
      ['Nachlast (SVR)', 'normal; PVR nicht erhöhen'],
      ['Kontraktilität', 'erhalten, rechten Ventrikel stützen'],
    ],
    key: 'Die Füllung des linken Ventrikels hängt von der Diastolendauer ab. Tachykardie, Hypoxie, Hyperkapnie und Azidose steigern den Lungengefäßwiderstand.',
  },
  MI: {
    name: 'Mitralinsuffizienz',
    rows: [
      ['Herzfrequenz', 'normal bis leicht erhöht (80–100/min)'],
      ['Rhythmus', 'meist Vorhofflimmern toleriert'],
      ['Vorlast', 'normal bis hoch, individuell'],
      ['Nachlast (SVR)', 'niedrig halten'],
      ['Kontraktilität', 'erhalten, ggf. Inotropie'],
    ],
    key: 'Niedrige Nachlast lenkt das Schlagvolumen nach vorn; Bradykardie und Vasokonstriktion vergrößern die Regurgitationsfraktion.',
  },
}

const W = 600
const H = 250
const PAD = { l: 46, r: 14, t: 18, b: 34 }
const maxP = 200

const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin((Math.PI * (t - a)) / (b - a)))

/** Liefert LV-Druck und Vergleichsdruck (Aorta oder linker Vorhof) zur Zeit t ∈ [0, 1]. */
function pressures(l: Lesion, t: number) {
  const sys = bump(t, 0.06, 0.42)
  const aWave = 4 * bump(t, 0.86, 0.98)
  if (l === 'AS') {
    const lv = Math.max(4 + 14 * (t > 0.5 ? (t - 0.5) / 0.5 : 0) + aWave * 2.5, 190 * sys)
    const aoSys = 70 + 50 * bump(t, 0.1, 0.46) ** 0.8
    const ao = t < 0.46 ? Math.max(70 - 6 * t, aoSys) : 70 + 45 * Math.exp(-(t - 0.46) * 3) - 10 * (t - 0.46)
    return { lv, other: ao, otherName: 'Aorta' }
  }
  if (l === 'AI') {
    const edp = 8 + 24 * (t > 0.45 ? (t - 0.45) / 0.55 : 0)
    const lv = Math.max(edp, 165 * sys)
    const ao = t < 0.42 ? Math.max(45, 160 * sys) : 45 + 110 * Math.exp(-(t - 0.42) * 6)
    return { lv, other: ao, otherName: 'Aorta' }
  }
  if (l === 'MS') {
    const lv = Math.max(4 + 2 * (t > 0.5 ? 1 : 0), 115 * sys)
    const la = 26 + aWave * 2 + 4 * bump(t, 0.25, 0.45)
    return { lv, other: la, otherName: 'linker Vorhof' }
  }
  const lv = Math.max(6 + 6 * (t > 0.5 ? (t - 0.5) / 0.5 : 0), 110 * sys)
  const la = 14 + 34 * bump(t, 0.12, 0.5) ** 1.5 + aWave
  return { lv, other: la, otherName: 'linker Vorhof' }
}

export default function CsValveGoals(props: FigureProps) {
  const [l, setL] = useState<Lesion>('AS')
  const g = GOALS[l]
  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const x = (t: number) => PAD.l + t * plotW
  const y = (p: number) => PAD.t + plotH * (1 - p / maxP)
  const ts = Array.from({ length: 201 }, (_, i) => i / 200)
  const pts = ts.map((t) => ({ t, ...pressures(l, t) }))
  const lvPath = pts.map((p, i) => `${i ? 'L' : 'M'}${x(p.t)},${y(p.lv)}`).join(' ')
  const oPath = pts.map((p, i) => `${i ? 'L' : 'M'}${x(p.t)},${y(p.other)}`).join(' ')
  // Gradient: AS systolisch LV > Ao, MS diastolisch LA > LV, AI diastolisch Ao > LV, MI systolisch LV > LA (Regurgitation)
  const area = pts.filter((p) => (l === 'AS' || l === 'MI' ? p.lv > p.other + 1 : p.other > p.lv + 1) && (l === 'AS' || l === 'MI' ? p.t < 0.45 : p.t > 0.42))
  const areaPath = area.length
    ? `M${area.map((p) => `${x(p.t)},${y(p.lv)}`).join(' L')} L${[...area].reverse().map((p) => `${x(p.t)},${y(p.other)}`).join(' L')} Z`
    : ''
  const areaLabel = { AS: 'systolischer Gradient', AI: 'diastolischer Rückfluss', MS: 'diastolischer Gradient', MI: 'v-Welle durch Rückfluss' }[l]

  return (
    <Figure title="Hämodynamische Ziele bei Klappenvitien" interactive {...props}>
      <div className="segmented">
        {(Object.keys(GOALS) as Lesion[]).map((k) => (
          <button key={k} className={k === l ? 'is-active' : ''} onClick={() => setL(k)}>
            {GOALS[k].name}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Druckkurven bei ${g.name}`}>
        {[0, 50, 100, 150, 200].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 6} y={y(v) + 4} textAnchor="end" className="tick">{v}</text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(13 ${PAD.t + plotH / 2}) rotate(-90)`} textAnchor="middle">Druck [mmHg]</text>
        <text x={PAD.l + plotW / 2} y={H - 8} textAnchor="middle" className="axis-label">ein Herzzyklus</text>
        {areaPath && <path d={areaPath} fill="var(--fig-cond)" opacity="0.35" />}
        <path d={oPath} className="fig-ven" />
        <path d={lvPath} className="fig-art" />
        <text x={x(0.22)} y={y(Math.max(...pts.map((p) => p.lv))) - 6} textAnchor="middle" className="fig-label">linker Ventrikel</text>
        <text x={x(0.7)} y={y(pts[140].other) - 8} textAnchor="middle" className="fig-label" style={{ fill: 'var(--fig-ven)' }}>{pts[0].otherName}</text>
        {area.length > 0 && (
          <text x={x(area[Math.floor(area.length / 2)].t)} y={y((area[Math.floor(area.length / 2)].lv + area[Math.floor(area.length / 2)].other) / 2) + 4} textAnchor="middle" className="fig-note">
            {areaLabel}
          </text>
        )}
      </svg>
      <div className="table-wrap">
        <table>
          <tbody>
            {g.rows.map(([k, v]) => (
              <tr key={k}>
                <th scope="row">{k}</th>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted small">{g.key}</p>
    </Figure>
  )
}
