/**
 * Modell der Kreislaufwirkung adrenerger Substanzen.
 *
 * Grundgedanke: Jede Substanz hat je Rezeptor eine Wirkstärke und eine
 * Dosis, bei der die halbe Wirkung erreicht ist (EC50). Aus der
 * Rezeptoraktivierung folgen Kontraktilität, Herzfrequenz und peripherer
 * Widerstand, daraus über das Ohmsche Analogon Herzzeitvolumen und
 * arterieller Mitteldruck. Der Barorezeptorenreflex dämpft die Frequenz,
 * wenn der Mitteldruck steigt.
 *
 * Das Modell ist eine didaktische Näherung: Es gibt Richtung und
 * Größenordnung der Effekte wieder, keine patientenindividuellen Werte.
 * Alle Funktionen sind rein und durch Tests gegen bekannte
 * Lehrbuchaussagen abgesichert.
 */

export type Receptor = 'alpha1' | 'alpha2' | 'beta1' | 'beta2' | 'da1'

export interface DrugProfile {
  key: string
  name: string
  /** Relative Wirkstärke am Rezeptor, 0 (keine) bis 3 (stark). */
  potency: Record<Receptor, number>
  /** Dosis mit halbmaximaler Wirkung je Rezeptor, in µg/kg/min. */
  ec50: Partial<Record<Receptor, number>>
  /** Übliche Dosisspanne als Infusion, µg/kg/min. */
  range: [number, number]
  /** Zusätzliche, nicht über Adrenozeptoren vermittelte Wirkung. */
  note?: string
}

/** Rezeptorprofile der gebräuchlichen Katecholamine und Sympathomimetika. */
export const DRUGS: DrugProfile[] = [
  {
    key: 'noradrenalin',
    name: 'Noradrenalin',
    potency: { alpha1: 3, alpha2: 2, beta1: 2, beta2: 0.3, da1: 0 },
    ec50: { alpha1: 0.25, beta1: 0.3, beta2: 1.5 },
    range: [0.01, 1],
  },
  {
    key: 'adrenalin',
    name: 'Adrenalin',
    potency: { alpha1: 3, alpha2: 2, beta1: 3, beta2: 2.5, da1: 0 },
    ec50: { alpha1: 0.35, beta1: 0.03, beta2: 0.05 },
    range: [0.01, 1],
  },
  {
    key: 'dobutamin',
    name: 'Dobutamin',
    potency: { alpha1: 0.6, alpha2: 0, beta1: 3, beta2: 1.5, da1: 0 },
    ec50: { alpha1: 15, beta1: 2.5, beta2: 3 },
    range: [1, 20],
  },
  {
    key: 'dopamin',
    name: 'Dopamin',
    potency: { alpha1: 2, alpha2: 1, beta1: 2, beta2: 1, da1: 2 },
    ec50: { da1: 1.2, beta1: 4, beta2: 7, alpha1: 9 },
    range: [1, 20],
  },
  {
    key: 'phenylephrin',
    name: 'Phenylephrin',
    potency: { alpha1: 3, alpha2: 1, beta1: 0, beta2: 0, da1: 0 },
    ec50: { alpha1: 0.3 },
    range: [0.1, 2],
  },
  {
    key: 'isoprenalin',
    name: 'Isoprenalin',
    potency: { alpha1: 0, alpha2: 0, beta1: 3, beta2: 3, da1: 0 },
    ec50: { beta1: 0.02, beta2: 0.02 },
    range: [0.01, 0.2],
  },
]

export const drugByKey = (key: string) => DRUGS.find((d) => d.key === key) ?? DRUGS[0]

/**
 * Rezeptoraktivierung 0 bis 1 nach dem Modell der Sättigungskinetik:
 * `dose / (dose + EC50)`, skaliert mit der relativen Wirkstärke.
 */
export function activation(drug: DrugProfile, receptor: Receptor, dose: number) {
  const ec50 = drug.ec50[receptor]
  const potency = drug.potency[receptor]
  if (!ec50 || potency <= 0 || dose <= 0) return 0
  return (potency / 3) * (dose / (dose + ec50))
}

export const activations = (drug: DrugProfile, dose: number): Record<Receptor, number> => ({
  alpha1: activation(drug, 'alpha1', dose),
  alpha2: activation(drug, 'alpha2', dose),
  beta1: activation(drug, 'beta1', dose),
  beta2: activation(drug, 'beta2', dose),
  da1: activation(drug, 'da1', dose),
})

