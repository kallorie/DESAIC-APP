import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'ischaemie-typen',
    front: 'Perioperativer Myokardinfarkt: Mechanismen?',
    back: 'Typ 1: Plaqueruptur mit Koronarthrombose.\nTyp 2 (häufiger): Missverhältnis von O₂-Angebot und -Bedarf durch Tachykardie, Hypotension, Hypertension, Anämie, Hypoxie.',
  },
  {
    id: 'ischaemie-stumm',
    front: 'Warum werden perioperative Infarkte übersehen?',
    back: 'Sie verlaufen unter Narkose, Analgesie und bei Diabetes häufig ohne Schmerz. Troponinkontrolle bei Risikopatienten.',
  },
  {
    id: 'mins',
    front: 'MINS?',
    back: 'Myocardial injury after noncardiac surgery: postoperativer Troponinanstieg ischämischer Ursache, meist ohne Symptome; etwa doppelte Letalität.',
  },
  {
    id: 'stent-fristen',
    front: 'Elektive Operation nach Koronarintervention: Fristen?',
    back: 'Ballondilatation: 2 Wochen.\nUnbeschichteter Stent: 30 Tage.\nDES: möglichst 6–12 Monate (bei neuen Stents ggf. 3–6 Monate).',
  },
  {
    id: 'p2y12',
    front: 'Pausen der P2Y₁₂-Hemmer?',
    back: 'Clopidogrel und Ticagrelor 5 Tage, Prasugrel 7 Tage. ASS möglichst weiter. Entscheidung interdisziplinär.',
  },
  {
    id: 'poise',
    front: 'POISE-Studie?',
    back: 'Neubeginn hochdosierter Betablocker kurz vor der Operation: weniger Infarkte, aber mehr Hypotension, Schlaganfall und Letalität.',
  },
  {
    id: 'ischaemie-therapie',
    front: 'Intraoperative Ischämie: Therapie?',
    back: 'Frequenz senken, Perfusionsdruck halten, Hb und O₂ sichern, Normothermie, Nitroglycerin oder Betablocker, OP begrenzen, Kardiologie.',
  },
  {
    id: 'ioh-def',
    front: 'Intraoperative Hypotension: Definition?',
    back: 'Abfall um mehr als 20 % vom Ausgangswert oder MAD unter 65 mmHg. Schon kurze Phasen unter 55 mmHg: Nieren- und Myokardschaden.',
  },
  {
    id: 'ioh-ursachen',
    front: 'Ursachen der intraoperativen Hypotension?',
    back: 'Anästhetika nach Einleitung, Hypovolämie, rückenmarknahe Blockade, Lagerung, Arrhythmie, Ischämie, ACE-Hemmer; selten Anaphylaxie, Embolie, Spannungspneumothorax, Tamponade.',
  },
  {
    id: 'hypertension',
    front: 'Ursachen der intraoperativen Hypertension?',
    back: 'Zu flache Narkose, Schmerz, Hypoxie, Hyperkapnie, volle Blase, abgesetzte Antihypertensiva, Phäochromozytom, Hyperthyreose, maligne Hyperthermie.',
  },
  {
    id: 'hypoxie-gruppen',
    front: 'Hypoxämie unter Beatmung: Ursachengruppen?',
    back: '1. Gerät und Gasversorgung\n2. Atemweg und Tubus\n3. Lunge\n4. Kreislauf (niedriges HZV, Embolie, Shunt)',
  },
  {
    id: 'hypoxie-erst',
    front: 'Hypoxämie unter Beatmung: erste Schritte?',
    back: 'FiO₂ 1,0, Handbeatmung mit Beutel, Hilfe rufen; dann Kapnographie, Tubuslage, Auskultation, absaugen, Kreislauf prüfen.',
  },
  {
    id: 'atelektasen',
    front: 'Atelektasen in Narkose?',
    back: 'Bei etwa 90 %, bis 15–20 % des Lungenvolumens. Ursachen: Kompression, Resorption (hohe FiO₂), Surfactantverlust. Therapie: Rekrutierung (40 cmH₂O, 15–20 s) und PEEP.',
  },
  {
    id: 'hyperkapnie',
    front: 'Ursachen der Hyperkapnie?',
    back: 'Hypoventilation, vermehrte Produktion (Fieber, Sepsis, Shivering, MH, CO₂-Insufflation), Rückatmung (Absorber erschöpft, Ventil defekt).',
  },
  {
    id: 'etco2-null',
    front: 'Kein CO₂ in der Kapnographie?',
    back: 'Ösophageale Intubation, Diskonnektion, Atemwegsverlegung, Kreislaufstillstand, Gerätefehler.',
  },
  {
    id: 'etco2-abfall',
    front: 'Plötzlicher Abfall des etCO₂?',
    back: 'Embolie (Thrombus, Luft, Fett, Fruchtwasser), Low Output, massive Hypotension; teilweise Diskonnektion oder Leckage.',
  },
  {
    id: 'bronchospasmus',
    front: 'Bronchospasmus: Zeichen und Therapie?',
    back: 'Giemen oder stiller Thorax, steigender Spitzendruck, Haifischflosse in der Kapnographie, verlängerte Exspiration, Hypoxämie.\nFiO₂ 1,0, Narkose vertiefen (Propofol, Volatila), β₂-Mimetika inhalativ, Steroide, Magnesium 1–2 g, Adrenalin.\nBeatmung mit niedriger Frequenz und langer Exspiration.',
  },
  {
    id: 'aspiration',
    front: 'Aspiration: Häufigkeit und Vorgehen?',
    back: 'Etwa 2–5 auf 10.000 Narkosen, vor allem bei Einleitung und Ausleitung; gehäuft bei Notfällen, Ileus, Adipositas, Schwangerschaft.\nKopftieflage, Absaugen vor Beatmung, Intubation, bronchoskopische Entfernung fester Partikel.\nKeine Lavage mit großem Volumen, keine prophylaktischen Antibiotika, keine Steroide.',
  },
  {
    id: 'lungenoedem',
    front: 'Ursachen des perioperativen Lungenödems?',
    back: 'Kardiogen (Ischämie, Herzinsuffizienz), Überwässerung, Unterdrucködem nach Laryngospasmus, TRALI, Sepsis, Aspiration.',
  },
  {
    id: 'pneumothorax',
    front: 'Pneumothorax unter Beatmung?',
    back: 'Rasch Spannungspneumothorax: Druck ↑, Hypoxämie, Hypotension, einseitig kein Atemgeräusch, kein Lungengleiten. Sofort entlasten. Kein Lachgas.',
  },
  {
    id: 'nerven',
    front: 'Lagerungsbedingte Nervenschäden und ihr Schutz?',
    back: 'N. ulnaris (Ellenbogen, pronierter Unterarm), Plexus brachialis (Abduktion über 90°), N. peronaeus (Fibulaköpfchen, Steinschnittlage).\nAbduktion unter 90°, Unterarm supiniert oder neutral, Ellenbogen polstern.\nKopf nicht stark zur Gegenseite drehen.',
  },
  {
    id: 'steinschnitt',
    front: 'Steinschnittlage: Risiken?',
    back: 'N. peronaeus (Druck), N. ischiadicus (Hüftbeugung), Kompartmentsyndrom des Unterschenkels, besonders über 2 h.',
  },
  {
    id: 'beachchair',
    front: 'Beach-Chair-Position: Gefahr?',
    back: 'Gehirn über Messniveau: Perfusionsdruck auf Höhe des äußeren Gehörgangs beziehen, sonst zerebrale Ischämie.',
  },
  {
    id: 'visus',
    front: 'Postoperativer Visusverlust?',
    back: 'Meist ischämische Optikusneuropathie; Risiko: Wirbelsäulenchirurgie in Bauchlage, langer Eingriff, hoher Blutverlust, Herzchirurgie, Anämie, Hypotension.',
  },
  {
    id: 'virchow',
    front: 'Virchow-Trias?',
    back: 'Stase, Endothelschaden, Hyperkoagulabilität. Alle drei werden durch Operation und Immobilisation aktiviert.',
  },
  {
    id: 'vte-prophylaxe',
    front: 'VTE-Prophylaxe?',
    back: 'Alle: Frühmobilisation, Bewegung, Hydratation. Ab mittlerem Risiko: NMH, ergänzt mechanisch. Thrombozyten kontrollieren (HIT II nach 5–14 Tagen).',
  },
  {
    id: 'lae',
    front: 'Intraoperative Lungenembolie?',
    back: 'etCO₂ ↓, RR ↓, Tachykardie, Hypoxämie, Rechtsherzbelastung im Echo. Therapie: O₂, Noradrenalin, Inotropika, Heparin, bei Kreislaufversagen Lyse.',
  },
  {
    id: 'vae',
    front: 'Venöse Luftembolie: Risiko und Therapie?',
    back: 'OP-Gebiet über Herzniveau: sitzende Kraniotomie (20–40 %), Schulter, Wirbelsäule, Leber, Sectio, ZVK-Anlage und -Entfernung.\nOperateur informieren, Wunde fluten, Lachgas stoppen, FiO₂ 1,0.\nOP-Gebiet unter Herzniveau, Jugularvenen komprimieren, Luft über ZVK aspirieren, Kreislauf stützen.',
  },
  {
    id: 'medfehler-haeufigkeit',
    front: 'Wie häufig sind Medikationsfehler, und warum gerade in der Anästhesie?',
    back: 'Etwa jede 130. bis 200. Anästhesie, zwei Drittel der Anästhesisten berichten mindestens einen.\nVerordnen, Aufziehen, Etikettieren und Geben liegen in einer Hand.\nDie Kontrolle durch Pflege und Apotheke entfällt.\nDazu kleine therapeutische Breite, Verdünnungen im Kopf, ähnliche Ampullen.',
  },
  {
    id: 'medfehler-arten',
    front: 'Welche Fehlerarten gibt es, und welche ist die gefährlichste?',
    back: 'Häufig: falsche Dosis (30 %), falsche Substanz (25 %), Auslassung, Wiederholung.\nGefährlichste: falscher Applikationsweg, vor allem rückenmarknah, meist nicht behandelbar.\nGegenmaßnahme: eigene Ansätze, eigene Lagerung, eigene Vorbereitung.\nDasselbe gilt für konzentrierte Elektrolyte und Zytostatika.',
  },
  {
    id: 'medfehler-schranken',
    front: 'Welche Schranken senken Medikationsfehler belegbar?',
    back: 'Genormte Etiketten nach ISO 26825: gelb Hypnotika, blau Opioide, rot Relaxanzien, violett Vasopressoren.\nFertigspritzen: beseitigen Aufziehen und Verdünnen ganz.\nLaut gesprochene Doppelkontrolle bei Hochrisikosubstanzen.\nBarcode-Scannen mit akustischer Rückmeldung vor der Gabe.',
  },
  {
    id: 'medfehler-patzer',
    front: 'Warum hilft gegen Spritzenverwechslungen keine Ermahnung?',
    back: 'Sie sind Patzer: Fehler der Ausführung bei richtiger Absicht.\nPatzer treten gerade bei automatisierten Handlungen auf.\nDagegen hilft nur eine veränderte Umgebung: Farbe, Griff, unpassende Ansätze, entfallene Schritte.\nGegen Irrtümer, also Fehler der Absicht, helfen Wissen und Standards.',
  },
  {
    id: 'zahnschaden-risiko',
    front: 'Zahnschaden: Häufigkeit, Mechanismus, Risiko?',
    back: 'Etwa 1 : 1.000 bis 1 : 4.500 Narkosen; häufigste Ursache von Haftpflichtansprüchen.\nMechanismus: Laryngoskop wird gegen die obere Zahnreihe gekippt, Oberkieferfront als Hebellager.\nRisiko: Parodontitis, Kronen, wurzelbehandelte und einzelstehende Zähne.\nDazu Mallampati III–IV, enge Mundöffnung, Notfall, Unerfahrenheit, mehrfache Versuche.',
  },
  {
    id: 'zahnschaden-vorgehen',
    front: 'Was tun nach einem Zahnschaden?',
    back: 'Fragment suchen: Mund, Rachen, Tubus; fehlt es, Thorax und Hals röntgen.\nBei Verdacht auf Aspiration Bronchoskopie noch in Narkose.\nAvulsierten Zahn feucht aufbewahren: Zahnrettungsbox, Milch oder NaCl, nie trocken, nie Wasser.\nAm selben Tag zahnärztlich vorstellen, offen informieren, dokumentieren, melden.',
  },
  {
    id: 'mundrachen-weichteile',
    front: 'Welche Weichteilschäden drohen bei der Intubation?',
    back: 'Eingeklemmte Unterlippe zwischen Spatel und Zahnreihe: häufigste Verletzung.\nDruckschaden der Zunge mit Taubheit und Geschmacksstörung, meist vorübergehend.\nHalsschmerz bei bis zur Hälfte der Intubierten: Tubusgröße, Cuffdruck, Zahl der Versuche.\nSelten Hypopharynx- oder Ösophagusperforation: Halsschmerz, Hautemphysem, Fieber.',
  },
]

export default cards
