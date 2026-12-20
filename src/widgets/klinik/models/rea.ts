/**
 * Vereinfachte Modelle zur Reanimation. Sie dienen der Veranschaulichung von
 * Zusammenhängen und nicht der Vorhersage im Einzelfall.
 */

/** Überlebenswahrscheinlichkeit nach beobachtetem Kammerflimmern (illustrativ). */
export const SURVIVAL_START = 0.7
/** Relative Abnahme je Minute ohne Wiederbelebung bzw. mit Laienreanimation. */
export const DECLINE_NO_CPR = 0.1
export const DECLINE_CPR = 0.035

export function survivalAfterDelay(minutes: number, cpr: boolean): number {
  const k = cpr ? DECLINE_CPR : DECLINE_NO_CPR
  return SURVIVAL_START * Math.pow(1 - k, Math.max(0, minutes))
}

export interface CppSample {
  t: number
  cpp: number
  compressing: boolean
}

/**
 * Koronarer Perfusionsdruck während der Thoraxkompression: Er baut sich über
 * mehrere Kompressionen bis zu einem Plateau auf und fällt in jeder Pause rasch ab.
 * pause: Unterbrechung nach je 30 Kompressionen in Sekunden (0 = kontinuierlich).
 */
export function cppSeries(pause: number, duration = 60, rate = 110, dt = 0.05) {
  const PLATEAU = 25
  const TAU_UP = 6
  const TAU_DOWN = 1.8
  const period = 60 / rate
  const block = 30 * period
  const out: CppSample[] = []
  let cpp = 0
  let compressTime = 0
  for (let t = 0; t <= duration + 1e-9; t += dt) {
    const cyc = pause > 0 ? t % (block + pause) : t
    const compressing = pause === 0 || cyc < block
    if (compressing) {
      cpp += ((PLATEAU - cpp) * dt) / TAU_UP
      compressTime += dt
    } else {
      cpp -= (cpp * dt) / TAU_DOWN
    }
    out.push({ t, cpp, compressing })
  }
  const mean = out.reduce((a, s) => a + s.cpp, 0) / out.length
  return { samples: out, mean, fraction: compressTime / (duration + dt) }
}

export type RhythmGroup = 'defibrillierbar' | 'nicht defibrillierbar'

export interface ArrestEvent {
  /** Zyklus von je 2 Minuten, ab 1. */
  cycle: number
  shock: boolean
  drugs: string[]
}

/**
 * Ablauf der ersten Zyklen nach dem ALS-Algorithmus: Adrenalin 1 mg bei
 * defibrillierbarem Rhythmus nach dem dritten Schock, sonst sofort, dann alle
 * 3–5 min (hier jeder zweite Zyklus); Amiodaron 300 mg nach dem dritten und
 * 150 mg nach dem fünften Schock.
 */
export function arrestTimeline(group: RhythmGroup, cycles = 6): ArrestEvent[] {
  const ev: ArrestEvent[] = []
  for (let c = 1; c <= cycles; c++) {
    const shock = group === 'defibrillierbar'
    const drugs: string[] = []
    const firstAdr = shock ? 3 : 1
    if (c >= firstAdr && (c - firstAdr) % 2 === 0) drugs.push('Adrenalin 1 mg')
    if (shock && c === 3) drugs.push('Amiodaron 300 mg')
    if (shock && c === 5) drugs.push('Amiodaron 150 mg')
    ev.push({ cycle: c, shock, drugs })
  }
  return ev
}

/** Kumulierte Adrenalinmenge in mg nach n Zyklen. */
export function cumulativeAdrenaline(group: RhythmGroup, cycles: number): number {
  return arrestTimeline(group, cycles).filter((e) => e.drugs.includes('Adrenalin 1 mg')).length
}

