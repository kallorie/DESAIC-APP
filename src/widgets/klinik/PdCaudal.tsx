import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { AnatomyLegend, type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/kreuzbein-kaudal.webp'

/**
 * Kaudalanästhesie: Sagittalschnitt von Lendenwirbelsäule und Kreuzbein mit
 * Hiatus sacralis, Lig. sacrococcygeum und Ende des Duralsacks, daneben die
 * Volumenregel nach Armitage für Ropivacain 0,2 %.
 */

const MARKS: AnatomyMark[] = [
  { n: 1, x: 46, y: 43, label: 'Ende des Duralsacks: Neugeborenes S3–S4, Erwachsener S1–S2' },
  { n: 2, x: 53, y: 55, label: 'Sakralkanal (Periduralraum) mit Cauda equina' },
  { n: 3, x: 64, y: 63, label: 'Hiatus sacralis zwischen den Cornua sacralia, gedeckt vom Lig. sacrococcygeum' },
  { n: 4, x: 78, y: 77, label: 'Punktion: zunächst steil, nach dem Widerstandsverlust flacher, nicht weit vorschieben' },
  { n: 5, x: 41, y: 90, label: 'Steißbein' },
]

export default function PdCaudal(props: FigureProps) {
  return (
    <Figure title="Anatomie und Dosierung der Kaudalanästhesie" {...props}>
      <AnatomyImage
        src={img}
        alt="Sagittalschnitt durch Lendenwirbelsäule und Kreuzbein mit Kanüle im Hiatus sacralis"
        width={1216}
        height={1564}
        maxHeight={480}
        marks={MARKS}
        aside={
          <>
            <AnatomyLegend marks={MARKS} />
            <div style={{ marginTop: '1rem', padding: '0.7rem 0.8rem', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--surface-2)' }}>
              <strong>Volumen nach Armitage</strong>
              <div>0,5 ml/kg: sakral (Zirkumzision, Hypospadie)</div>
              <div>1,0 ml/kg: lumbal (Leiste, Orchidopexie)</div>
              <div>1,25 ml/kg: unterer Thorax (Nabel)</div>
            </div>
          </>
        }
      />
    </Figure>
  )
}
