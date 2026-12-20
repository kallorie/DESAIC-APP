/**
 * Modelle für die Kapitel zur Inneren Medizin: Schweregrad der Aortenstenose
 * und Leventhal-Score bei Myasthenia gravis.
 * Vereinfachte Lehrmodelle, keine Behandlungsanweisung.
 */

export type AsGrade = 'leicht' | 'mittelgradig' | 'hochgradig'

/**
 * Schweregrad der Aortenstenose aus Klappenöffnungsfläche (cm²), mittlerem Gradienten (mmHg)
 * und maximaler Flussgeschwindigkeit (m/s). Maßgeblich ist das ungünstigste Kriterium.
 */
export function asGrade(aoa: number, meanGradient: number, vmax: number): AsGrade {
  if (aoa < 1 || meanGradient >= 40 || vmax >= 4) return 'hochgradig'
  if (aoa <= 1.5 || meanGradient >= 20 || vmax >= 3) return 'mittelgradig'
  return 'leicht'
}

/** Vereinfachte Bernoulli-Gleichung: Druckgradient (mmHg) = 4 · v² (v in m/s). */
export function bernoulliGradient(v: number): number {
  return 4 * v * v
}

export interface LeventhalInput {
  /** Krankheitsdauer über 6 Jahre */
  dauer: boolean
  /** chronische Lungenerkrankung */
  copd: boolean
  /** Pyridostigmin-Tagesdosis über 750 mg */
  pyridostigmin: boolean
  /** Vitalkapazität unter 2,9 l */
  vk: boolean
}

/** Leventhal-Score: ab 34 Punkten ist eine postoperative Nachbeatmung wahrscheinlich. */
export function leventhal(i: LeventhalInput): { points: number; highRisk: boolean } {
  const points = (i.dauer ? 12 : 0) + (i.copd ? 10 : 0) + (i.pyridostigmin ? 8 : 0) + (i.vk ? 4 : 0)
  return { points, highRisk: points >= 34 }
}

/* ------------------------------------------------------------------ *
 * Pulmonale Hypertonie
 * ------------------------------------------------------------------ */

export interface PhGroup {
  group: 1 | 2 | 3 | 4 | 5
  label: string
  examples: string
  treatment: string
}

/** Die fünf Gruppen der pulmonalen Hypertonie. */
export const PH_GROUPS: PhGroup[] = [
  {
    group: 1,
    label: 'pulmonalarterielle Hypertonie',
    examples: 'idiopathisch, erblich, bei Bindegewebserkrankung, angeborenem Herzfehler oder Medikamenten',
    treatment: 'gezielte Therapie mit Endothelinantagonisten, Phosphodiesterase-5-Hemmern, Prostazyklinanaloga',
  },
  {
    group: 2,
    label: 'bei Linksherzerkrankung',
    examples: 'Herzinsuffizienz mit reduzierter oder erhaltener Funktion, Klappenvitien',
    treatment: 'Behandlung der Grunderkrankung; gezielte Therapie ist hier nicht angezeigt und kann schaden',
  },
  {
    group: 3,
    label: 'bei Lungenerkrankung oder Hypoxie',
    examples: 'COPD, Lungenfibrose, Schlafapnoe, Höhenaufenthalt',
    treatment: 'Grunderkrankung behandeln, Sauerstoff gegen die hypoxische Vasokonstriktion',
  },
  {
    group: 4,
    label: 'chronisch thromboembolisch',
    examples: 'organisierte Thromben nach Lungenembolie (CTEPH)',
    treatment: 'Endarteriektomie, Ballonangioplastie, dauerhafte Antikoagulation, Riociguat',
  },
  {
    group: 5,
    label: 'unklare oder mehrfache Mechanismen',
    examples: 'Sarkoidose, Sichelzellkrankheit, chronische Niereninsuffizienz',
    treatment: 'nach Grunderkrankung',
  },
]

/** Hämodynamische Definition seit 2022. */
export const PH_DEFINITION = { mpap: 20, pvrWoodUnits: 2, wedge: 15 }

