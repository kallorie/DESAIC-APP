/**
 * Modell der Vasodilatatoren: Wie sich eine überwiegend venöse von einer
 * überwiegend arteriellen Dilatation unterscheidet.
 *
 * Venodilatation senkt das enddiastolische Volumen und damit nach dem
 * Frank-Starling-Mechanismus das Schlagvolumen, senkt aber auch die
 * Wandspannung und den Sauerstoffverbrauch. Arterielle Dilatation senkt
 * die Nachlast, steigert dadurch das Schlagvolumen und löst über den
 * Barorezeptorenreflex eine Tachykardie aus.
 *
 * Didaktische Näherung mit linearisierten Beziehungen; Richtung und
 * Größenordnung sind durch Tests abgesichert.
 */

export interface DilatorProfile {
  key: string
  name: string
  /** Anteil der venösen Dilatation, 0 bis 1. */
  venous: number
  /** Anteil der arteriellen Dilatation, 0 bis 1. */
  arterial: number
  dose: string
  note: string
}

export const DILATORS: DilatorProfile[] = [
  {
    key: 'ntg',
    name: 'Glyceroltrinitrat',
    venous: 0.85,
    arterial: 0.25,
    dose: '0,05–1 µg/kg/min i.v.',
    note: 'Vorlastsenkung, dadurch weniger Wandspannung und weniger O₂-Verbrauch; Toleranz innerhalb von Stunden',
  },
  {
    key: 'snp',
    name: 'Nitroprussidnatrium',
    venous: 0.5,
    arterial: 0.95,
    dose: '0,25–8 µg/kg/min i.v.',
    note: 'starke arterielle Dilatation, gut steuerbar; Zyanidfreisetzung begrenzt Dosis und Dauer',
  },
  {
    key: 'urapidil',
    name: 'Urapidil',
    venous: 0.3,
    arterial: 0.7,
    dose: '0,2–0,75 mg/kg i.v. als Bolus',
    note: 'α₁-Blockade und zentrale 5-HT1A-Wirkung, daher kaum Reflextachykardie',
  },
  {
    key: 'dihydralazin',
    name: 'Dihydralazin',
    venous: 0.1,
    arterial: 0.9,
    dose: '2–10 mg i.v.',
    note: 'arterioläre Dilatation mit ausgeprägter Reflextachykardie; Mittel der Wahl bei Präeklampsie',
  },
  {
    key: 'nifedipin',
    name: 'Dihydropyridin (z. B. Nifedipin)',
    venous: 0.15,
    arterial: 0.85,
    dose: 'oral bzw. Nicardipin/Clevidipin i.v.',
    note: 'arterielle Dilatation ohne negative Inotropie, Reflextachykardie möglich',
  },
]

export const dilatorByKey = (key: string) => DILATORS.find((d) => d.key === key) ?? DILATORS[0]

export interface DilatorEffect {
  /** Enddiastolischer Druck des linken Ventrikels, mmHg. */
  lvedp: number
  /** Schlagvolumen, ml. */
  sv: number
  /** Herzfrequenz, 1/min. */
  hr: number
  /** Herzzeitvolumen, l/min. */
  co: number
  /** Arterieller Mitteldruck, mmHg. */
  map: number
  /** Myokardialer Sauerstoffverbrauch, 1 = Ausgangswert. */
  mvo2: number
  /** Koronarperfusionsdruck in der Diastole, mmHg. */
  cpp: number
}

export const DILATOR_BASE = { lvedp: 12, sv: 70, hr: 75, map: 90, diastolic: 70 }

/**
 * Wirkung einer Dilatation auf die Hämodynamik.
 *
 * @param venous venöse Dilatation, 0 bis 1 der maximalen Wirkung
 * @param arterial arterielle Dilatation, 0 bis 1 der maximalen Wirkung
 * @param reflex Ausmaß des Barorezeptorenreflexes, 0 (geblockt) bis 1
 */
