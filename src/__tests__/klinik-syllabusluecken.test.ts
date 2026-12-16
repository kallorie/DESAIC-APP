import { describe, expect, it } from 'vitest'
import { classifyQtc, classifySpirometry, flowVolumeLoop, goldGrade, heartAxis, qtc } from '../widgets/klinik/models/befund'
import { apgar, nlsDoses, nlsSpo2Target, plsDoses, weightFromAge } from '../widgets/klinik/models/neugeborene'
import { padss, ROBERTS, stepwiseInfusion } from '../widgets/klinik/models/narkosefuehrung'
import { asGrade, bernoulliGradient, bpDecision, hydrocortisone, leventhal } from '../widgets/klinik/models/innere'

describe('Spirometrie', () => {
  it('erkennt Obstruktion und GOLD-Grad', () => {
    const r = classifySpirometry({ fev1: 1.6, fvc: 3.4, fev1Pred: 3.2, fvcPred: 4 })
    expect(r.ratio).toBeCloseTo(0.47, 2)
    expect(r.pattern).toBe('obstruktiv')
    expect(r.gold).toBe(2)
  })
  it('erkennt Restriktionsverdacht bei normalem Quotienten', () => {
    const r = classifySpirometry({ fev1: 2.2, fvc: 2.6, fev1Pred: 3.4, fvcPred: 4.2 })
    expect(r.pattern).toBe('restriktiv')
    expect(r.gold).toBeUndefined()
  })
  it('gibt normale Werte als normal aus', () => {
    expect(classifySpirometry({ fev1: 3.5, fvc: 4.4, fev1Pred: 3.6, fvcPred: 4.5 }).pattern).toBe('normal')
  })
  it('stuft GOLD nach FEV₁ % Soll', () => {
    expect([goldGrade(85), goldGrade(60), goldGrade(35), goldGrade(25)]).toEqual([1, 2, 3, 4])
  })
  it('zeichnet die Plateaus der Atemwegsstenosen', () => {
    const fix = flowVolumeLoop('fix')
    expect(Math.max(...fix.exp.map(([, f]) => f))).toBeCloseTo(3, 5)
    expect(Math.min(...fix.insp.map(([, f]) => f))).toBeCloseTo(-3, 5)
    const extra = flowVolumeLoop('extrathorakal')
    expect(Math.max(...extra.exp.map(([, f]) => f))).toBeGreaterThan(8)
    expect(Math.min(...extra.insp.map(([, f]) => f))).toBeCloseTo(-2.5, 5)
    expect(flowVolumeLoop('restriktiv').fvc).toBeLessThan(flowVolumeLoop('normal').fvc)
  })
})

describe('EKG', () => {
  it('korrigiert die QT-Zeit', () => {
    const r = qtc(400, 60)
    expect(r.bazett).toBeCloseTo(400)
    const t = qtc(360, 100)
    expect(t.bazett).toBeCloseTo(464.8, 0)
    expect(t.fridericia).toBeCloseTo(426.9, 0)
    expect(t.bazett).toBeGreaterThan(t.fridericia)
  })
  it('ordnet die QTc ein', () => {
    expect(classifyQtc(420, false)).toBe('normal')
    expect(classifyQtc(455, false)).toBe('verlängert')
    expect(classifyQtc(455, true)).toBe('grenzwertig')
    expect(classifyQtc(520, true)).toBe('stark verlängert')
  })
  it('bestimmt die Herzachse', () => {
    expect(heartAxis(5, 5)).toEqual({ deg: 45, type: 'Normaltyp' })
    expect(heartAxis(5, -8).type).toBe('überdrehter Linkstyp')
    expect(heartAxis(-3, 8).type).toBe('Rechtstyp')
    expect(heartAxis(6, 0).type).toBe('Linkstyp')
  })
})