export interface PhRiskInput {
  /** Funktionsklasse nach der WHO, 1 bis 4. */
  whoClass: 1 | 2 | 3 | 4
  /** Zeichen der Rechtsherzinsuffizienz. */
  rvFailure: boolean
  /** Eingriffsgröße. */
  surgery: 'klein' | 'mittel' | 'gross'
  /** Dringlichkeit. */
  emergency: boolean
}

export interface PhRiskResult {
  score: number
  band: 'erhöht' | 'hoch' | 'sehr hoch'
  advice: string
}

/**
 * Perioperatives Risiko bei pulmonaler Hypertonie. Auch der kleine Eingriff
 * bleibt riskant: Die Sterblichkeit nicht herzchirurgischer Eingriffe liegt
 * deutlich über der von Patienten ohne pulmonale Hypertonie.
 */
export function phRisk({ whoClass, rvFailure, surgery, emergency }: PhRiskInput): PhRiskResult {
  let score = whoClass - 1
  if (rvFailure) score += 2
  if (surgery === 'mittel') score += 1
  if (surgery === 'gross') score += 2
  if (emergency) score += 2
  const band: PhRiskResult['band'] = score >= 5 ? 'sehr hoch' : score >= 3 ? 'hoch' : 'erhöht'
  const advice =
    band === 'sehr hoch'
      ? 'Eingriff nur im Zentrum mit Erfahrung, invasives Monitoring, Vasopressor und inhalativer Vasodilatator bereit, postoperativ Intensivstation und verlängerte Überwachung.'
      : band === 'hoch'
        ? 'Invasive Druckmessung, Noradrenalin bereit, gezielte Therapie fortführen, postoperative Überwachung auf einer Intensiv- oder Überwachungsstation.'
        : 'Auch beim kleinen Eingriff gilt: gezielte Therapie fortführen, Hypoxie, Hyperkapnie und Azidose vermeiden, verlängerte Überwachung im Aufwachraum.'
  return { score, band, advice }
}

/** Was den pulmonalen Gefäßwiderstand perioperativ steigert. */
export const PVR_RAISERS = [
  'Hypoxie: der stärkste Reiz über die hypoxische pulmonale Vasokonstriktion',
  'Hyperkapnie und Azidose',
  'Schmerz, flache Narkose, Stress',
  'hoher PEEP und große Tidalvolumina, aber auch Atelektasen',
  'Hypothermie',
  'Lachgas in höherer Konzentration',
]

/* ------------------------------------------------------------------ *
 * Pleuraerguss und Pneumothorax
 * ------------------------------------------------------------------ */

export interface EffusionInput {
  /** Eiweiß im Erguss geteilt durch Eiweiß im Serum. */
  proteinRatio: number
  /** LDH im Erguss geteilt durch LDH im Serum. */
  ldhRatio: number
  /** LDH im Erguss in Einheiten je Liter. */
  effusionLdh: number
  /** Obere Normgrenze der LDH im Serum. */
  serumLdhUpperLimit: number
}

/**
 * Kriterien nach Light: Ein Exsudat liegt vor, wenn eines der drei Kriterien
 * erfüllt ist. Die Regel erkennt Exsudate nahezu immer, stuft aber manches
 * Transsudat unter Diuretika falsch ein.
 */
export function lightCriteria(v: EffusionInput): { exudate: boolean; met: string[] } {
  const met: string[] = []
  if (v.proteinRatio > 0.5) met.push('Eiweißquotient über 0,5')
  if (v.ldhRatio > 0.6) met.push('LDH-Quotient über 0,6')
  if (v.effusionLdh > (2 / 3) * v.serumLdhUpperLimit) met.push('LDH im Erguss über zwei Dritteln der oberen Serumnorm')
  return { exudate: met.length > 0, met }
}

export interface PleuralCondition {
  id: string
  label: string
  sign: string
  action: string
}

