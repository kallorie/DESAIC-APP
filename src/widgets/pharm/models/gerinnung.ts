/**
 * Rechenmodelle und Datentabellen zur Pharmakologie der Gerinnung.
 *
 * Die Funktionen bilden zwei Lehrbuchzusammenhänge nach: den Abfall der
 * Vitamin-K-abhängigen Gerinnungsfaktoren nach Beginn eines Vitamin-K-
 * Antagonisten (nach ihrer jeweiligen Halbwertszeit) und die Protamindosis zur
 * Antagonisierung von Heparin. Die Tabellen fassen die Wirkstoffklassen,
 * Antidote und perioperativen Karenzzeiten zusammen. Alle Werte sind gerundete
 * Modell- und Orientierungswerte und ersetzen keine aktuelle Leitlinie.
 */

// --- Angriffspunkte der Gerinnungshemmung ----------------------------------

export const ANTICOAGULANT_CLASSES = [
  { klasse: 'Heparine', ziel: 'Antithrombin-vermittelt (IIa, Xa)', beispiele: 'UFH, Enoxaparin, Dalteparin' },
  { klasse: 'Fondaparinux', ziel: 'Antithrombin-vermittelt (nur Xa)', beispiele: 'Fondaparinux' },
  { klasse: 'Direkte Xa-Hemmer', ziel: 'Faktor Xa direkt', beispiele: 'Rivaroxaban, Apixaban, Edoxaban' },
  { klasse: 'Direkte Thrombinhemmer', ziel: 'Faktor IIa direkt', beispiele: 'Dabigatran, Argatroban, Bivalirudin' },
  { klasse: 'Vitamin-K-Antagonisten', ziel: 'Synthese von II, VII, IX, X', beispiele: 'Phenprocoumon, Warfarin' },
  { klasse: 'Thrombozytenhemmer', ziel: 'Thrombozytenaktivierung', beispiele: 'ASS, Clopidogrel, Ticagrelor' },
  { klasse: 'Fibrinolytika', ziel: 'Plasminogen → Plasmin', beispiele: 'Alteplase, Tenecteplase' },
] as const

// --- Heparine --------------------------------------------------------------

export const HEPARINS = [
  { name: 'Unfraktioniertes Heparin (UFH)', ziel: 'IIa = Xa', monitoring: 'aPTT (oder Anti-Xa)', antagonist: 'Protamin (vollständig)', niere: 'gering abhängig' },
  { name: 'Niedermolekulares Heparin (NMH)', ziel: 'Xa > IIa', monitoring: 'meist keines; Anti-Xa bei Niereninsuffizienz, Schwangerschaft', antagonist: 'Protamin (teilweise)', niere: 'renal eliminiert, Kumulationsgefahr' },
  { name: 'Fondaparinux', ziel: 'nur Xa', monitoring: 'keines (Anti-Xa spezifisch)', antagonist: 'kein spezifisches', niere: 'renal eliminiert' },
] as const

// --- Direkte orale Antikoagulanzien ----------------------------------------

export const DOAKS = [
  { name: 'Dabigatran', ziel: 'IIa (Thrombin)', renal: '~80 %', antidot: 'Idarucizumab' },
  { name: 'Rivaroxaban', ziel: 'Xa', renal: '~35 %', antidot: 'Andexanet alfa (PPSB)' },
  { name: 'Apixaban', ziel: 'Xa', renal: '~27 %', antidot: 'Andexanet alfa (PPSB)' },
  { name: 'Edoxaban', ziel: 'Xa', renal: '~50 %', antidot: 'Andexanet alfa (PPSB)' },
] as const

// --- Vitamin-K-Antagonisten ------------------------------------------------

/**
 * Vitamin-K-abhängige Faktoren und regulatorische Proteine mit ihren
 * Plasmahalbwertszeiten. Die unterschiedlichen Halbwertszeiten erklären, warum
 * der INR früh (über Faktor VII) steigt, die antithrombotische Wirkung aber
 * erst mit dem Abfall von Faktor II eintritt, und warum Protein C zu Beginn eine
 * transiente Hyperkoagulabilität auslösen kann.
 */
export const VKA_FACTORS = [
  { faktor: 'Faktor VII', halfLifeH: 6, rolle: 'extrinsisch; bestimmt den frühen INR-Anstieg', accent: 'var(--bad)' },
  { faktor: 'Protein C', halfLifeH: 8, rolle: 'Antikoagulans; früher Abfall → transiente Hyperkoagulabilität', accent: 'var(--violet)' },
  { faktor: 'Faktor IX', halfLifeH: 24, rolle: 'intrinsische Gerinnung', accent: 'var(--fig-cond)' },
  { faktor: 'Faktor X', halfLifeH: 40, rolle: 'gemeinsame Endstrecke', accent: 'var(--fig-ven)' },
  { faktor: 'Faktor II', halfLifeH: 60, rolle: 'Prothrombin; bestimmt die antithrombotische Wirkung', accent: 'var(--brand)' },
] as const