/** Schematische EKG-Streifen (mV) als Funktion der Zeit in Sekunden. */
export function rhythmSample(kind: 'vf' | 'vt' | 'asystolie' | 'pea', t: number): number {
  switch (kind) {
    case 'vf': {
      const env = 0.55 + 0.35 * Math.sin(2 * Math.PI * 0.35 * t)
      return (
        env *
        (0.6 * Math.sin(2 * Math.PI * 4.7 * t) + 0.35 * Math.sin(2 * Math.PI * 6.9 * t + 1.3) + 0.2 * Math.sin(2 * Math.PI * 3.1 * t + 0.4))
      )
    }
    case 'vt': {
      const ph = (t * 3) % 1
      return 1.1 * Math.sin(2 * Math.PI * ph) * (ph < 0.6 ? 1 : 0.5)
    }
    case 'asystolie':
      return 0.03 * Math.sin(2 * Math.PI * 0.3 * t)
    case 'pea': {
      const ph = (t * 1.2) % 1
      const p = 0.12 * Math.exp(-(((ph - 0.12) / 0.03) ** 2))
      const qrs = 1.0 * Math.exp(-(((ph - 0.3) / 0.012) ** 2)) - 0.2 * Math.exp(-(((ph - 0.33) / 0.012) ** 2))
      const tw = 0.25 * Math.exp(-(((ph - 0.6) / 0.06) ** 2))
      return p + qrs + tw
    }
  }
}

/** Schematischer Kapnogrammverlauf (mmHg) während Reanimation mit ROSC bei tRosc. */
export function etco2Trend(t: number, tRosc: number): number {
  if (t < tRosc) return 22 + 6 * Math.min(1, t / 60)
  return 28 + 14 * (1 - Math.exp(-(t - tRosc) / 8))
}

/* ------------------------------------------------------------------ *
 * Traumatischer Kreislaufstillstand
 * ------------------------------------------------------------------ */

export interface TraumaCause {
  id: 'hypovolaemie' | 'oxygenierung' | 'spannungspneumothorax' | 'tamponade'
  letter: string
  label: string
  sign: string
  action: string
  /** Kurzform für die Abbildung, je Zeile wenige Wörter. */
  brief: string[]
}

/** HOTT: die vier behandelbaren Ursachen des traumatischen Kreislaufstillstands. */
export const TRAUMA_CAUSES: TraumaCause[] = [
  {
    id: 'hypovolaemie',
    letter: 'H',
    label: 'Hypovolämie',
    sign: 'äußere Blutung, instabiles Becken, gespanntes Abdomen, leere Vena cava im Ultraschall',
    action: 'Blutung komprimieren, Beckenschlinge, Tourniquet, Transfusion von Erythrozyten und Plasma, Tranexamsäure, operative Blutstillung',
    brief: ['Blutung komprimieren', 'Beckenschlinge, Tourniquet', 'Erythrozyten und Plasma', 'Tranexamsäure'],
  },
  {
    id: 'oxygenierung',
    letter: 'O',
    label: 'Oxygenierung',
    sign: 'Atemwegsverlegung, Aspiration, Thoraxtrauma, Hypoxie vor dem Stillstand',
    action: 'Atemweg sichern, mit hohem Sauerstoffanteil beatmen, Tubuslage und Beatmungsdrücke prüfen',
    brief: ['Atemweg sichern', 'hoher Sauerstoffanteil', 'Tubuslage prüfen', 'Beatmungsdruck prüfen'],
  },
  {
    id: 'spannungspneumothorax',
    letter: 'T',
    label: 'Spannungspneumothorax',
    sign: 'fehlendes Atemgeräusch, hoher Beatmungsdruck, gestaute Halsvenen, fehlendes Pleuragleiten',
    action: 'beidseitige Thorakostomie, danach Thoraxdrainagen; die Nadeldekompression ist bei beatmeten Patienten unzuverlässig',
    brief: ['beidseitige', 'Thorakostomie', 'dann Drainagen', 'Nadel unzuverlässig'],
  },
  {
    id: 'tamponade',
    letter: 'T',
    label: 'Herzbeuteltamponade',
    sign: 'penetrierende Verletzung nahe am Herzen, Perikarderguss im Ultraschall, elektrische Aktivität ohne Auswurf',
    action: 'Notfallthorakotomie mit Perikarderöffnung; die Punktion entlastet geronnenes Blut nicht',
    brief: ['Notfallthorakotomie', 'Perikard eröffnen', 'Punktion hilft nicht', 'geronnenes Blut'],
  },
]