/**
 * Ausgangswerte: Erwachsener von 70 kg mit der Hypotonie, wie sie nach
 * Narkoseeinleitung typisch ist (MAP um 58 mmHg, niedriger Widerstand).
 * Das ist die Situation, in der die Substanzen tatsächlich eingesetzt
 * werden; die Grafiken zeigen daher die Wirkung auf einen vasodilatierten
 * Kreislauf.
 */
export const BASELINE = {
  hr: 80,
  sv: 65,
  /** Systemischer Gefäßwiderstand in dyn·s·cm⁻⁵. */
  svr: 800,
  cvp: 6,
}

/** Obergrenze des Herzzeitvolumens: der venöse Rückstrom begrenzt die Füllung. */
const CO_MAX_FACTOR = 1.9

const baseCo = () => (BASELINE.sv * BASELINE.hr) / 1000

/** Sättigung des Herzzeitvolumens: über dem Ausgangswert nimmt der Zuwachs ab. */
function saturateCo(co: number) {
  const base = baseCo()
  const max = base * CO_MAX_FACTOR
  if (co <= base) return co
  return base + (max - base) * (1 - Math.exp(-(co - base) / (max - base)))
}

export interface Haemodynamics {
  /** Herzfrequenz, 1/min. */
  hr: number
  /** Schlagvolumen, ml. */
  sv: number
  /** Herzzeitvolumen, l/min. */
  co: number
  /** Systemischer Gefäßwiderstand, dyn·s·cm⁻⁵. */
  svr: number
  /** Arterieller Mitteldruck, mmHg. */
  map: number
  /** Kontraktilität, 1 = Ausgangswert. */
  contractility: number
  /** Renale und mesenteriale Perfusion, 1 = Ausgangswert. */
  splanchnic: number
  /** Myokardialer Sauerstoffverbrauch, 1 = Ausgangswert. */
  mvo2: number
}

/**
 * Hämodynamik unter einer Dosis, in zwei Schritten: erst Kontraktilität,
 * Widerstand und unreflektierte Frequenz, dann die Dämpfung der Frequenz
 * durch den Barorezeptorenreflex.
 */
export function haemodynamics(drug: DrugProfile, dose: number): Haemodynamics {
  const a = activations(drug, dose)

  const contractility = 1 + 0.75 * a.beta1 + 0.2 * a.beta2 + 0.1 * a.alpha1
  const svr = BASELINE.svr * (1 + 0.7 * a.alpha1 - 0.35 * a.beta2 - 0.35 * a.da1)
  const hrDirect = BASELINE.hr * (1 + 0.55 * a.beta1 + 0.3 * a.beta2)
  const afterload = svr / BASELINE.svr

  // Schlagvolumen: mehr Kontraktilität mit abnehmendem Zugewinn, Gegenwirkung der Nachlast.
  const sv = BASELINE.sv * (1 + 0.45 * (contractility - 1)) * (1 - 0.3 * (afterload - 1))

  const mapBase = (baseCo() * BASELINE.svr) / 80 + BASELINE.cvp
  const mapDirect = (saturateCo((sv * hrDirect) / 1000) * svr) / 80 + BASELINE.cvp

  // Barorezeptorenreflex: je 10 mmHg Anstieg des Mitteldrucks etwa 7 % weniger Frequenz.
  const reflex = Math.max(0.55, 1 - 0.007 * (mapDirect - mapBase))
  const hr = hrDirect * reflex
  const co = saturateCo((sv * hr) / 1000)
  const map = (co * svr) / 80 + BASELINE.cvp

  const splanchnic = (co / baseCo()) * (1 - 0.55 * a.alpha1 + 0.5 * a.da1)
  const mvo2 = contractility * (hr / BASELINE.hr) * (1 + 0.35 * (afterload - 1))

  return { hr, sv, co, svr, map, contractility, splanchnic, mvo2 }
}

/** Hämodynamik ohne Medikament, als Bezugspunkt der Grafiken. */
export const baselineHaemodynamics = (): Haemodynamics => ({
  hr: BASELINE.hr,
  sv: BASELINE.sv,
  co: baseCo(),
  svr: BASELINE.svr,
  map: (baseCo() * BASELINE.svr) / 80 + BASELINE.cvp,
  contractility: 1,
  splanchnic: 1,
  mvo2: 1,
})

