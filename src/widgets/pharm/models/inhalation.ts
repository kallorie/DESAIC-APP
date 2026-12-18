/**
 * Rechenmodelle zu den Inhalationsanästhetika.
 *
 * Alle Funktionen sind rein und durch Tests gegen Lehrbuchwerte abgesichert.
 * Die Kinetikmodelle sind bewusst einfache Näherungen: sie geben die
 * Rangfolge und die Größenordnung der Lehrbuchkurven wieder, nicht die
 * Messwerte einer einzelnen Studie.
 */

export interface Agent {
  key: string
  name: string
  /** Blut-Gas-Verteilungskoeffizient bei 37 °C. */
  blutGas: number
  /** Öl-Gas-Verteilungskoeffizient bei 37 °C, Maß der Lipophilie. */
  oelGas: number
  /** MAC50 in 100 % Sauerstoff, Vol.-%, für Patienten um 40 Jahre. */
  mac: number
  /** Siedepunkt in °C bei 101,3 kPa. */
  siedepunkt: number
  /** Dampfdruck bei 20 °C in kPa. */
  dampfdruck: number
  /** Anteil, der im Körper metabolisiert wird, in Prozent. */
  metabolisierung: number
  /** Treibhauspotenzial über 100 Jahre, bezogen auf CO₂ = 1. Richtwert. */
  gwp100: number
  /** Dichte der Flüssigkeit in g/ml; für Gase nicht definiert. */
  dichte?: number
  /** Molare Masse in g/mol. */
  molmasse: number
}

/** Klinisch relevante Inhalationsanästhetika, Halothan als historische Referenz. */
export const AGENTS: Agent[] = [
  { key: 'des', name: 'Desfluran', blutGas: 0.42, oelGas: 19, mac: 6.0, siedepunkt: 22.8, dampfdruck: 88.5, metabolisierung: 0.02, gwp100: 2540, dichte: 1.47, molmasse: 168 },
  { key: 'sevo', name: 'Sevofluran', blutGas: 0.69, oelGas: 47, mac: 2.0, siedepunkt: 58.5, dampfdruck: 21.3, metabolisierung: 4, gwp100: 130, dichte: 1.52, molmasse: 200.1 },
  { key: 'iso', name: 'Isofluran', blutGas: 1.4, oelGas: 91, mac: 1.2, siedepunkt: 48.5, dampfdruck: 31.9, metabolisierung: 0.5, gwp100: 510, dichte: 1.5, molmasse: 184.5 },
  { key: 'hal', name: 'Halothan', blutGas: 2.3, oelGas: 224, mac: 0.8, siedepunkt: 50.2, dampfdruck: 32.5, metabolisierung: 30, gwp100: 50, dichte: 1.87, molmasse: 197.4 },
  { key: 'n2o', name: 'Lachgas', blutGas: 0.47, oelGas: 1.4, mac: 115, siedepunkt: -88.5, dampfdruck: 5200, metabolisierung: 0.004, gwp100: 265, molmasse: 44 },
  { key: 'xe', name: 'Xenon', blutGas: 0.14, oelGas: 1.9, mac: 71, siedepunkt: -107.1, dampfdruck: 0, metabolisierung: 0, gwp100: 0, molmasse: 131.3 },
]

export const agentByKey = (key: string) => AGENTS.find((a) => a.key === key)!

export interface UptakeInput {
  /** Blut-Gas-Verteilungskoeffizient. */
  blutGas: number
  /** Alveoläre Ventilation in l/min. */
  ventilation: number
  /** Herzzeitvolumen in l/min. */
  hzv: number
  /** Funktionelle Residualkapazität in l. */
  frc?: number
}

/**
 * Anteil der inspiratorischen Konzentration, der sich in der ersten Phase
 * alveolär einstellt: V̇A / (V̇A + λ · Q̇).
 *
 * Das ist das Gleichgewicht zwischen Zufuhr über die Ventilation und Abtransport
 * über das Blut, solange das gemischtvenöse Blut noch kein Anästhetikum
 * zurückbringt. Je blutlöslicher die Substanz und je höher das Herzzeitvolumen,
 * desto tiefer liegt dieses Plateau.
 */
