import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-ekz',
    type: 'mtf',
    stem: 'Zur extrakorporalen Zirkulation:',
    items: [
      {
        text: 'Der Zielfluss der Herz-Lungen-Maschine liegt bei Normothermie bei etwa 2,2–2,5 l/min/m².',
        correct: true,
        explanation: 'Das entspricht etwa dem normalen Herzindex; unter Hypothermie kann der Fluss reduziert werden.',
      },
      {
        text: 'Die CO₂-Elimination wird am Oxygenator vor allem über die FiO₂ des Frischgases gesteuert.',
        correct: false,
        explanation: 'Die FiO₂ bestimmt den pO₂; die CO₂-Elimination hängt vom Gasfluss (sweep gas) ab, analog zur alveolären Ventilation.',
      },
      {
        text: 'Kardioplegielösung führt durch Depolarisation zum diastolischen Herzstillstand.',
        correct: true,
        explanation: 'Das hohe extrazelluläre Kalium depolarisiert die Membran und inaktiviert die schnellen Natriumkanäle.',
      },
      {
        text: 'Die Füllung der HLM mit kristalloider Lösung erhöht den Hämatokrit.',
        correct: false,
        explanation: 'Das Priming verdünnt das Blut; der Hämatokrit fällt typischerweise auf 21–25 %.',
      },
      {
        text: 'Bei der Wiedererwärmung soll die arterielle Bluttemperatur 37 °C nicht überschreiten.',
        correct: true,
        explanation: 'Zerebrale Hyperthermie verschlechtert das neurologische Ergebnis.',
      },
    ],
  },
  {
    id: 'sba-heparinresistenz',
    type: 'sba',
    stem: 'Ein Patient mit einer Heparininfusion seit fünf Tagen erhält vor Beginn der EKZ 400 IE/kg Heparin und eine weitere Dosis von 100 IE/kg. Die ACT beträgt 310 s. Welche Maßnahme ist am sinnvollsten?',
    options: [
      'Antithrombin substituieren und die ACT erneut messen',
      'Protamin in halber Dosis geben',
      'EKZ beginnen, weil die ACT über dem Normalwert liegt',
      'Tranexamsäure geben',
      'auf Bivalirudin wechseln, ohne weitere Diagnostik',
    ],
    answer: 0,
    explanation: 'Nach längerer Heparintherapie ist ein Antithrombinmangel die häufigste Ursache der Heparinresistenz. Die EKZ darf erst bei ausreichender ACT (über 480 s) beginnen.',
  },
  {
    id: 'mtf-protamin',
    type: 'mtf',
    stem: 'Zu Protamin:',
    items: [
      {
        text: '1 mg Protamin antagonisiert etwa 100 IE Heparin.',
        correct: true,
        explanation: 'Das ist die übliche Rechengrundlage; häufig genügt ein Verhältnis unter 1:1.',
      },
      {
        text: 'Eine Überdosierung von Protamin ist unbedenklich.',
        correct: false,
        explanation: 'Protamin wirkt in Überdosis selbst antikoagulatorisch und hemmt die Thrombozytenfunktion.',
      },
      {
        text: 'Eine Typ-III-Reaktion äußert sich als akute pulmonale Hypertonie mit Rechtsherzversagen.',
        correct: true,
        explanation: 'Thromboxanvermittelte pulmonale Vasokonstriktion; die schwerste Form der Protaminreaktion.',
      },
      {
        text: 'Mit NPH-Insulin vorbehandelte Diabetiker haben ein erhöhtes Risiko einer allergischen Reaktion.',
        correct: true,
        explanation: 'NPH-Insulin enthält Protamin und kann eine Sensibilisierung bewirken.',
      },
      {
        text: 'Während der Protamingabe kann Blut aus dem Operationsfeld weiter in die HLM abgesaugt werden.',
        correct: false,
        explanation: 'Mit Beginn der Gabe werden die Kardiotomiesauger gestoppt, sonst gerinnt das Blut in der HLM.',
      },
    ],
  },
  {
    id: 'sba-aortenstenose',
    type: 'sba',
    stem: 'Bei einem Patienten mit hochgradiger Aortenstenose fällt nach Narkoseeinleitung der Blutdruck von 140/80 auf 80/45 mmHg bei einer Herzfrequenz von 62/min. Was ist die beste erste Maßnahme?',
    options: [
      'Phenylephrin oder Noradrenalin als Bolus',
      'Nitroglycerin zur Koronardilatation',
      'Atropin zur Frequenzsteigerung',
      'Dobutamin als Infusion',
      'abwarten, da die Hypotonie nach Einleitung physiologisch ist',
    ],
    answer: 0,
    explanation: 'Der diastolische Druck bestimmt die Koronarperfusion des hypertrophierten Ventrikels. Ein Vasokonstriktor stellt den Perfusionsdruck sofort wieder her, ohne die Frequenz zu steigern. Atropin und Dobutamin erhöhen Frequenz und Sauerstoffbedarf, Nitroglycerin senkt den Druck weiter.',
  },
  {
    id: 'mtf-vitien',
    type: 'mtf',
    stem: 'Zu den hämodynamischen Zielen bei Klappenvitien:',
    items: [
      {
        text: 'Bei Aorteninsuffizienz ist eine Herzfrequenz im hoch-normalen Bereich günstig.',
        correct: true,
        explanation: 'Die kürzere Diastole verringert das Regurgitationsvolumen.',
      },
      {
        text: 'Bei Mitralstenose ist eine Tachykardie gut toleriert.',
        correct: false,
        explanation: 'Die Diastolendauer bestimmt die Füllung des linken Ventrikels; Tachykardie erhöht den Vorhofdruck und löst ein Lungenödem aus.',
      },
      {
        text: 'Bei Mitralinsuffizienz überschätzt die Ejektionsfraktion die Kontraktilität.',
        correct: true,
        explanation: 'Der Ventrikel wirft teilweise in den Niederdruckraum des Vorhofs aus.',
      },
      {
        text: 'Eine intraaortale Ballonpumpe ist bei hochgradiger Aorteninsuffizienz indiziert.',
        correct: false,
        explanation: 'Die diastolische Inflation verstärkt den Rückfluss; die Aorteninsuffizienz ist eine Kontraindikation.',
      },
      {
        text: 'Bei Mitralstenose mit pulmonaler Hypertonie sollen Hypoxie und Hyperkapnie vermieden werden.',
        correct: true,
        explanation: 'Beide steigern den Lungengefäßwiderstand und belasten den rechten Ventrikel.',
      },
    ],
  },
  {
    id: 'mtf-weaning',
    type: 'mtf',
    stem: 'Zur Entwöhnung von der Herz-Lungen-Maschine:',
    items: [
      {
        text: 'Eine präoperative Ejektionsfraktion unter 35 % ist ein Risikofaktor für eine schwierige Entwöhnung.',
        correct: true,
        explanation: 'Weitere Faktoren sind lange Klemmzeit, Notfall, pulmonale Hypertonie und unvollständige Revaskularisation.',
      },
      {
        text: 'Luft in den Koronarien betrifft bevorzugt den Ramus circumflexus.',
        correct: false,
        explanation: 'Der Abgang der rechten Koronararterie liegt in Rückenlage oben; typisch sind inferiore ST-Hebungen und RV-Dysfunktion.',
      },
      {
        text: 'Ein kleiner, hyperkontraktiler linker Ventrikel im TEE spricht für Hypovolämie.',
        correct: true,
        explanation: 'Bei niedrigen Füllungsdrücken wird Volumen aus der HLM nachgegeben.',
      },
      {
        text: 'Methylenblau ist eine Therapieoption bei refraktärer Vasoplegie.',
        correct: true,
        explanation: 'Es hemmt die Guanylatzyklase bzw. die NO-Synthase und damit die NO-vermittelte Vasodilatation.',
      },
      {
        text: 'Die Beatmung wird erst nach vollständiger Beendigung der EKZ wieder aufgenommen.',
        correct: false,
        explanation: 'Sie wird vor der Flussreduktion aufgenommen, sobald das Herz wieder auswirft und Blut durch die Lunge fließt.',
      },
    ],
  },
  {
    id: 'sba-tee',
    type: 'sba',
    stem: 'In welchem TEE-Schnitt lassen sich die Versorgungsgebiete aller drei großen Koronararterien gleichzeitig beurteilen?',
    options: [
      'transgastrale kurze Achse auf Höhe der Papillarmuskeln',
      'mittösophagealer Vierkammerblick',
      'Aortenklappe in der kurzen Achse',
      'bikavaler Blick',
      'Aortenbogen im oberen Ösophagus',
    ],
    answer: 0,
    explanation: 'Die mittpapilläre kurze Achse zeigt alle Wandabschnitte mit Anteilen von RIVA, Ramus circumflexus und rechter Koronararterie und dient zugleich der Volumenbeurteilung.',
  },
  {
    id: 'mtf-aortenklemme',
    type: 'mtf',
    stem: 'Zum Klemmen und Öffnen der Aorta:',
    items: [
      {
        text: 'Je weiter proximal die Klemme liegt, desto stärker steigen Nachlast und Füllungsdrücke.',
        correct: true,
        explanation: 'Supracoeliakal steigt der MAP um etwa 50 %, die EF fällt um etwa ein Drittel.',
      },
      {
        text: 'Nach dem Klemmen muss das Atemminutenvolumen meist erhöht werden.',
        correct: false,
        explanation: 'Die CO₂-Produktion distal der Klemme erreicht die Lunge nicht; das AMV wird reduziert und erst vor dem Öffnen erhöht.',
      },
      {
        text: 'Beim Öffnen tragen Vasodilatation und ausgeschwemmte saure Metabolite zur Hypotonie bei.',
        correct: true,
        explanation: 'Reaktive Hyperämie, Laktat, Kalium und CO₂ führen zum Blutdruckabfall.',
      },
      {
        text: 'Bei infrarenalem Klemmen sind die hämodynamischen Veränderungen gering.',
        correct: true,
        explanation: 'Blut kann in das venöse Splanchnikusgebiet ausweichen.',
      },
      {
        text: 'Mannitol verhindert nachweislich das akute Nierenversagen nach suprarenalem Klemmen.',
        correct: false,
        explanation: 'Ein sicherer nephroprotektiver Effekt ist nicht belegt; entscheidend ist eine kurze Ischämiezeit.',
      },
    ],
  },
  {
    id: 'sba-scpp',
    type: 'sba',
    stem: 'Während einer thorakoabdominalen Aortenoperation beträgt der MAP 75 mmHg, der Liquordruck 18 mmHg und der ZVD 9 mmHg. Die MEP-Amplituden nehmen ab. Welche Kombination ist am sinnvollsten?',
    options: [
      'MAP anheben und Liquor drainieren, bis der Liquordruck um 10 mmHg liegt',
      'Liquor ohne Mengenbegrenzung bis auf 0 mmHg drainieren',
      'ZVD durch Volumengabe auf 15 mmHg anheben',
      'Muskelrelaxans nachinjizieren, um Artefakte zu vermeiden',
      'Narkose mit Sevofluran auf 1,5 MAC vertiefen',
    ],
    answer: 0,
    explanation: 'Der spinale Perfusionsdruck beträgt 75 − 18 = 57 mmHg. MAP-Anhebung und kontrollierte Drainage erhöhen ihn; eine unbegrenzte Drainage riskiert ein Subduralhämatom. Relaxanzien und hohe Volatilkonzentrationen machen MEP unbrauchbar.',
  },
  {
    id: 'mtf-karotis',
    type: 'mtf',
    stem: 'Zur Karotisendarteriektomie:',
    items: [
      {
        text: 'Regional- und Allgemeinanästhesie unterscheiden sich nach der GALA-Studie nicht in Schlaganfall und Mortalität.',
        correct: true,
        explanation: 'Beide Verfahren sind gleichwertig; die Wahl richtet sich nach Patient und Zentrum.',
      },
      {
        text: 'Am wachen Patienten ist die neurologische Untersuchung der zuverlässigste Nachweis einer Minderperfusion.',
        correct: true,
        explanation: 'Sie erfasst kortikale und subkortikale Funktionen direkt.',
      },
      {
        text: 'Während der Klemmphase wird der Blutdruck bewusst gesenkt, um die Nahtbelastung zu verringern.',
        correct: false,
        explanation: 'Die ipsilaterale Hemisphäre hängt vom Kollateralfluss ab; der Blutdruck wird normal bis leicht erhöht gehalten.',
      },
      {
        text: 'Das Hyperperfusionssyndrom wird durch postoperative Hypertonie begünstigt.',
        correct: true,
        explanation: 'Die Autoregulation in der zuvor minderperfundierten Hemisphäre ist gestört.',
      },
      {
        text: 'Ein Stumpfdruck über 70 mmHg zeigt eine kritische Minderperfusion an.',
        correct: false,
        explanation: 'Als kritisch gelten Werte unter etwa 40–50 mmHg.',
      },
    ],
  },
  {
    id: 'sba-hit',
    type: 'sba',
    stem: 'Ein Patient hatte vor sechs Monaten eine HIT II; HIT-Antikörper sind nicht mehr nachweisbar. Er benötigt eine elektive Bypassoperation. Welches Vorgehen ist üblich?',
    options: [
      'einmalig Heparin für die EKZ, danach keine weitere Heparingabe',
      'Bivalirudin für die EKZ und Heparin postoperativ',
      'Operation ohne Antikoagulation an der EKZ',
      'Heparin für die EKZ und Thromboseprophylaxe mit Heparin postoperativ',
      'Danaparoid in voller Dosis als Standard',
    ],
    answer: 0,
    explanation: 'Ohne nachweisbare Antikörper ist eine kurze Heparinexposition vertretbar; eine erneute Antikörperbildung braucht Tage, bis dahin ist Heparin eliminiert. Postoperativ wird kein Heparin gegeben.',
  },
  {
    id: 'cs-mtf-lvad',
    type: 'mtf',
    stem: 'Zum Patienten mit implantiertem linksventrikulärem Unterstützungssystem:',
    items: [
      {
        text: 'Ein fehlender tastbarer Puls spricht für eine Fehlfunktion der Pumpe.',
        correct: false,
        explanation: 'Der kontinuierliche Fluss erzeugt kaum eine Druckamplitude; der fehlende Puls ist der Normalzustand.',
      },
      {
        text: 'Zielgröße ist der mittlere arterielle Druck von etwa 70 bis 90 mmHg.',
        correct: true,
        explanation: 'Gemessen wird invasiv oder mit Manschette und Dopplergerät.',
      },
      {
        text: 'Bei einem Saugereignis wird die Drehzahl erhöht.',
        correct: false,
        explanation: 'Der Ventrikel kollabiert um die Kanüle; die Antwort ist Volumen und die Beseitigung der Ursache, die Drehzahl wird eher gesenkt.',
      },
      {
        text: 'Hypoxie, Hyperkapnie und hoher PEEP gefährden den rechten Ventrikel.',
        correct: true,
        explanation: 'Er ist nicht unterstützt und muss die Pumpe füllen; der pulmonale Widerstand wird niedrig gehalten.',
      },
      {
        text: 'Eine Defibrillation ist bei liegendem System verboten.',
        correct: false,
        explanation: 'Sie ist möglich, das Gerät bleibt angeschlossen.',
      },
    ],
  },
  {
    id: 'cs-sba-ecmo',
    type: 'sba',
    stem: 'Unter femoraler veno-arterieller ECMO erholt sich das Herz, die Lunge bleibt krank. Wo messen Sie Sättigung und Blutgase?',
    options: [
      'An der linken Hand, weil dort das Maschinenblut ankommt.',
      'An der rechten Hand, weil dort das Eigenblut aus der kranken Lunge ankommt.',
      'Am Fuß, weil die Perfusion dort am besten ist.',
      'An der Ohrmuschel, weil sie zentral liegt.',
      'Der Messort spielt keine Rolle, solange der Fluss konstant ist.',
    ],
    answer: 1,
    explanation:
      'Beim Harlekin-Phänomen versorgt das eigene, schlecht oxygenierte Blut den Oberkörper, während die Maschine von unten einströmt. Die rechte Hand liegt am weitesten stromaufwärts und zeigt die Hypoxämie zuerst.',
  },
  {
    id: 'cs-mtf-tavi',
    type: 'mtf',
    stem: 'Zur kathetergestützten Aortenklappenimplantation:',
    items: [
      {
        text: 'Der transfemorale Zugang wird heute meist in Analgosedierung durchgeführt.',
        correct: true,
        explanation: 'Das hält den oft betagten Patienten kreislaufstabiler und erlaubt die neurologische Beurteilung während des Eingriffs.',
      },
      {
        text: 'Beim Rapid Pacing wird mit 160 bis 200/min stimuliert.',
        correct: true,
        explanation: 'Der Auswurf sinkt nahezu auf null, damit die Klappe beim Entfalten nicht verschoben wird.',
      },
      {
        text: 'Ein neuer Linksschenkelblock nach Entfaltung ist ohne Bedeutung.',
        correct: false,
        explanation: 'Er kündigt einen atrioventrikulären Block an; der passagere Schrittmacher bleibt liegen, etwa jeder zehnte Patient braucht einen dauerhaften.',
      },
      {
        text: 'Bleibt der Blutdruck nach dem Pacing niedrig, kommen Tamponade, Koronarverschluss und Zugangsblutung infrage.',
        correct: true,
        explanation: 'Die Unterscheidung gelingt mit Echokardiographie, EKG und Angiographie innerhalb von Minuten.',
      },
      {
        text: 'Eine arterielle Druckmessung ist bei Analgosedierung entbehrlich.',
        correct: false,
        explanation: 'Sie wird vor dem ersten Schritt angelegt, weil der Druck sich schlagartig ändern kann.',
      },
    ],
  },
  {
    id: 'cs-sba-tavi',
    type: 'sba',
    stem: 'Unmittelbar nach Entfaltung einer ballonexpandierbaren Aortenklappe fällt der Druck auf 50 mmHg, im Echokardiogramm zeigt sich ein neuer Perikarderguss. Was liegt vor?',
    options: [
      'Paravalvuläre Insuffizienz.',
      'Anulusruptur mit Perikardtamponade.',
      'Atrioventrikulärer Block dritten Grades.',
      'Verlegung des linken Koronarostiums.',
      'Reaktion auf das Kontrastmittel.',
    ],
    answer: 1,
    explanation:
      'Der neue Perikarderguss mit Druckabfall unmittelbar nach dem Entfalten spricht für die Anulusruptur. Sie erfordert sofortige Entlastung, Volumen, Vasopressoren und in der Regel den Umstieg auf die offene Operation.',
  },
]

export default questions
