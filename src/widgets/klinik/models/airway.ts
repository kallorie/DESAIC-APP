/**
 * Rechenkern der Abbildungen zum Atemwegsmanagement.
 *
 * Alle Funktionen sind rein und deterministisch, damit die Abbildungen
 * reproduzierbar sind und jede Formel einen Test bekommt. Die Zahlen stammen
 * aus den im Kapitel genannten Quellen (DAS 2025, DGAI S1 2023, Cochrane 2018
 * und 2022, NAP4, THRIVE); die Kurven sind didaktische Modelle, keine
 * Vorhersage für einen einzelnen Patienten.
 */

/* ---------- Vorhersagewert der Bedside-Tests ---------- */

export interface BedsideTest {
  id: string
  label: string
  /** Sensitivität für die schwierige Intubation. */
  sens: number
  /** Spezifität für die schwierige Intubation. */
  spec: number
  note: string
}

/** Gepoolte Werte der Cochrane-Übersicht 2018 (Roth et al., 133 Studien). */
export const BEDSIDE_TESTS: BedsideTest[] = [
  {
    id: 'mallampati',
    label: 'Mallampati III/IV',
    sens: 0.51,
    spec: 0.87,
    note: 'Sieht jede zweite schwierige Intubation nicht.',
  },
  {
    id: 'ulbt',
    label: 'Upper-Lip-Bite-Test',
    sens: 0.67,
    spec: 0.92,
    note: 'Bester Einzeltest der Übersicht, aber weiter kein Sieb.',
  },
  {
    id: 'tmd',
    label: 'Thyromentaler Abstand < 6 cm',
    sens: 0.24,
    spec: 0.95,
    note: 'Sehr unempfindlich; ein normaler Wert beruhigt nicht.',
  },
  {
    id: 'mouth',
    label: 'Mundöffnung < 3,5 cm',
    sens: 0.22,
    spec: 0.93,
    note: 'Erfasst vor allem die offensichtlichen Fälle.',
  },
]

/** Positiver Vorhersagewert nach Bayes. */
export function ppv(sens: number, spec: number, prevalence: number): number {
  const tp = sens * prevalence
  const fp = (1 - spec) * (1 - prevalence)
  return tp + fp === 0 ? 0 : tp / (tp + fp)
}

/** Negativer Vorhersagewert nach Bayes. */
export function npv(sens: number, spec: number, prevalence: number): number {
  const tn = spec * (1 - prevalence)
  const fn = (1 - sens) * prevalence
  return tn + fn === 0 ? 0 : tn / (tn + fn)
}

/** Von wie vielen 1000 Patienten der Test etwas Richtiges oder Falsches sagt. */
export function testCounts(sens: number, spec: number, prevalence: number, n = 1000) {
  const sick = n * prevalence
  const well = n - sick
  return {
    truePositive: sick * sens,
    falseNegative: sick * (1 - sens),
    falsePositive: well * (1 - spec),
    trueNegative: well * spec,
  }
}

/* ---------- Präoxygenierung und Apnoetoleranz ---------- */

export interface ApnoeaPatient {
  id: string
  label: string
  /** Funktionelle Residualkapazität in Litern. */
  frc: number
  /** Sauerstoffaufnahme in ml/min. */
  vo2: number
  /** Anteil des Herzzeitvolumens, der an der Lunge vorbeifließt. */
  shunt: number
  note: string
}

export const APNOEA_PATIENTS: ApnoeaPatient[] = [
  { id: 'normal', label: 'gesunder Erwachsener, 70 kg', frc: 2.4, vo2: 250, shunt: 0.05, note: 'Reserve für mehrere Minuten.' },
  { id: 'adipos', label: 'Adipositas, BMI 45', frc: 1.3, vo2: 350, shunt: 0.15, note: 'Kleiner Speicher, hoher Verbrauch.' },
  { id: 'schwanger', label: 'Schwangere am Termin', frc: 1.5, vo2: 350, shunt: 0.1, note: 'Zwerchfellhochstand und Mehrverbrauch.' },
  { id: 'kritisch', label: 'kritisch kranker Patient', frc: 1.5, vo2: 450, shunt: 0.25, note: 'Shunt und Mehrverbrauch lassen keine Reserve.' },
  { id: 'kind', label: 'Kleinkind, 10 kg', frc: 0.25, vo2: 100, shunt: 0.05, note: 'Verbrauch je Kilogramm doppelt so hoch.' },
]

