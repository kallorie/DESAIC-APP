import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'blut-mtf-1',
    type: 'mtf',
    stem: 'Zur Rheologie des Blutes und zum Sauerstofftransport:',
    items: [
      {
        text: 'Die Viskosität des Blutes steigt mit dem Hämatokrit überproportional an.',
        correct: true,
        explanation:
          'Der Zusammenhang ist näherungsweise exponentiell: Bei einem Hämatokrit von 0,45 beträgt die relative Viskosität etwa das Dreifache des Plasmas, bei 0,65 ein Vielfaches davon.',
      },
      {
        text: 'Eine Senkung des Hämatokrits von 0,45 auf 0,30 halbiert das Sauerstoffangebot.',
        correct: false,
        explanation:
          'Das Angebot bleibt nahezu unverändert, weil die fallende Viskosität und das steigende Herzzeitvolumen den geringeren Gehalt ausgleichen. Darauf beruht die Toleranz der normovolämen Hämodilution.',
      },
      {
        text: 'Der Fåhraeus-Lindqvist-Effekt senkt die scheinbare Viskosität in Gefäßen unter 300 µm.',
        correct: true,
        explanation:
          'Die Erythrozyten wandern in die Gefäßmitte und hinterlassen eine zellarme Randschicht, die als Gleitschicht wirkt.',
      },
      {
        text: 'Der physikalisch gelöste Sauerstoff trägt bei einem normalen Partialdruck etwa zwei Milliliter je Deziliter bei.',
        correct: false,
        explanation:
          'Er trägt nur etwa 0,3 ml/dl bei. Erst unter hyperbaren Bedingungen erreicht der gelöste Anteil eine Größenordnung, die den Bedarf allein decken kann.',
      },
      {
        text: 'Nach einem akuten Blutverlust ist der Hämoglobinwert in den ersten Minuten ein zuverlässiges Maß des Verlustes.',
        correct: false,
        explanation:
          'Erythrozyten und Plasma gehen gemeinsam verloren, sodass die Konzentration zunächst unverändert bleibt. Der Wert fällt erst mit der Volumenverschiebung oder der Infusion.',
      },
    ],
  },
  {
    id: 'blut-mtf-2',
    type: 'mtf',
    stem: 'Zum zellbasierten Modell der Hämostase:',
    items: [
      {
        text: 'Der Komplex aus Gewebefaktor und Faktor VIIa aktiviert sowohl Faktor X als auch Faktor IX.',
        correct: true,
        explanation:
          'Diese doppelte Aktivierung verbindet die beiden Wege des alten Kaskadenschemas und erklärt, warum sie im Körper nicht getrennt ablaufen.',
      },
      {
        text: 'Der größte Teil des Thrombins entsteht in der Initiationsphase.',
        correct: false,
        explanation:
          'Die Initiation liefert nur etwa fünf Prozent. Die Thrombinexplosion folgt in der Propagationsphase auf der Oberfläche des aktivierten Thrombozyten.',
      },
      {
        text: 'Tenase und Prothrombinase benötigen Kalzium und eine Phospholipidoberfläche.',
        correct: true,
        explanation:
          'Beide Komplexe lagern sich über Kalziumbrücken an das nach außen gekehrte Phosphatidylserin an; das steigert den Umsatz um etwa fünf Größenordnungen.',
      },
      {
        text: 'Ein Mangel an Faktor XII führt zu einer schweren Blutungsneigung.',
        correct: false,
        explanation:
          'Die Kontaktaktivierung spielt im Körper keine Rolle. Faktor-XII-Mangel verlängert die aPTT erheblich, ohne zu bluten.',
      },
      {
        text: 'Faktor XIII wird von Quick und aPTT nicht erfasst.',
        correct: true,
        explanation:
          'Beide Tests enden mit der Fibrinbildung. Die Quervernetzung durch Faktor XIII liegt danach, sodass ein Mangel bei normalen Globaltests Nachblutungen verursacht.',
      },
    ],
  },
  {
    id: 'blut-mtf-3',
    type: 'mtf',
    stem: 'Zu den Globaltests der Gerinnung:',
    items: [
      {
        text: 'Die Prothrombinzeit erfasst Faktor VIII.',
        correct: false,
        explanation:
          'Faktor VIII gehört zum intrinsischen Weg und wird von der aPTT erfasst. Die Prothrombinzeit misst VII, X, V, II und Fibrinogen.',
      },
      {
        text: 'Von den Vitamin-K-abhängigen Faktoren fällt Faktor VII zuerst ab.',
        correct: true,
        explanation:
          'Mit etwa fünf Stunden hat er die kürzeste Halbwertszeit. Deshalb steigt die INR früh an, obwohl Prothrombin mit sechzig Stunden noch weitgehend vorhanden ist.',
      },
      {
        text: 'Die INR ist auch bei Lebersynthesestörung ein validiertes Maß des Blutungsrisikos.',
        correct: false,
        explanation:
          'Sie ist nur für Vitamin-K-Antagonisten validiert. Bei Leberschaden fallen Faktoren und Inhibitoren gemeinsam ab, sodass die INR die Gerinnungsfähigkeit nicht abbildet.',
      },
      {
        text: 'Bei massiver Blutung erreicht Fibrinogen vor Quick und aPTT den kritischen Bereich.',
        correct: true,
        explanation:
          'Der Ausgangsspiegel von 2 bis 4 g/l ist im Verhältnis zum Bedarf am niedrigsten; nach etwa 1,5 verlorenen Blutvolumina liegt Fibrinogen unter 1,0 g/l.',
      },
      {
        text: 'Gefrorenes Frischplasma normalisiert eine INR von 2,0 bereits mit zwei Einheiten.',
        correct: false,
        explanation:
          'Plasma enthält die Faktoren nur in physiologischer Konzentration. Nötig wären 15 bis 20 ml/kg, also vier bis sechs Einheiten beim Erwachsenen.',
      },
    ],
  },
  {
    id: 'blut-mtf-4',
    type: 'mtf',
    stem: 'Zur viskoelastischen Diagnostik:',
    items: [
      {
        text: 'FIBTEM schaltet den Beitrag der Thrombozyten zur Gerinnselfestigkeit aus.',
        correct: true,
        explanation:
          'Cytochalasin D blockiert das Aktinzytoskelett der Thrombozyten. Übrig bleibt die Festigkeit, die allein auf dem Fibrinnetz beruht.',
      },
      {
        text: 'Eine verlängerte INTEM-Gerinnungszeit bei normaler HEPTEM-Gerinnungszeit spricht für eine Heparinwirkung.',
        correct: true,
        explanation:
          'HEPTEM enthält Heparinase. Normalisiert sich die Zeit dadurch, war Heparin die Ursache.',
      },
      {
        text: 'Die Verfahren erfassen eine Hemmung durch Acetylsalicylsäure zuverlässig.',
        correct: false,
        explanation:
          'Sie messen die Gerinnselbildung, nicht die Thrombozytenfunktion. Dafür sind Aggregometrieverfahren erforderlich.',
      },
      {
        text: 'Die Amplitude nach fünf Minuten erlaubt eine Entscheidung deutlich vor dem Erreichen der maximalen Festigkeit.',
        correct: true,
        explanation:
          'Die A5 korreliert eng mit der MCF und steht nach etwa zehn Minuten zur Verfügung statt nach einer halben Stunde.',
      },
      {
        text: 'Eine maximale Lyse über 15 % innerhalb von 30 Minuten ist ein Normalbefund.',
        correct: false,
        explanation:
          'Das ist die Schwelle zur Hyperfibrinolyse und begründet die Gabe von Tranexamsäure. Normal sind Werte unter etwa 5 %.',
      },
    ],
  },
  {
    id: 'blut-mtf-5',
    type: 'mtf',
    stem: 'Zu Blutgruppen und Blutprodukten:',
    items: [
      {
        text: 'Die Isoagglutinine des AB0-Systems sind ohne vorherige Transfusion vorhanden.',
        correct: true,
        explanation:
          'Sie entstehen im ersten Lebensjahr durch Kontakt mit ähnlichen Kohlenhydratstrukturen der Darmflora und gehören zur Klasse IgM.',
      },
      {
        text: 'Plasma der Gruppe 0 ist für alle Empfänger verträglich.',
        correct: false,
        explanation:
          'Beim Plasma kehrt sich die Richtung um: Gruppe 0 enthält anti-A und anti-B. Universalspender für Plasma ist AB.',
      },
      {
        text: 'Ein Erythrozytenkonzentrat hebt den Hämoglobinwert eines Erwachsenen um etwa ein Gramm je Deziliter.',
        correct: true,
        explanation:
          'Eine Einheit enthält etwa 55 g Hämoglobin, verteilt auf rund 49 dl Blutvolumen bei 70 kg.',
      },
      {
        text: 'Thrombozytenkonzentrate werden bei 4 °C gelagert.',
        correct: false,
        explanation:
          'Sie werden bei 22 °C unter ständiger Bewegung gelagert. Daraus folgt die kurze Haltbarkeit und das höchste Kontaminationsrisiko aller Blutprodukte.',
      },
      {
        text: 'Anti-D entsteht erst nach Kontakt mit dem Antigen.',
        correct: true,
        explanation:
          'Im Gegensatz zu den AB0-Isoagglutininen ist Anti-D nicht natürlich vorhanden, gehört zur Klasse IgG und verursacht eine verzögerte extravasale Hämolyse.',
      },
    ],
  },
  {
    id: 'blut-mtf-6',
    type: 'mtf',
    stem: 'Zur perioperativen Anaphylaxie:',
    items: [
      {
        text: 'Muskelrelaxanzien sind die häufigsten Auslöser.',
        correct: true,
        explanation:
          'Sie machen in den europäischen Meldesystemen etwa 60 % aus; das auslösende Epitop ist die quartäre Ammoniumgruppe.',
      },
      {
        text: 'Ein normaler Tryptasewert schließt eine Anaphylaxie aus.',
        correct: false,
        explanation:
          'Entscheidend ist der Vergleich mit dem Basalwert. Ein Anstieg über 1,2 × Basalwert plus 2 µg/l spricht für eine Mastzellaktivierung; ein Wert im Normbereich schließt nichts aus.',
      },
      {
        text: 'Glukokortikoide ersetzen bei Grad III das Adrenalin.',
        correct: false,
        explanation:
          'Sie wirken erst nach Stunden. Adrenalin ist das einzige Medikament, das die Pathophysiologie unmittelbar durchbricht.',
      },
      {
        text: 'Durch das Kapillarleck können innerhalb von Minuten bis zu 35 % des Plasmavolumens ins Interstitium übertreten.',
        correct: true,
        explanation:
          'Deshalb ist die großzügige Volumengabe neben dem Adrenalin die zweite tragende Säule der Behandlung.',
      },
      {
        text: 'Unter Betablockertherapie kann Glukagon eine Alternative sein, wenn Adrenalin unzureichend wirkt.',
        correct: true,
        explanation:
          'Glukagon aktiviert die Adenylatzyklase über einen eigenen Rezeptor und umgeht damit die Betablockade.',
      },
    ],
  },
  {
    id: 'blut-sba-1',
    type: 'sba',
    stem: 'Bei einer Leberresektion treten nach einem geschätzten Blutverlust von 2500 ml eine diffuse Blutung im Operationsgebiet auf. Die Rotationsthrombelastometrie zeigt eine EXTEM-Gerinnungszeit von 62 s, eine EXTEM-A5 von 28 mm, eine FIBTEM-A5 von 4 mm und eine maximale Lyse von 3 %. Welche Maßnahme ist zuerst angezeigt?',
    options: [
      'Prothrombinkomplexkonzentrat 25 IE/kg',
      'Fibrinogenkonzentrat 25 bis 50 mg/kg',
      'Thrombozytenkonzentrat, eine Einheit',
      'Tranexamsäure 1 g',
      'Gefrorenes Frischplasma 15 ml/kg',
    ],
    answer: 1,
    explanation:
      'Die Gerinnungszeit ist normal, also liegt kein Faktorenmangel vor; die Lyse ist normal, also ist Tranexamsäure nicht indiziert. Die niedrige FIBTEM-Amplitude bei ebenfalls niedriger EXTEM-Amplitude weist den Fibrinogenmangel als Ursache aus. Ein Thrombozytenmangel würde eine niedrige EXTEM-Amplitude bei normaler FIBTEM-Amplitude zeigen.',
  },
  {
    id: 'blut-sba-2',
    type: 'sba',
    stem: 'Zwei Stunden nach einer Transfusion von zwei Erythrozytenkonzentraten entwickelt eine 78-jährige Patientin eine Dyspnoe mit beidseitigen Rasselgeräuschen, einem Blutdruck von 180/95 mmHg und einem erhöhten zentralvenösen Druck. Das Röntgenbild zeigt beidseitige Infiltrate. Welche Diagnose ist am wahrscheinlichsten?',
    options: [
      'Transfusionsassoziierte akute Lungenschädigung (TRALI)',
      'Transfusionsassoziierte Volumenüberladung (TACO)',
      'Akute hämolytische Transfusionsreaktion',
      'Anaphylaktische Reaktion auf Plasmaproteine',
      'Bakterielle Kontamination des Präparats',
    ],
    answer: 1,
    explanation:
      'Hypertonie und erhöhter zentralvenöser Druck sprechen für eine Volumenüberladung. Bei TRALI ist der Blutdruck eher niedrig und der zentralvenöse Druck normal, weil die Ursache eine Permeabilitätsstörung ist. TACO ist häufiger als TRALI und heute die häufigste tödliche Transfusionsreaktion; die Behandlung besteht aus Oberkörperhochlagerung, Sauerstoff und einem Diuretikum.',
  },
  {
    id: 'blut-sba-3',
    type: 'sba',
    stem: 'Ein 24-jähriger Patient berichtet vor einer Tonsillektomie über häufiges Nasenbluten und verlängerte Nachblutungen nach Zahnextraktionen. Die Thrombozytenzahl ist normal, der Quick-Wert normal, die aPTT mit 42 s verlängert. Welche Erklärung ist am wahrscheinlichsten?',
    options: [
      'Faktor-XIII-Mangel',
      'Immunthrombozytopenie',
      'von-Willebrand-Syndrom',
      'Faktor-XII-Mangel',
      'Vitamin-K-Mangel',
    ],
    answer: 2,
    explanation:
      'Schleimhautblutungen sprechen für eine Störung der primären Hämostase, die verlängerte aPTT bei normalem Quick für einen Mangel im intrinsischen Weg. Beides vereint das von-Willebrand-Syndrom, weil der Faktor zugleich die Adhäsion vermittelt und den Faktor VIII im Plasma trägt. Ein Faktor-XIII-Mangel zeigt normale Globaltests, ein Faktor-XII-Mangel verlängert die aPTT ohne Blutungsneigung, und ein Vitamin-K-Mangel verlängert zuerst den Quick.',
  },
  {
    id: 'bg-mtf-immun-grundlagen',
    type: 'mtf',
    stem: 'Zum Immunsystem:',
    items: [
      {
        text: 'Natürliche Killerzellen gehören zum angeborenen System.',
        correct: true,
        explanation: 'Ebenso Granulozyten, Monozyten und Makrophagen sowie das Komplementsystem.',
      },
      {
        text: 'B-Lymphozyten reifen zu Plasmazellen aus und bilden Antikörper.',
        correct: true,
        explanation: 'T-Lymphozyten wirken dagegen zellulär.',
      },
      {
        text: 'Angeborenes und erworbenes System arbeiten streng nacheinander.',
        correct: false,
        explanation: 'Die Antigenpräsentation durch Makrophagen und dendritische Zellen verbindet beide.',
      },
      {
        text: 'Das Komplement kann an Fremdoberflächen spontan aktiviert werden.',
        correct: true,
        explanation: 'Über den alternativen Weg, etwa an Herz-Lungen-Maschine, Dialysemembran und ECMO.',
      },
      {
        text: 'C3a und C5a wirken gerinnungshemmend.',
        correct: false,
        explanation: 'Es sind Anaphylatoxine: Histaminfreisetzung, Chemotaxis, erhöhte Gefäßpermeabilität.',
      },
    ],
  },
  {
    id: 'bg-mtf-immunantwort',
    type: 'mtf',
    stem: 'Zur perioperativen Immunreaktion:',
    items: [
      {
        text: 'Interleukin 6 erreicht seinen Gipfel etwa sechs Stunden nach dem Schnitt.',
        correct: true,
        explanation: 'Es bildet das Ausmaß des Gewebetraumas ab, bei minimalinvasivem Vorgehen niedriger.',
      },
      {
        text: 'Das C-reaktive Protein steigt parallel zum Interleukin 6.',
        correct: false,
        explanation: 'Es folgt mit 12 bis 24 Stunden Verzögerung und gipfelt nach etwa zwei Tagen.',
      },
      {
        text: 'Ein weiter steigendes CRP am zweiten postoperativen Tag weist auf eine Komplikation hin.',
        correct: true,
        explanation: 'Normalerweise fällt es ab diesem Zeitpunkt.',
      },
      {
        text: 'Postoperative Infektionen treten typischerweise am Operationstag auf.',
        correct: false,
        explanation: 'Typisch sind der zweite bis fünfte Tag, in der kompensatorischen Phase mit Lymphopenie.',
      },
      {
        text: 'Hypothermie und Hyperglykämie verstärken die Immunsuppression.',
        correct: true,
        explanation: 'Normothermie, gute Analgesie und frühe Mobilisation mildern sie.',
      },
    ],
  },
  {
    id: 'bg-mtf-trim',
    type: 'mtf',
    stem: 'Zur transfusionsassoziierten Immunmodulation:',
    items: [
      {
        text: 'Der erste Hinweis stammt aus der Transplantationsmedizin.',
        correct: true,
        explanation: 'Empfänger mit vorheriger Transfusion stießen Nierentransplantate seltener ab.',
      },
      {
        text: 'Spenderleukozyten gelten als wesentlicher Mechanismus.',
        correct: true,
        explanation: 'Dazu lösliche Botenstoffe und Lagerungsprodukte der Konserve.',
      },
      {
        text: 'Ein ursächlicher Zusammenhang mit Tumorrezidiven ist belegt.',
        correct: false,
        explanation: 'Er ist nicht belegt; Beobachtungsdaten sind durch Schwere und Blutverlust verzerrt.',
      },
      {
        text: 'Die Leukozytendepletion ist in Deutschland vorgeschrieben.',
        correct: true,
        explanation: 'Seit 2001; sie hat die beschriebenen Effekte weitgehend beseitigt.',
      },
      {
        text: 'Wegen der Immunmodulation sollte bei Tumorpatienten grundsätzlich auf Transfusion verzichtet werden.',
        correct: false,
        explanation: 'Jede Einheit wird einzeln begründet; die Vorbeugung ist das Patient Blood Management.',
      },
    ],
  },
  {
    id: 'bg-sba-crp',
    type: 'sba',
    stem: 'Nach einer Kolonresektion ist das CRP am ersten Tag 90 mg/l, am zweiten 140 mg/l und am vierten 190 mg/l bei subfebrilen Temperaturen. Wie ist das zu bewerten?',
    options: [
      'Verdacht auf eine Komplikation, etwa eine Anastomoseninsuffizienz',
      'Normaler postoperativer Verlauf',
      'Zeichen der kompensatorischen antiinflammatorischen Phase',
      'Hinweis auf eine Transfusionsreaktion',
      'Laborfehler, da CRP nach Operationen nicht steigt',
    ],
    answer: 0,
    explanation: 'Das CRP gipfelt normalerweise am zweiten Tag und fällt danach. Ein weiterer Anstieg verlangt eine Suche nach der Ursache.',
  },
  {
    id: 'bg-sba-hlm-sirs',
    type: 'sba',
    stem: 'Nach einer Bypassoperation mit Herz-Lungen-Maschine zeigt ein Patient Fieber, Vasodilatation und ein kapilläres Leck ohne Erregernachweis. Was erklärt das Bild am besten?',
    options: [
      'Komplementaktivierung über den alternativen Weg an der Fremdoberfläche',
      'IgE-vermittelte Anaphylaxie',
      'Hämolytische Transfusionsreaktion',
      'Septischer Schock durch eine übersehene Infektion',
      'Maligne Hyperthermie',
    ],
    answer: 0,
    explanation:
      'Der Kontakt mit großen Fremdoberflächen aktiviert das Komplement; C3a und C5a erzeugen eine systemische Entzündungsreaktion ohne Erreger.',
  },
  {
    id: 'bg-sba-nicht-allergisch',
    type: 'sba',
    stem: 'Bei einer Patientin tritt beim Erstkontakt mit einer Substanz unmittelbar ein Flush mit Blutdruckabfall auf; die Tryptase ist normal. Wie ist die Reaktion einzuordnen?',
    options: [
      'Nicht allergische Überempfindlichkeitsreaktion',
      'IgE-vermittelte Anaphylaxie Grad III',
      'Vasovagale Reaktion',
      'Mastozytose',
      'Hereditäres Angioödem',
    ],
    answer: 0,
    explanation:
      'Erstkontakt und normale Tryptase sprechen gegen eine IgE-Vermittlung. Behandelt wird wie bei Anaphylaxie; eine Hauttestung ist wenig sinnvoll.',
  },
  {
    id: 'bg-sba-il6',
    type: 'sba',
    stem: 'Welcher Parameter bildet das Ausmaß des chirurgischen Gewebetraumas am frühesten ab?',
    options: ['Interleukin 6', 'C-reaktives Protein', 'Leukozytenzahl', 'Procalcitonin', 'Blutsenkungsgeschwindigkeit'],
    answer: 0,
    explanation: 'Interleukin 6 steigt binnen zwei bis vier Stunden; das CRP folgt mit einem Tag, Procalcitonin trennt eher Infektion von steriler Entzündung.',
  },
]

export default questions
