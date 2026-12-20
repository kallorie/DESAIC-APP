/**
 * Modelle für die Kapitel zur Inneren Medizin: Schweregrad der Aortenstenose
 * und Leventhal-Score bei Myasthenia gravis.
 * Vereinfachte Lehrmodelle, keine Behandlungsanweisung.
 */

export type AsGrade = 'leicht' | 'mittelgradig' | 'hochgradig'

/**
 * Schweregrad der Aortenstenose aus Klappenöffnungsfläche (cm²), mittlerem Gradienten (mmHg)
 * und maximaler Flussgeschwindigkeit (m/s). Maßgeblich ist das ungünstigste Kriterium.
 */
export function asGrade(aoa: number, meanGradient: number, vmax: number): AsGrade {
  if (aoa < 1 || meanGradient >= 40 || vmax >= 4) return 'hochgradig'
  if (aoa <= 1.5 || meanGradient >= 20 || vmax >= 3) return 'mittelgradig'
  return 'leicht'
}

/** Vereinfachte Bernoulli-Gleichung: Druckgradient (mmHg) = 4 · v² (v in m/s). */
export function bernoulliGradient(v: number): number {
  return 4 * v * v
}

export interface LeventhalInput {
  /** Krankheitsdauer über 6 Jahre */
  dauer: boolean
  /** chronische Lungenerkrankung */
  copd: boolean
  /** Pyridostigmin-Tagesdosis über 750 mg */
  pyridostigmin: boolean
  /** Vitalkapazität unter 2,9 l */
  vk: boolean
}

/** Leventhal-Score: ab 34 Punkten ist eine postoperative Nachbeatmung wahrscheinlich. */
export function leventhal(i: LeventhalInput): { points: number; highRisk: boolean } {
  const points = (i.dauer ? 12 : 0) + (i.copd ? 10 : 0) + (i.pyridostigmin ? 8 : 0) + (i.vk ? 4 : 0)
  return { points, highRisk: points >= 34 }
}

/* ------------------------------------------------------------------ *
 * Pulmonale Hypertonie
 * ------------------------------------------------------------------ */

export interface PhGroup {
  group: 1 | 2 | 3 | 4 | 5
  label: string
  examples: string
  treatment: string
}

/** Die fünf Gruppen der pulmonalen Hypertonie. */
export const PH_GROUPS: PhGroup[] = [
  {
    group: 1,
    label: 'pulmonalarterielle Hypertonie',
    examples: 'idiopathisch, erblich, bei Bindegewebserkrankung, angeborenem Herzfehler oder Medikamenten',
    treatment: 'gezielte Therapie mit Endothelinantagonisten, Phosphodiesterase-5-Hemmern, Prostazyklinanaloga',
  },
  {
    group: 2,
    label: 'bei Linksherzerkrankung',
    examples: 'Herzinsuffizienz mit reduzierter oder erhaltener Funktion, Klappenvitien',
    treatment: 'Behandlung der Grunderkrankung; gezielte Therapie ist hier nicht angezeigt und kann schaden',
  },
  {
    group: 3,
    label: 'bei Lungenerkrankung oder Hypoxie',
    examples: 'COPD, Lungenfibrose, Schlafapnoe, Höhenaufenthalt',
    treatment: 'Grunderkrankung behandeln, Sauerstoff gegen die hypoxische Vasokonstriktion',
  },
  {
    group: 4,
    label: 'chronisch thromboembolisch',
    examples: 'organisierte Thromben nach Lungenembolie (CTEPH)',
    treatment: 'Endarteriektomie, Ballonangioplastie, dauerhafte Antikoagulation, Riociguat',
  },
  {
    group: 5,
    label: 'unklare oder mehrfache Mechanismen',
    examples: 'Sarkoidose, Sichelzellkrankheit, chronische Niereninsuffizienz',
    treatment: 'nach Grunderkrankung',
  },
]

/** Hämodynamische Definition seit 2022. */
export const PH_DEFINITION = { mpap: 20, pvrWoodUnits: 2, wedge: 15 }

export interface PhRiskInput {
  /** Funktionsklasse nach der WHO, 1 bis 4. */
  whoClass: 1 | 2 | 3 | 4
  /** Zeichen der Rechtsherzinsuffizienz. */
  rvFailure: boolean
  /** Eingriffsgröße. */
  surgery: 'klein' | 'mittel' | 'gross'
  /** Dringlichkeit. */
  emergency: boolean
}

export interface PhRiskResult {
  score: number
  band: 'erhöht' | 'hoch' | 'sehr hoch'
  advice: string
}

/**
 * Perioperatives Risiko bei pulmonaler Hypertonie. Auch der kleine Eingriff
 * bleibt riskant: Die Sterblichkeit nicht herzchirurgischer Eingriffe liegt
 * deutlich über der von Patienten ohne pulmonale Hypertonie.
 */
