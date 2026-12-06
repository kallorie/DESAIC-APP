# Stilrichtlinie für die Kapitel

Maßstab ist ein deutschsprachiges Fachlehrbuch der Anästhesiologie auf Facharztniveau, nicht ein
Blogbeitrag und nicht ein Vorlesungsskript. Die Inhalte sollen auch in zwei Jahren noch präzise und
zitierfähig wirken.

## Sprache

- **Keine direkte Anrede.** Kein „du“, kein „Sie“, kein „wir“ im Sinne von „wir machen das so“.
  Stattdessen unpersönlich: „Daraus folgt“, „Zu unterscheiden sind“, „In der Praxis gilt“.
- **Keine Aufforderungen an die lesende Person.** Statt „Probiere aus, was passiert, wenn …“ heißt es
  „Die Grafik zeigt, dass …“ oder „Variiert man die Nachlast, so …“.
- **Sachlicher Ton.** Keine Spannungsbögen, keine rhetorischen Fragen, keine Ausrufe, keine Wertungen
  wie „genial“, „dramatisch“ oder „berüchtigt“. Bedeutung wird durch Fakten gezeigt, nicht behauptet.
- **Fachsprache verwenden**, wo sie eindeutig ist (Compliance, Elastance, Vorlast, Perfusionsdruck),
  und einmal einführen, wenn sie das erste Mal vorkommt. Umgangssprachliche Umschreibungen wie
  „das Herz pumpt kräftiger“ durch die fachlich präzise Formulierung ersetzen.
- **Quantifizieren statt qualifizieren.** Nicht „stark erhöht“, sondern „auf das Zwei- bis Dreifache“
  oder mit Zahlenbereich und Einheit.
- Einheiten im SI-System zuerst, den klinisch gebräuchlichen Wert in Klammern: „13,3 kPa (100 mmHg)“.
  Dezimalkomma, Tausenderpunkt nur wo nötig, geschütztes Leerzeichen gedanklich vor der Einheit.
- Englische Fachbegriffe gehören in die `<Englisch>`-Box am Kapitelanfang und dürfen im Text in
  Klammern stehen, wenn die EDAIC sie so verwendet.

## Aufbau eines Kapitels

1. Ein bis zwei Sätze zur Einordnung: Worum geht es, und welche klinische Konsequenz hat es. Sachlich,
   ohne Fallgeschichte als Aufhänger.
2. `<Englisch>`-Box mit den englischen Fachbegriffen des Kapitels.
3. Abschnitte mit `##`. Jeder Abschnitt ist eine abgeschlossene Lerneinheit, weil der Lesefortschritt
   pro Abschnitt gespeichert wird.
4. Innerhalb der Abschnitte `###` für Unterpunkte, Tabellen für Vergleiche und Normwerte.

## Didaktische Boxen

- `<Merke>`: ein Sachverhalt, der auswendig gekonnt werden muss, meist Formel, Normwert oder Regel.
- `<Klinik>`: die Konsequenz für die anästhesiologische oder intensivmedizinische Praxis, sachlich
  formuliert, ohne erfundene Patientengeschichten.
- `<Pruefung>`: Abgrenzungen, die in der EDAIC regelmäßig geprüft oder verwechselt werden.
- `<Englisch>`: Begriffsliste, nur am Kapitelanfang.

Boxen sind Zuspitzungen, keine Zweitfassung des Fließtextes. Pro Abschnitt höchstens zwei.

## Abbildungen

Abbildungen aus den Quellbüchern werden nicht übernommen, da sie urheberrechtlich geschützt sind und
die App über ihren Link erreichbar ist. Wichtige Abbildungen werden stattdessen als eigene, möglichst
interaktive Grafik neu umgesetzt. Die Quelle der dargestellten Zusammenhänge wird in `meta.ts` mit
Kapitel und Seitenzahl angegeben, damit das Original im Buch nachgeschlagen werden kann.

Je Abschnitt gehört in der Regel mindestens eine Abbildung; Zusammenhänge, die sich zeichnen lassen,
werden gezeichnet und nicht nur beschrieben.

**Gestaltung.** Vorbild ist der Striebel, Die Anästhesie:

- Jede Abbildung steht in `<Figure>`: Grafik in einem dünn gerahmten Feld, darunter eine Legende aus
  fetter Nummer und Titel (`Abb. 2.4 Reizbildung und Erregungsleitung.`), einem erklärenden Satz und,
  wo eine Vorlage nachgezeichnet wurde, der Zeile „Eigene Darstellung nach …“ mit Kapitel, Abbildungs-
  nummer und Seite.
- Nummerierung je Kapitel, fortlaufend in Lesereihenfolge: `nr="2.4"`.
- Farbcode durchgängig: `--fig-art` rot für arterialisiertes Blut und Hauptkurven, `--fig-ven` blau für
  gemischtvenöses Blut und Vergleichskurven, `--fig-cond` gelb für Erregungsleitung, `--fig-muscle` und
  `--fig-tissue` für Gewebe, `--fig-line` für Konturen, Achsen und Hinweislinien.