/** Sauerstoffvorrat der Lunge am Ende der Präoxygenierung, in Millilitern. */
export function lungOxygenStore(frcLitres: number, endTidalO2: number): number {
  return frcLitres * 1000 * endTidalO2
}

/**
 * Alveolärer Sauerstoffpartialdruck während der Apnoe.
 *
 * Vereinfachtes Einkompartimentmodell: Der Speicher der FRC wird mit der
 * Sauerstoffaufnahme geleert, apnoeische Oxygenierung ersetzt einen Teil
 * davon. Der Partialdruck folgt dem verbleibenden Anteil am Atmosphärendruck
 * abzüglich Wasserdampf und Kohlendioxid.
 */
export function alveolarPo2(patient: ApnoeaPatient, endTidalO2: number, apnoeicFlow: boolean, minutes: number): number {
  const store = lungOxygenStore(patient.frc, endTidalO2)
  const uptake = patient.vo2 * minutes
  // Apnoeische Oxygenierung ersetzt einen Teil der Aufnahme; bei großem Shunt
  // erreicht der nachströmende Sauerstoff das Blut schlechter.
  const resupply = apnoeicFlow ? 0.6 * (1 - patient.shunt) * patient.vo2 * minutes : 0
  const left = Math.max(store - uptake + resupply, 0)
  const fraction = Math.min(left / (patient.frc * 1000), 1)
  const paco2 = 40 + paco2Rise(minutes, apnoeicFlow ? 'hfno' : 'klassisch') * 7.5
  // Alveolargasgleichung mit Atmosphärendruck 760 mmHg und Wasserdampf 47 mmHg.
  return Math.max(fraction * 713 - paco2 / 0.8, 0)
}

/** Sauerstoffsättigung aus dem Partialdruck nach Severinghaus, in Prozent. */
export function spo2FromPo2(po2mmHg: number): number {
  const p = Math.max(po2mmHg, 0)
  const s = 1 / (23400 / (p ** 3 + 150 * p) + 1)
  return Math.min(Math.max(s * 100, 0), 100)
}

/** Sättigungsverlauf während der Apnoe, ein Punkt je Schritt. */
export function desaturationCurve(
  patient: ApnoeaPatient,
  endTidalO2: number,
  apnoeicFlow: boolean,
  maxMinutes = 12,
  step = 0.1,
): { t: number; spo2: number }[] {
  const points: { t: number; spo2: number }[] = []
  for (let t = 0; t <= maxMinutes + 1e-9; t += step) {
    const arterial = spo2FromPo2(alveolarPo2(patient, endTidalO2, apnoeicFlow, t))
    const mixed = arterial * (1 - patient.shunt) + 75 * patient.shunt
    points.push({ t: Math.round(t * 100) / 100, spo2: mixed })
  }
  return points
}

/** Zeit bis zum Unterschreiten einer Sättigungsschwelle, in Minuten. */
export function timeToSpo2(
  patient: ApnoeaPatient,
  endTidalO2: number,
  apnoeicFlow: boolean,
  threshold = 90,
  maxMinutes = 12,
): number | null {
  const curve = desaturationCurve(patient, endTidalO2, apnoeicFlow, maxMinutes)
  const hit = curve.find((p) => p.spo2 < threshold)
  return hit ? hit.t : null
}

/** Anstieg des arteriellen Kohlendioxids während der Apnoe, in kPa. */
export function paco2Rise(minutes: number, mode: 'klassisch' | 'hfno'): number {
  // THRIVE: etwa 0,15 kPa/min; klassische apnoeische Oxygenierung 0,35–0,45 kPa/min.
  const rate = mode === 'hfno' ? 0.15 : 0.4
  return rate * minutes
}

/* ---------- Supraglottische Atemwege und Masken ---------- */

export interface AirwayDevice {
  id: string
  label: string
  seal: string
  aspiration: string
  note: string
}

