import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { AGENTS, chamberFraction } from './models/narkosegeraet'

/**
 * Der Bypass-Verdampfer (plenum vaporizer) teilt das Frischgas: Ein kleiner
 * Anteil durchströmt die Verdampferkammer und sättigt sich mit Dampf, der Rest
 * fließt im Bypass vorbei. Das Teilungsverhältnis hängt von Zielkonzentration
 * und Sättigungsdampfdruck ab. Desfluran mit einem Dampfdruck nahe dem
 * Atmosphärendruck lässt sich so nicht dosieren.
 */

const W = 720
const H = 250
const PATM = 760

export default function VaporizerSplit(props: FigureProps) {
  const [key, setKey] = useState('sevo')
  const [target, setTarget] = useState(2)
  const agent = AGENTS.find((a) => a.key === key) ?? AGENTS[0]
  const frac = chamberFraction(target, agent.svp, PATM)
  // Siedepunkt nahe Raumtemperatur: Abgabe im Bypass-Prinzip nicht beherrschbar
  const ok = Number.isFinite(frac) && agent.siedepunkt > 40
  const sat = (100 * agent.svp) / PATM
  const chamberW = ok ? Math.max(3, Math.min(1, frac) * 300) : 0

  return (
    <Figure title="Teilungsverhältnis im Bypass-Verdampfer" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={
          ok
            ? `${agent.name} ${de(target, 1)} Prozent: ${de(frac * 100, 1)} Prozent des Frischgases durch die Kammer`
            : `${agent.name}: Bypass-Prinzip ungeeignet`
        }
      >
        <defs>
          <marker id="vap-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {/* Gehäuse */}
        <rect x={150} y={40} width={330} height={170} rx={8} fill="none" stroke="var(--fig-line)" strokeWidth={1.4} />
        <text x={315} y={30} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          Verdampfer
        </text>

        {/* Bypass */}
        <rect x={170} y={60} width={290} height={50} rx={4} fill="var(--fig-fill)" />
        <text x={315} y={90} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          Bypass: {ok ? de((1 - frac) * 100, 1) : '—'} %
        </text>

        {/* Kammer */}
        <rect x={170} y={130} width={290} height={64} rx={4} fill="var(--violet-soft)" />
        <rect x={170} y={172} width={290} height={22} rx={4} fill="var(--violet)" opacity={0.55} />
        <text x={315} y={152} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          Kammer: {ok ? de(frac * 100, 1) : '—'} %
        </text>
        <text x={315} y={187} textAnchor="middle" className="fig-note" style={{ fontSize: 10, fill: 'var(--surface)' }}>
          Flüssigkeit · Dampf gesättigt {de(sat, 0)} %
        </text>

        {/* Zu- und Ablauf */}
        <line x1={20} y1={125} x2={146} y2={125} stroke="var(--fig-line)" strokeWidth={1.6} markerEnd="url(#vap-arrow)" />
        <text x={20} y={114} className="fig-note" style={{ fontSize: 10.5 }}>
          Frischgas 100 %
        </text>
        <line x1={484} y1={125} x2={560} y2={125} stroke="var(--fig-line)" strokeWidth={1.6} markerEnd="url(#vap-arrow)" />

        <g transform="translate(572 104)">
          {ok ? (
            <>
              <text x={0} y={0} className="fig-note" style={{ fontSize: 10.5 }}>
                Auslass
              </text>
              <text x={0} y={26} className="fig-value" style={{ fontSize: 22, fill: agent.color }}>
                {de(target, 1)} %
              </text>
              <text x={0} y={46} className="fig-note" style={{ fontSize: 10.5 }}>
                {agent.name}
              </text>
            </>
          ) : (
            <>
              <text x={0} y={0} className="fig-value" style={{ fontSize: 11, fill: 'var(--bad)' }}>
                ungeeignet
              </text>
              <text x={0} y={18} className="fig-note" style={{ fontSize: 10 }}>
                Dampfdruck ≈ Umgebung
              </text>
            </>
          )}
        </g>

        {/* Anteilsbalken */}
        <rect x={170} y={222} width={300} height={8} rx={2} fill="var(--fig-fill)" />
        {ok && <rect x={170} y={222} width={chamberW} height={8} rx={2} fill="var(--violet)" />}
      </svg>

      <div className="controls">
        <div className="chips row">
          {AGENTS.map((a) => (
            <button
              key={a.key}
              type="button"
              className={`chip ${key === a.key ? 'on' : ''}`}
              aria-pressed={key === a.key}
              onClick={() => setKey(a.key)}
            >
              {a.name}
            </button>
          ))}
        </div>
        <Slider
          label="Zielkonzentration"
          value={target}
          min={0.5}
          max={8}
          step={0.5}
          unit="%"
          format={(x) => de(x, 1)}
          onChange={setTarget}
        />
        <p className="muted small">
          {ok
            ? `Sättigungsdampfdruck ${de(agent.svp, 0)} mmHg bei 20 °C. Nur ein kleiner Teil des Frischgases muss durch die Kammer strömen; je höher der Dampfdruck, desto kleiner dieser Anteil.`
            : `Desfluran siedet bei 22,8 °C; sein Dampfdruck (${de(agent.svp, 0)} mmHg) liegt nahe dem Atmosphärendruck. Kleine Temperaturschwankungen würden die Abgabe unkontrollierbar verändern, deshalb dosiert ein beheizter, druckgeregelter Verdampfer.`}
        </p>
      </div>
    </Figure>
  )
}