export type TraumaMechanism = 'penetrierend-thorakal' | 'penetrierend-extrathorakal' | 'stumpf'

export interface ThoracotomyInput {
  mechanism: TraumaMechanism
  /** Zeit seit dem Pulsverlust in Minuten. */
  downtime: number
  /** Lebenszeichen bei Eintreffen: Pupillenreaktion, Atembewegung, Bewegung, elektrische Aktivität. */
  signsOfLife: boolean
}

export interface ThoracotomyResult {
  /** Zeitgrenze in Minuten, innerhalb derer die Thorakotomie Aussicht auf Erfolg hat. */
  limit: number
  indicated: boolean
  verdict: 'indiziert' | 'erwägen' | 'aussichtslos'
  reason: string
}

/**
 * Zeitfenster der Notfallthorakotomie nach den Leitlinien des ERC: bis etwa 15 min
 * nach Pulsverlust beim penetrierenden Thoraxtrauma, bis etwa 10 min sonst. Ohne
 * Lebenszeichen und jenseits des Fensters ist sie aussichtslos.
 */
export function thoracotomyIndication({ mechanism, downtime, signsOfLife }: ThoracotomyInput): ThoracotomyResult {
  const limit = mechanism === 'penetrierend-thorakal' ? 15 : 10
  if (downtime > limit) {
    return {
      limit,
      indicated: false,
      verdict: 'aussichtslos',
      reason: `Mehr als ${limit} min nach dem Pulsverlust ist ein Überleben nach Thorakotomie nicht mehr beschrieben.`,
    }
  }
  if (mechanism === 'penetrierend-thorakal') {
    return {
      limit,
      indicated: true,
      verdict: 'indiziert',
      reason: signsOfLife
        ? 'Penetrierendes Thoraxtrauma mit Lebenszeichen: beste Überlebensaussicht, sofortige Thorakotomie mit Perikarderöffnung.'
        : 'Penetrierendes Thoraxtrauma innerhalb des Zeitfensters: Thorakotomie auch ohne Lebenszeichen, solange ein erfahrenes Team bereitsteht.',
    }
  }
  if (signsOfLife) {
    return {
      limit,
      indicated: true,
      verdict: 'erwägen',
      reason:
        mechanism === 'stumpf'
          ? 'Stumpfes Trauma mit Lebenszeichen: Thorakotomie nur bei sofort verfügbarem Team, die Überlebensrate bleibt sehr niedrig.'
          : 'Penetrierende Verletzung außerhalb des Thorax: Thorakotomie zur Aortenabklemmung erwägen, wenn die Blutung unterhalb des Zwerchfells liegt.',
    }
  }
  return {
    limit,
    indicated: false,
    verdict: 'aussichtslos',
    reason: 'Ohne Lebenszeichen und ohne penetrierende Thoraxverletzung überwiegt der Schaden für das Team den erwartbaren Nutzen.',
  }
}

/* ------------------------------------------------------------------ *
 * Kreislaufstillstand nach Herzchirurgie
 * ------------------------------------------------------------------ */

/** Zeitziel für die Resternotomie nach erfolglosen Erstmaßnahmen, in Minuten. */
export const RESTERNOTOMY_TARGET = 5

/** Die drei gestapelten Schocks vor Beginn der Thoraxkompression bei beobachtetem Kammerflimmern. */
export const STACKED_SHOCKS = 3