export const AIRWAY_DEVICES: AirwayDevice[] = [
  {
    id: 'maske',
    label: 'Gesichtsmaske, zwei Hände',
    seal: 'bis etwa 20 cmH₂O',
    aspiration: 'kein Schutz',
    note: 'Esmarch-Handgriff, Guedel- oder Wendl-Tubus, zweiter Helfer am Beatmungsbeutel.',
  },
  {
    id: 'sga1',
    label: 'Larynxmaske der ersten Generation',
    seal: 'etwa 20 cmH₂O',
    aspiration: 'kein Schutz',
    note: 'Im NAP4 wiederholt bei adipösen Patienten über ihre Grenze hinaus eingesetzt.',
  },
  {
    id: 'sga2',
    label: 'Larynxmaske der zweiten Generation',
    seal: 'etwa 30 cmH₂O',
    aspiration: 'Drainagekanal, kein sicherer Schutz',
    note: 'Standard für Plan B; Lagekontrolle mit Blasen- oder Magensondentest, Cuffdruck ≤ 60 cmH₂O.',
  },
  {
    id: 'tubus',
    label: 'Endotrachealtubus',
    seal: 'begrenzt durch Beatmungsdruck',
    aspiration: 'bester verfügbarer Schutz',
    note: 'Lagekontrolle mit Kapnografie plus Sicht des Tubus zwischen den Stimmlippen.',
  },
]

/* ---------- Laryngoskopie ---------- */

export interface CormackGrade {
  grade: string
  label: string
  /** Sichtbarer Anteil der Glottis (POGO) von 0 bis 1. */
  pogo: number
  share: string
  action: string
}

export const CORMACK_GRADES: CormackGrade[] = [
  { grade: 'I', label: 'Stimmritze vollständig sichtbar', pogo: 1, share: 'etwa 70 % der Laryngoskopien', action: 'Intubation unter Sicht.' },
  { grade: 'IIa', label: 'hintere Anteile der Stimmritze sichtbar', pogo: 0.4, share: 'etwa 20 %', action: 'Führungsstab oder Bougie bereithalten.' },
  { grade: 'IIb', label: 'nur Aryknorpel sichtbar', pogo: 0.05, share: 'etwa 5 %', action: 'Bougie unter Sicht, Lagerung verbessern.' },
  { grade: 'III', label: 'nur Epiglottis sichtbar', pogo: 0, share: 'etwa 1 %', action: 'Videolaryngoskop, keine blinde Bougie-Führung.' },
  { grade: 'IV', label: 'weder Epiglottis noch Stimmritze', pogo: 0, share: 'unter 0,5 %', action: 'Direkt auf Plan B denken, Hilfe rufen.' },
]

/** Risikoverhältnisse der Cochrane-Übersicht 2022 für die Videolaryngoskopie. */
export const VL_EVIDENCE = [
  { id: 'macintosh', label: 'Macintosh-Form', failed: 0.41, hypoxia: 0.72, oesophageal: 0.51 },
  { id: 'hyperangulated', label: 'stark gekrümmt', failed: 0.51, hypoxia: 0.49, oesophageal: 0.39 },
  { id: 'channelled', label: 'mit Führungskanal', failed: 0.43, hypoxia: 0.25, oesophageal: 0.54 },
]

/** Fehlschläge je 1000 Intubationen bei gegebener Ausgangsrate und Risikoverhältnis. */
export function failuresPer1000(baseRate: number, riskRatio: number): number {
  return baseRate * riskRatio * 1000
}

/* ---------- Rapid Sequence Induction ---------- */

export interface RsiDrug {
  id: string
  label: string
  dose: string
  /** Zeit bis zu 95 % Blockade in Sekunden. */
  onset: number
  /** Dauer bis zur Erholung auf 25 % in Minuten. */
  duration: number
  note: string
}

export const RSI_DRUGS: RsiDrug[] = [
  {
    id: 'sux',
    label: 'Succinylcholin 1,5 mg/kg',
    dose: '1,5 mg/kg Körpergewicht',
    onset: 50,
    duration: 9,
    note: 'Schnellste Anschlagzeit, aber Hyperkaliämie, Myalgie und maligne Hyperthermie.',
  },
  {
    id: 'roc',
    label: 'Rocuronium 1,2 mg/kg',
    dose: '1,2 mg/kg Körpergewicht',
    onset: 60,
    duration: 55,
    note: 'Gleichwertige Intubationsbedingungen; mit Sugammadex 16 mg/kg rasch aufhebbar.',
  },
  {
    id: 'roc06',
    label: 'Rocuronium 0,6 mg/kg',
    dose: '0,6 mg/kg Körpergewicht',
    onset: 120,
    duration: 35,
    note: 'Für die RSI zu langsam; gehört in die elektive Einleitung.',
  },
]

