import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'monitoring-c1',
    front: 'Signalkette des Druckwandlers?',
    back: 'Druck → Membran → Dehnungsmessstreifen → Widerstandsänderung → Wheatstone-Brücke → Spannung → Verstärker → Anzeige.',
  },
  {
    id: 'monitoring-c2',
    front: 'Wheatstone-Brücke?',
    back: 'Vier Widerstände als zwei parallele Spannungsteiler.\nAbgleich R₁/R₃ = R₂/R₄ → keine Brückenspannung.\nSehr empfindlich für kleine Widerstandsänderungen.',
  },
  {
    id: 'monitoring-c3',
    front: 'Nullabgleich vs. Höhenausrichtung?',
    back: 'Nullabgleich: Wandler zur Atmosphäre öffnen, Anzeige auf null.\nHöhenausrichtung: Wandler auf Höhe des Referenzpunkts (phlebostatische Achse).',
  },
  {
    id: 'monitoring-c4',
    front: 'Hydrostatischer Fehler?',
    back: '≈ 0,74 mmHg je cm (10 cm ≈ 7,4 mmHg).\nWandler zu hoch → Anzeige zu niedrig; zu tief → zu hoch.\nRelativ am größten beim ZVD.',
  },
  {
    id: 'monitoring-c5',
    front: 'Wie viele Harmonische braucht die arterielle Kurve?',
    back: 'Etwa 8–10 Oberschwingungen.\nBei 2 Hz (HF 120) → Spektrum bis ≈ 20 Hz.',
  },
  {
    id: 'monitoring-c6',
    front: 'Unterdämpfung?',
    back: 'Systole überhöht, Diastole zu niedrig, mehrere Nachschwinger.\nMAP kaum verfälscht.',
  },
  {
    id: 'monitoring-c7',
    front: 'Überdämpfung?',
    back: 'Kurve abgerundet, Systole zu niedrig, Diastole zu hoch.\nUrsachen: Luftblasen, Gerinnsel, Knick, weiche Schläuche.',
  },
  {
    id: 'monitoring-c8',
    front: 'Optimale Dämpfung?',
    back: 'ζ ≈ 0,64 bei hoher Eigenfrequenz.\nζ = 1: kritisch gedämpft, kein Überschwingen, aber träge.',
  },
  {
    id: 'monitoring-c9',
    front: 'Schnellspültest?',
    back: 'Abstand der Nachschwinger → Eigenfrequenz.\nAmplitudenverhältnis → Dämpfung.\nZiel: 1–2 rasch abklingende Nachschwinger.',
  },
  {
    id: 'monitoring-c10',
    front: 'Eigenfrequenz erhöhen?',
    back: 'Kurze, steife Schläuche mit großem Lumen, keine Luftblasen, wenige Hähne.',
  },
  {
    id: 'monitoring-c11',
    front: 'Oszillometrie?',
    back: 'Maximale Oszillation = MAP (gemessen).\nSystole und Diastole algorithmisch abgeleitet.',
  },
  {
    id: 'monitoring-c12',
    front: 'Manschettengröße?',
    back: 'Breite ≈ 40 % des Armumfangs.\nZu schmal → falsch hoch; zu breit → falsch niedrig.',
  },
  {
    id: 'monitoring-c13',
    front: 'Pulsoxymetrie: Wellenlängen?',
    back: '660 nm (rot): Desoxy-Hb absorbiert mehr.\n940 nm (infrarot): Oxy-Hb absorbiert mehr.\nIsosbestisch ≈ 805 nm.',
  },
  {
    id: 'monitoring-c14',
    front: 'Lambert-Beer?',
    back: 'Beer: Absorption ∝ Konzentration.\nLambert: Absorption ∝ Schichtdicke.',
  },
  {
    id: 'monitoring-c15',
    front: 'Was ist R beim Pulsoxymeter?',
    back: 'R = (AC/DC)₆₆₀ / (AC/DC)₉₄₀.\nEmpirische Kalibrierkurve; R ≈ 0,4 → 100 %, R = 1 → ≈ 85 %.',
  },
  {
    id: 'monitoring-c16',
    front: 'COHb und MetHb in der Pulsoxymetrie?',
    back: 'COHb: falsch normale SpO₂.\nMetHb: Anzeige → ≈ 85 %.\nNachweis nur mit CO-Oxymetrie.',
  },
  {
    id: 'monitoring-c17',
    front: 'Weitere Fehlerquellen der Pulsoxymetrie?',
    back: 'Methylenblau, Nagellack, Minderperfusion, Bewegung, venöse Pulsationen, Umgebungslicht; Überschätzung bei dunkler Haut.',
  },
  {
    id: 'monitoring-c18',
    front: 'Kapnometrie: Messprinzip?',
    back: 'Infrarotabsorption bei ≈ 4,3 µm.\nHauptstrom: am Tubus, ohne Verzögerung.\nNebenstrom: 50–200 mL/min abgesaugt, Verzögerung.',
  },
  {
    id: 'monitoring-c19',
    front: 'Phasen des Kapnogramms?',
    back: 'I: Totraumgas.\nII: steiler Anstieg.\nIII: alveoläres Plateau, Ende = etCO₂.\n0: Inspiration.',
  },
  {
    id: 'monitoring-c20',
    front: 'Typische Kapnogramm-Muster?',
    back: 'Haifischflosse: Obstruktion.\nErhöhte Basislinie: Rückatmung.\nKerbe im Plateau: Eigenatmung (Curare-Kerbe).\nNulllinie: Diskonnektion, Fehlintubation, Kreislaufstillstand.',
  },
  {
    id: 'monitoring-c21',
    front: 'O₂-Messung?',
    back: 'Paramagnetisch: schnell, Atemzug für Atemzug.\nBrennstoffzelle: langsam, verbraucht sich.\nKein Infrarot (gleichatomig).',
  },
  {
    id: 'monitoring-c22',
    front: 'Thermistor vs. Thermoelement?',
    back: 'NTC-Thermistor: Widerstand fällt exponentiell, sehr empfindlich.\nThermoelement: Seebeck-Effekt, ≈ 40 µV/K (Cu/Konstantan), linear, Referenzstelle nötig.',
  },
  {
    id: 'monitoring-c23',
    front: 'Pneumotachograph?',
    back: 'Druckabfall über laminarem Widerstand ∝ Fluss (Hagen-Poiseuille).\nBeheizt gegen Kondenswasser; gasabhängig kalibriert.',
  },
  {
    id: 'monitoring-c24',
    front: 'Wright-Respirometer?',
    back: 'Mechanisches Flügelrad.\nUnterschätzt bei niedrigen, überschätzt bei hohen Flüssen.',
  },
  {
    id: 'monitoring-piezo',
    front: 'Wie entsteht Ultraschall im Schallkopf?',
    back: 'Piezoelektrische Kristalle verformen sich unter Spannung und geben bei Verformung Spannung ab; sie senden und empfangen.',
  },
  {
    id: 'monitoring-frequenz-tiefe',
    front: 'Frequenz, Auflösung und Eindringtiefe?',
    back: 'Hohe Frequenz: bessere axiale Auflösung, geringere Tiefe. Nerven 10–15 MHz, Herz und Abdomen 2–5 MHz.',
  },
  {
    id: 'monitoring-dopplergleichung',
    front: 'Dopplergleichung?',
    back: 'Δf = 2 · f₀ · v · cos θ / c; Faktor 2, weil der Reflektor empfängt und wieder abstrahlt.',
  },
  {
    id: 'monitoring-winkelfehler',
    front: 'Winkelfehler beim Doppler?',
    back: 'Bis 20° unter 10 % Fehler; bei 60° wird die Geschwindigkeit halbiert; bei 90° kein Signal.',
  },
  {
    id: 'monitoring-pw-cw',
    front: 'Gepulster und kontinuierlicher Doppler?',
    back: 'PW: ortsaufgelöst, begrenzt durch Nyquist-Grenze. CW: beliebig hohe Geschwindigkeiten, keine Tiefenzuordnung.',
  },
  {
    id: 'monitoring-fick',
    front: 'Fick-Prinzip für das Herzzeitvolumen?',
    back: 'HZV = Sauerstoffaufnahme / arteriovenöse Sauerstoffdifferenz; 250 ml/min bei 5 ml/dl ergeben 5 l/min.',
  },
  {
    id: 'monitoring-stewart-hamilton',
    front: 'Stewart-Hamilton-Gleichung?',
    back: 'HZV ist der Fläche unter der Indikatorkurve umgekehrt proportional; hoher Fluss gleich schmale, flache Kurve.',
  },
  {
    id: 'monitoring-thermo-fehler',
    front: 'Fehlerquellen der Thermodilution?',
    back: 'Zu warmes oder zu wenig Injektat: HZV zu hoch. Zu kaltes oder zu viel: zu niedrig. Trikuspidalinsuffizienz und Shunts verfälschen.',
  },
  {
    id: 'monitoring-pulskontur',
    front: 'Voraussetzungen der Pulskonturanalyse?',
    back: 'Artefaktfreie Druckkurve, regelmäßiger Rhythmus, keine Aortenklappeninsuffizienz; kalibriert über transpulmonale Thermodilution.',
  },
  {
    id: 'monitoring-vti',
    front: 'Schlagvolumen im Echo?',
    back: 'Querschnittsfläche des LVOT mal VTI; Durchmesser geht quadratisch ein, VTI normal 18–22 cm.',
  },
  {
    id: 'monitoring-svo2',
    front: 'Gemischtvenöse und zentralvenöse Sättigung?',
    back: 'Gemischtvenös 70–75 %; zentralvenös im Mittel 5 Punkte höher, im Schock umgekehrt. Trends zählen mehr als Einzelwerte.',
  },
  {
    id: 'monitoring-fiberoptik',
    front: 'Prinzip des Lichtleiters?',
    back: 'Totalreflexion zwischen Kern mit hohem und Mantel mit niedrigem Brechungsindex; Akzeptanzwinkel als numerische Apertur.',
  },
]

export default cards
