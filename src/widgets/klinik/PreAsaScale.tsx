import Figure, { type FigureProps } from '../../components/Figure'

/**
 * ASA-Klassifikation des körperlichen Zustands als Stufenleiter mit Definition
 * und typischen Beispielen; Zusatz „E“ für Notfalleingriffe.
 */

const W = 720
const ROW = 46
const TOP = 16
const CLASSES = [
  { k: 'I', d: 'gesund', e: 'Nichtraucher, kein oder minimaler Alkoholkonsum' },
  { k: 'II', d: 'leichte Systemerkrankung ohne Funktionseinschränkung', e: 'eingestellte Hypertonie, Raucher, BMI 30–40, Schwangerschaft' },
  { k: 'III', d: 'schwere Systemerkrankung mit Funktionseinschränkung', e: 'BMI ≥ 40, COPD, Dialyse, Z. n. Infarkt > 3 Monate, EF reduziert' },
  { k: 'IV', d: 'schwere Systemerkrankung, ständige Lebensbedrohung', e: 'Infarkt oder Stent < 3 Monate, Sepsis, dekompensierte HI' },
  { k: 'V', d: 'moribund, Überleben ohne Operation nicht erwartet', e: 'rupturiertes Aortenaneurysma, Polytrauma mit Massenblutung' },
  { k: 'VI', d: 'hirntot, Organentnahme', e: '—' },
]
const H = TOP + CLASSES.length * ROW + 34

export default function PreAsaScale(props: FigureProps) {
  return (
    <Figure title="ASA-Klassifikation" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="ASA-Klassen I bis VI mit Definition und Beispielen">
        {CLASSES.map((c, i) => {
          const y = TOP + i * ROW
          const w = 60 + i * 18
          return (
            <g key={c.k}>
              <rect x={10} y={y} width={w} height={ROW - 8} rx="6" fill="var(--fig-art)" opacity={0.18 + i * 0.14} />
              <text x={20} y={y + 25} className="fig-label">
                ASA {c.k}
              </text>
              <text x={170} y={y + 15} className="fig-label">
                {c.d}
              </text>
              <text x={170} y={y + 31} className="fig-note">
                {c.e}
              </text>
              <line x1={170} x2={W - 10} y1={y + ROW - 4} y2={y + ROW - 4} className="grid" />
            </g>
          )
        })}
        <text x={10} y={H - 10} className="fig-note">
          Zusatz „E“ (emergency): Notfalleingriff, z. B. ASA III E. Die Einstufung beschreibt den Zustand, nicht das Eingriffsrisiko.
        </text>
      </svg>
    </Figure>
  )
}
