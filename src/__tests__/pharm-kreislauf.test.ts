import { describe, expect, it } from 'vitest'
import {
  activations,
  baselineHaemodynamics,
  concentrationUgPerMl,
  doseFromRate,
  drugByKey,
  haemodynamics,
  INFUSION_PRESETS,
  lineDelayMinutes,
  rateMlPerHour,
  svrFrom,
} from '../widgets/pharm/models/kreislauf'
import { actionPotential, classByKey, QT_LIMIT, torsadeRisk } from '../widgets/pharm/models/antiarrhythmika'
import {
  cyanideAdvice,
  DILATOR_BASE,
  dilatorByKey,
  dilatorEffect,
  PULMONARY_VASODILATORS,
  rightHeart,
  RV_MEASURES,
} from '../widgets/pharm/models/vasodilatatoren'

const base = baselineHaemodynamics()

describe('Rezeptoraktivierung', () => {
  it('steigt mit der Dosis und erreicht bei der EC50 die halbe Wirkung', () => {
    const nor = drugByKey('noradrenalin')
    const a = activations(nor, nor.ec50.alpha1!)
    expect(a.alpha1).toBeCloseTo(0.5, 2)
    expect(activations(nor, 10 * nor.ec50.alpha1!).alpha1).toBeGreaterThan(a.alpha1)
  })

  it('bleibt null, wo die Substanz keine Wirkstärke hat', () => {
    expect(activations(drugByKey('phenylephrin'), 1).beta1).toBe(0)
    expect(activations(drugByKey('dobutamin'), 10).da1).toBe(0)
  })

  it('aktiviert bei Dopamin zuerst die Dopaminrezeptoren, erst in hoher Dosis α₁', () => {
    const dopa = drugByKey('dopamin')
    const low = activations(dopa, 2)
    const high = activations(dopa, 15)
    expect(low.da1).toBeGreaterThan(low.alpha1)
    expect(high.alpha1 / high.da1).toBeGreaterThan(low.alpha1 / low.da1)
  })
})

describe('Hämodynamik der Katecholamine', () => {
  it('Noradrenalin steigert Widerstand und Mitteldruck', () => {
    const h = haemodynamics(drugByKey('noradrenalin'), 0.2)
    expect(h.svr).toBeGreaterThan(base.svr * 1.2)
    expect(h.map).toBeGreaterThan(base.map * 1.15)
  })

  it('Noradrenalin lässt das Herzzeitvolumen nicht einbrechen, weil es auch β₁ wirkt', () => {
    const h = haemodynamics(drugByKey('noradrenalin'), 0.2)
    expect(h.co).toBeGreaterThan(base.co * 0.9)
  })

  it('Noradrenalin steigert die Herzfrequenz kaum, weil der Barorezeptorenreflex gegenregelt', () => {
    const h = haemodynamics(drugByKey('noradrenalin'), 0.2)
    expect(h.hr).toBeLessThan(base.hr * 1.1)
  })

  it('Dobutamin steigert das Herzzeitvolumen, ohne den Widerstand zu erhöhen', () => {
    const h = haemodynamics(drugByKey('dobutamin'), 8)
    expect(h.co).toBeGreaterThan(base.co * 1.25)
    expect(h.svr).toBeLessThanOrEqual(base.svr)
  })

  it('Adrenalin wirkt in niedriger Dosis β-betont, in hoher Dosis α-betont', () => {
    const low = haemodynamics(drugByKey('adrenalin'), 0.03)
    const high = haemodynamics(drugByKey('adrenalin'), 0.8)
    expect(low.svr).toBeLessThan(base.svr)
    expect(high.svr).toBeGreaterThan(base.svr * 1.2)
    expect(high.co).toBeGreaterThan(base.co)
  })

  it('Adrenalin senkt die splanchnische Perfusion bei hoher Dosis', () => {
    expect(haemodynamics(drugByKey('adrenalin'), 0.8).splanchnic).toBeLessThan(1)
  })

  it('Phenylephrin steigert den Druck, senkt aber Schlagvolumen und Frequenz', () => {
    const h = haemodynamics(drugByKey('phenylephrin'), 1)
    expect(h.map).toBeGreaterThan(base.map)
    expect(h.sv).toBeLessThan(base.sv)
    expect(h.hr).toBeLessThan(base.hr)
  })

  it('Isoprenalin steigert die Frequenz und senkt den Widerstand', () => {
    const h = haemodynamics(drugByKey('isoprenalin'), 0.05)
    expect(h.hr).toBeGreaterThan(base.hr * 1.2)
    expect(h.svr).toBeLessThan(base.svr * 0.9)
  })

  it('Dopamin dilatiert in niedriger Dosis das splanchnische Stromgebiet', () => {
    expect(haemodynamics(drugByKey('dopamin'), 2).splanchnic).toBeGreaterThan(1)
  })

  it('jede Steigerung von Frequenz und Nachlast erhöht den myokardialen O₂-Verbrauch', () => {
    expect(haemodynamics(drugByKey('adrenalin'), 0.3).mvo2).toBeGreaterThan(1)
  })

  it('rechnet den Gefäßwiderstand aus Mitteldruck, ZVD und Herzzeitvolumen', () => {
    // Normwerte: MAP 90 mmHg, ZVD 5 mmHg, HZV 5,25 l/min ergibt etwa 1300 dyn·s·cm⁻⁵
    expect(svrFrom(90, 5, 5.25)).toBeGreaterThan(1200)
    expect(svrFrom(90, 5, 5.25)).toBeLessThan(1350)
  })
})

