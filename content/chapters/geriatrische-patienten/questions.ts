import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-altersphysiologie',
    type: 'mtf',
    stem: 'Zu physiologischen Veränderungen im Alter:',
    items: [
      { text: 'Die Closing Capacity übersteigt die FRC im Liegen etwa ab dem 44. Lebensjahr.', correct: true, explanation: 'Im Sitzen geschieht dies etwa ab 65 Jahren; die Folge ist ein Verschluss kleiner Atemwege mit Shunt-Anteil.' },
      { text: 'Der PaCO₂ steigt im Alter typischerweise an.', correct: false, explanation: 'Der PaCO₂ bleibt wegen der hohen Diffusionsfähigkeit von CO₂ unverändert; nur der PaO₂ sinkt.' },
      { text: 'Der Beitrag der Vorhofkontraktion zur Ventrikelfüllung nimmt zu.', correct: true, explanation: 'Wegen der diastolischen Funktionsstörung sinkt die passive Frühfüllung; der Vorhof trägt bis zu 40 % bei.' },
      { text: 'Ein normales Serumkreatinin schließt eine eingeschränkte GFR beim alten Patienten aus.', correct: false, explanation: 'Wegen der verminderten Muskelmasse bleibt das Kreatinin trotz sinkender GFR oft normal.' },
      { text: 'Die Antwort auf β-adrenerge Stimulation ist vermindert.', correct: true, explanation: 'Dies begrenzt die maximale Herzfrequenz und die reflektorische Tachykardie bei Hypotonie.' },
    ],
  },
  {
    id: 'sba-mac-alter',
    type: 'sba',
    stem: 'Ein 80-jähriger Patient erhält Sevofluran. Wie verhält sich seine MAC im Vergleich zu einem 40-Jährigen?',
    options: ['etwa 50 %', 'etwa 65 %', 'etwa 78 %', 'etwa 95 %', 'unverändert'],
    answer: 2,
    explanation: 'Nach der Mapleson-Gleichung sinkt die MAC um etwa 6 % je Jahrzehnt; vier Jahrzehnte ergeben 0,94⁴ ≈ 0,78.',
  },
  {
    id: 'mtf-pharmakologie-alter',
    type: 'mtf',
    stem: 'Zur Pharmakologie beim alten Patienten:',
    items: [
      { text: 'Die Anschlagzeit von Rocuronium ist verlängert.', correct: true, explanation: 'Ursache ist die längere Kreislaufzeit bei vermindertem Herzzeitvolumen.' },
      { text: 'Der Bedarf an Remifentanil ist etwa verdoppelt.', correct: false, explanation: 'Clearance und Verteilungsvolumen sinken, die Empfindlichkeit steigt; die Dosis wird etwa halbiert.' },
      { text: 'Die Wirkdauer von Cisatracurium ist kaum verändert.', correct: true, explanation: 'Cisatracurium wird überwiegend organunabhängig durch Hofmann-Elimination abgebaut.' },
      { text: 'Lipophile Substanzen haben ein größeres Verteilungsvolumen und eine längere Eliminationshalbwertszeit.', correct: true, explanation: 'Der Fettanteil nimmt zu; bei gleicher Clearance verlängert sich so die Halbwertszeit.' },
      { text: 'Ein Bolus erzeugt wegen des größeren zentralen Kompartiments niedrigere Spitzenspiegel.', correct: false, explanation: 'Das zentrale Kompartiment ist kleiner, die Spitzenspiegel sind höher.' },
    ],
  },
  {
    id: 'sba-frailty',
    type: 'sba',
    stem: 'Welche Aussage zur Frailty trifft am ehesten zu?',
    options: [
      'Frailty ist gleichbedeutend mit einem Alter über 80 Jahren.',
      'Frailty ist der stärkste Einzelprädiktor für postoperative Komplikationen beim alten Patienten.',
      'Die Clinical Frailty Scale beurteilt den Zustand am Operationstag.',
      'Ab Stufe 3 der Clinical Frailty Scale gilt ein Patient als gebrechlich.',
      'Frailty ist durch präoperative Maßnahmen nicht beeinflussbar.',
    ],
    answer: 1,
    explanation: 'Frailty bildet den Verlust an Reserve über mehrere Systeme ab und ist enger mit Komplikationen verbunden als Alter oder ASA-Status. Die CFS beurteilt den Zustand etwa zwei Wochen vor dem akuten Ereignis, frail ab Stufe 5; Prähabilitation kann sie teilweise verbessern.',
  },
  {
    id: 'mtf-delir',
    type: 'mtf',
    stem: 'Zum postoperativen Delir:',
    items: [
      { text: 'Die hypoaktive Form ist häufiger als die hyperaktive.', correct: true, explanation: 'Sie wird oft verkannt und hat die schlechtere Prognose.' },
      { text: 'Benzodiazepine zur Prämedikation senken das Delirrisiko durch Anxiolyse.', correct: false, explanation: 'Benzodiazepine sind ein auslösender Faktor und werden beim alten Patienten gemieden.' },
      { text: 'Burst Suppression im intraoperativen EEG ist mit einem höheren Delirrisiko assoziiert.', correct: true, explanation: 'Deshalb empfiehlt die ESAIC-Leitlinie eine EEG-gestützte Steuerung der Narkosetiefe.' },
      { text: 'Haloperidol prophylaktisch verhindert zuverlässig ein Delir.', correct: false, explanation: 'Eine prophylaktische Wirkung ist nicht belegt; Antipsychotika bleiben der Agitation mit Gefährdung vorbehalten.' },
      { text: 'Nichtmedikamentöse Mehrkomponentenprogramme sind die wirksamste Präventionsmaßnahme.', correct: true, explanation: 'Reorientierung, Hilfsmittel, Schlaf, Mobilisation und Einbindung der Angehörigen senken die Inzidenz deutlich.' },
    ],
  },
  {
    id: 'sba-pnd-begriffe',
    type: 'sba',
    stem: 'Eine 76-Jährige zeigt drei Wochen nach einer Hüftprothese in der neuropsychologischen Testung eine Verschlechterung gegenüber dem präoperativen Befund, ohne Bewusstseinsstörung. Welche Bezeichnung trifft nach der Nomenklatur von 2018 zu?',
    options: ['postoperatives Delir', 'verzögerte neurokognitive Erholung', 'postoperative neurokognitive Störung', 'präoperativ bestehende neurokognitive Störung', 'Demenz'],
    answer: 1,
    explanation: 'Innerhalb von 30 Tagen spricht man von verzögerter neurokognitiver Erholung, danach bis 12 Monate von postoperativer neurokognitiver Störung. Ein Delir verlangt eine akute Störung von Aufmerksamkeit und Bewusstsein.',
  },
  {
    id: 'mtf-haemodynamik',
    type: 'mtf',
    stem: 'Zur Hämodynamik und Narkoseführung beim alten Patienten:',
    items: [
      { text: 'Bei chronischer Hypertonie ist die Autoregulation zu höheren Drücken verschoben.', correct: true, explanation: 'Ein MAP, der beim Normotoniker ausreicht, kann hier bereits zu Minderperfusion führen.' },
      { text: 'Spinalanästhesie senkt bei der Hüftfraktur die Letalität gegenüber der Allgemeinanästhesie.', correct: false, explanation: 'Große randomisierte Studien zeigten keinen Unterschied in Letalität oder Delir.' },
      { text: 'Ein MAP unter 55 mmHg ist auch bei kurzer Dauer mit Nieren- und Myokardschaden assoziiert.', correct: true, explanation: 'Die Assoziation ist dosisabhängig in Dauer und Tiefe.' },
      { text: 'Die reflektorische Tachykardie fällt bei Hypotonie im Alter stärker aus.', correct: false, explanation: 'Baroreflex und β-Antwort sind abgeschwächt, die Tachykardie bleibt eher aus.' },
      { text: 'Die Vasokonstriktionsschwelle der Thermoregulation ist gesenkt.', correct: true, explanation: 'Alte Patienten kühlen deshalb schneller aus und brauchen aktive Wärmung.' },
    ],
  },
  {
    id: 'sba-anticholinerg',
    type: 'sba',
    stem: 'Welche Substanz ist zur Behandlung einer intraoperativen Bradykardie beim deliranfälligen alten Patienten am ehesten geeignet, wenn ein Anticholinergikum nötig ist?',
    options: ['Scopolamin', 'Atropin', 'Glycopyrronium', 'Promethazin', 'Dimenhydrinat'],
    answer: 2,
    explanation: 'Glycopyrronium ist eine quartäre Ammoniumverbindung und passiert die Blut-Hirn-Schranke kaum; zentral anticholinerge Effekte bleiben aus.',
  },
  {
    id: 'mtf-femurfraktur',
    type: 'mtf',
    stem: 'Zur proximalen Femurfraktur beim alten Patienten:',
    items: [
      { text: 'Die Operation sollte innerhalb von 24 Stunden nach Aufnahme erfolgen.', correct: true, explanation: 'Verzögerungen gehen mit höherer Letalität und mehr Komplikationen einher.' },
      { text: 'Der Fascia-iliaca-Kompartmentblock erreicht regelhaft den N. femoralis und den N. cutaneus femoris lateralis.', correct: true, explanation: 'Das große Volumen breitet sich unter der Fascia iliaca aus; der N. obturatorius wird weniger zuverlässig erfasst.' },
      { text: 'Die Einnahme eines DOAK erfordert grundsätzlich eine Verschiebung um mindestens 72 Stunden.', correct: false, explanation: 'Die Operation wird nicht verschoben; das Anästhesieverfahren wird an die Antikoagulation angepasst.' },
      { text: 'Die Einjahresletalität liegt bei 20–30 %.', correct: true, explanation: 'Sie spiegelt Frailty und Begleiterkrankungen der Betroffenen wider.' },
      { text: 'Das Knochenzement-Implantationssyndrom tritt typischerweise erst am ersten postoperativen Tag auf.', correct: false, explanation: 'Es tritt beim Zementieren und Einbringen der Prothese auf, also intraoperativ.' },
    ],
  },
  {
    id: 'sba-einleitung-alter',
    type: 'sba',
    stem: 'Ein 84-jähriger Patient mit Hypertonie wird zur Allgemeinanästhesie eingeleitet. Welches Vorgehen ist am besten begründet?',
    options: [
      'Propofol 2,5 mg/kg rasch injizieren, um die Exzitation zu vermeiden',
      'Midazolam 0,1 mg/kg zur Prämedikation und reduzierte Propofoldosis',
      'Propofol titriert 1 mg/kg, Kreislaufzeit abwarten, Vasopressor vorbereitet',
      'Ketamin als alleiniges Hypnotikum zur Kreislaufstabilisierung',
      'Volatile Einleitung mit 8 Vol.-% Sevofluran ohne Blutdruckmessung',
    ],
    answer: 2,
    explanation: 'Reduzierte, titrierte Dosis mit Abwarten der verlängerten Kreislaufzeit und vorbereitetem Vasopressor verhindert Überdosierung und Hypotonie. Benzodiazepine erhöhen das Delirrisiko.',
  },
]

export default questions
