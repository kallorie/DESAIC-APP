import type { SyllabusNode } from '../src/content/types'

/**
 * Structure following the EDAIC Part I split into Paper A (basic sciences)
 * and Paper B (clinical anaesthesia, intensive care, emergency and pain medicine).
 * Provisional outline: to be aligned point by point with the official ESAIC syllabus.
 * Ids are stable keys: never rename an id once chapters reference it.
 */
export const SYLLABUS: SyllabusNode[] = [
  {
    id: 'anatomy',
    title: 'Anatomie',
    paper: 'A',
    children: [
      { id: 'anatomy.airway', title: 'Kopf, Hals, oberer Atemweg und Larynx' },
      { id: 'anatomy.thorax', title: 'Thorax, Herz, Koronarien und Bronchialbaum' },
      { id: 'anatomy.vessels', title: 'Gefäße und Oberflächenanatomie für Zugänge' },
      { id: 'anatomy.nerves', title: 'Plexus, periphere Nerven und Dermatome' },
      { id: 'anatomy.head', title: 'Schädelbasis, Hirnnerven und Hirngefäße' },
    ],
  },
  {
    id: 'physio',
    title: 'Physiologie',
    paper: 'A',
    children: [
      { id: 'physio.resp', title: 'Atmung und Gasaustausch' },
      { id: 'physio.cvs', title: 'Herz und Kreislauf' },
      { id: 'physio.neuro', title: 'Nervensystem und Neuromuskuläre Übertragung' },
      { id: 'physio.renal', title: 'Niere, Wasser- und Elektrolythaushalt' },
      { id: 'physio.acidbase', title: 'Säure-Basen-Haushalt' },
      { id: 'physio.liver', title: 'Leber und Gastrointestinaltrakt' },
      { id: 'physio.endo', title: 'Endokrinium und Stoffwechsel' },
      { id: 'physio.blood', title: 'Blut, Gerinnung und Immunsystem' },
      { id: 'physio.thermo', title: 'Thermoregulation' },
      { id: 'physio.special', title: 'Physiologie in Schwangerschaft, Kindheit und Alter' },
    ],
  },
  {
    id: 'pharm',
    title: 'Pharmakologie',
    paper: 'A',
    children: [
      { id: 'pharm.general', title: 'Pharmakokinetik und Pharmakodynamik' },
      { id: 'pharm.iv', title: 'Intravenöse Anästhetika' },
      { id: 'pharm.inhal', title: 'Inhalationsanästhetika' },
      { id: 'pharm.opioids', title: 'Opioide und Nichtopioidanalgetika' },
      { id: 'pharm.nmb', title: 'Muskelrelaxanzien und Antagonisten' },
      { id: 'pharm.la', title: 'Lokalanästhetika' },
      { id: 'pharm.cvs', title: 'Herz-Kreislauf-Medikamente' },
      { id: 'pharm.autonomic', title: 'Vegetatives Nervensystem' },
      { id: 'pharm.coag', title: 'Antikoagulanzien und Gerinnung' },
      { id: 'pharm.other', title: 'Antiemetika, Antibiotika und weitere' },
    ],
  },
  {
    id: 'physics',
    title: 'Physik, Messtechnik und Statistik',
    paper: 'A',
    children: [
      { id: 'physics.gases', title: 'Gase, Dämpfe und Fluss' },
      { id: 'physics.equipment', title: 'Narkosegerät und Beatmung' },
      { id: 'physics.monitoring', title: 'Monitoring und Messprinzipien' },
      { id: 'physics.electric', title: 'Elektrizität und Sicherheit' },
      { id: 'physics.stats', title: 'Statistik und Studiendesign' },
    ],
  },
  {
    id: 'anaes',
    title: 'Klinische Anästhesie',
    paper: 'B',
    children: [
      { id: 'anaes.preop', title: 'Präoperative Evaluation und Prämedikation' },
      { id: 'anaes.investigations', title: 'Befundinterpretation: Lungenfunktion, Röntgen, EKG, Echo, Labor' },
      { id: 'anaes.airway', title: 'Atemwegsmanagement' },
      { id: 'anaes.general', title: 'Allgemeinanästhesie' },
      { id: 'anaes.regional', title: 'Regionalanästhesie' },
      { id: 'anaes.fluids', title: 'Flüssigkeit, Transfusion, Patient Blood Management' },
      { id: 'anaes.complications', title: 'Perioperative Komplikationen' },
      { id: 'anaes.postop', title: 'Aufwachraum und postoperative Versorgung' },
    ],
  },
  {
    id: 'special',
    title: 'Spezielle Anästhesie',
    paper: 'B',
    children: [
      { id: 'special.cardiac', title: 'Herz- und Gefäßchirurgie' },
      { id: 'special.thoracic', title: 'Thoraxchirurgie' },
      { id: 'special.neuro', title: 'Neurochirurgie' },
      { id: 'special.obstetric', title: 'Geburtshilfe' },
      { id: 'special.paediatric', title: 'Kinderanästhesie' },
      { id: 'special.geriatric', title: 'Geriatrische Patienten' },
      { id: 'special.trauma', title: 'Trauma und Verbrennungen' },
      { id: 'special.other', title: 'Weitere Fachgebiete (HNO, Auge, Urologie, Orthopädie, ...)' },
      { id: 'special.disease', title: 'Patienten mit Begleiterkrankungen' },
    ],
  },
  {
    id: 'icu',
    title: 'Intensivmedizin',
    paper: 'B',
    children: [
      { id: 'icu.resp', title: 'Respiratorisches Versagen und Beatmung' },
      { id: 'icu.shock', title: 'Schock und Kreislaufversagen' },
      { id: 'icu.sepsis', title: 'Sepsis und Infektionen' },
      { id: 'icu.renal', title: 'Akutes Nierenversagen und Nierenersatzverfahren' },
      { id: 'icu.neuro', title: 'Neurointensivmedizin' },
      { id: 'icu.other', title: 'Ernährung, Sedierung, Organversagen' },
      { id: 'icu.ethics', title: 'Ethik, Therapiebegrenzung und Palliativmedizin' },
    ],
  },
  {
    id: 'emergency',
    title: 'Notfallmedizin',
    paper: 'B',
    children: [
      { id: 'emergency.cpr', title: 'Reanimation' },
      { id: 'emergency.newborn', title: 'Reanimation von Neugeborenen und Kindern' },
      { id: 'emergency.other', title: 'Präklinische und innerklinische Notfälle' },
    ],
  },
  {
    id: 'pain',
    title: 'Schmerzmedizin',
    paper: 'B',
    children: [
      { id: 'pain.acute', title: 'Akutschmerz' },
      { id: 'pain.chronic', title: 'Chronischer Schmerz' },
    ],
  },
]
