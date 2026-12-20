/**
 * Rechenmodelle für das Kapitel Herz- und Gefäßchirurgie.
 * Lehrmodelle, keine Dosierungsvorgabe.
 */

/** ACT-Näherung: linearer Anstieg mit der Heparindosis. sensitivity in s pro IE/kg. */
export function act(heparinPerKg: number, baseline = 120, sensitivity = 1.1) {
  return baseline + sensitivity * heparinPerKg
}

/** Protamin in mg zur Antagonisierung einer Heparinmenge, Verhältnis 1 mg je 100 IE (Standard) oder kleiner. */
export const protamine = (heparinIE: number, mgPer100IE = 1) => (heparinIE / 100) * mgPer100IE

export type ClampLevel = 'infrarenal' | 'suprarenal' | 'supracoeliakal'

/**
 * Prozentuale Änderungen nach Abklemmen der Aorta in verschiedener Höhe,
 * klassische Messungen bei Patienten mit Aortenrekonstruktion (Roizen et al. 1984),
 * gerundet.
 */
export const CLAMP_EFFECTS: Record<ClampLevel, { map: number; pcwp: number; edArea: number; ef: number; wallMotion: number }> = {
  infrarenal: { map: 2, pcwp: 0, edArea: 9, ef: -3, wallMotion: 0 },
  suprarenal: { map: 5, pcwp: 13, edArea: 2, ef: -10, wallMotion: 33 },
  supracoeliakal: { map: 54, pcwp: 38, edArea: 28, ef: -38, wallMotion: 92 },
}

/** Spinaler Perfusionsdruck: MAP minus dem höheren der beiden Gegendrücke (Liquor, ZVD). */
export const spinalPerfusionPressure = (map: number, csf: number, cvp: number) => map - Math.max(csf, cvp)

/* ------------------------------------------------------------------ *
 * Mechanische Kreislaufunterstützung
 * ------------------------------------------------------------------ */

export interface MechanicalSupport {
  key: string
  name: string
  /** Wie das Blut bewegt wird. */
  principle: string
  /** Zusätzlicher Fluss in Litern je Minute, Größenordnung. */
  flow: string
  /** Entlastung des linken Ventrikels: 0 keine, 1 vollständig. */
  unloading: number
  /** Unterstützung des rechten Ventrikels: 0 keine, 1 vollständig. */
  rvSupport: number
  /** Beitrag zur Oxygenierung: 0 keiner, 1 vollständig. */
  oxygenation: number
  /** Voraussetzung, ohne die das Verfahren nicht arbeitet. */
  requirement: string
  risk: string
}

export const MECHANICAL_SUPPORTS: MechanicalSupport[] = [
  {
    key: 'iabp',
    name: 'Intraaortale Ballonpumpe',
    principle: 'Ballon in der Aorta descendens, Füllung in der Diastole, Entleerung kurz vor der Systole',
    flow: '0,5 bis 1 l/min zusätzliches Herzzeitvolumen',
    unloading: 0.2,
    rvSupport: 0,
    oxygenation: 0,
    requirement: 'eigener Auswurf und ein geordneter Rhythmus, an dem die Pumpe triggern kann',
    risk: 'Beinischämie, Fehllage mit Verschluss der A. subclavia oder der Nierenarterien, Ballonruptur',
  },
  {
    key: 'impella',
    name: 'Mikroaxialpumpe (Impella)',
    principle: 'Pumpe über der Aortenklappe, fördert aus dem linken Ventrikel in die Aorta',
    flow: '2,5 bis 5,5 l/min je nach Modell',
    unloading: 0.8,
    rvSupport: 0,
    oxygenation: 0,
    requirement: 'durchgängige Aortenklappe, kein Thrombus im Ventrikel, keine mechanische Klappenprothese',
    risk: 'Hämolyse, Lageverlust mit Saugereignissen, Aortenklappeninsuffizienz, Gefäßverletzung',
  },
  {
    key: 'va-ecmo',
    name: 'Veno-arterielle ECMO',
    principle: 'Blut wird aus dem rechten Vorhof entnommen, oxygeniert und in die Arterie zurückgepumpt',
    flow: '3 bis 6 l/min',
    unloading: 0,
    rvSupport: 1,
    oxygenation: 1,
    requirement: 'großlumige Kanülen und eine Antikoagulation',
    risk: 'erhöhte Nachlast des linken Ventrikels mit Lungenödem, Harlekin-Phänomen bei femoraler Rückgabe, Beinischämie, Blutung',
  },
  {
    key: 'lvad',
    name: 'Linksventrikuläres Unterstützungssystem',
    principle: 'implantierte Pumpe mit kontinuierlichem Fluss vom linken Ventrikel in die Aorta',
    flow: '4 bis 6 l/min, kontinuierlich',
    unloading: 0.9,
    rvSupport: 0,
    oxygenation: 0,
    requirement: 'ausreichende Funktion des rechten Ventrikels, der die Pumpe füllen muss',
    risk: 'Rechtsherzversagen, Saugereignisse bei Hypovolämie, Thrombose, Blutung, Infektion der Treibleitung',
  },
]

