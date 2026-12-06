import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Warum Inodilatatoren unabhängig vom Adrenozeptor wirken: β-Mimetika
 * setzen am Rezeptor an, PDE-3-Hemmer am Abbau des cAMP, Levosimendan
 * erst am Troponin C der Myofibrille.
 */

const W = 720
const H = 380

export default function InodilatorSignalweg(props: FigureProps) {
  const chain = [
    { y: 54, text: 'β₁-Rezeptor', note: 'Adrenalin, Dobutamin' },
    { y: 112, text: 'Adenylatzyklase', note: 'Gs-vermittelt' },
    { y: 170, text: 'cAMP', note: 'Abbau durch Phosphodiesterase 3' },
    { y: 228, text: 'Proteinkinase A', note: 'phosphoryliert Ca²⁺-Kanäle' },
    { y: 286, text: 'Ca²⁺ im Zytosol ↑', note: 'Bindung an Troponin C' },
    { y: 338, text: 'Kontraktion', note: 'Inotropie' },
  ]
  const x = 210

  return (
    <Figure title="Angriffspunkte der Inotropika im cAMP-Weg" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Signalkette von β1-Rezeptor über cAMP zur Kontraktion mit den Angriffspunkten von PDE-3-Hemmern und Levosimendan"
      >
        <defs>
          <marker id="ino-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {chain.map((c, i) => (
          <g key={c.text}>
            <rect x={x - 90} y={c.y - 18} width="180" height="32" rx="6" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.2" />
            <text x={x} y={c.y + 3} textAnchor="middle" className="fig-label">
              {c.text}
            </text>
            <text x={x + 102} y={c.y + 3} className="fig-note">
              {c.note}
            </text>
            {i < chain.length - 1 && (
              <line x1={x} y1={c.y + 16} x2={x} y2={chain[i + 1].y - 22} stroke="var(--fig-line)" strokeWidth="1.6" markerEnd="url(#ino-arrow)" />
            )}
          </g>
        ))}

        {/* PDE-3-Hemmer: blockiert den Abbau von cAMP */}
        <g>
          <line x1="40" y1="170" x2={x - 94} y2="170" stroke="var(--fig-art)" strokeWidth="2" markerEnd="url(#ino-arrow)" />
          <text x="0" y="158" className="fig-label" style={{ fill: 'var(--fig-art)' }}>
            PDE-3-Hemmer
          </text>
          <text x="0" y="186" className="fig-note">
            Milrinon, Enoximon:
          </text>
          <text x="0" y="200" className="fig-note">
            cAMP-Abbau ↓
          </text>
        </g>

        {/* Levosimendan: am Troponin C und am K-ATP-Kanal */}
        <g>
          <line x1="40" y1="296" x2={x - 94} y2="290" stroke="var(--violet)" strokeWidth="2" markerEnd="url(#ino-arrow)" />
          <text x="0" y="284" className="fig-label" style={{ fill: 'var(--violet)' }}>
            Levosimendan
          </text>
          <text x="0" y="312" className="fig-note">
            sensibilisiert Troponin C
          </text>
          <text x="0" y="326" className="fig-note">
            in der Systole
          </text>
        </g>

        {/* Vasodilatation als gemeinsame Folge */}
        <g>
          <rect x={W - 240} y="214" width="224" height="104" rx="8" fill="var(--fig-fill)" stroke="var(--fig-ven)" strokeWidth="1.4" />
          <text x={W - 228} y="238" className="fig-label" style={{ fill: 'var(--fig-ven)' }}>
            Gefäßmuskulatur
          </text>
          <text x={W - 228} y="258" className="fig-note">
            cAMP ↑ und K-ATP-Kanäle offen
          </text>
          <text x={W - 228} y="274" className="fig-note">
            → systemische und pulmonale
          </text>
          <text x={W - 228} y="288" className="fig-note">
            Vasodilatation
          </text>
          <text x={W - 228} y="308" className="fig-value">
            Inotropie + Dilatation = Inodilatator
          </text>
        </g>

        <text x="0" y={H - 6} className="fig-note">
          Je weiter unten der Angriffspunkt liegt, desto unabhängiger ist die Wirkung von der Dichte und dem Zustand der β-Rezeptoren.
        </text>
      </svg>
    </Figure>
  )
}
