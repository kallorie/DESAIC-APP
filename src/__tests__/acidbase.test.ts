import { describe, expect, it } from 'vitest'
import {
  anionGap,
  baseExcess,
  bicarbonate,
  bicarbonateDeficit,
  correctedAnionGap,
  correctedChloride,
  deltaRatio,
  expectedCompensation,
  ph,
  primaryDisorder,
  sidApparent,
  sidEffective,
  strongIonGap,
} from '../widgets/physio/models/acidbase'

describe('Henderson-Hasselbalch', () => {
  it('ergibt für Normalwerte einen pH um 7,4', () => {
    expect(ph(24, 5.3)).toBeCloseTo(7.4, 1)
  })

  it('senkt den pH bei Hyperkapnie', () => {
    expect(ph(24, 8)).toBeLessThan(ph(24, 5.3))
  })

  it('ist zur Bikarbonatberechnung umkehrbar', () => {
    expect(bicarbonate(ph(24, 5.3), 5.3)).toBeCloseTo(24, 5)
  })
})

describe('Basenabweichung', () => {
  it('liegt bei Normalwerten nahe null', () => {
    expect(baseExcess(7.4, 24)).toBeCloseTo(0, 0)
  })

  it('ist bei metabolischer Azidose negativ', () => {
    expect(baseExcess(7.2, 14)).toBeLessThan(-8)
  })

  it('ist bei metabolischer Alkalose positiv', () => {
    expect(baseExcess(7.5, 34)).toBeGreaterThan(8)
  })
})

describe('Anionenlücke', () => {
  it('liegt beim Gesunden zwischen 8 und 16 mmol/l', () => {
    const gap = anionGap(140, 104, 24)
    expect(gap).toBe(12)
  })

  it('steigt bei der Ketoazidose', () => {
    expect(anionGap(136, 96, 8)).toBeGreaterThan(16)
  })

  it('bleibt bei der hyperchlorämischen Azidose normal', () => {
    expect(anionGap(140, 115, 13)).toBeLessThanOrEqual(16)
  })

  it('wird bei Hypalbuminämie nach oben korrigiert', () => {
    expect(correctedAnionGap(10, 20)).toBeCloseTo(15, 5)
  })
})

describe('Delta-Ratio', () => {
  it('liegt bei reiner Additionsazidose zwischen 1 und 2', () => {
    const ratio = deltaRatio(anionGap(140, 100, 14), 14)
    expect(ratio).toBeGreaterThan(1)
    expect(ratio).toBeLessThan(2)
  })

  it('liegt bei hyperchlorämischer Azidose unter 0,4', () => {
    const ratio = deltaRatio(anionGap(140, 115, 13), 13)
    expect(ratio).toBeLessThan(0.4)
  })
})

describe('Primärstörung', () => {
  it('erkennt die metabolische Azidose', () => {
    expect(primaryDisorder(7.2, 4.0, 14)).toBe('metabolische Azidose')
  })

  it('erkennt die respiratorische Azidose', () => {
    expect(primaryDisorder(7.28, 8.0, 27)).toBe('respiratorische Azidose')
  })

  it('erkennt die metabolische Alkalose', () => {
    expect(primaryDisorder(7.52, 6.0, 34)).toBe('metabolische Alkalose')
  })

  it('erkennt die respiratorische Alkalose', () => {
    expect(primaryDisorder(7.52, 3.5, 22)).toBe('respiratorische Alkalose')
  })

  it('nennt Normalwerte normal', () => {
    expect(primaryDisorder(7.4, 5.3, 24)).toBe('normal')
  })
})

describe('Kompensation', () => {
  it('erwartet nach Winter bei HCO₃⁻ 14 einen PaCO₂ um 3,9 kPa', () => {
    expect(expectedCompensation('metabolische Azidose', 14, 4.0)).toBeCloseTo(3.87, 1)
  })

  it('erwartet bei metabolischer Alkalose eine Hypoventilation', () => {
    expect(expectedCompensation('metabolische Alkalose', 34, 6.0)).toBeGreaterThan(5.3)
  })

  it('unterscheidet akute und chronische respiratorische Azidose', () => {
    const akut = expectedCompensation('respiratorische Azidose', 24, 8.0)
    const chronisch = expectedCompensation('respiratorische Azidose', 24, 8.0, true)
    expect(chronisch).toBeGreaterThan(akut)
    expect(akut).toBeCloseTo(26, 0)
  })

  it('senkt das Bikarbonat bei respiratorischer Alkalose', () => {
    expect(expectedCompensation('respiratorische Alkalose', 24, 3.5)).toBeLessThan(24)
  })
})

describe('Stewart', () => {
  it('ergibt beim Gesunden eine SID um 40 mmol/l', () => {
    expect(sidApparent(140, 4.0, 1.2, 0.8, 104, 1)).toBeCloseTo(43, 0)
  })

  it('ergibt eine kleine Lücke der starken Ionen', () => {
    const apparent = sidApparent(140, 4.0, 1.2, 0.8, 104, 1)
    const effective = sidEffective(24, 40, 1.2, 7.4)
    expect(Math.abs(strongIonGap(apparent, effective))).toBeLessThan(10)
  })

  it('zeigt den Chloridüberschuss nach Kochsalzinfusion', () => {
    expect(correctedChloride(112, 138)).toBeGreaterThan(110)
  })
})

describe('Bikarbonatdefizit', () => {
  it('beträgt bei 70 kg und BE −10 etwa 210 mmol', () => {
    expect(bicarbonateDeficit(70, -10)).toBeCloseTo(210, 0)
  })

  it('ist bei positivem Basenüberschuss null', () => {
    expect(bicarbonateDeficit(70, 5)).toBe(0)
  })
})
