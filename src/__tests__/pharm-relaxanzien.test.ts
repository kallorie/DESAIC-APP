import { describe, expect, it } from 'vitest'
import {
  CHOLINESTERASE_GENOTYPES,
  MAGNESIUM_TARGET,
  PREGNANCY_NOTES,
  PRIMING_STRATEGIES,
  intubationReady,
  magnesiumEffect,
  primingCourse,
  NMB_DRUGS,
  NMB_MODIFIERS,
  RESIDUAL_BLOCK,
  SUGAMMADEX_DOSES,
  blockDepth,
  clinicalDuration,
  drugById,
  neostigmineFactor,
  nmbCourse,
  occupancyFromTwitch,
  onsetSeconds,
  postTetanicCount,
  recoveryToRatio,
  recoveryToTwitch,
  sugammadexCapacity,
  suxDuration,
  twitchAt,
  timeToRecovery,
  tofCount,
  tofRatio,
  twitch,
} from '../widgets/pharm/models/relaxanzien'

describe('Wirkstärke und Messgrößen', () => {
  it('senkt die Einzelzuckung bei der ED95 um 95 Prozent', () => {
    expect(twitch(1)).toBeGreaterThan(0.03)
    expect(twitch(1)).toBeLessThan(0.07)
  })

  it('lässt die Zuckung ohne Substanz unverändert', () => {
    expect(twitch(0)).toBe(1)
    expect(tofRatio(0)).toBe(1)
  })

  it('lässt die TOF-Ratio früher fallen als die Einzelzuckung', () => {
    for (const u of [0.2, 0.3, 0.4, 0.5]) {
      expect(tofRatio(u)).toBeLessThan(twitch(u))
    }
  })

  it('zeigt bei erholter Einzelzuckung noch eine Restblockade', () => {
    const u = 0.26 // Einzelzuckung bei etwa 95 Prozent
    expect(twitch(u)).toBeGreaterThan(0.9)
    expect(tofRatio(u)).toBeLessThan(0.8)
  })

  it('kennt beim depolarisierenden Block keinen Fade', () => {
    expect(tofRatio(1.5, 'depolarisierend')).toBe(1)
  })

  it('bildet die Sicherheitsreserve der Endplatte ab', () => {
    expect(occupancyFromTwitch(1)).toBeCloseTo(0.75, 5)
    expect(occupancyFromTwitch(0)).toBeCloseTo(0.95, 5)
  })

  it('zählt die TOF-Antworten in der richtigen Reihenfolge', () => {
    expect(tofCount(2)).toBe(0)
    expect(tofCount(1)).toBe(1)
    expect(tofCount(0.75)).toBe(3)
    expect(tofCount(0.4)).toBe(4)
  })

  it('gibt eine Post-Tetanic Count nur bei fehlender TOF-Antwort an', () => {
    expect(postTetanicCount(0.5)).toBeNull()
    expect(postTetanicCount(3)).toBe(0)
    const ptc = postTetanicCount(1.3)
    expect(ptc).not.toBeNull()
    expect(ptc!).toBeGreaterThan(8)
  })

  it('benennt die Blockadetiefe', () => {
    expect(blockDepth(3)).toBe('intensiver Block')
    expect(blockDepth(1.5)).toBe('tiefer Block')
    expect(blockDepth(0.8)).toBe('mäßiger Block')
    expect(blockDepth(0.3)).toBe('flacher Block mit Restblockade')
    expect(blockDepth(0.05)).toBe('erholt')
  })
})

