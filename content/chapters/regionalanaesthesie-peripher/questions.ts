import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'prp-mtf-1',
    type: 'mtf',
    stem: 'Zu Ultraschall und Nervenstimulation bei peripheren Blockaden:',
    items: [
      {
        text: 'Bei der In-plane-Technik ist die Nadel einschließlich Spitze in der Schallebene sichtbar.',
        correct: true,
        explanation: 'Die Nadel verläuft entlang der Längsachse des Schallkopfs.',
      },
      {
        text: 'Bei der Out-of-plane-Technik ist der helle Punkt im Bild immer die Nadelspitze.',
        correct: false,
        explanation: 'Der Punkt kann auch der Schaft sein; Testinjektionen zeigen die Lage der Spitze.',
      },
      {
        text: 'Eine motorische Antwort unter 0,2 mA spricht für eine mögliche intraneurale Lage.',
        correct: true,
        explanation: 'Die Nadel wird dann zurückgezogen.',
      },
      {
        text: 'Fehlt bei 0,5 mA eine motorische Antwort, ist ein Nervenkontakt ausgeschlossen.',
        correct: false,
        explanation: 'Die Sensitivität der Stimulation für eine intraneurale Lage ist gering.',
      },
      {
        text: 'Ein Öffnungsdruck über etwa 100 kPa (15 psi) weist auf eine intrafaszikuläre Lage hin.',
        correct: true,
        explanation: 'Hoher Injektionsdruck ist mit Nadel-Nerv-Kontakt verbunden.',
      },
    ],
  },
  {
    id: 'prp-mtf-2',
    type: 'mtf',
    stem: 'Zur Anatomie des Plexus brachialis:',
    items: [
      {
        text: 'Der Plexus entsteht aus den ventralen Ästen C5 bis Th1.',
        correct: true,
        explanation: 'Gelegentlich mit Beiträgen von C4 oder Th2.',
      },
      {
        text: 'Der Truncus inferior entsteht aus C7.',
        correct: false,
        explanation: 'Er entsteht aus C8 und Th1; C7 bildet den Truncus medius.',
      },
      {
        text: 'Der N. radialis entstammt dem Fasciculus posterior.',
        correct: true,
        explanation: 'Ebenso der N. axillaris.',
      },
      {
        text: 'Der N. musculocutaneus entstammt dem Fasciculus medialis.',
        correct: false,
        explanation: 'Er entstammt dem Fasciculus lateralis.',
      },
      {
        text: 'Die Fasciculi sind nach ihrer Lage zur A. axillaris benannt.',
        correct: true,
        explanation: 'Lateral, posterior und medial.',
      },
    ],
  },
  {
    id: 'prp-mtf-3',
    type: 'mtf',
    stem: 'Zur interskalenären Blockade:',
    items: [
      {
        text: 'Sie ist das Standardverfahren für Eingriffe an der Schulter.',
        correct: true,
        explanation: 'Sie erfasst die Wurzeln C5 bis C7.',
      },
      {
        text: 'Das Versorgungsgebiet des N. ulnaris wird zuverlässig blockiert.',
        correct: false,
        explanation: 'C8 und Th1 werden häufig ausgespart.',
      },
      {
        text: 'Mit klassischen Volumina tritt nahezu regelhaft eine ipsilaterale Phrenikusparese auf.',
        correct: true,
        explanation: 'Kleinere Volumina vermindern die Häufigkeit, verhindern sie aber nicht.',
      },
      {
        text: 'Ein Horner-Syndrom ist ein typischer Begleiteffekt.',
        correct: true,
        explanation: 'Durch Ausbreitung auf das Ganglion stellatum.',
      },
      {
        text: 'Eine kontralaterale Phrenikusparese ist keine Kontraindikation.',
        correct: false,
        explanation: 'Eine beidseitige Zwerchfellparese wäre lebensbedrohlich.',
      },
    ],
  },
  {
    id: 'prp-mtf-4',
    type: 'mtf',
    stem: 'Zu Blockaden des Plexus brachialis distal der Skalenuslücke:',
    items: [
      {
        text: 'Die supraklavikuläre Blockade erfasst bei kleinem Volumen meist den ganzen Arm.',
        correct: true,
        explanation: 'Der Plexus ist dort am kompaktesten.',
      },
      {
        text: 'Beim supraklavikulären Zugang besteht ein Pneumothoraxrisiko.',
        correct: true,
        explanation: 'Die Pleura liegt unmittelbar unter der ersten Rippe.',
      },
      {
        text: 'Der infraklavikuläre Zugang erfasst die Fasciculi um die A. axillaris.',
        correct: true,
        explanation: 'Die Injektion erfolgt meist dorsal der Arterie.',
      },
      {
        text: 'Beim axillären Zugang wird der N. musculocutaneus mit den übrigen Nerven um die Arterie zuverlässig erfasst.',
        correct: false,
        explanation: 'Er verlässt die Gefäß-Nerven-Scheide früh und braucht eine eigene Injektion.',
      },
      {
        text: 'Für die Oberarmblutsperre wird der N. intercostobrachialis subkutan infiltriert.',
        correct: true,
        explanation: 'Er stammt aus Th2 und gehört nicht zum Plexus brachialis.',
      },
    ],
  },
  {
    id: 'prp-mtf-5',
    type: 'mtf',
    stem: 'Zu Blockaden der unteren Extremität:',
    items: [
      {
        text: 'Der N. femoralis liegt in der Leiste lateral der A. femoralis.',
        correct: true,
        explanation: 'Von medial nach lateral: Vene, Arterie, Nerv.',
      },
      {
        text: 'Die Femoralisblockade verursacht eine Quadrizepsschwäche mit Sturzgefahr.',
        correct: true,
        explanation: 'Die Mobilisation wird begleitet.',
      },
      {
        text: 'Der Adduktorenkanalblock schont die Quadrizepskraft weitgehend.',
        correct: true,
        explanation: 'Er erfasst vor allem den N. saphenus und Äste zum Knie.',
      },
      {
        text: 'Der N. ischiadicus teilt sich meist in Höhe der Kniekehlenfalte.',
        correct: false,
        explanation: 'Die Teilung liegt meist 5–10 cm oberhalb der Kniekehle.',
      },
      {
        text: 'Beim Fußblock werden alle fünf Nerven subkutan erreicht.',
        correct: false,
        explanation: 'N. tibialis und N. peroneus profundus liegen tief.',
      },
    ],
  },
  {
    id: 'prp-mtf-6',
    type: 'mtf',
    stem: 'Zu Faszienebenenblockaden des Rumpfs:',
    items: [
      {
        text: 'Beim TAP-Block liegt das Lokalanästhetikum zwischen M. obliquus internus und M. transversus abdominis.',
        correct: true,
        explanation: 'Dort verlaufen die ventralen Äste der Segmentnerven.',
      },
      {
        text: 'Der TAP-Block behandelt auch den viszeralen Schmerz.',
        correct: false,
        explanation: 'Er wirkt nur auf die Bauchwand.',
      },
      {
        text: 'Der Rektusscheidenblock wird bei medianer Laparotomie beidseits angelegt.',
        correct: true,
        explanation: 'Jede Seite wird getrennt versorgt.',
      },
      {
        text: 'Beim ESP-Block wird unter dem M. erector spinae auf den Querfortsatz injiziert.',
        correct: true,
        explanation: 'Die Ausbreitung ist variabel.',
      },
      {
        text: 'Die Wirkung von Faszienebenenblockaden hängt kaum vom Volumen ab.',
        correct: false,
        explanation: 'Die Wirkung beruht auf der Ausbreitung und damit wesentlich auf dem Volumen.',
      },
    ],
  },
  {
    id: 'prp-mtf-7',
    type: 'mtf',
    stem: 'Zu Komplikationen peripherer Blockaden:',
    items: [
      {
        text: 'Vorübergehende Parästhesien sind in den ersten Tagen häufig.',
        correct: true,
        explanation: 'Sie bilden sich fast immer zurück.',
      },
      {
        text: 'Bleibende Nervenschäden sind in etwa jedem hundertsten Fall zu erwarten.',
        correct: false,
        explanation: 'Sie sind selten, etwa 2–4 von 10 000.',
      },
      {
        text: 'Ein neues postoperatives Defizit wird ausschließlich der Blockade zugeschrieben.',
        correct: false,
        explanation: 'Chirurgie, Blutsperre und Lagerung kommen ebenso in Betracht.',
      },
      {
        text: 'Die Plasmaspiegel nach Faszienebenen- und Interkostalblockaden sind vergleichsweise hoch.',
        correct: true,
        explanation: 'Wegen der großen resorbierenden Fläche und guten Durchblutung.',
      },
      {
        text: 'Bei LAST wird Lipidemulsion 20 % initial mit 1,5 ml/kg gegeben.',
        correct: true,
        explanation: 'Danach 0,25 ml/kg/min.',
      },
    ],
  },
  {
    id: 'prp-sba-1',
    type: 'sba',
    stem: 'Eine Patientin mit schwerer COPD soll eine arthroskopische Schulteroperation erhalten. Welches Verfahren der Regionalanästhesie ist am wenigsten geeignet?',
    options: [
      'Interskalenäre Blockade mit 20 ml',
      'Blockade von N. suprascapularis und N. axillaris',
      'Infiltration durch den Operateur',
      'Systemische multimodale Analgesie',
      'Blockade des Truncus superior mit kleinem Volumen',
    ],
    answer: 0,
    explanation:
      'Die interskalenäre Blockade mit klassischem Volumen führt nahezu regelhaft zur Phrenikusparese und kann bei schwerer Lungenerkrankung eine respiratorische Insuffizienz auslösen.',
  },
  {
    id: 'prp-sba-2',
    type: 'sba',
    stem: 'Nach axillärer Plexusblockade besteht ein Sensibilitätsausfall an Hand und Unterarm, jedoch nicht an der radialen Unterarmseite. Welcher Nerv wurde am ehesten nicht erfasst?',
    options: ['N. ulnaris', 'N. medianus', 'N. musculocutaneus', 'N. axillaris', 'N. intercostobrachialis'],
    answer: 2,
    explanation:
      'Der N. cutaneus antebrachii lateralis als Endast des N. musculocutaneus versorgt die radiale Unterarmseite; der Nerv liegt beim axillären Zugang außerhalb der Gefäß-Nerven-Scheide.',
  },
  {
    id: 'prp-sba-3',
    type: 'sba',
    stem: 'Ein Patient unter therapeutischer Antikoagulation mit einem direkten oralen Antikoagulans benötigt eine Analgesie. Welche Blockade ist nach ESAIC/ESRA 2022 wie ein rückenmarknahes Verfahren zu behandeln?',
    options: ['Axilläre Plexusblockade', 'Femoralisblockade', 'Poplitealer Ischiadicusblock', 'Paravertebralblock', 'Fußblock'],
    answer: 3,
    explanation:
      'Tiefe, nicht komprimierbare Blockaden wie der Paravertebralblock unterliegen denselben Zeitintervallen wie rückenmarknahe Verfahren.',
  },
  {
    id: 'an-mtf-plexus',
    type: 'mtf',
    stem: 'Zum Plexus brachialis:',
    items: [
      { text: 'Er entsteht aus den Wurzeln C5 bis Th1.', correct: true, explanation: 'Rami anteriores C5–Th1, gelegentlich mit Beiträgen aus C4 oder Th2.' },
      { text: 'Die Faszikel sind nach ihrer Lage zur A. axillaris benannt.', correct: true, explanation: 'Lateral, medial und posterior.' },
      { text: 'Der N. radialis entstammt dem medialen Faszikel.', correct: false, explanation: 'Er entstammt dem hinteren Faszikel, ebenso der N. axillaris.' },
      { text: 'Der interskalenäre Block erfasst den N. ulnaris zuverlässig.', correct: false, explanation: 'C8 und Th1 werden oft ausgespart.' },
      { text: 'Die Wurzeln treten zwischen M. scalenus anterior und medius aus.', correct: true, explanation: 'In der Skalenuslücke, wo der Interskalenusblock gesetzt wird.' },
    ],
  },
  {
    id: 'an-mtf-dermatome',
    type: 'mtf',
    stem: 'Zuordnung von Dermatomen und Landmarken:',
    items: [
      { text: 'Th4 entspricht der Mamillenhöhe.', correct: true, explanation: 'Zielhöhe der Spinalanästhesie zur Sectio caesarea.' },
      { text: 'Th10 entspricht der Höhe des Processus xiphoideus.', correct: false, explanation: 'Th10 ist der Nabel; Xiphoid entspricht Th6.' },
      { text: 'L1 entspricht der Leiste.', correct: true, explanation: 'Leistenband und Leistenhernie.' },
      { text: 'S1 versorgt den lateralen Fußrand.', correct: true, explanation: 'Lateraler Fußrand und Ferse.' },
      { text: 'C4 versorgt die Daumenkuppe.', correct: false, explanation: 'Der Daumen gehört zu C6; C4 versorgt die Schulterhöhe.' },
    ],
  },
  {
    id: 'an-sba-horner',
    type: 'sba',
    stem: 'Nach einem Interskalenusblock zeigt die Patientin Miosis und Ptosis auf der blockierten Seite. Was ist die Ursache?',
    options: [
      'Intrathekale Ausbreitung',
      'Blockade des N. phrenicus',
      'Mitbetäubung des zervikalen Sympathikus mit Ganglion stellatum',
      'Blockade des N. laryngeus recurrens',
      'Intravasale Injektion in die A. vertebralis',
    ],
    answer: 2,
    explanation:
      'Ausbreitung zum zervikalen Grenzstrang erzeugt ein Horner-Syndrom; es ist harmlos und klingt mit dem Block ab. Phrenicus- und Recurrensbeteiligung zeigen sich als Zwerchfellhochstand bzw. Heiserkeit.',
  },
  {
    id: 'rp-mtf-hals',
    type: 'mtf',
    stem: 'Zur Blockade des Plexus cervicalis:',
    items: [
      {
        text: 'Die sensiblen Äste treten am Hinterrand des M. sternocleidomastoideus aus.',
        correct: true,
        explanation: 'Am Punctum nervosum, auf halber Höhe zwischen Mastoid und Klavikula; es ist der Orientierungspunkt aller drei Tiefen.',
      },
      {
        text: 'Der tiefe Block ist für die Karotisendarteriektomie dem oberflächlichen überlegen.',
        correct: false,
        explanation: 'Studien zeigen keinen Vorteil; oberflächlicher und intermediärer Block sind Standard.',
      },
      {
        text: 'Der tiefe Block blockiert häufig den N. phrenicus.',
        correct: true,
        explanation: 'Er aus C3 bis C5 liegt unmittelbar neben dem Injektionsort; die Parese tritt fast regelhaft auf.',
      },
      {
        text: 'Eine Injektion in die A. vertebralis führt erst nach Minuten zu Symptomen.',
        correct: false,
        explanation: 'Schon kleinste Mengen erreichen sofort das Gehirn und lösen unmittelbar einen Krampfanfall aus.',
      },
      {
        text: 'Die Karotisgabel muss vom Operateur zusätzlich infiltriert werden.',
        correct: true,
        explanation: 'Ihre Innervation über den N. glossopharyngeus wird von der Plexusblockade nicht erfasst.',
      },
    ],
  },
  {
    id: 'rp-sba-skalp',
    type: 'sba',
    stem: 'Welche Nervenkombination beschreibt den Skalpblock für eine Wachkraniotomie?',
    options: [
      'N. supraorbitalis, N. infraorbitalis, N. mentalis beidseits.',
      'N. supraorbitalis, N. supratrochlearis, N. zygomaticotemporalis, N. auriculotemporalis, N. occipitalis major und minor beidseits.',
      'Plexus cervicalis superficialis beidseits.',
      'N. trigeminus im Ganglion Gasseri beidseits.',
      'N. facialis und N. auricularis magnus beidseits.',
    ],
    answer: 1,
    explanation:
      'Der Skalpblock umfasst sechs Nerven je Seite aus allen drei Trigeminusästen sowie aus C2. Infraorbitalis und Mentalis versorgen das Gesicht, nicht die Kopfhaut.',
  },
  {
    id: 'rp-mtf-unvollstaendig',
    type: 'mtf',
    stem: 'Zur unvollständigen peripheren Blockade:',
    items: [
      {
        text: 'Die Kältetestung allein belegt die Schnittfähigkeit.',
        correct: false,
        explanation: 'Sympathikus und Temperaturempfinden fallen vor Berührung und Motorik aus; geprüft wird zusätzlich spitz-stumpf und die Motorik.',
      },
      {
        text: 'Nach axillärer Blockade bleibt häufig das Gebiet des N. musculocutaneus ausgespart.',
        correct: true,
        explanation: 'Er verlässt die Gefäß-Nerven-Scheide früh und wird im M. coracobrachialis gezielt ergänzt.',
      },
      {
        text: 'Bei der Kern-Mantel-Anordnung werden die inneren Faszikel zuerst blockiert.',
        correct: false,
        explanation: 'Das Lokalanästhetikum diffundiert von außen nach innen; die Mantelfasern fallen zuerst aus.',
      },
      {
        text: 'Eine Nachinjektion zählt zur selben Höchstdosis wie die erste Gabe.',
        correct: true,
        explanation: 'Die Grenzdosis gilt für die Summe aller Depots; sonst droht eine systemische Toxizität.',
      },
      {
        text: 'Vor Ablauf der Anschlagzeit wird nachinjiziert, um Zeit zu sparen.',
        correct: false,
        explanation: 'Ropivacain braucht 20 bis 30 Minuten; eine frühe Nachinjektion erhöht nur die Dosis.',
      },
    ],
  },
  {
    id: 'rp-sba-rescue',
    type: 'sba',
    stem: 'Dreißig Minuten nach einem poplitealen Ischiadicusblock mit halber Höchstdosis ist die mediale Unterschenkelseite noch empfindlich, alles andere blockiert. Was tun Sie?',
    options: [
      'Weitere 20 ml an dieselbe Stelle nachinjizieren.',
      'Den N. saphenus am Adduktorenkanal gezielt mit kleinem Volumen blockieren.',
      'Auf Allgemeinanästhesie wechseln.',
      'Weitere 20 Minuten abwarten und dann erneut prüfen.',
      'Eine Spinalanästhesie anschließen.',
    ],
    answer: 1,
    explanation:
      'Die mediale Unterschenkelseite wird vom N. saphenus aus dem N. femoralis versorgt und ist nach poplitealem Block regelhaft ausgespart. Fehlt nur ein bekanntes Gebiet, wird dieser Nerv gezielt ergänzt; die Restdosis lässt das zu.',
  },
]

export default questions