export const PLEURAL_CONDITIONS: PleuralCondition[] = [
  {
    id: 'transsudat',
    label: 'Transsudat',
    sign: 'beidseits, klar, niedriges Eiweiß; Herzinsuffizienz, Leberzirrhose, nephrotisches Syndrom',
    action: 'Grunderkrankung behandeln; eine Punktion dient der Entlastung, nicht der Heilung',
  },
  {
    id: 'exsudat',
    label: 'Exsudat',
    sign: 'einseitig, trüb, hohes Eiweiß und hohe LDH; Infektion, Malignom, Lungenembolie',
    action: 'Punktion zur Diagnostik mit Zytologie, Mikrobiologie, pH und Glukose',
  },
  {
    id: 'empyem',
    label: 'komplizierter Erguss und Empyem',
    sign: 'pH unter 7,2, Glukose niedrig, Eiter oder Keimnachweis',
    action: 'Drainage und Antibiotika; eine alleinige Punktion genügt nicht',
  },
  {
    id: 'pneumothorax',
    label: 'Spontanpneumothorax',
    sign: 'plötzlicher Schmerz und Luftnot, fehlendes Atemgeräusch, fehlendes Pleuragleiten im Ultraschall',
    action: 'klein und beschwerdearm: beobachten und Sauerstoff; sonst Punktion oder Drainage',
  },
  {
    id: 'spannung',
    label: 'Spannungspneumothorax',
    sign: 'Hypotonie, gestaute Halsvenen, steigender Beatmungsdruck',
    action: 'sofortige Entlastung ohne Bildgebung, danach Drainage',
  },
]

/**
 * Nach einer Entlastung von mehr als etwa 1,5 Litern in einer Sitzung droht
 * ein Reexpansionsödem; deshalb wird langsam und in Portionen abgelassen.
 */
export const SAFE_DRAINAGE_ML = 1500

/* ------------------------------------------------------------------ *
 * Kardiomyopathien und Perikarderkrankungen
 * ------------------------------------------------------------------ */

export type HaemoTarget = 'niedrig' | 'normal' | 'hoch'

export interface Cardiomyopathy {
  id: string
  label: string
  hallmark: string
  /** Vorlast, Nachlast, Herzfrequenz: das anästhesiologische Ziel. */
  preload: HaemoTarget
  afterload: HaemoTarget
  rate: HaemoTarget
  rhythm: string
  pitfall: string
}

/**
 * Die Kardiomyopathien und ihre hämodynamischen Ziele. Die hypertrophe Form
 * ist im Abschnitt zu den Klappenerkrankungen dargestellt und hier zum
 * Vergleich aufgeführt.
 */
export const CARDIOMYOPATHIES: Cardiomyopathy[] = [
  {
    id: 'dcm',
    label: 'dilatativ',
    hallmark: 'erweiterter, schlecht kontrahierender linker Ventrikel, Ejektionsfraktion niedrig',
    preload: 'normal',
    afterload: 'niedrig',
    rate: 'normal',
    rhythm: 'Sinusrhythmus erhalten, Vorhofflimmern frequenzkontrollieren',
    pitfall: 'Bolusgabe von Propofol oder hohe volatile Konzentrationen führen zum Kreislaufeinbruch',
  },
  {
    id: 'hcm',
    label: 'hypertroph-obstruktiv',
    hallmark: 'verdickte Wand, dynamische Obstruktion im Ausflusstrakt, systolische Vorwärtsbewegung des Mitralsegels',
    preload: 'hoch',
    afterload: 'hoch',
    rate: 'niedrig',
    rhythm: 'Vorhofbeitrag ist entscheidend, Vorhofflimmern wird schlecht vertragen',
    pitfall: 'Inotropika, Tachykardie und Vasodilatation verstärken die Obstruktion',
  },
  {
    id: 'rcm',
    label: 'restriktiv',
    hallmark: 'steife Kammer, gestörte Füllung bei normaler Ejektionsfraktion, hohe Füllungsdrücke',
    preload: 'hoch',
    afterload: 'normal',
    rate: 'normal',
    rhythm: 'Sinusrhythmus wichtig, Bradykardie wird schlecht vertragen',
    pitfall: 'Das Herzzeitvolumen ist nahezu fix: Hypovolämie und Tachykardie senken es sofort',
  },
  {
    id: 'takotsubo',
    label: 'Stresskardiomyopathie (Takotsubo)',
    hallmark: 'apikale Ballonierung nach Katecholaminsturm, Troponin erhöht, Koronarien frei',
    preload: 'normal',
    afterload: 'niedrig',
    rate: 'normal',
    rhythm: 'QT-Verlängerung beachten, Torsade möglich',
    pitfall: 'Katecholamine können die Störung unterhalten; bei Obstruktion sind sie schädlich',
  },
  {
    id: 'peripartal',
    label: 'peripartal',
    hallmark: 'Herzinsuffizienz im letzten Schwangerschaftsmonat bis fünf Monate nach der Geburt',
    preload: 'normal',
    afterload: 'niedrig',
    rate: 'normal',
    rhythm: 'Thromboembolierisiko hoch, Antikoagulation prüfen',
    pitfall: 'Die Luftnot wird leicht der Schwangerschaft zugeschrieben und die Diagnose verzögert',
  },
]

