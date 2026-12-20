/**
 * Modelle für das Kapitel Befundinterpretation: Einteilung der Spirometrie,
 * schematische Fluss-Volumen-Kurven, frequenzkorrigierte QT-Zeit und
 * elektrische Herzachse. Vereinfachte Lehrmodelle, keine Diagnosesoftware.
 */

export type SpiroPattern = 'normal' | 'obstruktiv' | 'restriktiv' | 'gemischt'

export interface SpiroInput {
  /** FEV₁ in Litern */
  fev1: number
  /** forcierte Vitalkapazität in Litern */
  fvc: number
  /** Sollwert FVC in Litern */
  fvcPred: number
  /** Sollwert FEV₁ in Litern */
  fev1Pred: number
  /** Untere Grenze des Normbereichs für FEV₁/FVC (LLN), Standard 0,70 als fester Grenzwert */
  ratioLimit?: number
}

export interface SpiroResult {
  ratio: number
  fev1Percent: number
  fvcPercent: number
  pattern: SpiroPattern
  /** Schweregrad der Obstruktion nach GOLD (1–4), nur bei Obstruktion */
  gold?: 1 | 2 | 3 | 4
}

/**
 * Einteilung nach dem Tiffeneau-Index (FEV₁/FVC) und der FVC in Prozent des Solls.
 * Eine erniedrigte FVC bei normalem Quotienten weckt nur den Verdacht auf Restriktion;
 * beweisend ist die verminderte totale Lungenkapazität in der Bodyplethysmographie.
 */
export function classifySpirometry(i: SpiroInput): SpiroResult {
  const ratio = i.fev1 / i.fvc
  const fev1Percent = (i.fev1 / i.fev1Pred) * 100
  const fvcPercent = (i.fvc / i.fvcPred) * 100
  const obstr = ratio < (i.ratioLimit ?? 0.7)
  const restr = fvcPercent < 80
  const pattern: SpiroPattern = obstr && restr ? 'gemischt' : obstr ? 'obstruktiv' : restr ? 'restriktiv' : 'normal'
  const gold = obstr ? goldGrade(fev1Percent) : undefined
  return { ratio, fev1Percent, fvcPercent, pattern, gold }
}

/** GOLD-Schweregrad der Atemwegsobstruktion nach FEV₁ in Prozent des Solls. */
export function goldGrade(fev1Percent: number): 1 | 2 | 3 | 4 {
  if (fev1Percent >= 80) return 1
  if (fev1Percent >= 50) return 2
  if (fev1Percent >= 30) return 3
  return 4
}

export type LoopKind = 'normal' | 'obstruktiv' | 'restriktiv' | 'fix' | 'extrathorakal' | 'intrathorakal'

export interface Loop {
  /** Exspiration: [Volumen ab TLC in l, Fluss in l/s], positiv */
  exp: [number, number][]
  /** Inspiration: [Volumen ab TLC in l, Fluss in l/s], negativ */
  insp: [number, number][]
  fvc: number
  pef: number
}

/**
 * Schematische Fluss-Volumen-Kurven. Volumen läuft von der TLC (0) zum RV (FVC),
 * wie in der üblichen Darstellung von links nach rechts. Die Zahlen entsprechen einem
 * jungen Erwachsenen mittlerer Größe und dienen nur der Form.
 */