export function plateauFaFi({ blutGas, ventilation, hzv }: UptakeInput) {
  return ventilation / (ventilation + blutGas * hzv)
}

/**
 * FA/FI über die Zeit: zwei Zeitkonstanten, eine schnelle für das Auffüllen der
 * FRC und eine langsame für die Aufsättigung der Gewebe.
 *
 * @param t Zeit nach Beginn der Zufuhr in Minuten
 */
export function faFi(t: number, input: UptakeInput) {
  if (t <= 0) return 0
  const { blutGas, ventilation, hzv, frc = 2.5 } = input
  const p = plateauFaFi({ blutGas, ventilation, hzv })
  const tauLunge = frc / (ventilation + blutGas * hzv)
  const tauGewebe = 20 * blutGas + 8
  return p * (1 - Math.exp(-t / tauLunge)) + (1 - p) * (1 - Math.exp(-t / tauGewebe))
}

/**
 * Abflutung: FA/FA0 nach Ende der Zufuhr.
 *
 * Der erste Term beschreibt das Auswaschen der Lunge, der zweite die Rückgabe
 * aus den Geweben. Der Gewebeanteil wächst mit Blutlöslichkeit und Narkosedauer,
 * deshalb erwachen Patienten nach langer Narkose mit gut löslichen Substanzen
 * später.
 *
 * @param t Zeit nach Ende der Zufuhr in Minuten
 * @param dauerMin Dauer der vorangegangenen Zufuhr in Minuten
 */
export function washout(t: number, input: UptakeInput & { dauerMin: number }) {
  if (t <= 0) return 1
  const { blutGas, ventilation, hzv, frc = 2.5, dauerMin } = input
  const tauLunge = frc / (ventilation + blutGas * hzv)
  const tauGewebe = 20 * blutGas + 8
  // Gewebeanteil: wie weit die langsamen Speicher zur Zeit des Abstellens gefüllt sind.
  const speicher = (1 - plateauFaFi(input)) * (1 - Math.exp(-dauerMin / tauGewebe))
  const w = Math.min(0.85, speicher)
  return (1 - w) * Math.exp(-t / tauLunge) + w * Math.exp(-t / (tauGewebe * 4))
}

/** Zeit in Minuten, bis FA/FA0 den Zielwert unterschreitet; null, wenn nicht erreicht. */
export function washoutTime(ziel: number, input: UptakeInput & { dauerMin: number }, maxMin = 120) {
  for (let t = 0; t <= maxMin; t += 0.25) if (washout(t, input) <= ziel) return t
  return null
}

/**
 * MAC in Abhängigkeit vom Alter nach Mapleson: je Lebensdekade etwa 6 % weniger.
 *
 * @param mac40 MAC50 bei 40 Jahren in Vol.-%
 */
export function macAlter(mac40: number, alter: number) {
  return mac40 * Math.pow(10, -0.00269 * (alter - 40))
}

export interface MacInput {
  mac40: number
  alter: number
  /** Beigemischtes Lachgas in Vol.-%; wirkt additiv. */
  n2oProzent?: number
  /** Körperkerntemperatur in °C. */
  tempC?: number
}

/**
 * MAC unter Berücksichtigung von Alter, Lachgasbeimischung und Temperatur.
 *
 * Lachgas wird als additiver MAC-Anteil verrechnet (MAC N₂O = 105 Vol.-% bei
 * 40 Jahren), Hypothermie mit etwa 5 % MAC-Abfall je Grad unter 37 °C.
 */
export function macGesamt({ mac40, alter, n2oProzent = 0, tempC = 37 }: MacInput) {
  const eigen = macAlter(mac40, alter)
  const n2oAnteil = n2oProzent / macAlter(105, alter)
  const rest = Math.max(0, 1 - n2oAnteil)
  const tempFaktor = Math.max(0.2, 1 - 0.05 * (37 - tempC))
  return eigen * rest * tempFaktor
}