/** Warnzeichen einer akuten Myokarditis vor einem elektiven Eingriff. */
export const MYOCARDITIS_FLAGS = [
  'Infekt in den letzten Wochen mit neuer Luftnot oder Leistungsknick',
  'Troponin erhöht ohne Koronarbefund',
  'neue Rhythmusstörungen oder Erregungsleitungsstörungen',
  'Perikarderguss oder neue Einschränkung der Pumpfunktion in der Echokardiographie',
]

export interface PericardialEntity {
  id: 'tamponade' | 'konstriktion'
  label: string
  /** Kurvenform des zentralvenösen Drucks. */
  venousWave: string
  pulsusParadoxus: string
  filling: string
  anaesthesia: string
}

export const PERICARDIAL_ENTITIES: PericardialEntity[] = [
  {
    id: 'tamponade',
    label: 'Perikardtamponade',
    venousWave: 'x-Senke erhalten, y-Senke fehlt: Die Füllung findet nur in der Systole statt',
    pulsusParadoxus: 'ausgeprägt, Abfall des systolischen Drucks über 10 mmHg bei Einatmung',
    filling: 'über den ganzen Zyklus behindert, der Druck steigt mit jedem Milliliter weiter',
    anaesthesia:
      'volle Füllung, hohe Frequenz, erhaltene Spontanatmung; wenn möglich zuerst entlasten, dann einleiten',
  },
  {
    id: 'konstriktion',
    label: 'konstriktive Perikarditis',
    venousWave: 'steile y-Senke und frühdiastolischer Stopp: Die Füllung endet abrupt',
    pulsusParadoxus: 'meist gering oder fehlend',
    filling: 'frühdiastolisch frei, danach durch die starre Hülle begrenzt',
    anaesthesia:
      'Füllung erhalten, Bradykardie vermeiden, Perikardektomie mit Blutungs- und Reperfusionsrisiko',
  },
]

/**
 * Faustregel für die Hämodynamik bei behinderter Füllung: Das Schlagvolumen
 * ist weitgehend festgelegt, das Herzzeitvolumen hängt deshalb fast nur noch
 * an der Frequenz.
 */
export function fixedStrokeOutput(strokeVolumeMl: number, rate: number): number {
  return (strokeVolumeMl * rate) / 1000
}

/* ------------------------------------------------------------------ *
 * Epilepsie und mitochondriale Erkrankungen
 * ------------------------------------------------------------------ */

export type SeizureEffect = 'senkt die Schwelle' | 'neutral' | 'hebt die Schwelle'

export interface SeizureDrug {
  id: string
  label: string
  effect: SeizureEffect
  note: string
}

/**
 * Wirkung gebräuchlicher Anästhetika auf die Krampfschwelle. Die Zuordnung
 * ist eine Orientierung: Die meisten Substanzen sind in klinischer Dosis
 * antikonvulsiv und zeigen prokonvulsive Phänomene nur in Grenzbereichen.
 */
