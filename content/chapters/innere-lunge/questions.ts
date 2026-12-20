import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'il-mtf-asthma',
    type: 'mtf',
    stem: 'Zur Narkoseführung bei Asthma bronchiale:',
    items: [
      { text: 'Propofol wirkt bronchodilatatorisch.', correct: true, explanation: 'Im Gegensatz zu Thiopental in niedriger Dosis.' },
      { text: 'Atracurium ist wegen Histaminfreisetzung ungünstig.', correct: true, explanation: 'Auch Mivacurium; Cisatracurium setzt kaum Histamin frei.' },
      { text: 'Die Larynxmaske reizt die Atemwege stärker als ein Endotrachealtubus.', correct: false, explanation: 'Sie reizt weniger, weil sie die Trachea nicht berührt.' },
      { text: 'Inhalative Steroide werden am Operationstag fortgeführt.', correct: true, explanation: 'Die Dauertherapie wird nicht unterbrochen.' },
      { text: 'Desfluran ist wegen seiner bronchodilatatorischen Wirkung das bevorzugte Volatile.', correct: false, explanation: 'Desfluran reizt die Atemwege in höherer Konzentration; Sevofluran ist bevorzugt.' },
    ],
  },
  {
    id: 'il-mtf-bronchospasmus',
    type: 'mtf',
    stem: 'Zeichen eines intraoperativen Bronchospasmus unter volumenkontrollierter Beatmung sind:',
    items: [
      { text: 'Steigender Spitzendruck', correct: true, explanation: 'Bei gleichem Volumen steigt der Widerstand.' },
      { text: 'Ansteigendes Plateau im Kapnogramm', correct: true, explanation: 'Haifischflossenform durch ungleichmäßige Entleerung.' },
      { text: 'Fehlendes Giemen schließt einen schweren Bronchospasmus aus', correct: false, explanation: 'Bei stiller Lunge fehlt das Giemen, weil kaum Luft fließt.' },
      { text: 'Abfall des Blutdrucks bei dynamischer Überblähung', correct: true, explanation: 'Der intrathorakale Druck behindert den venösen Rückfluss.' },
      { text: 'Abfallender endexspiratorischer Lungendruck', correct: false, explanation: 'Er steigt durch intrinsischen PEEP.' },
    ],
  },
  {
    id: 'il-mtf-copd',
    type: 'mtf',
    stem: 'Zur COPD:',
    items: [
      { text: 'Die Diagnose erfordert einen Tiffeneau-Index unter 0,7 nach Bronchodilatation.', correct: true, explanation: 'Diagnosekriterium der COPD nach GOLD.' },
      { text: 'GOLD 3 entspricht einer FEV₁ von 30–49 % des Solls.', correct: true, explanation: 'GOLD 1 ≥ 80 %, 2: 50–79 %, 3: 30–49 %, 4 < 30 %.' },
      { text: 'Beim Emphysem ist die Diffusionskapazität erhöht.', correct: false, explanation: 'Sie ist durch Verlust von Gasaustauschfläche vermindert.' },
      { text: 'Bei chronischer Hyperkapnie wird die Sättigung postoperativ auf 88–92 % titriert.', correct: true, explanation: 'Unkontrollierter Sauerstoff verstärkt die Hyperkapnie.' },
      { text: 'Lachgas ist bei Bullae unbedenklich.', correct: false, explanation: 'Es diffundiert in Bullae und vergrößert sie.' },
    ],
  },
  {
    id: 'il-mtf-beatmung',
    type: 'mtf',
    stem: 'Beatmung eines Patienten mit schwerer Obstruktion:',
    items: [
      { text: 'Die Exspirationszeit wird verlängert.', correct: true, explanation: 'I:E 1:3 bis 1:4.' },
      { text: 'Eine hohe Atemfrequenz senkt den intrinsischen PEEP.', correct: false, explanation: 'Sie verkürzt die Exspiration und erhöht ihn.' },
      { text: 'Eine permissive Hyperkapnie wird akzeptiert.', correct: true, explanation: 'Solange der pH über etwa 7,20 bleibt.' },
      { text: 'Eine kurze Diskonnektion kann bei Hypotonie durch Überblähung helfen.', correct: true, explanation: 'Die Lunge entleert sich, der venöse Rückfluss steigt.' },
      { text: 'Der intrinsische PEEP wird mit einem endinspiratorischen Halt gemessen.', correct: false, explanation: 'Mit einem endexspiratorischen Okklusionshalt.' },
    ],
  },
  {
    id: 'il-mtf-restriktion',
    type: 'mtf',
    stem: 'Zu restriktiven Lungenerkrankungen:',
    items: [
      { text: 'Die totale Lungenkapazität ist vermindert.', correct: true, explanation: 'Definitionsgemäß.' },
      { text: 'Der Tiffeneau-Index ist typischerweise erniedrigt.', correct: false, explanation: 'Er ist normal oder erhöht.' },
      { text: 'Bei Lungenfibrose ist die Diffusionskapazität vermindert.', correct: true, explanation: 'Verdickte alveolokapilläre Membran.' },
      { text: 'Eine hohe FiO₂ kann bei idiopathischer Lungenfibrose eine akute Exazerbation begünstigen.', correct: true, explanation: 'Deshalb FiO₂ so niedrig wie möglich.' },
      { text: 'Bei Kyphoskoliose hängt die Einschränkung vom Cobb-Winkel ab.', correct: true, explanation: 'Ab etwa 60° messbar, ab etwa 100° Hypoventilation und Cor pulmonale.' },
    ],
  },
  {
    id: 'il-mtf-cf',
    type: 'mtf',
    stem: 'Zur Mukoviszidose:',
    items: [
      { text: 'Sie wird autosomal-dominant vererbt.', correct: false, explanation: 'Autosomal-rezessiv.' },
      { text: 'Ursache ist ein Defekt eines Chloridkanals.', correct: true, explanation: 'Der CFTR-Kanal transportiert Chlorid.' },
      { text: 'Anticholinergika in hoher Dosis dicken das Sekret ein.', correct: true, explanation: 'Daher zurückhaltend.' },
      { text: 'Ein Pneumothorax ist eine typische Komplikation.', correct: true, explanation: 'Durch Ruptur subpleuraler Blasen.' },
      { text: 'Diabetes und Leberzirrhose sind häufige extrapulmonale Manifestationen.', correct: true, explanation: 'CF-assoziierter Diabetes und biliäre Zirrhose.' },
    ],
  },
  {
    id: 'il-mtf-raucher',
    type: 'mtf',
    stem: 'Zum Rauchen vor elektiven Eingriffen:',
    items: [
      { text: 'Eine Abstinenz von 12–24 h senkt das COHb deutlich.', correct: true, explanation: 'Halbwertszeit unter Raumluft 4–6 h.' },
      { text: 'Ein Rauchstopp kurz vor dem Eingriff erhöht das Komplikationsrisiko.', correct: false, explanation: 'Diese Annahme ist widerlegt.' },
      { text: 'Das Pulsoxymeter unterscheidet COHb von Oxyhämoglobin.', correct: false, explanation: 'Zwei Wellenlängen erkennen COHb als O₂Hb.' },
      { text: 'Der Nutzen für Wundkomplikationen zeigt sich nach etwa 4 Wochen.', correct: true, explanation: 'Für pulmonale Komplikationen nach etwa 8 Wochen.' },
      { text: 'Kohlenmonoxid verschiebt die Sauerstoffbindungskurve nach links.', correct: true, explanation: 'Und erschwert die Abgabe im Gewebe.' },
    ],
  },
  {
    id: 'il-mtf-ppc',
    type: 'mtf',
    stem: 'Zur Prävention postoperativer pulmonaler Komplikationen:',
    items: [
      { text: 'Atelektasen entstehen bei fast allen Patienten innerhalb von Minuten nach Einleitung.', correct: true, explanation: 'Durch Kompression, Resorption und Tonusverlust.' },
      { text: 'Die Vitalkapazität sinkt nach Oberbaucheingriffen auf etwa die Hälfte.', correct: true, explanation: 'Durch Zwerchfelldysfunktion und Schmerz.' },
      { text: 'Restrelaxierung ist ein Risikofaktor.', correct: true, explanation: 'Vermeidbar durch Messung und Antagonisierung.' },
      { text: 'Ein Tidalvolumen von 10–12 ml/kg Idealgewicht ist lungenprotektiv.', correct: false, explanation: 'Lungenprotektiv sind 6–8 ml/kg.' },
      { text: 'Thorakale Epiduralanalgesie kann pulmonale Komplikationen nach Oberbaucheingriffen verringern.', correct: true, explanation: 'Durch bessere Analgesie und weniger Opioid.' },
    ],
  },
  {
    id: 'il-sba-copd-o2',
    type: 'sba',
    stem: 'Ein Patient mit COPD und chronischer Hyperkapnie wird im Aufwachraum mit 10 l/min Sauerstoff über Maske somnolent; paCO₂ 9,3 kPa (70 mmHg). Was ist der wichtigste Mechanismus?',
    options: [
      'Ausschließlich Verlust des hypoxischen Atemantriebs',
      'Aufhebung der hypoxischen Vasokonstriktion mit mehr Totraumventilation und Haldane-Effekt',
      'Zunahme der Kohlendioxidproduktion durch Sauerstoff',
      'Bronchospasmus durch kalte Gase',
      'Sauerstofftoxizität der Alveolen',
    ],
    answer: 1,
    explanation:
      'Die Verschlechterung des Ventilations-Perfusions-Verhältnisses und der Haldane-Effekt sind die Hauptmechanismen; der Verlust des Atemantriebs trägt nur einen kleineren Teil bei. Konsequenz ist eine titrierte Sauerstoffgabe auf 88–92 %.',
  },
  {
    id: 'il-sba-asthma-ext',
    type: 'sba',
    stem: 'Bei einer Patientin mit Asthma, Larynxmaske und problemloser Narkose zur Knie-Arthroskopie: Welches Vorgehen bei der Ausleitung ist am günstigsten?',
    options: [
      'Entfernung der Larynxmaske im Exzitationsstadium',
      'Entfernung in tiefer Narkose bei freiem Atemweg oder vollständig wach',
      'Gabe von Neostigmin zur Sicherheit',
      'Wechsel auf Endotrachealtubus zur Ausleitung',
      'Routinemäßige Gabe von Theophyllin',
    ],
    answer: 1,
    explanation:
      'Gefährlich ist das Exzitationsstadium. Ohne Relaxans ist Neostigmin unnötig und kann Bronchokonstriktion fördern; Theophyllin hat keinen Platz in der Routine.',
  },
  {
    id: 'il-sba-auto-peep',
    type: 'sba',
    stem: 'Kurz nach Intubation eines Patienten mit schwerer COPD fällt der Blutdruck auf 70/40 mmHg. Die Atemfrequenz ist auf 20/min eingestellt, die Exspirationsflusskurve erreicht vor dem nächsten Atemzug nicht die Nulllinie. Was ist die beste sofortige Maßnahme?',
    options: ['Externen PEEP auf 15 cmH₂O erhöhen', 'Kurz vom Beatmungsgerät diskonnektieren und Atemfrequenz senken', 'Volumenbolus von 2 l', 'Dobutamin beginnen', 'Tidalvolumen erhöhen'],
    answer: 1,
    explanation:
      'Die dynamische Überblähung behindert den venösen Rückfluss. Diskonnektion entleert die Lunge, eine niedrigere Frequenz verlängert die Exspiration. Ein hoher externer PEEP über dem intrinsischen PEEP und ein größeres Tidalvolumen verschärfen die Überblähung.',
  },
  {
    id: 'il-mtf-ph',
    type: 'mtf',
    stem: 'Zur pulmonalen Hypertonie:',
    items: [
      {
        text: 'Ein mittlerer Pulmonalisdruck über 20 mmHg mit einem Widerstand über 2 Wood-Einheiten erfüllt die Definition.',
        correct: true,
        explanation: 'So lautet die hämodynamische Definition seit 2022; gemessen wird im Rechtsherzkatheter.',
      },
      {
        text: 'Ein Verschlussdruck über 15 mmHg spricht für eine Ursache im linken Herzen.',
        correct: true,
        explanation: 'Damit liegt eine postkapilläre Form vor, meist Gruppe 2.',
      },
      {
        text: 'Bei Gruppe 2 ist eine gezielte pulmonale Vasodilatation angezeigt.',
        correct: false,
        explanation: 'Das linke Herz kann den vermehrten Rückfluss nicht aufnehmen; es droht ein Lungenödem.',
      },
      {
        text: 'Die gezielte Therapie wird vor einem Eingriff pausiert.',
        correct: false,
        explanation: 'Sie wird fortgeführt; das Absetzen von intravenösem Prostazyklin ist lebensgefährlich.',
      },
      {
        text: 'Eine hohe Spinalanästhesie ist wegen der Sympathikolyse gefährlich.',
        correct: true,
        explanation: 'Der systemische Druck bricht weg, während der pulmonale Widerstand bleibt; dann beginnt die Spirale aus Ischämie des rechten Ventrikels.',
      },
    ],
  },
  {
    id: 'il-sba-ph',
    type: 'sba',
    stem: 'Welche Maßnahme senkt den pulmonalen Gefäßwiderstand am zuverlässigsten?',
    options: [
      'Höherer PEEP zur Rekrutierung.',
      'Behebung von Hypoxie, Hyperkapnie und Azidose.',
      'Großzügige Volumengabe.',
      'Milde Hypothermie.',
      'Lachgas in höherer Konzentration.',
    ],
    answer: 1,
    explanation:
      'Hypoxie ist über die hypoxische pulmonale Vasokonstriktion der stärkste Reiz, Hyperkapnie und Azidose verstärken ihn. Hoher PEEP, Hypothermie und Lachgas steigern den Widerstand, Volumen überdehnt den rechten Ventrikel.',
  },
  {
    id: 'il-mtf-pleura',
    type: 'mtf',
    stem: 'Zu Pleuraerguss und Pneumothorax:',
    items: [
      {
        text: 'Für ein Exsudat müssen alle drei Light-Kriterien erfüllt sein.',
        correct: false,
        explanation: 'Ein erfülltes Kriterium genügt; die Regel ist bewusst empfindlich.',
      },
      {
        text: 'Ein pH unter 7,2 im Erguss spricht für einen komplizierten Verlauf.',
        correct: true,
        explanation: 'Zusammen mit niedriger Glukose oder Keimnachweis ist eine Drainage nötig, eine Punktion genügt nicht.',
      },
      {
        text: 'Es können gefahrlos drei Liter in einer Sitzung abgelassen werden.',
        correct: false,
        explanation: 'Oberhalb von etwa 1,5 Litern droht ein Reexpansionsödem; abgelassen wird langsam und in Portionen.',
      },
      {
        text: 'Vorhandenes Pleuragleiten im Ultraschall schließt einen Pneumothorax an dieser Stelle praktisch aus.',
        correct: true,
        explanation: 'Fehlendes Gleiten mit Lungenpunkt beweist ihn umgekehrt.',
      },
      {
        text: 'Bei einem Luftleck wird die Drainage zum Transport abgeklemmt.',
        correct: false,
        explanation: 'Dann kann ein Spannungspneumothorax entstehen; die Drainage bleibt offen und das System unterhalb des Brustkorbs.',
      },
    ],
  },
  {
    id: 'il-sba-pleura',
    type: 'sba',
    stem: 'Ein einseitiger Erguss zeigt einen Eiweißquotienten von 0,42, einen LDH-Quotienten von 0,71 und eine LDH von 180 U/l bei einer oberen Serumnorm von 250 U/l. Wie ordnen Sie ihn ein?',
    options: [
      'Transsudat, weil der Eiweißquotient unter 0,5 liegt.',
      'Exsudat, weil der LDH-Quotient über 0,6 liegt.',
      'Transsudat, weil die LDH im Erguss unter der Serumnorm liegt.',
      'Nicht beurteilbar ohne Zytologie.',
      'Exsudat, weil alle drei Kriterien erfüllt sind.',
    ],
    answer: 1,
    explanation:
      'Ein erfülltes Kriterium genügt. Der LDH-Quotient von 0,71 liegt über 0,6, also handelt es sich um ein Exsudat; die beiden anderen Kriterien sind nicht erfüllt (180 U/l liegen unter zwei Dritteln von 250 U/l).',
  },
]

export default questions
