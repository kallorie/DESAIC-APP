import { breathingWork, equilibrated, laplacePressure, optimalRate, timeConstant, type WorkInput } from '../widgets/physio/models/physiology'
import { describe, expect, it } from 'vitest'
import {
  cardiacFunction,
  coronaryPerfusionPressure,
  diastolicFraction,
  diastolicTime,
  map,
  pvLoop,
  operatingPoint,
  pulmonaryResistance,
  pvrCurve,
  rvCoupling,
  starlingFlow,
  STARLING_DEFAULTS,
  svr,
  VENOUS_RESISTANCE,
  venousReturn,
  wallTension,
} from '../widgets/physio/models/cardio'
import {
  alveolarVentilation,
  alveolarPO2,
  anatomicalDeadSpace,
  bohrDeadSpace,
  closingCapacity,
  co2Content,
  co2TransportShares,
  deadSpaceFraction,
  enghoffDeadSpace,
  frc,
  paco2From,
  pressureAtHeight,
  MMHG_PER_KPA,
  NORMAL,
  oxygenContent,
  oxygenDelivery,
  p50,
  saturation,
  totalCompliance,
  westZone,
} from '../widgets/physio/models/physiology'

describe('Sauerstoffbindungskurve', () => {
  it('trifft den P50 des Erwachsenen (26,6 mmHg)', () => {
    expect(p50(NORMAL)).toBeCloseTo(26.6, 0)
  })

  it('reproduziert die klassischen Wertepaare', () => {
    expect(saturation(40, NORMAL) * 100).toBeCloseTo(75, 0)
    const s60 = saturation(60, NORMAL) * 100
    expect(s60).toBeGreaterThan(89)
    expect(s60).toBeLessThan(92)
    expect(saturation(100, NORMAL) * 100).toBeGreaterThan(97)
  })

  it('verschiebt sich bei Azidose nach rechts, bei Alkalose nach links', () => {
    expect(p50({ ...NORMAL, pH: 7.2 })).toBeGreaterThan(p50(NORMAL))
    expect(p50({ ...NORMAL, pH: 7.6 })).toBeLessThan(p50(NORMAL))
  })

  it('verschiebt sich bei Hyperthermie nach rechts, bei Hypothermie nach links', () => {
    expect(p50({ ...NORMAL, tempC: 41 })).toBeGreaterThan(p50(NORMAL))
    expect(p50({ ...NORMAL, tempC: 32 })).toBeLessThan(p50(NORMAL))
  })

  it('zeigt für HbF einen P50 um 19 mmHg', () => {
    expect(p50({ ...NORMAL, p50Factor: 19 / 26.8 })).toBeCloseTo(19, 0)
  })
})

describe('alveoläre Gasgleichung', () => {
  it('ergibt unter Raumluft etwa 13,3 kPa', () => {
    expect(alveolarPO2({ fio2: 0.21, pb: 101.3, paco2: 5.3, rq: 0.8 })).toBeCloseTo(13.3, 1)
  })

  it('senkt den PAO₂ bei Hyperkapnie in den hypoxämischen Bereich', () => {
    expect(alveolarPO2({ fio2: 0.21, pb: 101.3, paco2: 10, rq: 0.8 })).toBeLessThan(8)
  })

  it('rechnet mmHg und kPa konsistent um', () => {
    expect(alveolarPO2({ fio2: 0.21, pb: 101.3, paco2: 5.3, rq: 0.8 }) * MMHG_PER_KPA).toBeCloseTo(100, 0)
  })
})

describe('O₂-Gehalt und Angebot', () => {
  it('ergibt arteriell etwa 20 ml/dl', () => {
    const c = oxygenContent({ hb: 15, sao2: 0.98, pao2: 13.3 })
    expect(c.total).toBeCloseTo(20, 0)
    expect(c.dissolved / c.total).toBeLessThan(0.02)
  })

  it('ergibt ein DO₂ von etwa 1000 ml/min', () => {
    const c = oxygenContent({ hb: 15, sao2: 0.98, pao2: 13.3 })
    expect(oxygenDelivery(5, c.total)).toBeCloseTo(1000, -2)
  })

  it('halbiert sich mit halbiertem Hämoglobin', () => {
    const a = oxygenContent({ hb: 15, sao2: 0.98, pao2: 13.3 })
    const b = oxygenContent({ hb: 7.5, sao2: 0.98, pao2: 13.3 })
    expect(b.bound / a.bound).toBeCloseTo(0.5, 2)
  })
})