/**
 * Restaktivität eines Gerinnungsfaktors in Prozent, wenn die Neusynthese bei t=0
 * sistiert und der vorhandene Faktor nach seiner Halbwertszeit zerfällt.
 */
export function factorActivity(halfLifeH: number, hours: number): number {
  return Math.round(100 * Math.pow(0.5, Math.max(0, hours) / halfLifeH))
}

// --- Thrombozytenaggregationshemmer ----------------------------------------

export const ANTIPLATELETS = [
  { name: 'Acetylsalicylsäure', ziel: 'COX-1 (Thromboxan A₂)', bindung: 'irreversibel', dauer: '7–10 Tage (Thrombozytenlebensdauer)' },
  { name: 'Clopidogrel', ziel: 'P2Y₁₂-Rezeptor', bindung: 'irreversibel (Prodrug)', dauer: '5–7 Tage' },
  { name: 'Prasugrel', ziel: 'P2Y₁₂-Rezeptor', bindung: 'irreversibel (Prodrug)', dauer: '7–10 Tage' },
  { name: 'Ticagrelor', ziel: 'P2Y₁₂-Rezeptor', bindung: 'reversibel', dauer: '3–5 Tage' },
  { name: 'Tirofiban', ziel: 'GP-IIb/IIIa-Rezeptor', bindung: 'reversibel', dauer: '4–8 Stunden' },
] as const

// --- Fibrinolytika und Antifibrinolytika -----------------------------------

export const FIBRINOLYTICS = [
  { name: 'Alteplase (rt-PA)', wirkung: 'aktiviert Plasminogen fibringebunden', einsatz: 'Lungenembolie, Myokardinfarkt, ischämischer Schlaganfall' },
  { name: 'Tenecteplase', wirkung: 'fibrinspezifischer, längere Wirkdauer', einsatz: 'Myokardinfarkt (Bolus)' },
] as const

export const ANTIFIBRINOLYTICS = [
  { name: 'Tranexamsäure', wirkung: 'blockiert die Lysin-Bindungsstelle des Plasminogens', einsatz: 'Trauma, Blutung, kardiochirurgische und orthopädische Eingriffe' },
] as const

// --- Antagonisierung und Antidote ------------------------------------------

export const REVERSAL_AGENTS = [
  { wirkstoff: 'UFH', antidot: 'Protamin', hinweis: '1 mg je 100 IE des zu antagonisierenden Heparins' },
  { wirkstoff: 'NMH', antidot: 'Protamin (partiell)', hinweis: 'neutralisiert nur etwa 60 % der Anti-Xa-Wirkung' },
  { wirkstoff: 'Vitamin-K-Antagonist', antidot: 'Vitamin K + PPSB', hinweis: 'PPSB bei akuter Blutung sofort wirksam, Vitamin K verzögert' },
  { wirkstoff: 'Dabigatran', antidot: 'Idarucizumab', hinweis: 'spezifischer Antikörper, sofortige Aufhebung' },
  { wirkstoff: 'Rivaroxaban / Apixaban', antidot: 'Andexanet alfa / PPSB', hinweis: 'Andexanet als Xa-Lockvogel; PPSB als Alternative' },
] as const

/**
 * Protamindosis in mg zur Antagonisierung von unfraktioniertem Heparin:
 * 1 mg Protamin neutralisiert etwa 100 IE Heparin. Eine Einzeldosis von 50 mg
 * wird selten überschritten, da Protamin selbst gerinnungshemmend und
 * kreislaufwirksam ist.
 */
export function protamineDose(heparinIU: number): number {
  const dose = Math.max(0, heparinIU) / 100
  return Math.round(Math.min(50, dose))
}

// --- Perioperatives Management und rückenmarknahe Anästhesie ---------------

/**
 * Orientierende Karenzzeiten vor und nach einer rückenmarknahen Punktion oder
 * Katheterentfernung (nach den Empfehlungen zur rückenmarknahen Regionalanästhesie
 * und Thromboseprophylaxe). Werte in Stunden, prophylaktische Dosierungen.
 */
export const NEURAXIAL_INTERVALS = [
  { wirkstoff: 'UFH (prophylaktisch, s.c.)', vorher: '4–6 h', nachher: '1 h' },
  { wirkstoff: 'NMH (prophylaktisch)', vorher: '12 h', nachher: '4 h' },
  { wirkstoff: 'NMH (therapeutisch)', vorher: '24 h', nachher: '4 h' },
  { wirkstoff: 'Fondaparinux (prophylaktisch)', vorher: '36–42 h', nachher: '6–12 h' },
  { wirkstoff: 'Rivaroxaban / Apixaban (prophyl.)', vorher: '22–26 h', nachher: '4–6 h' },
  { wirkstoff: 'Dabigatran (prophyl., normale Niere)', vorher: '28–34 h', nachher: '6 h' },
  { wirkstoff: 'ASS (allein)', vorher: 'keine Karenz', nachher: 'keine Karenz' },
  { wirkstoff: 'Clopidogrel', vorher: '7 Tage', nachher: 'nach Katheterentfernung' },
] as const
