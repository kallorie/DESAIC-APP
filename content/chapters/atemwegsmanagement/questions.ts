import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'airway-mtf-1',
    type: 'mtf',
    stem: 'Zur Vorhersage des schwierigen Atemwegs:',
    items: [
      {
        text: 'Der modifizierte Mallampati-Test erkennt etwa die Hälfte der schwierigen Intubationen.',
        correct: true,
        explanation: 'Die gepoolte Sensitivität für die schwierige Intubation liegt bei 0,51 bei einer Spezifität von 0,87.',
      },
      {
        text: 'Ein unauffälliger thyromentaler Abstand schließt eine schwierige Intubation weitgehend aus.',
        correct: false,
        explanation: 'Die Sensitivität beträgt nur 0,24; der Test übersieht drei von vier schwierigen Intubationen.',
      },
      {
        text: 'Bei seltenem Ereignis übersteigt die Zahl der falsch positiven die der richtig positiven Befunde.',
        correct: true,
        explanation:
          'Bei einer Prävalenz um 6 % und einer Spezifität von 0,87 entstehen aus 940 unauffälligen Atemwegen etwa 122 Fehlalarme, denen nur rund 31 erkannte Fälle gegenüberstehen.',
      },
      {
        text: 'Die unmögliche Maskenbeatmung tritt bei etwa 6 % der Narkosen auf.',
        correct: false,
        explanation: 'Etwa 6 % betrifft die schwierige Maskenbeatmung; unmöglich ist sie in 0,04 bis 0,15 %.',
      },
      {
        text: 'Eine dokumentierte frühere schwierige Intubation wiegt schwerer als jeder einzelne Bedside-Test.',
        correct: true,
        explanation: 'Die Anamnese ist der stärkste verfügbare Hinweis und begründet die Planung einschließlich der Wachintubation.',
      },
    ],
  },
  {
    id: 'airway-mtf-2',
    type: 'mtf',
    stem: 'Präoxygenierung und apnoeische Oxygenierung:',
    items: [
      {
        text: 'Ziel der Präoxygenierung ist ein endexspiratorischer Sauerstoffanteil von mindestens 0,9.',
        correct: true,
        explanation: 'Der gemessene ETO₂ ersetzt die Schätzung nach Zeit und zeigt zugleich, ob die Maske dicht sitzt.',
      },
      {
        text: 'Die funktionelle Residualkapazität ist der wesentliche Sauerstoffspeicher des Körpers.',
        correct: true,
        explanation:
          'Bei 2,4 l FRC enthält die Lunge nach Denitrogenierung etwa 2200 ml Sauerstoff; Blut und Gewebe tragen deutlich weniger bei.',
      },
      {
        text: 'Apnoeische Oxygenierung verhindert den Anstieg des arteriellen Kohlendioxids.',
        correct: false,
        explanation:
          'Das Kohlendioxid steigt weiter, unter High-Flow-Nasensauerstoff nur langsamer, etwa 0,15 statt 0,35 bis 0,45 kPa/min.',
      },
      {
        text: 'Die Oberkörperhochlagerung von mindestens 30° verbessert die Präoxygenierung.',
        correct: true,
        explanation: 'Sie vergrößert die funktionelle Residualkapazität und erschwert gleichzeitig den Reflux.',
      },
      {
        text: 'High-Flow-Nasensauerstoff ist das Mittel der Wahl, um eine bereits misslungene Maskenbeatmung zu retten.',
        correct: false,
        explanation:
          'Er wird vor der Einleitung begonnen. Als Rettung nach misslungener Maskenbeatmung ist er ausdrücklich nicht vorgesehen.',
      },
    ],
  },
  {
    id: 'airway-mtf-3',
    type: 'mtf',
    stem: 'Supraglottische Atemwege:',
    items: [
      {
        text: 'Geräte der zweiten Generation dichten mit etwa 30 cmH₂O höher ab als Geräte der ersten Generation.',
        correct: true,
        explanation: 'Die erste Generation erreicht etwa 20 cmH₂O; die festere Cuffform der zweiten Generation erhöht den Dichtungsdruck.',
      },
      {
        text: 'Ein Drainagekanal bietet sicheren Schutz vor Aspiration.',
        correct: false,
        explanation: 'Er leitet Regurgitat ab und erlaubt eine Magensonde, ersetzt aber nicht den Tubus als besten verfügbaren Schutz.',
      },
      {
        text: 'Der Cuffdruck soll gemessen und auf höchstens 60 cmH₂O eingestellt werden.',
        correct: true,
        explanation: 'Höhere Drücke erhöhen Halsschmerzen, Heiserkeit und Nervenschäden, ohne die Dichtigkeit zu verbessern.',
      },
      {
        text: 'Die blinde Intubation durch die Larynxmaske wird als Standardvorgehen nach misslungener Intubation empfohlen.',
        correct: false,
        explanation: 'DAS rät davon ab; mit flexiblem Bronchoskop durch ein geeignetes Gerät ist der Weg dagegen möglich, aber eine Entscheidung für Erfahrene.',
      },
      {
        text: 'Nach gelungener Oxygenierung über den supraglottischen Atemweg ist das Beenden der Narkose der Regelfall.',
        correct: true,
        explanation: 'DAS 2025 sieht das Aufwachenlassen als Standard; Weitermachen oder Intubieren durch das Gerät sind Hochrisikooptionen.',
      },
    ],
  },
  {
    id: 'airway-mtf-4',
    type: 'mtf',
    stem: 'Laryngoskopie und Videolaryngoskopie:',
    items: [
      {
        text: 'Cormack und Lehane Grad III bedeutet, dass nur die Epiglottis sichtbar ist.',
        correct: true,
        explanation: 'Grad IV bedeutet, dass auch die Epiglottis nicht dargestellt werden kann.',
      },
      {
        text: 'Videolaryngoskope aller Bauformen senken die Rate misslungener Intubationen.',
        correct: true,
        explanation:
          'Die Cochrane-Übersicht 2022 fand Risikoverhältnisse von 0,41 bis 0,51 über Macintosh-förmige, stark gekrümmte und kanalführende Spatel.',
      },
      {
        text: 'Stark gekrümmte Spatel sollen ohne Führungsstab benutzt werden, um die Sicht nicht zu verdecken.',
        correct: false,
        explanation: 'Gerade bei ihnen ist ein Führungsstab oder Bougie nötig, weil die gute Sicht das Vorschieben nicht garantiert.',
      },
      {
        text: 'Bei einer Sicht vom Grad III darf der Bougie blind vorgeschoben werden.',
        correct: false,
        explanation: 'DAS 2025 rät davon ab; die blinde Führung erhöht die Verletzungsgefahr, wenn kein Anteil der Stimmritze sichtbar ist.',
      },
      {
        text: 'Die Lagekontrolle erfolgt doppelt: anhaltendes Kapnogramm und Sicht des Tubus zwischen den Stimmlippen.',
        correct: true,
        explanation: 'Thoraxexkursion, Beschlag und Auskultation allein sind unzuverlässig.',
      },
    ],
  },
  {
    id: 'airway-mtf-5',
    type: 'mtf',
    stem: 'Rapid Sequence Induction:',
    items: [
      {
        text: 'Rocuronium wird mit 1,2 mg/kg dosiert, also etwa dem Vierfachen der ED95.',
        correct: true,
        explanation: 'Damit werden innerhalb von etwa 60 Sekunden Intubationsbedingungen erreicht, vergleichbar mit Succinylcholin.',
      },
      {
        text: 'Zwischen Hypnotikum und Relaxans wird gewartet, bis die Maskenbeatmung geprüft ist.',
        correct: false,
        explanation: 'Die Wartezeit verlängert nur die Apnoe; die Leitlinien geben beide Substanzen unmittelbar hintereinander.',
      },
      {
        text: 'Eine sanfte Zwischenbeatmung mit niedrigem Druck ist bei fallender Sättigung zulässig.',
        correct: true,
        explanation: 'Die Hypoxämie ist die größere Gefahr; moderne Leitlinien erlauben die Zwischenbeatmung ausdrücklich.',
      },
      {
        text: 'Die deutsche S1-Leitlinie empfiehlt den Krikoiddruck als Standardmaßnahme der Blitzeinleitung.',
        correct: false,
        explanation:
          'Sie sieht keine Rolle mehr für ihn. DAS 2025 nennt ihn eine pragmatische Option bei besonders hohem Aspirationsrisiko, die bei schlechter Sicht gelöst wird.',
      },
      {
        text: 'Sugammadex macht die Blitzeinleitung mit Rocuronium sicher, weil der Patient nach misslungener Intubation sofort wieder atmet.',
        correct: false,
        explanation:
          'Die Muskelkraft kehrt zurück, der Patient bleibt aber hypnotisiert; bis zur ausreichenden Spontanatmung vergeht Zeit, die bei Hypoxämie fehlt.',
      },
    ],
  },
  {
    id: 'airway-mtf-6',
    type: 'mtf',
    stem: 'Algorithmus und Notfallzugang:',
    items: [
      {
        text: 'Plan A erlaubt höchstens drei Intubationsversuche und einen weiteren durch die erfahrenere Person.',
        correct: true,
        explanation: 'Die Grenze 3 + 1 steht in DAS 2025; die deutsche Leitlinie begrenzt die direkte Laryngoskopie sogar auf zwei Versuche.',
      },
      {
        text: 'Für den Notfallzugang am Hals werden Skalpell Nr. 10, Bougie und ein geblockter Tubus mit 6,0 mm Innendurchmesser verwendet.',
        correct: true,
        explanation: 'Diese Ausstattung ist in DAS 2025 festgelegt; der Hautschnitt verläuft senkrecht in der Mittellinie.',
      },
      {
        text: 'Punktionsverfahren sind der chirurgischen Koniotomie überlegen.',
        correct: false,
        explanation:
          'Die deutsche Leitlinie hält das chirurgische Vorgehen bei Geschwindigkeit, Erfolg und Komplikationen für überlegen, ohne eine einzelne Technik evidenzbasiert festlegen zu können.',
      },
      {
        text: 'Vor dem Notfallzugang wird das Muskelrelaxans vollständig nachgegeben.',
        correct: true,
        explanation: 'Ein nicht relaxierter Patient erschwert den Zugang und kann Laryngospasmus und Pressen zeigen.',
      },
      {
        text: 'Das Notfallset wird erst geöffnet, wenn „cannot intubate, cannot oxygenate“ ausgerufen wurde.',
        correct: false,
        explanation: 'Es wird parallel zu den Plänen A bis C vorbereitet; der häufigste Grund für Misserfolg ist der zu späte Beginn.',
      },
    ],
  },
  {
    id: 'airway-sba-1',
    type: 'sba',
    stem: 'Eine adipöse Patientin (BMI 44) soll notfallmäßig intubiert werden. Nach vollständiger Präoxygenierung mit ETO₂ 0,9 wird Rocuronium 1,2 mg/kg gegeben. Welche Maßnahme verlängert die Zeit bis zum Abfall der Sättigung am wirksamsten?',
    options: [
      'Wechsel von Rocuronium auf Succinylcholin',
      'Belassen einer Nasenbrille mit hohem Sauerstofffluss während der Laryngoskopie',
      'Verlängerung der Präoxygenierung auf zehn Minuten',
      'Krikoiddruck durch eine geübte Assistenz',
    ],
    answer: 1,
    explanation:
      'Ist der Speicher einmal gefüllt (ETO₂ 0,9), bringt längeres Präoxygenieren nichts mehr; die apnoeische Oxygenierung ersetzt dagegen einen Teil der laufenden Sauerstoffaufnahme und verlängert die tolerierte Apnoe deutlich. Die Wahl des Relaxans ändert die Anschlagzeit um Sekunden, nicht die Reserve, und der Krikoiddruck wirkt auf die Aspiration, nicht auf die Oxygenierung.',
  },
  {
    id: 'airway-sba-2',
    type: 'sba',
    stem: 'Nach drei misslungenen Intubationsversuchen und einem vierten durch den Oberarzt lässt sich über eine Larynxmaske der zweiten Generation problemlos beatmen, die Sättigung liegt bei 99 %. Der Eingriff ist elektiv. Was ist das leitliniengerechte Vorgehen?',
    options: [
      'Fiberoptische Intubation durch die Larynxmaske, um den Atemweg endgültig zu sichern',
      'Fortführen des Eingriffs mit der Larynxmaske, da die Beatmung gelingt',
      'Anhalten, mit dem Team sprechen und die Narkose beenden',
      'Sofortiger Notfallzugang am Hals, da Plan A gescheitert ist',
    ],
    answer: 2,
    explanation:
      'Nach gelungenem Plan B ist der Regelfall, anzuhalten, zu besprechen und den Patienten aufwachen zu lassen; der Eingriff ist elektiv und kann geplant mit Wachintubation wiederholt werden. Weitermachen oder durch das Gerät zu intubieren sind Hochrisikooptionen, die eine erfahrene Entscheidung und eine dringliche Indikation verlangen. Ein Notfallzugang ist bei gesicherter Oxygenierung nicht indiziert.',
  },
  {
    id: 'airway-sba-3',
    type: 'sba',
    stem: 'Welche Aussage zur Wachintubation trifft zu?',
    options: [
      'Die Sedierung ist Voraussetzung für das Gelingen und wird vor der Topikalisierung aufgebaut.',
      'Die Höchstdosis von Lidocain zur Topikalisierung beträgt 9 mg/kg bezogen auf das Magermasse-Gewicht.',
      'Nach misslungener Wachintubation ist die Einleitung einer Allgemeinanästhesie der Regelweg.',
      'Die Ablehnung durch den Patienten ist eine relative Gegenanzeige.',
    ],
    answer: 1,
    explanation:
      'Die DAS-Leitlinie nennt 9 mg/kg Lidocain bezogen auf das Magermasse-Gewicht als Obergrenze, nicht als Zielwert. Die Sedierung ist optional und ersetzt niemals eine geprüfte Topikalisierung. Nach 3 + 1 erfolglosen Versuchen ist der Regelweg das Verschieben, nicht die Allgemeinanästhesie. Die Ablehnung durch den Patienten ist die einzige absolute Gegenanzeige.',
  },
  {
    id: 'an-mtf-larynx',
    type: 'mtf',
    stem: 'Zur Innervation des Larynx:',
    items: [
      { text: 'Der M. cricothyroideus wird vom N. laryngeus recurrens innerviert.', correct: false, explanation: 'Er wird vom R. externus des N. laryngeus superior innerviert und ist der einzige so versorgte Kehlkopfmuskel.' },
      { text: 'Die Schleimhaut oberhalb der Stimmlippen wird vom R. internus des N. laryngeus superior sensibel versorgt.', correct: true, explanation: 'Der R. internus tritt durch die Membrana thyrohyoidea und versorgt die supraglottische Schleimhaut.' },
      { text: 'Der M. cricoarytaenoideus posterior ist der einzige Öffner der Stimmritze.', correct: true, explanation: 'Fällt er beidseits aus, stehen die Stimmlippen paramedian und es entsteht inspiratorischer Stridor.' },
      { text: 'Die Vorderseite der Epiglottis wird vom N. glossopharyngeus versorgt.', correct: true, explanation: 'Hinteres Zungendrittel, Vallecula und Vorderseite der Epiglottis gehören zum Gebiet des IX. Hirnnervs.' },
      { text: 'Der linke N. laryngeus recurrens schlingt sich um die A. subclavia.', correct: false, explanation: 'Links um den Aortenbogen, rechts um die A. subclavia; deshalb ist der linke Nerv länger und häufiger betroffen.' },
    ],
  },
  {
    id: 'an-mtf-recurrens',
    type: 'mtf',
    stem: 'Nach einer Thyreoidektomie zeigt ein Patient im Aufwachraum inspiratorischen Stridor. Zutreffend ist:',
    items: [
      { text: 'Eine beidseitige Recurrensparese ist eine mögliche Ursache.', correct: true, explanation: 'Beidseitiger Ausfall der Abduktoren lässt die Stimmlippen paramedian stehen.' },
      { text: 'Eine einseitige Recurrensparese führt typischerweise zur Atemwegsverlegung.', correct: false, explanation: 'Einseitig führt sie meist zu Heiserkeit; Verlegung ist typisch für den beidseitigen Ausfall.' },
      { text: 'Ein Halshämatom muss ausgeschlossen werden.', correct: true, explanation: 'Ein Hämatom komprimiert Atemweg und Venen; Entlastung durch Eröffnen der Wunde.' },
      { text: 'Eine Hypokalzämie kommt als Ursache in Frage.', correct: true, explanation: 'Nach Entfernung oder Schädigung der Nebenschilddrüsen kann ein Laryngospasmus durch Hypokalzämie auftreten, meist erst nach 24–72 h.' },
      { text: 'Eine Läsion des R. externus des N. laryngeus superior verursacht Stridor.', correct: false, explanation: 'Sie verursacht eine monotone, leise Stimme durch Ausfall des Stimmlippenspanners, keinen Stridor.' },
    ],
  },
  {
    id: 'an-sba-wachintubation',
    type: 'sba',
    stem: 'Welche Struktur wird bei der transtrachealen Injektion von Lokalanästhetikum zur Wachintubation durchstochen?',
    options: ['Membrana thyrohyoidea', 'Lig. cricothyroideum', 'Lig. hyoepiglotticum', 'Pars membranacea der Trachea', 'Lig. vocale'],
    answer: 1,
    explanation:
      'Die Nadel wird durch das Lig. cricothyroideum in die Trachea vorgeschoben; der Hustenstoß verteilt das Lokalanästhetikum unter und über die Stimmlippen. Die Membrana thyrohyoidea ist der Ort des Blocks des R. internus des N. laryngeus superior.',
  },
  {
    id: 'aw-mtf-tubus',
    type: 'mtf',
    stem: 'Zu Tubus und Cuff:',
    items: [
      {
        text: 'Der Atemwegswiderstand steigt bei laminarer Strömung mit der vierten Potenz des Radius.',
        correct: true,
        explanation: 'Ein Tubus mit 6,0 mm hat gegenüber 8,0 mm etwa den dreifachen Widerstand.',
      },
      {
        text: 'Ein möglichst großer Tubus ist beim Erwachsenen grundsätzlich vorteilhaft.',
        correct: false,
        explanation: 'Er erhöht Halsschmerzen, Heiserkeit und Schleimhautschäden; 7,0 bis 8,0 mm genügen.',
      },
      {
        text: 'Der Cuffdruck soll zwischen 20 und 30 cmH₂O liegen.',
        correct: true,
        explanation: 'Darüber droht Schleimhautischämie, darunter läuft Sekret vorbei.',
      },
      {
        text: 'Unter Lachgas bleibt der Cuffdruck konstant.',
        correct: false,
        explanation: 'Lachgas diffundiert in den Cuff; der Druck erreicht binnen einer Stunde das Zwei- bis Dreifache.',
      },
      {
        text: 'Das Tasten des Kontrollballons ersetzt die Messung mit dem Manometer.',
        correct: false,
        explanation: 'Die Schätzung liegt regelmäßig daneben, in beide Richtungen.',
      },
    ],
  },
  {
    id: 'aw-mtf-lage',
    type: 'mtf',
    stem: 'Zur Lage des Tubus:',
    items: [
      {
        text: 'Nur die anhaltende Kapnographie schließt eine ösophageale Lage sicher aus.',
        correct: true,
        explanation: 'Fehlendes Kohlendioxid über mehrere Atemzüge bedeutet ösophageale Lage, bis das Gegenteil bewiesen ist.',
      },
      {
        text: 'Eine zu tiefe Intubation führt meist in den linken Hauptbronchus.',
        correct: false,
        explanation: 'Der rechte zweigt flacher ab; die einseitige Intubation ist fast immer rechts.',
      },
      {
        text: 'Beugung des Kopfes schiebt den Tubus tiefer.',
        correct: true,
        explanation: 'Bis zu zwei Zentimeter; Streckung zieht ihn heraus, beim Kind bis zur Extubation.',
      },
      {
        text: 'Eine Cuffhernie bessert sich nach Entblocken.',
        correct: true,
        explanation: 'Der überblähte Cuff fällt über die Spitze und verlegt das Lumen.',
      },
      {
        text: 'Nach einer Umlagerung in Bauchlage ist eine erneute Lagekontrolle entbehrlich.',
        correct: false,
        explanation: 'Jede Umlagerung verschiebt die Lage; Kapnographie, Auskultation und Drücke werden erneut geprüft.',
      },
    ],
  },
  {
    id: 'aw-mtf-kind',
    type: 'mtf',
    stem: 'Zum Atemweg beim Kind:',
    items: [
      {
        text: 'Beim Säugling wird eine Rolle unter die Schultern statt eines Kissens unter den Kopf gelegt.',
        correct: true,
        explanation: 'Der große Hinterkopf beugt den Hals ohnehin; ein Kissen verschlechtert die Sicht.',
      },
      {
        text: 'Geblockte Tuben sind beim Kind unter acht Jahren kontraindiziert.',
        correct: false,
        explanation: 'Moderne Niederdruck-Cuffs mit Druckmessung sind heute Standard.',
      },
      {
        text: 'Der Sauerstoffverbrauch liegt beim Säugling bei 6 bis 8 ml/kg/min.',
        correct: true,
        explanation: 'Gegenüber 3 bis 4 beim Erwachsenen, bei kleinerer funktioneller Residualkapazität.',
      },
      {
        text: 'Für geblockte Tuben gilt die Formel Alter/4 + 3,5 mm.',
        correct: true,
        explanation: 'Die Einführtiefe entspricht etwa dem dreifachen Innendurchmesser.',
      },
      {
        text: 'Die Koniotomie ist beim Kind unter acht Jahren das Verfahren der Wahl beim nicht beherrschbaren Atemweg.',
        correct: false,
        explanation: 'Die Membran ist zu klein; eingesetzt wird die Kanülentechnik, und chirurgische Hilfe wird sofort geholt.',
      },
    ],
  },
  {
    id: 'aw-sba-cuff',
    type: 'sba',
    stem: 'Nach 45 min Narkose mit 60 % Lachgas klagt die Beatmung über keinen Alarm, der Cuff wurde initial auf 25 cmH₂O eingestellt. Was ist zu erwarten?',
    options: [
      'Ein Cuffdruck um 60 cmH₂O mit drohender Schleimhautischämie',
      'Ein unveränderter Cuffdruck',
      'Ein Druckabfall durch Diffusion aus dem Cuff',
      'Eine Cuffruptur',
      'Keine Relevanz, da der Druck nur bei Beatmungsdrücken über 30 cmH₂O zählt',
    ],
    answer: 0,
    explanation: 'Lachgas diffundiert in den Cuff; der Druck überschreitet den Kapillardruck der Schleimhaut. Kontrolle mit dem Manometer.',
  },
  {
    id: 'aw-sba-blutung',
    type: 'sba',
    stem: 'Bei einer Nachblutung nach Tonsillektomie soll ein Kind notfallmäßig intubiert werden. Was ist am wichtigsten?',
    options: [
      'Zwei großlumige Sauger und direkte Laryngoskopie mit Absaugen unter Sicht',
      'Videolaryngoskopie als erste Wahl',
      'Flexible Endoskopie am wachen Kind',
      'Larynxmaske als definitiver Atemweg',
      'Nüchternheit abwarten',
    ],
    answer: 0,
    explanation:
      'Blut macht Optiken unbrauchbar. Das Kind gilt als nicht nüchtern; Seiten- und Kopftieflage werden erwogen, der Zugang von außen früh bedacht.',
  },
  {
    id: 'aw-sba-hws',
    type: 'sba',
    stem: 'Ein Traumapatient mit angelegter Halskrause muss intubiert werden. Wie wird vorgegangen?',
    options: [
      'Vorderschale öffnen, manuelle In-Line-Stabilisierung, Videolaryngoskop',
      'Halskrause belassen und mit direktem Laryngoskop intubieren',
      'Halskrause entfernen und den Kopf frei überstrecken',
      'Blinde nasale Intubation',
      'Primär Koniotomie',
    ],
    answer: 0,
    explanation:
      'Die geschlossene Vorderschale begrenzt die Mundöffnung. Eine Person hält den Kopf, das Videolaryngoskop braucht weniger Bewegung der Halswirbelsäule.',
  },
]

export default questions