describe('Lungenvolumina', () => {
  it('senkt die FRC in Rückenlage und in Narkose', () => {
    const upright = frc({ age: 30, bmi: 24, supine: false, anaesthesia: false })
    const supine = frc({ age: 30, bmi: 24, supine: true, anaesthesia: false })
    expect(supine).toBeLessThan(upright)
    expect(frc({ age: 30, bmi: 24, supine: true, anaesthesia: true })).toBeLessThan(supine)
  })

  it('lässt die Closing Capacity mit dem Alter steigen', () => {
    expect(closingCapacity(70)).toBeGreaterThan(closingCapacity(25))
  })

  it('erreicht die liegende FRC um das 45. Lebensjahr', () => {
    const supineFrc = frc({ age: 44, bmi: 24, supine: true, anaesthesia: false })
    expect(closingCapacity(44)).toBeCloseTo(supineFrc, 1)
  })

  it('berechnet die Gesamtcompliance als Reihenschaltung', () => {
    expect(totalCompliance(200, 200)).toBeCloseTo(100, 5)
  })
})

describe('Herz-Kreislauf', () => {
  const normal = { edv: 120, ees: 2.5, ea: 1.6, hr: 70 }

  it('ergibt bei Normalwerten plausibles Schlagvolumen, EF und HZV', () => {
    const r = pvLoop(normal)
    expect(r.sv).toBeGreaterThan(55)
    expect(r.sv).toBeLessThan(85)
    expect(r.ef).toBeGreaterThan(0.5)
    expect(r.co).toBeGreaterThan(4)
    expect(r.co).toBeLessThan(6)
    expect(r.ped).toBeGreaterThan(3)
    expect(r.ped).toBeLessThan(15)
    expect(r.pes).toBeGreaterThan(90)
    expect(r.pes).toBeLessThan(140)
  })

  it('steigert das Schlagvolumen mit der Vorlast (Frank-Starling)', () => {
    expect(pvLoop({ ...normal, edv: 150 }).sv).toBeGreaterThan(pvLoop(normal).sv)
  })

  it('senkt das Schlagvolumen bei höherer Nachlast und erhöht das endsystolische Volumen', () => {
    const higher = pvLoop({ ...normal, ea: 3.2 })
    expect(higher.sv).toBeLessThan(pvLoop(normal).sv)
    expect(higher.esv).toBeGreaterThan(pvLoop(normal).esv)
  })

  it('trifft der Nachlastanstieg das insuffiziente Herz anteilig stärker', () => {
    const healthy = pvLoop(normal)
    const sick = pvLoop({ ...normal, ees: 0.8 })
    const healthyLoss = (healthy.sv - pvLoop({ ...normal, ea: 3.2 }).sv) / healthy.sv
    const sickLoss = (sick.sv - pvLoop({ ...normal, ees: 0.8, ea: 3.2 }).sv) / sick.sv
    expect(sickLoss).toBeGreaterThan(healthyLoss)
    // Und der insuffiziente Ventrikel startet ohnehin mit kleinerem Schlagvolumen.
    expect(sick.sv).toBeLessThan(healthy.sv)
  })

  it('erhöht die Auswurffraktion mit der Kontraktilität', () => {
    expect(pvLoop({ ...normal, ees: 4 }).ef).toBeGreaterThan(pvLoop({ ...normal, ees: 1.2 }).ef)
  })

  it('berechnet MAP und SVR wie in der Klinik', () => {
    expect(map(120, 60)).toBeCloseTo(80, 5)
    expect(svr(80, 5, 8)).toBeCloseTo(750, 5)
    expect(svr(90, 5, 5)).toBeGreaterThan(1200)
  })

  it('verkürzt die Diastole bei Tachykardie überproportional', () => {
    expect(diastolicFraction(70)).toBeGreaterThan(diastolicFraction(140))
    expect(diastolicTime(140)).toBeLessThan(diastolicTime(70) / 2)
  })

  it('senkt einen hohen LVEDP den Koronarperfusionsdruck', () => {
    expect(coronaryPerfusionPressure(80, 10)).toBe(70)
    expect(coronaryPerfusionPressure(50, 25)).toBe(25)
  })

  it('erhöht Dilatation die Wandspannung, Hypertrophie senkt sie', () => {
    expect(wallTension(120, 3, 1)).toBeGreaterThan(wallTension(120, 2, 1))
    expect(wallTension(120, 3, 1.5)).toBeLessThan(wallTension(120, 3, 1))
  })
})

