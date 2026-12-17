import { describe, expect, it } from 'vitest'
import {
  AAG_SITUATIONS,
  BLOCK_ADJUVANTS,
  CC_CNS_RATIO,
  FIBRE_TYPES,
  INJECTION_SITES,
  LAST_AVOID,
  LAST_STEPS,
  LA_SPECIALS,
  LOCAL_ANAESTHETICS,
  TOXICITY_LADDER,
  blockedFibres,
  laById,
  lipidDose,
  maxDose,
  methaemoglobin,
  onsetIndex,
  peakPlasma,
  toxicThreshold,
  unbindingHalfTime,
  unionisedFraction,
  frequencyBlock,
  volumeFor,
  adjuvantDuration,
  freeConcentration,
  freeFraction,
} from '../widgets/pharm/models/lokalanaesthetika'

describe('pKa und Anschlag', () => {
  it('berechnet den Anteil der ungeladenen Base nach Henderson-Hasselbalch', () => {
    expect(unionisedFraction(7.4, 7.4)).toBeCloseTo(0.5, 5)
    expect(unionisedFraction(7.9, 7.4) * 100).toBeCloseTo(24, 0)
  })

  it('senkt ein saures Gewebe den Anteil der Base erheblich', () => {
    const lido = laById('lidocain')
    expect(unionisedFraction(lido.pKa, 6.5)).toBeLessThan(unionisedFraction(lido.pKa, 7.4) / 5)
  })

  it('gibt Mepivacain mit dem niedrigsten pKa den schnellsten Anschlag', () => {
    const best = [...LOCAL_ANAESTHETICS].sort((a, b) => onsetIndex(b) - onsetIndex(a))[0]
    expect(best.id).toBe('mepivacain')
  })

  it('schlagen die Ester mit hohem pKa am langsamsten an', () => {
    expect(onsetIndex(laById('procain'))).toBeLessThan(onsetIndex(laById('lidocain')))
  })
})

describe('Frequenzabhängige Blockade', () => {
  it('löst sich Lidocain zwischen zwei Herzaktionen fast vollständig, Bupivacain nicht', () => {
    expect(unbindingHalfTime(laById('lidocain'))).toBeLessThan(0.25)
    expect(unbindingHalfTime(laById('bupivacain'))).toBeGreaterThan(1.2)
  })

  it('ordnet die S-Enantiomere zwischen Lidocain und Bupivacain ein', () => {
    const ropi = unbindingHalfTime(laById('ropivacain'))
    const levo = unbindingHalfTime(laById('levobupivacain'))
    expect(ropi).toBeLessThan(levo)
    expect(levo).toBeLessThan(unbindingHalfTime(laById('bupivacain')))
  })

  it('staut sich die Blockade mit steigender Reizfrequenz auf', () => {
    const bupi = laById('bupivacain')
    expect(frequencyBlock(bupi, 3)).toBeGreaterThan(frequencyBlock(bupi, 1))
  })

  it('ist die Akkumulation bei Bupivacain stärker als bei Lidocain', () => {
    expect(frequencyBlock(laById('bupivacain'), 2)).toBeGreaterThan(frequencyBlock(laById('lidocain'), 2) * 1.5)
  })
})

describe('Differenzialblock', () => {
  it('blockiert zuerst die sympathischen und die Schmerzfasern', () => {
    const fibres = blockedFibres(1).map((f) => f.id)
    expect(fibres).toContain('b')
    expect(fibres).toContain('c')
    expect(fibres).not.toContain('aalpha')
  })

  it('braucht die Motorik die höchste Konzentration', () => {
    const motor = FIBRE_TYPES.find((f) => f.id === 'aalpha')!
    expect(Math.max(...FIBRE_TYPES.map((f) => f.cm))).toBe(motor.cm)
  })

  it('blockiert eine hohe Konzentration alle Fasern', () => {
    expect(blockedFibres(3).length).toBe(FIBRE_TYPES.length)
  })
})

describe('Dosis, Resorption und Spiegel', () => {
  it('erlaubt der Adrenalinzusatz eine höhere Dosis', () => {
    for (const drug of LOCAL_ANAESTHETICS) {
      expect(drug.maxAdrenaline).toBeGreaterThanOrEqual(drug.maxPlain)
    }
  })

  it('rechnet die Höchstdosis auf das Körpergewicht um', () => {
    expect(maxDose(laById('lidocain'), 70, false)).toBeCloseTo(315, 0)
    expect(maxDose(laById('bupivacain'), 70, false)).toBeCloseTo(140, 0)
  })

  it('rechnet Prozent in Volumen um', () => {
    expect(volumeFor(200, 1)).toBe(20)
    expect(volumeFor(150, 0.5)).toBe(30)
  })

  it('ordnet die Injektionsorte nach der Höhe des Spiegels', () => {
    const factors = INJECTION_SITES.map((s) => s.factor)
    expect([...factors].sort((a, b) => b - a)).toEqual(factors)
  })

  it('senkt der Adrenalinzusatz den Spitzenspiegel', () => {
    const site = INJECTION_SITES[0]
    expect(peakPlasma(400, site, true)).toBeLessThan(peakPlasma(400, site, false))
  })

  it('erreicht die Referenzdosis interkostal den bekannten Spiegel', () => {
    expect(peakPlasma(400, INJECTION_SITES[0], false)).toBeCloseTo(7, 1)
  })
})

