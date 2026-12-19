import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'statistik-mtf-1',
    type: 'mtf',
    stem: 'Zu Datentypen und Lagemaßen:',
    items: [
      {
        text: 'Die ASA-Klassifikation ist ein ordinales Merkmal.',
        correct: true,
        explanation: 'Die Klassen haben eine Rangfolge, aber keine gleichen Abstände.',
      },
      {
        text: 'Die Temperatur in °C ist verhältnisskaliert.',
        correct: false,
        explanation: 'Ohne absoluten Nullpunkt ist sie intervallskaliert; 20 °C ist nicht doppelt so warm wie 10 °C.',
      },
      {
        text: 'Bei rechtsschiefer Verteilung liegt der Mittelwert über dem Median.',
        correct: true,
        explanation: 'Der lange Ausläufer nach oben zieht den Mittelwert nach rechts.',
      },
      {
        text: 'Der Median ist robuster gegenüber Ausreißern als der Mittelwert.',
        correct: true,
        explanation: 'Er hängt nur von der Rangfolge ab, nicht von der Größe extremer Werte.',
      },
      {
        text: 'Schmerzwerte auf einer numerischen Ratingskala werden idealerweise mit Mittelwert und Standardabweichung beschrieben.',
        correct: false,
        explanation: 'Ordinale Daten werden mit Median und Interquartilsabstand beschrieben.',
      },
    ],
  },
  {
    id: 'statistik-mtf-2',
    type: 'mtf',
    stem: 'Zu Streuung, Standardfehler und Konfidenzintervall:',
    items: [
      {
        text: 'Bei Normalverteilung liegen etwa 95 % der Werte innerhalb von ±1,96 Standardabweichungen um den Mittelwert.',
        correct: true,
        explanation: '±1 SD umfasst etwa 68 %, ±3 SD etwa 99,7 %.',
      },
      {
        text: 'Der Standardfehler des Mittelwerts ist die Standardabweichung geteilt durch die Wurzel der Fallzahl.',
        correct: true,
        explanation: 'SEM = SD / √n.',
      },
      {
        text: 'Eine Verdopplung der Fallzahl halbiert den Standardfehler.',
        correct: false,
        explanation: 'Dazu ist die vierfache Fallzahl nötig, da n unter der Wurzel steht.',
      },
      {
        text: 'Die Standardabweichung beschreibt die Streuung der Einzelwerte, der Standardfehler die Genauigkeit der Schätzung des Mittelwerts.',
        correct: true,
        explanation: 'Deshalb eignet sich SEM nicht zur Beschreibung von Patientendaten.',
      },
      {
        text: 'Ein 95-%-Konfidenzintervall enthält 95 % aller Messwerte der Stichprobe.',
        correct: false,
        explanation: 'Das beschreibt ein Referenzintervall; das Konfidenzintervall bezieht sich auf die Schätzung eines Parameters.',
      },
    ],
  },
  {
    id: 'statistik-mtf-3',
    type: 'mtf',
    stem: 'Zu Hypothesentest und Teststärke:',
    items: [
      {
        text: 'Der p-Wert ist die Wahrscheinlichkeit, dass die Nullhypothese zutrifft.',
        correct: false,
        explanation:
          'Er ist die Wahrscheinlichkeit eines mindestens so extremen Ergebnisses unter der Annahme, dass die Nullhypothese zutrifft.',
      },
      {
        text: 'Ein Fehler 1. Art ist ein falsch positiver Befund.',
        correct: true,
        explanation: 'Die Nullhypothese wird verworfen, obwohl kein Effekt besteht; seine Wahrscheinlichkeit ist α.',
      },
      {
        text: 'Die Teststärke entspricht 1 − β.',
        correct: true,
        explanation: 'Sie ist die Wahrscheinlichkeit, einen bestehenden Effekt nachzuweisen.',
      },
      {
        text: 'Eine größere Streuung der Messwerte erhöht die Teststärke.',
        correct: false,
        explanation: 'Größere Streuung verringert die Teststärke; Effektgröße, Fallzahl und α erhöhen sie.',
      },
      {
        text: 'Ein nicht signifikantes Ergebnis einer kleinen Studie belegt, dass kein Unterschied besteht.',
        correct: false,
        explanation: 'Bei geringer Teststärke kann ein Fehler 2. Art vorliegen.',
      },
    ],
  },
  {
    id: 'statistik-mtf-4',
    type: 'mtf',
    stem: 'Zur Wahl statistischer Tests:',
    items: [
      {
        text: 'Zum Vergleich der Mittelwerte zweier unabhängiger, normalverteilter Gruppen dient der ungepaarte t-Test.',
        correct: true,
        explanation: 'Er ist der parametrische Standardtest für zwei unverbundene Gruppen.',
      },
      {
        text: 'Der Mann-Whitney-U-Test ist für verbundene Stichproben gedacht.',
        correct: false,
        explanation: 'Er vergleicht unverbundene Stichproben; für verbundene dient der Wilcoxon-Vorzeichen-Rang-Test.',
      },
      {
        text: 'Für Häufigkeiten in einer Vierfeldertafel mit sehr kleinen erwarteten Zellhäufigkeiten ist der exakte Test nach Fisher geeignet.',
        correct: true,
        explanation: 'Der Chi²-Test ist bei erwarteten Häufigkeiten unter etwa fünf unzuverlässig.',
      },
      {
        text: 'Bei drei Gruppen werden normalverteilte Daten mit einer Varianzanalyse statt mit wiederholten t-Tests verglichen.',
        correct: true,
        explanation: 'Wiederholte t-Tests erhöhen die Rate falsch positiver Befunde.',
      },
      {
        text: 'Der Kruskal-Wallis-Test ist ein parametrischer Test.',
        correct: false,
        explanation: 'Er ist das rangbasierte, nichtparametrische Gegenstück zur einfaktoriellen ANOVA.',
      },
    ],
  },
  {
    id: 'statistik-mtf-5',
    type: 'mtf',
    stem: 'Zu diagnostischen Tests:',
    items: [
      {
        text: 'Die Sensitivität ist der Anteil der Kranken mit positivem Testergebnis.',
        correct: true,
        explanation: 'Richtig Positive geteilt durch alle Kranken.',
      },
      {
        text: 'Der positive prädiktive Wert ist unabhängig von der Prävalenz.',
        correct: false,
        explanation: 'Er sinkt mit abnehmender Prävalenz deutlich.',
      },
      {
        text: 'Ein negativer Befund eines hoch sensitiven Tests macht die Erkrankung unwahrscheinlich.',
        correct: true,
        explanation: 'Ein hoch sensitiver Test hat wenige falsch Negative.',
      },
      {
        text: 'Die positive Likelihood Ratio berechnet sich als Sensitivität / (1 − Spezifität).',
        correct: true,
        explanation: 'Sie überführt Vortest-Odds in Nachtest-Odds und ist prävalenzunabhängig.',
      },
      {
        text: 'Eine AUC von 0,5 kennzeichnet einen perfekten Test.',
        correct: false,
        explanation: '0,5 entspricht dem Zufall, 1 der perfekten Trennung.',
      },
    ],
  },
  {
    id: 'statistik-mtf-6',
    type: 'mtf',
    stem: 'Zu Risikomaßen und Studiendesign:',
    items: [
      {
        text: 'Senkt eine Therapie die Ereignisrate von 10 % auf 5 %, beträgt die Number Needed to Treat 20.',
        correct: true,
        explanation: 'ARR = 0,05; NNT = 1 / 0,05 = 20.',
      },
      {
        text: 'Die relative Risikoreduktion hängt stark vom Ausgangsrisiko ab.',
        correct: false,
        explanation: 'Die RRR bleibt oft konstant; ARR und NNT ändern sich mit dem Ausgangsrisiko.',
      },
      {
        text: 'In einer Fall-Kontroll-Studie wird das Effektmaß als Odds Ratio angegeben.',
        correct: true,
        explanation: 'Die Ereignisrate ist durch die Auswahl der Fälle festgelegt, ein Risiko lässt sich nicht berechnen.',
      },
      {
        text: 'Eine größere Fallzahl beseitigt systematische Fehler.',
        correct: false,
        explanation: 'Sie verringert nur den Zufallsfehler; Bias muss durch das Design verhindert werden.',
      },
      {
        text: 'Die Intention-to-treat-Analyse wertet Patienten in der Gruppe aus, der sie zugeteilt wurden.',
        correct: true,
        explanation: 'Dadurch bleibt der Vorteil der Randomisierung erhalten.',
      },
    ],
  },
  {
    id: 'statistik-mtf-7',
    type: 'mtf',
    stem: 'Zu Metaanalyse, Korrelation und Regression:',
    items: [
      {
        text: 'Im Forest-Plot entspricht die Größe des Kästchens dem Gewicht der Studie.',
        correct: true,
        explanation: 'Das Gewicht folgt meist dem Kehrwert der Varianz.',
      },
      {
        text: 'Kreuzt das 95-%-Konfidenzintervall eines Risk Ratio den Wert 1, ist das Ergebnis auf dem 5-%-Niveau nicht signifikant.',
        correct: true,
        explanation: 'RR 1 bedeutet keinen Unterschied.',
      },
      {
        text: 'Ein hohes I² spricht für eine geringe Heterogenität zwischen den Studien.',
        correct: false,
        explanation: 'Ein hohes I² zeigt erhebliche, nicht zufällige Unterschiede zwischen den Studien.',
      },
      {
        text: 'Ein hoher Korrelationskoeffizient belegt die Übereinstimmung zweier Messverfahren.',
        correct: false,
        explanation:
          'Für Methodenvergleiche dient die Bland-Altman-Analyse; zwei Verfahren können hoch korrelieren und dennoch systematisch abweichen.',
      },
      {
        text: 'Ein asymmetrischer Funnel-Plot weist auf Publikationsbias hin.',
        correct: true,
        explanation: 'Kleine Studien mit ungünstigem Ergebnis fehlen dann.',
      },
    ],
  },
  {
    id: 'statistik-sba-1',
    type: 'sba',
    stem: 'Ein Schnelltest hat eine Sensitivität von 90 % und eine Spezifität von 90 %. Er wird in einer Population mit einer Prävalenz von 1 % eingesetzt. Welche Aussage trifft am ehesten zu?',
    options: [
      'Etwa 90 % der positiv Getesteten sind erkrankt',
      'Weniger als 10 % der positiv Getesteten sind erkrankt',
      'Der negative prädiktive Wert liegt unter 90 %',
      'Die Likelihood Ratio hängt von der Prävalenz ab',
      'Die Spezifität sinkt bei niedriger Prävalenz',
    ],
    answer: 1,
    explanation:
      'Bei 10 000 Personen sind 100 krank: 90 richtig positiv. Von 9900 Gesunden sind 10 % falsch positiv, also 990. Der positive prädiktive Wert beträgt 90 / 1080 ≈ 8 %. Der negative prädiktive Wert liegt dagegen nahe 100 %. Sensitivität, Spezifität und Likelihood Ratios sind Testeigenschaften und hängen nicht von der Prävalenz ab.',
  },
  {
    id: 'statistik-sba-2',
    type: 'sba',
    stem: 'Eine randomisierte Studie vergleicht die postoperative Übelkeit unter zwei Antiemetika. 30 % der Kontroll- und 20 % der Verumgruppe erbrechen. Welche Angabe ist korrekt?',
    options: [
      'Die relative Risikoreduktion beträgt 10 %',
      'Die Number Needed to Treat beträgt 10',
      'Das relative Risiko beträgt 1,5',
      'Die absolute Risikoreduktion beträgt 33 %',
      'Die Odds Ratio entspricht exakt dem relativen Risiko',
    ],
    answer: 1,
    explanation:
      'ARR = 30 % − 20 % = 10 Prozentpunkte, NNT = 1 / 0,1 = 10. Das relative Risiko beträgt 0,2 / 0,3 ≈ 0,67, die relative Risikoreduktion etwa 33 %. Die Odds Ratio (0,25 / 0,43 ≈ 0,58) weicht bei häufigen Ereignissen deutlich vom relativen Risiko ab.',
  },
  {
    id: 'statistik-sba-3',
    type: 'sba',
    stem: 'Ein neues nichtinvasives Herzzeitvolumen-Messverfahren soll mit der Thermodilution verglichen werden. Welche Auswertung ist am besten geeignet?',
    options: [
      'Pearson-Korrelationskoeffizient',
      'Ungepaarter t-Test',
      'Bland-Altman-Analyse mit mittlerer Abweichung und Übereinstimmungsgrenzen',
      'Chi²-Test',
      'Lineare Regression mit Bestimmtheitsmaß r²',
    ],
    answer: 2,
    explanation:
      'Die Korrelation misst nur, ob zwei Größen gemeinsam steigen, nicht ob sie übereinstimmen; eine systematische Abweichung bleibt unentdeckt. Die Bland-Altman-Analyse trägt die Differenz gegen den Mittelwert beider Verfahren auf und gibt Bias und Übereinstimmungsgrenzen (Bias ± 1,96 SD der Differenzen) an.',
  },
  {
    id: 'stat-mtf-survival',
    type: 'mtf',
    stem: 'Zur Analyse von Überlebenszeiten:',
    items: [
      { text: 'Eine zensierte Beobachtung erzeugt keine Stufe in der Kaplan-Meier-Kurve.', correct: true, explanation: 'Sie verkleinert nur die Risikomenge, sodass die nächste Stufe tiefer ausfällt.' },
      { text: 'Der Log-Rank-Test liefert ein Effektmaß.', correct: false, explanation: 'Er liefert nur einen p-Wert; das Effektmaß stammt aus der Cox-Regression als Hazard Ratio.' },
      { text: 'Eine Hazard Ratio von 0,7 bedeutet 30 Prozent mehr Lebenszeit.', correct: false, explanation: 'Sie bedeutet eine um 30 Prozent niedrigere Ereignisrate zu jedem Zeitpunkt; gewonnene Zeit wird über mediane Überlebenszeiten oder die Fläche unter der Kurve beschrieben.' },
      { text: 'Das Cox-Modell setzt ein über die Zeit konstantes Verhältnis der Ereignisraten voraus.', correct: true, explanation: 'Proportionale Hazards; sich kreuzende Kurven verletzen diese Voraussetzung.' },
      { text: '„Median nicht erreicht“ bedeutet, dass die Studie zu kurz war, um irgendein Ereignis zu beobachten.', correct: false, explanation: 'Es bedeutet nur, dass am Ende der Beobachtung mehr als die Hälfte der Gruppe ereignisfrei war.' },
    ],
  },
  {
    id: 'stat-sba-zensierung',
    type: 'sba',
    stem: 'In einer Studie zur Langzeitsterblichkeit brechen überwiegend die schwerkranken Patienten die Nachbeobachtung ab. Welche Folge hat das?',
    options: [
      'Keine, da die Kaplan-Meier-Methode Zensierungen korrekt berücksichtigt',
      'Die Annahme der nichtinformativen Zensierung ist verletzt und das Überleben wird überschätzt',
      'Der Log-Rank-Test wird dadurch konservativ',
      'Die Hazard Ratio bleibt unverzerrt, nur das Konfidenzintervall wird breiter',
      'Die mediane Überlebenszeit wird dadurch unterschätzt',
    ],
    answer: 1,
    explanation:
      'Kaplan-Meier verarbeitet Zensierungen nur unter der Annahme, dass Zensierte dasselbe weitere Risiko tragen wie Verbleibende. Hängt die Zensierung mit der Prognose zusammen, ist sie informativ und das geschätzte Überleben zu günstig. Das betrifft Punktschätzer ebenso wie den Test.',
  },
  {
    id: 'stat-mtf-nichtunterlegenheit',
    type: 'mtf',
    stem: 'Zu Nichtunterlegenheitsstudien:',
    items: [
      { text: 'Die Marge wird vor Studienbeginn festgelegt und klinisch begründet.', correct: true, explanation: 'Eine nachträgliche Festlegung oder der Wechsel von einer Überlegenheitsfrage nach Studienende ist nicht zulässig.' },
      { text: 'Die Marge darf größer sein als der Effekt des Standards gegenüber Placebo.', correct: false, explanation: 'Dann könnte eine wirkungslose Behandlung als nichtunterlegen gelten; das ist der Verlust der assay sensitivity.' },
      { text: 'In Nichtunterlegenheitsstudien ist die Intention-to-treat-Analyse die konservative.', correct: false, explanation: 'Umgekehrt: Protokollverletzungen verwischen Unterschiede und begünstigen das erwünschte Ergebnis. Gefordert sind beide Analysen mit übereinstimmendem Befund.' },
      { text: 'Liegt die untere Intervallgrenze über null, darf zusätzlich auf Überlegenheit geschlossen werden.', correct: true, explanation: 'Dieser Schritt ist erlaubt und erfordert keine Korrektur für multiples Testen.' },
      { text: 'Eine Äquivalenzstudie prüft nur die untere Grenze.', correct: false, explanation: 'Sie verlangt, dass das Intervall vollständig zwischen unterer und oberer Marge liegt.' },
    ],
  },
  {
    id: 'stat-sba-ni-intervall',
    type: 'sba',
    stem: 'Die Marge beträgt 5 Prozentpunkte. Das 95-%-Intervall der Differenz (neu minus Standard) reicht von −3 bis +7 Prozentpunkten. Was folgt?',
    options: [
      'Überlegenheit nachgewiesen',
      'Nichtunterlegenheit nachgewiesen, Überlegenheit nicht',
      'Unterlegenheit nachgewiesen',
      'Weder Nichtunterlegenheit noch Überlegenheit nachgewiesen',
      'Äquivalenz nachgewiesen',
    ],
    answer: 1,
    explanation:
      'Die untere Grenze von −3 liegt oberhalb der Marge von −5, damit ist die Nichtunterlegenheit nachgewiesen. Sie liegt aber unterhalb von null, sodass ein Unterschied nicht gesichert ist. Für Äquivalenz müsste auch die obere Grenze innerhalb der Marge liegen.',
  },
  {
    id: 'stat-mtf-konfidenzintervall',
    type: 'mtf',
    stem: 'Zur Deutung eines 95-%-Konfidenzintervalls:',
    items: [
      { text: 'Der wahre Wert liegt mit 95-prozentiger Wahrscheinlichkeit im Intervall.', correct: false, explanation: 'Der wahre Wert ist fest, zufällig ist das Intervall. Bei unendlicher Wiederholung enthielten 95 % der Intervalle den wahren Wert; die Wahrscheinlichkeitsaussage über den Wert selbst heißt Kredibilitätsintervall.' },
      { text: 'Schließt das Intervall den Wert ohne Effekt ein, ist das Ergebnis nicht signifikant.', correct: true, explanation: 'Null bei Differenzen, eins bei Verhältnissen; das Intervall enthält damit die Testentscheidung.' },
      { text: 'Überlappen sich die Intervalle zweier Gruppen, ist der Unterschied nicht signifikant.', correct: false, explanation: 'Entscheidend ist das Konfidenzintervall der Differenz; überlappende Einzelintervalle schließen Signifikanz nicht aus.' },
      { text: 'Ein nicht signifikantes Ergebnis mit weitem Intervall spricht gegen einen relevanten Effekt.', correct: false, explanation: 'Es spricht nur dafür, dass die Studie zu klein war. Gegen einen relevanten Effekt spricht ein enges Intervall um null.' },
      { text: 'Innerhalb des Intervalls sind alle Werte gleich wahrscheinlich.', correct: false, explanation: 'Die Werte am Rand sind deutlich weniger gut mit den Daten vereinbar als der Punktschätzer.' },
    ],
  },
]

export default questions
