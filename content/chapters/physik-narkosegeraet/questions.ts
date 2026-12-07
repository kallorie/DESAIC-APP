import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'narkosegeraet-mtf-1',
    type: 'mtf',
    stem: 'Zu Gasversorgung und Druckgasflaschen:',
    items: [
      {
        text: 'Ein Druckminderer liefert einen weitgehend konstanten Ausgangsdruck, unabhängig vom Füllstand der Flasche.',
        correct: true,
        explanation: 'Eine federbelastete Membran regelt das Ventil gegen den Ausgangsdruck; der Arbeitsdruck bleibt bis kurz vor der Entleerung stabil.',
      },
      {
        text: 'Eine 10-Liter-Sauerstoffflasche mit 100 bar enthält rund 1000 Liter Gas bei Atmosphärendruck.',
        correct: true,
        explanation: 'Nach Boyle-Mariotte ist der Gasvorrat Wasservolumen mal Fülldruck: 10 L × 100 bar = 1000 L.',
      },
      {
        text: 'Das Pin-Index-System verhindert den Anschluss einer falschen Flasche an das Narkosegerät.',
        correct: true,
        explanation: 'Stifte und Bohrungen sind für jedes Gas unterschiedlich angeordnet und machen eine Verwechslung mechanisch unmöglich.',
      },
      {
        text: 'Der Manometerdruck einer Lachgasflasche zeigt ihren Füllstand ebenso zuverlässig an wie bei Sauerstoff.',
        correct: false,
        explanation: 'Lachgas liegt flüssig vor; der Druck bleibt konstant, bis die Flüssigkeit verbraucht ist. Der Inhalt wird durch Wägung bestimmt.',
      },
      {
        text: 'Die zentrale Gasversorgung arbeitet mit demselben Druck wie eine volle Sauerstoffflasche.',
        correct: false,
        explanation: 'Die zentrale Versorgung liefert etwa 5 bar, eine volle Flasche bis zu 200 bar.',
      },
    ],
  },
  {
    id: 'narkosegeraet-mtf-2',
    type: 'mtf',
    stem: 'Zum Rotameter:',
    items: [
      {
        text: 'Das Rotameter ist ein Flowmeter mit variabler Öffnung und konstanter Druckdifferenz.',
        correct: true,
        explanation: 'Der Schwimmer steigt, bis der Ringspalt groß genug ist; die Druckdifferenz entspricht stets seinem Gewicht pro Fläche.',
      },
      {
        text: 'Bei niedrigem Fluss hängt die Anzeige vor allem von der Viskosität des Gases ab.',
        correct: true,
        explanation: 'Im engen, rohrähnlichen Ringspalt ist die Strömung laminar und damit viskositätsabhängig.',
      },
      {
        text: 'Bei hohem Fluss hängt die Anzeige vor allem von der Dichte des Gases ab.',
        correct: true,
        explanation: 'Im weiten, blendenähnlichen Ringspalt ist die Strömung turbulent und damit dichteabhängig.',
      },
      {
        text: 'Ein Rotameter kann ohne Fehler für jedes beliebige Gas verwendet werden.',
        correct: false,
        explanation: 'Wegen der Abhängigkeit von Viskosität und Dichte ist jedes Rotameter für ein bestimmtes Gas kalibriert.',
      },
      {
        text: 'Sauerstoff wird dem Sammelrohr traditionell als erstes Gas, also am weitesten stromaufwärts, zugeführt.',
        correct: false,
        explanation: 'Sauerstoff wird als letztes Gas stromabwärts zugeführt, damit ein Leck in einem anderen Rotameter kein hypoxisches Gemisch erzeugt.',
      },
    ],
  },
  {
    id: 'narkosegeraet-mtf-3',
    type: 'mtf',
    stem: 'Zu Verdampfern:',
    items: [
      {
        text: 'Im Bypass-Verdampfer durchströmt nur ein kleiner Teil des Frischgases die Verdampferkammer.',
        correct: true,
        explanation: 'Das Kammergas ist gesättigt (für Sevofluran etwa 21 %) und wird durch den Bypassstrom auf die Zielkonzentration verdünnt.',
      },
      {
        text: 'Die Verdunstung kühlt die Flüssigkeit und senkt ohne Kompensation die abgegebene Konzentration.',
        correct: true,
        explanation: 'Mit der Temperatur sinkt der Sättigungsdampfdruck; die Temperaturkompensation vergrößert deshalb den Kammeranteil.',
      },
      {
        text: 'Desfluran wird wegen seines Siedepunkts nahe Raumtemperatur in einem beheizten, druckgeregelten Verdampfer dosiert.',
        correct: true,
        explanation: 'Der Verdampfer erwärmt Desfluran auf etwa 39 °C bei rund 2 bar und mischt den reinen Dampf dosiert zu.',
      },
      {
        text: 'Ein für Sevofluran kalibrierter Verdampfer gibt mit Isofluran befüllt eine niedrigere Konzentration ab.',
        correct: false,
        explanation: 'Isofluran hat den höheren Dampfdruck; bei gleichem Kammeranteil entsteht eine höhere Konzentration.',
      },
      {
        text: 'Für dieselbe Zielkonzentration benötigt eine Substanz mit höherem Dampfdruck einen größeren Kammeranteil.',
        correct: false,
        explanation: 'Je höher der Dampfdruck, desto konzentrierter das Kammergas und desto kleiner der nötige Kammeranteil.',
      },
    ],
  },
  {
    id: 'narkosegeraet-mtf-4',
    type: 'mtf',
    stem: 'Zu den Atemsystemen:',
    items: [
      {
        text: 'Mapleson A (Magill) ist bei Spontanatmung das effizienteste halboffene System.',
        correct: true,
        explanation: 'Bei Spontanatmung genügt ein Frischgasfluss etwa in Höhe des Atemminutenvolumens.',
      },
      {
        text: 'Mapleson D bzw. das Bain-System eignet sich gut für kontrollierte Beatmung.',
        correct: true,
        explanation: 'Mit patientennahem Frischgaseinlass genügt bei kontrollierter Beatmung das Ein- bis Zweifache des Atemminutenvolumens.',
      },
      {
        text: 'Im Kreissystem liegt der Frischgaseinlass hinter dem CO₂-Absorber.',
        correct: true,
        explanation: 'So passiert das Frischgas nicht den Absorber und gelangt direkt in den Inspirationsschenkel.',
      },
      {
        text: 'In halboffenen Mapleson-Systemen wird CO₂ durch einen Absorber entfernt.',
        correct: false,
        explanation: 'Mapleson-Systeme haben keinen Absorber; Rückatmung wird allein durch einen ausreichenden Frischgasfluss verhindert.',
      },
      {
        text: 'Ausgetrockneter Atemkalk ist unbedenklich, da die Absorption ohne Wasser abläuft.',
        correct: false,
        explanation: 'Die Absorption benötigt Wasser; trockener Kalk bildet mit Desfluran Kohlenmonoxid und mit Sevofluran vermehrt Compound A.',
      },
    ],
  },
  {
    id: 'narkosegeraet-mtf-5',
    type: 'mtf',
    stem: 'Zu Atemwegsdrücken und Zeitkonstante bei Beatmung:',
    items: [
      {
        text: 'Der Plateaudruck enthält keinen resistiven Anteil.',
        correct: true,
        explanation: 'Während der endinspiratorischen Pause fließt kein Gas; übrig bleiben PEEP und elastischer Anteil.',
      },
      {
        text: 'Ein Bronchospasmus erhöht bei volumenkontrollierter Beatmung vor allem den Spitzendruck.',
        correct: true,
        explanation: 'Die Resistance steigt, damit der resistive Anteil; der Plateaudruck bleibt annähernd gleich.',
      },
      {
        text: 'Nach drei Zeitkonstanten sind etwa 95 % des Volumens ausgeatmet.',
        correct: true,
        explanation: 'Nach einer Zeitkonstante 63 %, nach drei 95 %, nach fünf über 99 %.',
      },
      {
        text: 'Eine niedrigere Compliance verlängert die Zeitkonstante der Exspiration.',
        correct: false,
        explanation: 'τ = R · C; eine steife Lunge verkürzt die Zeitkonstante.',
      },
      {
        text: 'Gegen Air Trapping hilft am besten eine Erhöhung der Atemfrequenz.',
        correct: false,
        explanation: 'Eine höhere Frequenz verkürzt die Exspirationszeit und verstärkt Air Trapping; nötig ist eine längere Exspirationszeit.',
      },
    ],
  },
  {
    id: 'narkosegeraet-mtf-6',
    type: 'mtf',
    stem: 'Zu den Sicherheitseinrichtungen des Narkosegeräts:',
    items: [
      {
        text: 'Das Sauerstoffmangelsignal wird durch den abfallenden Sauerstoffdruck selbst ausgelöst.',
        correct: true,
        explanation: 'Der Alarm bezieht seine Energie aus dem Sauerstoffdruck und funktioniert damit auch ohne Stromversorgung.',
      },
      {
        text: 'Die Lachgassperre unterbricht den Lachgasfluss bei unzureichendem Sauerstoffdruck.',
        correct: true,
        explanation: 'Lachgas kann so nicht ohne Sauerstoff zugeführt werden.',
      },
      {
        text: 'Ein Hypoxieschutz stellt im Frischgas einen Sauerstoffanteil von mindestens 25 % sicher.',
        correct: true,
        explanation: 'Mechanische oder pneumatische Kopplung von Lachgas- und Sauerstofffluss.',
      },
      {
        text: 'Mit Hypoxieschutz ist die inspiratorische Sauerstoffmessung entbehrlich.',
        correct: false,
        explanation: 'Der Hypoxieschutz versagt bei Zumischung eines dritten Gases oder bei Lecks hinter dem Flowmeter; die FiO₂-Messung bleibt unverzichtbar.',
      },
      {
        text: 'Mehrere Verdampfer dürfen gleichzeitig geöffnet sein, sofern sie unterschiedliche Substanzen enthalten.',
        correct: false,
        explanation: 'Eine Verriegelung lässt nur einen Verdampfer gleichzeitig zu, um eine Überdosierung zu verhindern.',
      },
    ],
  },
  {
    id: 'narkosegeraet-sba-1',
    type: 'sba',
    stem: 'Unter volumenkontrollierter Beatmung steigt der Spitzendruck von 22 auf 38 cmH₂O, der Plateaudruck bleibt bei 17 cmH₂O. Welche Ursache ist am wahrscheinlichsten?',
    options: ['Abgeknickter Endotrachealtubus', 'Spannungspneumothorax', 'Endobronchiale Intubation', 'Pneumoperitoneum', 'Nachlassende Relaxierung mit Pressen'],
    answer: 0,
    explanation:
      'Steigt nur der Spitzendruck bei unverändertem Plateaudruck, hat allein der resistive Anteil (R · Flow) zugenommen; die Compliance ist unverändert. Das spricht für ein Widerstandsproblem wie einen abgeknickten Tubus, Sekret oder Bronchospasmus. Pneumothorax, endobronchiale Intubation, Pneumoperitoneum und Pressen senken die Compliance und erhöhen deshalb Spitzen- und Plateaudruck gemeinsam.',
  },
  {
    id: 'narkosegeraet-sba-2',
    type: 'sba',
    stem: 'Wie lange reicht eine 2-Liter-Sauerstoffflasche mit einem Manometerdruck von 150 bar bei einem Flow von 10 L/min ungefähr?',
    options: ['Etwa 15 Minuten', 'Etwa 30 Minuten', 'Etwa 60 Minuten', 'Etwa 2 Stunden', 'Etwa 5 Stunden'],
    answer: 1,
    explanation:
      'Nach Boyle-Mariotte ergibt sich der Gasvorrat bei Atmosphärendruck aus Wasservolumen mal Fülldruck: 2 L × 150 bar = 300 L. Bei 10 L/min reicht dieser Vorrat 30 Minuten. Weil Sauerstoff als komprimiertes Gas vorliegt, ist der Manometerdruck dem Inhalt proportional, und die Rechnung gilt bei jedem Füllstand.',
  },
  {
    id: 'narkosegeraet-sba-3',
    type: 'sba',
    stem: 'Welches Atemsystem ist für die Spontanatmung eines Erwachsenen bei möglichst niedrigem Frischgasfluss ohne CO₂-Absorber am besten geeignet?',
    options: ['Mapleson D (Bain)', 'Mapleson E (Ayre-T-Stück)', 'Mapleson A (Magill)', 'Mapleson F (Jackson-Rees)', 'Mapleson C'],
    answer: 2,
    explanation:
      'Im Mapleson-A-System liegt das Überdruckventil patientennah. Bei Spontanatmung entweicht das CO₂-haltige Alveolargas über das Ventil, während das Totraumgas wiederverwendet wird; ein Frischgasfluss etwa in Höhe des Atemminutenvolumens genügt. Mapleson D benötigt bei Spontanatmung das Zwei- bis Dreifache, E und F sind für Kinder konzipiert, C benötigt etwa das Doppelte.',
  },
]

export default questions
