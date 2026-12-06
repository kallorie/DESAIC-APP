/**
 * Modell des kardialen Aktionspotenzials und der Angriffspunkte der
 * Antiarrhythmika nach Singh-Vaughan-Williams.
 *
 * Das Aktionspotenzial wird als Abschnittsfunktion aus den fünf Phasen
 * zusammengesetzt. Die Klassen verändern drei Stellgrößen: die
 * Aufstrichgeschwindigkeit (Natriumkanal, Klasse I), die Plateaudauer
 * (Kalziumeinwärtsstrom, Klasse IV) und die Repolarisationsdauer
 * (Kaliumauswärtsstrom, Klasse III). Aus diesen Größen folgen die im EKG
 * sichtbaren Veränderungen von QRS-Breite und QT-Zeit.
 *
 * Didaktische Näherung, keine Simulation einzelner Ionenströme.
 */

export type DrugClass = 'none' | 'Ia' | 'Ib' | 'Ic' | 'II' | 'III' | 'IV'

export interface ClassInfo {
  klass: DrugClass
  label: string
  /** Hemmung des schnellen Natriumkanals, 0 bis 1. */
  naBlock: number
  /** Hemmung des Kaliumauswärtsstroms, 0 bis 1 (negativ: Zunahme). */
  kBlock: number
  /** Hemmung des Kalziumeinwärtsstroms, 0 bis 1. */
  caBlock: number
  /** Dämpfung der diastolischen Spontandepolarisation im Sinusknoten, 0 bis 1. */
  automaticity: number
  substances: string
  indication: string
}

export const CLASSES: ClassInfo[] = [
  {
    klass: 'none',
    label: 'ohne Antiarrhythmikum',
    naBlock: 0,
    kBlock: 0,
    caBlock: 0,
    automaticity: 0,
    substances: '–',
    indication: '–',
  },
  {
    klass: 'Ia',
    label: 'Klasse Ia',
    naBlock: 0.45,
    kBlock: 0.35,
    caBlock: 0,
    automaticity: 0.15,
    substances: 'Chinidin, Disopyramid, Ajmalin',
    indication: 'supraventrikuläre und ventrikuläre Tachykardien, Präexzitation',
  },
  {
    klass: 'Ib',
    label: 'Klasse Ib',
    naBlock: 0.2,
    kBlock: -0.25,
    caBlock: 0,
    automaticity: 0.1,
    substances: 'Lidocain, Mexiletin, Phenytoin',
    indication: 'ventrikuläre Arrhythmien, besonders ischämiebedingt',
  },
  {
    klass: 'Ic',
    label: 'Klasse Ic',
    naBlock: 0.8,
    kBlock: 0,
    caBlock: 0,
    automaticity: 0.2,
    substances: 'Flecainid, Propafenon',
    indication: 'Vorhofflimmern ohne strukturelle Herzerkrankung',
  },
  {
    klass: 'II',
    label: 'Klasse II',
    naBlock: 0,
    kBlock: 0,
    caBlock: 0.2,
    automaticity: 0.6,
    substances: 'Metoprolol, Esmolol, Landiolol',
    indication: 'Frequenzkontrolle, Sinustachykardie, Ischämie',
  },
  {
    klass: 'III',
    label: 'Klasse III',
    naBlock: 0,
    kBlock: 0.7,
    caBlock: 0,
    automaticity: 0.2,
    substances: 'Amiodaron, Sotalol, Dronedaron',
    indication: 'Kammerflimmern, Vorhofflimmern, ventrikuläre Tachykardie',
  },
  {
    klass: 'IV',
    label: 'Klasse IV',
    naBlock: 0,
    kBlock: 0,
    caBlock: 0.7,
    automaticity: 0.5,
    substances: 'Verapamil, Diltiazem',
    indication: 'supraventrikuläre Tachykardien, Frequenzkontrolle',
  },
]

export const classByKey = (k: DrugClass) => CLASSES.find((c) => c.klass === k) ?? CLASSES[0]

/** Dauer der Phasen des Ventrikelaktionspotenzials ohne Medikament, in ms. */
export const PHASES = { upstroke: 2, phase1: 6, plateau: 180, repol: 110 }

export interface ApShape {
  /** Punkte des Potenzialverlaufs: Zeit in ms, Potenzial in mV. */
  points: { t: number; v: number }[]
  /** Dauer des Aktionspotenzials bis zur 90-prozentigen Repolarisation, ms. */
  apd90: number
  /** Dauer des Aufstrichs, ms; steht für die Leitungsgeschwindigkeit. */
  upstroke: number
  /** QRS-Breite im EKG, ms. */
  qrs: number
  /** QT-Zeit im EKG, ms. */
  qt: number
}

const V_REST = -88
const V_PEAK = 32
const V_PLATEAU = 8
const V_NOTCH = 2

/**
 * Verlauf des Aktionspotenzials unter einer Wirkstoffklasse.
 *
 * Der Natriumblock verlängert den Aufstrich und damit die QRS-Breite,
 * der Kaliumblock verlängert die Repolarisation und damit die QT-Zeit,
 * der Kalziumblock verkürzt das Plateau.
 */
export function actionPotential(info: ClassInfo): ApShape {
  const upstroke = PHASES.upstroke * (1 + 4 * info.naBlock)
  const plateau = PHASES.plateau * (1 - 0.45 * info.caBlock)
  const repol = PHASES.repol * (1 + 1.4 * info.kBlock)
  const peak = V_PEAK - 10 * info.naBlock
  const plateauV = V_PLATEAU - 6 * info.caBlock

  const points: { t: number; v: number }[] = []
  points.push({ t: 0, v: V_REST })
  points.push({ t: upstroke, v: peak })
  points.push({ t: upstroke + PHASES.phase1, v: V_NOTCH + plateauV })
  // Plateau mit leichtem Abfall
  const plateauStart = upstroke + PHASES.phase1
  for (let i = 1; i <= 8; i++) {
    const f = i / 8
    points.push({ t: plateauStart + f * plateau, v: plateauV - 14 * f })
  }
  const repolStart = plateauStart + plateau
  for (let i = 1; i <= 12; i++) {
    const f = i / 12
    // Repolarisation als Sigmoide zwischen Plateauende und Ruhepotenzial
    const from = plateauV - 14
    const s = 1 / (1 + Math.exp(-8 * (f - 0.5)))
    points.push({ t: repolStart + f * repol, v: from + (V_REST - from) * s })
  }
  const total = repolStart + repol
  points.push({ t: total + 40, v: V_REST })

  return {
    points,
    apd90: repolStart + repol * 0.9,
    upstroke,
    qrs: 95 * (1 + 0.95 * info.naBlock),
    qt: 390 * (1 + 0.42 * info.kBlock + 0.1 * info.naBlock),
  }
}

/** Grenzwert, ab dem die QT-Zeit als verlängert gilt (Mann/Frau gemittelt), ms. */
export const QT_LIMIT = 450

/** Beurteilung des Torsade-Risikos aus der QT-Zeit. */
export const torsadeRisk = (qt: number) => (qt >= 500 ? 'hoch' : qt >= QT_LIMIT ? 'erhöht' : 'nicht erhöht')
