import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Präoperative kardiale Abklärung vor elektiven, nicht herz-thoraxchirurgischen
 * Eingriffen als Matrix aus Patientengruppe und eingriffsbezogenem Risiko
 * (nach DGAI/DGCH/DGIM 2024, Abb. 1, und ESC 2022).
 */

const W = 720
const H = 300
const COLS = ['niedrig (< 1 %)', 'mittel (1–5 %)', 'hoch (> 5 %)']
const ROWS = ['< 65 Jahre ohne kardiovaskuläre RF', '≥ 65 Jahre oder kardiovaskuläre RF', 'manifeste kardiovaskuläre Erkrankung']
const ROW_LINES = [
  ['< 65 Jahre, keine', 'kardiovaskulären RF'],
  ['≥ 65 Jahre oder', 'kardiovaskuläre RF'],
  ['manifeste kardio-', 'vaskuläre Erkrankung'],
]

type Cell = { lines: string[]; level: 0 | 1 | 2 }
const CELLS: Cell[][] = [
  [
    { lines: ['keine weitere', 'Diagnostik'], level: 0 },
    { lines: ['keine weitere', 'Diagnostik'], level: 0 },
    { lines: ['> 45 Jahre:', 'EKG + Biomarker'], level: 1 },
  ],
  [
    { lines: ['keine weitere', 'Diagnostik'], level: 0 },
    { lines: ['EKG + Biomarker,', 'Belastbarkeit'], level: 1 },
    { lines: ['EKG + Biomarker,', 'Belastbarkeit'], level: 1 },
  ],
  [
    { lines: ['keine weitere', 'Diagnostik'], level: 0 },
    { lines: ['EKG + Biomarker,', 'Belastbarkeit'], level: 1 },
    { lines: ['EKG + Biomarker,', 'Belastbarkeit,', 'ggf. TTE / Ischämie'], level: 2 },
  ],
]

const DETAIL: string[][] = [
  [
    'Anamnese und Untersuchung genügen; ein EKG ist unabhängig vom Alter nicht erforderlich.',
    'Ohne Risikofaktoren und Symptome keine apparative Diagnostik.',
    'Vor Hochrisikoeingriffen kann ab 45 Jahren ein EKG mit hs-Troponin und NT-proBNP erwogen werden.',
  ],
  [
    'Niedriges Eingriffsrisiko: keine Biomarker, kein EKG ohne Symptome.',
    'EKG sollte abgeleitet werden; hs-Troponin präoperativ sowie 24 und 48 h postoperativ; Frage nach zwei Stockwerken.',
    'Wie bei mittlerem Risiko; NT-proBNP kann ergänzt werden. Bei schlechter Belastbarkeit erhöhte Wachsamkeit.',
  ],
  [
    'Akut symptomatische Herzerkrankung ausschließen, sonst keine zusätzliche Diagnostik.',
    'EKG soll abgeleitet werden; Biomarker-Screening; TTE nur bei neuem Geräusch, Dyspnoe/Ödemen mit erhöhtem NT-proBNP.',
    'Eingeschränkte Belastbarkeit und hohe KHK-Wahrscheinlichkeit: bildgebende Ischämiediagnostik soll erfolgen; Koronarangiographie nach den gleichen Indikationen wie ohne Operation.',
  ],
]

export default function PreCardiacWorkup(props: FigureProps) {
  const [sel, setSel] = useState<[number, number]>([1, 1])
  const x0 = 220
  const y0 = 44
  const cw = (W - x0 - 10) / 3
  const ch = 74
  const fill = ['var(--fig-fill)', 'var(--fig-cond)', 'var(--fig-art)']
  return (
    <Figure title="Kardiale Abklärung vor elektiven Eingriffen" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Matrix aus Patientengruppe und Eingriffsrisiko mit empfohlener Diagnostik">
        <text x={x0 + (W - x0 - 10) / 2} y={16} textAnchor="middle" className="axis-label">
          eingriffsbezogenes Risiko (30-Tage-MACE)
        </text>
        {COLS.map((c, j) => (
          <text key={c} x={x0 + j * cw + cw / 2} y={36} textAnchor="middle" className="fig-label">
            {c}
          </text>
        ))}
        {ROWS.map((r, i) => (
          <g key={r}>
            {ROW_LINES[i].map((part, k) => (
              <text key={k} x={8} y={y0 + i * ch + 32 + k * 15} className="fig-label">
                {part}
              </text>
            ))}
            {CELLS[i].map((cell, j) => {
              const active = sel[0] === i && sel[1] === j
              return (
                <g key={j} onClick={() => setSel([i, j])} style={{ cursor: 'pointer' }}>
                  <rect
                    x={x0 + j * cw + 3}
                    y={y0 + i * ch + 3}
                    width={cw - 6}
                    height={ch - 6}
                    rx="8"
                    fill={fill[cell.level]}
                    opacity={cell.level === 0 ? 1 : 0.28}
                    stroke={active ? 'var(--fig-line)' : 'var(--border)'}
                    strokeWidth={active ? 2.4 : 1}
                  />
                  {cell.lines.map((l, k) => (
                    <text key={k} x={x0 + j * cw + cw / 2} y={y0 + i * ch + (cell.lines.length > 2 ? 24 : 32) + k * 15} textAnchor="middle" className={k === 0 ? 'fig-label' : 'fig-note'}>
                      {l}
                    </text>
                  ))}
                </g>
              )
            })}
          </g>
        ))}
        <text x={8} y={H - 8} className="fig-note">
          RF: Risikofaktoren (Hypertonie, Diabetes, Dyslipidämie, Adipositas, Rauchen). Biomarker: hs-Troponin T/I und/oder NT-proBNP.
        </text>
      </svg>
      <div className="controls">
        <p className="small">
          <strong>{ROWS[sel[0]]}, Eingriffsrisiko {COLS[sel[1]]}:</strong> {DETAIL[sel[0]][sel[1]]}
        </p>
        <p className="muted small">Die Felder der Matrix sind auswählbar; darüber steht die zugehörige Empfehlung.</p>
      </div>
    </Figure>
  )
}