export function flowVolumeLoop(kind: LoopKind, n = 60): Loop {
  const base = { fvc: 5, pef: 9, pif: 6, scoop: 0, capExp: Infinity, capInsp: Infinity, start: 0 }
  const p = { ...base }
  switch (kind) {
    case 'obstruktiv':
      Object.assign(p, { fvc: 4.2, pef: 5.5, pif: 5, scoop: 0.75, start: 0 })
      break
    case 'restriktiv':
      Object.assign(p, { fvc: 2.8, pef: 7, pif: 4.5, start: 1.2 })
      break
    case 'fix':
      Object.assign(p, { capExp: 3, capInsp: 3 })
      break
    case 'extrathorakal':
      Object.assign(p, { capInsp: 2.5 })
      break
    case 'intrathorakal':
      Object.assign(p, { capExp: 3 })
      break
  }
  const exp: [number, number][] = []
  const insp: [number, number][] = []
  for (let k = 0; k <= n; k++) {
    const x = k / n
    // Exspiration: steiler Anstieg zum Spitzenfluss bei etwa 15 % der FVC, danach annähernd linearer Abfall
    const rise = Math.min(1, x / 0.15)
    const lin = x <= 0.15 ? 1 : (1 - x) / 0.85
    // Obstruktion: konkave Ausbuchtung des absteigenden Schenkels
    const shaped = x <= 0.15 ? 1 : Math.pow(lin, 1 + 2.2 * p.scoop)
    let f = p.pef * Math.sin((rise * Math.PI) / 2) * shaped
    f = Math.min(f, p.capExp)
    exp.push([p.start + x * p.fvc, f])
    // Inspiration: annähernd halbkreisförmig
    const fi = Math.min(p.pif * Math.sin(Math.PI * x), p.capInsp)
    insp.push([p.start + x * p.fvc, -fi])
  }
  return { exp, insp, fvc: p.fvc, pef: Math.min(p.pef, p.capExp) }
}

/** Frequenzkorrigierte QT-Zeit in ms nach Bazett und Fridericia. */
export function qtc(qtMs: number, hr: number): { rr: number; bazett: number; fridericia: number } {
  const rr = 60 / hr
  return { rr, bazett: qtMs / Math.sqrt(rr), fridericia: qtMs / Math.cbrt(rr) }
}

export type QtcClass = 'normal' | 'grenzwertig' | 'verlängert' | 'stark verlängert'

/** Einordnung der QTc (ms), geschlechtsbezogen; über 500 ms gilt unabhängig vom Geschlecht als Hochrisiko. */
export function classifyQtc(ms: number, female: boolean): QtcClass {
  if (ms > 500) return 'stark verlängert'
  const upper = female ? 460 : 450
  if (ms > upper) return 'verlängert'
  if (ms > upper - 20) return 'grenzwertig'
  return 'normal'
}

export type AxisClass = 'Normaltyp' | 'Linkstyp' | 'überdrehter Linkstyp' | 'Rechtstyp' | 'überdrehter Rechtstyp' | 'Steiltyp'

/**
 * Elektrische Herzachse aus der Nettoamplitude in Ableitung I und aVF (Millivolt oder Kästchen).
 * Ableitung I liegt bei 0°, aVF bei +90°; der Winkel folgt aus dem Arkustangens.
 */
export function heartAxis(netI: number, netAvf: number): { deg: number; type: AxisClass } {
  const deg = Math.round((Math.atan2(netAvf, netI) * 180) / Math.PI)
  let type: AxisClass
  if (deg < -30 && deg >= -150) type = 'überdrehter Linkstyp'
  else if (deg >= -30 && deg < 30) type = 'Linkstyp'
  else if (deg >= 30 && deg < 60) type = 'Normaltyp'
  else if (deg >= 60 && deg < 90) type = 'Steiltyp'
  else if (deg >= 90 && deg <= 120) type = 'Rechtstyp'
  else type = 'überdrehter Rechtstyp'
  return { deg, type }
}

/* ------------------------------------------------------------------ *
 * Blutgasanalyse und Gerinnungsbefunde strukturiert lesen
 * ------------------------------------------------------------------ */

export type AcidBaseDisorder =
  | 'normal'
  | 'respiratorische Azidose'
  | 'respiratorische Alkalose'
  | 'metabolische Azidose'
  | 'metabolische Alkalose'

