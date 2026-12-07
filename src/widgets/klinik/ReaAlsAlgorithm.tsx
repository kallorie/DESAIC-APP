import Figure, { type FigureProps } from '../../components/Figure'
import { Arrow, Lines } from './intensiv/draw'
import { TONE, type Tone, wrap } from './intensiv/text'

/**
 * Erweiterte Reanimationsmaßnahmen beim Erwachsenen als Schleife aus
 * zweiminütigen Zyklen, verzweigt nach defibrillierbarem und nicht
 * defibrillierbarem Rhythmus. Eigene vereinfachte Darstellung.
 */

const W = 720

function Box({
  x,
  y,
  w,
  h,
  text,
  tone = 'neutral',
  bold,
}: {
  x: number
  y: number
  w: number
  h: number
  text: string
  tone?: Tone
  bold?: boolean
}) {
  const lines = wrap(text, Math.floor(w / 6.6))
  const t = TONE[tone]
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={t.fill} stroke={t.stroke} strokeWidth={1.3} />
      <Lines
        x={x + w / 2}
        y={y + h / 2 + 4 - ((lines.length - 1) * 14) / 2}
        lines={lines}
        cls={bold ? 'fig-label' : 'fig-note fig-note-dark'}
        anchor="middle"
        lh={14}
      />
    </g>
  )
}

const DURING = [
  'Kompressionen 5–6 cm tief, 100–120/min, vollständige Entlastung',
  'Pausen unter 5 s, Sauerstoff, Kapnografie',
  'Atemweg stufenweise; nach Sicherung kontinuierlich komprimieren, 10 Beatmungen/min',
  'Gefäßzugang i. v., sonst i. o.',
  'Adrenalin alle 3–5 min',
  'reversible Ursachen suchen und behandeln (Sonographie)',
  'ECPR bei ausgewählten Patienten erwägen',
]
const AFTER = [
  'ABCDE-Vorgehen',
  'SpO₂ 94–98 %, Normokapnie',
  '12-Kanal-EKG, Ursache klären',
  'MAP über 60–65 mmHg',
  'Fieber vermeiden (≤ 37,5 °C)',
  'Intensivtherapie, Prognose frühestens nach 72 h',
]

export default function ReaAlsAlgorithm(props: FigureProps) {
  const cx = W / 2
  const L = { x: 40, w: 250 }
  const R = { x: 430, w: 250 }
  const dl = DURING.map((d) => wrap(d, 44))
  const al = AFTER.map((d) => wrap(d, 40))
  const yb = 482
  const hd = dl.reduce((a, l) => a + l.length * 14 + 4, 0) + 36
  const ha = al.reduce((a, l) => a + l.length * 14 + 4, 0) + 36
  const H = yb + Math.max(hd, ha) + 12
  return (
    <Figure title="Erweiterte Reanimationsmaßnahmen beim Erwachsenen" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="ALS-Algorithmus mit defibrillierbarem und nicht defibrillierbarem Zweig"
      >
        <Box x={cx - 150} y={10} w={300} h={34} text="Keine Reaktion, keine normale Atmung" bold />
        <Arrow x1={cx} y1={44} x2={cx} y2={61} />
        <Box x={cx - 150} y={62} w={300} h={30} text="Reanimationsteam rufen" />
        <Arrow x1={cx} y1={92} x2={cx} y2={109} />
        <Box x={cx - 150} y={110} w={300} h={44} text="CPR 30:2, Defibrillator/Monitor anschließen, Unterbrechungen minimieren" />
        <Arrow x1={cx} y1={154} x2={cx} y2={171} />
        <Box x={cx - 150} y={172} w={300} h={34} text="Rhythmus beurteilen" tone="cond" bold />

        <Arrow x1={cx - 150} y1={198} x2={L.x + L.w / 2} y2={231} />
        <Arrow x1={cx + 150} y1={198} x2={R.x + R.w / 2} y2={231} />
        <Arrow x1={cx} y1={206} x2={cx} y2={239} />
        <Box x={cx - 50} y={240} w={100} h={32} text="ROSC" tone="cond" bold />

        <Box x={L.x} y={232} w={L.w} h={40} text="defibrillierbar: VF, pulslose VT" tone="art" bold />
        <Arrow x1={L.x + L.w / 2} y1={272} x2={L.x + L.w / 2} y2={289} />
        <Box x={L.x} y={290} w={L.w} h={30} text="1 Schock" tone="art" />
        <Arrow x1={L.x + L.w / 2} y1={320} x2={L.x + L.w / 2} y2={341} />
        <Box x={L.x} y={342} w={L.w} h={34} text="sofort CPR für 2 min" />
        <Arrow x1={L.x + L.w / 2} y1={376} x2={L.x + L.w / 2} y2={395} />
        <Box x={L.x} y={396} w={L.w} h={44} text="nach dem 3. Schock: Adrenalin 1 mg und Amiodaron 300 mg" tone="art" />

        <Box x={R.x} y={232} w={R.w} h={40} text="nicht defibrillierbar: PEA, Asystolie" tone="ven" bold />
        <Arrow x1={R.x + R.w / 2} y1={272} x2={R.x + R.w / 2} y2={341} />
        <Box x={R.x} y={342} w={R.w} h={34} text="sofort CPR für 2 min" />
        <Arrow x1={R.x + R.w / 2} y1={376} x2={R.x + R.w / 2} y2={395} />
        <Box x={R.x} y={396} w={R.w} h={44} text="Adrenalin 1 mg so früh wie möglich" tone="ven" />

        <path d={`M${L.x},418 H22 V189`} fill="none" className="fig-dash" />
        <Arrow x1={22} y1={189} x2={cx - 151} y2={189} dashed />
        <path d={`M${R.x + R.w},418 H698 V189`} fill="none" className="fig-dash" />
        <Arrow x1={698} y1={189} x2={cx + 151} y2={189} dashed />
        <text x={26} y={460} className="fig-note" style={{ fontSize: 10.5 }}>
          Schleife alle 2 min: Rhythmus erneut beurteilen
        </text>

        <rect x={16} y={yb} width={410} height={hd} rx={6} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={0.8} />
        <text x={28} y={yb + 22} className="fig-label">
          Während der CPR
        </text>
        {
          dl.reduce<{ y: number; el: React.ReactNode[] }>(
            (acc, l, i) => {
              acc.el.push(
                <Lines
                  key={i}
                  x={28}
                  y={acc.y}
                  lines={l.map((s, j) => (j === 0 ? `· ${s}` : `  ${s}`))}
                  cls="fig-note fig-note-dark"
                  lh={14}
                />,
              )
              acc.y += l.length * 14 + 4
              return acc
            },
            { y: yb + 42, el: [] },
          ).el
        }
        <rect x={440} y={yb} width={264} height={ha} rx={6} fill={TONE.cond.fill} stroke={TONE.cond.stroke} strokeWidth={0.8} />
        <text x={452} y={yb + 22} className="fig-label">
          Nach ROSC
        </text>
        {
          al.reduce<{ y: number; el: React.ReactNode[] }>(
            (acc, l, i) => {
              acc.el.push(
                <Lines
                  key={i}
                  x={452}
                  y={acc.y}
                  lines={l.map((s, j) => (j === 0 ? `· ${s}` : `  ${s}`))}
                  cls="fig-note fig-note-dark"
                  lh={14}
                />,
              )
              acc.y += l.length * 14 + 4
              return acc
            },
            { y: yb + 42, el: [] },
          ).el
        }
      </svg>
    </Figure>
  )
}