- Dünne Achsen mit Zahlen außen, Achsenbeschriftung mit Einheit in eckigen Klammern, Hilfslinien
  gestrichelt, Beschriftung am Objekt statt in einer entfernten Legende, wo es der Platz zulässt.
- Alle Farben sind Variablen und in hellem wie dunklem Erscheinungsbild definiert.
- Ausnahme sind Farbskalen, die einen Messwert kodieren und am Gerät festliegen, etwa die Skala des
  Spektrogramms von blau nach rot. Sie werden fest definiert, damit die Abbildung dem Monitor entspricht, und
  bekommen immer einen Farbbalken mit Beschriftung.

## Lerntiefe

Jeder Abschnitt wird dreistufig geschrieben:

```mdx
## Überschrift

<Kurz>
- drei bis fünf Stichpunkte mit den Kernaussagen, Zahlen inklusive
</Kurz>

<Abbildung … />   <!-- die Leitabbildung steht außerhalb von <Lang>, damit sie in jeder Stufe sichtbar ist -->

<Lang>

voller Abschnittstext mit Tabellen, Boxen und weiteren Abbildungen

<Vertiefung title="…">
Herleitungen, Formelvarianten, Zahlenbeispiele: nur in der Stufe „Ausführlich“
</Vertiefung>

</Lang>
```

`<Kurz>` enthält keine neuen Aussagen, sondern verdichtet den Abschnitt; die Stichpunkte stehen für sich
und sind ohne den Langtext verständlich. `<Pruefung>` und `<Klinik>` gehören in den Langtext.

## Quellen

Jedes Kapitel nennt in `meta.ts` die Quellen, aus denen es erarbeitet wurde. Leitquellen sind Zwißler
und Morgan & Mikhail, dazu Leitlinien und Übersichtsarbeiten zum jeweiligen Thema.

**Deranged Physiology** (`book: 'deranged'`) ist eine freie Lernsammlung von Alex Yartsev zum Lehrplan
des australischen CICM. Sie ist eine Sekundärquelle und wird dort genutzt, wo sie ihre Stärken hat: in
der **angewandten Physiologie** (Gasaustausch, Säure-Basen-Haushalt nach Stewart, Osmolalität und
Volumenräume, kardiovaskuläre Kurven, Pharmakokinetik) und in der **Intensivmedizin** (Beatmung,
Hämodynamik, Nierenersatz, Monitoring). Dafür gelten zusätzlich:

- Sie ergänzt die Leitquellen und ersetzt sie nicht. Wo sie einer deutschen Leitlinie oder dem Zwißler
  widerspricht, folgt der Text den hier gültigen Empfehlungen, und der Unterschied wird benannt.
- Angaben, die auf australische Verhältnisse zugeschnitten sind (Prüfungsformate des CICM, Handelsnamen,
  lokale Grenzwerte), werden nicht übernommen.
- Zitiert wird mit dem Titel des Artikels und einem Link, nicht mit Seitenzahlen:
  `{ book: 'deranged', chapter: 'Alveolar gas equation', url: 'https://…' }`. Der Link zeigt auf den
  genau genutzten Artikel, damit er nachprüfbar bleibt.
- Für Abbildungen gilt sie wie ein Buch: nichts wird übernommen, Zusammenhänge werden neu gezeichnet,
  die Legende nennt „Eigene Darstellung nach Deranged Physiology, <Artikel>“.

## Inhaltliche Sorgfalt

- Alle Aussagen werden aus den in `meta.ts` genannten Quellen erarbeitet und **in eigenen Worten**
  formuliert. Keine wörtlichen Übernahmen, keine übersetzten Passagen. Das gilt für Webquellen genauso
  wie für Bücher.
- Normwerte und Formeln gehören in eine Tabelle oder eine `<Merke>`-Box, nicht verstreut in den Text.
- Modelle in den interaktiven Grafiken sind Näherungen. Das wird unter der Grafik benannt, und die
  zugrunde liegenden Formeln stehen in `src/widgets/` und sind durch Tests gegen bekannte Normwerte
  abgesichert.
- Dosierungen nur, wo sie für das Verständnis nötig sind, immer mit Bezug auf das Körpergewicht und
  ohne den Anspruch einer Handlungsanweisung.

## Fragen und Karteikarten

- Fragen im EDAIC-Format: MTF mit fünf unabhängigen Aussagen, SBA mit fünf Optionen und genau einer
  besten Antwort. Jede Aussage erhält eine Begründung, auch die richtige.
- Keine Scherzoptionen, keine offensichtlich falschen Füllantworten.
- Karteikarten enthalten eine klar abgegrenzte Einheit: eine Formel, eine Liste, eine Abgrenzung.
