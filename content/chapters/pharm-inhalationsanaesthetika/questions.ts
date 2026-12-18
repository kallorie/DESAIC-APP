import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-physik',
    type: 'mtf',
    stem: 'Zu den physikochemischen Eigenschaften der Inhalationsanästhetika:',
    items: [
      {
        text: 'Der Dampfdruck einer volatilen Substanz hängt vom Umgebungsdruck ab.',
        correct: false,
        explanation: 'Der Dampfdruck ist allein temperaturabhängig. Vom Umgebungsdruck abhängig ist die daraus folgende Sättigungskonzentration in Vol.-%.',
      },
      {
        text: 'Desfluran hat mit 22,8 °C den niedrigsten Siedepunkt der volatilen Anästhetika und wird in einem beheizten Verdampfer dosiert.',
        correct: true,
        explanation: 'Bei einem Dampfdruck von 88,5 kPa würde Desfluran bei Zimmertemperatur unkontrolliert sieden; der Verdampfer heizt auf etwa 39 °C und arbeitet mit Überdruck.',
      },
      {
        text: 'Der Füllungszustand einer Lachgasflasche lässt sich am Manometer ablesen.',
        correct: false,
        explanation: 'Solange flüssiges Lachgas vorhanden ist, bleibt der Druck konstant. Der Vorrat kann nur durch Wiegen bestimmt werden; 1 kg ergibt etwa 500 l Gas.',
      },
      {
        text: 'Sevofluran und Halothan reizen die Atemwege nicht und sind daher zur Maskeneinleitung geeignet.',
        correct: true,
        explanation: 'Beide haben einen milden Geruch. Isofluran, Enfluran und Desfluran riechen stechend und können Husten, Atemanhalten und Laryngospasmus auslösen.',
      },
      {
        text: 'Lachgas ist explosiv und darf nicht in der Nähe von Elektrochirurgie verwendet werden.',
        correct: false,
        explanation: 'Lachgas ist nicht explosiv, unterhält aber als Oxidationsmittel Brennvorgänge. Die derzeit üblichen halogenierten Substanzen sind in klinischen Konzentrationen nicht brennbar.',
      },
    ],
  },
  {
    id: 'mtf-anflutung',
    type: 'mtf',
    stem: 'Zur Anflutung eines Inhalationsanästhetikums:',
    items: [
      {
        text: 'Ein niedriger Blut-Gas-Verteilungskoeffizient beschleunigt den Anstieg des Verhältnisses FA/FI.',
        correct: true,
        explanation: 'Je weniger Substanz im Blut gelöst wird, desto weniger wird aus der Alveole abtransportiert und desto schneller steigt der alveoläre Partialdruck.',
      },
      {
        text: 'Eine Steigerung des Herzzeitvolumens beschleunigt den Anstieg der alveolären Konzentration.',
        correct: false,
        explanation: 'Ein höheres Herzzeitvolumen transportiert mehr Substanz ab und verzögert den alveolären Anstieg. Der Effekt ist desto größer, je blutlöslicher die Substanz ist.',
      },
      {
        text: 'Hyperventilation beschleunigt die Anflutung bei Halothan stärker als bei Desfluran.',
        correct: true,
        explanation: 'Im Ausdruck V̇A / (V̇A + λ · Q̇) wirkt eine Änderung der Ventilation umso stärker, je größer λ ist. Bei schlecht löslichen Substanzen liegt das Verhältnis ohnehin schon nahe eins.',
      },
      {
        text: 'Eine kleine funktionelle Residualkapazität verlangsamt die Einleitung.',
        correct: false,
        explanation: 'Umgekehrt: Das zugeführte Gas verteilt sich in einem kleineren Volumen, die Zeitkonstante der Lunge sinkt und die alveoläre Konzentration steigt schneller.',
      },
      {
        text: 'Ein Rechts-links-Shunt verzögert den Anstieg des arteriellen Partialdrucks.',
        correct: true,
        explanation: 'Das Shuntblut umgeht die Alveolen und verdünnt das arterialisierte Blut mit anästhetikafreiem Blut; die Wirkung tritt verzögert ein.',
      },
    ],
  },
  {
    id: 'sba-lachgas-anflutung',
    type: 'sba',
    stem: 'Lachgas (λ Blut/Gas 0,47) flutet schneller an als Desfluran (λ 0,42). Welche Erklärung trifft zu?',
    options: [
      'Lachgas hat die geringere Molekülmasse und diffundiert deshalb schneller',
      'Lachgas wird in sehr hoher Konzentration verabreicht, sodass der Konzentrationseffekt wirkt',
      'Lachgas wird im Gegensatz zu Desfluran nicht im Fettgewebe gespeichert',
      'Lachgas hat einen höheren Öl-Gas-Verteilungskoeffizienten',
      'Lachgas wird teilweise im Darm metabolisiert und dadurch schneller eliminiert',
    ],
    answer: 1,
    explanation:
      'Bei 50 bis 70 Vol.-% führt die Aufnahme großer Gasmengen zu einem Volumenverlust in der Alveole; das verbleibende Gas wird konzentriert und zusätzliches Frischgas strömt nach. Die Diffusionsgeschwindigkeit in der Gasphase ist klinisch nicht limitierend, der Fett-Blut-Koeffizient betrifft die Langzeitspeicherung, und der Öl-Gas-Koeffizient von Lachgas ist mit 1,4 sehr niedrig.',
  },
  {
    id: 'mtf-lachgas-hohlraeume',
    type: 'mtf',
    stem: 'Zur Diffusion von Lachgas in gasgefüllte Räume:',
    items: [
      {
        text: 'Ursache ist die etwa 34-mal höhere Blutlöslichkeit von Lachgas gegenüber Stickstoff.',
        correct: true,
        explanation: 'λ(Blut/Gas) beträgt für Lachgas 0,47, für Stickstoff 0,015. Lachgas strömt deshalb schneller hinein, als Stickstoff herausdiffundiert.',
      },
      {
        text: 'Bei einem undrainierten Pneumothorax ist Lachgas kontraindiziert.',
        correct: true,
        explanation: 'Das Volumen kann sich bei hohen Konzentrationen innerhalb von Minuten verdoppeln und einen Spannungspneumothorax erzeugen.',
      },
      {
        text: 'Der Cuffdruck eines Endotrachealtubus fällt unter Lachgas ab.',
        correct: false,
        explanation: 'Lachgas diffundiert in den Cuff; der Druck steigt und kann die Trachealschleimhaut schädigen. Deshalb wird der Cuffdruck kontrolliert.',
      },
      {
        text: 'Bei einer intraokularen Gastamponade mit SF₆ ist Lachgas unbedenklich, weil das Auge ein starrer Raum ist.',
        correct: false,
        explanation: 'Gerade weil das Auge wenig dehnbar ist, führt der Gaseinstrom zu einem Druckanstieg mit Gefahr für die Netzhautperfusion. Lachgas ist über Wochen zu meiden.',
      },
      {
        text: 'Bei Verdacht auf eine Luftembolie wird die Lachgaszufuhr sofort unterbrochen.',
        correct: true,
        explanation: 'Lachgas vergrößert die Gasblase und verschlechtert die Situation. Die Zufuhr wird beendet und mit 100 % Sauerstoff beatmet.',
      },
    ],
  },
  {
    id: 'mtf-mac',
    type: 'mtf',
    stem: 'Zum MAC-Konzept:',
    items: [
      {
        text: 'Die MAC50 ist die alveoläre Konzentration, bei der 50 % der Patienten auf eine Hautinzision keine Abwehrbewegung zeigen.',
        correct: true,
        explanation: 'Das ist die Definition. Weil die Hälfte der Patienten noch reagiert, ist die MAC50 eine Bezugsgröße und kein Zielwert.',
      },
      {
        text: 'Ein hoher MAC-Wert bedeutet eine hohe anästhetische Potenz.',
        correct: false,
        explanation: 'Umgekehrt: Je höher die nötige Konzentration, desto geringer die Potenz. Halothan ist mit 0,8 Vol.-% am potentesten, Lachgas mit 115 Vol.-% am schwächsten.',
      },
      {
        text: 'Die MAC nimmt je Lebensdekade um etwa 6 % ab.',
        correct: true,
        explanation: 'Das gilt für alle volatilen Anästhetika und entspricht der Mapleson-Formel MAC = MAC₄₀ · 10^(−0,00269 · (Alter − 40)).',
      },
      {
        text: 'Die Dauer der Narkose und das Körpergewicht beeinflussen die MAC.',
        correct: false,
        explanation: 'Narkosedauer, Geschlecht, Körpergröße und Gewicht haben keinen Einfluss. MAC-senkend wirken Alter, Schwangerschaft, Hypothermie, Hypotension, Anämie und zentral wirksame Medikamente.',
      },
      {
        text: 'Eine Beimischung von 60 bis 70 Vol.-% Lachgas senkt den MAC-Bedarf des volatilen Anästhetikums um etwa die Hälfte.',
        correct: true,
        explanation: 'MAC-Werte verhalten sich additiv; 60 bis 70 Vol.-% Lachgas entsprechen etwa 0,5 MAC. Sevofluran sinkt dadurch von 2,0 auf etwa 0,7 Vol.-%.',
      },
    ],
  },
  {
    id: 'sba-mac-awake',
    type: 'sba',
    stem: 'Ein 70-jähriger Patient wird mit Sevofluran narkotisiert (MAC₄₀ 2,0 Vol.-%). Welche endtidale Konzentration liegt am nächsten an 1 altersadjustierten MAC?',
    options: ['0,7 Vol.-%', '1,2 Vol.-%', '1,6 Vol.-%', '2,0 Vol.-%', '2,6 Vol.-%'],
    answer: 2,
    explanation:
      'Mit etwa 6 % Abfall je Dekade ergeben drei Dekaden über 40 Jahren rund 0,83 des Ausgangswerts: 2,0 · 0,83 ≈ 1,65 Vol.-%. 0,7 Vol.-% entspräche etwa der MAC-awake, 2,0 Vol.-% dem Wert eines 40-Jährigen.',
  },
  {
    id: 'mtf-zns',
    type: 'mtf',
    stem: 'Zu den Wirkungen volatiler Anästhetika auf das Zentralnervensystem:',
    items: [
      {
        text: 'Der zerebrale Sauerstoffverbrauch sinkt dosisabhängig, die Hirndurchblutung steigt ab etwa 1 MAC.',
        correct: true,
        explanation: 'Stoffwechsel und Durchblutung werden entkoppelt: Der Verbrauch fällt bis zum isoelektrischen EEG, die Vasodilatation erhöht das zerebrale Blutvolumen.',
      },
      {
        text: 'Die CO₂-Reaktivität der Hirngefäße ist unter allen halogenierten Anästhetika aufgehoben.',
        correct: false,
        explanation: 'Die CO₂-Reaktivität bleibt erhalten; deshalb kann eine kontrollierte Hyperventilation den Anstieg des zerebralen Blutvolumens abschwächen.',
      },
      {
        text: 'Halothan beeinträchtigt die zerebrale Autoregulation stärker als Isofluran und Sevofluran.',
        correct: true,
        explanation: 'Unter Halothan folgt die Hirndurchblutung weitgehend linear dem Perfusionsdruck. Isofluran und Sevofluran beeinträchtigen sie bis etwa 1 MAC nicht relevant.',
      },
      {
        text: 'Lachgas senkt den intrakraniellen Druck und ist bei Schädel-Hirn-Trauma günstig.',
        correct: false,
        explanation: 'Lachgas kann den intrakraniellen Druck erheblich steigern und ist bei erhöhtem Hirndruck oder reduzierter intrakranieller Compliance zu meiden.',
      },
      {
        text: 'Ein isoelektrisches EEG tritt bei etwa 1,5 bis 2 MAC auf.',
        correct: true,
        explanation: 'Unter Desfluran ab etwa 1,5 bis 2 MAC, unter Isofluran und Sevofluran ab etwa 2 MAC. Davor liegt das Burst-Suppression-Muster.',
      },
    ],
  },
  {
    id: 'mtf-kreislauf',
    type: 'mtf',
    stem: 'Zu den Kreislaufwirkungen der Inhalationsanästhetika:',
    items: [
      {
        text: 'Der Blutdruckabfall unter Halothan beruht überwiegend auf einer Verminderung der myokardialen Kontraktilität.',
        correct: true,
        explanation: 'Halothan ist stark negativ inotrop und senkt den peripheren Widerstand kaum. Bei Myokardinsuffizienz ist es daher besonders ungünstig.',
      },
      {
        text: 'Der Blutdruckabfall unter Isofluran, Desfluran und Sevofluran beruht überwiegend auf einer Senkung des peripheren Gefäßwiderstands.',
        correct: true,
        explanation: 'Das Schlagvolumen bleibt dadurch besser erhalten als unter Halothan, und das Herzzeitvolumen fällt weniger ab.',
      },
      {
        text: 'Eine schnelle Steigerung der Desflurankonzentration kann eine sympathoadrenerge Reaktion mit Tachykardie und Hypertonie auslösen.',
        correct: true,
        explanation: 'Deshalb wird die Konzentration schrittweise erhöht. In geringerem Maß gilt das auch für Isofluran.',
      },
      {
        text: 'Die modernen volatilen Anästhetika sensibilisieren das Myokard klinisch relevant gegenüber Katecholaminen.',
        correct: false,
        explanation: 'Das war ein Problem von Halothan und in geringerem Maß von Enfluran. Bei Sevofluran, Isofluran und Desfluran tritt keine klinisch relevante Sensibilisierung auf.',
      },
      {
        text: 'Lachgas senkt den systemischen Gefäßwiderstand und führt dadurch zur Hypotension.',
        correct: false,
        explanation: 'Lachgas erhöht den vaskulären Widerstand leicht; der Blutdruck bleibt gleich oder steigt etwas. Bei stark eingeschränkter Pumpfunktion kann das Herzzeitvolumen dennoch abfallen.',
      },
    ],
  },
  {
    id: 'mtf-atmung',
    type: 'mtf',
    stem: 'Zu den respiratorischen Wirkungen:',
    items: [
      {
        text: 'Unter erhaltener Spontanatmung sinkt das Atemzugvolumen, die Atemfrequenz steigt.',
        correct: true,
        explanation: 'Das Atemminutenvolumen bleibt scheinbar erhalten, der Totraumanteil steigt jedoch, sodass eine alveoläre Hypoventilation mit Hyperkapnie resultiert.',
      },
      {
        text: 'Die Antwort auf eine akute Hypoxie wird gehemmt und kann nach Narkoseende über Stunden gedämpft bleiben.',
        correct: true,
        explanation: 'Neben dem Atemzentrum wird die Antwort der Typ-1-Zellen der Glomera carotica gehemmt. Das ist für die Überwachung im Aufwachraum bedeutsam.',
      },
      {
        text: 'Halogenierte Anästhetika erhöhen den Atemwegswiderstand bei obstruktiven Lungenerkrankungen.',
        correct: false,
        explanation: 'Sie wirken bronchodilatatorisch und senken einen erhöhten Atemwegswiderstand; in äquipotenter Dosierung unterscheiden sich die Substanzen dabei kaum.',
      },
      {
        text: 'Die hypoxische pulmonale Vasokonstriktion wird bis 1 MAC klinisch relevant abgeschwächt, weshalb volatile Anästhetika bei Einlungenventilation vermieden werden.',
        correct: false,
        explanation: 'Eine Abschwächung ist nachweisbar, bis etwa 1 MAC jedoch ohne klinische Relevanz. Alle volatilen Anästhetika sind bei Einlungenventilation einsetzbar.',
      },
      {
        text: 'Lachgas erhöht den pulmonalvaskulären Widerstand.',
        correct: true,
        explanation: 'Über eine α-adrenerge Stimulation; bei vorbestehender Rechtsherzbelastung oder pulmonaler Hypertonie kann das eine rechtsventrikuläre Dysfunktion auslösen.',
      },
    ],
  },
  {
    id: 'sba-einleitung',
    type: 'sba',
    stem: 'Welches Inhalationsanästhetikum ist zur Narkoseeinleitung per inhalationem bei einem Kleinkind am besten geeignet?',
    options: ['Desfluran', 'Isofluran', 'Sevofluran', 'Enfluran', 'Lachgas als Monoanästhetikum'],
    answer: 2,
    explanation:
      'Sevofluran vereint milden Geruch, fehlende Atemwegsreizung und einen niedrigen Blut-Gas-Koeffizienten; die Induktionszeiten liegen bei etwa 40 s bis 2 min. Desfluran, Isofluran und Enfluran reizen die Atemwege (Husten, Laryngospasmus), Lachgas allein ist mit einer MAC von 115 Vol.-% unzureichend wirksam.',
  },
  {
    id: 'mtf-metabolismus',
    type: 'mtf',
    stem: 'Zu Metabolismus und Toxizität:',
    items: [
      {
        text: 'Die Metabolisierungsrate steigt in der Reihe Desfluran < Isofluran < Sevofluran < Halothan.',
        correct: true,
        explanation: 'Desfluran unter 0,1 %, Isofluran unter 1 %, Sevofluran 3 bis 5 %, Halothan 20 bis 45 %.',
      },
      {
        text: 'Die Halothanhepatitis ist eine immunologisch vermittelte Reaktion auf trifluoracetylierte Leberproteine.',
        correct: true,
        explanation: 'Das Hapten Trifluoressigsäure bindet kovalent an Membranproteine, die als Antigen erkannt werden. Die Inzidenz liegt bei etwa 1:35 000.',
      },
      {
        text: 'Beim Abbau von Sevofluran entsteht Trifluoressigsäure.',
        correct: false,
        explanation: 'Sevofluran wird zu Hexafluorisopropanol, Fluorid und Kohlendioxid abgebaut. Eine immunvermittelte Hepatitis ist daher unwahrscheinlich.',
      },
      {
        text: 'Ein Serumfluoridspiegel über 50 µmol/l nach Sevofluran bedeutet eine Nierenschädigung.',
        correct: false,
        explanation: 'Die Schwelle stammt von Methoxyfluran, das zusätzlich intrarenal defluoriert wurde. Für Sevofluran ist auch bei höheren Spiegeln keine relevante Funktionsstörung belegt.',
      },
      {
        text: 'Alle halogenierten Inhalationsanästhetika sind Trigger einer malignen Hyperthermie, Lachgas und Xenon nicht.',
        correct: true,
        explanation: 'Lachgas gilt als sicher, für Xenon ließ sich im Tiermodell keine Hyperthermie auslösen. Zweiter klassischer Trigger ist Succinylcholin.',
      },
    ],
  },
  {
    id: 'sba-co-atemkalk',
    type: 'sba',
    stem: 'Nach dem Wochenende fällt bei einer Desflurannarkose ein träger Anstieg der endtidalen Narkosegaskonzentration bei stark erwärmtem Absorber auf. Welche Gefahr besteht vorrangig?',
    options: [
      'Bildung von Compound A mit Nierenschädigung',
      'Bildung von Kohlenmonoxid mit falsch hoher Pulsoxymetrie',
      'Bildung von Trifluoressigsäure mit Lebernekrose',
      'Freisetzung von anorganischem Fluorid mit Polyurie',
      'Rückatmung von Kohlendioxid mit Hyperkapnie als einziger Gefahr',
    ],
    answer: 1,
    explanation:
      'Anästhetika mit CHF₂-Gruppe — Desfluran am stärksten, dann Enfluran und Isofluran — bilden mit ausgetrocknetem Atemkalk erhebliche Mengen Kohlenmonoxid. CO-Hb wird von der Pulsoxymetrie als oxygeniertes Hämoglobin gelesen, die Sättigung erscheint falsch hoch. Compound A entsteht aus Sevofluran, Trifluoressigsäure in der Leber und nicht im Absorber.',
  },
  {
    id: 'mtf-abflutung',
    type: 'mtf',
    stem: 'Zur Elimination und zum Aufwachverhalten:',
    items: [
      {
        text: 'Die derzeit üblichen Inhalationsanästhetika werden nahezu vollständig über die Lunge eliminiert.',
        correct: true,
        explanation: 'Perkutane Abgabe und Metabolismus sind für die Kinetik nachrangig. Eine Ausnahme ist Halothan, dessen hohe Metabolisierungsrate zur Elimination beiträgt.',
      },
      {
        text: 'Je länger die Narkose dauert, desto langsamer fällt die alveoläre Konzentration in der späten Phase.',
        correct: true,
        explanation: 'Muskel- und Fettspeicher sind stärker gefüllt und geben die Substanz über Stunden zurück. Der Effekt ist bei gut löslichen Substanzen größer.',
      },
      {
        text: 'Hyperventilation verlangsamt die Abflutung.',
        correct: false,
        explanation: 'Sie beschleunigt die Elimination, weil das alveoläre Gas mit anästhetikafreiem Gas verdünnt wird und der Gradient vom Blut zur Alveole steigt.',
      },
      {
        text: 'Eine Diffusionshypoxie tritt vor allem nach dem Abstellen hoher Lachgaskonzentrationen auf.',
        correct: true,
        explanation: 'Große Mengen ausströmenden Lachgases verdünnen den alveolären Sauerstoff. In den ersten Minuten wird deshalb eine hohe inspiratorische O₂-Konzentration gegeben.',
      },
      {
        text: 'Nach fünf Tagen ist die Restkonzentration von Desfluran höher als die von Sevofluran oder Isofluran.',
        correct: false,
        explanation: 'Umgekehrt: Wegen der geringen Löslichkeit ist die verbliebene Menge bei Desfluran 10- bis 20-fach niedriger.',
      },
    ],
  },
  {
    id: 'sba-treibhaus',
    type: 'sba',
    stem: 'Welche Maßnahme senkt die Klimawirkung einer Inhalationsanästhesie am unmittelbarsten?',
    options: [
      'Wechsel von Sevofluran auf Desfluran bei gleichem Frischgasfluss',
      'Senkung des Frischgasflusses von 4 auf 1 l/min',
      'Zumischung von 60 Vol.-% Lachgas, um die volatile Dosis zu halbieren',
      'Erhöhung der Verdampfereinstellung bei kürzerer Narkosedauer',
      'Verzicht auf die endtidale Narkosegasmessung',
    ],
    answer: 1,
    explanation:
      'Der Verbrauch und damit die Emission sind dem Frischgasfluss direkt proportional: Ein Viertel des Flusses bedeutet ein Viertel des Verbrauchs. Desfluran hat je MAC-Stunde ein Vielfaches des CO₂-Äquivalents von Sevofluran, und Lachgas ist selbst ein langlebiges Treibhaus- und ozonabbauendes Gas.',
  },
  {
    id: 'mtf-substanzen',
    type: 'mtf',
    stem: 'Zu den Eigenschaften der einzelnen Substanzen:',
    items: [
      {
        text: 'Xenon hat mit 0,14 den niedrigsten Blut-Gas-Verteilungskoeffizienten und wirkt kaum kreislaufdepressiv.',
        correct: true,
        explanation: 'Daraus folgt die günstigste An- und Abflutungskinetik. Begrenzend sind die MAC von 71 Vol.-% und die Kosten der Gewinnung.',
      },
      {
        text: 'Desfluran ist wegen seiner schnellen Anflutung die Substanz der Wahl zur Maskeneinleitung.',
        correct: false,
        explanation: 'Die Kinetik wäre günstig, doch Atemanhalten, Husten, Hypersekretion und Laryngospasmus machen Desfluran für die inhalative Einleitung unbrauchbar.',
      },
      {
        text: 'Lachgas erhöht die Rate postoperativer Übelkeit und ist ozonabbauend.',
        correct: true,
        explanation: 'Beides sind Argumente gegen den routinemäßigen Einsatz, neben der Diffusion in Hohlräume und der Inaktivierung von Vitamin B₁₂.',
      },
      {
        text: 'Volatile Anästhetika verstärken die Wirkung nichtdepolarisierender Muskelrelaxanzien.',
        correct: true,
        explanation: 'Sie senken den Dosisbedarf und verlängern die Wirkdauer; Halothan wirkt dabei schwächer als die Etherderivate.',
      },
      {
        text: 'Volatile Anästhetika steigern den Uterustonus und sind bei Sectio caesarea kontraindiziert.',
        correct: false,
        explanation: 'Sie relaxieren das Myometrium. Bis etwa 1 MAC ist das klinisch unbedenklich; in höherer Dosis nimmt der Blutverlust zu. Die relaxierende Wirkung kann bei nichtgeburtshilflichen Eingriffen in der Schwangerschaft erwünscht sein.',
      },
    ],
  },
  {
    id: 'mtf-volatile-geburtshilfe',
    type: 'mtf',
    stem: 'Volatile Anästhetika in der Geburtshilfe:',
    items: [
      { text: 'Sie relaxieren den Uterus dosisabhängig.', correct: true, explanation: 'Direkte Wirkung an der glatten Muskulatur; vor der Entwicklung höchstens 0,5 bis 0,75 MAC.' },
      { text: 'Lachgas relaxiert den Uterus ebenso stark wie Sevofluran.', correct: false, explanation: 'Lachgas beeinflusst den Tonus nicht und eignet sich deshalb zur Ergänzung vor der Entwicklung.' },
      { text: 'Die MAC sinkt in der Schwangerschaft um etwa 30 %.', correct: true, explanation: 'Vermeintlich niedrige Konzentrationen wirken deshalb bereits ausreichend tief.' },
      { text: 'Bei Plazentaretention ist die Relaxation erwünscht.', correct: true, explanation: 'Dieselbe Eigenschaft wird dort zum Therapieziel, ebenso bei der Uterusinversion.' },
      { text: 'Oxytocin wirkt am relaxierten Uterus unverändert gut.', correct: false, explanation: 'Die Wirkung ist schlechter; Blutverlust und Bedarf an Uterotonika steigen.' },
    ],
  },
  {
    id: 'sba-desfluran-atemweg',
    type: 'sba',
    stem: 'Kind mit Asthma zur Inhalationseinleitung. Welche Wahl ist richtig?',
    options: [
      'Sevofluran, weil es nicht atemwegsreizend ist und bronchodilatatorisch wirkt.',
      'Desfluran, weil es am schnellsten anflutet.',
      'Isofluran, weil es den geringsten Blut-Gas-Verteilungskoeffizienten hat.',
      'Desfluran, weil es die Atemwege am wenigsten reizt.',
      'Lachgas allein, weil es keine Atemwegsreizung verursacht.',
    ],
    answer: 0,
    explanation: 'Desfluran reizt die Atemwege, besonders über 1 MAC und bei rascher Steigerung, und kann Husten, Laryngospasmus und einen Anstieg des Atemwegswiderstands auslösen. Isofluran hat einen höheren Blut-Gas-Koeffizienten als Sevofluran und Desfluran. Lachgas allein reicht zur Einleitung nicht aus.',
  },
  {
    id: 'mtf-praekonditionierung',
    type: 'mtf',
    stem: 'Anästhetische Präkonditionierung:',
    items: [
      { text: 'Die Endstrecke ist der mitochondriale ATP-abhängige Kaliumkanal und die Hemmung der Permeabilitätspore.', correct: true, explanation: 'Dort entscheidet sich bei der Reperfusion, ob die Zelle überlebt.' },
      { text: 'Es gibt ein frühes Fenster über ein bis zwei Stunden und ein spätes nach zwölf bis vierundzwanzig Stunden.', correct: true, explanation: 'Das späte Fenster beruht auf Neusynthese von Proteinen und hält zwei bis drei Tage an.' },
      { text: 'Sulfonylharnstoffe verstärken den Effekt.', correct: false, explanation: 'Sie blockieren denselben Kaliumkanal und heben den Schutz auf.' },
      { text: 'Wird das volatile Anästhetikum erst bei Reperfusion gegeben, ist kein Effekt mehr möglich.', correct: false, explanation: 'Dann greift die Postkonditionierung an derselben Endstrecke.' },
      { text: 'Die MYRIAD-Studie zeigte keinen Unterschied in der Einjahresletalität.', correct: true, explanation: 'Der Mechanismus ist belegt, der klinische Vorteil in der Herzchirurgie nicht.' },
    ],
  },
  {
    id: 'sba-mh-geraet',
    type: 'sba',
    stem: 'Patient mit Verdacht auf maligne Hyperthermie, Narkose steht an. Welches Vorgehen am Gerät ist richtig?',
    options: [
      'Vapor abnehmen, Schläuche und Atemkalk wechseln, Gerät nach Herstellerangabe spülen oder Aktivkohlefilter einsetzen.',
      'Gerät für fünf Minuten mit 2 l/min spülen, das reicht bei modernen Geräten.',
      'Es genügt, den Vapor geschlossen zu halten.',
      'Nur ein Gerät ohne Kreissystem ist zulässig.',
      'Aktivkohlefilter sind obsolet, weil sie den Widerstand zu stark erhöhen.',
    ],
    answer: 0,
    explanation: 'Moderne Geräte binden volatile Anästhetika in Kunststoffteilen und brauchen bis zu 90 Minuten Spülzeit. Aktivkohlefilter in In- und Exspirationsschenkel senken die Konzentration innerhalb von zwei Minuten unter 5 ppm; der Frischgasfluss muss dann über 10 l/min bleiben.',
  },
]

export default questions
