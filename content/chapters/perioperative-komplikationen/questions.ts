import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'pc-mtf-1',
    type: 'mtf',
    stem: 'Zur perioperativen Myokardischämie:',
    items: [
      {
        text: 'Die Mehrzahl perioperativer Infarkte beruht auf einem Missverhältnis von Sauerstoffangebot und -bedarf.',
        correct: true,
        explanation: 'Typ-2-Infarkt; seltener Plaqueruptur mit Thrombose.',
      },
      {
        text: 'Perioperative Infarkte verlaufen meist mit typischem Brustschmerz.',
        correct: false,
        explanation: 'Unter Narkose und postoperativ verlaufen sie häufig stumm.',
      },
      {
        text: 'Die TEE zeigt regionale Wandbewegungsstörungen früher als das EKG.',
        correct: true,
        explanation: 'Sie ist der empfindlichste intraoperative Ischämienachweis.',
      },
      {
        text: 'Tachykardie gefährdet das Myokard durch kürzere Diastole und höheren Verbrauch.',
        correct: true,
        explanation: 'Die Koronarperfusion erfolgt überwiegend in der Diastole.',
      },
      {
        text: 'Ein isolierter postoperativer Troponinanstieg ohne Symptome ist prognostisch bedeutungslos.',
        correct: false,
        explanation: 'MINS geht mit etwa doppelter Letalität einher.',
      },
    ],
  },
  {
    id: 'pc-mtf-2',
    type: 'mtf',
    stem: 'Zu Patienten mit Koronarstent:',
    items: [
      {
        text: 'Elektive Eingriffe werden nach Implantation eines unbeschichteten Stents um mindestens 30 Tage verschoben.',
        correct: true,
        explanation: 'Nach Ballondilatation 2 Wochen, nach DES möglichst 6–12 Monate.',
      },
      {
        text: 'ASS wird perioperativ möglichst weitergegeben.',
        correct: true,
        explanation: 'Das Absetzen erhöht das Risiko einer Stentthrombose.',
      },
      {
        text: 'Prasugrel wird vor elektiven Eingriffen 7 Tage pausiert.',
        correct: true,
        explanation: 'Clopidogrel und Ticagrelor 5 Tage.',
      },
      {
        text: 'Über das Pausieren des P2Y₁₂-Hemmers entscheidet die Anästhesie allein.',
        correct: false,
        explanation: 'Die Entscheidung fällt interdisziplinär mit Chirurgie und Kardiologie.',
      },
      {
        text: 'Eine Stentthrombose verläuft selten tödlich.',
        correct: false,
        explanation: 'Sie geht mit hoher Letalität einher.',
      },
    ],
  },
  {
    id: 'pc-mtf-3',
    type: 'mtf',
    stem: 'Zur Kardioprotektion:',
    items: [
      {
        text: 'Eine bestehende Betablockertherapie wird perioperativ fortgesetzt.',
        correct: true,
        explanation: 'Ein Absetzen kann eine Rebound-Tachykardie auslösen.',
      },
      {
        text: 'Der Neubeginn hochdosierter Betablocker unmittelbar vor der Operation senkt die Letalität.',
        correct: false,
        explanation: 'In POISE stiegen Schlaganfall und Letalität.',
      },
      {
        text: 'Statine werden perioperativ weitergegeben.',
        correct: true,
        explanation: 'Eine laufende Statintherapie wird nicht pausiert.',
      },
      {
        text: 'α₂-Agonisten werden zur Kardioprotektion routinemäßig empfohlen.',
        correct: false,
        explanation: 'Ein Nutzen ließ sich nicht belegen.',
      },
      {
        text: 'Bei intraoperativer Ischämie wird die Herzfrequenz gesenkt, sofern der Blutdruck es erlaubt.',
        correct: true,
        explanation: 'Zusätzlich Perfusionsdruck, Hb und Oxygenierung sichern.',
      },
    ],
  },
  {
    id: 'pc-mtf-4',
    type: 'mtf',
    stem: 'Zur intraoperativen Hypotension:',
    items: [
      {
        text: 'Häufige Definitionen sind ein Abfall um mehr als 20 % oder ein MAD unter 65 mmHg.',
        correct: true,
        explanation: 'Eine einheitliche Definition existiert nicht.',
      },
      {
        text: 'Schon kurze Phasen mit MAD unter 55 mmHg sind mit Nieren- und Myokardschaden assoziiert.',
        correct: true,
        explanation: 'So zeigen es Beobachtungsstudien.',
      },
      {
        text: 'Bei chronischer Hypertonie ist die Autoregulation nach links verschoben.',
        correct: false,
        explanation: 'Sie ist nach rechts verschoben; die Grenzen liegen höher.',
      },
      {
        text: 'Ein Blutverlust von 20 % des Blutvolumens führt bei intakter Regulation stets zu einem deutlichen Blutdruckabfall.',
        correct: false,
        explanation: 'Bis etwa 20–25 % bleibt der Druck oft stabil.',
      },
      {
        text: 'Die häufigste Ursache ist die relative Anästhetikaüberdosierung nach Einleitung.',
        correct: true,
        explanation: 'Vasodilatation, negative Inotropie und gedämpfter Baroreflex wirken zusammen.',
      },
    ],
  },
  {
    id: 'pc-mtf-5',
    type: 'mtf',
    stem: 'Zur intraoperativen Hypertension:',
    items: [
      {
        text: 'Häufigste Ursache ist eine zu flache Narkose oder unzureichende Analgesie.',
        correct: true,
        explanation: 'Etwa bei Laryngoskopie, Schnitt oder Zug am Peritoneum.',
      },
      {
        text: 'Eine volle Harnblase kann eine Hypertension auslösen.',
        correct: true,
        explanation: 'Besonders in der Ausleitung und im Aufwachraum.',
      },
      {
        text: 'Hyperkapnie senkt typischerweise den Blutdruck.',
        correct: false,
        explanation: 'Über Sympathikusaktivierung steigt er meist.',
      },
      {
        text: 'Tachykardie, Hypertension und steigendes endtidales CO₂ lassen an eine maligne Hyperthermie denken.',
        correct: true,
        explanation: 'Dann Triggerstopp und Dantrolen.',
      },
      {
        text: 'Symptomatisch wird zuerst ein Vasodilatator gegeben, bevor die Narkosetiefe geprüft wird.',
        correct: false,
        explanation: 'Zuerst wird die Ursache behandelt, meist durch Vertiefung.',
      },
    ],
  },
  {
    id: 'pc-mtf-6',
    type: 'mtf',
    stem: 'Zur intraoperativen Hypoxämie:',
    items: [
      {
        text: 'Die erste Maßnahme ist FiO₂ 1,0 mit Handbeatmung über einen Beutel.',
        correct: true,
        explanation: 'Damit lassen sich auch Gerätefehler umgehen.',
      },
      {
        text: 'Bei Säuglingen ist eine Bradykardie oft das erste Zeichen der Hypoxie.',
        correct: true,
        explanation: 'Ihr Sauerstoffverbrauch ist hoch und die Reserve klein.',
      },
      {
        text: 'Eine einseitige Intubation gehört zu den Ursachen auf Ebene von Atemweg und Tubus.',
        correct: true,
        explanation: 'Meist rechtsseitig.',
      },
      {
        text: 'Unter Sauerstoffgabe schließt eine normale Sättigung eine schwere Hyperkapnie aus.',
        correct: false,
        explanation: 'Hypoventilation zeigt sich dann zuerst im CO₂.',
      },
      {
        text: 'Der Ausfall der Sauerstoffversorgung wird durch das Pulsoxymeter vor jeder anderen Messung angezeigt.',
        correct: false,
        explanation: 'Die inspiratorische O₂-Messung und Alarme der Gasversorgung zeigen ihn früher.',
      },
    ],
  },
  {
    id: 'pc-mtf-7',
    type: 'mtf',
    stem: 'Zu Atelektasen in Allgemeinanästhesie:',
    items: [
      {
        text: 'Sie treten bei etwa 90 % der Patienten auf.',
        correct: true,
        explanation: 'Vor allem in abhängigen Lungenabschnitten.',
      },
      {
        text: 'Hohe inspiratorische Sauerstoffkonzentrationen fördern Resorptionsatelektasen.',
        correct: true,
        explanation: 'Daher über 80 % nur bei Indikation.',
      },
      {
        text: 'Ein Rekrutierungsmanöver mit etwa 40 cmH₂O für 15–20 s kann sie eröffnen.',
        correct: true,
        explanation: 'Anschließend hält PEEP die Alveolen offen.',
      },
      {
        text: 'PEEP allein ohne Rekrutierung eröffnet bereits kollabierte Bereiche zuverlässig.',
        correct: false,
        explanation: 'PEEP hält eher offen, als dass er eröffnet.',
      },
      {
        text: 'Atelektasen betreffen höchstens 2 % des Lungenvolumens.',
        correct: false,
        explanation: 'Sie können 15–20 % umfassen.',
      },
    ],
  },
  {
    id: 'pc-mtf-8',
    type: 'mtf',
    stem: 'Zum endtidalen CO₂:',
    items: [
      {
        text: 'Ein plötzlicher Verlust der Kapnographiekurve spricht für Diskonnektion oder Fehlintubation.',
        correct: true,
        explanation: 'Bis zum Beweis des Gegenteils.',
      },
      {
        text: 'Ein plötzlicher Abfall bei intakter Beatmung lässt an Embolie oder Low Output denken.',
        correct: true,
        explanation: 'Der alveoläre Totraum steigt.',
      },
      {
        text: 'Ein langsamer Anstieg kann durch CO₂-Insufflation bei Laparoskopie entstehen.',
        correct: true,
        explanation: 'Ebenso Fieber oder Hypoventilation.',
      },
      {
        text: 'Ein Anstieg der Basislinie zeigt Rückatmung an.',
        correct: true,
        explanation: 'Etwa bei erschöpftem Absorber oder defektem Ventil.',
      },
      {
        text: 'Eine Haifischflossenform spricht für eine restriktive Lungenerkrankung.',
        correct: false,
        explanation: 'Sie zeigt eine obstruktive Störung, etwa Bronchospasmus.',
      },
    ],
  },
  {
    id: 'pc-mtf-9',
    type: 'mtf',
    stem: 'Zum Bronchospasmus in Narkose:',
    items: [
      {
        text: 'Er wird oft durch Atemwegsirritation in zu flacher Narkose ausgelöst.',
        correct: true,
        explanation: 'Etwa Intubation, Absaugen oder zu tiefer Tubus.',
      },
      {
        text: 'Er kann Leitsymptom einer Anaphylaxie sein.',
        correct: true,
        explanation: 'Besonders mit Hypotension und Exanthem.',
      },
      {
        text: 'Ein stiller Thorax ist ein Zeichen der Besserung.',
        correct: false,
        explanation: 'Er spricht für eine schwere Obstruktion.',
      },
      {
        text: 'Magnesium 1–2 g i.v. kann ergänzend gegeben werden.',
        correct: true,
        explanation: 'Es wirkt bronchodilatierend.',
      },
      {
        text: 'Eine Beatmung mit hoher Frequenz und kurzer Exspirationszeit ist günstig.',
        correct: false,
        explanation: 'Niedrige Frequenz und lange Exspiration verhindern Überblähung.',
      },
    ],
  },
  {
    id: 'pc-mtf-10',
    type: 'mtf',
    stem: 'Zur pulmonalen Aspiration:',
    items: [
      {
        text: 'Sie ereignet sich vor allem bei Einleitung und Ausleitung.',
        correct: true,
        explanation: 'In diesen Phasen sind die Schutzreflexe aufgehoben oder unvollständig.',
      },
      {
        text: 'Die Säureaspiration verursacht zunächst eine chemische Pneumonitis.',
        correct: true,
        explanation: 'Mendelson-Syndrom; eine Infektion folgt erst sekundär.',
      },
      {
        text: 'Nach Aspiration werden prophylaktisch Antibiotika gegeben.',
        correct: false,
        explanation: 'Erst bei Infektionszeichen.',
      },
      {
        text: 'Eine bronchoalveoläre Lavage mit großen Volumina wird empfohlen.',
        correct: false,
        explanation: 'Sie ist nicht sinnvoll; feste Partikel werden bronchoskopisch entfernt.',
      },
      {
        text: 'Ohne Symptome und Sauerstoffbedarf 2 h nach dem Ereignis ist eine relevante Aspiration unwahrscheinlich.',
        correct: true,
        explanation: 'Dann ist eine weitere Überwachung meist ausreichend.',
      },
    ],
  },
  {
    id: 'pc-mtf-11',
    type: 'mtf',
    stem: 'Zu Lungenödem und Pneumothorax:',
    items: [
      {
        text: 'Ein Unterdrucklungenödem kann nach Laryngospasmus auftreten.',
        correct: true,
        explanation: 'Durch Inspiration gegen verschlossene Glottis.',
      },
      {
        text: 'Unter Überdruckbeatmung entwickelt sich aus einem Pneumothorax rasch ein Spannungspneumothorax.',
        correct: true,
        explanation: 'Er wird sofort entlastet.',
      },
      {
        text: 'Lachgas verkleinert einen Pneumothorax.',
        correct: false,
        explanation: 'Es diffundiert hinein und vergrößert ihn.',
      },
      {
        text: 'Fehlendes Lungengleiten in der Sonographie spricht für einen Pneumothorax.',
        correct: true,
        explanation: 'Bei vorhandenem Gleiten ist er an dieser Stelle ausgeschlossen.',
      },
      {
        text: 'Die Pneumothoraxrate ist bei subklavikulärer Punktion niedriger als bei jugulärer.',
        correct: false,
        explanation: 'Subklavikulär bis 3 %, jugulär unter 1 %.',
      },
    ],
  },
  {
    id: 'pc-mtf-12',
    type: 'mtf',
    stem: 'Zu lagerungsbedingten Nervenschäden:',
    items: [
      {
        text: 'Der N. ulnaris ist am häufigsten betroffen.',
        correct: true,
        explanation: 'Vor allem am Ellenbogen im Sulcus ulnaris.',
      },
      {
        text: 'Ein pronierter Unterarm schützt den N. ulnaris.',
        correct: false,
        explanation: 'Supination oder Neutralstellung entlastet den Sulcus.',
      },
      {
        text: 'Eine Armabduktion über 90° dehnt den Plexus brachialis.',
        correct: true,
        explanation: 'Ebenso Außenrotation und Kopfdrehung zur Gegenseite.',
      },
      {
        text: 'In Steinschnittlage ist der N. peronaeus am Fibulaköpfchen gefährdet.',
        correct: true,
        explanation: 'Durch Druck der Beinschale.',
      },
      {
        text: 'Ulnarisläsionen werden fast immer schon im Aufwachraum bemerkt.',
        correct: false,
        explanation: 'Sie zeigen sich oft erst nach mehr als 24 h.',
      },
    ],
  },
  {
    id: 'pc-mtf-13',
    type: 'mtf',
    stem: 'Zu Augenschäden in Narkose:',
    items: [
      {
        text: 'Die häufigste Verletzung ist die Hornhauterosion.',
        correct: true,
        explanation: 'Durch Austrocknung oder Reiben.',
      },
      {
        text: 'Bleibender Visusverlust beruht meist auf einer ischämischen Optikusneuropathie.',
        correct: true,
        explanation: 'Seltener auf einem Zentralarterienverschluss.',
      },
      {
        text: 'Wirbelsäuleneingriffe in Bauchlage mit großem Blutverlust sind ein Risikofaktor.',
        correct: true,
        explanation: 'Ebenso Herzchirurgie mit HLM.',
      },
      {
        text: 'Ischämische Optikusneuropathie entsteht überwiegend durch direkten Druck auf den Bulbus.',
        correct: false,
        explanation: 'Druck verursacht eher den Zentralarterienverschluss.',
      },
      {
        text: 'Die Augen werden erst nach der Intubation abgeklebt, wenn die Operation länger als 2 h dauert.',
        correct: false,
        explanation: 'Sie werden nach der Einleitung bei jeder Narkose geschützt.',
      },
    ],
  },
  {
    id: 'pc-mtf-14',
    type: 'mtf',
    stem: 'Zur venösen Thromboembolie:',
    items: [
      {
        text: 'Operation und Immobilisation aktivieren alle drei Faktoren der Virchow-Trias.',
        correct: true,
        explanation: 'Stase, Endothelschaden, Hyperkoagulabilität.',
      },
      {
        text: 'Das Risiko setzt sich aus expositionellen und dispositionellen Faktoren zusammen.',
        correct: true,
        explanation: 'Eingriff und Patient werden zusammen bewertet.',
      },
      {
        text: 'Bei hohem Risiko ersetzen Kompressionsstrümpfe die medikamentöse Prophylaxe.',
        correct: false,
        explanation: 'Mechanische Maßnahmen ergänzen nur.',
      },
      {
        text: 'Unter Heparin wird die Thrombozytenzahl kontrolliert.',
        correct: true,
        explanation: 'Wegen einer HIT Typ II nach 5–14 Tagen.',
      },
      {
        text: 'Frühmobilisation ist nur bei Hochrisikopatienten notwendig.',
        correct: false,
        explanation: 'Sie ist Basismaßnahme für alle.',
      },
    ],
  },
  {
    id: 'pc-mtf-15',
    type: 'mtf',
    stem: 'Zur venösen Luftembolie:',
    items: [
      {
        text: 'Voraussetzung ist ein Operationsgebiet über dem Herzniveau.',
        correct: true,
        explanation: 'Dann herrscht in eröffneten Venen Unterdruck.',
      },
      {
        text: 'Die TEE ist das empfindlichste Nachweisverfahren.',
        correct: true,
        explanation: 'Danach präkordialer Doppler und Kapnographie.',
      },
      {
        text: 'Lachgas wird bei Verdacht weitergegeben, um die Narkose zu stabilisieren.',
        correct: false,
        explanation: 'Es vergrößert die Luftblasen und wird beendet.',
      },
      {
        text: 'Bei offenem Foramen ovale droht eine paradoxe arterielle Embolie.',
        correct: true,
        explanation: 'Mit Schlaganfall oder Myokardischämie.',
      },
      {
        text: 'Das endtidale CO₂ steigt typischerweise an.',
        correct: false,
        explanation: 'Es fällt durch Totraumventilation.',
      },
    ],
  },
  {
    id: 'pc-sba-1',
    type: 'sba',
    stem: 'Fünf Minuten nach Einleitung mit Propofol, Sufentanil und Rocuronium fällt bei einer 72-jährigen Patientin vor dem Schnitt der MAD von 95 auf 52 mmHg. Herzfrequenz 58/min, keine Blutung, Kapnographie unauffällig. Was ist der nächste Schritt?',
    options: [
      'Vasopressor, z. B. Noradrenalin oder Cafedrin/Theodrenalin',
      '1000 ml Kolloid rasch',
      'Adrenalin 1 mg i.v.',
      'Narkose beenden',
      'Abwarten bis zum Schnitt',
    ],
    answer: 0,
    explanation: 'Typische anästhetikabedingte Vasodilatation; ein MAD unter 55 mmHg wird sofort mit Vasopressor behandelt.',
  },
  {
    id: 'pc-sba-2',
    type: 'sba',
    stem: 'Unter kontrollierter Beatmung fällt die Sättigung auf 84 %. Der Spitzendruck stieg von 18 auf 38 cmH₂O, die Kapnographie zeigt eine Haifischflossenform, auskultatorisch beidseits Giemen. Kurz zuvor wurde Cefazolin gegeben. Was muss vorrangig ausgeschlossen werden?',
    options: ['Anaphylaxie', 'Lungenembolie', 'Venöse Luftembolie', 'Einseitige Intubation', 'Maligne Hyperthermie'],
    answer: 0,
    explanation:
      'Bronchospasmus kurz nach Antibiotikagabe ist bis zum Beweis des Gegenteils eine Anaphylaxie: Blutdruck, Haut prüfen, gegebenenfalls Adrenalin.',
  },
  {
    id: 'pc-sba-3',
    type: 'sba',
    stem: 'Bei einer sitzenden Kraniotomie fällt das endtidale CO₂ plötzlich von 35 auf 18 mmHg, der Blutdruck sinkt, die Sättigung fällt. Was ist die erste Maßnahme?',
    options: [
      'Operateur informieren, Wunde fluten, Lachgas beenden',
      'Rekrutierungsmanöver mit 40 cmH₂O',
      'Furosemid 40 mg',
      'Atemminutenvolumen halbieren',
      'Thrombolyse',
    ],
    answer: 0,
    explanation: 'Venöse Luftembolie: Lufteintritt stoppen, Lachgas beenden, 100 % O₂, Kopf tief, Aspiration über ZVK.',
  },
  {
    id: 'pc-sba-4',
    type: 'sba',
    stem: 'Nach einer laparoskopischen Prostatektomie in steiler Kopftieflage über 5 h bemerkt ein Patient am Folgetag Taubheit am Ring- und Kleinfinger rechts. Welcher Nerv ist am wahrscheinlichsten betroffen?',
    options: ['N. ulnaris', 'N. medianus', 'N. radialis', 'N. axillaris', 'N. musculocutaneus'],
    answer: 0,
    explanation: 'Ring- und Kleinfinger: N. ulnaris, häufigster lagerungsbedingter Nervenschaden, oft erst nach 24 h bemerkt.',
  },
  {
    id: 'pc-sba-5',
    type: 'sba',
    stem: 'Bei einer 58-jährigen Patientin, die vor 3 Monaten einen medikamentenbeschichteten Stent erhielt und ASS plus Ticagrelor einnimmt, ist eine elektive Hüftendoprothese geplant. Welches Vorgehen ist am angemessensten?',
    options: [
      'Eingriff möglichst aufschieben und interdisziplinär planen',
      'Beide Thrombozytenhemmer 7 Tage pausieren und operieren',
      'ASS absetzen, Ticagrelor weitergeben',
      'Auf Heparin umstellen (Bridging) und operieren',
      'Operieren ohne Rücksprache unter dualer Hemmung',
    ],
    answer: 0,
    explanation:
      'Nach DES werden elektive Eingriffe möglichst 6–12 Monate aufgeschoben; Bridging mit Heparin schützt nicht vor Stentthrombose.',
  },
  {
    id: 'pc-mtf-16',
    type: 'mtf',
    stem: 'Zu Medikationsfehlern in der Anästhesie:',
    items: [
      {
        text: 'Die Anästhesie ist besonders anfällig, weil Verordnung, Aufziehen und Gabe in einer Hand liegen.',
        correct: true,
        explanation: 'Die auf Station übliche Kontrolle durch Pflege und Apotheke entfällt; das System hat an dieser Stelle keine Redundanz.',
      },
      {
        text: 'Der falsche Applikationsweg ist die häufigste Fehlerart.',
        correct: false,
        explanation: 'Er ist selten, aber die gefährlichste Form; häufigste Arten sind die falsche Dosis und die falsche Substanz.',
      },
      {
        text: 'Spritzenetiketten nach ISO 26825 kennzeichnen Relaxanzien rot und Opioide blau.',
        correct: true,
        explanation: 'Hypnotika sind gelb, Vasopressoren violett, Lokalanästhetika grau, Anticholinergika grün; Relaxansantagonisten tragen rote Streifen.',
      },
      {
        text: 'Fertigspritzen senken das Fehlerrisiko, weil sie den Aufzieh- und Verdünnungsschritt beseitigen.',
        correct: true,
        explanation: 'Der sicherste Schritt ist der, den es nicht mehr gibt; das gilt ebenso für die Verdünnungsrechnung im Kopf.',
      },
      {
        text: 'Nach einem Fehler ist das Verschweigen gegenüber dem Patienten rechtlich unbedenklich.',
        correct: false,
        explanation: 'Es verschlechtert die rechtliche Lage und verhindert, dass die Lücke im Ablauf geschlossen wird; die Reihenfolge lautet behandeln, informieren, dokumentieren, melden.',
      },
    ],
  },
  {
    id: 'pc-mtf-17',
    type: 'mtf',
    stem: 'Zu Zahnschäden bei der Atemwegssicherung:',
    items: [
      {
        text: 'Betroffen sind überwiegend die mittleren oberen Schneidezähne.',
        correct: true,
        explanation: 'Sie dienen als Hebellager, wenn das Laryngoskop gekippt statt angehoben wird.',
      },
      {
        text: 'Ein ausgeschlagener Zahn wird trocken aufbewahrt.',
        correct: false,
        explanation: 'Er gehört feucht in eine Zahnrettungsbox, ersatzweise in Milch oder sterile Kochsalzlösung, nicht in Wasser; die Replantation ist binnen Stunden möglich.',
      },
      {
        text: 'Ein fehlendes Fragment erfordert eine Suche einschließlich Röntgen von Thorax und Hals.',
        correct: true,
        explanation: 'Verschlucktes ist meist harmlos, Aspiriertes nicht; bei Verdacht wird noch in Narkose bronchoskopiert.',
      },
      {
        text: 'Herausnehmbare Prothesen werden bei schwieriger Maskenbeatmung bewusst zunächst belassen.',
        correct: true,
        explanation: 'Sie stützen die Wange und verbessern den Maskensitz; vor der Intubation werden sie entfernt.',
      },
      {
        text: 'Postoperativer Halsschmerz ist eine seltene Komplikation.',
        correct: false,
        explanation: 'Er betrifft bis zur Hälfte der intubierten Patienten und hängt an Tubusgröße, Cuffdruck und der Zahl der Versuche.',
      },
    ],
  },
  {
    id: 'pc-sba-6',
    type: 'sba',
    stem: 'Welche Maßnahme senkt die Zahl der Spritzenverwechslungen am ehesten?',
    options: [
      'Barcode-Scannen der Ampulle mit akustischer Rückmeldung vor der Gabe',
      'Eine schriftliche Ermahnung zur Sorgfalt im Qualitätszirkel',
      'Das Aufziehen aller Spritzen zu Beginn des Programms',
      'Die Beschriftung der Spritzen mit Kugelschreiber am Ampullenwagen',
    ],
    answer: 0,
    explanation:
      'Spritzenverwechslungen sind Patzer, also Fehler der Ausführung bei richtiger Absicht. Gegen Patzer hilft keine Ermahnung und keine gesteigerte Aufmerksamkeit, sondern nur eine veränderte Umgebung: Scannen mit Rückmeldung, genormte Etiketten, Fertigspritzen. Handschriftliche Etiketten und Vorratsspritzen erhöhen das Risiko eher.',
  },
  {
    id: 'pc-sba-7',
    type: 'sba',
    stem: 'Nach schwieriger Intubation fehlt die Hälfte eines oberen Schneidezahns. Was ist der nächste Schritt?',
    options: [
      'Mund, Rachen und Tubus absuchen und bei fehlendem Fragment Thorax und Hals röntgen',
      'Den Eingriff abbrechen und den Patienten aufwecken',
      'Den Befund dokumentieren und den Patienten am Folgetag zahnärztlich vorstellen',
      'Zunächst abwarten, weil Fragmente regelhaft verschluckt werden und abgehen',
    ],
    answer: 0,
    explanation:
      'Jedes Fragment muss gefunden werden, weil ein aspiriertes Stück entfernt werden muss; bei begründetem Verdacht wird noch in Narkose bronchoskopiert. Verschlucktes ist dagegen meist harmlos. Die zahnärztliche Vorstellung erfolgt am selben Tag, der Eingriff muss deswegen nicht abgebrochen werden.',
  },
]

export default questions