describe('Kardiales Aktionspotenzial und Antiarrhythmika', () => {
  const normal = actionPotential(classByKey('none'))

  it('beginnt und endet am Ruhepotenzial', () => {
    expect(normal.points[0].v).toBeLessThan(-80)
    expect(normal.points.at(-1)!.v).toBeLessThan(-80)
  })

  it('dauert beim Ventrikelmyokard etwa 300 ms', () => {
    expect(normal.apd90).toBeGreaterThan(250)
    expect(normal.apd90).toBeLessThan(350)
  })

  it('Klasse Ic verbreitert den QRS-Komplex am stärksten', () => {
    const ic = actionPotential(classByKey('Ic'))
    const ia = actionPotential(classByKey('Ia'))
    const ib = actionPotential(classByKey('Ib'))
    expect(ic.qrs).toBeGreaterThan(ia.qrs)
    expect(ia.qrs).toBeGreaterThan(ib.qrs)
    expect(ib.qrs).toBeGreaterThan(normal.qrs)
  })

  it('Klasse Ib verkürzt die Aktionspotenzialdauer', () => {
    expect(actionPotential(classByKey('Ib')).apd90).toBeLessThan(normal.apd90)
  })

  it('Klasse III verlängert das Aktionspotenzial, ohne den QRS-Komplex zu verbreitern', () => {
    const iii = actionPotential(classByKey('III'))
    expect(iii.apd90).toBeGreaterThan(normal.apd90 * 1.2)
    expect(iii.qrs).toBeCloseTo(normal.qrs, 5)
  })

  it('Klasse III verlängert die QT-Zeit über den Grenzwert und erhöht das Torsade-Risiko', () => {
    const qt = actionPotential(classByKey('III')).qt
    expect(qt).toBeGreaterThan(QT_LIMIT)
    expect(torsadeRisk(qt)).not.toBe('nicht erhöht')
  })

  it('Klasse IV verkürzt das Plateau', () => {
    expect(actionPotential(classByKey('IV')).apd90).toBeLessThan(normal.apd90)
  })

  it('Klasse II und IV dämpfen die Automatie am stärksten', () => {
    expect(classByKey('II').automaticity).toBeGreaterThan(classByKey('Ia').automaticity)
    expect(classByKey('IV').automaticity).toBeGreaterThan(classByKey('III').automaticity)
  })

  it('beurteilt das Torsade-Risiko nach der QT-Zeit', () => {
    expect(torsadeRisk(400)).toBe('nicht erhöht')
    expect(torsadeRisk(470)).toBe('erhöht')
    expect(torsadeRisk(520)).toBe('hoch')
  })
})

