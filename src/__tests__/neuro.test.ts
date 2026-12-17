import { describe, expect, it } from 'vitest'
import {
  conductionVelocity,
  FIBER_CLASSES,
  goldman,
  IONS,
  nernst,
  REST_PERM,
  summation,
  tofCount,
  tofRatio,
  trainOfFour,
  twitchHeight,
} from '../widgets/physio/models/neuro'

describe('Gleichgewichtspotenziale', () => {
  it('Kalium liegt bei etwa −90 mV', () => {
    const ek = nernst(IONS.k.out, IONS.k.in)
    expect(ek).toBeLessThan(-85)
    expect(ek).toBeGreaterThan(-95)
  })

  it('Natrium liegt bei etwa +60 mV', () => {
    const ena = nernst(IONS.na.out, IONS.na.in)
    expect(ena).toBeGreaterThan(55)
    expect(ena).toBeLessThan(65)
  })

  it('Chlorid ist negativ, weil die Ladungszahl negativ ist', () => {
    expect(nernst(IONS.cl.out, IONS.cl.in, IONS.cl.valence)).toBeLessThan(0)
  })

  it('Calcium liegt weit im positiven Bereich', () => {
    expect(nernst(IONS.ca.out, IONS.ca.in, IONS.ca.valence)).toBeGreaterThan(100)
  })

  it('Hyperkaliämie hebt das Kaliumpotenzial an', () => {
    expect(nernst(7, IONS.k.in)).toBeGreaterThan(nernst(IONS.k.out, IONS.k.in))
  })
})

describe('Ruhemembranpotenzial', () => {
  const rest = () =>
    goldman({
      ...REST_PERM,
      kOut: IONS.k.out,
      kIn: IONS.k.in,
      naOut: IONS.na.out,
      naIn: IONS.na.in,
      clOut: IONS.cl.out,
      clIn: IONS.cl.in,
    })

  it('liegt zwischen −60 und −90 mV', () => {
    expect(rest()).toBeLessThan(-60)
    expect(rest()).toBeGreaterThan(-90)
  })

  it('liegt oberhalb des Kaliumpotenzials, weil die Membran auch für Natrium durchlässig ist', () => {
    expect(rest()).toBeGreaterThan(nernst(IONS.k.out, IONS.k.in))
  })

  it('wird durch hohe Natriumpermeabilität positiv', () => {
    const peak = goldman({
      pK: 1,
      pNa: 20,
      pCl: 0.45,
      kOut: IONS.k.out,
      kIn: IONS.k.in,
      naOut: IONS.na.out,
      naIn: IONS.na.in,
      clOut: IONS.cl.out,
      clIn: IONS.cl.in,
    })
    expect(peak).toBeGreaterThan(0)
  })
})

describe('Nervenleitung', () => {
  it('markhaltige Fasern leiten deutlich schneller als marklose gleichen Durchmessers', () => {
    expect(conductionVelocity(2, true)).toBeGreaterThan(conductionVelocity(2, false))
  })

  it('Aα-Faser von 15 µm liegt bei etwa 90 m/s', () => {
    expect(conductionVelocity(15, true)).toBeGreaterThan(70)
    expect(conductionVelocity(15, true)).toBeLessThan(120)
  })

  it('C-Faser von 1 µm bleibt unter 2 m/s', () => {
    expect(conductionVelocity(1, false)).toBeLessThan(2)
  })
})

describe('Neuromuskuläre Blockade', () => {
  it('Sicherheitsreserve: bis 75 % Rezeptorbesetzung bleibt die Zuckung voll erhalten', () => {
    expect(twitchHeight(0.7)).toBe(1)
    expect(twitchHeight(0.75)).toBe(1)
  })

  it('ab etwa 95 % Besetzung erlischt die Antwort', () => {
    expect(twitchHeight(0.95)).toBe(0)
    expect(twitchHeight(0.85)).toBeGreaterThan(0)
    expect(twitchHeight(0.85)).toBeLessThan(1)
  })

  it('nichtdepolarisierende Blockade zeigt Fade, depolarisierende nicht', () => {
    const nd = trainOfFour(0.8)
    const dep = trainOfFour(0.8, 'depolarising')
    expect(tofRatio(nd)).toBeLessThan(0.9)
    expect(tofRatio(dep)).toBeCloseTo(1, 5)
    expect(nd[3]).toBeLessThan(nd[0])
  })

  it('die TOF-Ratio fällt früher als die erste Antwort', () => {
    const t = trainOfFour(0.7)
    expect(t[0]).toBe(1)
    expect(tofRatio(t)).toBeLessThan(1)
  })

  it('mit zunehmender Blockade verschwinden die Antworten von hinten nach vorn', () => {
    expect(tofCount(trainOfFour(0.6))).toBe(4)
    expect(tofCount(trainOfFour(0.9))).toBeLessThan(4)
    expect(tofCount(trainOfFour(0.97))).toBe(0)
  })
})

describe('Summation postsynaptischer Potenziale', () => {
  it('bleibt bei einem Eingang unterschwellig', () => {
    expect(summation(1, 5, 0).fires).toBe(false)
  })
  it('erreicht die Schwelle bei vielen schnellen Eingängen', () => {
    expect(summation(12, 1, 0).fires).toBe(true)
  })
  it('summiert nicht bei großen Abständen', () => {
    expect(summation(8, 60, 0).potential).toBeLessThan(summation(8, 2, 0).potential)
  })
  it('wird durch hemmende Eingänge zurückgedrängt', () => {
    const ohne = summation(12, 2, 0)
    const mit = summation(12, 2, 4)
    expect(mit.potential).toBeLessThan(ohne.potential)
  })
})

describe('Fasertypen', () => {
  it('ordnet die Blockade von präganglionär nach motorisch', () => {
    const b = FIBER_CLASSES.find((f) => f.name === 'B')
    const aa = FIBER_CLASSES.find((f) => f.name === 'Aα')
    expect(b && aa && b.blockOrder).toBeLessThan(aa!.blockOrder)
  })
  it('führt C-Fasern als marklos', () => {
    expect(FIBER_CLASSES.find((f) => f.name === 'C')?.myelin).toBe(false)
  })
})