describe('Neugeborene und Kinder', () => {
  it('summiert den Apgar-Score', () => {
    expect(apgar({ puls: 2, atmung: 2, tonus: 2, reflexe: 2, aussehen: 1 })).toEqual({ total: 9, label: 'lebensfrisch' })
    expect(apgar({ puls: 1, atmung: 1, tonus: 1, reflexe: 1, aussehen: 0 }).label).toBe('mäßig deprimiert')
    expect(apgar({ puls: 1, atmung: 0, tonus: 0, reflexe: 0, aussehen: 0 }).label).toBe('schwer deprimiert')
  })
  it('liefert die Zielsättigung der ersten Minuten', () => {
    expect(nlsSpo2Target(3)).toEqual([70, 75])
    expect(nlsSpo2Target(5)).toEqual([80, 85])
    expect(nlsSpo2Target(10)).toEqual([85, 95])
    expect(nlsSpo2Target(4)[0]).toBeCloseTo(75)
  })
  it('rechnet die Dosen für Neugeborene', () => {
    const d = nlsDoses(3.5)
    expect(d.adrenalinIv).toBeCloseTo(70)
    expect(d.adrenalinEt).toBeCloseTo(350)
    expect(d.volumen).toBeCloseTo(35)
  })
  it('begrenzt Kinderdosen auf Erwachsenendosen', () => {
    expect(plsDoses(20)).toEqual({ adrenalin: 200, amiodaron: 100, schock: 80, bolus: 200 })
    const big = plsDoses(120)
    expect(big.adrenalin).toBe(1000)
    expect(big.amiodaron).toBe(300)
    expect(big.schock).toBe(200)
  })
  it('schätzt das Gewicht nach Alter', () => {
    expect(weightFromAge(5)).toBe(18)
    expect(weightFromAge(0)).toBeCloseTo(3.5)
  })
})

describe('Narkoseführung', () => {
  it('erreicht mit dem Schema nach Roberts eine annähernd stabile Konzentration um 3 µg/ml', () => {
    const sim = stepwiseInfusion(1, ROBERTS, 40)
    const at = (t: number) => sim[Math.round(t / 0.1)].cp
    expect(at(10)).toBeGreaterThan(2.5)
    expect(at(10)).toBeLessThan(4.5)
    expect(at(30)).toBeGreaterThan(2.5)
    expect(at(30)).toBeLessThan(4.5)
  })
  it('lässt die Konzentration bei konstanter Rate weiter ansteigen', () => {
    const sim = stepwiseInfusion(1, [{ from: 0, mgKgH: 10 }], 60)
    expect(sim[600].cp).toBeGreaterThan(sim[200].cp)
  })
  it('bewertet die Entlassung nach PADSS', () => {
    expect(padss({ vital: 2, gang: 2, ponv: 2, schmerz: 2, blutung: 1 })).toEqual({ total: 9, ready: true })
    expect(padss({ vital: 2, gang: 2, ponv: 1, schmerz: 1, blutung: 2 }).ready).toBe(false)
  })
})

describe('Innere Medizin', () => {
  it('bewertet den Blutdruck vor elektiven Eingriffen', () => {
    expect(bpDecision(130, 80)).toBe('normal')
    expect(bpDecision(165, 95)).toBe('erhöht, operabel')
    expect(bpDecision(185, 100)).toBe('Grad 3: Verschieben prüfen')
  })
  it('graduiert die Aortenstenose', () => {
    expect(asGrade(0.8, 45, 4.3)).toBe('hochgradig')
    expect(asGrade(1.3, 25, 3.2)).toBe('mittelgradig')
    expect(asGrade(1.8, 15, 2.6)).toBe('leicht')
    expect(bernoulliGradient(4)).toBe(64)
  })
  it('berechnet den Leventhal-Score', () => {
    expect(leventhal({ dauer: true, copd: true, pyridostigmin: true, vk: true }).points).toBe(34)
    expect(leventhal({ dauer: true, copd: true, pyridostigmin: false, vk: true }).highRisk).toBe(false)
  })
  it('gibt die Steroidsubstitution nach Eingriffsgröße', () => {
    expect(hydrocortisone('groß')).toEqual({ bolus: 100, per24h: 200 })
    expect(hydrocortisone('klein').bolus).toBe(0)
  })
})
