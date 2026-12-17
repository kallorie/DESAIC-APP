import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'endo-mtf-1',
    type: 'mtf',
    stem: 'Zur Hormonregulation und Rückkopplung:',
    items: [
      {
        text: 'Steroidhormone wirken über intrazelluläre Rezeptoren und verändern die Gentranskription.',
        correct: true,
        explanation: 'Deshalb setzt ihre Wirkung über Stunden ein und hält lange an, anders als die Sekundenwirkung der Peptidhormone.',
      },
      {
        text: 'Bei einer primären Schilddrüsenunterfunktion sind T4 und TSH beide niedrig.',
        correct: false,
        explanation: 'Bei primärer Störung bewegen sich beide gegenläufig: T4 niedrig, TSH kompensatorisch hoch. Beide niedrig spricht für eine hypophysäre, sekundäre Ursache.',
      },
      {
        text: 'Eine längere Glukokortikoidtherapie unterdrückt die eigene Nebennierenrinde.',
        correct: true,
        explanation: 'Der hohe exogene Spiegel hemmt die CRH-ACTH-Achse; die Rinde atrophiert und kann die Stressantwort nicht mehr aufbringen.',
      },
      {
        text: 'Peptidhormone sind lipophil und durchdringen die Zellmembran frei.',
        correct: false,
        explanation: 'Peptidhormone sind hydrophil und binden an Membranrezeptoren. Lipophil sind die Steroid- und Schilddrüsenhormone.',
      },
      {
        text: 'Die negative Rückkopplung hält den Hormonspiegel konstant.',
        correct: true,
        explanation: 'Das periphere Zielhormon hemmt die beiden oberen Ebenen und stabilisiert so seinen eigenen Spiegel.',
      },
    ],
  },
  {
    id: 'endo-mtf-2',
    type: 'mtf',
    stem: 'Zur Hypophyse:',
    items: [
      {
        text: 'Der Hypophysenvorderlappen bildet ACTH, TSH, LH, FSH, Wachstumshormon und Prolaktin.',
        correct: true,
        explanation: 'Er ist drüsiges Gewebe und wird über ein Pfortadersystem durch hypothalamische Releasing-Hormone gesteuert.',
      },
      {
        text: 'Der Hinterlappen bildet ADH und Oxytocin selbst.',
        correct: false,
        explanation: 'Beide werden im Hypothalamus gebildet und nur im Hinterlappen gespeichert und freigesetzt.',
      },
      {
        text: 'Prolaktin steht überwiegend unter hemmender Kontrolle durch Dopamin.',
        correct: true,
        explanation: 'Deshalb steigt Prolaktin bei einer Stielkompression oder unter Dopaminantagonisten an.',
      },
      {
        text: 'Eine Schädigung des Hypophysenstiels kann einen zentralen Diabetes insipidus auslösen.',
        correct: true,
        explanation: 'Der Transport des hypothalamisch gebildeten ADH wird unterbrochen; es resultiert eine Polyurie mit Hypernatriämie.',
      },
      {
        text: 'Das posteriore Hormon Oxytocin reguliert den Wasserhaushalt.',
        correct: false,
        explanation: 'Oxytocin steuert Wehen und Milchauswurf. Den Wasserhaushalt reguliert das ADH.',
      },
    ],
  },
  {
    id: 'endo-mtf-3',
    type: 'mtf',
    stem: 'Zur Schilddrüse:',
    items: [
      {
        text: 'Der größere Teil des wirksamen T3 entsteht peripher aus T4.',
        correct: true,
        explanation: 'Etwa 80 % des T3 werden durch Dejodierung in den Zielgeweben gebildet; die Drüse gibt überwiegend das Prohormon T4 ab.',
      },
      {
        text: 'Das TSH reagiert linear auf Änderungen des freien T4.',
        correct: false,
        explanation: 'Die Rückkopplung ist logarithmisch gegenläufig: Ein kleiner T4-Abfall hebt das TSH stark an, was es zum empfindlichen Suchtest macht.',
      },
      {
        text: 'Die Hyperthyreose geht mit Tachykardie und Wärmeintoleranz einher.',
        correct: true,
        explanation: 'Die Schilddrüsenhormone steigern den Grundumsatz und sensibilisieren das Herz für Katecholamine.',
      },
      {
        text: 'Elektive Eingriffe sollten in hyperthyreoter Lage erfolgen.',
        correct: false,
        explanation: 'Angestrebt wird eine Euthyreose. Eine unbehandelte Hyperthyreose kann perioperativ in eine thyreotoxische Krise übergehen.',
      },
      {
        text: 'Das Myxödemkoma ist die entgleiste Hypothyreose mit Hypothermie und Hypoventilation.',
        correct: true,
        explanation: 'Es wird mit Levothyroxin, Hydrokortison und Wärmezufuhr behandelt und hat eine hohe Letalität.',
      },
    ],
  },
  {
    id: 'endo-mtf-4',
    type: 'mtf',
    stem: 'Zu Kortisol und der Nebennierenrinde:',
    items: [
      {
        text: 'Kortisol zeigt einen Tagesrhythmus mit einem Gipfel am frühen Morgen.',
        correct: true,
        explanation: 'Das Tief liegt am Abend; der Rhythmus wird durch operativen Stress durchbrochen.',
      },
      {
        text: 'Dexamethason hat eine starke mineralokortikoide Wirkung.',
        correct: false,
        explanation: 'Dexamethason hat keine mineralokortikoide Wirkung; es wirkt rein glukokortikoid, stark und lang.',
      },
      {
        text: 'Zwanzig Milligramm Hydrokortison entsprechen etwa fünf Milligramm Prednisolon.',
        correct: true,
        explanation: 'Prednisolon ist glukokortikoid etwa viermal potenter als Hydrokortison.',
      },
      {
        text: 'Die Addison-Krise geht mit Hypernatriämie und Hypokaliämie einher.',
        correct: false,
        explanation: 'Der Aldosteronmangel führt zu Hyponatriämie und Hyperkaliämie, begleitet von therapierefraktärer Hypotonie.',
      },
      {
        text: 'Etomidat kann die Kortisolsynthese vorübergehend hemmen.',
        correct: true,
        explanation: 'Es hemmt die 11-β-Hydroxylase; bei kritisch Kranken wird es deshalb zurückhaltend eingesetzt.',
      },
    ],
  },
  {
    id: 'endo-mtf-5',
    type: 'mtf',
    stem: 'Zum Phäochromozytom und zum Katecholaminstoffwechsel:',
    items: [
      {
        text: 'Das Nebennierenmark ist die wichtigste Adrenalinquelle des Körpers.',
        correct: true,
        explanation: 'Das Enzym PNMT, das Noradrenalin zu Adrenalin methyliert, kommt praktisch nur im Mark vor.',
      },
      {
        text: 'Die Diagnose des Phäochromozytoms erfolgt über die Metanephrine.',
        correct: true,
        explanation: 'Die Metanephrine in Plasma oder Urin sind der empfindlichste Test, weil sie kontinuierlich gebildet werden.',
      },
      {
        text: 'Die perioperative Vorbereitung beginnt mit einer Betablockade.',
        correct: false,
        explanation: 'Zuerst wird α-blockiert. Eine alleinige Betablockade lässt die α-vermittelte Vasokonstriktion ungebremst und kann eine Krise auslösen.',
      },
      {
        text: 'Nach dem Abklemmen der Tumorvene droht ein Blutdruckabfall.',
        correct: true,
        explanation: 'Der Katecholaminspiegel fällt schlagartig; eine ausreichende präoperative Volumenauffüllung mildert die Hypotonie.',
      },
      {
        text: 'Die Tyrosinhydroxylase ist das geschwindigkeitsbestimmende Enzym der Synthese.',
        correct: true,
        explanation: 'Sie katalysiert den ersten Schritt von Tyrosin zu L-DOPA.',
      },
    ],
  },
  {
    id: 'endo-mtf-6',
    type: 'mtf',
    stem: 'Zur Glukose- und Wasserregulation:',
    items: [
      {
        text: 'Insulin ist das einzige blutzuckersenkende Hormon.',
        correct: true,
        explanation: 'Ihm stehen mit Glukagon, Kortisol, Adrenalin und Wachstumshormon mehrere steigernde gegenüber.',
      },
      {
        text: 'Das hyperosmolare Syndrom zeigt eine stärkere Ketose als die Ketoazidose.',
        correct: false,
        explanation: 'Beim HHS ist die Ketose gering, dafür die Hyperglykämie extrem und die Osmolalität sehr hoch. Die starke Ketose kennzeichnet die DKA.',
      },
      {
        text: 'Bei der Therapie der Ketoazidose muss früh Kalium substituiert werden.',
        correct: true,
        explanation: 'Insulin treibt Kalium in die Zelle; trotz anfangs normalem Serumkalium besteht ein Gesamtdefizit.',
      },
      {
        text: 'Beim SIADH ist der Urin verdünnt.',
        correct: false,
        explanation: 'Beim SIADH ist der Urin konzentriert, weil zu viel ADH wirkt. Verdünnt ist er beim Diabetes insipidus.',
      },
      {
        text: 'Eine chronische Hyponatriämie wird langsam korrigiert.',
        correct: true,
        explanation: 'Eine zu rasche Anhebung über etwa 8 bis 10 mmol/l je Tag kann eine osmotische Demyelinisierung auslösen.',
      },
    ],
  },
  {
    id: 'endo-sba-1',
    type: 'sba',
    stem: 'Welches Vorgehen ist bei der Vorbereitung eines Phäochromozytoms korrekt?',
    options: [
      'zuerst Betablockade, dann Alphablockade',
      'zuerst Alphablockade, dann bei Bedarf Betablockade',
      'nur Betablockade',
      'nur Kalziumantagonist ohne Volumenauffüllung',
      'keine Vorbereitung, da intraoperativ steuerbar',
    ],
    answer: 1,
    explanation:
      'Die α-Blockade (z. B. Phenoxybenzamin) mit Volumenauffüllung steht am Anfang. Eine Betablockade davor hebt die β-vermittelte Vasodilatation auf und lässt die α-Vasokonstriktion ungebremst, was eine hypertensive Krise auslösen kann.',
  },
  {
    id: 'endo-sba-2',
    type: 'sba',
    stem: 'Welches Steroid hat keine mineralokortikoide Wirkung und die längste Wirkdauer?',
    options: ['Hydrokortison', 'Prednisolon', 'Methylprednisolon', 'Dexamethason', 'Fludrokortison'],
    answer: 3,
    explanation:
      'Dexamethason wirkt rein glukokortikoid, etwa 25-mal stärker als Hydrokortison, ohne mineralokortikoiden Effekt und mit der längsten Wirkdauer von 36 bis 72 Stunden. Deshalb dient es als Antiemetikum und Antiödemmittel.',
  },
  {
    id: 'endo-sba-3',
    type: 'sba',
    stem: 'Ein Patient hat ein Serumnatrium von 122 mmol/l, konzentrierten Urin und ein normales Volumen. Welche Störung liegt am ehesten vor?',
    options: ['Diabetes insipidus', 'SIADH', 'Addison-Krise', 'hyperosmolares Syndrom', 'Diabetes mellitus Typ 1'],
    answer: 1,
    explanation:
      'Hyponatriämie bei konzentriertem Urin und normalem Volumen ist typisch für das SIADH, eine unangemessen hohe ADH-Wirkung mit Wasserretention. Die Therapie ist eine Flüssigkeitsrestriktion.',
  },
  {
    id: 'endo-mtf-7',
    type: 'mtf',
    stem: 'Zur Therapie der diabetischen Ketoazidose:',
    items: [
      {
        text: 'Bei einem Serumkalium unter 3,3 mmol/l wird die Insulingabe zurückgestellt.',
        correct: true,
        explanation: 'Insulin treibt Kalium in die Zelle; es droht eine bedrohliche Hypokaliämie.',
      },
      {
        text: 'Die Insulininfusion wird beendet, sobald der Blutzucker normal ist.',
        correct: false,
        explanation: 'Ziel ist das Ende der Ketogenese; unter 14 mmol/l wird Glukose 10 % zugesetzt und das Insulin fortgeführt.',
      },
      {
        text: 'Das Flüssigkeitsdefizit beträgt typischerweise 5–7 Liter.',
        correct: true,
        explanation: 'Etwa 100 ml/kg; allein die Rehydratation senkt den Blutzucker deutlich.',
      },
      {
        text: 'Bikarbonat wird routinemäßig gegeben, um die Azidose rasch auszugleichen.',
        correct: false,
        explanation: 'Allenfalls bei einem pH unter 6,9; es verschlechtert die intrazelluläre Azidose und senkt das Kalium weiter.',
      },
      {
        text: 'Ein zu rascher Abfall von Blutzucker und Osmolalität begünstigt ein Hirnödem.',
        correct: true,
        explanation: 'Besonders bei Kindern und Jugendlichen; angestrebt wird ein Abfall von 3–4 mmol/l je Stunde.',
      },
    ],
  },
  {
    id: 'endo-mtf-8',
    type: 'mtf',
    stem: 'Zum Karzinoidsyndrom:',
    items: [
      {
        text: 'Ein Tumor im Stromgebiet der Pfortader löst ohne Lebermetastasen meist kein Syndrom aus.',
        correct: true,
        explanation: 'Die Leber inaktiviert die Mediatoren im ersten Durchgang.',
      },
      {
        text: 'Die Klappenfibrose betrifft typischerweise Mitral- und Aortenklappe.',
        correct: false,
        explanation: 'Betroffen sind die rechtsseitigen Klappen, weil die Lunge Serotonin abbaut.',
      },
      {
        text: 'Bei der Karzinoidkrise ist Octreotid dem Noradrenalin vorzuziehen.',
        correct: true,
        explanation: 'Katecholamine können über β-Rezeptoren am Tumor die Mediatorfreisetzung steigern.',
      },
      {
        text: 'Die 5-Hydroxyindolessigsäure im 24-Stunden-Urin ist der Marker der Serotoninproduktion.',
        correct: true,
        explanation: 'Sie dient der Diagnose und der Verlaufskontrolle.',
      },
      {
        text: 'Morphin ist das Opioid der Wahl, weil es den Flush unterdrückt.',
        correct: false,
        explanation: 'Es setzt Histamin frei und kann eine Krise auslösen; bevorzugt werden Fentanyl oder Sufentanil.',
      },
    ],
  },
  {
    id: 'endo-mtf-9',
    type: 'mtf',
    stem: 'Zur perioperativen Steroidsubstitution:',
    items: [
      {
        text: 'Wer über mehr als drei Wochen mehr als 20 mg Prednisolonäquivalent täglich eingenommen hat, gilt als insuffizient.',
        correct: true,
        explanation: 'Die Achse erholt sich erst über Wochen bis Monate; die Anamnese reicht bis zwölf Monate zurück.',
      },
      {
        text: 'Dexamethason ist zur Substitution geeignet, weil es am längsten wirkt.',
        correct: false,
        explanation: 'Ihm fehlt die mineralokortikoide Wirkung; substituiert wird mit Hydrokortison.',
      },
      {
        text: 'Bei großen Eingriffen werden etwa 100 mg Hydrokortison zur Einleitung und 200 mg über 24 h gegeben.',
        correct: true,
        explanation: 'Danach wird die Dosis täglich halbiert bis zur Ausgangsdosis.',
      },
      {
        text: 'Unter einer Dauertherapie mit weniger als 5 mg Prednisolonäquivalent ist keine zusätzliche Gabe nötig.',
        correct: true,
        explanation: 'Diese Dosis liegt unter der normalen Tagesproduktion.',
      },
      {
        text: 'Ab etwa 100 mg Hydrokortison täglich muss Fludrokortison zusätzlich gegeben werden.',
        correct: false,
        explanation: 'Umgekehrt: Die mineralokortikoide Wirkung des Hydrokortisons reicht dann aus, Fludrokortison kann pausieren.',
      },
    ],
  },
  {
    id: 'endo-sba-4',
    type: 'sba',
    stem: 'Bei einem Patienten mit Phäochromozytom wird zur Vorbereitung ein Betablocker verordnet, bevor eine α-Blockade begonnen wurde. Welche Folge ist zu befürchten?',
    options: [
      'Hypertensive Krise mit Lungenödem',
      'Therapierefraktäre Bradykardie',
      'Hypoglykämie durch gesteigerte Insulinsekretion',
      'Abfall des peripheren Widerstands mit Schock',
      'Paradoxe Tachyarrhythmie durch Reflexaktivierung',
    ],
    answer: 0,
    explanation:
      'Die Betablockade hebt die β₂-vermittelte Vasodilatation auf, sodass die α-vermittelte Vasokonstriktion ungebremst wirkt. Zusammen mit der negativen Inotropie kann eine hypertensive Krise mit Lungenödem entstehen. Deshalb wird stets zuerst α-blockiert.',
  },
  {
    id: 'endo-sba-5',
    type: 'sba',
    stem: 'Eine 68-jährige Patientin unter Empagliflozin wird am zweiten Tag nach einer Hemikolektomie zunehmend tachypnoeisch. Der Blutzucker beträgt 9,8 mmol/l, der pH 7,18, das Bikarbonat 12 mmol/l und die Anionenlücke 24 mmol/l. Welche Untersuchung sichert die Diagnose?',
    options: [
      'β-Hydroxybutyrat im Blut',
      'Laktat im Blut',
      'Ketonkörper im Urinstreifentest',
      'Osmolalität im Serum',
      'Kortisol und ACTH im Serum',
    ],
    answer: 0,
    explanation:
      'SGLT2-Hemmer begünstigen eine euglykäme Ketoazidose, die wegen des normalen Blutzuckers übersehen wird. Der Urinstreifen misst Acetoacetat und kann im Verlauf irreführen; das β-Hydroxybutyrat im Blut ist der verlässliche Parameter.',
  },
  {
    id: 'endo-sba-6',
    type: 'sba',
    stem: 'Bei der Behandlung einer thyreotoxischen Krise soll Jod gegeben werden. Wann?',
    options: [
      'Frühestens eine Stunde nach dem Thionamid',
      'Zeitgleich mit dem Thionamid',
      'Vor dem Thionamid, um die Freisetzung sofort zu hemmen',
      'Erst nach Normalisierung der Körpertemperatur',
      'Nur bei Versagen von Betablocker und Thionamid nach 24 h',
    ],
    answer: 0,
    explanation:
      'Jod hemmt die Freisetzung der Hormone, dient aber zugleich als Substrat der Synthese. Vor einem Thionamid gegeben würde es die Produktion steigern. Deshalb wird es frühestens eine Stunde nach Thiamazol oder Propylthiouracil verabreicht.',
  },
]

export default questions
