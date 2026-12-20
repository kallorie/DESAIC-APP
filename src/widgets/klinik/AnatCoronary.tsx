import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { AnatomyLegend, type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/koronarien.webp'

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

/** Lage der Gefäße im Bild (Prozent) und Kürzel auf der Markierung. */
const POS: Record<Vessel, { x: number; y: number; tag: string }> = {
  lm: { x: 63, y: 47, tag: 'HS' },
  lad: { x: 70, y: 74, tag: 'RIVA' },
  cx: { x: 85, y: 53, tag: 'RCX' },
  rca: { x: 22, y: 64, tag: 'RCA' },
}

const STRUCTURES: AnatomyMark[] = [
  { n: 1, x: 40, y: 14, label: 'Aorta ascendens und Aortenbogen' },
  { n: 2, x: 56, y: 33, label: 'Truncus pulmonalis' },
  { n: 3, x: 26, y: 26, label: 'V. cava superior' },
  { n: 4, x: 22, y: 47, label: 'Rechter Vorhof mit Herzohr' },
  { n: 5, x: 45, y: 68, label: 'Rechter Ventrikel' },
  { n: 6, x: 86, y: 76, label: 'Linker Ventrikel' },
]

export default function AnatCoronary(props: FigureProps) {
  const [sel, setSel] = useState<Vessel>('lad')
  const on = (v: Vessel) => sel === v || (sel === 'lm' && (v === 'lad' || v === 'cx'))
  const vessels: AnatomyMark[] = (Object.keys(POS) as Vessel[]).map((v) => ({
    n: POS[v].tag,
    x: POS[v].x,
    y: POS[v].y,
    label: V[v].name,
    active: on(v),
    noLegend: true,
  }))
  return (
    <Figure title="Koronararterien, Versorgungsgebiete und EKG-Ableitungen" interactive {...props}>
      <div className="chips row">
        {(Object.keys(V) as Vessel[]).map((v) => (
          <button key={v} type="button" className={`chip ${sel === v ? 'on' : ''}`} onClick={() => setSel(v)}>
            {V[v].name.split(' (')[0]}
          </button>
        ))}
      </div>
      <AnatomyImage
        src={img}
        alt="Herz von vorn mit rechter Koronararterie, Hauptstamm, R. interventricularis anterior und R. circumflexus"
        width={1123}
        height={1518}
        maxHeight={500}
        marks={[...STRUCTURES, ...vessels]}
        aside={
          <>
            <p style={{ margin: 0 }}>
              <strong>{V[sel].name}</strong>
            </p>
            <p style={{ margin: '0.4rem 0 0' }}>
              <em>Versorgung:</em> {V[sel].area}
            </p>
            <p style={{ margin: '0.4rem 0 0' }}>
              <em>EKG:</em> {V[sel].leads}
            </p>
            <p style={{ margin: '0.4rem 0 0.9rem' }}>{V[sel].extra}</p>
            <AnatomyLegend marks={STRUCTURES} />
          </>
        }
      />
    </Figure>
  )
}
