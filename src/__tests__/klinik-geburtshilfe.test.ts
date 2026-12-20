import { describe, expect, it } from 'vitest'
import {
  ctgCategory,
  DELIVERY_CATEGORIES,
  INTRAUTERINE_RESUSCITATION,
  ionTrappingRatio,
  isTreatableHypotension,
  LUNG_MATURATION,
  MG_NEUROPROTECTION,
  mgZone,
  OPIOID_FM,
  pphGrade,
  spinalSbp,
  TOCOLYTICS,
} from '../widgets/klinik/models/geburt'

describe('Geburtshilfe-Modelle', () => {
  it('Ionenfalle: gleicher pH ergibt Verhältnis 1, fetale Azidose reichert an', () => {
    expect(ionTrappingRatio(7.9, 7.4)).toBeCloseTo(1)
    const normal = ionTrappingRatio(7.9, 7.32)
    const acid = ionTrappingRatio(7.9, 7.0)
    expect(normal).toBeGreaterThan(1)
    expect(acid).toBeGreaterThan(normal)
  })
  it('Pethidin hat die höchste, Alfentanil die niedrigste F/M-Ratio', () => {
    const sorted = [...OPIOID_FM].sort((a, b) => b.fm - a.fm)
    expect(sorted[0].name).toBe('Pethidin')
    expect(sorted[sorted.length - 1].name).toBe('Alfentanil')
  })
  it('Phenylephrin-Prophylaxe hält den Druck über der Behandlungsschwelle', () => {
    expect(isTreatableHypotension(120, spinalSbp(120, 10, 'keine'))).toBe(true)
    expect(isTreatableHypotension(120, spinalSbp(120, 10, 'phenylephrin'))).toBe(false)
    expect(spinalSbp(120, 0, 'keine')).toBe(120)
  })
  it('Magnesiumzonen und PPH-Schwellen', () => {
    expect(mgZone(3).tone).toBe('ok')
    expect(mgZone(6).label).toContain('Atem')
    expect(pphGrade(800, 'vaginal')).toBe('PPH')
    expect(pphGrade(800, 'sectio')).toBe('keine')
    expect(pphGrade(1600, 'sectio')).toBe('schwere PPH')
  })
})

describe('ctgCategory', () => {
  it('bewertet ein unauffälliges Muster als normal', () => {
    expect(ctgCategory({ baseline: 140, variability: 12, decelerations: 'keine' }).category).toBe('normal')
  })

  it('wertet frühe Dezelerationen nicht ab', () => {
    expect(ctgCategory({ baseline: 140, variability: 12, decelerations: 'früh' }).category).toBe('normal')
  })

  it('stuft variable Dezelerationen als suspekt und späte als pathologisch ein', () => {
    expect(ctgCategory({ baseline: 140, variability: 12, decelerations: 'variabel' }).category).toBe('suspekt')
    expect(ctgCategory({ baseline: 140, variability: 12, decelerations: 'spät' }).category).toBe('pathologisch')
  })

  it('stuft fehlende Variabilität als pathologisch ein', () => {
    const r = ctgCategory({ baseline: 140, variability: 3, decelerations: 'keine' })
    expect(r.category).toBe('pathologisch')
    expect(r.reasons.join(' ')).toMatch(/Variabilität/)
  })

  it('bewertet die Basisfrequenz gestuft', () => {
    expect(ctgCategory({ baseline: 105, variability: 12, decelerations: 'keine' }).category).toBe('suspekt')
    expect(ctgCategory({ baseline: 95, variability: 12, decelerations: 'keine' }).category).toBe('pathologisch')
    expect(ctgCategory({ baseline: 170, variability: 12, decelerations: 'keine' }).category).toBe('suspekt')
    expect(ctgCategory({ baseline: 190, variability: 12, decelerations: 'keine' }).category).toBe('pathologisch')
  })

  it('nennt beim pathologischen Muster die sofortige Reanimation', () => {
    expect(ctgCategory({ baseline: 140, variability: 12, decelerations: 'spät' }).action).toMatch(/[Ss]ofort/)
  })

  it('beginnt die intrauterine Reanimation mit der Lagerung', () => {
    expect(INTRAUTERINE_RESUSCITATION[0]).toMatch(/Linksseitenlage/)
    expect(INTRAUTERINE_RESUSCITATION.join(' ')).toMatch(/Oxytocin/)
  })

  it('kennt vier Dringlichkeitskategorien der Sectio', () => {
    expect(DELIVERY_CATEGORIES.map((d) => d.grade)).toEqual([1, 2, 3, 4])
    expect(DELIVERY_CATEGORIES[0].target).toMatch(/15/)
  })
})

describe('Tokolyse und Frühgeburt', () => {
  it('beschreibt vier Tokolytika mit Bedeutung für die Anästhesie', () => {
    expect(TOCOLYTICS).toHaveLength(4)
    for (const t of TOCOLYTICS) expect(t.anaesthesia.length).toBeGreaterThan(20)
  })

  it('nennt Atosiban als kreislaufneutral und β₂-Mimetika mit Lungenödem', () => {
    expect(TOCOLYTICS.find((t) => t.key === 'atosiban')!.anaesthesia).toMatch(/kaum kreislaufwirksam/)
    expect(TOCOLYTICS.find((t) => t.key === 'fenoterol')!.anaesthesia).toMatch(/Lungenödem/)
  })

  it('gibt Magnesium zur Neuroprotektion vor der 32. Woche', () => {
    expect(MG_NEUROPROTECTION.before).toBe(32)
    expect(MG_NEUROPROTECTION.caution).toMatch(/Relaxanzien/)
  })

  it('nennt für die Lungenreife zweimal Betamethason', () => {
    expect(LUNG_MATURATION.dose).toMatch(/12 mg/)
    expect(LUNG_MATURATION.window).toMatch(/34/)
  })
})
