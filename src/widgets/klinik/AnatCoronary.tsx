import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Koronararterien in der Ansicht von vorn (schematisch) mit Versorgungsgebiet
 * und den EKG-Ableitungen, in denen sich eine Ischämie zeigt.
 */

type Vessel = 'lad' | 'cx' | 'rca' | 'lm'

const V: Record<Vessel, { name: string; area: string; leads: string; extra: string }> = {
  lm: {
    name: 'Hauptstamm (LCA)',
    area: 'Gesamtes Gebiet von RIVA und RCX, beim Linksversorgungstyp fast der ganze linke Ventrikel',
    leads: 'ST-Hebung in aVR, diffuse ST-Senkung',
    extra: 'Hauptstammstenose: hohes Risiko bei Hypotonie oder Tachykardie.',
  },
  lad: {
    name: 'R. interventricularis anterior (RIVA, LAD)',
    area: 'Vorderwand, Spitze, vordere zwei Drittel des Septums, linker Tawara-Schenkel',
    leads: 'V1–V4 (anteroseptal), mit Diagonalästen auch I, aVL, V5–V6',
    extra: 'Größtes Versorgungsgebiet; proximaler Verschluss führt oft zum kardiogenen Schock.',
  },
  cx: {
    name: 'R. circumflexus (RCX)',
    area: 'Seitenwand und, beim Linksversorgungstyp, Hinterwand',
    leads: 'I, aVL, V5–V6; posterior: ST-Senkung V1–V3',
    extra: 'Im EKG am häufigsten stumm.',
  },
  rca: {
    name: 'A. coronaria dextra (RCA)',
    area: 'Rechter Ventrikel, Hinterwand (Rechtsversorgung, etwa 80 %), Sinusknoten (etwa 60 %), AV-Knoten (etwa 85 %)',
    leads: 'II, III, aVF; rechtsventrikulär V4R',
    extra: 'Hinterwandinfarkt mit Bradykardie und AV-Block, rechtsventrikulärer Infarkt mit Vorlastabhängigkeit.',
  },
}

export default function AnatCoronary(props: FigureProps) {
  const [sel, setSel] = useState<Vessel>('lad')
  const stroke = (v: Vessel) => (sel === v || (sel === 'lm' && (v === 'lad' || v === 'cx')) ? 'var(--fig-art)' : 'var(--fig-line)')
  const sw = (v: Vessel) => (sel === v || (sel === 'lm' && (v === 'lad' || v === 'cx')) ? 4 : 2)
  return (
    <Figure title="Koronararterien, Versorgungsgebiete und EKG-Ableitungen" interactive {...props}>
      <div className="chips row">
        {(Object.keys(V) as Vessel[]).map((v) => (
          <button key={v} type="button" className={`chip ${sel === v ? 'on' : ''}`} onClick={() => setSel(v)}>
            {V[v].name.split(' (')[0]}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 640 330" className="chart" role="img" aria-label="Schema der Koronararterien">
        {/* Herzsilhouette */}
        <path d="M150,60 C80,70 60,170 110,240 C150,295 220,315 270,300 C330,280 350,200 330,130 C315,80 270,50 220,55 C195,58 170,55 150,60 Z" fill="var(--fig-muscle)" stroke="var(--fig-line)" />
        {/* Aorta */}
        <path d="M200,60 C200,30 230,10 270,14" fill="none" stroke="var(--fig-line)" strokeWidth={14} strokeLinecap="round" opacity={0.35} />
        <text x={280} y={20} className="fig-note">
          Aorta
        </text>
        {/* Sulcus interventricularis anterior */}
        <path d="M230,95 C230,160 215,230 200,300" fill="none" stroke="var(--fig-line)" strokeDasharray="3 4" strokeWidth={0.8} />
        {/* Hauptstamm */}
        <path d="M214,72 L238,92" fill="none" stroke={stroke('lm')} strokeWidth={sel === 'lm' ? 4 : 2} />
        {/* RIVA */}
        <path d="M238,92 C236,160 220,230 202,298" fill="none" stroke={stroke('lad')} strokeWidth={sw('lad')} />
        <path d="M232,150 C260,165 285,180 300,200" fill="none" stroke={stroke('lad')} strokeWidth={sw('lad') - 0.6} />
        {/* RCX */}
        <path d="M238,92 C275,90 310,105 332,140 C340,165 335,190 325,210" fill="none" stroke={stroke('cx')} strokeWidth={sw('cx')} />
        {/* RCA */}
        <path d="M190,74 C150,80 110,120 100,180 C100,220 120,260 160,285 C175,292 190,296 200,298" fill="none" stroke={stroke('rca')} strokeWidth={sw('rca')} />
        <text x={70} y={150} textAnchor="end" className="fig-label">
          RCA
        </text>
        <text x={246} y={210} className="fig-label">
          RIVA
        </text>
        <text x={340} y={120} className="fig-label">
          RCX
        </text>
        <text x={248} y={80} className="fig-note">
          Hauptstamm
        </text>
        <foreignObject x={390} y={20} width={240} height={300}>
          <div style={{ fontSize: 12, lineHeight: 1.35, color: 'var(--text)' }}>
            <strong>{V[sel].name}</strong>
            <p style={{ margin: '0.4rem 0 0' }}>
              <em>Versorgung:</em> {V[sel].area}
            </p>
            <p style={{ margin: '0.4rem 0 0' }}>
              <em>EKG:</em> {V[sel].leads}
            </p>
            <p style={{ margin: '0.4rem 0 0' }}>{V[sel].extra}</p>
          </div>
        </foreignObject>
      </svg>
    </Figure>
  )
}
