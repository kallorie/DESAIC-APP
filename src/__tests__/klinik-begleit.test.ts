import { describe, expect, it } from 'vitest'
import { ciedPlan, pulmonaryHypertension, weightScalars } from '../widgets/klinik/models/begleit'

describe('Pulmonale Hypertonie', () => {
  it('verstärkt die Nachlast durch auslösende Faktoren', () => {
    expect(pulmonaryHypertension(30, 80, []).state).toBe('kompensiert')
    const h = pulmonaryHypertension(30, 80, ['hypoxie', 'hyperkapnie'])
    expect(h.mpap).toBeCloseTo(15 + 15 * 1.95)
    expect(h.state).toBe('gefährdet')
    expect(pulmonaryHypertension(45, 55, ['hypoxie', 'azidose']).state).toBe('Rechtsherzversagen')
    expect(pulmonaryHypertension(40, 80, ['no']).mpap).toBeLessThan(40)
  })
})

describe('Herzschrittmacher und ICD', () => {
  it('wählt das Vorgehen nach Gerät, Abhängigkeit und Störquelle', () => {
    expect(ciedPlan({ type: 'SM', dependent: true, emi: false }).intraop).toContain('Keine Umprogrammierung')
    expect(ciedPlan({ type: 'SM', dependent: true, emi: true }).intraop).toContain('Asynchrone')
    expect(ciedPlan({ type: 'ICD', dependent: false, emi: true }).intraop).toContain('Tachykardietherapie')
    expect(ciedPlan({ type: 'ICD', dependent: true, emi: true }).intraop).toContain('Umprogrammierung')
  })
})

describe('Gewichtsbezüge', () => {
  it('berechnet IBW, LBW und ABW', () => {
    const s = weightScalars(140, 175, true)
    expect(s.bmi).toBeCloseTo(45.7, 1)
    expect(s.ibw).toBeCloseTo(70.6, 1)
    expect(s.lbw).toBeGreaterThan(70)
    expect(s.lbw).toBeLessThan(85)
    expect(s.abw).toBeCloseTo(70.6 + 0.4 * (140 - 70.6), 1)
    expect(weightScalars(70, 165, false).lbw).toBeLessThan(50)
  })
})
