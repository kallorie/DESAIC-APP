import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'rea-c1',
    front: 'Erkennen des Kreislaufstillstands?',
    back: 'Keine Reaktion, keine normale Atmung.\nSchnappatmung = Stillstand.\nPulskontrolle höchstens 10 s.',
  },
  {
    id: 'rea-c2',
    front: 'Qualität der Thoraxkompression?',
    back: '5–6 cm, 100–120/min, vollständige Entlastung.\nPausen unter 5 s.\nKompressionsanteil über 80 %.',
  },
  {
    id: 'rea-c3',
    front: 'Verhältnis Kompression zu Beatmung?',
    back: '30:2.\nNach Atemwegssicherung: kontinuierlich + 10 Beatmungen/min.',
  },
  {
    id: 'rea-c4',
    front: 'Defibrillierbare Rhythmen?',
    back: 'Kammerflimmern, pulslose VT.\nNicht defibrillierbar: PEA, Asystolie.',
  },
  {
    id: 'rea-c5',
    front: 'Adrenalin im ALS?',
    back: '1 mg i. v./i. o.\nDefibrillierbar: nach dem 3. Schock.\nNicht defibrillierbar: so früh wie möglich.\nDann alle 3–5 min.',
  },
  {
    id: 'rea-c6',
    front: 'Antiarrhythmika bei refraktärem VF?',
    back: 'Amiodaron 300 mg nach 3. Schock, 150 mg nach 5. Schock.\nAlternative: Lidocain 100 mg, dann 50 mg.',
  },
  {
    id: 'rea-c7',
    front: 'Energie des ersten Schocks?',
    back: 'Biphasisch mindestens 150 J (gepulst biphasisch 130–150 J).\nDann steigern; unbekanntes Gerät: maximale Energie.',
  },
  {
    id: 'rea-c8',
    front: 'Elektrodenlage?',
    back: 'Anterolateral: rechts infraklavikulär + links mittlere Axillarlinie.\nVektorwechsel anteroposterior nach 3 erfolglosen Schocks.',
  },
  {
    id: 'rea-c9',
    front: 'Drei Schocks in Folge?',
    back: 'Nur bei beobachtetem, monitorüberwachtem VF mit sofort verfügbarem Defibrillator (Herzkatheter, Herzchirurgie).',
  },
  {
    id: 'rea-c10',
    front: 'Kapnografie während CPR?',
    back: 'Bestätigt Tubuslage.\nZiel etCO₂ ≥ 25 mmHg (3,3 kPa).\nAnstieg: möglicher ROSC.\nNiedriger Wert allein kein Abbruchkriterium.',
  },
  {
    id: 'rea-c11',
    front: 'Intubation in der Reanimation?',
    back: 'Nur Erfahrene, über 95 % Erfolg in 2 Versuchen.\nVideolaryngoskopie bevorzugt.\nPause unter 5 s.',
  },
  {
    id: 'rea-c12',
    front: 'Reversible Ursachen?',
    back: '4 H: Hypoxie, Hypovolämie, Hypo-/Hyperkaliämie (metabolisch), Hypo-/Hyperthermie.\nHITS: Herzbeuteltamponade, Intoxikation, Thromboembolie, Spannungspneumothorax.',
  },
  {
    id: 'rea-c13',
    front: 'ECPR?',
    back: 'VA-ECMO bei ausgewählten Patienten mit refraktärem Stillstand.\nBeobachtet, Laienreanimation, behandelbare Ursache, kurzes Intervall.',
  },
  {
    id: 'rea-c14',
    front: 'Lungenembolie unter Reanimation?',
    back: 'Thrombolyse erwägen, dann CPR 60–90 min fortsetzen.',
  },
  {
    id: 'rea-c15',
    front: 'Perioperativer Kreislaufstillstand: typische Ursachen?',
    back: 'Hypoxie, Blutung, Anaphylaxie, LA-Intoxikation, hoher Spinalblock, Vagusreflex, Überdosierung.',
  },
  {
    id: 'rea-c16',
    front: 'Reanimation in der Schwangerschaft?',
    back: 'Manuelle Linksverlagerung des Uterus.\nNotsectio innerhalb von etwa 5 min, wenn Fundus auf Nabelhöhe (ab etwa 20. SSW).',
  },
  {
    id: 'rea-c17',
    front: 'Synchronisierte Kardioversion: Energien?',
    back: 'Vorhofflimmern: maximal.\nFlattern, PSVT: 70–120 J.\nVT mit Puls: 120–150 J.',
  },
  {
    id: 'rea-c18',
    front: 'Bradykardie mit Warnzeichen?',
    back: 'Atropin 0,5 mg, bis 3 mg.\nDann Isoprenalin oder Adrenalin, Schrittmacher.\nKein Atropin nach HTX oder bei AV-Block mit breitem QRS.',
  },
  {
    id: 'rea-c19',
    front: 'Oxygenierung und Ventilation nach ROSC?',
    back: 'SpO₂ 94–98 %, PaO₂ 10–13 kPa.\nPaCO₂ 4,7–6,0 kPa.\nVT 6–8 ml/kg IBW.',
  },
  {
    id: 'rea-c20',
    front: 'Kreislaufziel nach ROSC?',
    back: 'MAP über 60–65 mmHg.\nKoronarangiographie bei ST-Hebung; sonst CT Kopf bis Becken.',
  },
  {
    id: 'rea-c21',
    front: 'Temperaturkontrolle nach ROSC?',
    back: 'Komatöse Patienten: ≤ 37,5 °C für 36–72 h.\nMilde Hypothermie nicht aktiv aufwärmen.',
  },
  {
    id: 'rea-c22',
    front: 'Prognoseabschätzung: Zeitpunkt?',
    back: 'Frühestens 72 h nach ROSC, nach Ausschluss von Sedierung, Relaxierung, Hypothermie, Stoffwechselstörung.',
  },
  {
    id: 'rea-c23',
    front: 'Prädiktoren einer ungünstigen Prognose?',
    back: 'Pupillen-/Kornealreflex fehlend ≥ 72 h.\nN20 beidseits fehlend ≥ 24 h.\nHochmalignes EEG ≥ 24 h.\nNSE über 60 µg/l (48/72 h).\nStatus myoclonus ≤ 72 h.\nDiffuse Hypoxie in CT/MRT.\nMindestens 2 Befunde.',
  },
  {
    id: 'rea-c24',
    front: 'Medikamentenzugang in der Reanimation?',
    back: 'Peripher-venös, sonst intraossär.\nEndotracheal nicht mehr empfohlen.',
  },
  {
    id: 'rea-tca',
    front: 'Traumatischer Kreislaufstillstand: Vorgehen?',
    back: 'Die vier Ursachen parallel behandeln (HOTT): Hypovolämie, Oxygenierung, Spannungspneumothorax, Tamponade.\nKompression hat keinen Vorrang, weil ein leerer Kreislauf kaum Auswurf erzeugt.',
  },
  {
    id: 'rea-tca-volumen',
    front: 'Traumatischer Kreislaufstillstand: Volumen und Medikamente?',
    back: 'Erythrozyten und Plasma ausgewogen, Tranexamsäure innerhalb von 3 h, Azidose, Hypothermie und Hypokalzämie behandeln.\nKeine großen Kristalloidmengen, Adrenalin zurückhaltend: Es füllt kein Gefäßbett.',
  },
  {
    id: 'rea-thorakostomie',
    front: 'Spannungspneumothorax beim beatmeten Traumapatienten?',
    back: 'Beidseitige Thorakostomie mit Schnitt und Finger, danach Drainagen. Die Nadeldekompression ist zu kurz, knickt ab und verlegt sich.',
  },
  {
    id: 'rea-thorakotomie',
    front: 'Notfallthorakotomie: Zeitfenster und Zweck?',
    back: 'Bis etwa 15 min nach Pulsverlust beim penetrierenden Thoraxtrauma, bis etwa 10 min sonst.\nZweck: Perikard eröffnen, Blutung stillen, offene Herzdruckmassage, Aorta descendens abklemmen. Alternative unterhalb des Zwerchfells: REBOA.',
  },
  {
    id: 'rea-herzchirurgie',
    front: 'Kreislaufstillstand nach Herzchirurgie: erste Schritte?',
    back: 'Kammerflimmern: drei Schocks hintereinander vor der Kompression.\nAsystolie oder Bradykardie: Schrittmacher auf DOO oder VVO, Kabel prüfen.\nDann reversible Ursachen: Tamponade, Blutung, Graftverschluss, Pneumothorax.',
  },
  {
    id: 'rea-resternotomie',
    front: 'Resternotomie nach Herzchirurgie: Zeitziel?',
    back: 'Etwa 5 min nach erfolglosen Erstmaßnahmen, am Bett mit bereitliegendem Set und verteilten Rollen. Danach offene Herzdruckmassage, Blutstillung, ggf. ECMO.',
  },
  {
    id: 'rea-adrenalin-herzchir',
    front: 'Warum Adrenalin nach Herzchirurgie zurückhalten?',
    back: 'Der schlagartige Widerstandsanstieg belastet frische Anastomosen und kann eine Blutung auslösen; außerdem verschleiert er die Beurteilung der Füllung. Katecholamine klein und titriert unter arterieller Druckmessung.',
  },
  {
    id: 'rea-commotio',
    front: 'Commotio cordis?',
    back: 'Kammerflimmern durch stumpfen Thoraxschlag in der vulnerablen Phase der Repolarisation. Behandlung nach gewöhnlichem ALS-Algorithmus mit sofortiger Defibrillation.',
  },
]

export default cards
