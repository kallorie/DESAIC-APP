import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'rea-mtf-1',
    type: 'mtf',
    stem: 'Zu Erkennen und Basismaßnahmen beim Erwachsenen:',
    items: [
      {
        text: 'Schnappatmung schließt einen Kreislaufstillstand aus.',
        correct: false,
        explanation: 'Agonale Atmung ist in den ersten Minuten häufig und ein Zeichen des Stillstands.',
      },
      {
        text: 'Die Kompressionstiefe beträgt 5–6 cm.',
        correct: true,
        explanation: 'Bei einer Frequenz von 100–120/min.',
      },
      {
        text: 'Nach Intubation wird ohne Unterbrechung komprimiert und 10-mal pro Minute beatmet.',
        correct: true,
        explanation: 'Das Verhältnis 30:2 entfällt nach Sicherung des Atemwegs.',
      },
      {
        text: 'Die vollständige Entlastung zwischen den Kompressionen ist für den venösen Rückstrom wichtig.',
        correct: true,
        explanation: 'Unvollständige Entlastung erhöht den intrathorakalen Druck.',
      },
      {
        text: 'Mechanische Reanimationshilfen verbessern das Überleben und sind deshalb Standard.',
        correct: false,
        explanation: 'Sie sind nur angezeigt, wenn gute manuelle Kompressionen nicht möglich oder gefährlich sind.',
      },
    ],
  },
  {
    id: 'rea-mtf-2',
    type: 'mtf',
    stem: 'Zur Qualität der Thoraxkompression:',
    items: [
      {
        text: 'Der koronare Perfusionsdruck fällt in Kompressionspausen innerhalb weniger Sekunden ab.',
        correct: true,
        explanation: 'Er baut sich erst über mehrere Kompressionen wieder auf.',
      },
      {
        text: 'Pausen für Schock und Intubation sollen unter 5 s bleiben.',
        correct: true,
        explanation: 'Der Defibrillator wird während laufender Kompressionen geladen.',
      },
      {
        text: 'Ein Kompressionsanteil von 50 % gilt als ausreichend.',
        correct: false,
        explanation: 'Angestrebt wird ein Anteil über 80 %.',
      },
      {
        text: 'Ein etCO₂ von mindestens 25 mmHg ist ein pragmatisches Ziel für die Kompressionsqualität.',
        correct: true,
        explanation: 'Entspricht 3,3 kPa.',
      },
      {
        text: 'Hyperventilation während der Reanimation verbessert den venösen Rückstrom.',
        correct: false,
        explanation: 'Sie erhöht den intrathorakalen Druck und senkt den Rückstrom.',
      },
    ],
  },
  {
    id: 'rea-mtf-3',
    type: 'mtf',
    stem: 'Zu Rhythmen und Medikamenten im ALS-Algorithmus:',
    items: [
      {
        text: 'Pulslose elektrische Aktivität ist ein defibrillierbarer Rhythmus.',
        correct: false,
        explanation: 'PEA und Asystolie sind nicht defibrillierbar.',
      },
      {
        text: 'Bei Kammerflimmern wird Adrenalin 1 mg nach dem dritten Schock gegeben.',
        correct: true,
        explanation: 'Zusammen mit Amiodaron 300 mg.',
      },
      {
        text: 'Bei Asystolie wird Adrenalin 1 mg so früh wie möglich gegeben.',
        correct: true,
        explanation: 'Danach alle 3–5 min.',
      },
      {
        text: 'Nach dem fünften Schock folgen 150 mg Amiodaron.',
        correct: true,
        explanation: 'Alternativ Lidocain 50 mg.',
      },
      {
        text: 'Natriumbicarbonat wird routinemäßig nach 10 min Reanimation gegeben.',
        correct: false,
        explanation: 'Nur bei spezieller Indikation wie Hyperkaliämie oder Intoxikation mit trizyklischen Antidepressiva.',
      },
    ],
  },
  {
    id: 'rea-mtf-4',
    type: 'mtf',
    stem: 'Zur Defibrillation:',
    items: [
      {
        text: 'Der erste biphasische Schock beträgt mindestens 150 J.',
        correct: true,
        explanation: 'Bei gepulst biphasischen Geräten 130–150 J.',
      },
      {
        text: 'Nach einem Schock wird zunächst der Puls getastet.',
        correct: false,
        explanation: 'Es wird sofort für 2 min weiter komprimiert.',
      },
      {
        text: 'Bei refraktärem Kammerflimmern nach drei Schocks kann ein Wechsel auf die anteroposteriore Elektrodenlage erwogen werden.',
        correct: true,
        explanation: 'Vektorwechsel.',
      },
      {
        text: 'Die laterale Elektrode liegt in der mittleren Axillarlinie unterhalb der Achsel.',
        correct: true,
        explanation: 'Eine zu weit ventrale Lage ist ein häufiger Fehler.',
      },
      {
        text: 'Bei beobachtetem Kammerflimmern im Herzkatheterlabor können bis zu drei Schocks rasch nacheinander abgegeben werden.',
        correct: true,
        explanation: 'Sie zählen für die Medikamentengabe als erster Schock.',
      },
    ],
  },
  {
    id: 'rea-mtf-5',
    type: 'mtf',
    stem: 'Zu Atemweg, Kapnografie und reversiblen Ursachen:',
    items: [
      {
        text: 'Fehlt in der Kapnografie CO₂ nach Intubation, liegt der Tubus bis zum Beweis des Gegenteils im Ösophagus.',
        correct: true,
        explanation: 'Ein anhaltendes Kapnogramm bestätigt die tracheale Lage.',
      },
      {
        text: 'Ein niedriger etCO₂-Wert allein rechtfertigt den Abbruch der Reanimation.',
        correct: false,
        explanation: 'Er ist kein ausreichendes Abbruchkriterium.',
      },
      {
        text: 'Zu den HITS zählt der Spannungspneumothorax.',
        correct: true,
        explanation: 'Herzbeuteltamponade, Intoxikation, Thromboembolie, Spannungspneumothorax.',
      },
      {
        text: 'Nach Thrombolyse bei Lungenembolie wird die Reanimation 60–90 min fortgeführt.',
        correct: true,
        explanation: 'Die Lyse braucht Zeit, bis sie wirkt.',
      },
      {
        text: 'Medikamente werden bevorzugt endotracheal gegeben, wenn kein venöser Zugang liegt.',
        correct: false,
        explanation: 'Alternative ist der intraossäre Zugang.',
      },
    ],
  },
  {
    id: 'rea-mtf-6',
    type: 'mtf',
    stem: 'Zu Peri-Arrest-Arrhythmien:',
    items: [
      {
        text: 'Eine instabile Tachykardie wird synchronisiert kardiovertiert.',
        correct: true,
        explanation: 'Die Synchronisation vermeidet einen Schock in die vulnerable Phase.',
      },
      {
        text: 'Atropin wird bei Bradykardie mit Warnzeichen mit 0,5 mg dosiert und bis 3 mg wiederholt.',
        correct: true,
        explanation: 'Danach Katecholamine oder Schrittmacher.',
      },
      {
        text: 'Nach Herztransplantation ist Atropin besonders wirksam.',
        correct: false,
        explanation: 'Das Herz ist denerviert; Atropin wirkt nicht und kann gefährlich sein.',
      },
      {
        text: 'Bei höhergradigem AV-Block mit breiten Kammerkomplexen wird Atropin empfohlen.',
        correct: false,
        explanation: 'Der Block liegt unterhalb des AV-Knotens; Schrittmacherstimulation ist angezeigt.',
      },
      {
        text: 'Adenosin kann bei regelmäßiger Schmalkomplextachykardie Vorhofflattern demaskieren.',
        correct: true,
        explanation: 'Durch kurzzeitigen AV-Block.',
      },
    ],
  },
  {
    id: 'rea-mtf-7',
    type: 'mtf',
    stem: 'Zur Postreanimationsbehandlung und Prognose:',
    items: [
      {
        text: 'Nach ROSC wird eine SpO₂ von 94–98 % angestrebt.',
        correct: true,
        explanation: 'Hypoxämie und Hyperoxämie werden vermieden.',
      },
      {
        text: 'Eine Hypokapnie verbessert die zerebrale Perfusion.',
        correct: false,
        explanation: 'Sie verengt die Hirngefäße; Ziel ist Normokapnie.',
      },
      {
        text: 'Bei komatösen Patienten wird die Temperatur für 36–72 h bei höchstens 37,5 °C gehalten.',
        correct: true,
        explanation: 'Fiebervermeidung.',
      },
      {
        text: 'Die neurologische Prognose wird frühestens 72 h nach ROSC beurteilt.',
        correct: true,
        explanation: 'Nach Ausschluss von Störfaktoren wie Sedierung.',
      },
      {
        text: 'Ein einzelner erhöhter NSE-Wert genügt für die Feststellung einer ungünstigen Prognose.',
        correct: false,
        explanation: 'Die Beurteilung ist multimodal; mindestens zwei Prädiktoren sind erforderlich.',
      },
    ],
  },
  {
    id: 'rea-sba-1',
    type: 'sba',
    stem: 'Während einer Narkose tritt Kammerflimmern auf. Nach dem dritten erfolglosen Schock wird weiter komprimiert. Welche Medikation ist jetzt angezeigt?',
    options: [
      'Adrenalin 1 mg und Amiodaron 300 mg i. v.',
      'Amiodaron 150 mg i. v. allein',
      'Atropin 3 mg i. v.',
      'Adrenalin 1 mg i. v. allein, Amiodaron erst nach dem fünften Schock',
      'Natriumbicarbonat 100 mmol i. v.',
    ],
    answer: 0,
    explanation:
      'Nach dem dritten Schock werden Adrenalin 1 mg und Amiodaron 300 mg gegeben, nach dem fünften Schock folgen weitere 150 mg Amiodaron. Atropin hat in der Reanimation keinen Platz, Bicarbonat nur bei spezieller Indikation.',
  },
  {
    id: 'rea-sba-2',
    type: 'sba',
    stem: 'Ein Patient wird nach Intubation reanimiert. Das etCO₂ beträgt 12 mmHg bei laufender Kompression. Was ist die sinnvollste Konsequenz?',
    options: [
      'Reanimation beenden',
      'Kompressionsqualität prüfen und Helfer wechseln',
      'Tubus sofort entfernen, obwohl eine Kurve sichtbar ist',
      'Beatmungsfrequenz auf 30/min erhöhen',
      'Adrenalindosis auf 5 mg erhöhen',
    ],
    answer: 1,
    explanation:
      'Ein niedriger etCO₂-Wert bei vorhandener Kurve spricht für unzureichenden Lungenblutfluss, meist durch schwache Kompressionen oder Ermüdung. Ziel sind mindestens 25 mmHg. Ein niedriger Wert allein ist kein Abbruchkriterium; Hyperventilation verschlechtert den Rückstrom, und hohe Adrenalindosen werden nicht empfohlen.',
  },
  {
    id: 'rea-sba-3',
    type: 'sba',
    stem: 'Eine Schwangere in der 32. Woche erleidet einen Kreislaufstillstand. Welche Maßnahme ist neben Standard-ALS besonders wichtig?',
    options: [
      'Rechtsseitenlage um 90°',
      'Manuelle Linksverlagerung des Uterus und frühe Vorbereitung der Notsectio',
      'Verzicht auf Defibrillation wegen des Feten',
      'Halbierung der Adrenalindosis',
      'Kompressionen nur nach Rückkehr des Spontankreislaufs',
    ],
    answer: 1,
    explanation:
      'Der Uterus komprimiert in Rückenlage die Vena cava; er wird manuell nach links verlagert. Gelingt kein rascher Spontankreislauf, soll die Notsectio innerhalb von etwa 5 min erfolgen. Defibrillation und Medikamente werden wie üblich eingesetzt.',
  },
  {
    id: 'rea-mtf-trauma',
    type: 'mtf',
    stem: 'Zum traumatischen Kreislaufstillstand:',
    items: [
      {
        text: 'Die Thoraxkompression hat Vorrang vor der Behandlung der reversiblen Ursachen.',
        correct: false,
        explanation: 'In einem leeren Kreislauf erzeugt sie kaum Auswurf; Blutstillung, Oxygenierung und Entlastung laufen parallel und zuerst.',
      },
      {
        text: 'Beim beatmeten Patienten ist die beidseitige Thorakostomie zuverlässiger als die Nadeldekompression.',
        correct: true,
        explanation: 'Die Nadel ist oft zu kurz oder verlegt sich; die Thorakostomie entlastet sicher und wird anschließend mit Drainagen versorgt.',
      },
      {
        text: 'Die Hypovolämie wird bevorzugt mit großen Mengen Kristalloid behandelt.',
        correct: false,
        explanation: 'Behandelt wird mit Erythrozyten und Plasma; Kristalloide verdünnen die Gerinnung und verschlechtern das Ergebnis.',
      },
      {
        text: 'Adrenalin in voller Dosis steht beim blutenden Patienten nicht im Vordergrund.',
        correct: true,
        explanation: 'Es verengt Gefäße, füllt aber kein Gefäßbett, und kann die Gewebedurchblutung weiter senken.',
      },
      {
        text: 'Die Notfallthorakotomie hat auch 30 min nach Pulsverlust noch Aussicht auf Erfolg.',
        correct: false,
        explanation: 'Das Fenster reicht etwa 15 min beim penetrierenden Thoraxtrauma und etwa 10 min sonst.',
      },
    ],
  },
  {
    id: 'rea-sba-thorakotomie',
    type: 'sba',
    stem: 'Ein Patient mit Stichverletzung links parasternal verliert vor Ihren Augen den Puls. Was ist die wirksamste Maßnahme?',
    options: [
      'Adrenalin 1 mg intravenös und Fortführung der Kompressionen.',
      'Notfallthorakotomie mit Eröffnung des Perikards.',
      'Perikardpunktion unter Ultraschallsicht.',
      'Zwei Liter kristalloide Lösung im Druckbeutel.',
      'Defibrillation mit 200 Joule biphasisch.',
    ],
    answer: 1,
    explanation:
      'Die Stichverletzung nahe am Herzen spricht für eine Tamponade. Geronnenes Blut lässt sich nicht punktieren; die Thorakotomie mit Perikarderöffnung ist innerhalb des Zeitfensters von etwa 15 min die Maßnahme mit der besten Überlebensaussicht.',
  },
  {
    id: 'rea-mtf-herzchirurgie',
    type: 'mtf',
    stem: 'Zum Kreislaufstillstand nach herzchirurgischem Eingriff:',
    items: [
      {
        text: 'Bei beobachtetem Kammerflimmern werden drei Schocks hintereinander abgegeben, bevor komprimiert wird.',
        correct: true,
        explanation: 'Der Stillstand ist monitorüberwacht und die Erfolgsaussicht sofortiger Schocks hoch; die Kompression kann frische Anastomosen schädigen.',
      },
      {
        text: 'Bei Asystolie wird zuerst der epikardiale Schrittmacher geprüft.',
        correct: true,
        explanation: 'Eine Betriebsart ohne Stimulation oder ein gelöstes Kabel sind häufige und sofort behebbare Ursachen; DOO oder VVO einstellen.',
      },
      {
        text: 'Adrenalin wird routinemäßig als 1-mg-Bolus gegeben.',
        correct: false,
        explanation: 'Der schlagartige Widerstandsanstieg belastet frische Nähte; Katecholamine werden klein und titriert gegeben.',
      },
      {
        text: 'Die Resternotomie soll innerhalb von etwa 5 min erfolgen, wenn die Erstmaßnahmen erfolglos bleiben.',
        correct: true,
        explanation: 'Dafür liegt ein Set auf der Station bereit und die Rollen im Team sind vorher verteilt.',
      },
      {
        text: 'Eine Tamponade nach Herzchirurgie wird zuverlässig durch Punktion entlastet.',
        correct: false,
        explanation: 'Das Blut ist meist geronnen und im Echokardiogramm schwer zu sehen; es muss offen ausgeräumt werden.',
      },
    ],
  },
  {
    id: 'rea-sba-resternotomie',
    type: 'sba',
    stem: 'Vier Stunden nach aortokoronarer Bypassoperation fällt der Patient in eine Asystolie. Der Schrittmacher ist geprüft, zwei Minuten Reanimation bleiben erfolglos. Was geschieht als Nächstes?',
    options: [
      'Adrenalin 1 mg intravenös wiederholen.',
      'Vorbereitung und Durchführung der Resternotomie am Bett.',
      'Transport in den Operationssaal zur Reexploration.',
      'Perikardpunktion unter Ultraschallsicht.',
      'Thrombolyse wegen vermuteten Graftverschlusses.',
    ],
    answer: 1,
    explanation:
      'Das Zeitziel der Resternotomie liegt bei etwa fünf Minuten und sie erfolgt am Bett, weil der Transport zu lange dauert. Sie erlaubt die Entlastung einer Tamponade, die Blutstillung und die offene Herzdruckmassage.',
  },
]

export default questions
