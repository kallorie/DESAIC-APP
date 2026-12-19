import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'hzv-normwerte',
    front: 'Herzzeitvolumen, Herzindex, Schlagvolumen, EF: Normwerte?',
    back: 'HZV = SV · HF ≈ 70 ml · 70/min ≈ 5 l/min\nHerzindex 2,5–4,2 l/min/m²\nEDV ≈ 120 ml, ESV ≈ 50 ml, SV ≈ 70 ml\nEF = SV/EDV, normal über 55 %',
  },
  {
    id: 'phasen',
    front: 'Vier Phasen des Herzzyklus?',
    back: 'Füllung (Mitralklappe offen), isovolumetrische Kontraktion (beide Klappen zu, dp/dt max), Austreibung (Aortenklappe offen), isovolumetrische Relaxation.\nIn der PV-Schleife sind das die vier Seiten.',
  },
  {
    id: 'espvr',
    front: 'Welches Maß der Kontraktilität ist lastunabhängig?',
    back: 'Die Steigung der endsystolischen Druck-Volumen-Beziehung (ESPVR), also Ees bzw. die maximale Elastance.\nEF und dp/dt max hängen beide von Vor- und Nachlast ab.',
  },
  {
    id: 'frank-starling',
    front: 'Frank-Starling-Mechanismus: Prinzip und Besonderheit?',
    back: 'Mehr enddiastolische Füllung dehnt die Sarkomere Richtung optimaler Filamentüberlappung und erhöht die Calciumempfindlichkeit, das Schlagvolumen steigt.\nRein intrinsisch: funktioniert auch am denervierten, transplantierten Herzen, und hält die Auswurfleistung beider Ventrikel gleich.',
  },
  {
    id: 'laplace',
    front: 'Laplace-Gesetz am Ventrikel und seine Folgen?',
    back: 'T = P · r / (2 · h)\nDilatation erhöht die Wandspannung und den O₂-Verbrauch; konzentrische Hypertrophie senkt sie über größeres h.\nDeshalb entlastet jede Senkung von Druck und Radius das Myokard doppelt.',
  },
  {
    id: 'svr',
    front: 'Formel und Normwerte für den systemischen Gefäßwiderstand?',
    back: 'SVR = (MAP − ZVD) · 80 / HZV, normal 800–1200 dyn·s·cm⁻⁵\nPVR = (MPAP − PCWP) · 80 / HZV, normal 50–150\nMAP ≈ diastolisch + 1/3 der Amplitude',
  },
  {
    id: 'poiseuille',
    front: 'Warum sitzt der Widerstand in den Arteriolen?',
    back: 'Hagen-Poiseuille: Widerstand ist proportional zu Länge und Viskosität und umgekehrt proportional zur 4. Potenz des Radius.\nHalbierter Radius bedeutet 16-fachen Widerstand.\nGleiche Logik beim Zugang: kurz und dick schlägt lang und dünn.',
  },
  {
    id: 'windkessel',
    front: 'Windkesselfunktion und ihr Verlust im Alter?',
    back: 'Die elastische Aorta puffert den pulsatilen Auswurf zu kontinuierlichem Fluss.\nVersteift sie, steigt der systolische Druck, fällt der diastolische, die Amplitude wächst: isolierte systolische Hypertonie, zugleich schlechtere Koronarperfusion.',
  },
  {
    id: 'venoeser-rueckstrom',
    front: 'Was bestimmt den venösen Rückstrom?',
    back: 'Der Gradient zwischen mittlerem systemischem Füllungsdruck und rechtsatrialem Druck.\nEtwa 70 % des Blutvolumens liegen venös. Rückstrom bremsen: Überdruckbeatmung, PEEP, Pneumoperitoneum, Spannungspneumothorax, Tamponade.',
  },
  {
    id: 'cpp',
    front: 'Koronarperfusionsdruck des linken Ventrikels?',
    back: 'CPP = diastolischer Aortendruck − LVEDP\nDer linke Ventrikel wird fast nur in der Diastole perfundiert, der rechte in Systole und Diastole.\nAm gefährdetsten ist das Subendokard.',
  },
  {
    id: 'o2-bilanz-herz',
    front: 'Determinanten der myokardialen Sauerstoffbilanz?',
    back: 'Angebot: diastolischer Druck, Diastolendauer (Frequenz), LVEDP, Koronaranatomie, O₂-Gehalt.\nVerbrauch: Frequenz, Wandspannung (Vor- und Nachlast, Wanddicke), Kontraktilität.\nDie Frequenz steht auf beiden Seiten und ist die wichtigste Stellgröße.',
  },
  {
    id: 'koronarreserve',
    front: 'Sauerstoffextraktion und Reserve des Koronarkreislaufs?',
    back: 'Extraktion schon in Ruhe etwa 70 %, kaum steigerbar.\nMehrbedarf wird fast nur über Vasodilatation und mehr Fluss gedeckt; Koronarreserve etwa das 5- bis 6-fache.\nRuhedurchblutung etwa 5 % des HZV, unter Belastung bis 20 %.',
  },
  {
    id: 'koronaranatomie',
    front: 'Koronarversorgung: welches Gefäß versorgt was?',
    back: 'RIVA/LAD: Vorderwand und zwei Drittel des Septums.\nRCX: Lateralwand.\nRCA: rechter Vorhof und Ventrikel, hinteres Septumdrittel, bei etwa 85 % (Rechtsversorgungstyp) auch die Hinterwand.\nSinusknoten meist RCA, AV-Knoten in 85–90 % RCA.',
  },
  {
    id: 'reflexe',
    front: 'Kardiale Reflexe im OP?',
    back: 'Barorezeptoren: Gegenregulation von Frequenz und Tonus, in Narkose gedämpft.\nBainbridge: Vorhofdehnung erhöht die Frequenz.\nBezold-Jarisch: leerer Ventrikel führt zu Bradykardie und Vasodilatation (Spinalanästhesie).\nOkulokardial: Augenmuskelzug macht Bradykardie.\nCushing: hoher ICP macht Hypertonie und Bradykardie.',
  },
  {
    id: 'schrittmacher',
    front: 'Eigenfrequenzen der Schrittmacherzentren?',
    back: 'Sinusknoten intrinsisch 90–100/min, durch Vagustonus in Ruhe etwa 70/min.\nAV-Knoten 40–60/min.\nVentrikel 20–40/min.',
  },
  {
    id: 'vorhofflimmern',
    front: 'Warum ist Vorhofflimmern beim steifen Ventrikel so schlecht?',
    back: 'Der Vorhofbeitrag zur Füllung von normal 20–30 % ist bei Hypertrophie oder diastolischer Dysfunktion deutlich größer.\nZusammen mit der kurzen Diastole bei hoher Frequenz bricht das Schlagvolumen ein, etwa bei Aortenstenose.',
  },
  {
    id: 'hypotonie-raster',
    front: 'Raster bei Blutdruckabfall in Narkose?',
    back: 'Vorlast (Blutung, PEEP, Lagerung, Tamponade, Embolie), Nachlast (Anaphylaxie, Sepsis, Regionalanästhesie, Anästhetika), Kontraktilität (Ischämie, Kardiomyopathie, LA-Intoxikation), Frequenz und Rhythmus.\nDie Echokardiographie beantwortet alle vier Fragen.',
  },
  {
    id: 'kontraktilitaet-modulatoren',
    front: 'Was steigert, was senkt die Kontraktilität?',
    back: 'Steigert: Sympathikus und Katecholamine (β₁, mehr intrazelluläres Ca²⁺), höhere Frequenz (Bowditch), Calcium.\nSenkt: Azidose, Hypoxie, Hypothermie, Hypokalzämie, die meisten Anästhetika, Betablocker, Ischämie.',
  },
  {
    id: 'pmsf',
    front: 'Mittlerer systemischer Füllungsdruck?',
    back: 'Druck im Gefäßsystem ohne Fluss, beim Menschen etwa 8–12 mmHg (unter Noradrenalin 14–15).\nEntsteht nur aus dem gespannten Volumen: etwa 15 % des Blutvolumens; 85 % sind ungespannt.\nVenöser Rückstrom = (P_msf − RAP) / R_venös.',
  },
  {
    id: 'arbeitspunkt',
    front: 'Wie verschieben sich Fluss und rechtsatrialer Druck?',
    back: 'Volumen oder Venokonstriktion: beides steigt.\nInotropikum: Fluss steigt, RAP fällt.\nKontraktilitätsverlust: Fluss fällt, RAP steigt.\nÜberdruckbeatmung: Fluss fällt, RAP steigt.\nVenodilatation: beides fällt.',
  },
  {
    id: 'vasopressor-reservoir',
    front: 'Warum wirkt ein Vasopressor auf den venösen Rückstrom?',
    back: 'Venokonstriktion verschiebt ungespanntes in gespanntes Volumen und hebt den mittleren systemischen Füllungsdruck.\nDas wirkt wie eine Volumengabe aus dem eigenen Reservoir — zusätzlich zur Erhöhung des arteriellen Widerstands.',
  },
  { id: 'an-koronar-gebiete', front: 'Koronargefäß und EKG-Ableitungen?', back: 'RIVA: V1–V4\nRCX: I, aVL, V5–V6\nRCA: II, III, aVF, rechtsventrikulär V4R' },
  { id: 'an-versorgungstyp', front: 'Wonach richtet sich der koronare Versorgungstyp?', back: 'Nach dem Ursprung des R. interventricularis posterior; Rechtsversorgung bei etwa 80 %.' },
  { id: 'an-knoten', front: 'Blutversorgung von Sinus- und AV-Knoten?', back: 'Sinusknoten: RCA bei etwa 60 %\nAV-Knoten: dominante Arterie, meist RCA (etwa 85 %)' },
  {
    id: 'kreis-starling-revidiert',
    front: 'Revidierte Starling-Gleichung?',
    back: 'Jv = Kf · [(Pc − Pi) − σ(πc − πg)]\nDer onkotische Gegendruck entsteht gegen den subglykokalyxen Spalt, nicht gegen das Interstitium.\nFolge: Filtration auf ganzer Kapillarlänge, Rückweg über die Lymphe (etwa 8 l/Tag).\nPc ist die wirksamste Stellschraube und hängt mehr vom venösen als vom arteriellen Druck ab.',
  },
  {
    id: 'kreis-no-absorption',
    front: 'Wo resorbiert die Kapillare dauerhaft zurück?',
    back: 'Nur in den peritubulären Kapillaren der Niere und in den Darmzotten.\nÜberall sonst gilt das No-Absorption-Prinzip: im stationären Zustand nur Filtration.',
  },
  {
    id: 'kreis-glykokalyx-abbau',
    front: 'Was baut die Glykokalyx ab?',
    back: 'Ischämie und Reperfusion · Entzündung und Sepsis · Hyperglykämie · atriales natriuretisches Peptid bei Hypervolämie · chirurgisches Trauma.\nFolge: σ fällt, Albumin tritt über, das Ödem verstärkt sich selbst.',
  },
  {
    id: 'kreis-pulmonal-normalwerte',
    front: 'Normalwerte des Lungenkreislaufs?',
    back: 'Systolisch 25, diastolisch 10, Mitteldruck etwa 15 mmHg · Wedge-Druck 6–12 mmHg · PVR unter 2 Wood-Einheiten.\nPulmonale Hypertonie ab mPAP über 20 mmHg; präkapillär bei PAWP bis 15 mmHg.',
  },
  {
    id: 'kreis-pvr-u-form',
    front: 'Warum verläuft der pulmonale Widerstand U-förmig?',
    back: 'Alveoläre Gefäße (Septumkapillaren) werden bei großem Volumen gedehnt und komprimiert – Widerstand steigt.\nExtraalveoläre Gefäße werden durch radialen Zug offen gehalten – Widerstand fällt mit dem Volumen.\nMinimum nahe der FRC; Atelektase UND Überblähung erhöhen ihn.',
  },
  {
    id: 'kreis-rekrutierung-distension',
    front: 'Warum steigt der Pulmonalisdruck bei Belastung kaum?',
    back: 'Rekrutierung: zuvor verschlossene Kapillaren werden eröffnet.\nDistension: durchströmte Gefäße weiten sich.\nDeshalb kann das Herzzeitvolumen verdreifacht werden, ohne dass der Druck nennenswert zunimmt.',
  },
  {
    id: 'kreis-rv-bauweise',
    front: 'Warum verträgt der rechte Ventrikel Druck schlecht?',
    back: 'Dünne Wand, halbmondförmige Geometrie, Wandspannung etwa ein Sechstel der linken, Arbeit etwa ein Viertel.\nVolumenbelastung wird gut toleriert, akute Nachlasterhöhung (Lungenembolie, hoher PEEP, Protamin) kann ihn in Minuten zum Versagen bringen.\nChronische Drucklast wird über Jahre durch Hypertrophie kompensiert.',
  },
  {
    id: 'kreis-rv-spirale',
    front: 'Spirale des akuten Rechtsherzversagens?',
    back: 'Nachlast ↑ → Dilatation → Septumverschiebung nach links, linksventrikuläre Füllung ↓ → Mitteldruck ↓ → rechtskoronare Perfusion ↓ → Kontraktilität ↓ → weitere Dilatation.\nNormalerweise wird der rechte Ventrikel systolisch und diastolisch durchblutet; bei hohem Wanddruck entfällt die systolische Perfusion.',
  },
  {
    id: 'kreis-rv-therapie',
    front: 'Therapie des akuten Rechtsherzversagens?',
    back: 'Nachlast senken: Oxygenierung, Normokapnie, PEEP prüfen, Azidose ausgleichen.\nPerfusionsdruck mit Noradrenalin halten.\nMit Volumen äußerst zurückhaltend sein; bei Pumpversagen Dobutamin oder Milrinon, inhalatives NO oder Iloprost.',
  },
  {
    id: 'kreis-pulsus-paradoxus',
    front: 'Pulsus paradoxus: Mechanismus?',
    back: 'Inspiratorischer Abfall des systolischen Drucks über 10 mmHg.\nBei Tamponade oder Konstriktion kann sich der rechte Ventrikel nur auf Kosten des linken weiten.\nKein Paradoxon, sondern die Übertreibung eines normalen Vorgangs.',
  },
  {
    id: 'kreis-ppv-voraussetzungen',
    front: 'Voraussetzungen der Pulsdruckvariation?',
    back: 'Kontrollierte Beatmung mit ausreichendem Tidalvolumen · Sinusrhythmus · geschlossener Thorax · kein stark erhöhter intraabdomineller Druck.\nÜber etwa 12 % spricht für Volumenreagibilität.\nUnter Beatmung senkt die Inspiration den venösen Rückstrom – umgekehrt zur Spontanatmung.',
  },
]

export default cards
