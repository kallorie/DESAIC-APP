import Figure, { type FigureProps } from '../../components/Figure'
import { BLOOD_VOLUME_PER_KG, PEDIATRIC_CO } from './models/lebensphasen'

/**
 * Das Herzzeitvolumen des Neugeborenen ist frequenzabhängig: Das unreife
 * Myokard kann das Schlagvolumen kaum steigern. Zugleich ist das Blutvolumen je
 * Kilogramm höher, das absolute Volumen aber klein, sodass schon geringe
 * Verluste relevant sind.
 */

const W = 700
const BAR_X = 220
const BAR_W = 340
const MAX = 100

export default function PediatricCirculation(props: FigureProps) {
  return (
    <Figure title="Kreislauf und Blutvolumen beim Kind" {...props}>
      <svg viewBox={`0 0 ${W} 310`} className="chart" role="img" aria-label="Frequenzabhängiges Herzzeitvolumen und Blutvolumen je Kilogramm">
        <text x={16} y={30} className="fig-value" style={{ fill: 'var(--text)' }}>
          Frequenzabhängiges Herzzeitvolumen
        </text>
        <text x={16} y={52} className="fig-note">
          {PEDIATRIC_CO.grund}.
        </text>
        <text x={16} y={74} className="fig-value" style={{ fill: 'var(--bad)' }}>
          Bradykardie senkt das HZV sofort und wird aggressiv behandelt.
        </text>

        <text x={16} y={120} className="fig-value" style={{ fill: 'var(--text)' }}>
          Blutvolumen je Kilogramm
        </text>
        {BLOOD_VOLUME_PER_KG.map((b, i) => {
          const y = 136 + i * 32
          const w = (b.wert / MAX) * BAR_W
          const neo = b.gruppe === 'Neugeborenes'
          return (
            <g key={b.gruppe}>
              <text x={16} y={y + 16} className="fig-note">
                {b.gruppe}
              </text>
              <rect x={BAR_X} y={y + 2} width={BAR_W} height={18} rx={3} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={0.5} />
              <rect x={BAR_X} y={y + 2} width={w} height={18} rx={3} fill={neo ? 'var(--fig-art)' : 'var(--brand)'} opacity={0.8} />
              <text x={BAR_X + w + 8} y={y + 16} className="fig-value" style={{ fill: neo ? 'var(--fig-art)' : 'var(--brand)' }}>
                {b.wert} ml/kg
              </text>
            </g>
          )
        })}
        <text x={16} y={302} className="fig-note">
          Höheres Volumen je Kilogramm, aber kleines Absolutvolumen: ein scheinbar geringer Verlust ist anteilig groß.
        </text>
      </svg>
    </Figure>
  )
}
