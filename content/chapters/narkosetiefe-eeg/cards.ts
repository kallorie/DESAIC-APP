import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'komponenten',
    front: 'Komponenten der Allgemeinanästhesie?',
    back: 'Hypnose · Amnesie · Antinozizeption · Immobilität · Dämpfung der vegetativen Reaktion.\nGetrennte Wirkorte, getrennte Dosis-Wirkungs-Kurven; kein Messwert fasst sie zusammen.',
  },
  {
    id: 'mac-abgeleitete',
    front: 'MAC-awake, MAC, MAC₉₅, MAC-BAR?',
    back: 'MAC-awake ≈ 0,34 MAC: keine Reaktion auf Ansprache.\nMAC 1,0: Hälfte bewegt sich beim Hautschnitt nicht.\nMAC₉₅ ≈ 1,3 MAC: 95 % bewegungslos.\nMAC-BAR ≈ 1,5 MAC: vegetative Reaktion blockiert.',
  },
  {
    id: 'wirkorte',
    front: 'Wo entstehen Immobilität und Hypnose?',
    back: 'Immobilität überwiegend spinal, Hypnose thalamokortikal.\nFolge: Opioide senken MAC und MAC-BAR stark, MAC-awake kaum; Relaxanzien ändern die Hypnose nicht.',
  },
  {
    id: 'eeg-herkunft',
    front: 'Woraus entsteht das EEG?',
    back: 'Summe der postsynaptischen Potentiale kortikaler Pyramidenzellen, nicht der Aktionspotentiale.\nVoraussetzung ist die parallele Ausrichtung der Dendriten senkrecht zur Oberfläche.\nSubkortikale Strukturen nur indirekt sichtbar.',
  },
  {
    id: 'baender',
    front: 'EEG-Frequenzbänder?',
    back: 'Slow < 1 Hz · Delta 1–4 · Theta 4–8 · Alpha 8–12 · Beta 13–25 · Gamma > 25 Hz.',
  },
  {
    id: 'dezibel',
    front: 'Leistung in Dezibel und spektrale Maße?',
    back: 'P[dB] = 10 · log₁₀ P = 20 · log₁₀ A; Verdopplung der Amplitude ≈ +6 dB.\nMedianfrequenz: 50 % der Leistung darunter. SEF95: 95 % darunter. Beide fallen mit der Tiefe.',
  },
  {
    id: 'propofol-signatur',
    front: 'EEG-Signatur von Propofol je Phase?',
    back: 'Sedierung: Beta-Gamma über langsamen Wellen, ggf. paradoxe Exzitation.\nEinleitung: binnen 10–30 s hochamplitudiges Slow-Delta, dazu Apnoe, Atonie, Verlust des okulozephalen Reflexes.\nErhaltung: Slow-Delta + kohärentes frontales Alpha (Anteriorisierung).\nAusleitung: Reißverschlussmuster.',
  },
  {
    id: 'anteriorisierung',
    front: 'Was ist Anteriorisierung?',
    back: 'Wach okzipitales Alpha bei geschlossenen Augen; mit dem Bewusstseinsverlust verschiebt sich die Alpha- und Beta-Leistung nach frontal.\nBildet sich mit der Rückkehr des Bewusstseins zurück.',
  },
  {
    id: 'volatile-theta',
    front: 'Was zeigt Theta unter Sevofluran, Isofluran, Desfluran?',
    back: 'Erscheint ab etwa 1 MAC und füllt die Lücke zwischen Delta und Alpha.\nBedeutet tiefere Bewusstlosigkeit und verlässliche Immobilität; verschwindet als erstes beim Senken der Konzentration.',
  },
  {
    id: 'ketamin-eeg',
    front: 'EEG unter Ketamin und warum?',
    back: 'Beta-Gamma etwa 25–32 Hz über unregelmäßiger langsamer Welle.\nNMDA-Blockade trifft bevorzugt inhibitorische Interneurone → Enthemmung, Anstieg von CMRO₂ und Blutfluss.\nIndexmonitore zeigen falsch hohe Werte.',
  },
  {
    id: 'dexmedetomidin-eeg',
    front: 'EEG unter Dexmedetomidin?',
    back: 'Slow-Delta mit Spindeln 9–15 Hz in Schüben von 1–2 s, leistungsärmer als das Propofol-Alpha.\nMechanismus: präsynaptische α₂-Blockade am Locus coeruleus → Aktivierung der Area praeoptica, Muster wie NREM-Stadium II.\nPatient bleibt erweckbar; Index fällt trotzdem.',
  },
  {
    id: 'lachgas-eeg',
    front: 'EEG beim Umschalten auf hohen Lachgasanteil?',
    back: 'Für etwa 4 min sehr große Slow-Delta-Wellen mit nahezu vollständigem Verlust der Leistung über 10 Hz.\nDanach die erwarteten Beta-Gamma-Oszillationen. Mechanismus vermutlich NMDA-vermittelt.',
  },
  {
    id: 'burst-suppression',
    front: 'Burst Suppression: Definition und Maße?',
    back: 'Wechsel von Bursts mit Phasen elektrischer Stille; Schwelle 10 µV, Suppressionsphasen meist < 5 µV.\nSuppression Ratio: Zeitanteil der Suppression. Burst-Suppression-Wahrscheinlichkeit: augenblickliche Wahrscheinlichkeit, echtzeitfähig.\nIm Spektrogramm senkrechte Streifen über alle Frequenzen.',
  },
  {
    id: 'burst-modell',
    front: 'Stoffwechselmodell der Burst Suppression?',
    back: 'Der Burst verbraucht das verfügbare ATP, danach Stille, bis die Vorräte reichen.\nSinkendes Angebot → längere Suppression; steigendes → kürzer, bis Übergang in die Abwärtsphasen der langsamen Welle.',
  },
  {
    id: 'burst-differential',
    front: 'Differentialdiagnose der Burst Suppression?',
    back: 'Angebot normal: Anästhetikum, Hypothermie, Hypoglykämie, schwere Hyperkapnie, postiktale Suppression, primäre Hirnschädigung.\nAngebot vermindert: Schock, intrakranielle Hypertension, venöse Stauung, Hypoxämie, Hypokapnie, Anämie, Schlaganfall.',
  },
  {
    id: 'index-monitore',
    front: 'Welche Indexmonitore und worauf beruhen sie?',
    back: 'BIS: Regression mehrerer Merkmale, 0–100, Algorithmus nicht offengelegt.\nE-Entropy: Unordnung des Signals, SE 0–91 (0,8–32 Hz), RE 0–100 (bis 47 Hz).\nNarcotrend: Stadien A–F plus Index. PSI: Mehrkanal mit Rohkurve und Spektrogramm.\nZielbereich 40–60, Verzögerung 15–30 s.',
  },
  {
    id: 'index-stoergroessen',
    front: 'Störgrößen der Indexmonitore und ihre Richtung?',
    back: 'Hebt den Index: Ketamin, Lachgas, Muskelaktivität.\nSenkt den Index: Muskelrelaxans, hohes Alter, Hypothermie, Hypoglykämie, Ischämie, Dexmedetomidin.\nNicht validiert unter einem Jahr. Ein Wert im Zielbereich schließt Awareness nicht aus.',
  },
  {
    id: 'index-studien',
    front: 'Was zeigen die großen Studien zum EEG-Monitoring?',
    back: 'B-Aware 2004: weniger Awareness bei Hochrisikopatienten.\nBAG-RECALL 2011: kein Vorteil gegenüber Protokoll nach endtidaler Konzentration.\nENGAGES 2019: kein Effekt auf Delir (26,0 vs. 23,0 %).\nBALANCED 2019: BIS 35 vs. 50, kein Unterschied in der Einjahressterblichkeit.',
  },
  {
    id: 'nice',
    front: 'Wem wird Neuromonitoring empfohlen (NICE)?',
    back: 'BIS, E-Entropy oder Narcotrend bei erhöhtem Risiko für Awareness oder für zu tiefe Narkose.\nGenerell bei total intravenöser Anästhesie, weil keine endtidale Konzentration gemessen werden kann.',
  },
  {
    id: 'alpha-alter',
    front: 'Frontales Alpha und Lebensalter?',
    back: 'Erscheint etwa im 4.–5. Lebensmonat, Maximum mit 6–8 Jahren, danach lebenslanger Abfall.\nNiedrige Alpha-Leistung: Marker für geringe kognitive Reserve, Frailty, Delir, höhere Sterblichkeit.\nGroße Streuung bei gleichem Alter.',
  },
  {
    id: 'cdo2',
    front: 'Zerebrales Sauerstoffangebot und Perfusionsdruck?',
    back: 'DO₂ = CBF · 1,34 · Hb · SaO₂.\nCPP = MAP − dem größeren Wert von ICP oder ZVD.\nUntere Autoregulationsgrenze beim kritisch Kranken 40–90 mmHg, individuell verschieden.',
  },
  {
    id: 'ischaemie-eeg',
    front: 'EEG-Kriterien der kritischen Ischämie (Karotischirurgie)?',
    back: 'Abfall der Leistung 8–15 Hz um > 50 % · Zunahme Slow-Delta um > 50 % · breitbandiger Abfall um > 50 % · Suppression.\nTritt auf bei Blutfluss 18–20 statt 50–55 ml · 100 g⁻¹ · min⁻¹.',
  },
  {
    id: 'framework',
    front: 'Vorgehen beim EEG-geführten Management?',
    back: '1. Erwartete Signatur aus Alter, Dosis, Kreislauf, Klinik aufstellen.\n2. Signalqualität sichern.\n3. Rohkurve für den Zustand, Spektrogramm für den Verlauf.\n4. Bei Abweichung: Anfall abklären · Beta-Gamma unter Relaxierung → Dosis hoch · verminderte Aktivität → zuerst Sauerstoffbilanz, dann Sedierung senken.',
  },
  {
    id: 'awareness-zahlen',
    front: 'Häufigkeit gemeldeter Awareness (NAP5)?',
    back: 'Gesamt ≈ 1 : 19 600 · mit Muskelrelaxans 1 : 8 200 · ohne Relaxans 1 : 135 900 · Sectio caesarea 1 : 670.\nStrukturiertes Nachfragen (Brice-Interview) findet zehn- bis hundertfach mehr.',
  },
  {
    id: 'connected-consciousness',
    front: 'Connected consciousness und Technik des isolierten Arms?',
    back: 'Manschette vor Relaxansgabe aufgeblasen, Hand bleibt beweglich und kann auf Aufforderung drücken.\nEtwa 4,6 % reagieren nach Intubation, ohne sich später zu erinnern.\nErinnerungsbildung wird bei niedrigeren Konzentrationen gehemmt als die Reaktionsfähigkeit.',
  },
  {
    id: 'awareness-risiko',
    front: 'Risikofaktoren für Awareness?',
    back: 'Muskelrelaxans · Rapid Sequence Induction · TIVA ohne Neuromonitoring · Sectio · Herz- und Thoraxchirurgie · Übergewicht · schwieriger Atemweg · Toleranz gegenüber Opioiden oder Alkohol · frühere Awareness.\nHauptphasen: Einleitung und Ausleitung, meist unter 5 min.',
  },
  {
    id: 'awareness-nachsorge',
    front: 'Vorgehen nach einem Awareness-Ereignis?',
    back: 'Zuhören und den Bericht als zutreffend behandeln · Protokoll prüfen · erklären, was geschehen ist · Bedauern aussprechen · dokumentieren und melden · psychologische Unterstützung anbieten · Nachtermin vereinbaren · Vermerk für künftige Narkosen.',
  },
  {
    id: 'nozizeption-grundidee',
    front: 'Was messen Nozizeptionsmonitore?',
    back: 'Nicht den Schmerz, sondern die vegetative Antwort auf einen Reiz unter der jeweiligen Analgesie.\nAbgebildet wird das Verhältnis von chirurgischem Reiz und Opioidwirkung.\nEEG-Indices messen dagegen die hypnotische Komponente.',
  },
  {
    id: 'pupillometrie',
    front: 'Pupillometrie zur Nozizeptionsmessung?',
    back: 'Nutzt den Pupillendilatationsreflex auf einen standardisierten elektrischen Reiz.\nJe geringer die Opioidwirkung, desto stärker die Dilatation.\nDirektestes Verfahren, aber umständlich: Messung am geöffneten Auge.',
  },
  {
    id: 'ani-index',
    front: 'Analgesia Nociception Index (ANI): Signal und Störgrößen?',
    back: 'Leitet aus der respiratorischen Herzfrequenzvariabilität den Parasympathikotonus ab; hoher Tonus = geringe nozizeptive Belastung.\nSetzt regelmäßigen Sinusrhythmus voraus.\nUnbrauchbar bei Vorhofflimmern, Schrittmacherstimulation, Atropin und Betablockern.',
  },
  {
    id: 'spi-index',
    front: 'Surgical Pleth Index (SPI): Signal und Störgrößen?',
    back: 'Aus Pulswellenamplitude und Herzfrequenz der Plethysmographie.\nTechnisch anspruchslos, braucht nur einen Fingerclip.\nStörungen durch alles, was die periphere Durchblutung ändert: Vasopressoren, Hypovolämie, Kälte, Lagerung der Hand.',
  },
  {
    id: 'nol-index',
    front: 'Nociception Level Index (NOL)?',
    back: 'Fasst Pulswelle, Hautleitwert, Hauttemperatur und kleinste Bewegungen zusammen.\nRobuster gegen den Ausfall einer einzelnen Eingangsgröße.\nAber nicht gegen Vasopressoren, die mehrere Eingangsgrößen gleichzeitig verschieben.',
  },
  {
    id: 'nozizeption-niedriger-wert',
    front: 'Was bedeutet ein niedriger Nozizeptionsindex?',
    back: 'Nicht automatisch eine gute Einstellung.\nMöglich sind: passende Analgesie, Überdosierung des Opioids oder eine reizarme Operationsphase.\nDerselbe Wert entsteht aus sehr verschiedenen Kombinationen von Reiz und Opioidwirkung.',
  },
  {
    id: 'nozizeption-evidenz',
    front: 'Studienlage zur Steuerung nach Nozizeptionsindex?',
    back: 'Belegt: geringerer intraoperativer Opioidverbrauch, weniger Bewegungen, stabilere Hämodynamik.\nNicht belegt: Vorteil für postoperativen Schmerz, Übelkeit, Verweildauer, Letalität.\nEmpfehlung: Zusatzinformation, keine Zielgröße, die die klinische Einschätzung ersetzt.',
  },
  {
    id: 'opioidfreie-anaesthesie',
    front: 'Opioidsparende und opioidfreie Anästhesie?',
    back: 'Gründe zum Sparen: Übelkeit, Darmatonie, Atemdepression, Juckreiz, Harnverhalt, opioidinduzierte Hyperalgesie (v. a. nach hoch dosiertem Remifentanil).\nErsatz: Regionalverfahren, Nichtopioidanalgetika, Ketamin, Lidocain, Clonidin/Dexmedetomidin, Magnesium.\nPOFA-Studie: weniger opioidbedingte Nebenwirkungen, aber Abbruch wegen schwerer Bradykardien unter Dexmedetomidin.',
  },
  {
    id: 'opioidverzicht-hypnotikabedarf',
    front: 'Warum steigt der Hypnotikabedarf bei Opioidverzicht?',
    back: 'Ohne die analgetische Komponente muss die hypnotische die Reizantwort allein unterdrücken.\nDas EEG zeigt das unmittelbar als flachere Narkose bei gleicher Dosierung.\nDeshalb ergänzen sich EEG- und Nozizeptionsmonitoring.',
  },
]

export default cards
