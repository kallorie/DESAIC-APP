import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'zyklus-mtf',
    type: 'mtf',
    stem: 'Zum Herzzyklus des linken Herzens trifft zu:',
    items: [
      {
        text: 'Während der isovolumetrischen Kontraktion sind alle vier Herzklappen geschlossen.',
        correct: true,
        explanation: 'Die Segelklappen schließen mit dem Druckanstieg im Ventrikel, die Taschenklappe öffnet erst, wenn der Ventrikeldruck den Aortendruck übersteigt; bis dahin bleibt das Volumen konstant.',
      },
      {
        text: 'Die Aortenklappe schließt, sobald der Ventrikeldruck unter den Aortendruck fällt.',
        correct: true,
        explanation: 'Die Klappen bewegen sich passiv nach dem Druckgefälle. Der Schluss der Aortenklappe beendet die Austreibung und leitet die isovolumetrische Relaxation ein.',
      },
      {
        text: 'Die c-Welle der Vorhofdruckkurve entsteht durch die Vorhofkontraktion.',
        correct: false,
        explanation: 'Die Vorhofkontraktion erzeugt die a-Welle. Die c-Welle fällt in den Beginn der Ventrikelkontraktion und wird auf die Vorwölbung der geschlossenen Segelklappe zurückgeführt.',
      },
      {
        text: 'Die Inzisur der Aortendruckkurve markiert die Öffnung der Aortenklappe.',
        correct: false,
        explanation: 'Die Inzisur entsteht durch den kurzen Rückfluss unmittelbar vor und mit dem Schluss der Aortenklappe, also am Ende der Austreibung.',
      },
      {
        text: 'Die Vorhofkontraktion trägt beim Gesunden etwa 20 bis 30 % zur Ventrikelfüllung bei.',
        correct: true,
        explanation: 'Der größere Teil der Füllung erfolgt passiv und früh in der Diastole; der Vorhoftransport ergänzt ihn am Ende der Diastole.',
      },
    ],
  },
  {
    id: 'hzv-mtf',
    type: 'mtf',
    stem: 'Zum Herzzeitvolumen (HZV) und seiner Messung gilt:',
    items: [
      {
        text: 'Der Herzindex beträgt beim Erwachsenen normalerweise 2,5 bis 4,2 l/min/m².',
        correct: true,
        explanation: 'Der Index bezieht das HZV auf die Körperoberfläche. Wegen des weiten Normbereichs ist er ein unempfindliches Maß der Ventrikelfunktion.',
      },
      {
        text: 'Die Thermodilution erfasst das Minutenvolumen des rechten Herzens.',
        correct: true,
        explanation: 'Der Kältebolus wird im rechten Vorhof injiziert und die Temperatur in der Pulmonalarterie gemessen; berechnet wird deshalb das rechtsventrikuläre Minutenvolumen.',
      },
      {
        text: 'Bei einem intrakardialen Shunt liefert die Thermodilution zuverlässige Werte des systemischen HZV.',
        correct: false,
        explanation: 'Bei einem Shunt unterscheiden sich die Minutenvolumina von rechtem und linkem Herzen; die Berechnung ergibt dann falsch niedrige oder falsch hohe Werte.',
      },
      {
        text: 'Die Auswurffraktion ist unabhängig von Vor- und Nachlast.',
        correct: false,
        explanation: 'Die EF ändert sich mit Vor- und Nachlast und ist deshalb kein reines Maß der Kontraktilität. Lastunabhängig ist die Steigung der ESPVR.',
      },
      {
        text: 'Fällt bei konstantem O₂-Verbrauch das HZV, sinkt die gemischtvenöse Sättigung.',
        correct: true,
        explanation: 'Nach dem Fick-Prinzip muss die arteriovenöse Differenz steigen, wenn weniger Blut durch die Gewebe fließt; der gemischtvenöse Gehalt und die Sättigung fallen.',
      },
    ],
  },
  {
    id: 'vorlast-mtf',
    type: 'mtf',
    stem: 'Zur Vorlast und zur Ventrikelcompliance gilt:',
    items: [
      {
        text: 'Wichtigste Determinante der Ventrikelfüllung ist der venöse Rückstrom.',
        correct: true,
        explanation: 'Der Rückstrom entspricht im Mittel dem HZV und bestimmt vor allem über die Gefäßkapazität die Füllung beider Ventrikel.',
      },
      {
        text: 'Der enddiastolische Druck entspricht der Vorlast unabhängig von der Compliance.',
        correct: false,
        explanation: 'Der LVEDP bildet die Vorlast nur bei konstanter Compliance ab. Bei verminderter Compliance entspricht derselbe Druck einem geringeren Volumen.',
      },
      {
        text: 'Eine linksventrikuläre Hypertrophie vermindert die Compliance.',
        correct: true,
        explanation: 'Hypertrophie beeinträchtigt sowohl die frühdiastolische Relaxation als auch die späte passive Dehnbarkeit; Fibrose wirkt auf die späte Phase.',
      },
      {
        text: 'Der rechte Ventrikel ist wegen seiner dünneren Wand besser dehnbar als der linke.',
        correct: true,
        explanation: 'Die höhere Compliance des rechten Ventrikels geht mit einer größeren Empfindlichkeit gegenüber Nachlaständerungen einher.',
      },
      {
        text: 'Der Ausfall der Vorhofkontraktion beeinträchtigt Ventrikel mit normaler Compliance stärker als steife Ventrikel.',
        correct: false,
        explanation: 'Das Gegenteil trifft zu: Bei verminderter Compliance ist die Füllung stärker von einer geordneten Vorhofkontraktion abhängig.',
      },
    ],
  },
  {
    id: 'nachlast-mtf',
    type: 'mtf',
    stem: 'Zur Nachlast gilt:',
    items: [
      {
        text: 'Bei gleichem intraventrikulärem Druck ist die Wandspannung bei größerem Kavitätsradius höher.',
        correct: true,
        explanation: 'Nach Laplace gilt σ = P · r / (2 · h); die Wandspannung wächst proportional zum Radius.',
      },
      {
        text: 'Eine konzentrische Hypertrophie senkt die Wandspannung.',
        correct: true,
        explanation: 'Die Zunahme der Wanddicke h verringert die Wandspannung. Sie ist die Anpassung an chronische Druckbelastung.',
      },
      {
        text: 'Eine Mitralklappenstenose vermindert das Schlagvolumen vor allem über eine Steigerung der linksventrikulären Nachlast.',
        correct: false,
        explanation: 'Stenosen der Segelklappen senken vor allem die Vorlast. Die Nachlast steigt bei Stenosen der Taschenklappen, etwa der Aortenklappe.',
      },
      {
        text: 'Der rechte Ventrikel reagiert unempfindlicher auf Nachlaständerungen als der linke.',
        correct: false,
        explanation: 'Wegen der dünneren Wand ist der rechte Ventrikel empfindlicher gegenüber Änderungen des pulmonalen Widerstands.',
      },
      {
        text: 'Der Normbereich des systemischen Gefäßwiderstands liegt bei 900 bis 1500 dyn·s·cm⁻⁵.',
        correct: true,
        explanation: 'SVR = (MAP − ZVD) / HZV · 80. Der pulmonale Gefäßwiderstand liegt mit 50 bis 150 dyn·s·cm⁻⁵ deutlich niedriger.',
      },
    ],
  },
  {
    id: 'koronar-mtf',
    type: 'mtf',
    stem: 'Zur Koronardurchblutung und zur myokardialen Sauerstoffbilanz gilt:',
    items: [
      {
        text: 'Der linke Ventrikel wird überwiegend in der Diastole perfundiert.',
        correct: true,
        explanation: 'In der Systole erreicht der intramyokardiale Druck links den Aortendruck und verschließt die intramuralen Gefäße fast vollständig.',
      },
      {
        text: 'Der koronare Perfusionsdruck des linken Ventrikels ergibt sich aus systolischem Aortendruck minus LVEDP.',
        correct: false,
        explanation: 'Maßgeblich ist der diastolische Aortendruck, da der linke Ventrikel in der Diastole durchblutet wird; davon wird der LVEDP abgezogen.',
      },
      {
        text: 'Der rechte Ventrikel wird in Systole und Diastole perfundiert.',
        correct: true,
        explanation: 'Der intramurale Druck des rechten Ventrikels bleibt niedrig, sodass der Fluss dem wechselnden Aortendruck folgt.',
      },
      {
        text: 'Das Myokard extrahiert schon in Ruhe etwa 65 bis 70 % des angebotenen Sauerstoffs.',
        correct: true,
        explanation: 'Die Extraktion kann kaum weiter gesteigert werden; ein höherer Bedarf muss über mehr Durchblutung gedeckt werden.',
      },
      {
        text: 'Eine Tachykardie erhöht den Anteil der Diastole am Herzzyklus und verbessert dadurch die Koronarperfusion.',
        correct: false,
        explanation: 'Mit steigender Frequenz verkürzt sich die Diastole überproportional; die Perfusionszeit sinkt, während der Bedarf steigt.',
      },
    ],
  },
  {
    id: 'vorhofkontraktion-sba',
    type: 'sba',
    stem: 'Bei einem Patienten mit ausgeprägter konzentrischer linksventrikulärer Hypertrophie tritt neu ein Vorhofflimmern auf, und der Blutdruck fällt ab. Welche Erklärung trifft am ehesten zu?',
    options: [
      'Die Vorhofkontraktion trägt beim steifen Ventrikel überproportional zur Füllung bei, ihr Verlust senkt Füllung und Schlagvolumen.',
      'Beim Vorhofflimmern sinkt die Nachlast des linken Ventrikels abrupt.',
      'Der venöse Rückstrom ist beim Vorhofflimmern aufgehoben.',
      'Die Kontraktilität des Ventrikels nimmt durch den Ausfall des P-Wellen-Signals unmittelbar ab.',
      'Die Koronarperfusion steigt, weil die Diastole länger wird, und führt zu einer Vasodilatation.',
    ],
    answer: 0,
    explanation:
      'Bei verminderter Compliance ist der Ventrikel stärker auf die Vorhofkontraktion angewiesen, die normalerweise 20 bis 30 % der Füllung beiträgt. Nachlast und venöser Rückstrom ändern sich durch die Rhythmusstörung nicht grundlegend, die Kontraktilität ist nicht an das P-Wellen-Signal gebunden, und eine verlängerte Diastole ist bei Vorhofflimmern mit hoher Kammerfrequenz nicht zu erwarten.',
  },
  {
    id: 'emax-sba',
    type: 'sba',
    stem: 'Welche Größe ist das am weitesten lastunabhängige Maß der linksventrikulären Kontraktilität?',
    options: [
      'Auswurffraktion',
      'maximale Druckanstiegsgeschwindigkeit dP/dt max',
      'Schlagvolumen',
      'Steigung der endsystolischen Druck-Volumen-Beziehung (Emax)',
      'Herzindex',
    ],
    answer: 3,
    explanation:
      'Die ESPVR bleibt bei Änderungen der Vorlast unverändert, und ihre Steigung Emax ändert sich nicht mit der Nachlast. Auswurffraktion und dP/dt max reagieren auf Vor- und Nachlast, Schlagvolumen und Herzindex hängen zusätzlich von der Frequenz und der Körpergröße ab. Klinisch ist Emax wegen des Messaufwands kaum verfügbar.',
  },
  {
    id: 'perfusionsdruck-sba',
    type: 'sba',
    stem: 'Bei einem Patienten betragen der diastolische Aortendruck 50 mmHg, der LVEDP 20 mmHg und die Herzfrequenz 120/min. Wie groß ist der koronare Perfusionsdruck des linken Ventrikels, und wie beeinflusst die Frequenz die Perfusion?',
    options: [
      '20 mmHg; die Frequenz hat keinen Einfluss',
      '30 mmHg; die Frequenz verkürzt die Perfusionszeit',
      '50 mmHg; die Frequenz verlängert die Perfusionszeit',
      '70 mmHg; die Frequenz verkürzt die Perfusionszeit',
      '30 mmHg; die Frequenz verlängert die Perfusionszeit',
    ],
    answer: 1,
    explanation:
      'Perfusionsdruck = diastolischer Aortendruck − LVEDP = 50 − 20 = 30 mmHg. Die Addition der Drücke (70 mmHg) ist falsch, ebenso der alleinige Bezug auf den Aortendruck. Mit steigender Frequenz verkürzt sich die Diastole überproportional, sodass die für die linksventrikuläre Perfusion verfügbare Zeit abnimmt.',
  },
  {
    id: 'svr-sba',
    type: 'sba',
    stem: 'Gemessen werden MAP 80 mmHg, ZVD 5 mmHg und HZV 5 l/min. Wie groß ist der systemische Gefäßwiderstand?',
    options: ['15 dyn·s·cm⁻⁵', '960 dyn·s·cm⁻⁵', '1200 dyn·s·cm⁻⁵', '1280 dyn·s·cm⁻⁵', '1600 dyn·s·cm⁻⁵'],
    answer: 2,
    explanation:
      'SVR = (MAP − ZVD) / HZV · 80 = (80 − 5) / 5 · 80 = 1200 dyn·s·cm⁻⁵. Der Wert 15 entspricht Wood-Einheiten ohne Umrechnung, 1280 ergibt sich, wenn der ZVD vergessen wird, 1600 bei Verwendung des MAP allein mit HZV 4 l/min. 960 entspricht einem Perfusionsgradienten von 60 mmHg.',
  },
]

export default questions