/** Anteil der blockierten Rezeptoren über die Zeit, Sigmoid um die Anschlagzeit. */
export function blockFraction(drug: RsiDrug, seconds: number): number {
  if (seconds <= 0) return 0
  const k = 4 / drug.onset
  return 1 - Math.exp(-k * seconds) ** 2
}

/* ---------- Algorithmus Plan A bis D ---------- */

export interface AirwayPlan {
  id: string
  plan: string
  title: string
  limit: string
  steps: string[]
  exit: string
}

/** Vier Pläne nach DAS 2025, mit den dort genannten Grenzen. */
export const AIRWAY_PLANS: AirwayPlan[] = [
  {
    id: 'a',
    plan: 'Plan A',
    title: 'Intubation',
    limit: 'höchstens 3 Versuche, dann 1 Versuch der erfahreneren Person',
    steps: [
      'Videolaryngoskop als erstes Gerät',
      'Lagerung, Relaxierung und Absaugung vor jedem weiteren Versuch verbessern',
      'bei Abfall der Sättigung abbrechen und über die Maske oxygenieren',
      'Lagekontrolle doppelt: anhaltendes Kapnogramm und Sicht des Tubus zwischen den Stimmlippen',
    ],
    exit: 'misslungene Intubation laut aussprechen',
  },
  {
    id: 'b',
    plan: 'Plan B',
    title: 'supraglottischer Atemweg',
    limit: 'höchstens 3 Platzierungsversuche',
    steps: [
      'Gerät der zweiten Generation verwenden',
      'Größe oder Modell wechseln statt dasselbe zu wiederholen',
      'nach gesicherter Oxygenierung anhalten, nachdenken, mit dem Team sprechen',
      'Standard ist, die Narkose zu beenden und den Patienten aufwachen zu lassen',
    ],
    exit: 'misslungene Beatmung über den supraglottischen Atemweg',
  },
  {
    id: 'c',
    plan: 'Plan C',
    title: 'letzter Versuch der Maskenbeatmung',
    limit: 'ein optimierter Versuch',
    steps: [
      'vollständige Relaxierung sicherstellen',
      'zwei Hände an der Maske, zweiter Helfer am Beutel',
      'Guedel- und Wendl-Tubus einlegen, Kopf und Kiefer neu lagern',
      'Narkosetiefe prüfen',
    ],
    exit: '„cannot intubate, cannot oxygenate“ laut ausrufen',
  },
  {
    id: 'd',
    plan: 'Plan D',
    title: 'Notfallzugang am Hals',
    limit: 'sofort, ohne weiteren Aufschub',
    steps: [
      'volle Dosis des Muskelrelaxans, Hals überstrecken, Sauerstoff am oberen Atemweg belassen',
      'Skalpell Nr. 10, Bougie, geblockter Tubus mit 6,0 mm Innendurchmesser',
      'senkrechter Hautschnitt in der Mittellinie, quer durch das Ligamentum cricothyroideum',
      'Bougie 10 bis 15 cm vorschieben, Tubus darüber einführen, mit Kapnografie bestätigen',
    ],
    exit: 'Atemweg gesichert, Übergabe und Dokumentation',
  },
]

/* ---------- Häufigkeiten ---------- */

export interface AirwayRate {
  id: string
  label: string
  /** Ereignis tritt einmal auf je so vielen Narkosen. */
  oneIn: number
  source: string
}

export const AIRWAY_RATES: AirwayRate[] = [
  { id: 'dmv', label: 'schwierige Maskenbeatmung', oneIn: 17, source: 'DGAI 2023: etwa 6 %' },
  { id: 'dl', label: 'schwierige Laryngoskopie (Grad III/IV)', oneIn: 65, source: 'DGAI 2023' },
  { id: 'imv', label: 'unmögliche Maskenbeatmung', oneIn: 1000, source: 'DGAI 2023: 0,04 bis 0,15 %' },
  { id: 'cico', label: 'cannot intubate, cannot oxygenate', oneIn: 19000, source: 'DGAI 2023: 1 : 13 000 bis 1 : 25 000' },
  { id: 'nap4', label: 'schwere Atemwegskomplikation (NAP4)', oneIn: 22000, source: 'NAP4: 46 je Million Narkosen' },
  { id: 'death', label: 'Tod durch Atemwegsversagen (NAP4)', oneIn: 180000, source: 'NAP4: 5,6 je Million Narkosen' },
]

