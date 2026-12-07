import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'elektro-c1',
    front: 'Ohmsches Gesetz, Leistung, Energie?',
    back: 'U = R · I.\nP = U · I = I² · R.\nE = P · t (1 J = 1 W · s).',
  },
  {
    id: 'elektro-c2',
    front: 'Hautwiderstand?',
    back: 'Trocken ≈ 100 kΩ, feucht ≈ 1 kΩ.\nUmgangen durch Wunden, Gel, Katheter.',
  },
  {
    id: 'elektro-c3',
    front: 'Makroschock-Schwellen (50 Hz)?',
    back: '≈ 1 mA Wahrnehmung, ≈ 5 mA Schmerz, ≈ 15 mA Loslassen unmöglich, ≈ 50 mA Atemlähmung, ≈ 100 mA Kammerflimmern, Ampere: Verbrennung.',
  },
  {
    id: 'elektro-c4',
    front: 'Mikroschock?',
    back: 'Strom direkt ans Herz (Katheter, Sonde).\nKammerflimmern ab ≈ 100 µA.',
  },
  {
    id: 'elektro-c5',
    front: 'Frequenz und Flimmerschwelle?',
    back: 'Minimum bei 50–60 Hz.\nAnstieg oberhalb ≈ 1 kHz.\nHF-Chirurgie 0,3–3 MHz rein thermisch.',
  },
  {
    id: 'elektro-c6',
    front: 'Energie eines Kondensators?',
    back: 'E = ½ · C · U².\n32 µF bei 5000 V = 400 J.',
  },
  {
    id: 'elektro-c7',
    front: 'Entladung eines Kondensators?',
    back: 'Exponentiell, τ = R · C.\nNach 1 τ: 37 % der Spannung.',
  },
  {
    id: 'elektro-c8',
    front: 'Defibrillator: Aufbau?',
    back: 'Netzteil lädt Kondensator auf kV.\nInduktivität verlängert den Impuls.\nBiphasisch 120–200 J, impedanzangepasst.',
  },
  {
    id: 'elektro-c9',
    front: 'Schutzklassen I–III?',
    back: 'I: Schutzleiter, geerdetes Gehäuse.\nII: doppelte Isolierung.\nIII: Schutzkleinspannung.',
  },
  {
    id: 'elektro-c10',
    front: 'Anwendungsteile B, BF, CF?',
    back: 'B: nicht potenzialfrei.\nBF: potenzialfrei, Körperkontakt.\nCF: potenzialfrei, kardial zugelassen.',
  },
  {
    id: 'elektro-c11',
    front: 'Ableitstromgrenzen Typ CF?',
    back: '10 µA im Normalbetrieb.\n50 µA im ersten Fehlerfall.\n(B und BF: 100 µA / 500 µA.)',
  },
  {
    id: 'elektro-c12',
    front: 'Ursache von Ableitströmen?',
    back: 'Kapazitive Kopplung zwischen Netzteil, Leitungen und Gehäuse bzw. Patientenanschlüssen.',
  },
  {
    id: 'elektro-c13',
    front: 'Trenntransformator / IT-Netz?',
    back: 'Potenzialfreier Sekundärkreis ohne Erdverbindung.\nErster Isolationsfehler ohne Stromfluss über den Patienten.\nIsolationsüberwachung alarmiert.',
  },
  {
    id: 'elektro-c14',
    front: 'Fehlerstromschutzschalter?',
    back: 'Vergleicht Hin- und Rückstrom.\nAbschaltung bei Differenz (typisch 30 mA).\nSchützt vor Makroschock, nicht vor Mikroschock.',
  },
  {
    id: 'elektro-c15',
    front: 'Potenzialausgleich?',
    back: 'Verbindet alle leitfähigen Teile eines Raumes, damit zwischen ihnen keine Spannung entsteht.',
  },
  {
    id: 'elektro-c16',
    front: 'Schneiden vs. Koagulieren?',
    back: 'Schneiden: kontinuierlicher Sinus, Zellwasser verdampft.\nKoagulieren: unterbrochen, modulierter Strom, hohe Spitzenspannung.',
  },
  {
    id: 'elektro-c17',
    front: 'Neutralelektrode?',
    back: 'Große Fläche → niedrige Stromdichte.\nWärme ∝ Stromdichte²: halbe Fläche → vierfache Wärme.\nKontaktqualitätsüberwachung.',
  },
  {
    id: 'elektro-c18',
    front: 'HF-Chirurgie bei Schrittmacher/ICD?',
    back: 'Bipolar bevorzugen.\nNeutralelektrode so, dass der Stromweg Aggregat und Sonden nicht kreuzt.\nGefahr: Inhibition, Reprogrammierung, Schock.',
  },
  {
    id: 'elektro-c19',
    front: 'Amplituden von Biosignalen?',
    back: 'EKG ≈ 1 mV, EEG ≈ 50 µV.\nNetzbrummen oft viel größer.',
  },
  {
    id: 'elektro-c20',
    front: 'Differenzverstärker und CMRR?',
    back: 'Verstärkt nur die Differenz zweier Eingänge.\nGleichtaktsignal (Brummen) wird unterdrückt.\nCMRR > 100 dB (Faktor > 10⁵).',
  },
  {
    id: 'elektro-c21',
    front: 'EKG Monitor- vs. Diagnosemodus?',
    back: 'Monitor: enge Bandbreite, ruhige Kurve, ST kann verfälscht sein.\nDiagnostisch: weite Bandbreite für ST-Analyse.',
  },
  {
    id: 'elektro-c22',
    front: 'Eigenschaften von Laserlicht?',
    back: 'Monochromatisch, kohärent, kollimiert.\nWellenlänge bestimmt Absorption und Eindringtiefe.',
  },
  {
    id: 'elektro-c23',
    front: 'CO₂- vs. Nd:YAG-Laser?',
    back: 'CO₂ (10 600 nm): Wasser, oberflächlich, präzise.\nNd:YAG (1064 nm): tief, Koagulation.\nKTP/Argon: Hämoglobin.',
  },
  {
    id: 'elektro-c24',
    front: 'Atemwegsbrand: Prävention?',
    back: 'Lasertubus, Cuff mit gefärbter NaCl, FiO₂ niedrig, kein Lachgas.\nBrand: Gas stoppen, Tubus entfernen, löschen, endoskopieren.',
  },
]

export default cards