/** Abgeleitete MAC-Werte als Vielfache der MAC50. */
export const MAC_FAKTOREN = {
  awake: 0.34,
  mac50: 1,
  mac95: 1.3,
  ei: 1.5,
  bar: 1.6,
} as const

/**
 * Dampfvolumen in ml, das 1 ml flüssiges Anästhetikum bei 20 °C und 101,3 kPa
 * ergibt: V = (Dichte / Molmasse) · molares Normvolumen.
 */
export function dampfVolumen(agent: Agent, tempC = 20) {
  if (!agent.dichte) return NaN
  const molvolumen = 22.414 * ((273.15 + tempC) / 273.15) * 1000 // ml/mol
  return (agent.dichte / agent.molmasse) * molvolumen
}

/**
 * Verbrauch an Flüssigkeit in ml/h bei gegebener exspiratorischer Konzentration
 * und Frischgasfluss. Im offenen System entspricht der Verbrauch dem Produkt aus
 * Fluss und Konzentration.
 */
export function verbrauchMlProStunde(agent: Agent, volProzent: number, frischgasLMin: number) {
  const dampfMlProMin = frischgasLMin * 1000 * (volProzent / 100)
  return (dampfMlProMin * 60) / dampfVolumen(agent)
}

/** CO₂-Äquivalent in kg für eine Stunde mit 1 MAC bei gegebenem Frischgasfluss. */
export function co2AequivalentProMacStunde(agent: Agent, frischgasLMin = 1) {
  if (!agent.dichte) {
    // Gase werden direkt dosiert: Masse aus Volumenstrom und molarer Masse.
    const anteil = Math.min(1, agent.mac / 100)
    const literProStunde = frischgasLMin * 60 * anteil
    const mol = literProStunde / 24.05
    return (mol * agent.molmasse * agent.gwp100) / 1000
  }
  const ml = verbrauchMlProStunde(agent, agent.mac, frischgasLMin)
  const gramm = ml * agent.dichte
  return (gramm * agent.gwp100) / 1000
}

/**
 * Relative Veränderung von Kreislaufgrößen unter 0 bis 2 MAC, bezogen auf den
 * Wachwert (1,0 = unverändert).
 *
 * Die Steigungen geben die Rangfolge der Lehrbuchtabellen wieder: Halothan
 * vorwiegend negativ inotrop, Isofluran und Desfluran vorwiegend vasodilatierend
 * mit Anstieg der Herzfrequenz, Sevofluran dazwischen.
 */
export interface KreislaufSteigung {
  /** Änderung je MAC, als Faktor: −0,2 bedeutet 20 % Abfall bei 1 MAC. */
  hf: number
  svr: number
  kontraktilitaet: number
}

export const KREISLAUF: Record<string, KreislaufSteigung> = {
  des: { hf: 0.16, svr: -0.22, kontraktilitaet: -0.1 },
  sevo: { hf: 0.05, svr: -0.15, kontraktilitaet: -0.12 },
  iso: { hf: 0.14, svr: -0.22, kontraktilitaet: -0.1 },
  hal: { hf: -0.08, svr: -0.04, kontraktilitaet: -0.26 },
  n2o: { hf: 0, svr: 0.05, kontraktilitaet: -0.04 },
  xe: { hf: -0.02, svr: 0.02, kontraktilitaet: 0 },
}

export interface Kreislauf {
  /** Herzfrequenz, relativ zum Wachwert. */
  hf: number
  /** Systemischer Gefäßwiderstand, relativ. */
  svr: number
  /** Myokardiale Kontraktilität, relativ. */
  kontraktilitaet: number
  /** Herzzeitvolumen, relativ: Produkt aus Frequenz und Schlagvolumen. */
  hzv: number
  /** Mittlerer arterieller Druck, relativ: HZV · SVR. */
  map: number
}

