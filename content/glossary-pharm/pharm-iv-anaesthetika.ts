import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel pharm-iv-anaesthetika erklärt.
 * chapter ist stets 'pharm-iv-anaesthetika', section die Id der erklärenden ##-Überschrift.
 */

const C = 'pharm-iv-anaesthetika'

const S1 = 'angriffspunkte-gaba-a-und-nmda'
const S2 = 'warum-die-einzeldosis-endet-umverteilung'
const S3 = 'propofol'
const S4 = 'thiopental-und-etomidat'
const S5 = 'ketamin-und-esketamin'
const S6 = 'benzodiazepine-und-remimazolam'
const S7 = 'tiva-zielsteuerung-und-die-wahl-beim-kranken-patienten'
const S8 = 'alpha-2-agonisten-clonidin-und-dexmedetomidin'
const S9 = 'dosierung-nach-gewicht-alter-und-organfunktion'

export const entries: GlossaryEntry[] = [
  {
    term: 'Positive allosterische Modulation',
    aliases: ['positiver Modulator'],
    chapter: C,
    section: S1,
    short: 'Verstärkung der Wirkung des körpereigenen Überträgerstoffs ohne eigene Öffnung des Kanals; verschiebt die Kurve nach links.',
  },
  {
    term: 'Direkte Kanalöffnung',
    aliases: ['direct gating'],
    chapter: C,
    section: S1,
    short: 'Öffnung des Chloridkanals durch Propofol, Etomidat oder Barbiturate auch ohne GABA; erklärt die fehlende Wirkobergrenze.',
  },
  {
    term: 'NMDA-Rezeptor',
    aliases: ['N-Methyl-D-Aspartat-Rezeptor'],
    chapter: C,
    section: S1,
    short: 'Glutamatgesteuerter Kationenkanal; Ketamin blockiert ihn nichtkompetitiv von innen und dämpft so die erregende Übertragung.',
  },
  {
    term: 'Flumazenil',
    aliases: ['Benzodiazepinantagonist'],
    chapter: C,
    section: S1,
    short: 'Kompetitiver Antagonist an der Benzodiazepin-Bindungsstelle; wirkt kürzer als die meisten Benzodiazepine, daher Nachsedierung möglich.',
  },
  {
    term: 'Hysterese zwischen Plasma und Wirkort',
    aliases: ['Plasma-Wirkort-Hysterese'],
    chapter: C,
    section: S2,
    short: 'Zeitlicher Abstand zwischen Konzentration im Blut und Wirkung am Effektort, beschrieben durch die Konstante ke0.',
  },
  {
    term: 'Propofol-Infusionssyndrom',
    aliases: ['PRIS', 'propofol-related infusion syndrome'],
    chapter: C,
    section: S3,
    short: 'Mitochondriale Störung bei hoher Rate über lange Zeit: Azidose, Bradykardie, Rhabdomyolyse, Hypertriglyzeridämie, Nierenversagen.',
  },
  {
    term: 'Carnitin-Palmitoyltransferase',
    aliases: ['CPT-1'],
    chapter: C,
    section: S3,
    short: 'Enzym für den Transport langkettiger Fettsäuren in das Mitochondrium; von Propofol in toxischer Konzentration gehemmt.',
  },
  {
    term: 'Außerhepatische Clearance',
    aliases: ['extrahepatischer Abbau'],
    chapter: C,
    section: S3,
    short: 'Abbau außerhalb der Leber, bei Propofol in Lunge, Niere und Dünndarm; erklärt die Clearance oberhalb der Leberdurchblutung.',
  },
  {
    term: '11β-Hydroxylase',
    aliases: ['CYP11B1'],
    chapter: C,
    section: S4,
    short: 'Letzter Schritt der Kortisolsynthese; von Etomidat schon nach einer Einleitungsdosis für Stunden gehemmt.',
  },
  {
    term: 'Akute intermittierende Porphyrie',
    aliases: ['Porphyrie'],
    chapter: C,
    section: S4,
    short: 'Störung der Hämsynthese; Barbiturate induzieren die δ-Aminolävulinsäure-Synthase und können eine Krise auslösen.',
  },
  {
    term: 'Intraarterielle Fehlinjektion',
    aliases: ['arterielle Fehlinjektion'],
    chapter: C,
    section: S4,
    short: 'Versehentliche Gabe in eine Arterie; bei Thiopental Kristallbildung mit Gefäßspasmus und Nekrose.',
  },
  {
    term: 'Dissoziative Anästhesie',
    aliases: ['dissociative anaesthesia'],
    chapter: C,
    section: S5,
    short: 'Zustand unter Ketamin: offene Augen, erhaltener Tonus und Atemantrieb, aber keine Reaktion auf Reize.',
  },
  {
    term: 'Esketamin',
    aliases: ['S-Ketamin'],
    chapter: C,
    section: S5,
    short: 'S-Enantiomer von Ketamin mit etwa doppelter Wirkstärke; die Dosis halbiert sich gegenüber dem Racemat.',
  },
  {
    term: 'Aufwachreaktion',
    aliases: ['emergence phenomena'],
    chapter: C,
    section: S5,
    short: 'Lebhafte Träume, Unruhe und Halluzinationen beim Erwachen aus einer Ketaminnarkose; mit einem Benzodiazepin zu dämpfen.',
  },
  {
    term: 'CNS7054',
    aliases: ['Remimazolam-Metabolit'],
    chapter: C,
    section: S6,
    short: 'Praktisch unwirksamer Carbonsäuremetabolit von Remimazolam, entstanden durch Spaltung über Gewebsesterasen.',
  },
  {
    term: 'Organunabhängige Elimination',
    aliases: ['organunabhängiger Abbau'],
    chapter: C,
    section: S6,
    short: 'Abbau durch Esterasen im Gewebe statt durch Leber oder Niere; macht die Erholung von Infusionsdauer und Organfunktion unabhängig.',
  },
  {
    term: '1-Hydroxymidazolam',
    aliases: ['Midazolam-Metabolit'],
    chapter: C,
    section: S6,
    short: 'Wirksamer Metabolit von Midazolam; sein Glucuronid häuft sich bei Niereninsuffizienz an und verlängert das Erwachen.',
  },
  {
    term: 'Totale intravenöse Anästhesie',
    aliases: ['TIVA'],
    chapter: C,
    section: S7,
    short: 'Narkose allein mit intravenösen Substanzen, stets aus Hypnotikum und Opioid; ohne endtidale Messgröße für die Dosis.',
  },
  {
    term: 'Zielgesteuerte Infusion',
    aliases: ['TCI', 'target-controlled infusion'],
    chapter: C,
    section: S7,
    short: 'Pumpensteuerung nach einem pharmakokinetischen Modell auf eine Zielkonzentration, heute meist am Effektort.',
  },
  {
    term: 'Eleveld-Modell',
    aliases: ['Eleveld'],
    chapter: C,
    section: S7,
    short: 'Pharmakokinetisches Propofolmodell mit der größten Datenbasis und allometrischer Skalierung; für ein breites Patientenfeld geeignet.',
  },
  {
    term: 'Schnider-Modell',
    aliases: ['Schnider'],
    chapter: C,
    section: S7,
    short: 'Propofolmodell mit Alter, Größe und Magermasse als Kovariaten und fester Zeit bis zum Wirkmaximum.',
  },
  {
    term: 'Marsh-Modell',
    aliases: ['Marsh'],
    chapter: C,
    section: S7,
    short: 'Einfachstes Propofolmodell, nur mit dem Körpergewicht als Kovariate; im modifizierten Modell ke0 1,21 min⁻¹.',
  },
  {
    term: 'α₂-Agonist',
    aliases: ['Alpha-2-Agonist', 'Alpha-2-Agonisten'],
    chapter: C,
    section: S8,
    short: 'Substanz, die präsynaptische α₂-Rezeptoren im Locus coeruleus besetzt: Sedierung, Anxiolyse, Analgesie und Sympathikolyse ohne wesentliche Atemdepression.',
  },
  {
    term: 'Erweckbare Sedierung',
    aliases: ['kooperative Sedierung', 'arousable sedation'],
    chapter: C,
    section: S8,
    short: 'Dem Non-REM-Schlaf ähnlicher Zustand unter α₂-Agonisten: Der Patient reagiert auf Ansprache, befolgt Aufforderungen und schläft danach wieder ein.',
  },
  {
    term: 'Biphasische Kreislaufantwort',
    aliases: ['biphasische Druckwirkung', 'paradoxe Hypertonie'],
    chapter: C,
    section: S8,
    short: 'Nach raschem Bolus eines α₂-Agonisten kurz Vasokonstriktion mit Hypertonie und Reflexbradykardie, danach zentrale Sympathikolyse mit Blutdruckabfall.',
  },
  {
    term: 'α₂B-Rezeptor',
    aliases: ['postsynaptischer α₂B-Rezeptor'],
    chapter: C,
    section: S8,
    short: 'Rezeptorsubtyp der Gefäßmuskulatur; bei hoher Konzentration α₁-artig wirksam und damit Ursache der paradoxen Hypertonie nach Bolus.',
  },
  {
    term: 'α₂-Selektivität',
    aliases: ['Selektivitätsverhältnis α₂/α₁'],
    chapter: C,
    section: S8,
    short: 'Verhältnis der Affinität zu α₂ gegenüber α₁: Clonidin rund 200:1, Dexmedetomidin rund 1600:1.',
  },
  {
    term: 'Dexmedetomidin ohne Bolus',
    aliases: ['bolusfreier Beginn'],
    chapter: C,
    section: S8,
    short: 'Heutige Praxis, die Infusion mit 0,2 bis 1,4 µg/kg/h ohne Ladedosis zu beginnen, weil der Bolus Hypertonie und ausgeprägte Bradykardie auslöst.',
  },
  {
    term: 'Gewichtsbezug der Dosis',
    aliases: ['Dosisbezugsgewicht', 'dosing weight'],
    chapter: C,
    section: S9,
    short: 'Festlegung, auf welche der vier Gewichtsgrößen eine mg/kg-Angabe bezogen wird; je nach Substanz tatsächliches, ideales, mageres oder angepasstes Gewicht.',
  },
  {
    term: 'Dosierung nach Magermasse',
    aliases: ['Einleitung nach fettfreier Masse'],
    chapter: C,
    section: S9,
    short: 'Bezug für Einleitungsdosen von Propofol, Thiopental und Remifentanil, weil das initiale Verteilungsvolumen vom gut durchbluteten mageren Gewebe bestimmt wird.',
  },
  {
    term: 'Succinylcholin nach tatsächlichem Gewicht',
    aliases: ['Ausnahme Succinylcholin'],
    chapter: C,
    section: S9,
    short: 'Einzige Substanz, die bei Adipositas nach der gewogenen Masse dosiert wird, weil Plasmacholinesterase-Aktivität und extrazelluläres Volumen mit ihr zunehmen.',
  },
  {
    term: 'Injektionsgeschwindigkeit',
    aliases: ['Titrationsgeschwindigkeit'],
    chapter: C,
    section: S9,
    short: 'Beim Kreislaufinstabilen ebenso entscheidend wie die Dosis: langsame Titration halbiert den Druckabfall bei der Einleitung.',
  },
  {
    term: 'Erhöhte zerebrale Empfindlichkeit im Alter',
    aliases: ['pharmakodynamische Altersänderung'],
    chapter: C,
    section: S9,
    short: 'Hauptgrund der Dosisreduktion um 30 bis 50 Prozent beim alten Patienten: Dieselbe Wirkortkonzentration erzeugt eine tiefere Narkose.',
  },
  {
    term: 'Dosisreduktion im Schock',
    aliases: ['Einleitung beim Schockpatienten'],
    chapter: C,
    section: S9,
    short: 'Ein Viertel bis die Hälfte der üblichen Dosis, langsam injiziert: kleines zentrales Verteilungsvolumen und erhöhter Hirnanteil am Herzzeitvolumen.',
  },
]