describe('Totraum und alveoläre Ventilation', () => {
  it('schätzt den anatomischen Totraum auf 2 ml je kg', () => {
    expect(anatomicalDeadSpace(70)).toBe(140)
  })

  it('ergibt bei 500 ml Atemzugvolumen einen Totraumanteil um 0,3', () => {
    expect(deadSpaceFraction(150, 500)).toBeCloseTo(0.3, 2)
  })

  it('rechnet die alveoläre Minutenventilation aus Hub minus Totraum', () => {
    // 500 − 150 = 350 ml, zwölfmal je Minute
    expect(alveolarVentilation(500, 150, 12)).toBe(4200)
  })

  it('zeigt, dass kleine Hübe bei gleichem Minutenvolumen weniger alveolär ventilieren', () => {
    const gross = alveolarVentilation(600, 150, 10)
    const klein = alveolarVentilation(300, 150, 20)
    expect(gross).toBeGreaterThan(klein)
    expect(klein).toBe(3000)
  })

  it('liefert bei vollständigem Totraum keine alveoläre Ventilation', () => {
    expect(alveolarVentilation(150, 150, 12)).toBe(0)
  })

  it('rechnet die Bohr-Gleichung aus alveolärem und gemischt-exspiratorischem CO₂', () => {
    // 5,3 kPa alveolär, 3,7 kPa gemischt-exspiratorisch → 0,30
    expect(bohrDeadSpace(5.3, 3.7)).toBeCloseTo(0.3, 2)
  })

  it('setzt bei Enghoff den arteriellen Wert ein', () => {
    expect(enghoffDeadSpace(5.3, 3.7)).toBeCloseTo(bohrDeadSpace(5.3, 3.7), 6)
  })

  it('hält den PaCO₂ bei normaler alveolärer Ventilation bei 5,3 kPa', () => {
    expect(paco2From(4200)).toBeCloseTo(5.3, 2)
  })

  it('verdoppelt den PaCO₂ bei halbierter alveolärer Ventilation', () => {
    expect(paco2From(2100)).toBeCloseTo(10.6, 2)
  })

  it('lässt den PaCO₂ mit der CO₂-Produktion steigen', () => {
    expect(paco2From(4200, 1.5)).toBeCloseTo(7.95, 2)
  })
})

describe('West-Zonen', () => {
  it('ordnet Zone 1 zu, wenn der Alveolardruck den arteriellen übersteigt', () => {
    expect(westZone(20, 10, 2)).toBe(1)
  })

  it('ordnet Zone 2 zu, wenn der Alveolardruck zwischen arteriellem und venösem liegt', () => {
    expect(westZone(8, 15, 2)).toBe(2)
  })

  it('ordnet Zone 3 zu, wenn beide Gefäßdrücke über dem Alveolardruck liegen', () => {
    expect(westZone(2, 20, 8)).toBe(3)
  })

  it('senkt den Gefäßdruck je cm Höhe über dem Herzen um 1 cmH₂O', () => {
    expect(pressureAtHeight(20, 15)).toBe(5)
  })

  it('lässt unter hohem PEEP auch in Herzhöhe Zone 1 entstehen', () => {
    // apikal 15 cm über dem Herzen, systolisch 20 cmH₂O am Herzen
    expect(westZone(18, pressureAtHeight(20, 15), pressureAtHeight(8, 15))).toBe(1)
  })
})

describe('CO₂-Transport', () => {
  it('trägt venös mehr CO₂ als arteriell', () => {
    expect(co2Content('venous').total).toBeGreaterThan(co2Content('arterial').total)
  })

  it('führt den Gesamtgehalt überwiegend als Bikarbonat', () => {
    const a = co2Content('arterial')
    expect(a.bicarbonate / a.total).toBeGreaterThan(0.85)
  })

  it('verteilt die arteriovenöse Differenz auf die drei Formen', () => {
    const s = co2TransportShares()
    expect(s.total).toBeCloseTo(1.69, 2)
    expect(s.share.bicarbonate).toBeCloseTo(0.85, 2)
    expect(s.share.dissolved + s.share.bicarbonate + s.share.carbamate).toBeCloseTo(1, 6)
  })
})

