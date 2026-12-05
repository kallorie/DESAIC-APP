import type { GlossaryEntry } from '../../glossary.ts'

const C = 'herz-gefaesschirurgie'

const entries: GlossaryEntry[] = [
  {
    term: 'Extrakorporale Zirkulation',
    aliases: ['EKZ', 'kardiopulmonaler Bypass', 'cardiopulmonary bypass', 'Herz-Lungen-Maschine', 'HLM'],
    chapter: C,
    section: 'extrakorporale-zirkulation',
    short: 'Ersatz von Pump- und Gasaustauschfunktion während der Herzoperation durch Pumpe und Membranoxygenator.',
  },
  {
    term: 'Kardioplegie',
    aliases: ['Kardioplegielösung', 'cardioplegia'],
    chapter: C,
    section: 'extrakorporale-zirkulation',
    short: 'Kaliumreiche Lösung, die das Herz in der Diastole stillstellt und seinen Sauerstoffbedarf senkt.',
  },
  {
    term: 'Activated Clotting Time',
    aliases: ['ACT', 'activated clotting time'],
    chapter: C,
    section: 'antikoagulation-mit-heparin-und-protamin',
    short: 'Vollblutgerinnungszeit nach Kontaktaktivierung zur Steuerung hoher Heparindosen, Ziel vor EKZ über 480 s.',
  },
  {
    term: 'Heparinresistenz',
    aliases: ['heparin resistance'],
    chapter: C,
    section: 'antikoagulation-mit-heparin-und-protamin',
    short: 'Unzureichender ACT-Anstieg trotz hoher Heparindosis, meist durch Antithrombinmangel.',
  },
  {
    term: 'Protamin',
    aliases: ['Protaminsulfat', 'Protaminreaktion', 'protamine'],
    chapter: C,
    section: 'antikoagulation-mit-heparin-und-protamin',
    short: 'Basisches Protein, das Heparin bindet und neutralisiert; 1 mg je 100 IE.',
  },
  {
    term: 'Aortenstenose',
    aliases: ['aortic stenosis'],
    chapter: C,
    section: 'hämodynamische-ziele-bei-klappenvitien',
    short: 'Druckbelastendes Vitium; Ziele: niedrige Frequenz, Sinusrhythmus, hohe Vorlast und hoher SVR.',
  },
  {
    term: 'Mitralstenose',
    aliases: ['mitral stenosis'],
    chapter: C,
    section: 'hämodynamische-ziele-bei-klappenvitien',
    short: 'Füllungsbehinderung des linken Ventrikels; Tachykardie und PVR-Anstieg sind gefährlich.',
  },
  {
    term: 'Vasoplegie',
    aliases: ['vasoplegia', 'Vasoplegiesyndrom'],
    chapter: C,
    section: 'entwöhnung-von-der-herz-lungen-maschine',
    short: 'Ausgeprägte Vasodilatation mit niedrigem SVR bei erhaltener Pumpfunktion, häufig nach EKZ.',
  },
  {
    term: 'Intraaortale Ballonpumpe',
    aliases: ['IABP', 'intra-aortic balloon pump'],
    chapter: C,
    section: 'entwöhnung-von-der-herz-lungen-maschine',
    short: 'Diastolisch gefüllter Ballon in der Aorta descendens; steigert die Koronarperfusion und senkt die Nachlast.',
  },
  {
    term: 'Transösophageale Echokardiographie',
    aliases: ['TEE', 'transoesophageal echocardiography'],
    chapter: C,
    section: 'transösophageale-echokardiographie',
    short: 'Ultraschall des Herzens über den Ösophagus; intraoperativ zur Beurteilung von Füllung, Funktion, Klappen und Ischämie.',
  },
  {
    term: 'Spinaler Perfusionsdruck',
    aliases: ['spinal cord perfusion pressure', 'SCPP'],
    chapter: C,
    section: 'aortenchirurgie-und-rückenmarksprotektion',
    short: 'MAP minus Liquordruck (bzw. ZVD); Zielgröße der Rückenmarksprotektion.',
  },
  {
    term: 'Liquordrainage',
    aliases: ['Liquordrainagen', 'CSF drainage', 'cerebrospinal fluid drainage'],
    chapter: C,
    section: 'aortenchirurgie-und-rückenmarksprotektion',
    short: 'Lumbaler Katheter, über den Liquor abgelassen wird, um den spinalen Perfusionsdruck zu erhöhen.',
  },
  {
    term: 'Karotisendarteriektomie',
    aliases: ['Karotis-TEA', 'CEA', 'carotid endarterectomy'],
    chapter: C,
    section: 'karotischirurgie',
    short: 'Operative Ausschälung eines Karotisplaques zur Schlaganfallprävention.',
  },
  {
    term: 'Stumpfdruck',
    aliases: ['stump pressure'],
    chapter: C,
    section: 'karotischirurgie',
    short: 'Rückstaudruck in der abgeklemmten A. carotis interna als Maß des Kollateralflusses.',
  },
]

export default entries