export interface BloodGasInput {
  ph: number
  /** Kohlendioxidpartialdruck in mmHg. */
  pco2: number
  /** Bikarbonat in mmol je Liter. */
  hco3: number
  natrium: number
  chlorid: number
  albumin: number
}

export interface BloodGasResult {
  primary: AcidBaseDisorder
  /** Erwartetes Kohlendioxid oder Bikarbonat der Kompensation. */
  expected: number | null
  compensation: 'passend' | 'unzureichend' | 'überschießend' | 'nicht beurteilbar'
  anionGap: number
  correctedAnionGap: number
  steps: string[]
}

/**
 * Strukturierte Befundung einer Blutgasanalyse in vier Schritten: pH,
 * Primärstörung, Kompensation, Anionenlücke. Die Kompensationsregeln sind die
 * gebräuchlichen Faustformeln und ersetzen die klinische Beurteilung nicht.
 */
export function readBloodGas(v: BloodGasInput): BloodGasResult {
  const steps: string[] = []
  const acidaemia = v.ph < 7.35
  const alkalaemia = v.ph > 7.45
  steps.push(acidaemia ? 'pH erniedrigt: Azidämie' : alkalaemia ? 'pH erhöht: Alkalämie' : 'pH im Normbereich')

  let primary: AcidBaseDisorder = 'normal'
  if (acidaemia) primary = v.pco2 > 45 ? 'respiratorische Azidose' : 'metabolische Azidose'
  else if (alkalaemia) primary = v.pco2 < 35 ? 'respiratorische Alkalose' : 'metabolische Alkalose'
  else if (v.pco2 > 45 || v.pco2 < 35 || v.hco3 > 26 || v.hco3 < 22) primary = v.pco2 > 45 ? 'respiratorische Azidose' : v.pco2 < 35 ? 'respiratorische Alkalose' : v.hco3 < 22 ? 'metabolische Azidose' : 'metabolische Alkalose'
  steps.push(`Primärstörung: ${primary}`)

  let expected: number | null = null
  let compensation: BloodGasResult['compensation'] = 'nicht beurteilbar'
  if (primary === 'metabolische Azidose') {
    // Winter-Formel
    expected = 1.5 * v.hco3 + 8
    const diff = v.pco2 - expected
    compensation = Math.abs(diff) <= 2 ? 'passend' : diff > 0 ? 'unzureichend' : 'überschießend'
    steps.push(`Erwartetes pCO₂ nach Winter: ${Math.round(expected * 10) / 10} mmHg`)
  } else if (primary === 'metabolische Alkalose') {
    expected = 0.7 * (v.hco3 - 24) + 40
    const diff = v.pco2 - expected
    compensation = Math.abs(diff) <= 3 ? 'passend' : diff < 0 ? 'unzureichend' : 'überschießend'
    steps.push(`Erwartetes pCO₂: ${Math.round(expected * 10) / 10} mmHg`)
  } else if (primary === 'respiratorische Azidose' || primary === 'respiratorische Alkalose') {
    // akut 1 bzw. 2 mmol je 10 mmHg, chronisch 4 bzw. 5 mmol je 10 mmHg
    const delta = (v.pco2 - 40) / 10
    const acidosis = primary === 'respiratorische Azidose'
    const acute = 24 + (acidosis ? 1 : -2) * (acidosis ? delta : -delta)
    const chronic = 24 + (acidosis ? 4 : -5) * (acidosis ? delta : -delta)
    const nearChronic = Math.abs(v.hco3 - chronic) < Math.abs(v.hco3 - acute)
    expected = nearChronic ? chronic : acute
    const diff = v.hco3 - expected
    compensation = Math.abs(diff) <= 3 ? 'passend' : diff > 0 ? 'überschießend' : 'unzureichend'
    steps.push(
      `Erwartetes Bikarbonat ${nearChronic ? 'bei chronischer' : 'bei akuter'} Störung: ${Math.round(expected * 10) / 10} mmol/l`,
    )
    if (nearChronic && compensation === 'passend') {
      steps.push('Die Anpassung spricht für eine seit Tagen bestehende Störung')
    }
  }
  if (compensation === 'unzureichend' || compensation === 'überschießend') {
    steps.push('Abweichung von der Erwartung: an eine zweite, gemischte Störung denken')
  }

  const anionGap = v.natrium - (v.chlorid + v.hco3)
  const correctedAnionGap = anionGap + 2.5 * ((40 - v.albumin) / 10)
  steps.push(
    `Anionenlücke ${Math.round(anionGap * 10) / 10} mmol/l, albuminkorrigiert ${Math.round(correctedAnionGap * 10) / 10} mmol/l`,
  )
  if (correctedAnionGap > 16) steps.push('erhöhte Lücke: Laktat, Ketone, Urämie oder Toxine suchen')

  return { primary, expected, compensation, anionGap, correctedAnionGap, steps }
}