/**
 * Systemischer Gefäßwiderstand aus gemessenen Größen, wie am
 * Pulmonalarterienkatheter berechnet: SVR = (MAP − ZVD) · 80 / HZV.
 */
export const svrFrom = (map: number, cvp: number, co: number) => ((map - cvp) * 80) / co

/* ------------------------------------------------------------------ *
 * Verdünnung, Laufrate und Titration
 * ------------------------------------------------------------------ */

export interface InfusionPreset {
  key: string
  name: string
  /** Wirkstoffmenge je Spritze in mg. */
  mg: number
  /** Volumen der Spritze in ml. */
  ml: number
  /** Übliche Dosis, Untergrenze. */
  low: number
  /** Übliche Dosis, Obergrenze. */
  high: number
  /** Einheit der Dosis. */
  unit: 'µg/kg/min' | 'µg/min' | 'mg/kg/min'
  note: string
}

export const INFUSION_PRESETS: InfusionPreset[] = [
  {
    key: 'noradrenalin',
    name: 'Noradrenalin',
    mg: 5,
    ml: 50,
    low: 0.01,
    high: 0.5,
    unit: 'µg/kg/min',
    note: 'zentral geben; kurzfristig peripher nur verdünnt und unter Sicht, weil ein Extravasat Nekrosen verursacht',
  },
  {
    key: 'adrenalin',
    name: 'Adrenalin',
    mg: 5,
    ml: 50,
    low: 0.01,
    high: 0.3,
    unit: 'µg/kg/min',
    note: 'unter 0,05 µg/kg/min überwiegt β, darüber nimmt die α-Wirkung zu',
  },
  {
    key: 'dobutamin',
    name: 'Dobutamin',
    mg: 250,
    ml: 50,
    low: 2,
    high: 20,
    unit: 'µg/kg/min',
    note: 'β₁ und β₂: steigert das Herzzeitvolumen, senkt den Widerstand, macht Tachykardie',
  },
  {
    key: 'dopamin',
    name: 'Dopamin',
    mg: 250,
    ml: 50,
    low: 2,
    high: 15,
    unit: 'µg/kg/min',
    note: 'heute selten; die vermeintliche Nierendosis hat keinen belegten Nutzen',
  },
  {
    key: 'milrinon',
    name: 'Milrinon',
    mg: 10,
    ml: 50,
    low: 0.25,
    high: 0.75,
    unit: 'µg/kg/min',
    note: 'rezeptorunabhängig, lange Wirkdauer, Dosis bei Niereninsuffizienz reduzieren',
  },
  {
    key: 'nitroglycerin',
    name: 'Nitroglycerin',
    mg: 50,
    ml: 50,
    low: 10,
    high: 200,
    unit: 'µg/min',
    note: 'gewichtsunabhängig titriert; Toleranz nach etwa 24 Stunden',
  },
]

/** Konzentration der fertigen Spritze in µg je ml. */
export const concentrationUgPerMl = (p: InfusionPreset) => (p.mg * 1000) / p.ml

/** Laufrate in ml/h für eine gewünschte Dosis. */
export function rateMlPerHour(p: InfusionPreset, dose: number, weightKg: number): number {
  const ugPerMin = p.unit === 'µg/kg/min' ? dose * weightKg : p.unit === 'mg/kg/min' ? dose * weightKg * 1000 : dose
  return (ugPerMin * 60) / concentrationUgPerMl(p)
}

/** Dosis, die sich aus einer abgelesenen Laufrate ergibt. */
export function doseFromRate(p: InfusionPreset, mlPerHour: number, weightKg: number): number {
  const ugPerMin = (mlPerHour * concentrationUgPerMl(p)) / 60
  return p.unit === 'µg/kg/min' ? ugPerMin / weightKg : p.unit === 'mg/kg/min' ? ugPerMin / weightKg / 1000 : ugPerMin
}

/**
 * Zeit in Minuten, bis eine Änderung der Laufrate den Patienten erreicht:
 * Das Totraumvolumen der Leitung muss erst durchgespült werden. Bei kleinen
 * Raten dauert das lange – der Grund für eigene, kurze Katecholaminschenkel
 * und dafür, dass eine Spülung einen unbeabsichtigten Bolus auslöst.
 */
export function lineDelayMinutes(deadSpaceMl: number, mlPerHour: number): number {
  if (mlPerHour <= 0) return Infinity
  return (deadSpaceMl / mlPerHour) * 60
}
