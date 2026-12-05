import { describe, expect, it } from 'vitest'
import {
  akiStage,
  clearance,
  cockcroftGault,
  correctedSodium,
  feNa,
  feUrea,
  filtrationFraction,
  freeWaterDeficit,
  netFiltrationPressure,
  osmolalGap,
  osmolality,
  RENAL_NORMAL,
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