describe('Venöser Rückstrom und Herzfunktion', () => {
  it('ergibt bei Normalwerten einen Arbeitspunkt von etwa 2 mmHg und 5 l/min', () => {
    const op = operatingPoint()
    expect(op.rap).toBeCloseTo(2, 1)
    expect(op.flow).toBeCloseTo(5, 1)
  })

  it('liefert bei normaler Kontraktilität und 2 mmHg etwa 5 l/min', () => {
    expect(cardiacFunction(2)).toBeCloseTo(5, 1)
  })

  it('verschiebt sich unter erhöhtem Pleuradruck nach rechts', () => {
    expect(cardiacFunction(2, 1, 4)).toBeLessThan(cardiacFunction(2, 1, 0))
    expect(cardiacFunction(6, 1, 4)).toBeCloseTo(cardiacFunction(2, 1, 0), 6)
  })

  it('lässt den venösen Rückstrom versiegen, wenn der rechtsatriale Druck den Füllungsdruck erreicht', () => {
    expect(venousReturn(8, 8)).toBe(0)
  })

  it('begrenzt den Rückstrom unterhalb des Kollapsdrucks', () => {
    expect(venousReturn(-5, 8)).toBeCloseTo(venousReturn(0, 8), 6)
  })

  it('hebt bei Volumengabe Fluss und rechtsatrialen Druck zugleich', () => {
    const vorher = operatingPoint(8)
    const nachher = operatingPoint(12)
    expect(nachher.flow).toBeGreaterThan(vorher.flow)
    expect(nachher.rap).toBeGreaterThan(vorher.rap)
  })

  it('hebt bei gesteigerter Kontraktilität den Fluss und senkt den rechtsatrialen Druck', () => {
    const vorher = operatingPoint(8, VENOUS_RESISTANCE, 1)
    const nachher = operatingPoint(8, VENOUS_RESISTANCE, 1.6)
    expect(nachher.flow).toBeGreaterThan(vorher.flow)
    expect(nachher.rap).toBeLessThan(vorher.rap)
  })

  it('senkt bei höherem venösem Widerstand den Fluss', () => {
    expect(operatingPoint(8, 2).flow).toBeLessThan(operatingPoint(8, 1.2).flow)
  })

  it('senkt unter Überdruckbeatmung den Fluss und hebt den gemessenen Druck', () => {
    const spontan = operatingPoint(8, VENOUS_RESISTANCE, 1, 0)
    const beatmet = operatingPoint(8, VENOUS_RESISTANCE, 1, 4)
    expect(beatmet.flow).toBeLessThan(spontan.flow)
    expect(beatmet.rap).toBeGreaterThan(spontan.rap)
  })

  it('fängt den Einbruch unter Beatmung durch Volumengabe wieder auf', () => {
    const beatmet = operatingPoint(8, VENOUS_RESISTANCE, 1, 4)
    const beatmetVoll = operatingPoint(13, VENOUS_RESISTANCE, 1, 4)
    expect(beatmetVoll.flow).toBeGreaterThan(beatmet.flow)
  })
})

describe('Atemmechanik', () => {
  const normal: WorkInput = { alveolarVentilation: 5, compliance: 0.1, resistance: 0.2, deadSpace: 0.15 }

  it('erzeugt in der kleinen Alveole den höheren Druck', () => {
    expect(laplacePressure(0.03, 0.0001)).toBeGreaterThan(laplacePressure(0.03, 0.0003))
  })

  it('rechnet die Zeitkonstante als Produkt von Resistance und Compliance', () => {
    expect(timeConstant(5, 0.05)).toBeCloseTo(0.25, 3)
  })

  it('gleicht nach einer Zeitkonstante 63 % und nach drei 95 % aus', () => {
    expect(equilibrated(1, 1)).toBeCloseTo(0.63, 2)
    expect(equilibrated(1, 3)).toBeCloseTo(0.95, 2)
    expect(equilibrated(1, 4)).toBeGreaterThan(0.98)
  })

  it('lässt die elastische Arbeit mit der Frequenz fallen und die resistive steigen', () => {
    const langsam = breathingWork(8, normal)
    const schnell = breathingWork(24, normal)
    expect(schnell.elastic).toBeLessThan(langsam.elastic)
    expect(schnell.resistive).toBeGreaterThan(langsam.resistive)
  })

  it('findet beim Gesunden ein Minimum im üblichen Bereich', () => {
    const best = optimalRate(normal)
    expect(best).toBeGreaterThanOrEqual(8)
    expect(best).toBeLessThanOrEqual(16)
  })

  it('verschiebt das Minimum bei steifer Lunge nach oben und bei Obstruktion nach unten', () => {
    const steif = optimalRate({ ...normal, compliance: 0.04 })
    const obstruktiv = optimalRate({ ...normal, resistance: 1.2 })
    expect(steif).toBeGreaterThan(optimalRate(normal))
    expect(obstruktiv).toBeLessThan(optimalRate(normal))
  })

  it('behält die alveoläre Ventilation bei jeder Frequenz', () => {
    for (const f of [8, 12, 20]) {
      const r = breathingWork(f, normal)
      expect((r.tidalVolume - normal.deadSpace) * f).toBeCloseTo(normal.alveolarVentilation, 6)
    }
  })
})

