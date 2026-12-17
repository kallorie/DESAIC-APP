import { describe, expect, it } from 'vitest'
import {
  akiStage,
  DIVALENT_IONS,
  divalentHandling,
  clearance,
  cockcroftGault,
  correctedSodium,
  excretedGlucose,
  feNa,
  filteredGlucose,
  glucoseThreshold,
  feUrea,
  filtrationFraction,
  freeWaterDeficit,
  netFiltrationPressure,
  osmolalGap,
  medullaryOsmolality,
  osmolality,
  reabsorbedGlucose,
  RENAL_NORMAL,
  ureaRisePerDay,
  sodiumChangePerLitre,
  TBW_FRACTION,
} from '../widgets/physio/models/renal'

describe('Osmolalität', () => {
  it('liegt bei Normalwerten zwischen 285 und 295', () => {
    const o = osmolality(140, 5, 5)
    expect(o).toBeGreaterThan(285)
    expect(o).toBeLessThan(295)
  })

  it('Natrium bestimmt die Osmolalität doppelt', () => {
    expect(osmolality(145, 5, 5) - osmolality(140, 5, 5)).toBeCloseTo(10, 5)
  })

  it('osmolale Lücke ist bei Normalwerten klein', () => {
    expect(Math.abs(osmolalGap(290, 140, 5, 5))).toBeLessThan(10)
  })

  it('eine große osmolale Lücke zeigt ungemessene Osmole an', () => {
    expect(osmolalGap(320, 140, 5, 5)).toBeGreaterThan(20)
  })
})

describe('Natrium', () => {
  it('Hyperglykämie senkt das gemessene Natrium: korrigiert liegt es höher', () => {
    expect(correctedSodium(130, 27.5)).toBeGreaterThan(130)
  })

  it('bei normaler Glukose ändert die Korrektur nichts', () => {
    expect(correctedSodium(140, 5.5)).toBeCloseTo(140, 5)
  })

  it('freies Wasserdefizit bei Hypernatriämie ist positiv', () => {
    const d = freeWaterDeficit(70, TBW_FRACTION.mann, 160)
    expect(d).toBeGreaterThan(4)
    expect(d).toBeLessThan(8)
  })

  it('ohne Hypernatriämie besteht kein Defizit', () => {
    expect(freeWaterDeficit(70, TBW_FRACTION.mann, 140)).toBeCloseTo(0, 5)
  })

  it('Natriumarme Lösung senkt das Serumnatrium, Natriumreiche hebt es', () => {
    expect(sodiumChangePerLitre(0, 140, 70, TBW_FRACTION.mann)).toBeLessThan(0)
    expect(sodiumChangePerLitre(154, 120, 70, TBW_FRACTION.mann)).toBeGreaterThan(0)
  })

  it('ein Liter Glukose 5 % senkt das Natrium bei 70 kg um gut 3 mmol/l', () => {
    const d = sodiumChangePerLitre(0, 140, 70, TBW_FRACTION.mann)
    expect(d).toBeLessThan(-2.5)
    expect(d).toBeGreaterThan(-4)
  })
})

describe('Nierenfunktion', () => {
  it('Filtrationsfraktion liegt normal bei etwa 20 Prozent', () => {
    const ff = filtrationFraction(RENAL_NORMAL.gfr, RENAL_NORMAL.renalPlasmaFlow)
    expect(ff).toBeGreaterThan(15)
    expect(ff).toBeLessThan(25)
  })

  it('Netto-Filtrationsdruck liegt bei etwa 10 mmHg', () => {
    const p = netFiltrationPressure(RENAL_NORMAL.capillaryPressure, RENAL_NORMAL.oncoticPressure, RENAL_NORMAL.bowmanPressure)
    expect(p).toBeCloseTo(10, 5)
  })

  it('ein Harnaufstau hebt den Druck in der Bowman-Kapsel und beendet die Filtration', () => {
    expect(netFiltrationPressure(55, 30, 26)).toBeLessThan(0)
  })

  it('Clearance aus Urinwerten entspricht der Definition', () => {
    expect(clearance(60, 1, 0.5)).toBeCloseTo(120, 5)
  })

  it('Cockcroft-Gault: 40 Jahre, 70 kg, Kreatinin 80 µmol/l liegt über 100 ml/min', () => {
    const c = cockcroftGault(40, 70, 80)
    expect(c).toBeGreaterThan(100)
    expect(cockcroftGault(40, 70, 80, true)).toBeLessThan(c)
  })

  it('Alter senkt die berechnete Clearance bei gleichem Kreatinin', () => {
    expect(cockcroftGault(80, 70, 80)).toBeLessThan(cockcroftGault(40, 70, 80))
  })
})

describe('Differenzierung des akuten Nierenversagens', () => {
  it('prärenal: FENa unter 1 Prozent', () => {
    expect(feNa(10, 140, 6000, 180)).toBeLessThan(1)
  })

  it('renal: FENa über 2 Prozent', () => {
    expect(feNa(60, 140, 2000, 180)).toBeGreaterThan(2)
  })

  it('FEHarnstoff ist unter Diuretika das robustere Maß und liegt prärenal unter 35 Prozent', () => {
    expect(feUrea(250, 15, 8000, 150)).toBeLessThan(35)
  })
})