/** Kreislaufwirkung eines Anästhetikums bei der angegebenen MAC-Dosis. */
export function kreislauf(agentKey: string, mac: number): Kreislauf {
  const s = KREISLAUF[agentKey] ?? KREISLAUF.sevo
  const hf = 1 + s.hf * mac
  const svr = Math.max(0.3, 1 + s.svr * mac)
  const kontraktilitaet = Math.max(0.3, 1 + s.kontraktilitaet * mac)
  // Schlagvolumen folgt der Kontraktilität, gedämpft durch die Nachlastsenkung.
  const sv = kontraktilitaet * (1 + 0.25 * (1 - svr))
  const hzv = hf * sv
  return { hf, svr, kontraktilitaet, hzv, map: hzv * svr }
}

/* ---------------------------------------------------------------------------
 * Wirkung auf den Uterus und besondere Anwendungssituationen
 * ------------------------------------------------------------------------ */

/**
 * Uterustonus in Prozent des Ausgangswerts in Abhängigkeit von der
 * Narkosetiefe in Vielfachen der MAC. Volatile Anästhetika relaxieren den
 * Uterus dosisabhängig; bis etwa 0,5 MAC ist der Effekt gering, ab 1,5 MAC
 * deutlich. Lachgas wirkt nicht relaxierend.
 */
export function uterusTonus(macVielfaches: number) {
  const m = Math.max(0, macVielfaches)
  return Math.max(10, 100 * Math.exp(-0.62 * m * m))
}

/**
 * Relativer Blutverlust bei Sectio, bezogen auf 0,5 MAC. Er folgt dem
 * Tonusverlust, weil die Uteruskontraktion die wichtigste Blutstillung nach
 * der Entwicklung ist.
 */
export function sectioBlutverlust(macVielfaches: number) {
  return 100 + (uterusTonus(0.5) - uterusTonus(macVielfaches)) * 0.9
}

export interface VolatileSituation {
  id: string
  label: string
  empfehlung: string
  grund: string
}

export const VOLATILE_SITUATIONS: VolatileSituation[] = [
  {
    id: 'sectio',
    label: 'Sectio vor der Entwicklung',
    empfehlung: 'höchstens 0,5 bis 0,75 MAC, danach Umstieg auf Opioid und Lachgas oder TIVA',
    grund: 'dosisabhängige Uterusrelaxation mit stärkerem Blutverlust und schlechterer Oxytocinwirkung',
  },
  {
    id: 'retention',
    label: 'Plazentaretention, Uterusinversion',
    empfehlung: 'kurzzeitig hohe Konzentration erwünscht',
    grund: 'genau dieselbe Relaxation wird hier zum Therapieziel',
  },
  {
    id: 'asthma',
    label: 'Asthma, Bronchospasmus',
    empfehlung: 'Sevofluran bevorzugt, Desfluran meiden',
    grund: 'bronchodilatatorische Wirkung; Desfluran reizt die Atemwege, besonders über 1 MAC',
  },
  {
    id: 'neuro',
    label: 'Erhöhter Hirndruck',
    empfehlung: 'höchstens 1 MAC, besser total intravenös',
    grund: 'über 1 MAC überwiegt die Vasodilatation, die Autoregulation wird aufgehoben',
  },
  {
    id: 'kind',
    label: 'Inhalationseinleitung beim Kind',
    empfehlung: 'Sevofluran, Herzfrequenz überwachen',
    grund: 'nicht atemwegsreizend; Bradykardie vor allem bei Trisomie 21, Emergence Delirium beachten',
  },
  {
    id: 'mh',
    label: 'Verdacht auf maligne Hyperthermie',
    empfehlung: 'triggerfrei: kein volatiles Anästhetikum, kein Succinylcholin',
    grund: 'Vapor entfernen, Aktivkohlefilter oder gespültes Gerät, Dantrolen bereit',
  },
]
