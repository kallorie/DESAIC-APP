import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { AKI_PATTERNS, HRS_CRITERIA, HRS_THERAPY } from './models/nierenersatz'

/**
 * Das akute Nierenversagen bei Zirrhose: drei Muster, die sich im Labor
 * kaum, im Ansprechen auf Volumen aber deutlich unterscheiden.
 */

export default function NvHepatorenal(props: FigureProps) {
  const [tab, setTab] = useState<'muster' | 'kriterien' | 'therapie'>('muster')

  return (
    <Figure title="Nierenversagen bei Zirrhose: Muster, Kriterien, Behandlung" interactive {...props}>
      <div className="controls">
        <div className="chips row">
          <button type="button" className={`chip ${tab === 'muster' ? 'on' : ''}`} onClick={() => setTab('muster')}>
            drei Muster
          </button>
          <button type="button" className={`chip ${tab === 'kriterien' ? 'on' : ''}`} onClick={() => setTab('kriterien')}>
            Kriterien des HRS-AKI
          </button>
          <button type="button" className={`chip ${tab === 'therapie' ? 'on' : ''}`} onClick={() => setTab('therapie')}>
            Behandlung
          </button>
        </div>
      </div>

      {tab === 'muster' && (
        <svg viewBox="0 0 720 250" className="chart" role="img" aria-label="Prärenales Nierenversagen, hepatorenales Syndrom und akute Tubulusnekrose im Vergleich">
          {['Urin-Natrium', 'FE_Na', 'Sediment', 'nach Volumen'].map((h, r) => (
            <text key={h} x={16} y={74 + r * 38} className="fig-note">
              {h}
            </text>
          ))}
          {AKI_PATTERNS.map((p, i) => {
            const x = 150 + i * 190
            const tone = p.id === 'hrs' ? 'var(--fig-cond)' : p.id === 'atn' ? 'var(--fig-art)' : 'var(--fig-ven)'
            return (
              <g key={p.id}>
                <rect x={x} y={18} width={178} height={190} rx={8} fill={tone} opacity={0.1} />
                <text x={x + 10} y={38} className="fig-label" style={{ fontSize: 12.5 }}>
                  {p.label}
                </text>
                {[p.urineNa, p.feNa, p.sediment, p.volumeResponse].map((v, r) => (
                  <text key={v + r} x={x + 10} y={74 + r * 38} className="fig-note">
                    {v}
                  </text>
                ))}
              </g>
            )
          })}
          <text x={16} y={236} className="fig-note">
            Das hepatorenale Syndrom sieht aus wie ein prärenales Versagen, bessert sich aber nicht auf Volumen.
          </text>
        </svg>
      )}

      {tab === 'kriterien' && (
        <div className="controls">
          <ul className="muted small">
            {HRS_CRITERIA.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="fig-note">
            Die Diagnose ist eine Ausschlussdiagnose: Erst wenn Volumenmangel, Schock, nephrotoxische Substanzen und eine
            strukturelle Schädigung ausgeschlossen sind, bleibt das funktionelle Versagen übrig.
          </p>
        </div>
      )}

      {tab === 'therapie' && (
        <div className="controls">
          <ul className="muted small">
            {HRS_THERAPY.map((t) => (
              <li key={t.id}>
                <strong>{t.label}</strong> ({t.dose}): {t.effect}. Vorsicht: {t.caution}.
              </li>
            ))}
          </ul>
        </div>
      )}
    </Figure>
  )
}
