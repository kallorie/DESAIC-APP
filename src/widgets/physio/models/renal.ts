/**
 * Formeln zu Niere, Wasser- und Elektrolythaushalt.
 *
 * Alle Funktionen sind rein und durch Tests gegen bekannte Normwerte
 * abgesichert. Konzentrationen in mmol/l, sofern nicht anders angegeben.
 */

/** Anteil des Körpergewichts, der auf das Gesamtkörperwasser entfällt. */
export const TBW_FRACTION = { mann: 0.6, frau: 0.5, mannAelter: 0.5, frauAelter: 0.45 } as const

/**
 * Berechnete Serumosmolalität in mosmol/kg.
 * Glukose und Harnstoff werden in mmol/l eingesetzt.
 */
export function osmolality(na: number, glucose: number, urea: number) {
  return 2 * na + glucose + urea
}

/** Osmolale Lücke: gemessene minus berechnete Osmolalität; normal unter 10. */
export function osmolalGap(measured: number, na: number, glucose: number, urea: number) {
  return measured - osmolality(na, glucose, urea)
}

/**
 * Korrigiertes Natrium bei Hyperglykämie: Je 5,5 mmol/l Glukose über der Norm
 * sinkt das gemessene Natrium um etwa 2,4 mmol/l.
 */
export function correctedSodium(measuredNa: number, glucose: number) {
  return measuredNa + 2.4 * ((glucose - 5.5) / 5.5)
}

/** Gesamtkörperwasser in Litern. */
export function totalBodyWater(weightKg: number, fraction: number) {
  return weightKg * fraction
}

/**
 * Freies Wasserdefizit in Litern bei Hypernatriämie.
 * Zielnatrium standardmäßig 140 mmol/l.
 */
export function freeWaterDeficit(weightKg: number, fraction: number, na: number, target = 140) {
  return totalBodyWater(weightKg, fraction) * (na / target - 1)
}

/**
 * Erwarteter Anstieg des Serumnatriums je Liter Infusionslösung
 * (Adrogué-Madias). `infusateNa` ist die Summe aus Natrium und Kalium der
 * Lösung in mmol/l.
 */
export function sodiumChangePerLitre(infusateNa: number, serumNa: number, weightKg: number, fraction: number) {
  return (infusateNa - serumNa) / (totalBodyWater(weightKg, fraction) + 1)
}

/** Fraktionelle Natriumexkretion in Prozent. Kreatininwerte in derselben Einheit. */
export function feNa(urineNa: number, serumNa: number, urineCreat: number, serumCreat: number) {
  return ((urineNa * serumCreat) / (serumNa * urineCreat)) * 100
}

/** Fraktionelle Harnstoffexkretion in Prozent; unter Diuretikatherapie aussagekräftiger als FENa. */
export function feUrea(urineUrea: number, serumUrea: number, urineCreat: number, serumCreat: number) {
  return ((urineUrea * serumCreat) / (serumUrea * urineCreat)) * 100
}

/** Clearance in ml/min aus Urinkonzentration, Volumen pro Zeit und Serumkonzentration. */
export function clearance(urineConc: number, urineFlowMlMin: number, serumConc: number) {
  return (urineConc * urineFlowMlMin) / serumConc
}

/** Kreatininclearance nach Cockcroft und Gault, in ml/min. Kreatinin in µmol/l. */
export function cockcroftGault(ageYears: number, weightKg: number, creatinineUmol: number, female = false) {
  const base = ((140 - ageYears) * weightKg) / (0.814 * creatinineUmol)
  return female ? base * 0.85 : base
}

/** Filtrationsfraktion: Anteil des Plasmastroms, der filtriert wird; normal etwa 20 Prozent. */
export function filtrationFraction(gfrMlMin: number, renalPlasmaFlowMlMin: number) {
  return (gfrMlMin / renalPlasmaFlowMlMin) * 100
}

/**
 * Netto-Filtrationsdruck im Glomerulus in mmHg.
 * Kapillardruck minus onkotischer Druck minus Druck in der Bowman-Kapsel.
 */
export function netFiltrationPressure(capillary: number, oncotic: number, bowman: number) {
  return capillary - oncotic - bowman
}

/** Normwerte als Bezugsgrößen der Widgets. */
export const RENAL_NORMAL = {
  gfr: 125,
  renalPlasmaFlow: 625,
  capillaryPressure: 55,
  oncoticPressure: 30,
  bowmanPressure: 15,
  renalBloodFlowShare: 0.22,
} as const

/**
 * Stadium der akuten Nierenschädigung nach KDIGO.
 *
 * @param creatRatio Kreatinin bezogen auf den Ausgangswert
 * @param urineMlKgH Urinausscheidung in ml/kg/h
 * @param oliguriaHours Dauer dieser Ausscheidung in Stunden
 */
export function akiStage(creatRatio: number, urineMlKgH: number, oliguriaHours: number) {
  const anuria = urineMlKgH < 0.3 && oliguriaHours >= 24
  if (creatRatio >= 3 || anuria) return 3
  if (creatRatio >= 2 || (urineMlKgH < 0.5 && oliguriaHours >= 12)) return 2
  if (creatRatio >= 1.5 || (urineMlKgH < 0.5 && oliguriaHours >= 6)) return 1
  return 0
}
