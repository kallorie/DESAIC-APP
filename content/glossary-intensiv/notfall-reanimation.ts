import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel notfall-reanimation erklärt.
 * chapter ist stets 'notfall-reanimation', section die Id der erklärenden ##-Überschrift.
 */

const CHAPTER = 'notfall-reanimation'

export const entries: GlossaryEntry[] = [
  {
    term: 'Kreislaufstillstand',
    aliases: ['Herz-Kreislauf-Stillstand', 'cardiac arrest'],
    chapter: CHAPTER,
    section: 'rettungskette-und-überleben',
    short: 'Fehlen eines wirksamen Kreislaufs; erkennbar an fehlender Reaktion und fehlender oder nicht normaler Atmung.',
  },
  {
    term: 'Rettungskette',
    aliases: ['chain of survival'],
    chapter: CHAPTER,
    section: 'rettungskette-und-überleben',
    short: 'Abfolge aus Erkennen, Laienreanimation, früher Defibrillation, erweiterten Maßnahmen und Postreanimationsbehandlung.',
  },
  {
    term: 'Schnappatmung',
    aliases: ['agonale Atmung'],
    chapter: CHAPTER,
    section: 'rettungskette-und-überleben',
    short: 'Langsame, unregelmäßige Atembewegungen in den ersten Minuten des Kreislaufstillstands; kein Lebenszeichen.',
  },
  {
    term: 'AED',
    aliases: ['automatisierter externer Defibrillator'],
    chapter: CHAPTER,
    section: 'rettungskette-und-überleben',
    short: 'Gerät, das den Rhythmus selbst analysiert und Laien zur Schockabgabe anleitet.',
  },
  {
    term: 'Kompressionsanteil',
    aliases: ['chest compression fraction', 'CCF'],
    chapter: CHAPTER,
    section: 'basismaßnahmen-und-thoraxkompression',
    short: 'Anteil der Reanimationszeit mit laufender Thoraxkompression; Ziel über 80 %.',
  },
  {
    term: 'Mechanische Reanimationshilfe',
    aliases: ['mechanische Thoraxkompression'],
    chapter: CHAPTER,
    section: 'basismaßnahmen-und-thoraxkompression',
    short: 'Gerät zur automatischen Thoraxkompression; sinnvoll beim Transport oder als Brücke zur ECPR.',
  },
  {
    term: 'Kammerflimmern',
    aliases: ['VF', 'ventricular fibrillation'],
    chapter: CHAPTER,
    section: 'rhythmen-des-kreislaufstillstands',
    short: 'Ungeordnete Erregung des Ventrikelmyokards ohne Auswurf; defibrillierbar.',
  },
  {
    term: 'Pulslose ventrikuläre Tachykardie',
    aliases: ['pVT', 'pulslose VT'],
    chapter: CHAPTER,
    section: 'rhythmen-des-kreislaufstillstands',
    short: 'Regelmäßige Breitkomplextachykardie ohne ausreichenden Auswurf; defibrillierbar.',
  },
  {
    term: 'Asystolie',
    chapter: CHAPTER,
    section: 'rhythmen-des-kreislaufstillstands',
    short: 'Fehlen jeder Kammeraktivität; nicht defibrillierbar, schlechteste Prognose.',
  },
  {
    term: 'Pulslose elektrische Aktivität',
    aliases: ['PEA'],
    chapter: CHAPTER,
    section: 'rhythmen-des-kreislaufstillstands',
    short: 'Organisierte elektrische Aktivität ohne tastbaren Puls; oft durch eine reversible Ursache bedingt.',
  },
  {
    term: 'ALS',
    aliases: ['Advanced Life Support', 'erweiterte Reanimationsmaßnahmen'],
    chapter: CHAPTER,
    section: 'algorithmus-der-erweiterten-maßnahmen',
    short: 'Erweiterte Maßnahmen mit Defibrillation, Medikamenten, Atemwegssicherung und Ursachensuche in Zyklen von 2 min.',
  },
  {
    term: 'ROSC',
    aliases: ['return of spontaneous circulation', 'Rückkehr des Spontankreislaufs'],
    chapter: CHAPTER,
    section: 'algorithmus-der-erweiterten-maßnahmen',
    short: 'Wiedereinsetzen eines tastbaren Pulses mit messbarem Blutdruck nach Kreislaufstillstand.',
  },
  {
    term: 'Intraossärer Zugang',
    aliases: ['i. o.-Zugang'],
    chapter: CHAPTER,
    section: 'algorithmus-der-erweiterten-maßnahmen',
    short: 'Gefäßzugang über das Knochenmark, Alternative bei schwierigem venösem Zugang.',
  },
  {
    term: 'Vektorwechsel',
    aliases: ['anteroposteriore Defibrillation'],
    chapter: CHAPTER,
    section: 'defibrillation',
    short: 'Wechsel der Elektroden auf die anteroposteriore Lage bei refraktärem Kammerflimmern.',
  },
  {
    term: 'Refraktäres Kammerflimmern',
    aliases: ['schockrefraktäres Kammerflimmern'],
    chapter: CHAPTER,
    section: 'defibrillation',
    short: 'Kammerflimmern, das nach drei oder mehr Schocks fortbesteht.',
  },
  {
    term: 'Supraglottische Atemwegshilfe',
    aliases: ['SGA'],
    chapter: CHAPTER,
    section: 'atemweg-beatmung-und-kapnografie',
    short: 'Oberhalb der Glottis liegende Atemwegshilfe, etwa Larynxmaske oder Larynxtubus.',
  },
  {
    term: 'Reversible Ursachen',
    aliases: ['4 H und HITS', '4 H und 4 T'],
    chapter: CHAPTER,
    section: 'reversible-ursachen-und-besondere-situationen',
    short:
      'Behandelbare Auslöser des Kreislaufstillstands: Hypoxie, Hypovolämie, Elektrolytstörungen, Temperaturstörungen, Tamponade, Intoxikation, Thromboembolie, Spannungspneumothorax.',
  },
  {
    term: 'ECPR',
    aliases: ['extrakorporale Reanimation'],
    chapter: CHAPTER,
    section: 'reversible-ursachen-und-besondere-situationen',
    short: 'Reanimation mit veno-arterieller ECMO bei ausgewählten Patienten mit refraktärem Stillstand.',
  },
  {
    term: 'Notsectio',
    aliases: ['perimortale Sectio'],
    chapter: CHAPTER,
    section: 'reversible-ursachen-und-besondere-situationen',
    short: 'Entbindung während der Reanimation einer Schwangeren innerhalb von etwa 5 min zur Entlastung der mütterlichen Hämodynamik.',
  },
  {
    term: 'Synchronisierte Kardioversion',
    aliases: ['Kardioversion'],
    chapter: CHAPTER,
    section: 'peri-arrest-arrhythmien',
    short: 'Auf die R-Zacke synchronisierter Schock zur Beendigung einer Tachykardie mit Puls.',
  },
  {
    term: 'Transkutane Stimulation',
    aliases: ['externer Schrittmacher'],
    chapter: CHAPTER,
    section: 'peri-arrest-arrhythmien',
    short: 'Schrittmacherstimulation über Klebeelektroden als Brücke bei instabiler Bradykardie.',
  },
  {
    term: 'Postreanimationssyndrom',
    aliases: ['Post-cardiac-arrest-Syndrom'],
    chapter: CHAPTER,
    section: 'postreanimationsbehandlung',
    short: 'Hirnschädigung, myokardiale Dysfunktion, Ischämie-Reperfusions-Reaktion und fortbestehende Ursache nach ROSC.',
  },
  {
    term: 'Temperaturkontrolle',
    aliases: ['Fiebervermeidung', 'targeted temperature management'],
    chapter: CHAPTER,
    section: 'postreanimationsbehandlung',
    short: 'Aktive Vermeidung von Fieber nach Reanimation; Temperatur ≤ 37,5 °C für 36–72 h.',
  },
  {
    term: 'Neuronenspezifische Enolase',
    aliases: ['NSE'],
    chapter: CHAPTER,
    section: 'prognoseabschätzung',
    short: 'Serummarker neuronaler Schädigung; über 60 µg/l nach 48 h und/oder 72 h spricht für eine ungünstige Prognose.',
  },
  {
    term: 'SSEP',
    aliases: ['somatosensibel evozierte Potenziale', 'N20'],
    chapter: CHAPTER,
    section: 'prognoseabschätzung',
    short: 'Kortikale Antwort auf Medianusreiz; beidseits fehlende N20-Welle ab 24 h ist ein Prädiktor ungünstiger Prognose.',
  },
  {
    term: 'Status myoclonus',
    chapter: CHAPTER,
    section: 'prognoseabschätzung',
    short: 'Anhaltende generalisierte Myoklonien innerhalb von 72 h nach ROSC; Prädiktor ungünstiger Prognose.',
  },
  {
    term: 'Multimodale Prognoseabschätzung',
    aliases: ['Neuroprognose'],
    chapter: CHAPTER,
    section: 'prognoseabschätzung',
    short: 'Kombination aus Klinik, Elektrophysiologie, Biomarkern und Bildgebung frühestens 72 h nach ROSC.',
  },
]
