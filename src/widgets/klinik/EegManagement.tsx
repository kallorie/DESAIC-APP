import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Entscheidungspfad für die EEG-gestützte Narkoseführung: Vergleich der
 * beobachteten mit der erwarteten Signatur und daraus abgeleitete Maßnahmen.
 */

const W = 690
const H = 400

function Box({ x, y, w, h, title, lines, tone }: { x: number; y: number; w: number; h: number; title: string; lines: string[]; tone: 'art' | 'ven' | 'line' }) {
  const stroke = tone === 'art' ? 'var(--fig-art)' : tone === 'ven' ? 'var(--fig-ven)' : 'var(--fig-line)'
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="7" fill="var(--surface)" stroke={stroke} strokeWidth="1.5" />
      <text x={x + 10} y={y + 18} className="fig-label">
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={l} x={x + 10} y={y + 36 + i * 15} className="fig-note" style={{ fill: 'var(--text)' }}>
          {l}
        </text>
      ))}
    </g>
  )
}

export default function EegManagement(props: FigureProps) {
  const cols = [12, 240, 468]
  const cw = 210
  return (
    <Figure title="EEG-gestützte Narkoseführung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Entscheidungspfad zur EEG-gestützten Narkoseführung">
        <defs>
          <marker id="eegm-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        <Box
          x={160}
          y={8}
          w={370}
          h={56}
          title="Passt die Signatur zu Substanz, Dosis und Alter?"
          lines={['Roh-EEG und Spektrogramm lesen, Index nur ergänzend']}
          tone="line"
        />
        {cols.map((cx) => (
          <line key={cx} x1={345} y1={64} x2={cx + cw / 2} y2={96} stroke="var(--fig-line)" markerEnd="url(#eegm-arrow)" />
        ))}

        <Box x={cols[0]} y={98} w={cw} h={88} title="Erwartet" lines={['z. B. Slow-Delta + Alpha', 'unter Propofol/Sevofluran', '→ Dosis beibehalten']} tone="ven" />
        <Box
          x={cols[1]}
          y={98}
          w={cw}
          h={88}
          title="Unerwartet schnell"
          lines={['Beta/Gamma-Zunahme,', 'Alpha-Dropout bei Stimulation', '→ Arousal oder Nozizeption']}
          tone="art"
        />
        <Box
          x={cols[2]}
          y={98}
          w={cw}
          h={88}
          title="Unerwartet langsam/flach"
          lines={['Verlangsamung, Leistungsverlust,', 'Burst Suppression', '→ verminderte Neuronenaktivität']}
          tone="art"
        />

        <line x1={cols[1] + cw / 2} y1={186} x2={cols[1] + cw / 2} y2={214} stroke="var(--fig-line)" markerEnd="url(#eegm-arrow)" />
        <Box
          x={cols[1]}
          y={216}
          w={cw}
          h={104}
          title="Maßnahmen"
          lines={['Analgesie ergänzen (Opioid,', 'Regionalverfahren), Hypnose', 'vertiefen; EMG-Artefakt und', 'Elektrodenlage prüfen']}
          tone="line"
        />

        <line x1={cols[2] + cw / 2} y1={186} x2={cols[2] + cw / 2} y2={214} stroke="var(--fig-line)" markerEnd="url(#eegm-arrow)" />
        <Box
          x={cols[2]}
          y={216}
          w={cw}
          h={104}
          title="1. O₂-Angebot ans Gehirn"
          lines={['Perfusionsdruck, Hb, SpO₂,', 'PaCO₂ (Hypokapnie), ICP,', 'venöse Stauung, Embolie']}
          tone="line"
        />
        <line x1={cols[2] + cw / 2} y1={320} x2={cols[2] + cw / 2} y2={334} stroke="var(--fig-line)" markerEnd="url(#eegm-arrow)" />
        <Box x={cols[2]} y={336} w={cw} h={58} title="2. Temperatur, Glukose, postiktal" lines={['dann Anästhetika schrittweise reduzieren']} tone="line" />

        <text x={cols[0]} y={230} className="fig-note">
          Erwartete Signaturen:
        </text>
        {['Propofol, Sevofluran: Slow-Delta + Alpha', 'Sevofluran ≥ 1 MAC: zusätzlich Theta', 'Dexmedetomidin: Slow-Delta + Spindeln', 'Ketamin: Beta-Gamma', 'Hohes Alter: Alpha schwach'].map((t, i) => (
          <text key={t} x={cols[0]} y={248 + i * 16} className="fig-note" style={{ fill: 'var(--text)' }}>
            · {t}
          </text>
        ))}
      </svg>
    </Figure>
  )
}