describe('Vasodilatatoren', () => {
  it('Glyceroltrinitrat senkt vor allem die Vorlast und den O₂-Verbrauch', () => {
    const ntg = dilatorByKey('ntg')
    const e = dilatorEffect(ntg.venous, ntg.arterial)
    expect(e.lvedp).toBeLessThan(DILATOR_BASE.lvedp * 0.6)
    expect(e.mvo2).toBeLessThan(1)
  })

  it('Nitroprussidnatrium senkt vor allem den Mitteldruck und steigert das Herzzeitvolumen', () => {
    const snp = dilatorByKey('snp')
    const ntg = dilatorByKey('ntg')
    const esnp = dilatorEffect(snp.venous, snp.arterial)
    const entg = dilatorEffect(ntg.venous, ntg.arterial)
    expect(esnp.map).toBeLessThan(entg.map)
    expect(esnp.sv).toBeGreaterThan(entg.sv)
  })

  it('löst bei arterieller Dilatation eine Reflextachykardie aus, die ein Betablocker verhindert', () => {
    const d = dilatorByKey('dihydralazin')
    const mit = dilatorEffect(d.venous, d.arterial, 1)
    const ohne = dilatorEffect(d.venous, d.arterial, 0)
    expect(mit.hr).toBeGreaterThan(DILATOR_BASE.hr * 1.1)
    expect(ohne.hr).toBeCloseTo(DILATOR_BASE.hr, 5)
  })

  it('senkt den Koronarperfusionsdruck, wenn der diastolische Druck stark fällt', () => {
    const snp = dilatorByKey('snp')
    const ohne = dilatorEffect(0, 0)
    expect(dilatorEffect(snp.venous, snp.arterial).cpp).toBeLessThan(ohne.cpp)
  })

  it('verlangt ab 2 µg/kg/min Nitroprussid die vierfache Dosis Thiosulfat', () => {
    expect(cyanideAdvice(1, 10).thiosulfate).toBe(false)
    const a = cyanideAdvice(3, 10)
    expect(a.thiosulfate).toBe(true)
    expect(a.thiosulfateDose).toBe(12)
  })

  it('warnt bei einer Infusionsdauer über 48 Stunden', () => {
    expect(cyanideAdvice(1, 60).tooLong).toBe(true)
    expect(cyanideAdvice(1, 60).text).toMatch(/48/)
  })
})

describe('Pulmonale Vasodilatatoren', () => {
  const no = PULMONARY_VASODILATORS.find((d) => d.key === 'no')!
  const epo = PULMONARY_VASODILATORS.find((d) => d.key === 'epoprostenol')!

  it('senkt inhalativ den pulmonalen Druck, ohne den arteriellen zu senken', () => {
    const r = rightHeart({ mpap: 45, map: 75, drug: no, shunt: 0.2 })
    expect(r.mpap).toBeLessThan(45)
    expect(r.map).toBeCloseTo(75, 5)
  })

  it('verkleinert inhalativ den Shunt und vergrößert ihn systemisch', () => {
    expect(rightHeart({ mpap: 45, map: 75, drug: no, shunt: 0.2 }).shunt).toBeLessThan(0.2)
    expect(rightHeart({ mpap: 45, map: 75, drug: epo, shunt: 0.2 }).shunt).toBeGreaterThan(0.2)
  })

  it('senkt systemisch auch den arteriellen Druck', () => {
    expect(rightHeart({ mpap: 45, map: 75, drug: epo, shunt: 0.2 }).map).toBeLessThan(75)
  })

  it('stuft den kleinen Druckgradienten als kritisch ein', () => {
    expect(rightHeart({ mpap: 45, map: 60, drug: null, shunt: 0.2 }).band).toBe('kritisch')
    expect(rightHeart({ mpap: 20, map: 85, drug: null, shunt: 0.2 }).band).toBe('stabil')
  })

  it('nennt die Maßnahmen beim Rechtsherzversagen in sinnvoller Reihenfolge', () => {
    expect(RV_MEASURES[0]).toMatch(/Hypoxie/)
    expect(RV_MEASURES[1]).toMatch(/Koronararterie|systemisch/i)
    expect(RV_MEASURES.length).toBeGreaterThanOrEqual(5)
  })
})

describe('Laufraten', () => {
  const nor = INFUSION_PRESETS.find((p) => p.key === 'noradrenalin')!
  const ntg = INFUSION_PRESETS.find((p) => p.key === 'nitroglycerin')!

  it('rechnet 5 mg auf 50 ml in 100 µg/ml um', () => {
    expect(concentrationUgPerMl(nor)).toBe(100)
  })

  it('ergibt für 0,1 µg/kg/min bei 80 kg 4,8 ml/h', () => {
    expect(rateMlPerHour(nor, 0.1, 80)).toBeCloseTo(4.8, 5)
  })

  it('rechnet die Rate wieder in die Dosis zurück', () => {
    expect(doseFromRate(nor, 4.8, 80)).toBeCloseTo(0.1, 6)
  })

  it('ignoriert bei µg/min das Gewicht', () => {
    expect(rateMlPerHour(ntg, 60, 60)).toBeCloseTo(rateMlPerHour(ntg, 60, 120), 6)
  })

  it('verzögert kleine Raten durch den Totraum', () => {
    expect(lineDelayMinutes(1, 2)).toBeCloseTo(30, 6)
    expect(lineDelayMinutes(1, 10)).toBeCloseTo(6, 6)
    expect(lineDelayMinutes(1, 0)).toBe(Infinity)
  })
})
