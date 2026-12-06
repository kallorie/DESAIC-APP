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
