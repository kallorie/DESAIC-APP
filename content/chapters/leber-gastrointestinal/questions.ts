import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'leber-mtf-1',
    type: 'mtf',
    stem: 'Zur Blutversorgung der Leber:',
    items: [
      {
        text: 'Die Leber erhält etwa ein Viertel des Herzzeitvolumens.',
        correct: true,
        explanation: 'Das entspricht bei einem Herzzeitvolumen von 5 l/min rund 1250 ml/min, aus Pfortader und Leberarterie zusammen.',
      },
      {
        text: 'Die Pfortader liefert den größeren Teil des Flusses, aber nur einen kleinen Teil des Sauerstoffs.',
        correct: false,
        explanation: 'Die Pfortader liefert etwa 70 % des Flusses und wegen des großen Volumens dennoch rund die Hälfte des Sauerstoffs; beide Zuflüsse tragen etwa gleich viel Sauerstoff bei.',
      },
      {
        text: 'Die hepatische arterielle Pufferantwort steigert den arteriellen Fluss, wenn der Pfortaderfluss fällt.',
        correct: true,
        explanation: 'Bei fallendem Pfortaderfluss reichert sich Adenosin periportal an und weitet die Leberarterie; der Mechanismus puffert etwa die Hälfte des Verlustes.',
      },
      {
        text: 'Ein fallender arterieller Fluss wird durch eine gesteigerte Pfortaderdurchblutung ausgeglichen.',
        correct: false,
        explanation: 'Die Pufferung ist einseitig. Es gibt keine portale Antwort auf einen arteriellen Abfall.',
      },
      {
        text: 'Überdruckbeatmung mit hohem PEEP kann die Leberdurchblutung vermindern.',
        correct: true,
        explanation: 'Der erhöhte intrathorakale und zentralvenöse Druck behindert den venösen Abfluss aus der Leber und senkt die Perfusion.',
      },
    ],
  },
  {
    id: 'leber-mtf-2',
    type: 'mtf',
    stem: 'Zur metabolischen Zonierung des Leberläppchens:',
    items: [
      {
        text: 'Das klassische Leberläppchen ist um die Zentralvene zentriert.',
        correct: true,
        explanation: 'An den Ecken des Sechsecks liegen die Portalfelder, in der Mitte die Zentralvene; das Blut fließt von außen nach innen.',
      },
      {
        text: 'Zone 1 ist sauerstoffarm und trägt den Hauptteil der Biotransformation.',
        correct: false,
        explanation: 'Das gilt für Zone 3. Zone 1 ist periportal und sauerstoffreich und betreibt Glukoneogenese und β-Oxidation.',
      },
      {
        text: 'Die perizentrale Zone 3 wird bei einer Hypoperfusion zuerst geschädigt.',
        correct: true,
        explanation: 'Dort ist der Sauerstoffpartialdruck am niedrigsten; daraus folgt die zentrolobuläre Nekrose der Schockleber.',
      },
      {
        text: 'Die Paracetamoltoxizität trifft bevorzugt die periportale Zone 1.',
        correct: false,
        explanation: 'Der toxische Metabolit NAPQI entsteht über Cytochrom P450 in Zone 3; dort liegt auch die Nekrose.',
      },
      {
        text: 'Bei der ischämischen Hepatitis steigen die Transaminasen stark, die Synthesefunktion bleibt oft erhalten.',
        correct: true,
        explanation: 'Die Transaminasen können auf das Zwanzig- bis Fünfzigfache steigen und fallen bei stabilem Kreislauf rasch wieder ab.',
      },
    ],
  },
  {
    id: 'leber-mtf-3',
    type: 'mtf',
    stem: 'Zur Syntheseleistung der Leber:',
    items: [
      {
        text: 'Alle Gerinnungsfaktoren außer dem von-Willebrand-Faktor werden in der Leber gebildet.',
        correct: true,
        explanation: 'Der von-Willebrand-Faktor stammt aus Endothel und Megakaryozyten; alle übrigen Faktoren sind hepatisch.',
      },
      {
        text: 'Albumin eignet sich als empfindlicher Marker einer akuten Synthesestörung.',
        correct: false,
        explanation: 'Seine Halbwertszeit von etwa 20 Tagen macht es zum Marker einer chronischen Störung; akut reagiert die INR über den Faktor VII.',
      },
      {
        text: 'Die Pseudocholinesterase wird in der Leber gebildet.',
        correct: true,
        explanation: 'Bei schwerer Leberinsuffizienz sinkt ihre Aktivität, sodass sich die Wirkung von Succinylcholin und Mivacurium verlängert.',
      },
      {
        text: 'Bei Zirrhose ist die Gerinnung einseitig in Richtung Blutung gestört.',
        correct: false,
        explanation: 'Mit den prokoagulatorischen Faktoren fallen auch die Inhibitoren Protein C, Protein S und Antithrombin; das Gleichgewicht ist neu austariert und labil.',
      },
      {
        text: 'Der Faktor VII hat die kürzeste Halbwertszeit der Gerinnungsfaktoren.',
        correct: true,
        explanation: 'Mit etwa fünf Stunden fällt er zuerst ab, weshalb die INR früh ansteigt.',
      },
    ],
  },
  {
    id: 'leber-mtf-4',
    type: 'mtf',
    stem: 'Zur Biotransformation und zum Cytochrom-P450-System:',
    items: [
      {
        text: 'Phase I führt durch Oxidation, Reduktion oder Hydrolyse eine reaktive Gruppe ein.',
        correct: true,
        explanation: 'Dabei entsteht häufig ein aktiver Metabolit; die Oxidation durch Cytochrom P450 steht im Vordergrund.',
      },
      {
        text: 'Phase II macht das Molekül durch Konjugation lipophiler.',
        correct: false,
        explanation: 'Die Konjugation, meist mit Glucuronsäure, macht das Molekül wasserlöslich und ausscheidbar.',
      },
      {
        text: 'Eine Enzyminduktion wirkt rascher als eine Enzymhemmung.',
        correct: false,
        explanation: 'Die Hemmung wirkt innerhalb von Stunden, die Induktion braucht Tage, weil erst neues Enzym synthetisiert werden muss.',
      },
      {
        text: 'Rifampicin ist ein starker Enzyminduktor.',
        correct: true,
        explanation: 'Es induziert CYP3A4 und senkt dadurch den Spiegel vieler gleichzeitig gegebener Substrate.',
      },
      {
        text: 'Ein hoher Erstdurchgangseffekt senkt die orale Bioverfügbarkeit.',
        correct: true,
        explanation: 'Oral zugeführte Stoffe passieren über die Pfortader zuerst die Leber; bei Lidocain ist der First-Pass so hoch, dass es nicht oral gegeben wird.',
      },
    ],
  },
  {
    id: 'leber-mtf-5',
    type: 'mtf',
    stem: 'Zur hepatischen Clearance:',
    items: [
      {
        text: 'Die hepatische Clearance ist das Produkt aus Leberblutfluss und Extraktionsrate.',
        correct: true,
        explanation: 'CL = Q × E; die Extraktionsrate ist der bei einer Passage entfernte Anteil.',
      },
      {
        text: 'Die Clearance eines hoch extrahierten Stoffes ist unabhängig vom Herzzeitvolumen.',
        correct: false,
        explanation: 'Hoch extrahierte Stoffe sind flusslimitiert; ihre Clearance fällt, wenn das Herzzeitvolumen und damit die Leberdurchblutung sinken.',
      },
      {
        text: 'Propofol ist ein hoch extrahierter Stoff.',
        correct: true,
        explanation: 'Seine Extraktionsrate liegt bei etwa 0,9; die Clearance ist flusslimitiert und überschreitet sogar den Leberblutfluss, weil extrahepatische Elimination hinzukommt.',
      },
      {
        text: 'Für einen niedrig extrahierten Stoff ist die Enzyminduktion ohne Bedeutung.',
        correct: false,
        explanation: 'Niedrig extrahierte Stoffe sind kapazitätslimitiert; Induktion und Hemmung verändern ihre Clearance erheblich.',
      },
      {
        text: 'Bei einem niedrig extrahierten, stark gebundenen Stoff erhöht eine Hypoalbuminämie den freien Anteil.',
        correct: true,
        explanation: 'Der freie Spiegel, der die Wirkung bestimmt, bleibt dabei etwa konstant; der Gesamtspiegel kann irreführend normal erscheinen.',
      },
    ],
  },
  {
    id: 'leber-mtf-6',
    type: 'mtf',
    stem: 'Zum Bilirubin und zum Ikterus:',
    items: [
      {
        text: 'Unkonjugiertes Bilirubin ist lipophil und an Albumin gebunden.',
        correct: true,
        explanation: 'Deshalb erscheint es nicht im Urin, kann aber beim Neugeborenen die Blut-Hirn-Schranke überwinden.',
      },
      {
        text: 'Konjugiertes Bilirubin erscheint im Urin.',
        correct: true,
        explanation: 'Nur das wasserlösliche, direkte Bilirubin wird renal ausgeschieden; ein bilirubinpositiver Urin spricht gegen eine rein prähepatische Ursache.',
      },
      {
        text: 'Ein Ikterus wird an der Haut bereits ab etwa 1 mg/dl sichtbar.',
        correct: false,
        explanation: 'An den Skleren wird er ab etwa 2 mg/dl, an der Haut ab etwa 3 mg/dl sichtbar.',
      },
      {
        text: 'Ein acholischer Stuhl spricht für einen posthepatischen Verschlussikterus.',
        correct: true,
        explanation: 'Fehlt die Galle im Darm, entfällt die Stercobilinbildung und der Stuhl entfärbt sich; der Urin wird durch das übergetretene konjugierte Bilirubin dunkel.',
      },
      {
        text: 'Beim Verschlussikterus lässt sich eine verlängerte Gerinnung nicht durch Vitamin K bessern.',
        correct: false,
        explanation: 'Die Malabsorption fettlöslicher Vitamine führt zum Vitamin-K-Mangel, der sich parenteral beheben lässt, anders als die hepatozelluläre Störung.',
      },
    ],
  },
  {
    id: 'leber-sba-1',
    type: 'sba',
    stem: 'Welches Medikament ist bei schwerer Leberinsuffizienz wegen seiner organunabhängigen Elimination am besten steuerbar?',
    options: ['Morphin', 'Vecuronium', 'Cisatracurium', 'Diazepam', 'Rocuronium'],
    answer: 2,
    explanation:
      'Cisatracurium zerfällt über die Hofmann-Elimination spontan bei Körpertemperatur und physiologischem pH, unabhängig von Leber und Niere. Seine Wirkdauer bleibt auch bei schwerer Leberfunktionsstörung vorhersehbar.',
  },
  {
    id: 'leber-sba-2',
    type: 'sba',
    stem: 'Welcher Parameter gehört zum MELD-Score, nicht aber zum Child-Pugh-Score?',
    options: ['Bilirubin', 'INR', 'Kreatinin', 'Aszites', 'Albumin'],
    answer: 2,
    explanation:
      'Der MELD-Score nutzt Bilirubin, INR und Kreatinin. Das Kreatinin bildet die bei fortgeschrittener Lebererkrankung prognostisch wichtige Nierenfunktion ab. Aszites und Albumin gehören zum Child-Pugh-Score.',
  },
  {
    id: 'leber-sba-3',
    type: 'sba',
    stem: 'Wo werden die Gallensäuren im enterohepatischen Kreislauf überwiegend rückresorbiert?',
    options: ['im Magen', 'im Duodenum', 'im Jejunum', 'im terminalen Ileum', 'im Kolon'],
    answer: 3,
    explanation:
      'Etwa 95 % der Gallensäuren werden im terminalen Ileum aktiv rückresorbiert und über die Pfortader zur Leber zurückgeführt. Eine Resektion dieses Abschnitts unterbricht den Kreislauf und führt zu Fettmalabsorption.',
  },
  {
    id: 'leber-mtf-7',
    type: 'mtf',
    stem: 'Zur portalen Hypertension:',
    items: [
      {
        text: 'Der Druck steigt sowohl durch erhöhten Widerstand in der Leber als auch durch gesteigerten Zufluss.',
        correct: true,
        explanation: 'Innerhalb der Leber fehlt Stickstoffmonoxid, im Splanchnikusgebiet wird zu viel gebildet; beides zusammen erzeugt den Hochdruck.',
      },
      {
        text: 'Ab einem Gradienten von 10 mmHg wird die portale Hypertension klinisch bedeutsam.',
        correct: true,
        explanation: 'Ab dieser Schwelle werden Varizen und Aszites möglich; ab 12 mmHg können Varizen bluten.',
      },
      {
        text: 'Nichtselektive Betablocker wirken allein über die Senkung des Herzzeitvolumens.',
        correct: false,
        explanation: 'Die unblockierte α-Wirkung verengt zusätzlich das Splanchnikusgebiet; gerade deshalb wirken nichtselektive besser als kardioselektive Substanzen.',
      },
      {
        text: 'Ein Serum-Aszites-Albumin-Gradient ab 1,1 g/dl spricht für eine portale Ursache.',
        correct: true,
        explanation: 'Darunter liegen Peritonealkarzinose, Tuberkulose, Pankreatitis oder ein nephrotisches Syndrom nahe.',
      },
      {
        text: 'Bei der akuten Varizenblutung wird großzügig transfundiert.',
        correct: false,
        explanation: 'Das Ziel liegt bei 7 bis 8 g/dl: Eine Volumenüberladung hebt den Pfortaderdruck und verstärkt die Blutung.',
      },
    ],
  },
  {
    id: 'leber-mtf-8',
    type: 'mtf',
    stem: 'Zum akuten Leberversagen:',
    items: [
      {
        text: 'Zur Definition gehören Ikterus, INR über 1,5 und eine Enzephalopathie bei vorher gesunder Leber.',
        correct: true,
        explanation: 'Der Zeitrahmen beträgt 26 Wochen; die Unterteilung in hyperakut, akut und subakut richtet sich nach dem Abstand zwischen Ikterus und Enzephalopathie.',
      },
      {
        text: 'Das Hirnödem beruht auf osmotisch wirksamem Glutamin in Astrozyten.',
        correct: true,
        explanation: 'Ammoniak wird dort mit Glutamat verbunden; ab etwa 150 bis 200 µmol/l Ammoniak steigt das Risiko deutlich.',
      },
      {
        text: 'Eine INR von 3 ist eine Indikation zur Plasmagabe.',
        correct: false,
        explanation: 'Pro- und antikoagulatorische Faktoren fallen gemeinsam; Plasma wird bei Blutung gegeben, nicht zur Korrektur des Werts, der als Prognosemarker gebraucht wird.',
      },
      {
        text: 'Ab Enzephalopathie Grad III wird der Atemweg gesichert.',
        correct: true,
        explanation: 'Die Schutzreflexe fehlen, und eine Hyperkapnie würde den Hirndruck weiter steigern.',
      },
      {
        text: 'Bei der chronischen Enzephalopathie wird die Eiweißzufuhr eingeschränkt.',
        correct: false,
        explanation: 'Das ist verlassen: Die Muskulatur baut beim Zirrhotiker Ammoniak ab, und die Restriktion verschlechtert die Sarkopenie.',
      },
    ],
  },
  {
    id: 'leber-sba-4',
    type: 'sba',
    stem: 'Bei einem Patienten mit Zirrhose werden sieben Liter Aszites abgelassen. Was ist zu tun?',
    options: [
      'Etwa 56 g Albumin ersetzen',
      'Kristalloide im Verhältnis 1:1 ersetzen',
      'Kein Ersatz, weil der Aszites ohnehin nachläuft',
      'Erythrozytenkonzentrat bereitstellen',
    ],
    answer: 0,
    explanation:
      'Ab fünf Litern werden 8 g Albumin je entnommenem Liter gegeben, hier also rund 56 g. Ohne diesen Ersatz droht die Kreislaufstörung nach Parazentese mit Hyponatriämie und Nierenversagen; Kristalloide können das nicht ersetzen, weil der onkotische Druck fehlt.',
  },
  {
    id: 'leber-sba-5',
    type: 'sba',
    stem: 'Eine Patientin mit akutem Leberversagen nach Paracetamol hat eine Enzephalopathie Grad III. Welche Maßnahme steht im Vordergrund?',
    options: [
      'Atemweg sichern und den Hirndruck senkende Maßnahmen beginnen',
      'Plasma geben, um die INR von 4,2 zu korrigieren',
      'Eiweißzufuhr auf 0,5 g/kg senken',
      'Benzodiazepine zur Sedierung bei Unruhe',
    ],
    answer: 0,
    explanation:
      'Ab Grad III fehlen die Schutzreflexe, und jede Hyperkapnie steigert den Hirndruck; dazu kommen Oberkörperhochlagerung, Normoglykämie, Natrium im oberen Normbereich und Fiebervermeidung. Die INR wird als Prognosemarker gebraucht und nicht korrigiert, Eiweißrestriktion ist verlassen, und Benzodiazepine verschleiern und verlängern die Enzephalopathie.',
  },
  {
    id: 'leber-sba-6',
    type: 'sba',
    stem: 'Welche Maßnahme senkt bei der akuten Varizenblutung nachweislich die Sterblichkeit?',
    options: [
      'Antibiotikaprophylaxe mit Ceftriaxon',
      'Protonenpumpenhemmer hoch dosiert',
      'Frischplasma nach INR',
      'Transfusion auf ein Hämoglobin von 10 g/dl',
    ],
    answer: 0,
    explanation:
      'Die Antibiotikaprophylaxe senkt Infektionen, Rezidivblutungen und Sterblichkeit und gehört zu den wenigen belegten Maßnahmen. Protonenpumpenhemmer haben hier keinen belegten Nutzen, Plasma nach INR verschiebt nur den Wert, und ein höheres Transfusionsziel steigert den Pfortaderdruck.',
  },
]

export default questions