describe('Zeitverlauf der Substanzen', () => {
  it('trifft die Anschlagzeiten der Lehrbuchangaben', () => {
    const expected: Record<string, number> = {
      succinylcholin: 45,
      rocuronium: 90,
      vecuronium: 150,
      pancuronium: 180,
      atracurium: 150,
      cisatracurium: 180,
      mivacurium: 150,
    }
    for (const drug of NMB_DRUGS) {
      // Succinylcholin liegt mit 53 s am oberen Rand der Lehrbuchangabe von 45 bis 60 s
      expect(Math.abs(onsetSeconds(drug) - expected[drug.id])).toBeLessThan(drug.id === 'succinylcholin' ? 15 : 12)
    }
  })

  it('trifft die klinischen Wirkdauern', () => {
    const expected: Record<string, number> = {
      succinylcholin: 8,
      rocuronium: 35,
      vecuronium: 35,
      pancuronium: 80,
      atracurium: 35,
      cisatracurium: 45,
      mivacurium: 16,
    }
    for (const drug of NMB_DRUGS) {
      expect(Math.abs(clinicalDuration(drug) - expected[drug.id])).toBeLessThan(2)
    }
  })

  it('verlängert eine höhere Dosis die Wirkung und vertieft die frühe Blockade', () => {
    const roc = drugById('rocuronium')
    expect(twitchAt(roc, 1, 1.2)).toBeLessThan(twitchAt(roc, 1, 0.6))
    expect(clinicalDuration(roc, 1.2)).toBeGreaterThan(clinicalDuration(roc, 0.6))
  })

  it('braucht nach der Erholung der Einzelzuckung noch Zeit bis zur TOF-Ratio 0,9', () => {
    const roc = drugById('rocuronium')
    expect(recoveryToRatio(roc)).toBeGreaterThan(recoveryToTwitch(roc, 0.6, 0.9))
  })

  it('verlängert eine langsamere Erholung die Wirkdauer', () => {
    const vec = drugById('vecuronium')
    expect(clinicalDuration(vec, 0.1, 0.6)).toBeGreaterThan(clinicalDuration(vec, 0.1, 1))
  })

  it('erreicht den Höchstwert der Wirkstärke nahe dem Vielfachen der ED95', () => {
    const roc = drugById('rocuronium')
    const peak = Math.max(...nmbCourse(roc, { minutes: 20 }).map((p) => p.u))
    expect(peak).toBeCloseTo(0.6 / roc.ed95, 1)
  })
})

describe('Antagonisierung', () => {
  const roc = drugById('rocuronium')

  it('bindet Sugammadex nach den Molmassen', () => {
    expect(sugammadexCapacity(16, roc)).toBeGreaterThan(1.2)
    expect(sugammadexCapacity(2, roc)).toBeLessThan(0.6)
  })

  it('hebt 2 mg/kg den flachen, aber nicht den tiefen Block schnell auf', () => {
    expect(timeToRecovery(roc, { at: 30, agent: 'sugammadex', dose: 2 })).toBeLessThan(3)
    expect(timeToRecovery(roc, { at: 5, agent: 'sugammadex', dose: 2 })).toBeGreaterThan(5)
  })

  it('hebt 4 mg/kg auch den tiefen Block schnell auf', () => {
    expect(timeToRecovery(roc, { at: 5, agent: 'sugammadex', dose: 4 })).toBeLessThan(3)
  })

  it('braucht nach 1,2 mg/kg Rocuronium 16 mg/kg für die sofortige Aufhebung', () => {
    expect(timeToRecovery(roc, { at: 3, agent: 'sugammadex', dose: 16, nmbDose: 1.2, minutes: 300 })).toBeLessThan(3)
    expect(timeToRecovery(roc, { at: 3, agent: 'sugammadex', dose: 4, nmbDose: 1.2, minutes: 300 })).toBeGreaterThan(10)
  })

  it('wirkt Neostigmin erst beim flachen Block zügig', () => {
    const flach = timeToRecovery(roc, { at: 45, agent: 'neostigmin', dose: 50 })
    const tief = timeToRecovery(roc, { at: 5, agent: 'neostigmin', dose: 50 })
    expect(flach).toBeLessThan(12)
    expect(tief).toBeGreaterThan(30)
  })

  it('ist Neostigmin schneller als die spontane Erholung, aber langsamer als Sugammadex', () => {
    const spontan = timeToRecovery(roc, { at: 30, agent: 'keine', dose: 0 })
    const neo = timeToRecovery(roc, { at: 30, agent: 'neostigmin', dose: 50 })
    const sug = timeToRecovery(roc, { at: 30, agent: 'sugammadex', dose: 2 })
    expect(sug).toBeLessThan(neo)
    expect(neo).toBeLessThan(spontan)
  })

  it('hat Neostigmin eine Obergrenze der Wirkung', () => {
    expect(neostigmineFactor(50)).toBeGreaterThan(neostigmineFactor(25))
    expect(neostigmineFactor(200) - neostigmineFactor(70)).toBeLessThan(0.2)
  })

  it('nennt die drei zugelassenen Dosierungen von Sugammadex', () => {
    expect(SUGAMMADEX_DOSES.map((d) => d.dose)).toEqual([2, 4, 16])
  })
})

describe('Plasmacholinesterase und besondere Situationen', () => {
  it('verlängert der homozygot atypische Genotyp die Wirkung auf Stunden', () => {
    const homo = CHOLINESTERASE_GENOTYPES.find((g) => g.id === 'homo')!
    expect(suxDuration(homo)).toBeGreaterThan(120)
  })

  it('lässt den typischen Genotyp unverändert', () => {
    const normal = CHOLINESTERASE_GENOTYPES.find((g) => g.id === 'normal')!
    expect(suxDuration(normal)).toBe(8)
  })

  it('verlangsamt jeder beschriebene Einflussfaktor die Erholung', () => {
    expect(NMB_MODIFIERS.length).toBeGreaterThan(5)
    for (const m of NMB_MODIFIERS) expect(m.slow).toBeLessThan(1)
  })
})

