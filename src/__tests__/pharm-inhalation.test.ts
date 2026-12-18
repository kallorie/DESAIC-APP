import { describe, expect, it } from 'vitest'
import {
  AGENTS,
  sectioBlutverlust,
  uterusTonus,
  VOLATILE_SITUATIONS,
  agentByKey,
  co2AequivalentProMacStunde,
  dampfVolumen,
  faFi,
  kreislauf,
  macAlter,
  macGesamt,
  plateauFaFi,
  verbrauchMlProStunde,
  washout,
  washoutTime,
} from '../widgets/pharm/models/inhalation'

const des = agentByKey('des')
const sevo = agentByKey('sevo')
const iso = agentByKey('iso')
const hal = agentByKey('hal')

describe('Stoffdaten', () => {
  it('ordnet die Blutlöslichkeit richtig: Xenon < Desfluran < Lachgas < Sevofluran < Isofluran < Halothan', () => {
    const reihe = ['xe', 'des', 'n2o', 'sevo', 'iso', 'hal'].map((k) => agentByKey(k).blutGas)
    for (let i = 1; i < reihe.length; i++) expect(reihe[i]).toBeGreaterThan(reihe[i - 1])
  })

  it('bestätigt die Meyer-Overton-Regel: Produkt aus MAC und Öl-Gas-Koeffizient bleibt in einer Größenordnung', () => {
    const produkte = AGENTS.filter((a) => a.dichte).map((a) => a.mac * a.oelGas)
    expect(Math.max(...produkte) / Math.min(...produkte)).toBeLessThan(2)
  })

  it('nennt für Desfluran einen Siedepunkt nahe der Raumtemperatur', () => {
    expect(des.siedepunkt).toBeGreaterThan(20)
    expect(des.siedepunkt).toBeLessThan(25)
  })
})

describe('Anflutung', () => {
  it('Plateau der ersten Phase folgt V̇A / (V̇A + λ · Q̇)', () => {
    expect(plateauFaFi({ blutGas: 1, ventilation: 5, hzv: 5 })).toBeCloseTo(0.5, 6)
    expect(plateauFaFi({ blutGas: 0.42, ventilation: 4.5, hzv: 5 })).toBeGreaterThan(plateauFaFi({ blutGas: 1.4, ventilation: 4.5, hzv: 5 }))
  })

  it('beginnt bei null und steigt monoton', () => {
    expect(faFi(0, { blutGas: 0.69, ventilation: 4.5, hzv: 5 })).toBe(0)
    let vorher = 0
    for (let t = 0.5; t <= 30; t += 0.5) {
      const v = faFi(t, { blutGas: 0.69, ventilation: 4.5, hzv: 5 })
      expect(v).toBeGreaterThan(vorher)
      vorher = v
    }
    expect(vorher).toBeLessThan(1)
  })

  it('Desfluran erreicht nach 5 min etwa 80 %, Sevofluran etwa 70 % der inspiratorischen Konzentration', () => {
    const d = faFi(5, { blutGas: des.blutGas, ventilation: 4.5, hzv: 5 })
    const s = faFi(5, { blutGas: sevo.blutGas, ventilation: 4.5, hzv: 5 })
    expect(d).toBeGreaterThan(0.7)
    expect(d).toBeLessThan(0.88)
    expect(s).toBeGreaterThan(0.6)
    expect(s).toBeLessThan(0.8)
    expect(d).toBeGreaterThan(s)
  })

  it('Isofluran braucht für dasselbe Verhältnis etwa 30 min', () => {
    const nach5 = faFi(5, { blutGas: iso.blutGas, ventilation: 4.5, hzv: 5 })
    const nach30 = faFi(30, { blutGas: iso.blutGas, ventilation: 4.5, hzv: 5 })
    expect(nach5).toBeLessThan(0.6)
    expect(nach30).toBeGreaterThan(0.65)
  })

  it('Hyperventilation beschleunigt, ein hohes Herzzeitvolumen verlangsamt die Anflutung', () => {
    const basis = { blutGas: iso.blutGas, hzv: 5 }
    expect(faFi(5, { ...basis, ventilation: 8 })).toBeGreaterThan(faFi(5, { ...basis, ventilation: 3 }))
    expect(faFi(5, { blutGas: iso.blutGas, ventilation: 4.5, hzv: 10 })).toBeLessThan(faFi(5, { blutGas: iso.blutGas, ventilation: 4.5, hzv: 3 }))
  })

  it('der Einfluss des Herzzeitvolumens ist bei blutlöslichen Substanzen größer', () => {
    const diff = (blutGas: number) =>
      faFi(5, { blutGas, ventilation: 4.5, hzv: 3 }) - faFi(5, { blutGas, ventilation: 4.5, hzv: 10 })
    expect(diff(hal.blutGas)).toBeGreaterThan(diff(des.blutGas))
  })
})

