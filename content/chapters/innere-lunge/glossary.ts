import type { GlossaryEntry } from '../../glossary.ts'

const CHAPTER = 'innere-lunge'

const entries: GlossaryEntry[] = [
  {
    term: 'Intrinsischer PEEP',
    aliases: ['Auto-PEEP', 'intrinsic PEEP', 'PEEPi'],
    chapter: CHAPTER,
    section: 'chronisch-obstruktive-lungenerkrankung-copd',
    short: 'Endexspiratorischer Alveolardruck über dem eingestellten PEEP durch unvollständige Exspiration bei Obstruktion.',
  },
  {
    term: 'Dynamische Überblähung',
    aliases: ['dynamic hyperinflation', 'air trapping'],
    chapter: CHAPTER,
    section: 'asthma-bronchiale',
    short: 'Zunahme des endexspiratorischen Lungenvolumens, weil die Exspiration vor dem nächsten Atemzug nicht beendet ist.',
  },
  {
    term: 'GOLD-Einteilung',
    aliases: ['GOLD-Stadium', 'GOLD-Grad'],
    chapter: CHAPTER,
    section: 'chronisch-obstruktive-lungenerkrankung-copd',
    short: 'Schweregrad der Obstruktion bei COPD nach FEV₁ in Prozent des Solls: GOLD 1 bis 4.',
  },
  {
    term: 'Stille Lunge',
    aliases: ['silent chest'],
    chapter: CHAPTER,
    section: 'asthma-bronchiale',
    short: 'Fehlendes Atemgeräusch bei schwerster Obstruktion, weil kaum Luft fließt; Alarmzeichen.',
  },
  {
    term: 'Lungenfibrose',
    aliases: ['idiopathische Lungenfibrose', 'IPF', 'interstitielle Lungenerkrankung'],
    chapter: CHAPTER,
    section: 'restriktive-lungenerkrankungen',
    short: 'Restriktive Erkrankung des Lungengewebes mit verminderter Diffusionskapazität; Gefahr akuter Exazerbation nach Eingriffen.',
  },
  {
    term: 'Mukoviszidose',
    aliases: ['zystische Fibrose', 'cystic fibrosis', 'CFTR'],
    chapter: CHAPTER,
    section: 'mukoviszidose-und-bronchiektasen',
    short: 'Autosomal-rezessiver CFTR-Defekt mit zähem Sekret in Lunge, Pankreas, Leber und Darm.',
  },
  {
    term: 'Bronchiektasen',
    aliases: ['bronchiectasis'],
    chapter: CHAPTER,
    section: 'mukoviszidose-und-bronchiektasen',
    short: 'Irreversible Erweiterung der Bronchien mit Sekretstau und chronischen Infekten.',
  },
  {
    term: 'Raucherentwöhnung',
    aliases: ['Rauchstopp', 'smoking cessation'],
    chapter: CHAPTER,
    section: 'raucher-und-atemwegsinfekte',
    short: 'Nutzen für Wundheilung nach etwa 4 Wochen, für pulmonale Komplikationen nach etwa 8 Wochen; kurzfristiger Stopp nicht schädlich.',
  },
  {
    term: 'Postoperative pulmonale Komplikationen',
    aliases: ['PPC', 'postoperative pulmonary complications'],
    chapter: CHAPTER,
    section: 'prävention-postoperativer-pulmonaler-komplikationen',
    short: 'Atelektasen, Pneumonie, respiratorisches Versagen, Bronchospasmus, Aspiration nach Eingriffen.',
  },
]

export default entries