describe('Mikrozirkulation', () => {
  it('rechnet den Netto-Filtrationsdruck nach der revidierten Gleichung', () => {
    const r = starlingFlow(STARLING_DEFAULTS)
    expect(r.deltaP).toBeCloseTo(27, 6)
    expect(r.deltaPi).toBeCloseTo(0.9 * 13, 6)
    expect(r.net).toBeCloseTo(27 - 11.7, 6)
    expect(r.flow).toBeGreaterThan(0)
  })

  it('filtriert im Ausgangszustand, resorbiert also nicht zurück', () => {
    expect(starlingFlow(STARLING_DEFAULTS).net).toBeGreaterThan(0)
  })

  it('erhöht die Filtration mit dem Kapillardruck', () => {
    const niedrig = starlingFlow({ ...STARLING_DEFAULTS, pc: 15 })
    const hoch = starlingFlow({ ...STARLING_DEFAULTS, pc: 35 })
    expect(hoch.flow).toBeGreaterThan(niedrig.flow)
    expect(hoch.flow - niedrig.flow).toBeCloseTo(STARLING_DEFAULTS.kf * 20, 6)
  })

  it('macht den onkotischen Gegendruck bei kleinem Sigma unwirksam', () => {
    const dicht = starlingFlow({ ...STARLING_DEFAULTS, sigma: 1 })
    const leck = starlingFlow({ ...STARLING_DEFAULTS, sigma: 0.3 })
    expect(leck.deltaPi).toBeLessThan(dicht.deltaPi)
    expect(leck.net).toBeGreaterThan(dicht.net)
  })

  it('verliert die Rückhaltung bei abgebauter Glykokalyx', () => {
    const intakt = starlingFlow({ ...STARLING_DEFAULTS, pig: 4 })
    const abgebaut = starlingFlow({ ...STARLING_DEFAULTS, pig: 22 })
    expect(abgebaut.net).toBeGreaterThan(intakt.net)
  })
})

describe('Lungenkreislauf', () => {
  it('verläuft U-förmig mit dem Minimum nahe der FRC', () => {
    const c = pvrCurve()
    const min = c.reduce((a, b) => (b.total < a.total ? b : a))
    expect(min.volume).toBeGreaterThan(0.8)
    expect(min.volume).toBeLessThan(1.2)
    expect(c[0].total).toBeGreaterThan(min.total)
    expect(c[c.length - 1].total).toBeGreaterThan(min.total)
  })

  it('lässt alveoläre und extraalveoläre Anteile gegenläufig verlaufen', () => {
    const c = pvrCurve()
    expect(c[c.length - 1].alveolar).toBeGreaterThan(c[0].alveolar)
    expect(c[c.length - 1].extraalveolar).toBeLessThan(c[0].extraalveolar)
    for (const p of c) expect(p.total).toBeCloseTo(p.alveolar + p.extraalveolar, 10)
  })

  it('rechnet den Widerstand in Wood-Einheiten und dyn·s·cm⁻⁵', () => {
    const r = pulmonaryResistance(16, 8, 5)
    expect(r.wood).toBeCloseTo(1.6, 6)
    expect(r.dyn).toBeCloseTo(128, 6)
  })

  it('trennt prä- von postkapillärer Ursache über den Wedge-Druck', () => {
    expect(pulmonaryResistance(35, 10, 5).wood).toBeGreaterThan(2)
    expect(pulmonaryResistance(35, 28, 5).wood).toBeLessThan(2)
  })

  it('beurteilt die Kopplung des rechten Ventrikels', () => {
    expect(rvCoupling(0.8, 25, 70).coupled).toBe(true)
    const entkoppelt = rvCoupling(0.4, 50, 40)
    expect(entkoppelt.ea).toBeCloseTo(1.25, 6)
    expect(entkoppelt.ratio).toBeLessThan(0.8)
    expect(entkoppelt.coupled).toBe(false)
  })
})