describe('Abflutung', () => {
  it('beginnt bei eins und fällt monoton', () => {
    const input = { blutGas: sevo.blutGas, ventilation: 4.5, hzv: 5, dauerMin: 120 }
    expect(washout(0, input)).toBe(1)
    let vorher = 1
    for (let t = 0.5; t <= 30; t += 0.5) {
      const v = washout(t, input)
      expect(v).toBeLessThan(vorher)
      vorher = v
    }
  })

  it('erreicht die MAC-awake bei niedriger Blutlöslichkeit früher', () => {
    const t = (blutGas: number) => washoutTime(0.34, { blutGas, ventilation: 4.5, hzv: 5, dauerMin: 120 }, 360)!
    expect(t(des.blutGas)).toBeLessThan(t(sevo.blutGas))
    expect(t(sevo.blutGas)).toBeLessThan(t(iso.blutGas))
    expect(t(iso.blutGas)).toBeLessThan(t(hal.blutGas))
  })

  it('dauert nach langer Narkose länger', () => {
    const t = (dauerMin: number) => washoutTime(0.34, { blutGas: iso.blutGas, ventilation: 4.5, hzv: 5, dauerMin }, 360)!
    expect(t(360)).toBeGreaterThan(t(30))
  })

  it('wird durch Hyperventilation beschleunigt', () => {
    const t = (ventilation: number) => washoutTime(0.34, { blutGas: sevo.blutGas, ventilation, hzv: 5, dauerMin: 120 }, 360)!
    expect(t(8)).toBeLessThan(t(3))
  })
})

describe('MAC', () => {
  it('fällt je Lebensdekade um etwa 6 %', () => {
    expect(macAlter(2, 50) / macAlter(2, 40)).toBeCloseTo(0.94, 2)
    expect(macAlter(2, 80) / macAlter(2, 40)).toBeLessThan(0.8)
  })

  it('gibt bei 40 Jahren den Ausgangswert zurück', () => {
    expect(macAlter(sevo.mac, 40)).toBeCloseTo(2, 6)
  })

  it('verrechnet Lachgas additiv: 60 Vol.-% senken die MAC um etwa die Hälfte', () => {
    const mit = macGesamt({ mac40: sevo.mac, alter: 40, n2oProzent: 60 })
    expect(mit / sevo.mac).toBeGreaterThan(0.38)
    expect(mit / sevo.mac).toBeLessThan(0.52)
  })

  it('senkt die MAC bei Hypothermie', () => {
    expect(macGesamt({ mac40: sevo.mac, alter: 40, tempC: 33 })).toBeLessThan(macGesamt({ mac40: sevo.mac, alter: 40 }))
  })

  it('bleibt nicht negativ, wenn Lachgas allein schon 1 MAC überschreitet', () => {
    expect(macGesamt({ mac40: sevo.mac, alter: 40, n2oProzent: 110 })).toBe(0)
  })
})

