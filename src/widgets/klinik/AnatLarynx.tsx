import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Larynx von lateral (schematisch) mit Knorpeln, Membranen und sensibler sowie
 * motorischer Innervation durch N. laryngeus superior und N. laryngeus recurrens.
 */

type Nerve = 'int' | 'ext' | 'rec' | 'glosso'

const NERVES: Record<Nerve, { label: string; text: string }> = {
  int: {
    label: 'R. internus (N. laryngeus sup.)',
    text: 'Sensibel für die Schleimhaut oberhalb der Stimmlippen einschließlich Epiglottis-Unterseite und Recessus piriformis. Durchtritt durch die Membrana thyrohyoidea; dort Ziel des Blocks für die Wachintubation.',
  },
  ext: {
    label: 'R. externus (N. laryngeus sup.)',
    text: 'Motorisch für den M. cricothyroideus, den einzigen äußeren Spanner der Stimmlippen. Läsion bei Schilddrüsenoperationen: monotone, leise Stimme.',
  },
  rec: {
    label: 'N. laryngeus recurrens',
    text: 'Motorisch für alle inneren Kehlkopfmuskeln einschließlich des einzigen Öffners, M. cricoarytaenoideus posterior; sensibel unterhalb der Stimmlippen. Links um den Aortenbogen, rechts um die A. subclavia.',
  },
  glosso: {
    label: 'N. glossopharyngeus',
    text: 'Sensibel für das hintere Zungendrittel, die Vallecula und die Vorderseite der Epiglottis; Auslöser des Würgereflexes beim Einführen des Laryngoskops.',
  },
}

export default function AnatLarynx(props: FigureProps) {
  const [sel, setSel] = useState<Nerve>('rec')
  const on = (n: Nerve) => (sel === n ? 'var(--fig-cond)' : 'var(--fig-line)')
  const w = (n: Nerve) => (sel === n ? 3.2 : 1.4)
  return (
    <Figure title="Larynx: Knorpel, Membranen und Innervation" interactive {...props}>
      <div className="chips row">
        {(Object.keys(NERVES) as Nerve[]).map((n) => (
          <button key={n} type="button" className={`chip ${sel === n ? 'on' : ''}`} onClick={() => setSel(n)}>
            {NERVES[n].label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 640 380" className="chart" role="img" aria-label="Larynx von lateral mit Nervenversorgung">
        {/* Zungenbein */}
        <rect x={150} y={40} width={150} height={14} rx={7} fill="var(--fig-tissue)" stroke="var(--fig-line)" />
        <text x={310} y={51} className="fig-note">
          Os hyoideum
        </text>
        {/* Epiglottis */}
        <path d="M168,30 C160,70 170,120 190,150" fill="none" stroke="var(--fig-line)" strokeWidth={5} strokeLinecap="round" />
        <text x={100} y={30} className="fig-note">
          Epiglottis
        </text>
        {/* Membrana thyrohyoidea */}
        <rect x={160} y={54} width={130} height={36} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeDasharray="3 3" />
        <text x={310} y={78} className="fig-note">
          Membrana thyrohyoidea
        </text>
        {/* Schildknorpel */}
        <path d="M155,90 L290,90 L280,190 L200,200 Z" fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth={1.3} />
        <text x={300} y={150} className="fig-note">
          Cartilago thyroidea
        </text>
        {/* Stimmlippenebene */}
        <line x1={160} x2={270} y1={150} y2={150} stroke="var(--fig-art)" strokeWidth={2} strokeDasharray="5 3" />
        <text x={100} y={154} className="fig-note" textAnchor="end">
          Stimmlippen
        </text>
        {/* Lig. cricothyroideum */}
        <rect x={205} y={200} width={70} height={22} fill="var(--fig-fill)" stroke="var(--fig-art)" strokeWidth={1.3} />
        <text x={300} y={215} className="fig-note">
          Lig. cricothyroideum (Koniotomie)
        </text>
        {/* Ringknorpel */}
        <path d="M200,222 L280,222 L285,262 L195,262 Z" fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth={1.3} />
        <text x={300} y={248} className="fig-note">
          Cartilago cricoidea (einziger geschlossener Ring)
        </text>
        {/* Trachea */}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={200} y={270 + i * 22} width={80} height={14} rx={4} fill="var(--fig-tissue)" stroke="var(--fig-line)" />
        ))}
        <text x={300} y={300} className="fig-note">
          Trachea
        </text>
        {/* N. vagus und Äste */}
        <path d="M60,10 L60,370" stroke="var(--fig-line)" strokeWidth={2} fill="none" />
        <text x={66} y={372} className="fig-note">
          N. vagus
        </text>
        <path d="M60,60 C100,62 120,70 140,72" fill="none" stroke={on('int')} strokeWidth={w('int')} />
        <path d="M140,72 L200,72" fill="none" stroke={on('int')} strokeWidth={w('int')} />
        <path d="M140,72 C150,120 175,190 215,212" fill="none" stroke={on('ext')} strokeWidth={w('ext')} />
        <path d="M60,350 C110,350 150,340 175,300 C190,270 200,220 210,175" fill="none" stroke={on('rec')} strokeWidth={w('rec')} />
        <path d="M40,22 C90,18 130,22 160,32" fill="none" stroke={on('glosso')} strokeWidth={w('glosso')} />
        <text x={34} y={20} textAnchor="end" className="fig-note">
          IX
        </text>
        <text x={70} y={58} className="fig-note">
          N. lar. sup.
        </text>
        <text x={70} y={344} className="fig-note">
          N. lar. recurrens
        </text>
        {/* Erklärung */}
        <foreignObject x={420} y={90} width={210} height={260}>
          <div style={{ fontSize: 12, lineHeight: 1.35, color: 'var(--text)' }}>
            <strong>{NERVES[sel].label}</strong>
            <p style={{ margin: '0.35rem 0 0' }}>{NERVES[sel].text}</p>
          </div>
        </foreignObject>
      </svg>
    </Figure>
  )
}