/**
 * Harlekin-Phänomen: Bei femoraler veno-arterieller ECMO und erholender
 * Herzfunktion trifft schlecht oxygeniertes Blut aus der kranken Lunge auf gut
 * oxygeniertes Blut der Maschine. Die Grenze wandert mit der Herzleistung;
 * gemessen wird deshalb an der rechten Hand.
 */
export function harlequinRisk(nativeOutput: number, ecmoFlow: number, lungFunctionOk: boolean): boolean {
  return !lungFunctionOk && nativeOutput > 1.5 && ecmoFlow > 1
}

/** Besonderheiten beim Patienten mit Unterstützungssystem im Operationssaal. */
export const LVAD_ANAESTHESIA = [
  'Kein tastbarer Puls und keine verwertbare Pulsoxymetrie: arterielle Druckmessung anlegen, sonst Doppler verwenden',
  'Die automatische Blutdruckmanschette misst oft nicht; der mittlere Druck ist die Zielgröße, etwa 70 bis 90 mmHg',
  'Hypovolämie und hoher Beatmungsdruck führen zum Saugereignis mit Kollaps des Ventrikels: Volumen eher großzügig, PEEP maßvoll',
  'Der rechte Ventrikel ist die Schwachstelle: Hypoxie, Hyperkapnie und Azidose vermeiden',
  'Antikoagulation und Thrombozytenhemmung nach Rücksprache mit dem Zentrum steuern',
  'Defibrillation ist möglich, elektrische Kardioversion ebenfalls; das Gerät bleibt angeschlossen',
]

/* ------------------------------------------------------------------ *
 * Kathetergestützte Klappeneingriffe
 * ------------------------------------------------------------------ */

export interface CatheterValveStep {
  step: string
  detail: string
}

export const TAVI_STEPS: CatheterValveStep[] = [
  { step: 'Zugang', detail: 'meist transfemoral in Analgosedierung, sonst transapikal, transaortal oder über die A. subclavia in Allgemeinanästhesie' },
  { step: 'Platzierung', detail: 'Vorschieben über den Führungsdraht unter Durchleuchtung, Lagekontrolle mit Kontrastmittel oder Echokardiographie' },
  { step: 'Rapid Pacing', detail: 'Stimulation mit 160 bis 200/min senkt den Auswurf nahezu auf null, damit die Klappe nicht verschoben wird' },
  { step: 'Entfaltung', detail: 'Ballonexpandierbare Klappe während des Pacings, selbstexpandierende langsam ohne oder mit kürzerem Pacing' },
  { step: 'Kontrolle', detail: 'paravalvuläre Insuffizienz, Gradient, Koronarostien, Erregungsleitung und Zugangsgefäß prüfen' },
]

export interface TaviComplication {
  label: string
  sign: string
  action: string
}

export const TAVI_COMPLICATIONS: TaviComplication[] = [
  {
    label: 'Anulusruptur oder Perikardtamponade',
    sign: 'plötzlicher Druckabfall, neuer Perikarderguss im Echokardiogramm',
    action: 'sofort Volumen und Vasopressor, Perikardentlastung, Umstieg auf die offene Operation',
  },
  {
    label: 'Atrioventrikulärer Block',
    sign: 'neuer Linksschenkelblock, Bradykardie nach Entfaltung',
    action: 'passagerer Schrittmacher bleibt liegen; etwa jeder zehnte Patient braucht einen dauerhaften',
  },
  {
    label: 'Verlegung eines Koronarostiums',
    sign: 'ST-Hebung, Pumpversagen unmittelbar nach Entfaltung',
    action: 'sofortige Koronarintervention, mechanische Unterstützung bereithalten',
  },
  {
    label: 'Gefäßverletzung am Zugang',
    sign: 'Blutdruckabfall ohne andere Erklärung, Hämatom, Abfall des Hämoglobins',
    action: 'Ballonblockade, gedeckter Stent oder offene Versorgung; frühzeitig Blutprodukte',
  },
  {
    label: 'Schlaganfall',
    sign: 'neues neurologisches Defizit nach dem Eingriff',
    action: 'rasche Bildgebung und neurologische Mitbehandlung; die Analgosedierung erleichtert die frühe Erkennung',
  },
]
