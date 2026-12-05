import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'phasen',
    front: 'Vier Phasen des Herzzyklus des linken Ventrikels?',
    back: 'Isovolumetrische Kontraktion (alle Klappen zu), Austreibung (Aortenklappe offen), isovolumetrische Relaxation (alle Klappen zu), Füllung (Mitralklappe offen, am Ende Vorhofkontraktion).',
  },
  {
    id: 'vorhofwellen',
    front: 'Wellen und Abfälle der Vorhofdruckkurve: Ursachen?',
    back: 'a: Vorhofkontraktion\nc: Vorwölbung der Segelklappe bei Ventrikelkontraktion\nv: venöser Zustrom bei geschlossener Segelklappe\nx: Abfall zwischen c und v (Zug der Ventrikelkontraktion)\ny: Abfall nach Öffnung der Segelklappe\nSegelklappeninsuffizienz: x-Abfall fehlt, hohe cv-Welle.',
  },
  {
    id: 'vorhofanteil',
    front: 'Wie viel trägt die Vorhofkontraktion zur Ventrikelfüllung bei, und wann ist sie besonders wichtig?',
    back: 'Etwa 20–30 %. Besonders wichtig bei verminderter Ventrikelcompliance (Hypertrophie, Ischämie, Fibrose); der Verlust bei Vorhofflimmern wird dort schlecht toleriert.',
  },
  {
    id: 'druecke',
    front: 'Normale Drücke im Herzen (mmHg)?',
    back: 'Vorhöfe 0–10\nLinker Ventrikel 100–140 / 3–12\nAorta 100–140 / 60–90\nRechter Ventrikel 15–30 / 0–10\nA. pulmonalis 15–30 / 3–12',
  },
  {
    id: 'hzv-formeln',
    front: 'HZV, Herzindex, Auswurffraktion: Formeln und Normwerte?',
    back: 'HZV = SV · HF, ca. 5 l/min\nHerzindex = HZV / Körperoberfläche, 2,5–4,2 l/min/m²\nEF = (EDV − ESV) / EDV, normal 0,67 ± 0,08\nSV ca. 70 ml (EDV ca. 120 ml, ESV ca. 50 ml)',
  },
  {
    id: 'thermodilution',
    front: 'Was erfasst die Thermodilution, und wo liegt ihre Fehlerquelle?',
    back: 'Das Minutenvolumen des rechten Herzens. Bei intrakardialem Shunt falsch niedrige oder falsch hohe Werte. Einflussgrößen: Körpertemperatur, Injektatvolumen, Injektionsgeschwindigkeit, Zeitpunkt im Herzzyklus.',
  },
  {
    id: 'determinanten',
    front: 'Welche Größen bestimmen das Schlagvolumen?',
    back: 'Vorlast, Nachlast, Kontraktilität; zusätzlich Wandbewegungsstörungen und Klappenfehler. Die Frequenz bestimmt gemeinsam mit dem SV das HZV.',
  },
  {
    id: 'frank-starling',
    front: 'Frank-Starling-Mechanismus: Aussage und Grenzen?',
    back: 'Bei konstanter Frequenz und Kontraktilität steigt das Schlagvolumen mit der enddiastolischen Füllung, bis ein Plateau erreicht ist. Bei Überdehnung kann die Kurve abflachen oder fallen (Segelklappeninsuffizienz). Im insuffizienten Ventrikel ist die Kurve flacher.',
  },
  {
    id: 'lvedp-compliance',
    front: 'Wann bildet der LVEDP die Vorlast ab?',
    back: 'Nur bei konstanter Compliance. Bei verminderter Compliance (Hypertrophie, Ischämie, Fibrose, Perikarderkrankung) entspricht derselbe Druck einem geringeren enddiastolischen Volumen.',
  },
  {
    id: 'laplace',
    front: 'Gesetz von Laplace am Ventrikel?',
    back: 'σ = P · r / (2 · h)\nGrößerer Radius: Wandspannung steigt. Dickere Wand: Wandspannung sinkt (konzentrische Hypertrophie). Dilatation belastet das Myokard doppelt, wenn auch der Druck steigt.',
  },
  {
    id: 'widerstaende',
    front: 'SVR und PVR: Formel und Normwerte?',
    back: 'SVR = (MAP − ZVD) / HZV · 80, normal 900–1500 dyn·s·cm⁻⁵\nPVR = (mittlerer PAP − LAP bzw. PAOP) / HZV · 80, normal 50–150 dyn·s·cm⁻⁵\n80 = Umrechnung aus Wood-Einheiten.',
  },
  {
    id: 'klappenfehler',
    front: 'Wie wirken Klappenstenosen und Regurgitation auf das Schlagvolumen?',
    back: 'Stenose einer Segelklappe (Mitral, Trikuspidal): Vorlast ↓.\nStenose einer Taschenklappe (Aorta, Pulmonalis): Nachlast ↑.\nRegurgitation: effektives SV um das Regurgitationsvolumen vermindert, ohne dass sich Vor-, Nachlast oder Kontraktilität ändern müssen.',
  },
  {
    id: 'emax',
    front: 'Welches Maß der Kontraktilität ist lastunabhängig?',
    back: 'Die Steigung der endsystolischen Druck-Volumen-Beziehung (ESPVR), Emax bzw. Ees. EF und dP/dt max hängen von Vor- und Nachlast ab; EF ist bei Mitralinsuffizienz kein Maß der Kontraktilität.',
  },
  {
    id: 'pv-schleife',
    front: 'Wie verändern Vorlast, Nachlast und Kontraktilität die Druck-Volumen-Schleife?',
    back: 'Vorlast ↑: Schleife breiter, endsystolischer Punkt auf derselben ESPVR, SV ↑.\nNachlast ↑: ESV ↑, SV ↓, höherer endsystolischer Druck.\nKontraktilität ↑: steilere ESPVR, ESV ↓, SV ↑.',
  },
  {
    id: 'koronar-perfusion',
    front: 'Koronarer Perfusionsdruck des linken Ventrikels und zeitliche Verteilung der Perfusion?',
    back: 'Perfusionsdruck = diastolischer Aortendruck − LVEDP.\nLinker Ventrikel: fast nur Diastole. Rechter Ventrikel: Systole und Diastole.\nTachykardie verkürzt die Diastole überproportional; das Endokard ist am gefährdetsten.',
  },
  {
    id: 'koronar-regulation',
    front: 'Koronardurchblutung: Menge, Autoregulation, Reserve?',
    back: 'Ruhe ca. 250 ml/min (4–5 % des HZV), unter Belastung bis 20 %.\nAutoregulation zwischen mittleren Perfusionsdrücken von 50 und 120 mmHg.\nKoronarreserve des Gesunden: das 5- bis 6-Fache.',
  },
  {
    id: 'koronar-anatomie',
    front: 'Koronaranatomie: Dominanz und Versorgung der Knoten?',
    back: 'Rechtsversorgungstyp (PDA aus der RCA) in 85 %, Linksversorgungstyp in 15 %.\nSinusknoten: RCA 60 %, sonst LAD. AV-Knoten: RCA 85–90 %, sonst CX.\nPosteriorer Papillarmuskel meist nur aus der PDA, daher besonders ischämieempfindlich.',
  },
  {
    id: 'o2-bilanz',
    front: 'Myokardiale O₂-Bilanz: Bedarfsanteile und Besonderheit der Extraktion?',
    back: 'Bedarf: Druckarbeit 64 %, Volumenarbeit 15 %, Basalbedarf 20 %, elektrische Aktivität 1 %.\nExtraktion bereits in Ruhe 65–70 %, koronarvenöse Sättigung etwa 30 %: Mehrbedarf nur über Mehrdurchblutung.\nHerzfrequenz wirkt auf Angebot und Bedarf.',
  },
]

export default cards