export const SEIZURE_DRUGS: SeizureDrug[] = [
  {
    id: 'propofol',
    label: 'Propofol',
    effect: 'hebt die Schwelle',
    note: 'antikonvulsiv und Mittel der Wahl im Status; Myoklonien bei der Einleitung sind keine Anfälle',
  },
  {
    id: 'thiopental',
    label: 'Thiopental',
    effect: 'hebt die Schwelle',
    note: 'stark antikonvulsiv, Reserve im refraktären Status; Methohexital dagegen aktiviert Herde',
  },
  {
    id: 'benzo',
    label: 'Benzodiazepine',
    effect: 'hebt die Schwelle',
    note: 'erste Stufe der Anfallsbehandlung, Midazolam auch bukkal oder intramuskulär',
  },
  {
    id: 'sevofluran',
    label: 'Sevofluran',
    effect: 'senkt die Schwelle',
    note: 'epileptiformes Muster im EEG bei hoher Konzentration und Hyperventilation, besonders bei Kindern',
  },
  {
    id: 'etomidat',
    label: 'Etomidat',
    effect: 'senkt die Schwelle',
    note: 'Myoklonien und Aktivierung von Herden; bei Epilepsie eher meiden, in der Elektrokrampftherapie genutzt',
  },
  {
    id: 'ketamin',
    label: 'Ketamin',
    effect: 'neutral',
    note: 'kein klinisch bedeutsames Anfallsrisiko, im refraktären Status sogar wirksam',
  },
  {
    id: 'pethidin',
    label: 'Pethidin',
    effect: 'senkt die Schwelle',
    note: 'der Metabolit Norpethidin kumuliert und wirkt prokonvulsiv, besonders bei Niereninsuffizienz',
  },
  {
    id: 'la',
    label: 'Lokalanästhetika systemisch',
    effect: 'senkt die Schwelle',
    note: 'Krampfanfall als erstes Zeichen der systemischen Intoxikation, vor dem Herzstillstand',
  },
]

/** Enzyminduzierende Antiepileptika und ihre Folge für die Narkose. */
export const ENZYME_INDUCERS = ['Carbamazepin', 'Phenytoin', 'Phenobarbital', 'Primidon']

/**
 * Enzyminduktion beschleunigt den Abbau aminosteroidaler Relaxanzien: Die
 * Wirkdauer verkürzt sich, der Bedarf steigt deutlich.
 */
export function inducedRelaxantNeed(baseDose: number, inducers: number): number {
  const factor = Math.min(1 + 0.3 * inducers, 2)
  return Math.round(baseDose * factor * 10) / 10
}

export interface MitoRule {
  id: string
  topic: string
  rule: string
}

/** Narkose bei mitochondrialer Erkrankung: die wichtigsten Regeln. */
export const MITOCHONDRIAL_RULES: MitoRule[] = [
  { id: 'fasten', topic: 'Nüchternheit', rule: 'kurz halten und früh Glukose infundieren, weil Katabolismus eine Krise auslöst' },
  { id: 'laktat', topic: 'Laktat', rule: 'Ringer-Laktat meiden, Laktat und Blutzucker wiederholt messen' },
  { id: 'propofol', topic: 'Propofol', rule: 'kurze Gabe ist vertretbar, lange Infusion wegen der Hemmung der Atmungskette nicht' },
  { id: 'volatile', topic: 'Volatile Anästhetika', rule: 'erhöhte Empfindlichkeit, Dosis reduzieren; keine erhöhte Neigung zur malignen Hyperthermie' },
  { id: 'relax', topic: 'Relaxanzien', rule: 'empfindlich gegenüber nicht depolarisierenden Substanzen, relaxometrisch steuern, Succinylcholin meiden' },
  { id: 'temp', topic: 'Temperatur', rule: 'Normothermie halten, weil Kältezittern den Sauerstoffbedarf steil steigert' },
  { id: 'regional', topic: 'Regionalverfahren', rule: 'bevorzugt, weil sie den Stoffwechsel am wenigsten belasten' },
]
