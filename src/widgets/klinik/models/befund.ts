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
