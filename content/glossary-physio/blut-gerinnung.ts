import type { GlossaryEntry } from '../glossary.ts'

const CHAPTER = 'blut-gerinnung'

const S1 = 'zusammensetzung-des-blutes-und-seine-fließeigenschaften'
const S2 = 'erythropoese-eisenstoffwechsel-und-die-anämie'
const S3 = 'primäre-hämostase'
const S4 = 'zellbasiertes-modell-der-plasmatischen-gerinnung'
const S5 = 'globaltests-und-ihre-aussagekraft'
const S6 = 'fibrinolyse-und-ihre-hemmung'
const S7 = 'viskoelastische-diagnostik-am-behandlungsort'
const S8 = 'störungen-der-hämostase'
const S9 = 'blutgruppen-transfusion-und-transfusionsreaktionen'
const S10 = 'perioperative-anaphylaxie'

export const entries: GlossaryEntry[] = [
  {
    term: 'Hämatokrit',
    aliases: ['Hkt'],
    chapter: CHAPTER,
    section: S1,
    short: 'Volumenanteil der Erythrozyten am Vollblut; beim Mann 0,41 bis 0,50, bei der Frau 0,36 bis 0,45. Faustregel: Hkt ≈ 3 × Hb in g/dl.',
  },
  {
    term: 'Viskosität des Blutes',
    aliases: ['Blutviskosität'],
    chapter: CHAPTER,
    section: S1,
    short: 'Zähigkeit des Blutes, bei einem Hämatokrit von 0,45 etwa dreimal so hoch wie die des Plasmas. Sie steigt überproportional mit dem Hämatokrit und geht linear in den Strömungswiderstand ein.',
  },
  {
    term: 'Fåhraeus-Lindqvist-Effekt',
    chapter: CHAPTER,
    section: S1,
    short: 'Abfall der scheinbaren Viskosität in Gefäßen unter etwa 300 µm, weil die Erythrozyten axial wandern und eine zellarme Randschicht als Gleitschicht hinterlassen.',
  },
  {
    term: 'Normovoläme Hämodilution',
    aliases: ['Hämodilution'],
    chapter: CHAPTER,
    section: S1,
    short: 'Senkung des Hämatokrits bei erhaltenem Volumen. Zwischen 0,30 und 0,45 bleibt das Sauerstoffangebot nahezu unverändert, weil Viskosität und Widerstand fallen und das Herzzeitvolumen steigt.',
  },
  {
    term: 'Hepcidin',
    chapter: CHAPTER,
    section: S2,
    short: 'Peptid der Leber, das den Eisenexporter Ferroportin blockiert. Bei Entzündung erhöht, dadurch funktionelle Eisenverwertungsstörung trotz gefüllter Speicher.',
  },
  {
    term: 'Ferritin',
    chapter: CHAPTER,
    section: S2,
    short: 'Speicherform des Eisens und Maß der Eisenreserve; unter 30 µg/l beweist einen Mangel. Als Akutphaseprotein bei Entzündung unbrauchbar, dann entscheidet die Transferrinsättigung.',
  },
  {
    term: 'Transferrinsättigung',
    aliases: ['TSAT'],
    chapter: CHAPTER,
    section: S2,
    short: 'Anteil des mit Eisen beladenen Transferrins; unter 20 % spricht für einen absoluten oder funktionellen Eisenmangel, auch bei normalem Ferritin.',
  },
  {
    term: 'Anämie der chronischen Erkrankung',
    chapter: CHAPTER,
    section: S2,
    short: 'Normozytäre Anämie bei Entzündung oder Tumor mit normalem bis hohem Ferritin und niedriger Transferrinsättigung; Ursache ist die Hepcidin-vermittelte Eisensperre.',
  },
  {
    term: 'Von-Willebrand-Faktor',
    aliases: ['vWF'],
    chapter: CHAPTER,
    section: S3,
    short: 'Multimeres Protein, das die Thrombozytenadhäsion an Kollagen über GPIb vermittelt und zugleich den Faktor VIII im Plasma trägt.',
  },
  {
    term: 'GPIIb/IIIa',
    aliases: ['Glykoprotein IIb/IIIa'],
    chapter: CHAPTER,
    section: S3,
    short: 'Rezeptor des aktivierten Thrombozyten, der Fibrinogen bindet und damit zwei Thrombozyten verbindet; der letzte gemeinsame Schritt der Aggregation.',
  },
  {
    term: 'Thromboxan A₂',
    chapter: CHAPTER,
    section: S3,
    short: 'Aus Arachidonsäure über die Cyclooxygenase 1 gebildeter Mediator, der weitere Thrombozyten rekrutiert und das Gefäß verengt. Angriffspunkt der Acetylsalicylsäure.',
  },
  {
    term: 'Zellbasiertes Modell der Hämostase',
    aliases: ['zellbasiertes Modell'],
    chapter: CHAPTER,
    section: S4,
    short: 'Beschreibung der Gerinnung in drei Phasen auf Zelloberflächen: Initiation an der Zelle mit Gewebefaktor, Amplifikation am Thrombozyten, Propagation auf dessen Oberfläche mit der Thrombinexplosion.',
  },
  {
    term: 'Gewebefaktor',
    aliases: ['Tissue Factor'],
    chapter: CHAPTER,
    section: S4,
    short: 'Membranprotein auf Zellen außerhalb des Gefäßes, das mit Faktor VIIa den Startkomplex der Gerinnung bildet und sowohl Faktor X als auch Faktor IX aktiviert.',
  },
  {
    term: 'Tenase',
    chapter: CHAPTER,
    section: S4,
    short: 'Enzymkomplex aus Faktor IXa, VIIIa, Kalzium und Phospholipid auf der Thrombozytenoberfläche, der Faktor X aktiviert.',
  },
  {
    term: 'Prothrombinase',
    chapter: CHAPTER,
    section: S4,
    short: 'Enzymkomplex aus Faktor Xa, Va, Kalzium und Phospholipid, der Prothrombin zu Thrombin spaltet und den Umsatz um etwa fünf Größenordnungen steigert.',
  },
  {
    term: 'Faktor XIII',
    aliases: ['Fibrinstabilisierender Faktor'],
    chapter: CHAPTER,
    section: S4,
    short: 'Transglutaminase, die das Fibrinnetz kovalent quervernetzt und lysestabil macht. Von keinem Globaltest erfasst; ein Mangel zeigt sich als Nachblutung nach ein bis zwei Tagen.',
  },
  {
    term: 'Tissue-Factor-Pathway-Inhibitor',
    aliases: ['TFPI'],
    chapter: CHAPTER,
    section: S4,
    short: 'Endothelialer Hemmstoff, der den Komplex aus Gewebefaktor, Faktor VIIa und Xa abschaltet und damit die Initiationsphase begrenzt.',
  },
  {
    term: 'Prothrombinzeit',
    aliases: ['Quick-Wert', 'INR'],
    chapter: CHAPTER,
    section: S5,
    short: 'Mit Gewebefaktor gestarteter Globaltest; erfasst die Faktoren VII, X, V, II und Fibrinogen. Die INR standardisiert ihn über den ISI des Reagenzes und ist nur für Vitamin-K-Antagonisten validiert.',
  },
  {
    term: 'Aktivierte partielle Thromboplastinzeit',
    aliases: ['aPTT'],
    chapter: CHAPTER,
    section: S5,
    short: 'Über Kontaktaktivierung gestarteter Globaltest; erfasst die Faktoren XII, XI, IX und VIII sowie die gemeinsame Endstrecke. Normbereich 26 bis 36 s.',
  },
  {
    term: 'Thrombinzeit',
    aliases: ['TZ'],
    chapter: CHAPTER,
    section: S5,
    short: 'Misst die Umwandlung von Fibrinogen zu Fibrin nach Zugabe von Thrombin; verlängert bei Heparin, Fibrinogenmangel und direkten Thrombininhibitoren.',
  },
  {
    term: 'Prothrombinkomplexkonzentrat',
    aliases: ['PPSB'],
    chapter: CHAPTER,
    section: S5,
    short: 'Konzentrat der Faktoren II, VII, IX und X mit Protein C und S; hebt einen Vitamin-K-Antagonisten innerhalb von Minuten auf und braucht ein Zehntel des Volumens von Plasma.',
  },
  {
    term: 'Hyperfibrinolyse',
    chapter: CHAPTER,
    section: S6,
    short: 'Überschießende Auflösung des Gerinnsels bei massiver Freisetzung von Gewebeplasminogenaktivator und verbrauchtem α₂-Antiplasmin; viskoelastisch an einer Lyse über 15 % erkennbar.',
  },
  {
    term: 'Tranexamsäure',
    aliases: ['TXA'],
    chapter: CHAPTER,
    section: S6,
    short: 'Lysinanalogon, das die Lysinbindungsstellen des Plasminogens besetzt und damit dessen Anlagerung an das Fibrin verhindert. 1 g über zehn Minuten, beim Trauma innerhalb von drei Stunden.',
  },
  {
    term: 'α₂-Antiplasmin',
    chapter: CHAPTER,
    section: S6,
    short: 'Schnellster Hemmstoff des Plasmas, der freies Plasmin in Sekundenbruchteilen abfängt und die Fibrinolyse damit auf das Gerinnsel begrenzt.',
  },
  {
    term: 'Gerinnselfestigkeit',
    aliases: ['MCF', 'maximum clot firmness'],
    chapter: CHAPTER,
    section: S7,
    short: 'Größte Amplitude der viskoelastischen Kurve; Maß für die mechanische Belastbarkeit des Gerinnsels aus Fibrin und Thrombozyten.',
  },
  {
    term: 'Gerinnungszeit im viskoelastischen Test',
    aliases: ['CT', 'clotting time'],
    chapter: CHAPTER,
    section: S7,
    short: 'Zeit bis zum Erreichen einer Amplitude von 2 mm; verlängert bei Faktorenmangel oder Heparinwirkung.',
  },
  {
    term: 'FIBTEM',
    chapter: CHAPTER,
    section: S7,
    short: 'Testansatz mit Cytochalasin D, das die Thrombozyten ausschaltet. Die verbleibende Festigkeit beruht allein auf dem Fibrinnetz; unter 9 mm entspricht sie einem Fibrinogen unter 1,5 g/l.',
  },
  {
    term: 'EXTEM',
    chapter: CHAPTER,
    section: S7,
    short: 'Mit Gewebefaktor gestarteter viskoelastischer Testansatz; entspricht dem extrinsischen Weg. Die Differenz zu FIBTEM steht für den Beitrag der Thrombozyten.',
  },
  {
    term: 'Verdünnungskoagulopathie',
    chapter: CHAPTER,
    section: S8,
    short: 'Gerinnungsstörung durch Ersatz des Blutverlustes mit Produkten ohne Gerinnungsfaktoren. Fibrinogen fällt zuerst unter den kritischen Wert von 1,5 g/l.',
  },
  {
    term: 'Letale Trias der Blutung',
    chapter: CHAPTER,
    section: S8,
    short: 'Azidose, Hypothermie und Hypokalzämie. Jedes Grad unter 37 °C senkt die Enzymaktivität um etwa zehn Prozent, ein pH unter 7,2 halbiert die Thrombinbildung.',
  },
  {
    term: 'Von-Willebrand-Syndrom',
    chapter: CHAPTER,
    section: S8,
    short: 'Häufigste angeborene Blutungsneigung mit etwa einem Prozent; Schleimhautblutungen bei normaler Thrombozytenzahl und verlängerter aPTT. Typ 1 spricht auf Desmopressin an, Typ 2B nicht.',
  },
  {
    term: 'Hämophilie A',
    chapter: CHAPTER,
    section: S8,
    short: 'X-chromosomal vererbter Mangel an Faktor VIII mit Gelenk- und Muskelblutungen; unter 1 % Restaktivität schwer, über 5 % mild. Vor Eingriffen wird auf 50 bis 100 % angehoben.',
  },
  {
    term: 'Isoagglutinine',
    chapter: CHAPTER,
    section: S9,
    short: 'Natürlich vorhandene IgM-Antikörper gegen die AB0-Antigene, die im ersten Lebensjahr durch Kontakt mit der Darmflora entstehen und Komplement binden.',
  },
  {
    term: 'Bedside-Test',
    aliases: ['AB0-Identitätstest'],
    chapter: CHAPTER,
    section: S9,
    short: 'Unmittelbar vor der Transfusion am Patienten durchgeführte Bestimmung der AB0-Gruppe; verhindert die Verwechslung, die der häufigste Grund einer tödlichen Transfusionsreaktion ist.',
  },
  {
    term: 'TRALI',
    aliases: ['transfusionsassoziierte akute Lungenschädigung'],
    chapter: CHAPTER,
    section: S9,
    short: 'Lungenödem innerhalb von sechs Stunden nach Transfusion durch Antikörper des Spenders gegen Leukozyten des Empfängers; Blutdruck eher niedrig, Diuretika wirkungslos.',
  },
  {
    term: 'TACO',
    aliases: ['transfusionsassoziierte Volumenüberladung'],
    chapter: CHAPTER,
    section: S9,
    short: 'Lungenödem durch Volumenüberladung nach Transfusion; Blutdruck hoch, zentralvenöser Druck erhöht, Diuretika wirksam. Heute die häufigste tödliche Transfusionsreaktion.',
  },
  {
    term: 'Patient Blood Management',
    aliases: ['PBM'],
    chapter: CHAPTER,
    section: S9,
    short: 'Konzept aus drei Säulen: Anämie erkennen und behandeln, Blutverlust vermindern, Anämietoleranz ausschöpfen.',
  },
  {
    term: 'Perioperative Anaphylaxie',
    chapter: CHAPTER,
    section: S10,
    short: 'Schwere Überempfindlichkeitsreaktion mit etwa einem Fall auf 10 000 Narkosen; häufigster Auslöser sind die Muskelrelaxanzien. Adrenalin ist das einzige kausale Medikament.',
  },
  {
    term: 'Tryptase',
    chapter: CHAPTER,
    section: S10,
    short: 'Mastzellprotease, deren Anstieg eine Mastzellaktivierung belegt. Verwertbar nur im Vergleich zum Basalwert: Schwelle 1,2 × Basalwert plus 2 µg/l.',
  },
  {
    term: 'Einteilung nach Ring und Messner',
    chapter: CHAPTER,
    section: S10,
    short: 'Vier Schweregrade der anaphylaktischen Reaktion: I Haut, II messbare Organbeteiligung, III bedrohliche Organbeteiligung, IV Kreislaufstillstand.',
  },
]