describe('KDIGO-Stadien', () => {
  it('kein Stadium bei normalem Verlauf', () => {
    expect(akiStage(1, 1, 12)).toBe(0)
  })

  it('Stadium 1 ab 1,5-fachem Kreatinin oder 6 h Oligurie', () => {
    expect(akiStage(1.6, 1, 0)).toBe(1)
    expect(akiStage(1, 0.4, 7)).toBe(1)
  })

  it('Stadium 2 ab doppeltem Kreatinin oder 12 h Oligurie', () => {
    expect(akiStage(2.2, 1, 0)).toBe(2)
    expect(akiStage(1, 0.4, 13)).toBe(2)
  })

  it('Stadium 3 ab dreifachem Kreatinin oder 24 h Anurie', () => {
    expect(akiStage(3.1, 1, 0)).toBe(3)
    expect(akiStage(1, 0.2, 25)).toBe(3)
  })
})

describe('Glukose im Tubulus', () => {
  it('filtriert bei Normoglykämie etwa 0,6 mmol/min', () => {
    expect(filteredGlucose(125, 5)).toBeCloseTo(0.625, 3)
  })

  it('resorbiert bei Normoglykämie alles zurück', () => {
    const load = filteredGlucose(125, 5)
    expect(reabsorbedGlucose(load)).toBeCloseTo(load, 6)
    expect(excretedGlucose(load)).toBe(0)
  })

  it('setzt die Nierenschwelle bei normaler GFR nahe 11 mmol/l', () => {
    expect(glucoseThreshold(125)).toBeCloseTo(11.6, 1)
  })

  it('senkt die Schwelle bei hoher GFR, etwa in der Schwangerschaft', () => {
    expect(glucoseThreshold(170)).toBeLessThan(glucoseThreshold(125))
  })

  it('hebt die Schwelle bei niedriger GFR', () => {
    expect(glucoseThreshold(60)).toBeGreaterThan(glucoseThreshold(125))
  })

  it('scheidet oberhalb der Schwelle zunehmend Glukose aus', () => {
    const load = filteredGlucose(125, 20)
    expect(excretedGlucose(load)).toBeGreaterThan(0)
    expect(reabsorbedGlucose(load)).toBeCloseTo(2.08, 1)
  })

  it('senkt die Schwelle, wenn die Transportkapazität vermindert ist', () => {
    // SGLT2-Hemmung: etwa die Hälfte der Kapazität
    expect(glucoseThreshold(125, 1)).toBeLessThan(glucoseThreshold(125))
  })
})

describe('Harnstoff', () => {
  it('lässt den Serumharnstoff bei Anurie um etwa 10 mmol/l je Tag steigen', () => {
    expect(ureaRisePerDay()).toBeCloseTo(10, 0)
  })

  it('steigt langsamer bei größerem Verteilungsvolumen', () => {
    expect(ureaRisePerDay(420, 60)).toBeLessThan(ureaRisePerDay(420, 42))
  })

  it('verdoppelt die Markosmolalität unter maximaler ADH-Wirkung', () => {
    expect(medullaryOsmolality(0).total).toBeCloseTo(300, 0)
    expect(medullaryOsmolality(1).total).toBeCloseTo(1200, 0)
  })

  it('lässt an der Papillenspitze etwa die Hälfte auf Harnstoff entfallen', () => {
    const m = medullaryOsmolality(1)
    expect(m.urea / m.total).toBeCloseTo(0.5, 1)
  })
})

describe('Kalzium, Magnesium und Phosphat', () => {
  const kalzium = DIVALENT_IONS[0]
  const magnesium = DIVALENT_IONS[1]
  const phosphat = DIVALENT_IONS[2]

  it('scheidet unter Normalbedingungen nur wenig Kalzium und Magnesium aus', () => {
    expect(divalentHandling(kalzium).excreted).toBeLessThan(0.05)
    expect(divalentHandling(magnesium).excreted).toBeLessThan(0.06)
  })

  it('scheidet Phosphat zu einem deutlich größeren Anteil aus', () => {
    expect(divalentHandling(phosphat).excreted).toBeGreaterThan(0.1)
  })

  it('resorbiert Magnesium überwiegend im aufsteigenden Schenkel, Phosphat im proximalen Tubulus', () => {
    expect(magnesium.thickAscending).toBeGreaterThan(magnesium.proximal)
    expect(phosphat.proximal).toBeGreaterThan(0.7)
  })

  it('steigert unter Schleifendiuretikum die Kalzium- und Magnesiumausscheidung', () => {
    expect(divalentHandling(kalzium, { loopDiuretic: true }).excreted).toBeGreaterThan(divalentHandling(kalzium).excreted)
    expect(divalentHandling(magnesium, { loopDiuretic: true }).excreted).toBeGreaterThan(0.4)
  })

  it('lässt die Phosphatausscheidung vom Schleifendiuretikum unberührt', () => {
    expect(divalentHandling(phosphat, { loopDiuretic: true }).excreted).toBeCloseTo(divalentHandling(phosphat).excreted, 6)
  })

  it('steigert bei hohem Parathormon die Phosphat- und senkt die Kalziumausscheidung', () => {
    expect(divalentHandling(phosphat, { pth: 2 }).excreted).toBeGreaterThan(0.3)
    expect(divalentHandling(kalzium, { pth: 2 }).excreted).toBeLessThan(divalentHandling(kalzium).excreted)
  })

  it('hält bei fehlendem Parathormon das Phosphat zurück', () => {
    expect(divalentHandling(phosphat, { pth: 0 }).excreted).toBeLessThan(divalentHandling(phosphat).excreted)
  })

  it('gibt nur den freien Anteil in die Filtration', () => {
    expect(kalzium.filterable).toBeLessThan(phosphat.filterable)
  })
})
