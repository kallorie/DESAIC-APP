import type { GlossaryEntry } from '../glossary.ts'

const CHAPTER = 'physio-lebensphasen'

const S1 = 'herz-kreislauf-umstellung-in-der-schwangerschaft'
const S2 = 'aortokavale-kompression'
const S3 = 'atmung-in-der-schwangerschaft'
const S4 = 'anästhesiologische-konsequenzen-in-der-schwangerschaft'
const S5 = 'atemweg-und-atmung-beim-kind'
const S6 = 'kreislauf-und-vitalparameter-beim-kind'
const S7 = 'flüssigkeitshaushalt-und-pharmakologie-beim-kind'
const S8 = 'kardiovaskuläre-und-respiratorische-alterung'
const S9 = 'pharmakologie-im-alter'
const S10 = 'organveränderungen-und-perioperatives-risiko-im-alter'

export const entries: GlossaryEntry[] = [
  {
    term: 'Hyperzirkulation der Schwangerschaft',
    aliases: ['Schwangerschaftshyperzirkulation'],
    chapter: CHAPTER,
    section: S1,
    short: 'Umstellung mit erhöhtem Herzzeitvolumen und Blutvolumen und gesenktem Gefäßwiderstand; Reserve für den Geburtsblutverlust.',
  },
  {
    term: 'Dilutionsanämie',
    aliases: ['Verdünnungsanämie'],
    chapter: CHAPTER,
    section: S1,
    short: 'Hämoglobinabfall in der Schwangerschaft, weil das Plasmavolumen stärker steigt als die Erythrozytenmasse; keine echte Anämie.',
  },
  {
    term: 'Peripartale Autotransfusion',
    aliases: ['Uterine Autotransfusion'],
    chapter: CHAPTER,
    section: S1,
    short: 'Rückstrom von Blut aus dem kontrahierenden Uterus nach der Geburt; hebt das Herzzeitvolumen kurzzeitig weiter an.',
  },
  {
    term: 'Aortokavale Kompression',
    aliases: ['Vena-cava-Kompressionssyndrom'],
    chapter: CHAPTER,
    section: S2,
    short: 'Kompression von V. cava und Aorta durch den Uterus in Rückenlage ab ~20. SSW; senkt Rückstrom, HZV und uteroplazentare Perfusion.',
  },
  {
    term: 'Linksverlagerung des Uterus',
    aliases: ['Linksseitenlage (Schwangerschaft)'],
    chapter: CHAPTER,
    section: S2,
    short: 'Linksseitenlage oder Keil unter die rechte Hüfte (~15°); entlastet die großen Gefäße und stellt den venösen Rückstrom wieder her.',
  },
  {
    term: 'Uteroplazentare Durchblutung',
    aliases: ['Uteroplazentare Perfusion'],
    chapter: CHAPTER,
    section: S2,
    short: 'Druckpassive, nicht autoregulierte Perfusion; folgt dem maternalen Blutdruck, sodass jede Hypotonie den Fetus mindert.',
  },
  {
    term: 'Respiratorische Umstellung der Schwangerschaft',
    aliases: ['Schwangerschaftshyperventilation'],
    chapter: CHAPTER,
    section: S3,
    short: 'Minutenventilation +40–50 %, paCO₂ ~32 mmHg (kompensierte Alkalose), FRC −20 %, erhöhter Sauerstoffverbrauch.',
  },
  {
    term: 'Verkürzte Apnoetoleranz',
    aliases: ['Rasche peripartale Entsättigung'],
    chapter: CHAPTER,
    section: S3,
    short: 'Rasche Entsättigung in der Apnoe durch kleine FRC und hohen Verbrauch; macht die Präoxygenierung zwingend.',
  },
  {
    term: 'Plazentatransfer',
    aliases: ['Diaplazentarer Übertritt'],
    chapter: CHAPTER,
    section: S4,
    short: 'Übertritt von Medikamenten über die Plazenta nach Lipophilie und Größe; Anästhetika und Opioide passieren, Muskelrelaxanzien kaum.',
  },
  {
    term: 'Rapid Sequence Induction in der Schwangerschaft',
    aliases: ['Ileuseinleitung (Schwangerschaft)'],
    chapter: CHAPTER,
    section: S4,
    short: 'Standard der Allgemeinanästhesie ab dem zweiten Trimenon wegen des erhöhten Aspirationsrisikos.',
  },
  {
    term: 'Subglottische Enge',
    aliases: ['Ringknorpelenge'],
    chapter: CHAPTER,
    section: S5,
    short: 'Engste Stelle des Atemwegs beim jungen Kind am Ringknorpel; begründet Ödemgefahr und die kritische Tubusgröße.',
  },
  {
    term: 'Kindlicher Atemweg',
    aliases: ['Pädiatrischer Atemweg'],
    chapter: CHAPTER,
    section: S5,
    short: 'Großer Kopf und Zunge, hoher ventraler Larynx, lange U-förmige Epiglottis, subglottische Enge, kurze Trachea.',
  },
  {
    term: 'Frequenzabhängiges Herzzeitvolumen',
    aliases: ['Frequenzabhängiger Kreislauf des Neugeborenen'],
    chapter: CHAPTER,
    section: S6,
    short: 'Beim Neugeborenen wird das HZV fast nur über die Herzfrequenz geregelt; eine Bradykardie senkt es sofort.',
  },
  {
    term: 'Pädiatrisches Blutvolumen',
    aliases: ['Blutvolumen je Kilogramm'],
    chapter: CHAPTER,
    section: S6,
    short: 'Höher je Kilogramm (Neugeborenes ~85 ml/kg), absolut aber klein, sodass Verluste anteilig groß sind.',
  },
  {
    term: 'Körperwasseranteil',
    aliases: ['Gesamtkörperwasser-Fraktion'],
    chapter: CHAPTER,
    section: S7,
    short: 'Anteil des Wassers am Gewicht: Neugeborenes ~75 %, Erwachsener ~60 %, Betagter ~50 %; bestimmt das Verteilungsvolumen.',
  },
  {
    term: 'Pädiatrischer Flüssigkeitsbedarf',
    aliases: ['Erhaltungsbedarf beim Kind'],
    chapter: CHAPTER,
    section: S7,
    short: 'Hoher Erhaltungsbedarf je Kilogramm, abgeschätzt nach der 4-2-1-Regel: 4, dann 2, dann 1 ml/kg/h in Gewichtsstufen.',
  },
  {
    term: 'Organunreife des Neugeborenen',
    aliases: ['Unreife von Leber und Niere'],
    chapter: CHAPTER,
    section: S7,
    short: 'Biotransformation und glomeruläre Filtration erreichen erst im ersten Lebensjahr Erwachsenenwerte; verlängerte Wirkung.',
  },
  {
    term: 'Funktionelle Reserve',
    aliases: ['Organreserve'],
    chapter: CHAPTER,
    section: S8,
    short: 'Fähigkeit, auf Belastung zu reagieren; nimmt im Alter ab, während der Ruhewert lange normal bleibt.',
  },
  {
    term: 'Altersbedingte Gefäßsteifigkeit',
    aliases: ['Arterielle Steifigkeit im Alter'],
    chapter: CHAPTER,
    section: S8,
    short: 'Versteifung der Arterien mit steigendem systolischem Druck und labilem Blutdruck unter Narkose.',
  },
  {
    term: 'Altersabhängige MAC-Abnahme',
    aliases: ['MAC-Abfall im Alter'],
    chapter: CHAPTER,
    section: S9,
    short: 'Die MAC fällt um etwa 6 % je Lebensjahrzehnt; Beispiel für den allgemein geringeren Anästhetikabedarf.',
  },
  {
    term: 'Pharmakokinetik im Alter',
    aliases: ['Altersbedingte Pharmakokinetik'],
    chapter: CHAPTER,
    section: S9,
    short: 'Weniger Körperwasser, mehr Fett, geringere Eiweißbindung und verzögerte Elimination; Regel: weniger und langsamer dosieren.',
  },
  {
    term: 'Delirrisiko im Alter',
    aliases: ['Altersbedingtes Delirrisiko'],
    chapter: CHAPTER,
    section: S10,
    short: 'Erhöhte Anfälligkeit des alten ZNS für ein postoperatives Delir; lang wirksame Benzodiazepine und Anticholinergika werden gemieden.',
  },
  {
    term: 'Biologisches Alter',
    aliases: ['Funktionelles Alter'],
    chapter: CHAPTER,
    section: S10,
    short: 'Für die Risikoeinschätzung aussagekräftiger als das kalendarische Alter; richtet sich nach Funktion und Begleiterkrankungen.',
  },
  {
    term: 'Ductus arteriosus',
    aliases: ['Ductus arteriosus Botalli'],
    chapter: CHAPTER,
    section: 'fetaler-kreislauf-und-umstellung-nach-der-geburt',
    short: 'Fetale Verbindung zwischen Truncus pulmonalis und Aorta descendens; funktioneller Verschluss in 10–15 h, anatomisch nach 2–3 Wochen.',
  },
  {
    term: 'Ductus venosus',
    chapter: CHAPTER,
    section: 'fetaler-kreislauf-und-umstellung-nach-der-geburt',
    short: 'Fetaler Kurzschluss von der V. umbilicalis zur V. cava inferior unter Umgehung der Leber; wird zum Lig. venosum.',
  },
  {
    term: 'Persistierende pulmonale Hypertonie des Neugeborenen',
    aliases: ['PPHN'],
    chapter: CHAPTER,
    section: 'fetaler-kreislauf-und-umstellung-nach-der-geburt',
    short: 'Rückkehr zum fetalen Kreislauf durch hohen Lungengefäßwiderstand nach Hypoxie, Azidose oder Hypothermie, mit Rechts-links-Shunt und prä-/postduktaler Sättigungsdifferenz.',
  },
  {
    term: 'Fetales Hämoglobin',
    aliases: ['HbF'],
    chapter: CHAPTER,
    section: 'atmung-in-der-schwangerschaft',
    short: 'Hämoglobinform des Feten mit geringerer 2,3-BPG-Bindung und höherer Sauerstoffaffinität; Halbsättigungsdruck etwa 19 mmHg.',
  },
  {
    term: 'Doppelter Bohr-Effekt',
    aliases: ['double Bohr effect'],
    chapter: CHAPTER,
    section: 'atmung-in-der-schwangerschaft',
    short: 'Gleichzeitige Erleichterung der mütterlichen Sauerstoffabgabe und der fetalen Aufnahme durch den Kohlendioxidübertritt an der Plazenta.',
  },
  {
    term: 'Relative Säuglingsdosis',
    aliases: ['relative infant dose'],
    chapter: CHAPTER,
    section: 'plazentare-übertragung-und-pharmakokinetik-in-schwangerschaft-und-stillzeit',
    short: 'Anteil der gewichtsbezogenen mütterlichen Dosis, den das gestillte Kind über die Milch erhält; unter 10 % gilt als unbedenklich.',
  },
]