export function phRisk({ whoClass, rvFailure, surgery, emergency }: PhRiskInput): PhRiskResult {
  let score = whoClass - 1
  if (rvFailure) score += 2
  if (surgery === 'mittel') score += 1
  if (surgery === 'gross') score += 2
  if (emergency) score += 2
  const band: PhRiskResult['band'] = score >= 5 ? 'sehr hoch' : score >= 3 ? 'hoch' : 'erhöht'
  const advice =
    band === 'sehr hoch'
      ? 'Eingriff nur im Zentrum mit Erfahrung, invasives Monitoring, Vasopressor und inhalativer Vasodilatator bereit, postoperativ Intensivstation und verlängerte Überwachung.'
      : band === 'hoch'
        ? 'Invasive Druckmessung, Noradrenalin bereit, gezielte Therapie fortführen, postoperative Überwachung auf einer Intensiv- oder Überwachungsstation.'
        : 'Auch beim kleinen Eingriff gilt: gezielte Therapie fortführen, Hypoxie, Hyperkapnie und Azidose vermeiden, verlängerte Überwachung im Aufwachraum.'
  return { score, band, advice }
}

/** Was den pulmonalen Gefäßwiderstand perioperativ steigert. */
export const PVR_RAISERS = [
  'Hypoxie: der stärkste Reiz über die hypoxische pulmonale Vasokonstriktion',
  'Hyperkapnie und Azidose',
  'Schmerz, flache Narkose, Stress',
  'hoher PEEP und große Tidalvolumina, aber auch Atelektasen',
  'Hypothermie',
  'Lachgas in höherer Konzentration',
]

/* ------------------------------------------------------------------ *
 * Pleuraerguss und Pneumothorax
 * ------------------------------------------------------------------ */

export interface EffusionInput {
  /** Eiweiß im Erguss geteilt durch Eiweiß im Serum. */
  proteinRatio: number
  /** LDH im Erguss geteilt durch LDH im Serum. */
  ldhRatio: number
  /** LDH im Erguss in Einheiten je Liter. */
  effusionLdh: number
  /** Obere Normgrenze der LDH im Serum. */
  serumLdhUpperLimit: number
}

/**
 * Kriterien nach Light: Ein Exsudat liegt vor, wenn eines der drei Kriterien
 * erfüllt ist. Die Regel erkennt Exsudate nahezu immer, stuft aber manches
 * Transsudat unter Diuretika falsch ein.
 */
export function lightCriteria(v: EffusionInput): { exudate: boolean; met: string[] } {
  const met: string[] = []
  if (v.proteinRatio > 0.5) met.push('Eiweißquotient über 0,5')
  if (v.ldhRatio > 0.6) met.push('LDH-Quotient über 0,6')
  if (v.effusionLdh > (2 / 3) * v.serumLdhUpperLimit) met.push('LDH im Erguss über zwei Dritteln der oberen Serumnorm')
  return { exudate: met.length > 0, met }
}

export interface PleuralCondition {
  id: string
  label: string
  sign: string
  action: string
}

export const PLEURAL_CONDITIONS: PleuralCondition[] = [
  {
    id: 'transsudat',
    label: 'Transsudat',
    sign: 'beidseits, klar, niedriges Eiweiß; Herzinsuffizienz, Leberzirrhose, nephrotisches Syndrom',
    action: 'Grunderkrankung behandeln; eine Punktion dient der Entlastung, nicht der Heilung',
  },
  {
    id: 'exsudat',
    label: 'Exsudat',
    sign: 'einseitig, trüb, hohes Eiweiß und hohe LDH; Infektion, Malignom, Lungenembolie',
    action: 'Punktion zur Diagnostik mit Zytologie, Mikrobiologie, pH und Glukose',
  },
  {
    id: 'empyem',
    label: 'komplizierter Erguss und Empyem',
    sign: 'pH unter 7,2, Glukose niedrig, Eiter oder Keimnachweis',
    action: 'Drainage und Antibiotika; eine alleinige Punktion genügt nicht',
  },
  {
    id: 'pneumothorax',
    label: 'Spontanpneumothorax',
    sign: 'plötzlicher Schmerz und Luftnot, fehlendes Atemgeräusch, fehlendes Pleuragleiten im Ultraschall',
    action: 'klein und beschwerdearm: beobachten und Sauerstoff; sonst Punktion oder Drainage',
  },
  {
    id: 'spannung',
    label: 'Spannungspneumothorax',
    sign: 'Hypotonie, gestaute Halsvenen, steigender Beatmungsdruck',
    action: 'sofortige Entlastung ohne Bildgebung, danach Drainage',
  },
]

/**
 * Nach einer Entlastung von mehr als etwa 1,5 Litern in einer Sitzung droht
 * ein Reexpansionsödem; deshalb wird langsam und in Portionen abgelassen.
 */
export const SAFE_DRAINAGE_ML = 1500
