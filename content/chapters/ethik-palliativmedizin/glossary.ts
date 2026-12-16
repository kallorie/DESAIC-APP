import type { GlossaryEntry } from '../../glossary.ts'

const CHAPTER = 'ethik-palliativmedizin'

const entries: GlossaryEntry[] = [
  {
    term: 'Prinzipienethik',
    aliases: ['vier Prinzipien der Medizinethik', 'principlism'],
    chapter: CHAPTER,
    section: 'ethische-prinzipien-und-entscheidungsfindung',
    short: 'Ethikmodell nach Beauchamp und Childress mit den Prinzipien Autonomie, Nichtschaden, Fürsorge und Gerechtigkeit.',
  },
  {
    term: 'Medizinische Aussichtslosigkeit',
    aliases: ['futility', 'medical futility'],
    chapter: CHAPTER,
    section: 'ethische-prinzipien-und-entscheidungsfindung',
    short: 'Ein angestrebtes Therapieziel ist mit einer Maßnahme nicht erreichbar; immer auf ein bestimmtes Ziel bezogen.',
  },
  {
    term: 'Einwilligungsfähigkeit',
    aliases: ['Einwilligungsunfähigkeit'],
    chapter: CHAPTER,
    section: 'einwilligung-patientenverfügung-und-stellvertretung',
    short: 'Fähigkeit, Art, Bedeutung und Tragweite einer Maßnahme zu verstehen, abzuwägen und danach zu entscheiden.',
  },
  {
    term: 'Patientenverfügung',
    aliases: ['advance directive', 'Patientenverfügungen'],
    chapter: CHAPTER,
    section: 'einwilligung-patientenverfügung-und-stellvertretung',
    short: 'Schriftliche Festlegung eines einwilligungsfähigen Volljährigen über künftige medizinische Maßnahmen (§ 1827 BGB).',
  },
  {
    term: 'Vorsorgevollmacht',
    aliases: ['lasting power of attorney'],
    chapter: CHAPTER,
    section: 'einwilligung-patientenverfügung-und-stellvertretung',
    short: 'Vollmacht, mit der eine Person eine andere für den Fall der Einwilligungsunfähigkeit zur Vertretung bestimmt.',
  },
  {
    term: 'Mutmaßlicher Wille',
    aliases: ['mutmaßlichen Willen', 'presumed will'],
    chapter: CHAPTER,
    section: 'einwilligung-patientenverfügung-und-stellvertretung',
    short: 'Aus früheren Äußerungen, Überzeugungen und Wertvorstellungen ermittelter Wille eines einwilligungsunfähigen Patienten.',
  },
  {
    term: 'Notvertretungsrecht',
    aliases: ['Ehegattennotvertretungsrecht'],
    chapter: CHAPTER,
    section: 'einwilligung-patientenverfügung-und-stellvertretung',
    short: 'Befristetes Recht von Ehegatten nach § 1358 BGB, in Gesundheitsfragen zu entscheiden, wenn keine Vollmacht und kein Betreuer besteht.',
  },
  {
    term: 'Therapiezieländerung',
    aliases: ['Therapiebegrenzung', 'goals of care'],
    chapter: CHAPTER,
    section: 'therapiezieländerung-und-therapiebegrenzung',
    short: 'Wechsel des Behandlungsziels von Heilung oder Lebensverlängerung zu Linderung, mit Verzicht auf bestimmte Maßnahmen.',
  },
  {
    term: 'DNAR',
    aliases: ['DNACPR', 'do not attempt resuscitation', 'Verzicht auf Reanimation'],
    chapter: CHAPTER,
    section: 'reanimationsentscheidungen-und-dnar-im-operationssaal',
    short: 'Festlegung, bei Kreislaufstillstand keine Reanimation durchzuführen; betrifft keine anderen Behandlungen.',
  },
  {
    term: 'Palliativmedizin',
    aliases: ['palliative care', 'Palliativversorgung'],
    chapter: CHAPTER,
    section: 'grundsätze-der-palliativmedizin-und-symptomkontrolle',
    short: 'Ganzheitliche Behandlung von Patienten mit nicht heilbarer, fortschreitender Erkrankung mit dem Ziel der Lebensqualität.',
  },
  {
    term: 'Total Pain',
    chapter: CHAPTER,
    section: 'grundsätze-der-palliativmedizin-und-symptomkontrolle',
    short: 'Konzept von Cicely Saunders: Leiden aus körperlichen, psychischen, sozialen und spirituellen Anteilen.',
  },
  {
    term: 'Rasselatmung',
    aliases: ['death rattle', 'terminales Rasseln'],
    chapter: CHAPTER,
    section: 'sterbephase-palliative-sedierung-und-gespräche',
    short: 'Geräuschvolle Atmung Sterbender durch Sekret in Rachen und Trachea, das nicht mehr abgehustet wird.',
  },
  {
    term: 'Palliative Sedierung',
    aliases: ['palliative sedation'],
    chapter: CHAPTER,
    section: 'sterbephase-palliative-sedierung-und-gespräche',
    short: 'Überwachter Einsatz sedierender Medikamente zur Linderung sonst nicht behandelbarer Symptome am Lebensende.',
  },
  {
    term: 'SPIKES',
    aliases: ['SPIKES-Schema'],
    chapter: CHAPTER,
    section: 'sterbephase-palliative-sedierung-und-gespräche',
    short: 'Gesprächsschema zum Überbringen schlechter Nachrichten: Setting, Perception, Invitation, Knowledge, Emotions, Strategy and Summary.',
  },
]

export default entries
