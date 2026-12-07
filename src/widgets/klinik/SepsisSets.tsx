import Figure, { type FigureProps } from '../../components/Figure'
import { Lines } from './intensiv/draw'
import { TONE } from './intensiv/text'

/**
 * Sepsis-3 als ineinander liegende Mengen: Infektion, Sepsis als Infektion mit
 * lebensbedrohlicher Organdysfunktion und septischer Schock als Untergruppe mit
 * zirkulatorischen und zellulär-metabolischen Störungen.
 */

const W = 720

export default function SepsisSets(props: FigureProps) {
  return (
    <Figure title="Sepsis-3: Infektion, Sepsis und septischer Schock" {...props}>
      <svg
        viewBox={`0 0 ${W} 300`}
        className="chart"
        role="img"
        aria-label="Sepsis als Infektion mit Organdysfunktion, septischer Schock als Untergruppe"
      >
        <rect x={16} y={16} width={W - 32} height={268} rx={16} fill={TONE.neutral.fill} stroke={TONE.neutral.stroke} strokeWidth={1.2} />
        <text x={34} y={44} className="fig-label">
          Infektion
        </text>
        <Lines x={34} y={64} lines={['Verdacht oder Nachweis,', 'ohne Organdysfunktion']} cls="fig-note fig-note-dark" lh={14} />

        <rect x={210} y={40} width={490} height={226} rx={14} fill={TONE.cond.fill} stroke={TONE.cond.stroke} strokeWidth={1.4} />
        <text x={228} y={68} className="fig-label">
          Sepsis
        </text>
        <Lines
          x={228}
          y={88}
          lines={[
            'lebensbedrohliche Organdysfunktion',
            'durch eine fehlregulierte Wirtsantwort',
            'auf eine Infektion',
            '',
            'akuter Anstieg des SOFA um ≥ 2 Punkte',
            'Krankenhausletalität über 10 %',
          ]}
          cls="fig-note fig-note-dark"
          lh={15}
        />

        <rect x={470} y={64} width={214} height={186} rx={12} fill={TONE.art.fill} stroke={TONE.art.stroke} strokeWidth={1.6} />
        <text x={486} y={92} className="fig-label">
          Septischer Schock
        </text>
        <Lines
          x={486}
          y={114}
          lines={[
            'trotz ausreichender Volumengabe:',
            '· Vasopressor nötig für',
            '  MAP ≥ 65 mmHg',
            '· Laktat über 2 mmol/l',
            '',
            'Krankenhausletalität über 40 %',
          ]}
          cls="fig-note fig-note-dark"
          lh={15}
        />
      </svg>
    </Figure>
  )
}