export function dilatorEffect(venous: number, arterial: number, reflex = 1): DilatorEffect {
  const lvedp = Math.max(2, DILATOR_BASE.lvedp - 9 * venous)
  // Frank-Starling: weniger Vorlast senkt das Schlagvolumen, weniger Nachlast hebt es.
  const sv = DILATOR_BASE.sv * (1 - 0.3 * venous + 0.35 * arterial)
  const map = DILATOR_BASE.map * (1 - 0.3 * arterial - 0.08 * venous)
  const hr = DILATOR_BASE.hr * (1 + reflex * 0.009 * (DILATOR_BASE.map - map))
  const co = (sv * hr) / 1000
  // Wandspannung nach Laplace: Vorlast und Nachlast gehen beide ein.
  const wall = (1 - 0.35 * venous) * (1 - 0.25 * arterial)
  const mvo2 = wall * (hr / DILATOR_BASE.hr)
  const diastolic = DILATOR_BASE.diastolic * (1 - 0.32 * arterial - 0.06 * venous)
  const cpp = diastolic - lvedp
  return { lvedp, sv, hr, co, map, mvo2, cpp }
}

/**
 * Zyanidbelastung unter Nitroprussidnatrium.
 *
 * Je Molekül werden fünf Zyanidionen frei; die Entgiftung über Rhodanase
 * benötigt Thiosulfat als Schwefeldonator. Ab 2 µg/kg/min wird parallel
 * Natriumthiosulfat in vierfacher Dosis empfohlen, die Infusionsdauer ist
 * auf 48 Stunden begrenzt.
 */
export function cyanideAdvice(dose: number, hours: number) {
  const thiosulfate = dose >= 2
  const tooLong = hours > 48
  return {
    thiosulfate,
    tooLong,
    /** Empfohlene Thiosulfatdosis, µg/kg/min. */
    thiosulfateDose: thiosulfate ? dose * 4 : 0,
    text: tooLong
      ? 'Infusionsdauer über 48 h: Umstellung auf ein anderes Antihypertensivum'
      : thiosulfate
        ? `ab 2 µg/kg/min parallel Natriumthiosulfat in vierfacher Dosis (${(dose * 4).toLocaleString('de-DE')} µg/kg/min)`
        : 'ohne Thiosulfat vertretbar, Dosis und Dauer dennoch begrenzen',
  }
}

/* ------------------------------------------------------------------ *
 * Pulmonale Vasodilatatoren
 * ------------------------------------------------------------------ */

export interface PulmonaryVasodilator {
  key: string
  name: string
  /** inhalativ oder systemisch. */
  route: 'inhalativ' | 'systemisch'
  dose: string
  /** Anteil, um den der pulmonale Gefäßwiderstand sinkt, 0 bis 1. */
  pvrDrop: number
  /** Anteil, um den der systemische Widerstand sinkt, 0 bis 1. */
  svrDrop: number
  note: string
}