export interface CoagPattern {
  id: string
  label: string
  /** Quick-Wert beziehungsweise INR. */
  pt: 'normal' | 'verlängert'
  aptt: 'normal' | 'verlängert'
  fibrinogen: 'normal' | 'niedrig'
  platelets: 'normal' | 'niedrig'
  causes: string
  action: string
}

/** Typische Konstellationen der Gerinnungsglobaltests. */
export const COAG_PATTERNS: CoagPattern[] = [
  {
    id: 'vka',
    label: 'INR erhöht, aPTT normal',
    pt: 'verlängert',
    aptt: 'normal',
    fibrinogen: 'normal',
    platelets: 'normal',
    causes: 'Vitamin-K-Antagonist, Vitamin-K-Mangel, beginnende Leberfunktionsstörung, Faktor-VII-Mangel',
    action: 'Vitamin K, bei Blutung Prothrombinkomplexkonzentrat',
  },
  {
    id: 'heparin',
    label: 'aPTT verlängert, INR normal',
    pt: 'normal',
    aptt: 'verlängert',
    fibrinogen: 'normal',
    platelets: 'normal',
    causes: 'unfraktioniertes Heparin, Hämophilie A oder B, Von-Willebrand-Syndrom, Lupusantikoagulans',
    action: 'Heparin pausieren oder antagonisieren; ohne Blutungsanamnese an ein Lupusantikoagulans denken',
  },
  {
    id: 'leber',
    label: 'beide verlängert, Fibrinogen niedrig',
    pt: 'verlängert',
    aptt: 'verlängert',
    fibrinogen: 'niedrig',
    platelets: 'niedrig',
    causes: 'Leberversagen, Verlust- und Verdünnungskoagulopathie, disseminierte intravasale Gerinnung',
    action: 'Ursache behandeln, Fibrinogen ersetzen, Thrombozyten nach Zielwert, viskoelastischen Test ergänzen',
  },
  {
    id: 'doak',
    label: 'Globaltests unauffällig trotz Antikoagulation',
    pt: 'normal',
    aptt: 'normal',
    fibrinogen: 'normal',
    platelets: 'normal',
    causes: 'direkte orale Antikoagulanzien, Plättchenhemmer, Von-Willebrand-Syndrom, Faktor-XIII-Mangel',
    action: 'gezielt messen: Anti-Xa-Aktivität, Thrombinzeit, Von-Willebrand-Diagnostik, Faktor XIII',
  },
  {
    id: 'thrombopenie',
    label: 'nur Thrombozyten niedrig',
    pt: 'normal',
    aptt: 'normal',
    fibrinogen: 'normal',
    platelets: 'niedrig',
    causes: 'Immunthrombozytopenie, Heparin-induzierte Thrombozytopenie, Sepsis, Pseudothrombozytopenie durch EDTA',
    action: 'Ausstrich und Kontrolle im Citratröhrchen, Heparinanamnese, 4T-Score',
  },
]
