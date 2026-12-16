import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'nf-mtf-1',
    type: 'mtf',
    stem: 'Zur ABCDE-Untersuchung:',
    items: [
      {
        text: 'Lebensbedrohliche Probleme werden sofort bei ihrer Entdeckung behandelt.',
        correct: true,
        explanation: 'Treat first what kills first.',
      },
      {
        text: 'Nach einer Maßnahme wird die Untersuchung bei A neu begonnen.',
        correct: true,
        explanation: 'Reevaluation nach jeder Intervention.',
      },
      {
        text: 'Die Blutzuckermessung gehört zu D.',
        correct: true,
        explanation: 'Hypoglykämie ist eine reversible Ursache für Koma.',
      },
      {
        text: 'E steht für EKG.',
        correct: false,
        explanation: 'E steht für Exposure: Entkleiden und Untersuchung der Haut, Temperatur.',
      },
      {
        text: 'Ein Stridor ist ein Hinweis auf ein A-Problem.',
        correct: true,
        explanation: 'Obstruktion der oberen Atemwege.',
      },
    ],
  },
  {
    id: 'nf-mtf-2',
    type: 'mtf',
    stem: 'Zum innerklinischen Notfallmanagement:',
    items: [
      {
        text: 'Einem innerklinischen Kreislaufstillstand gehen meist Stunden veränderter Vitalparameter voraus.',
        correct: true,
        explanation: 'Grundlage der Frühwarnscores.',
      },
      {
        text: 'Die Atemfrequenz ist ein früher Warnparameter.',
        correct: true,
        explanation: 'Oft der erste veränderte Wert.',
      },
      {
        text: 'Frühwarnscores ersetzen die klinische Einschätzung.',
        correct: false,
        explanation: 'Sie ergänzen sie und lösen die Alarmierung aus.',
      },
      {
        text: 'Ein Rapid-Response-Team wird vor dem Stillstand alarmiert.',
        correct: true,
        explanation: 'Ziel ist die Verhinderung.',
      },
      {
        text: 'Sinkende Diurese kann eine Verschlechterung anzeigen.',
        correct: true,
        explanation: 'Zeichen der Minderperfusion.',
      },
    ],
  },
  {
    id: 'nf-mtf-3',
    type: 'mtf',
    stem: 'Zum Crisis Resource Management:',
    items: [
      {
        text: 'Die Teamleitung behält den Überblick und arbeitet möglichst nicht selbst am Patienten.',
        correct: true,
        explanation: 'Hands off, eyes on.',
      },
      {
        text: 'Geschlossene Kommunikation bedeutet, dass Anordnungen bestätigt werden.',
        correct: true,
        explanation: 'Closed loop.',
      },
      {
        text: 'Hilfe wird erst gerufen, wenn alle eigenen Mittel erschöpft sind.',
        correct: false,
        explanation: 'Hilfe wird früh gerufen.',
      },
      {
        text: 'Checklisten sind kognitive Hilfsmittel.',
        correct: true,
        explanation: 'Entlasten das Arbeitsgedächtnis.',
      },
      {
        text: 'SBAR strukturiert die Übergabe.',
        correct: true,
        explanation: 'Situation, Background, Assessment, Recommendation.',
      },
    ],
  },
  {
    id: 'nf-mtf-4',
    type: 'mtf',
    stem: 'Zum akuten Koronarsyndrom:',
    items: [
      {
        text: 'Ein 12-Kanal-EKG wird innerhalb von 10 min nach Erstkontakt geschrieben.',
        correct: true,
        explanation: 'Entscheidet über den Behandlungspfad.',
      },
      {
        text: 'Beim STEMI ist die primäre PCI innerhalb von etwa 120 min Therapie der Wahl.',
        correct: true,
        explanation: 'Sonst Fibrinolyse.',
      },
      {
        text: 'Sauerstoff wird allen Patienten unabhängig von der Sättigung gegeben.',
        correct: false,
        explanation: 'Nur bei SpO₂ unter 90 %.',
      },
      {
        text: 'Nitrate sind beim rechtsventrikulären Infarkt kontraindiziert.',
        correct: true,
        explanation: 'Vorlastabhängiger rechter Ventrikel.',
      },
      {
        text: 'Nach Einnahme eines Phosphodiesterasehemmers werden keine Nitrate gegeben.',
        correct: true,
        explanation: 'Gefahr schwerer Hypotonie.',
      },
    ],
  },
  {
    id: 'nf-mtf-5',
    type: 'mtf',
    stem: 'Zur Pathophysiologie der Lungenembolie:',
    items: [
      {
        text: 'Die akute Nachlasterhöhung dilatiert den rechten Ventrikel.',
        correct: true,
        explanation: 'Steigende Wandspannung.',
      },
      {
        text: 'Der koronare Perfusionsdruck des rechten Ventrikels steigt im Schock.',
        correct: false,
        explanation: 'Er fällt mit dem Systemdruck.',
      },
      {
        text: 'Die Septumverschiebung behindert die linksventrikuläre Füllung.',
        correct: true,
        explanation: 'Ventrikuläre Interdependenz.',
      },
      {
        text: 'Überdruckbeatmung kann den Kreislauf zusammenbrechen lassen.',
        correct: true,
        explanation: 'Weitere Nachlasterhöhung, weniger Vorlast.',
      },
      {
        text: 'Große Volumenboli verbessern regelhaft die Hämodynamik.',
        correct: false,
        explanation: 'Sie verstärken die Septumverschiebung.',
      },
    ],
  },
  {
    id: 'nf-mtf-6',
    type: 'mtf',
    stem: 'Zu Diagnostik und Therapie der Lungenembolie:',
    items: [
      {
        text: 'Bei niedriger klinischer Wahrscheinlichkeit schließt ein normales D-Dimer die Embolie aus.',
        correct: true,
        explanation: 'Hoher negativer Vorhersagewert.',
      },
      {
        text: 'Bei hoher Wahrscheinlichkeit wird Heparin vor der Bildgebung gegeben.',
        correct: true,
        explanation: 'Keine Verzögerung.',
      },
      {
        text: 'Beim instabilen Patienten kann eine Rechtsherzbelastung im Echo die Lyse begründen.',
        correct: true,
        explanation: 'Wenn CT nicht möglich.',
      },
      {
        text: 'Bei intermediär-hohem Risiko wird primär lysiert.',
        correct: false,
        explanation: 'Antikoagulation und Überwachung; Lyse bei Verschlechterung.',
      },
      {
        text: 'Noradrenalin hält den koronaren Perfusionsdruck.',
        correct: true,
        explanation: 'Vasopressor der Wahl.',
      },
    ],
  },
  {
    id: 'nf-mtf-7',
    type: 'mtf',
    stem: 'Zum schweren Asthmaanfall:',
    items: [
      {
        text: 'Eine stille Lunge ist ein Zeichen der Lebensgefahr.',
        correct: true,
        explanation: 'Kaum noch Luftstrom.',
      },
      {
        text: 'Ein normaler paCO₂ ist beruhigend.',
        correct: false,
        explanation: 'Er zeigt Erschöpfung an.',
      },
      {
        text: 'Magnesium i.v. wirkt bronchodilatierend.',
        correct: true,
        explanation: 'Calciumantagonismus an der glatten Muskulatur.',
      },
      {
        text: 'Ketamin ist das Einleitungsmittel der Wahl.',
        correct: true,
        explanation: 'Bronchodilatation.',
      },
      {
        text: 'Systemische Glukokortikoide gehören zur Therapie.',
        correct: true,
        explanation: 'Wirkung nach Stunden.',
      },
    ],
  },
  {
    id: 'nf-mtf-8',
    type: 'mtf',
    stem: 'Zur Beatmung bei schwerer Obstruktion:',
    items: [
      {
        text: 'Eine lange Exspirationszeit wird angestrebt.',
        correct: true,
        explanation: 'Gegen dynamische Überblähung.',
      },
      {
        text: 'Eine hohe Atemfrequenz senkt den Auto-PEEP.',
        correct: false,
        explanation: 'Sie verkürzt die Exspiration und erhöht ihn.',
      },
      {
        text: 'Hyperkapnie wird toleriert.',
        correct: true,
        explanation: 'Permissive Hyperkapnie.',
      },
      {
        text: 'Bei Kreislaufkollaps durch Überblähung wird kurz diskonnektiert.',
        correct: true,
        explanation: 'Lunge entleeren lassen.',
      },
      {
        text: 'Auto-PEEP vermindert den venösen Rückstrom.',
        correct: true,
        explanation: 'Erhöhter intrathorakaler Druck.',
      },
    ],
  },
  {
    id: 'nf-mtf-9',
    type: 'mtf',
    stem: 'Zur COPD-Exazerbation und zum kardialen Lungenödem:',
    items: [
      {
        text: 'Bei COPD-Exazerbation wird eine SpO₂ von 88–92 % angestrebt.',
        correct: true,
        explanation: 'Kontrollierte Sauerstoffgabe.',
      },
      {
        text: 'NIV senkt bei respiratorischer Azidose die Intubationsrate.',
        correct: true,
        explanation: 'Und die Letalität.',
      },
      {
        text: 'Hohe Sauerstoffgabe kann bei COPD Hyperkapnie auslösen.',
        correct: true,
        explanation: 'V/Q-Verschlechterung und Haldane-Effekt.',
      },
      {
        text: 'Nitrate werden beim Lungenödem auch bei Hypotonie gegeben.',
        correct: false,
        explanation: 'Nur bei ausreichendem Blutdruck.',
      },
      {
        text: 'CPAP senkt die linksventrikuläre Nachlast.',
        correct: true,
        explanation: 'Verminderter transmuraler Druck.',
      },
    ],
  },
  {
    id: 'nf-mtf-10',
    type: 'mtf',
    stem: 'Zum allgemeinen Vorgehen bei Vergiftungen:',
    items: [
      {
        text: 'Stabilisierung hat Vorrang vor dem Giftnachweis.',
        correct: true,
        explanation: 'ABCDE zuerst.',
      },
      {
        text: 'Die Glukose wird früh gemessen.',
        correct: true,
        explanation: 'Hypoglykämie ist häufig und behandelbar.',
      },
      {
        text: 'Aktivkohle bindet Lithium gut.',
        correct: false,
        explanation: 'Lithium, Alkohole und Metalle werden nicht gebunden.',
      },
      {
        text: 'Aktivkohle setzt einen geschützten Atemweg voraus.',
        correct: true,
        explanation: 'Aspirationsgefahr.',
      },
      {
        text: 'Die Magenspülung ist heute Routine.',
        correct: false,
        explanation: 'Nur in Ausnahmen.',
      },
    ],
  },
  {
    id: 'nf-mtf-11',
    type: 'mtf',
    stem: 'Zu Toxidromen:',
    items: [
      {
        text: 'Opioide verursachen Miosis und Atemdepression.',
        correct: true,
        explanation: 'Klassische Trias mit Koma.',
      },
      {
        text: 'Das anticholinerge Syndrom geht mit trockener Haut einher.',
        correct: true,
        explanation: 'Unterscheidet es vom sympathomimetischen.',
      },
      {
        text: 'Organophosphate verursachen Mydriasis.',
        correct: false,
        explanation: 'Sie verursachen Miosis.',
      },
      {
        text: 'Sympathomimetika verursachen Hyperthermie.',
        correct: true,
        explanation: 'Gefährliche Komplikation.',
      },
      {
        text: 'Bronchorrhö spricht für ein cholinerges Syndrom.',
        correct: true,
        explanation: 'Muskarinerge Wirkung.',
      },
    ],
  },
  {
    id: 'nf-mtf-12',
    type: 'mtf',
    stem: 'Zu Antidoten:',
    items: [
      {
        text: 'Naloxon wird titriert.',
        correct: true,
        explanation: 'Abrupter Entzug vermeiden.',
      },
      {
        text: 'Die Wirkung von Naloxon kann kürzer sein als die des Opioids.',
        correct: true,
        explanation: 'Renarkotisierung möglich.',
      },
      {
        text: 'Flumazenil ist bei jeder Mischintoxikation unbedenklich.',
        correct: false,
        explanation: 'Krampfanfälle möglich.',
      },
      {
        text: 'Natriumbicarbonat wird bei breitem QRS nach Trizyklika gegeben.',
        correct: true,
        explanation: 'Natriumkanalblockade.',
      },
      {
        text: 'Physostigmin wird bei Trizyklika-Vergiftung vermieden.',
        correct: true,
        explanation: 'Gefahr von Asystolie und Krampfanfällen.',
      },
    ],
  },
  {
    id: 'nf-mtf-13',
    type: 'mtf',
    stem: 'Zur Paracetamolvergiftung:',
    items: [
      {
        text: 'Der Spiegel wird frühestens 4 h nach Einnahme bestimmt.',
        correct: true,
        explanation: 'Bewertung im Nomogramm.',
      },
      {
        text: 'N-Acetylcystein füllt das Glutathion auf.',
        correct: true,
        explanation: 'Entgiftung von NAPQI.',
      },
      {
        text: 'N-Acetylcystein ist nach 8 h wirkungslos.',
        correct: false,
        explanation: 'Am wirksamsten bis 8 h, aber auch danach sinnvoll.',
      },
      {
        text: 'Ein akutes Leberversagen ist möglich.',
        correct: true,
        explanation: 'Häufige Ursache des ALV.',
      },
      {
        text: 'Die Leberschädigung beginnt meist erst nach 24 h.',
        correct: true,
        explanation: 'Initial oft symptomarm.',
      },
    ],
  },
  {
    id: 'nf-mtf-14',
    type: 'mtf',
    stem: 'Zur akzidentellen Hypothermie:',
    items: [
      {
        text: 'Unter etwa 30 °C steigt das Risiko von Kammerflimmern.',
        correct: true,
        explanation: 'Irritables Myokard.',
      },
      {
        text: 'Das Kältezittern hält bis 24 °C an.',
        correct: false,
        explanation: 'Es erlischt im mittleren Stadium.',
      },
      {
        text: 'Schonende Rettung verhindert Arrhythmien.',
        correct: true,
        explanation: 'Und den Afterdrop.',
      },
      {
        text: 'Unter 30 °C wird Adrenalin bei Reanimation zurückgehalten.',
        correct: true,
        explanation: 'Akkumulation und fehlende Wirkung.',
      },
      {
        text: 'Instabile Patienten werden in ein Zentrum mit ECLS gebracht.',
        correct: true,
        explanation: 'Erwärmung und Kreislaufunterstützung.',
      },
    ],
  },
  {
    id: 'nf-mtf-15',
    type: 'mtf',
    stem: 'Zu Ertrinken und Hitzschlag:',
    items: [
      {
        text: 'Beim Ertrinken ist die Hypoxie das Kernproblem.',
        correct: true,
        explanation: 'Beatmung hat Vorrang.',
      },
      {
        text: 'Die Unterscheidung von Süß- und Salzwasser ist therapeutisch entscheidend.',
        correct: false,
        explanation: 'Klinisch bedeutungslos.',
      },
      {
        text: 'Ein Lungenödem kann verzögert auftreten.',
        correct: true,
        explanation: 'Beobachtung über einige Stunden.',
      },
      {
        text: 'Beim Hitzschlag wirken Antipyretika gut.',
        correct: false,
        explanation: 'Der Sollwert ist nicht verstellt.',
      },
      {
        text: 'Eintauchen in kaltes Wasser ist die wirksamste Kühlung.',
        correct: true,
        explanation: 'Zeit bis zur Kühlung bestimmt die Prognose.',
      },
    ],
  },
  {
    id: 'nf-sba-1',
    type: 'sba',
    stem: 'Ein Patient auf der Normalstation hat eine Atemfrequenz von 30/min, SpO₂ 89 % und ist neu verwirrt. Was ist der nächste Schritt?',
    options: [
      'Kontrolle in 4 h',
      'Alarmierung des Notfallteams und ABCDE',
      'Sedierung mit Midazolam',
      'Anforderung eines Thoraxröntgens am nächsten Morgen',
    ],
    answer: 1,
    explanation: 'Frühwarnzeichen lösen das Notfallteam aus.',
  },
  {
    id: 'nf-sba-2',
    type: 'sba',
    stem: 'Ein Patient mit nachgewiesener Lungenembolie ist hypotensiv (75/40 mmHg) trotz Volumen. Welche Therapie ist indiziert?',
    options: ['Nur Heparin', 'Systemische Thrombolyse', 'Vena-cava-Filter allein', 'Diuretikum'],
    answer: 1,
    explanation: 'Hochrisiko-Lungenembolie.',
  },
  {
    id: 'nf-sba-3',
    type: 'sba',
    stem: 'Welches Einleitungsmittel eignet sich am besten beim intubationspflichtigen Asthmaanfall?',
    options: ['Thiopental', 'Ketamin', 'Morphin', 'Etomidat mit Atracurium'],
    answer: 1,
    explanation: 'Bronchodilatation, Kreislaufstabilität.',
  },
  {
    id: 'nf-sba-4',
    type: 'sba',
    stem: 'Ein agitierter Patient hat weite Pupillen, Tachykardie, Hyperthermie, trockene, gerötete Haut und fehlende Darmgeräusche. Welches Toxidrom liegt vor?',
    options: ['Cholinerg', 'Opioid', 'Anticholinerg', 'Sympathomimetisch', 'Sedativ-hypnotisch'],
    answer: 2,
    explanation: 'Trockene Haut und fehlende Darmgeräusche trennen es vom sympathomimetischen.',
  },
  {
    id: 'nf-sba-5',
    type: 'sba',
    stem: 'Ein Lawinenopfer im Kreislaufstillstand hat eine Kerntemperatur von 26 °C. Was ist richtig?',
    options: [
      'Adrenalin alle 3–5 min',
      'Unbegrenzte Defibrillationen',
      'Reanimation und Transport in ein Zentrum mit ECLS',
      'Reanimation sofort beenden',
    ],
    answer: 2,
    explanation: 'Unter 30 °C höchstens drei Schocks und kein Adrenalin; Wiedererwärmung mit ECLS.',
  },
  {
    id: 'nf-mtf-dka',
    type: 'mtf',
    stem: 'Zur Therapie der diabetischen Ketoazidose:',
    items: [
      {
        text: 'Vor Beginn der Insulininfusion wird das Serumkalium bestimmt.',
        correct: true,
        explanation: 'Insulin verschiebt Kalium in die Zellen; unter 3,5 mmol/l wird zuerst substituiert, sonst drohen Arrhythmien.',
      },
      {
        text: 'Die Insulininfusion wird beendet, sobald die Glukose unter 200 mg/dl fällt.',
        correct: false,
        explanation: 'Ziel ist die Beseitigung der Ketoazidose; ab etwa 250 mg/dl wird Glukose zugeführt und Insulin fortgesetzt.',
      },
      {
        text: 'Bicarbonat ist bei einem pH unter 7,2 routinemäßig indiziert.',
        correct: false,
        explanation: 'Bicarbonat ist allenfalls unter pH 6,9 vertretbar; die Azidose bessert sich unter Volumen und Insulin.',
      },
      {
        text: 'SGLT2-Hemmer können eine Ketoazidose mit nahezu normaler Glukose auslösen.',
        correct: true,
        explanation: 'Euglykäme Ketoazidose, besonders perioperativ bei Nüchternheit; Ketone und Blutgase messen.',
      },
      {
        text: 'Ein zu schneller Abfall der Osmolalität kann bei Kindern ein Hirnödem verursachen.',
        correct: true,
        explanation: 'Deshalb werden Glukose und Osmolalität langsam gesenkt und das korrigierte Natrium beobachtet.',
      },
    ],
  },
  {
    id: 'nf-mtf-kalium',
    type: 'mtf',
    stem: 'Zur Notfalltherapie der Hyperkaliämie:',
    items: [
      {
        text: 'Calcium senkt die Serumkaliumkonzentration.',
        correct: false,
        explanation: 'Calcium stabilisiert die Membran innerhalb von Minuten, das Kalium bleibt unverändert.',
      },
      {
        text: 'Insulin mit Glukose verschiebt Kalium vorübergehend in die Zellen.',
        correct: true,
        explanation: 'Etwa 10 IE mit 25 g Glukose; Wirkung über einige Stunden, Blutzucker kontrollieren.',
      },
      {
        text: 'Inhaliertes Salbutamol wirkt additiv zu Insulin.',
        correct: true,
        explanation: 'β₂-Stimulation aktiviert die Na⁺/K⁺-ATPase.',
      },
      {
        text: 'Ein breiter QRS-Komplex ist ein Spätzeichen und verlangt sofortiges Handeln.',
        correct: true,
        explanation: 'Er kann in ein Sinuswellenmuster und Kammerflimmern oder Asystolie übergehen.',
      },
      {
        text: 'Succinylcholin ist zur Notfallintubation geeignet.',
        correct: false,
        explanation: 'Succinylcholin erhöht das Kalium um etwa 0,5 mmol/l; bei Hyperkaliämie ist Rocuronium die Wahl.',
      },
    ],
  },
  {
    id: 'nf-mtf-transport',
    type: 'mtf',
    stem: 'Zum Transport von Intensivpatienten:',
    items: [
      {
        text: 'Die Mehrzahl der Transportzwischenfälle ist vermeidbar.',
        correct: true,
        explanation: 'In Analysen waren rund 90 % durch Vorbereitung, Ausrüstung und Teamqualifikation vermeidbar.',
      },
      {
        text: 'Ein Handbeatmungsbeutel ist für beatmete Patienten das Standardverfahren beim Transport.',
        correct: false,
        explanation: 'Er hält Oxygenierung und Ventilation unzuverlässig; Standard ist ein Intensivtransportrespirator, der Beutel ist Reserve.',
      },
      {
        text: 'Eine 10-l-Flasche mit 200 bar enthält etwa 2.000 l Sauerstoff.',
        correct: true,
        explanation: 'Vorrat = Volumen × Druck. Geplant wird mit mindestens der doppelten Transportzeit.',
      },
      {
        text: 'In 1.500 m Höhe dehnt sich ein Pneumothorax etwa um den Faktor 1,2 aus.',
        correct: true,
        explanation: 'Boyle-Mariotte: Der Umgebungsdruck sinkt auf etwa 85 kPa; vor dem Flug wird drainiert.',
      },
      {
        text: 'Der Transport selbst kann die Indikation für eine invasive Blutdruckmessung begründen.',
        correct: true,
        explanation: 'Die invasive Messung gilt unterwegs als sicherste Kreislaufüberwachung.',
      },
    ],
  },
  {
    id: 'nf-sba-hhs',
    type: 'sba',
    stem: 'Eine 82-jährige Typ-2-Diabetikerin ist somnolent: Glukose 1.050 mg/dl, Natrium 132 mmol/l, pH 7,36, Ketone im Urin schwach positiv, Kalium 4,8 mmol/l. Was ist der erste Therapieschritt?',
    options: [
      'Insulinbolus 10 IE i.v.',
      'Isotone Kristalloidlösung, etwa 1 l in der ersten Stunde, danach nach Kreislauf und Diurese',
      'Natriumbicarbonat',
      'Hypotone Kochsalzlösung 0,45 % rasch infundieren',
      'Furosemid zur Diuresesteigerung',
    ],
    answer: 1,
    explanation:
      'Hyperglykämisches hyperosmolares Syndrom mit großem Volumendefizit. Zuerst Volumen; Insulin folgt niedrig dosiert. Ein Insulinbolus und hypotone Lösungen senken die Osmolalität zu schnell, Bicarbonat ist ohne Azidose sinnlos, Diuretika verschlimmern die Exsikkose.',
  },
  {
    id: 'nf-sba-hypoglykaemie',
    type: 'sba',
    stem: 'Ein bekannter Alkoholiker wird bewusstlos aufgefunden, Blutzucker 32 mg/dl, kein venöser Zugang möglich. Welche Maßnahme ist am wenigsten zuverlässig?',
    options: [
      'Intraossärer Zugang und Glukose 10 %',
      'Glukagon 1 mg i.m.',
      'Thiamin vor oder mit der Glukose',
      'Atemwegssicherung nach Bewusstseinslage',
      'Wiederholte Blutzuckermessung',
    ],
    answer: 1,
    explanation:
      'Glukagon mobilisiert Leberglykogen; bei Alkoholikern und Mangelernährung sind die Speicher leer, daher wirkt es unzuverlässig. Intraossäre Glukose, Thiamin gegen die Wernicke-Enzephalopathie und Atemwegsschutz sind angemessen.',
  },
  {
    id: 'nf-sba-flug',
    type: 'sba',
    stem: 'Ein Patient mit Schädel-Hirn-Trauma, Pneumozephalus und kleinem, nicht drainiertem Pneumothorax soll per Hubschrauber verlegt werden. Was ist vor dem Flug am wichtigsten?',
    options: [
      'Nichts, da die Flughöhe gering ist',
      'Thoraxdrainage anlegen, Cuffdruck kontrollieren und eine niedrige Flughöhe absprechen',
      'Lachgas zur Sedierung',
      'FiO₂ auf 0,21 senken',
      'Hyperventilation auf paCO₂ 25 mmHg',
    ],
    answer: 1,
    explanation:
      'Eingeschlossene Gase dehnen sich mit sinkendem Umgebungsdruck aus. Ein Pneumothorax wird vor dem Flug drainiert, der Cuff kontrolliert, und bei intrakranieller Luft kann die Flughöhe begrenzt werden. Lachgas würde Gasräume zusätzlich vergrößern, starke Hyperventilation verursacht Ischämie.',
  },
]

export default questions
