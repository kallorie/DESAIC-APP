# EDAIC Lern-App

Eine Lern-App für die EDAIC-Prüfung (Anästhesie und Intensivmedizin), auf Deutsch, mit englischen
Fachbegriffen dort, wo sie in der Prüfung gebraucht werden.

Die App ist eine **Progressive Web App**: Sie läuft im Browser auf Mac, iPad und iPhone, lässt sich
zum Home-Bildschirm bzw. ins Dock legen und funktioniert nach dem ersten Laden offline.

## Was sie kann

- **Kapitel** mit fundierten Erklärungen, Tabellen, Formeln (KaTeX) und didaktischen Boxen
  (Merke, Klinik, Prüfungsfalle, englische Fachbegriffe)
- **Interaktive Grafiken**: Sauerstoffbindungskurve mit Bohr-Effekt und HbF, Rechner zur alveolären
  Gasgleichung, O₂-Gehalt und -Angebot, FRC gegen Closing Capacity
- **Prüfungsfragen** im EDAIC-Format: Multiple True/False (MTF) und Single Best Answer (Type A),
  mit Begründung zu jeder Aussage
- **Karteikarten** mit Wiederholung in wachsenden Abständen (FSRS, derselbe Algorithmus wie in Anki)
- **Lernstand**: gelesene Abschnitte, Fragenstatistik, Kartenfälligkeit, „Weiterlesen“ auf der Startseite
- **Volltextsuche** über Kapiteltexte, Fragen und Karten, mit Umlautfaltung (Lungenödem = Lungenoedem)
- **Inhaltsverzeichnis** entlang des EDAIC-Syllabus, getrennt nach Paper A (Grundlagen) und Paper B (Klinik)
- **Verlinkte Fachbegriffe**: Begriffe aus `content/glossary.ts` werden beim Build im Kapiteltext
  automatisch zu dem Abschnitt verlinkt, der sie erklärt, dazu ein Verzeichnis unter „Fachbegriffe“

## Veröffentlichen

Die App läuft bei **Cloudflare** (`wrangler.jsonc`) hinter einer Zugangssperre: Der Worker in
`worker/index.ts` liefert Dateien nur mit gültigem Zugangscode aus, der Code liegt als Secret bei
Cloudflare. Dazu `noindex`-Header und `robots.txt`. Eine Schritt-für-Schritt-Anleitung steht in
[ANLEITUNG-VEROEFFENTLICHEN.md](ANLEITUNG-VEROEFFENTLICHEN.md).

## Entwicklung

```bash
npm install
npm run dev      # Entwicklungsserver
npm run test     # Tests (Physiologieformeln, Lernstand, Suche, Inhalt)
npm run build    # Produktionsbuild nach dist/
npm run preview  # Produktionsbuild lokal ansehen
```

## Aufbau

```
content/
  syllabus.ts                  Gliederung nach EDAIC-Syllabus (stabile Ids)
  glossary.ts                  Fachbegriffe und der Abschnitt, der sie erklärt
  sources.ts                   Quellbücher
  chapters/<kapitel-id>/
    meta.ts                    Titel, Zusammenfassung, Syllabus-Zuordnung, Quellen
    content.mdx                Kapiteltext mit Komponenten wie <O2Curve />
    questions.ts               Prüfungsfragen (MTF und SBA)
    cards.ts                   Karteikarten
plugins/content.ts             Baut Abschnittsindex und Suchdokumente beim Build
plugins/glossary.ts            Verlinkt Fachbegriffe im Kapiteltext beim Build
src/
  content/                     Datenmodell und Registry
  db/                          IndexedDB (Dexie) und FSRS-Planung
  widgets/                     Interaktive Grafiken und die Physiologieformeln dahinter
  pages/, components/
```

**Ein neues Kapitel anlegen:** einen Ordner unter `content/chapters/` mit den vier Dateien erstellen.
Die Ordnernamen sind die Kapitel-Ids und dürfen nie umbenannt werden, weil der Lernstand an ihnen hängt.
Jede `## `-Überschrift im MDX wird automatisch ein Abschnitt mit eigenem Lesestatus.

## Lernstand und Synchronisation

Der Lernstand liegt lokal in IndexedDB. Jeder Datensatz trägt einen Zeitstempel `updatedAt`, damit
ein späterer Sync-Dienst (z. B. Supabase) pro Datensatz den neueren Stand übernehmen kann. Bis dahin
gibt es unter Einstellungen einen Export und Import als Datei, der beim Import genau so zusammenführt.

## Inhaltliche Quellen

Die Inhalte werden aus Fachbüchern erarbeitet und **in eigenen Worten** formuliert, nie wörtlich
übernommen. Jedes Kapitel nennt in `meta.ts` seine Quellen; die App zeigt sie am Kapitelende an.
Die Quelldateien selbst gehören nicht ins Repository (siehe `.gitignore`).

Die App ersetzt kein Lehrbuch und keine klinische Beurteilung. Dosierungen und Grenzwerte sind
Lernhilfen, keine Handlungsanweisung am Patienten.

## Rechte

Dieses Repository ist öffentlich einsehbar, steht aber unter keiner freien Lizenz: Alle Rechte an
den Texten, Abbildungen und am Code bleiben beim Autor. Eine Weiterverwendung oder Veröffentlichung
der Inhalte ist ohne Zustimmung nicht gestattet.

Die Inhalte sind eigene Formulierungen auf Grundlage der in jedem Kapitel genannten Fachbücher und
Leitlinien; es sind keine Abbildungen, Tabellen oder Textpassagen aus diesen Quellen übernommen.
Alle Abbildungen sind eigene Darstellungen, die als Vektorgrafik im Code liegen; die Legende nennt
jeweils die Quelle, nach der sie gezeichnet wurden. Die Quelldateien selbst (PDFs, Scans) liegen
nicht im Repository.

Fremde, geschützte Instrumente sind als solche gekennzeichnet: Die Clinical Frailty Scale ist
urheberrechtlich geschützt (© Dalhousie University, Halifax); die Abbildung gibt eine eigene
deutsche Zusammenfassung der Stufen wieder und nennt die Rechteinhaberin.