describe('Restblockade', () => {
  it('ist mit quantitativem Monitoring und mit Sugammadex seltener', () => {
    const rate = (id: string) => RESIDUAL_BLOCK.find((g) => g.id === id)!.rate
    expect(rate('mit')).toBeLessThan(rate('ohne'))
    expect(rate('sugammadex')).toBeLessThan(rate('neostigmin'))
  })
})

describe('Priming und Präkurarisierung', () => {
  it('führt die vier Strategien mit stimmigen Dosen', () => {
    const ids = PRIMING_STRATEGIES.map((s) => s.id)
    expect(ids).toEqual(['standard', 'priming', 'hoch', 'praekurarisierung'])
    const priming = PRIMING_STRATEGIES.find((s) => s.id === 'priming')!
    expect(priming.prime + priming.dose).toBeCloseTo(0.6, 6)
    expect(priming.interval).toBe(3)
    expect(PRIMING_STRATEGIES.find((s) => s.id === 'hoch')!.dose).toBe(1.2)
  })

  it('überlagert Vordosis und Hauptdosis', () => {
    const roc = drugById('rocuronium')
    const priming = PRIMING_STRATEGIES.find((s) => s.id === 'priming')!
    const course = primingCourse(roc, priming, 20, 0.02)
    const vorher = course.find((p) => p.t >= 2.5)!
    // Die Vordosis erzeugt eine messbare, aber geringe Blockade.
    expect(vorher.t1).toBeLessThan(1)
    expect(vorher.t1).toBeGreaterThan(0.5)
    const spaeter = course.find((p) => p.t >= 6)!
    expect(spaeter.t1).toBeLessThan(0.1)
  })

  it('lässt die hohe Dosis am schnellsten anschlagen', () => {
    const roc = drugById('rocuronium')
    const standard = PRIMING_STRATEGIES.find((s) => s.id === 'standard')!
    const priming = PRIMING_STRATEGIES.find((s) => s.id === 'priming')!
    const hoch = PRIMING_STRATEGIES.find((s) => s.id === 'hoch')!
    const t = (s: typeof standard) => intubationReady(primingCourse(roc, s, 20, 0.02), s.interval)!
    expect(t(hoch)).toBeLessThan(t(standard))
    expect(t(priming)).toBeLessThan(t(standard))
    expect(t(hoch)).toBeLessThan(120)
  })

  it('erkauft die hohe Dosis mit längerer Wirkdauer', () => {
    const roc = drugById('rocuronium')
    expect(clinicalDuration(roc, 1.2)).toBeGreaterThan(clinicalDuration(roc, 0.6))
  })
})

describe('Magnesium und Schwangerschaft', () => {
  it('ordnet den Spiegel dem richtigen Bereich zu', () => {
    expect(magnesiumEffect(0.9).band).toBe('normal')
    expect(magnesiumEffect(2.5).band).toBe('therapeutisch')
    expect(magnesiumEffect(4.5).band).toBe('toxisch')
    expect(MAGNESIUM_TARGET.low).toBeLessThan(MAGNESIUM_TARGET.high)
  })

  it('senkt den Dosisbedarf und verzögert die Erholung', () => {
    const normal = magnesiumEffect(0.9)
    const therapeutisch = magnesiumEffect(2.5)
    expect(normal.doseFactor).toBeCloseTo(1, 6)
    expect(normal.slow).toBeCloseTo(1, 6)
    expect(therapeutisch.doseFactor).toBeLessThan(1)
    expect(therapeutisch.slow).toBeLessThan(1)
  })

  it('verlängert die klinische Wirkdauer von Rocuronium', () => {
    const roc = drugById('rocuronium')
    const mg = magnesiumEffect(3)
    expect(clinicalDuration(roc, 0.6, mg.slow)).toBeGreaterThan(clinicalDuration(roc, 0.6))
    expect(recoveryToRatio(roc, 0.6, 0.9, mg.slow)).toBeGreaterThan(recoveryToRatio(roc, 0.6, 0.9))
  })

  it('nennt Plazenta, Cholinesterase, Magnesium, Sugammadex und Stillzeit', () => {
    expect(PREGNANCY_NOTES.map((n) => n.id)).toEqual(['plazenta', 'cholinesterase', 'magnesium', 'sugammadex', 'stillen'])
    for (const n of PREGNANCY_NOTES) expect(n.text.length).toBeGreaterThan(40)
  })
})
