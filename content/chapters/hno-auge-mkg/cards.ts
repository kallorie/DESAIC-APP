import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'ha-geteilt',
    front: 'Geteilter Atemweg: Gefahren?',
    back: 'Spät erkannte Diskonnektion, Dislokation, Abknicken; eingeschränkter Zugang zum Kopf.',
  },
  {
    id: 'ha-nasal-ki',
    front: 'Kontraindikationen der nasalen Intubation?',
    back: 'Schädelbasis- und Mittelgesichtsfrakturen (Le Fort II/III), schwere Gerinnungsstörung.',
  },
  {
    id: 'ha-nasal-tech',
    front: 'Nasale Intubation: Technik?',
    back: 'Abschwellende Tropfen, angewärmter Tubus, Magill-Zange unter Laryngoskopie.',
  },
  {
    id: 'ha-submental',
    front: 'Submentale Intubation?',
    back: 'Oraler Tubus durch den Mundboden ausgeleitet; wenn oral und nasal nicht möglich.',
  },
  {
    id: 'ha-rae',
    front: 'RAE-Tubus?',
    back: 'Vorgeformter Tubus, der den Schlauch aus dem Operationsfeld führt.',
  },
  {
    id: 'ha-flex-lma',
    front: 'Flexible Larynxmaske: Vorteile und Nachteile?',
    back: 'Freies Operationsfeld, Schutz vor Blut von oben; Verlagerung durch Mundsperrer möglich.',
  },
  {
    id: 'ha-tamponade',
    front: 'Rachentamponade: Sicherheitsregel?',
    back: 'Dokumentieren, sichtbar vermerken, vor Extubation unter Sicht entfernen.',
  },
  {
    id: 'ha-mmf',
    front: 'Mandibulo-maxilläre Fixierung: Extubation?',
    back: 'Wach mit Schutzreflexen, Drahtschere am Bett, PONV-Prophylaxe.',
  },
  {
    id: 'ha-feuerdreieck',
    front: 'Feuerdreieck im Atemweg?',
    back: 'Oxidationsmittel (O₂, N₂O), Brennstoff (Tubus, Tupfer), Zündquelle (Laser, Kauter).',
  },
  {
    id: 'ha-laser-prev',
    front: 'Laserchirurgie: Brandprävention?',
    back: 'FiO₂ ≤ 0,3 (Zwißler: ≤ 0,4), kein N₂O, Lasertubus, Cuff mit gefärbtem NaCl, feuchte Kompressen.',
  },
  {
    id: 'ha-brand',
    front: 'Atemwegsbrand: Sofortmaßnahmen?',
    back: 'Laser und Gas stoppen, Tubus raus, NaCl in den Rachen, Maskenbeatmung, Bronchoskopie, Reintubation.',
  },
  {
    id: 'ha-laser-auge',
    front: 'Laser: Schutz der Augen?',
    back: 'Wellenlängenspezifische Schutzbrillen für Personal, Abdeckung der Patientenaugen.',
  },
  {
    id: 'ha-mls',
    front: 'Mikrolaryngoskopie: Narkose?',
    back: 'TIVA mit Propofol und Remifentanil, tiefe Relaxierung, dünner Mikrolaryngealtubus oder Jet.',
  },
  {
    id: 'ha-hfjv',
    front: 'Hochfrequenz-Jetventilation: Einstellungen?',
    back: 'Etwa 100–150/min, Arbeitsdruck 1,5–2,5 bar, FiO₂ nach Sättigung.',
  },
  {
    id: 'ha-jet-ki',
    front: 'Jetventilation: Hauptgefahr und Kontraindikation?',
    back: 'Barotrauma bei behindertem Abfluss; kontraindiziert bei weniger als 20 % Restlumen.',
  },
  {
    id: 'ha-jet-co2',
    front: 'CO₂-Kontrolle unter Jetventilation?',
    back: 'BGA, transkutan oder intermittierende Messung über Tubus oder Maske.',
  },
  {
    id: 'ha-tonsill',
    front: 'Nachblutung nach Tonsillektomie: Zeitpunkte?',
    back: 'Früh in den ersten 6 h oder spät um den 5.–7. Tag.',
  },
  {
    id: 'ha-tonsill-einl',
    front: 'Nachblutung nach Tonsillektomie: Einleitung?',
    back: 'Volumen zuerst, nicht nüchtern, zwei Sauger, erfahrenes Team, Videolaryngoskop.',
  },
  {
    id: 'ha-epiglottitis',
    front: 'Epiglottitis: Vorgehen?',
    back: 'Patient sitzen lassen, keine Inspektion, Einleitung im OP mit Tracheotomiebereitschaft.',
  },
  {
    id: 'ha-tumor',
    front: 'Obstruierender Larynxtumor: Atemwegsstrategie?',
    back: 'Spontanatmung erhalten; wache flexible Intubation oder wache Tracheotomie.',
  },
  {
    id: 'ha-iod-normal',
    front: 'Normaler Augeninnendruck?',
    back: '10–21 mmHg.',
  },
  {
    id: 'ha-iod-hoch',
    front: 'Was steigert den Augeninnendruck?',
    back: 'Husten, Pressen, Laryngoskopie, Hyperkapnie, Hypoxie, venöse Stauung, Bulbusdruck, Succinylcholin.',
  },
  {
    id: 'ha-iod-tief',
    front: 'Was senkt den Augeninnendruck?',
    back: 'Fast alle Anästhetika, Hypokapnie, Mannitol, Acetazolamid.',
  },
  {
    id: 'ha-sux-iod',
    front: 'Succinylcholin und Augeninnendruck?',
    back: 'Anstieg bis 8 mmHg für einige Minuten; Präkurarisierung verhindert es nicht sicher.',
  },
  {
    id: 'ha-okr',
    front: 'Okulokardialer Reflex: Bahnen und Auslöser?',
    back: 'N. trigeminus zu N. vagus; Zug an Augenmuskeln, Bulbusdruck, Retrobulbärinjektion.',
  },
  {
    id: 'ha-okr-ther',
    front: 'Okulokardialer Reflex: Therapie?',
    back: 'Reiz beenden, Narkose vertiefen, Oxygenierung prüfen, Atropin bei Persistenz.',
  },
  {
    id: 'ha-gase',
    front: 'Intraokulare Gase: Verweildauer?',
    back: 'Luft wenige Tage, SF₆ etwa 2 Wochen, C₃F₈ etwa 6–8 Wochen.',
  },
  {
    id: 'ha-lachgas-auge',
    front: 'Warum kein Lachgas bei intraokularem Gas?',
    back: 'N₂O diffundiert in die Blase, sie dehnt sich aus, Druckanstieg und Netzhautischämie.',
  },
  {
    id: 'ha-topika',
    front: 'Systemische Wirkungen von Augentropfen?',
    back: 'Betablocker: Bradykardie; Phenylephrin: Hypertonie; Echothiophat: Cholinesterasehemmung.',
  },
  {
    id: 'ha-retro',
    front: 'Retrobulbärblock: Komplikationen?',
    back: 'Retrobulbäre Blutung, Bulbusperforation, Optikusschaden, intravasale Injektion, Hirnstammanästhesie.',
  },
  {
    id: 'ha-hirnstamm',
    front: 'Hirnstammanästhesie: Zeichen?',
    back: 'Minuten nach Block: Bewusstseinsstörung, Apnoe, Kreislaufinstabilität, Amaurose des Gegenauges.',
  },
  {
    id: 'ha-subtenon',
    front: 'Sub-Tenon-Block?',
    back: 'Stumpfe Kanüle unter die Tenon-Kapsel; wirksam, sicher, auch unter Antikoagulation.',
  },
  {
    id: 'ha-offenes-auge',
    front: 'Offene Augenverletzung: Einleitung?',
    back: 'Ileuseinleitung mit Rocuronium hoch dosiert und Propofol, kein Druck auf das Auge, kein Etomidat.',
  },
  {
    id: 'ha-mundsperrer',
    front: 'Gefahr beim Einsetzen des Mundsperrers?',
    back: 'Tubus rutscht endobronchial oder heraus; nach jeder Bewegung am Spatel Lage kontrollieren.',
  },
  {
    id: 'ha-tonsillotomie',
    front: 'Warum Tonsillotomie statt Tonsillektomie bei kleinen Kindern?',
    back: 'Kapsel bleibt erhalten, deutlich weniger Nachblutungen, die zu Hause letal verlaufen können.',
  },
  {
    id: 'ha-tonsil-ponv',
    front: 'PONV nach Adenotonsillektomie?',
    back: 'Bis 81 %; Ondansetron 0,1 mg/kg besser als Metoclopramid; Dexamethason bei Kindern wegen Nachblutung umstritten.',
  },
  {
    id: 'ha-tonsil-analgesie',
    front: 'Analgesie nach Adenotomie beim Kind?',
    back: 'Eiskrawatte, Paracetamol rektal initial 40–60 mg/kg (max. 100 mg/kg je Tag); NSAR erst nach sicherer Blutstillung, kein Codein.',
  },
  {
    id: 'ha-osa-kind',
    front: 'Kind mit OSAS: perioperative Konsequenz?',
    back: 'Opioide reduziert titrieren, kein Codein, stationäre Überwachung mit Pulsoxymetrie bei Alter unter 3 Jahren, schwerer OSA, Adipositas, Komorbidität.',
  },
  {
    id: 'ha-nachblutung-einleitung',
    front: 'Einleitung bei Tonsillennachblutung?',
    back: 'Erst Volumen über zwei großlumige Zugänge, Blutprodukte bereit; RSI mit reduzierter Hypnotikadosis, zwei Absaugungen, kleinerer Tubus.',
  },
  {
    id: 'ha-n2o-mittelohr',
    front: 'Lachgas und Mittelohrdruck?',
    back: 'Anstieg auf etwa 375 mmHg in 30 min, nach Abstellen Unterdruck bis −285 mmHg in 75 min; Plastik kann sich lösen.',
  },
  {
    id: 'ha-n2o-regel',
    front: 'Regel für Lachgas bei Ohreingriffen?',
    back: 'Verzichten oder höchstens 50 Vol.-% und 15 min vor Verschluss abstellen; auch bei Folgenarkose binnen 4 Wochen meiden.',
  },
  {
    id: 'ha-fazialis',
    front: 'Fazialismonitoring: Narkoseführung?',
    back: 'Keine Nachrelaxierung nach Intubation; Bewegungsfreiheit über ausreichende Narkosetiefe verhindern.',
  },
  {
    id: 'ha-bera',
    front: 'BERA beim Säugling: Anästhesie?',
    back: 'Bis 60 min absolute Ruhe nötig; Allgemeinanästhesie liefert bessere Ergebnisse als Sedierung, sonst Propofol 2–3 mg/kg Bolus, 3–5 mg/kg/h.',
  },
  {
    id: 'ha-tracheotomie',
    front: 'Elektive Tracheotomie: anästhesiologische Schritte?',
    back: 'Tubus unter Sicht zurückziehen, Spitze oberhalb des Stomas im Larynx belassen; FiO₂ senken, Koagulation pausieren, Lage kapnographisch bestätigen.',
  },
  {
    id: 'ha-zahnsanierung',
    front: 'Dentalsanierung in Narkose: Punkte?',
    back: 'Nasale Intubation, sichere Fixierung, Rachentamponade dokumentieren und vor Extubation entfernen, Adrenalindosis des Zahnarztes mitrechnen.',
  },
]

export default cards