describe('Kreislauf', () => {
  it('lässt bei 0 MAC alle Größen unverändert', () => {
    const k = kreislauf('sevo', 0)
    expect(k.hf).toBeCloseTo(1, 6)
    expect(k.map).toBeCloseTo(1, 6)
  })

  it('senkt den Mitteldruck dosisabhängig bei allen volatilen Substanzen', () => {
    for (const key of ['sevo', 'des', 'iso', 'hal']) {
      expect(kreislauf(key, 1).map).toBeLessThan(1)
      expect(kreislauf(key, 1.5).map).toBeLessThan(kreislauf(key, 1).map)
    }
  })

  it('trifft die Unterschiede: Halothan negativ inotrop, Isofluran vasodilatierend mit Tachykardie', () => {
    expect(kreislauf('hal', 1).kontraktilitaet).toBeLessThan(kreislauf('iso', 1).kontraktilitaet)
    expect(kreislauf('iso', 1).svr).toBeLessThan(kreislauf('hal', 1).svr)
    expect(kreislauf('iso', 1).hf).toBeGreaterThan(1)
    expect(kreislauf('hal', 1).hf).toBeLessThan(1)
  })

  it('erhält unter Lachgas den Gefäßwiderstand', () => {
    expect(kreislauf('n2o', 1).svr).toBeGreaterThanOrEqual(1)
  })
})

describe('Verbrauch und Klimawirkung', () => {
  it('rechnet ein Milliliter flüssiges Sevofluran in etwa 180 ml Dampf um', () => {
    expect(dampfVolumen(sevo)).toBeGreaterThan(170)
    expect(dampfVolumen(sevo)).toBeLessThan(195)
  })

  it('ergibt für 2 Vol.-% Sevofluran bei 1 l/min etwa 7 ml Flüssigkeit je Stunde', () => {
    const ml = verbrauchMlProStunde(sevo, 2, 1)
    expect(ml).toBeGreaterThan(5)
    expect(ml).toBeLessThan(9)
  })

  it('steigt linear mit dem Frischgasfluss', () => {
    expect(verbrauchMlProStunde(sevo, 2, 4) / verbrauchMlProStunde(sevo, 2, 1)).toBeCloseTo(4, 6)
  })

  it('weist Desfluran je MAC-Stunde ein Vielfaches des CO₂-Äquivalents von Sevofluran zu', () => {
    const d = co2AequivalentProMacStunde(des, 1)
    const s = co2AequivalentProMacStunde(sevo, 1)
    expect(d / s).toBeGreaterThan(20)
    expect(s).toBeLessThan(5)
    expect(d).toBeGreaterThan(30)
  })
})

describe('Uteruswirkung und besondere Situationen', () => {
  it('lässt den Uterustonus mit der Narkosetiefe fallen', () => {
    expect(uterusTonus(0)).toBeCloseTo(100, 0)
    expect(uterusTonus(0.75)).toBeLessThan(uterusTonus(0.5))
    expect(uterusTonus(1.5)).toBeLessThan(uterusTonus(0.75))
  })

  it('hält den Tonus bis 0,5 MAC weitgehend', () => {
    expect(uterusTonus(0.5)).toBeGreaterThan(80)
  })

  it('lässt den Blutverlust mit sinkendem Tonus steigen', () => {
    expect(sectioBlutverlust(1.5)).toBeGreaterThan(sectioBlutverlust(0.75))
    expect(sectioBlutverlust(0.5)).toBeCloseTo(100, 0)
  })

  it('nennt für jede Situation Empfehlung und Begründung', () => {
    expect(VOLATILE_SITUATIONS.length).toBeGreaterThanOrEqual(5)
    for (const s of VOLATILE_SITUATIONS) {
      expect(s.empfehlung.length).toBeGreaterThan(10)
      expect(s.grund.length).toBeGreaterThan(10)
    }
  })
})