describe('Toxizität', () => {
  it('beginnt die Leiter mit den frühen Warnzeichen', () => {
    expect(TOXICITY_LADDER[0].severity).toBe('früh')
    expect(TOXICITY_LADDER[TOXICITY_LADDER.length - 1].severity).toBe('herz')
  })

  it('steigen die Schwellen monoton an', () => {
    for (let i = 1; i < TOXICITY_LADDER.length; i++) {
      expect(TOXICITY_LADDER[i].from).toBeGreaterThan(TOXICITY_LADDER[i - 1].from)
    }
  })

  it('senkt eine höhere Wirkstärke die toxische Schwelle', () => {
    const step = TOXICITY_LADDER[3]
    expect(toxicThreshold(laById('bupivacain'), step)).toBeLessThan(toxicThreshold(laById('lidocain'), step))
  })

  it('hat Bupivacain den geringsten Abstand zwischen Krampf und Herzstillstand', () => {
    const lowest = [...CC_CNS_RATIO].sort((a, b) => a.ratio - b.ratio)[0]
    expect(lowest.id).toBe('bupivacain')
  })
})

describe('Lipidrescue und besondere Situationen', () => {
  it('dosiert die Lipidemulsion nach Gewicht', () => {
    expect(lipidDose(50).bolusMl).toBeCloseTo(75, 0)
    expect(lipidDose(80).bolusMl).toBe(100)
  })

  it('begrenzt die Gesamtmenge auf 12 ml/kg', () => {
    expect(lipidDose(70).maxMl).toBe(840)
  })

  it('nennt die Schritte in der richtigen Reihenfolge', () => {
    expect(LAST_STEPS[0].id).toBe('stop')
    expect(LAST_STEPS[1].id).toBe('atemweg')
    expect(LAST_STEPS.map((s) => s.id)).toContain('lipid')
  })

  it('nennt die Substanzen, die nicht gegeben werden', () => {
    expect(LAST_AVOID).toContain('Vasopressin')
    expect(LAST_AVOID).toContain('Betablocker')
  })

  it('steigt das Methämoglobin erst oberhalb einer Schwelle nennenswert', () => {
    expect(methaemoglobin(200)).toBeLessThan(2)
    expect(methaemoglobin(600)).toBeGreaterThan(10)
  })

  it('beschreibt mehrere besondere Situationen', () => {
    expect(LA_SPECIALS.length).toBeGreaterThan(4)
    for (const s of LA_SPECIALS) expect(s.detail.length).toBeGreaterThan(20)
  })
})

describe('Proteinbindung und freier Anteil', () => {
  it('gibt bei fehlender Bindung alles frei', () => {
    expect(freeFraction(0)).toBe(1)
  })

  it('lässt stark gebundene Substanzen nur zu einem kleinen Teil frei', () => {
    expect(freeFraction(95)).toBeLessThan(0.1)
    expect(freeFraction(65)).toBeGreaterThan(freeFraction(95))
  })

  it('erhöht den freien Anteil bei niedrigem Bindungsprotein und bei Azidose', () => {
    const neugeboren = AAG_SITUATIONS.find((s) => s.id === 'neugeboren')!
    const entzuendung = AAG_SITUATIONS.find((s) => s.id === 'entzuendung')!
    expect(freeFraction(95, neugeboren.relative)).toBeGreaterThan(freeFraction(95))
    expect(freeFraction(95, entzuendung.relative)).toBeLessThan(freeFraction(95))
    expect(freeFraction(95, 1, 7.1)).toBeGreaterThan(freeFraction(95, 1, 7.4))
  })

  it('rechnet die freie Konzentration aus der Gesamtkonzentration', () => {
    expect(freeConcentration(4, 95)).toBeCloseTo(4 * freeFraction(95))
  })
})

describe('Zusätze zur Blockadeverlängerung', () => {
  it('verlängert multiplikativ und ohne Zusatz gar nicht', () => {
    expect(adjuvantDuration(600)).toBe(600)
    const dexa = BLOCK_ADJUVANTS.find((a) => a.id === 'dexamethason-pn')!
    expect(adjuvantDuration(600, dexa)).toBe(1080)
    expect(adjuvantDuration(300, dexa)).toBe(540)
  })

  it('führt Dexamethason als stärksten Zusatz', () => {
    const max = BLOCK_ADJUVANTS.reduce((a, b) => (b.factor > a.factor ? b : a))
    expect(max.id).toBe('dexamethason-pn')
    const iv = BLOCK_ADJUVANTS.find((a) => a.id === 'dexamethason-iv')!
    expect(iv.factor).toBeGreaterThan(0.8 * max.factor)
    expect(iv.route).toBe('systemisch')
  })
})
