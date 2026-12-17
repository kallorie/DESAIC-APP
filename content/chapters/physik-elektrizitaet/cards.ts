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
  {
    id: 'effektivwert',
    front: 'Effektiv- und Scheitelwert?',
    back: 'Effektivwert: derjenige Gleichspannungswert mit gleicher Wärmeleistung.\nSinus: Scheitelwert = Effektivwert · √2.\n230 V entsprechen etwa 325 V Scheitelwert.',
  },
  {
    id: 'blindwiderstand',
    front: 'Kapazitiver und induktiver Blindwiderstand?',
    back: 'Xc = 1/(2πfC), fällt mit der Frequenz.\nXL = 2πfL, steigt mit der Frequenz.\nImpedanz = √(R² + (XL − Xc)²).',
  },
  {
    id: 'ableitstrom-ursache',
    front: 'Woher kommen Ableitströme?',
    back: 'Kabel, Transformator und Gehäuse bilden gegen Erde Kapazitäten von einigen nF.\nBei 1 nF und 50 Hz etwa 3 MΩ → rund 70 µA an 230 V, auch ohne Defekt.',
  },
  {
    id: 'ableitstrom-grenzen',
    front: 'Grenzwerte des Patientenableitstroms?',
    back: 'Typ B und BF: 100 µA im Normalzustand.\nTyp CF (direkt am Herzen): 10 µA, im ersten Fehlerfall 50 µA.\nBF und CF sind vom Netz galvanisch getrennt.',
  },
  {
    id: 'kapazitive-kopplung',
    front: 'Kapazitive Kopplung in der Laparoskopie?',
    back: 'Bei MHz genügt Nähe statt Kontakt: Strom vom Instrumentenschaft über Trokar auf die Bauchwand oder auf Nachbarinstrumente.\nVerletzungen liegen oft außerhalb des Blickfelds.',
  },
  {
    id: 'stromdichte-regel',
    front: 'Warum entscheidet die Stromdichte?',
    back: 'Wärme wächst mit dem Quadrat der Stromdichte.\nHalbe Fläche = vierfache Erwärmung.\nErklärt Schneiden, Verbrennung unter gelöster Neutralelektrode und Mikroschock.',
  },
  {
    id: 'biphasisch-vorteil',
    front: 'Vorteil des biphasischen Impulses?',
    back: 'Wirksam bei 120–200 J statt 360 J.\nZweite Phase erreicht refraktäre oder ungünstig orientierte Zellen.\nWeniger Myokardschädigung und seltener Asystolie nach dem Schock.',
  },
  {
    id: 'thoraximpedanz',
    front: 'Thoraximpedanz und Impedanzkompensation?',
    back: 'Etwa 25–150 Ω, niedriger in Exspiration.\nGeräte messen sie in den ersten Millisekunden und passen Dauer und Verlauf des Impulses an.\nElektroden fest andrücken, behaarte Brust rasieren.',
  },
  {
    id: 'it-netz-grenzwert',
    front: 'Grenzwert der Isolationsüberwachung?',
    back: '50 kΩ: Bei 230 V entspricht das etwa 5 mA, weniger als die Loslassschwelle.\nAlarm ohne Abschaltung; der erste Fehler muss vor dem zweiten behoben werden.',
  },
  {
    id: 'it-netz-grenzen',
    front: 'Was leistet das IT-Netz nicht?',
    back: 'Es schützt nicht gegen Mikroschock: Einige Mikroampere sind kein Isolationsfehler.\nDort helfen nur Typ CF, Potenzialausgleich und sorgfältiger Umgang mit intrakardialen Leitern.',
  },
  {
    id: 'crest-faktor',
    front: 'Crest-Faktor in der Hochfrequenzchirurgie?',
    back: 'Verhältnis von Spitzen- zu Effektivspannung.\nSchneiden etwa 1,4 (unmoduliert), Koagulation 6 oder mehr (Tastverhältnis etwa 6 %).',
  },
  {
    id: 'argon-plasma',
    front: 'Argon-Plasma-Koagulation?',
    back: 'Ionisiertes Argon leitet den Strom berührungslos auf die Oberfläche.\nKoaguliert flächig, dringt nur wenige Millimeter ein.',
  },
  {
    id: 'emi-mechanismus',
    front: 'Warum stört Elektrochirurgie einen Schrittmacher?',
    back: 'Nicht der MHz-Trägerstrom, sondern seine niederfrequente Modulation wird als Eigenaktion gelesen.\nFolge: Inhibition beim Schrittmacher, inadäquater Schock beim ICD.',
  },
  {
    id: 'emi-abstand',
    front: 'Welche Regeln mindern die Störung?',
    back: 'Bipolar arbeiten, Abstand über 15 cm, kurze Aktivierungen, niedrige Leistung, Schnittmodus statt Koagulation.\nStörwirkung fällt mit dem Quadrat des Abstands.',
  },
  {
    id: 'ekg-modus',
    front: 'Monitormodus gegen diagnostischen Modus?',
    back: 'Monitor: etwa 0,5–40 Hz, ruhige Kurve, ST-Strecke verfälscht.\nDiagnostisch: 0,05–100 Hz, ST-Strecke korrekt, mehr Grundlinienschwankung.',
  },
  {
    id: 'kerbfilter',
    front: 'Kerbfilter bei 50 Hz?',
    back: 'Entfernt das Netzbrummen gezielt, dämpft aber Signalanteile in diesem Bereich.\nKann nach steilem QRS ein nachschwingendes Artefakt erzeugen.',
  },
]

export default cards
