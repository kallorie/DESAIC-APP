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

/**
 * Tubulärer Umgang mit Glukose.
 *
 * Glukose wird frei filtriert und im proximalen Tubulus über SGLT2 (etwa
 * 90 %) und SGLT1 (etwa 10 %) zurückgeholt. Der Transport ist sättigbar:
 * Oberhalb der Transportkapazität erscheint Glukose im Harn.
 */

/** Maximale tubuläre Rückresorption in mmol/min, entspricht etwa 375 mg/min. */
export const GLUCOSE_TM = 2.08

/** Filtrierte Glukosemenge in mmol/min aus GFR (ml/min) und Plasmaspiegel (mmol/l). */
export function filteredGlucose(gfrMlMin: number, plasmaMmol: number) {
  return (gfrMlMin / 1000) * plasmaMmol
}

/**
 * Rückresorbierte Menge als Näherung mit Splay: Die Sättigung setzt nicht
 * schlagartig ein, weil die einzelnen Nephrone unterschiedliche Kapazitäten
 * haben. Der Übergangsbereich ist über `splay` als Anteil des Tm beschrieben.
 */
export function reabsorbedGlucose(load: number, tm = GLUCOSE_TM, splay = 0.3) {
  const start = tm * (1 - splay)
  if (load <= start) return load
  if (load >= tm * (1 + splay)) return tm
  const t = (load - start) / (2 * splay * tm)
  return start + (tm - start) * (2 * t - t * t)
}

/** Ausgeschiedene Glukose in mmol/min. */
export function excretedGlucose(load: number, tm = GLUCOSE_TM, splay = 0.3) {
  return Math.max(0, load - reabsorbedGlucose(load, tm, splay))
}

/**
 * Nierenschwelle in mmol/l: der Plasmaspiegel, ab dem Glukose im Harn
 * erscheint. Sie hängt von der GFR ab, weil die filtrierte Menge das
 * Produkt aus GFR und Plasmaspiegel ist.
 */
export function glucoseThreshold(gfrMlMin: number, tm = GLUCOSE_TM, splay = 0.3) {
  return (tm * (1 - splay)) / (gfrMlMin / 1000)
}

/**
 * Harnstoff. Die tägliche Produktion beträgt beim Erwachsenen etwa
 * 420 mmol; bei Anurie steigt der Serumspiegel entsprechend dem
 * Verteilungsvolumen des Gesamtkörperwassers.
 */
export const UREA_PRODUCTION_PER_DAY = 420

export function ureaRisePerDay(productionMmol = UREA_PRODUCTION_PER_DAY, bodyWaterL = 42) {
  return productionMmol / bodyWaterL
}

/**
 * Zusammensetzung der Markhypertonie: An der Papillenspitze stammt etwa
 * die Hälfte der Osmolalität aus Natriumchlorid, die andere aus Harnstoff.
 * Ohne ADH wird das Sammelrohr für Harnstoff weniger durchlässig, der
 * Harnstoffanteil fällt und der Gradient bricht zusammen.
 */
export function medullaryOsmolality(adh: number) {
  const nacl = 300 + 300 * adh
  const urea = 600 * adh
  return { nacl, urea, total: nacl + urea }
}

/* ---------------------------------------------------------------------------
 * Kalzium, Magnesium und Phosphat
 * ------------------------------------------------------------------------ */

export interface DivalentIon {
  id: 'kalzium' | 'magnesium' | 'phosphat'
  label: string
  /** Anteil des Plasmagehalts, der frei filtriert wird (Rest ist eiweißgebunden). */
  filterable: number
  /** Anteile der Rückresorption nach Nephronabschnitt, bezogen auf die filtrierte Menge. */
  proximal: number
  /** Dicker aufsteigender Schenkel, parazellulär und vom Spannungsgradienten getrieben. */
  thickAscending: number
  distal: number
  reference: string
}

export const DIVALENT_IONS: DivalentIon[] = [
  {
    id: 'kalzium',
    label: 'Kalzium',
    filterable: 0.6,
    proximal: 0.65,
    thickAscending: 0.25,
    distal: 0.08,
    reference: 'Serum 2,2–2,6 mmol/l, ionisiert 1,1–1,3 mmol/l',
  },
  {
    id: 'magnesium',
    label: 'Magnesium',
    filterable: 0.75,
    proximal: 0.2,
    thickAscending: 0.65,
    distal: 0.12,
    reference: 'Serum 0,7–1,1 mmol/l',
  },
  {
    id: 'phosphat',
    label: 'Phosphat',
    filterable: 0.9,
    proximal: 0.8,
    thickAscending: 0.02,
    distal: 0.03,
    reference: 'Serum 0,8–1,5 mmol/l',
  },
]

export interface DivalentModifiers {
  /** Parathormonwirkung: 0 fehlend, 1 normal, 2 gesteigert. */
  pth?: number
  /** Schleifendiuretikum: hebt den Spannungsgradienten im aufsteigenden Schenkel auf. */
  loopDiuretic?: boolean
}

export interface DivalentHandling {
  proximal: number
  thickAscending: number
  distal: number
  reabsorbed: number
  /** Fraktionelle Exkretion, bezogen auf die filtrierte Menge. */
  excreted: number
}

/**
 * Rückresorption der zweiwertigen Ionen unter dem Einfluss von Parathormon
 * und Schleifendiuretika. Parathormon steigert die Kalziumrückresorption im
 * distalen Tubulus und hemmt die Phosphatrückresorption im proximalen;
 * Schleifendiuretika heben die parazelluläre Triebkraft im aufsteigenden
 * Schenkel auf und steigern deshalb die Kalzium- und Magnesiumausscheidung.
 */
export function divalentHandling(ion: DivalentIon, mods: DivalentModifiers = {}): DivalentHandling {
  const pth = mods.pth ?? 1
  const loop = mods.loopDiuretic ?? false

  let proximal = ion.proximal
  let thickAscending = ion.thickAscending
  let distal = ion.distal

  if (ion.id === 'phosphat') proximal = clamp01(ion.proximal * (1 - 0.35 * (pth - 1)))
  if (ion.id === 'kalzium') {
    const rest = 1 - (ion.proximal + ion.thickAscending + ion.distal)
    distal = clamp01(ion.distal + rest * 0.5 * (pth - 1))
  }

  if (loop && (ion.id === 'kalzium' || ion.id === 'magnesium')) thickAscending = thickAscending * 0.2

  const reabsorbed = clamp01(proximal + thickAscending + distal)
  return { proximal, thickAscending, distal, reabsorbed, excreted: 1 - reabsorbed }
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}