export function expectedEvents(anaesthetics: number, oneIn: number): number {
  return anaesthetics / oneIn
}

/* ---------- Extubation ---------- */

export interface ExtubationRisk {
  id: string
  label: string
  group: 'atemweg' | 'patient' | 'eingriff'
  detail: string
}

export const EXTUBATION_RISKS: ExtubationRisk[] = [
  { id: 'bekannt', label: 'vorbestehend schwieriger Atemweg', group: 'atemweg', detail: 'Die Intubation war schwierig, also ist die Reintubation es auch.' },
  { id: 'verschlechtert', label: 'Atemweg hat sich verschlechtert', group: 'atemweg', detail: 'Ödem, Hämatom oder Blutung nach Eingriffen an Hals und Schilddrüse.' },
  { id: 'zugang', label: 'Zugang zum Atemweg eingeschränkt', group: 'atemweg', detail: 'Halo-Fixateur, Drahtschienung des Kiefers, Verbände.' },
  { id: 'respiratorisch', label: 'grenzwertiger Gasaustausch', group: 'patient', detail: 'Hoher Sauerstoffbedarf, Atelektasen, unvollständige Erholung der Atemmuskulatur.' },
  { id: 'relaxans', label: 'Restblockade', group: 'patient', detail: 'Erst extubieren, wenn die Vierfachreizung einen Quotienten über 0,9 zeigt.' },
  { id: 'aspiration', label: 'erhöhtes Aspirationsrisiko', group: 'patient', detail: 'Schluckstörung, voller Magen, lange Bauchlage.' },
  { id: 'lang', label: 'lange Beatmungsdauer oder Bauchlage', group: 'eingriff', detail: 'Schwellung von Zunge und Kehlkopf, Leckagetest erwägen.' },
]

/** Einstufung nach DAS: ab einem Risikopunkt gilt die Extubation als „at risk“. */
export function extubationIsAtRisk(ids: string[]): boolean {
  return ids.some((id) => EXTUBATION_RISKS.some((r) => r.id === id))
}

/** Leckagetest: ein Leck über etwa 110 ml spricht gegen einen Post-Extubationsstridor. */
export function cuffLeakReassuring(leakMl: number): boolean {
  return leakMl > 110
}

/* ---------------------------------------------------------------------------
 * Tubus, Cuff und Atemwegswiderstand
 * ------------------------------------------------------------------------ */

/** Innendurchmesser des Tubus in mm nach dem Alter in Jahren (ungeblockt: Alter/4 + 4). */
export function tubeSizeByAge(years: number, cuffed: boolean): number {
  if (years < 1) return cuffed ? 3 : 3.5
  const raw = years / 4 + (cuffed ? 3.5 : 4)
  return Math.round(raw * 2) / 2
}

/** Einführtiefe ab Zahnreihe in cm: etwa dreifacher Innendurchmesser. */
export function tubeDepth(innerDiameterMm: number): number {
  return Math.round(innerDiameterMm * 3 * 2) / 2
}

/**
 * Relativer Atemwegswiderstand eines Tubus, bezogen auf 8,0 mm.
 * Bei laminarer Strömung geht der Radius in der vierten Potenz ein.
 */
export function tubeResistance(innerDiameterMm: number, turbulent = false): number {
  const exponent = turbulent ? 5 : 4
  return (8 / innerDiameterMm) ** exponent
}

/**
 * Cuffdruck in cmH₂O nach Minuten unter Lachgas. Lachgas diffundiert in den
 * Cuff, bis dessen Partialdruck dem der Narkosegasmischung entspricht.
 */
export function cuffPressure(initial: number, nitrousPercent: number, minutes: number): number {
  const equilibrium = initial + nitrousPercent * 0.8
  const tau = 25
  return equilibrium - (equilibrium - initial) * Math.exp(-minutes / tau)
}

/** Kapillardruck der Trachealschleimhaut in cmH₂O; darüber wird die Perfusion vermindert. */
export const MUCOSAL_PERFUSION_PRESSURE = 30