export const PULMONARY_VASODILATORS: PulmonaryVasodilator[] = [
  {
    key: 'no',
    name: 'Stickstoffmonoxid inhalativ',
    route: 'inhalativ',
    dose: '5 bis 40 ppm',
    pvrDrop: 0.3,
    svrDrop: 0,
    note: 'wirkt nur in belüfteten Abschnitten, wird vom Hämoglobin sofort gebunden; Methämoglobin und NO₂ messen, Rebound beim Absetzen',
  },
  {
    key: 'iloprost',
    name: 'Iloprost inhalativ',
    route: 'inhalativ',
    dose: '2,5 bis 10 µg je Inhalation, 6- bis 9-mal täglich',
    pvrDrop: 0.25,
    svrDrop: 0.05,
    note: 'Prostazyklinanalogon, Wirkdauer 30 bis 90 min, kein spezielles Gerät nötig, hemmt die Thrombozytenaggregation',
  },
  {
    key: 'epoprostenol',
    name: 'Epoprostenol systemisch',
    route: 'systemisch',
    dose: 'ab 2 ng/kg/min, kontinuierlich',
    pvrDrop: 0.35,
    svrDrop: 0.3,
    note: 'sehr kurze Halbwertszeit, nur über einen sicheren Zugang; die Unterbrechung ist lebensgefährlich',
  },
  {
    key: 'sildenafil',
    name: 'Sildenafil oral',
    route: 'systemisch',
    dose: '3-mal 20 mg täglich',
    pvrDrop: 0.2,
    svrDrop: 0.15,
    note: 'Phosphodiesterase-5-Hemmer, verstärkt und verlängert die Wirkung von NO; mit Nitraten verboten',
  },
  {
    key: 'milrinon',
    name: 'Milrinon systemisch',
    route: 'systemisch',
    dose: '0,375 bis 0,75 µg/kg/min',
    pvrDrop: 0.2,
    svrDrop: 0.25,
    note: 'Inodilatator: senkt den pulmonalen Widerstand und steigert zugleich die Kontraktilität des rechten Ventrikels',
  },
]

export interface RvInput {
  /** Pulmonaler Mitteldruck in mmHg. */
  mpap: number
  /** Arterieller Mitteldruck in mmHg. */
  map: number
  /** Gewählter Vasodilatator. */
  drug: PulmonaryVasodilator | null
  /** Shuntanteil der Lunge, 0 bis 1: Dort wirkt nur ein systemisches Medikament. */
  shunt: number
}

export interface RvResult {
  mpap: number
  map: number
  /** Treibender Druck für die rechte Koronarperfusion: MAP minus mPAP. */
  gradient: number
  /** Anteil des Herzzeitvolumens, der durch nicht belüftete Abschnitte fließt. */
  shunt: number
  band: 'stabil' | 'grenzwertig' | 'kritisch'
}

/**
 * Wirkung eines pulmonalen Vasodilatators auf das rechte Herz. Inhalative
 * Substanzen erreichen nur belüftete Abschnitte: Sie senken den pulmonalen
 * Druck, ohne den systemischen zu senken, und verbessern das Verhältnis von
 * Ventilation und Perfusion. Systemische Substanzen dilatieren auch die
 * Gefäße nicht belüfteter Abschnitte und vergrößern damit den Shunt.
 */
export function rightHeart({ mpap, map, drug, shunt }: RvInput): RvResult {
  const pvrDrop = drug ? drug.pvrDrop : 0
  const svrDrop = drug ? drug.svrDrop : 0
  const newMpap = Math.max(12, mpap * (1 - pvrDrop))
  const newMap = Math.max(40, map * (1 - svrDrop))
  const newShunt = drug && drug.route === 'systemisch' ? Math.min(0.6, shunt * (1 + drug.pvrDrop)) : Math.max(0, shunt * (1 - pvrDrop * 0.5))
  const gradient = newMap - newMpap
  const band: RvResult['band'] = gradient < 30 ? 'kritisch' : gradient < 50 ? 'grenzwertig' : 'stabil'
  return { mpap: newMpap, map: newMap, gradient, shunt: newShunt, band }
}

/** Maßnahmen beim Rechtsherzversagen, in der Reihenfolge der Dringlichkeit. */
export const RV_MEASURES = [
  'Auslöser beheben: Hypoxie, Hyperkapnie, Azidose, Schmerz, hoher PEEP',
  'Systemischen Druck anheben, damit die rechte Koronararterie perfundiert bleibt (Noradrenalin, Vasopressin)',
  'Pulmonalen Widerstand senken, bevorzugt inhalativ (NO, Iloprost)',
  'Kontraktilität stützen (Dobutamin, Milrinon, Levosimendan)',
  'Volumen zurückhaltend geben: Der überdehnte rechte Ventrikel verdrängt den linken',
  'Rhythmus erhalten: Der Vorhofbeitrag ist für die rechte Füllung entscheidend',
]
