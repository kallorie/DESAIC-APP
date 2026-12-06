# Kapitel schreiben

Diese Anleitung gilt für alle, die Kapitel in dieses Repository einbringen. Sie beschreibt das Dateiformat, die
Stilvorgaben, die Abbildungsregeln und die Regeln, mit denen parallele Arbeit an gemeinsamen Dateien ohne Konflikte
bleibt. Ergänzend gilt `content/STIL.md` für Sprache und Darstellung; bei Widersprüchen gewinnt `content/STIL.md`.

## 1. Zuständigkeiten

Damit sich parallele Threads nicht in die Quere kommen, ist der Lehrplan aufgeteilt. Die Aufteilung richtet sich nach den
Oberknoten in `content/syllabus.ts`:

| Bereich | Syllabus-Knoten | Abbildungen | Glossar |
| --- | --- | --- | --- |
| Physiologie, Physik/Messtechnik/Statistik, App-Infrastruktur | `physio.*`, `physics.*` | `src/widgets/physio/` | `content/glossary-physio/` |
| Pharmakologie | `pharm.*` | `src/widgets/pharm/` | `content/glossary-pharm/` |
| Klinische Anästhesie | `anaes.*` | `src/widgets/klinik/` | `content/glossary-klinik.ts` |
| Intensiv-, Notfall- und Schmerzmedizin | `icu.*`, `emerg.*`, `pain.*` | `src/widgets/klinik/` | `content/glossary-klinik.ts` |

Jeder Bereich arbeitet nur in seinen eigenen Ordnern. Dadurch ändert kein Kapitel eine Datei, die ein anderer Bereich
auch anfasst. Nur der Bereich der App-Infrastruktur ändert Dateien unter `src/` außerhalb der Abbildungsordner, also
Layout, Routing, Datenbank, Service Worker, CSS. Wer eine Änderung dort braucht, meldet sie an, statt sie selbst
vorzunehmen.

## 2. Verzeichnis eines Kapitels

Jedes Kapitel ist ein Ordner unter `content/chapters/<id>/` mit vier Dateien:

```
content/chapters/<id>/
  meta.ts        Titel, Kurzbeschreibung, Lehrplanbezug, Quellen, Lesezeit
  content.mdx    Kapiteltext in drei Lerntiefen
  questions.ts   EDAIC-Fragen (MTF und SBA)
  cards.ts       Lernkarten für die Wiederholung
```

Die Kapitel-Id ist der Ordnername, klein geschrieben, mit Bindestrichen, ohne Umlaute, zum Beispiel
`niere-wasser-elektrolyte`. **Die Id wird nie wieder geändert**, weil der Lernstand nach ihr gespeichert wird. Der Ordner
wird automatisch erkannt; es gibt keine Registrierungsdatei für Kapitel.

`meta.ts` folgt dem Typ `ChapterMeta` aus `src/content/types.ts`:

```ts
import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'niere-wasser-elektrolyte',
  title: 'Niere, Wasser- und Elektrolythaushalt',
  summary: 'Flüssigkeitsräume, Filtration, Harnkonzentrierung, Natrium und Kalium',
  syllabus: ['physio.renal'],
  sources: [{ book: 'striebel', chapter: 'Kap. 9 Wasser- und Elektrolythaushalt' }],
  minutes: 55,
  version: 1,
}

export default meta
```

Die Schlüssel unter `sources[].book` müssen in `content/sources.ts` vorhanden sein. Fehlt ein Buch, wird es dort ergänzt
(siehe Abschnitt 6 zu gemeinsamen Dateien). `version` wird erhöht, wenn sich der Inhalt wesentlich ändert.

## 3. Aufbau von `content.mdx`

- Kein `#`-Titel: Der Kapiteltitel kommt aus `meta.ts`.
- Zu Beginn zwei bis vier Sätze Einleitung, die sagt, warum das Thema für die Anästhesie zählt, danach ein
  `<Englisch>`-Block mit den englischen Fachbegriffen des Kapitels.
- Danach fünf bis acht Abschnitte, jeder mit einer `##`-Überschrift. Die Überschrift ist der Sprungpunkt für Glossar,
  Suche und Lernstand, deshalb bleibt ihr Wortlaut stabil.
- Jeder Abschnitt hat denselben Aufbau:

```mdx
## Überschrift des Abschnitts

<Kurz>
- Vier bis sechs Stichpunkte, die für die Arbeit genügen.
</Kurz>

<EineAbbildung nr="4.1" legend="…" source="Striebel, Kap. 9" />

<Lang>

Fortlaufender Text, Tabellen, Formeln, dazu die Kästen.

<Merke>…</Merke>
<Klinik>…</Klinik>
<Pruefung>…</Pruefung>
<Vertiefung title="…">…</Vertiefung>

</Lang>
```

Die Abbildung steht **außerhalb** von `<Lang>`, damit sie in jeder Lerntiefe sichtbar bleibt. Um `<Lang>` herum stehen
Leerzeilen, sonst erkennt MDX den Markdown-Inhalt nicht.

Verfügbare Bausteine:

| Baustein | Zweck | Sichtbar in Stufe |
| --- | --- | --- |
| `<Kurz>` | Stichpunkte für die Arbeit | nur Kurz |
| `<Lang>` | vollständiger Text | Standard und Ausführlich |
| `<Vertiefung title="…">` | Herleitung, Feinheit, Studienlage | nur Ausführlich |
| `<Merke>` | Kernsatz zum Behalten | alle |
| `<Klinik>` | Bezug zur Praxis | alle |
| `<Pruefung>` | typische EDAIC-Falle | alle |
| `<Englisch>` | englische Fachbegriffe | alle |

## 4. Stil

Maßgeblich ist `content/STIL.md`. Die wichtigsten Punkte:

- Wissenschaftliches Register auf Facharztniveau, deutsche Sätze, englische Fachbegriffe dort, wo sie gebraucht werden.
- **Nichts wörtlich aus Quellen übernehmen.** Inhalte werden aus mehreren Quellen zusammengeführt und neu formuliert.
  Quellen-PDFs gehören nicht in das Repository.
- Deutsche Zahlen- und Einheitenschreibung: Dezimalkomma, geschütztes Leerzeichen gedacht zwischen Zahl und Einheit,
  SI-Einheiten zuerst, konventionelle Einheit in Klammern, wenn sie im Alltag gilt.
- Keine Werbung, keine Markennamen ohne Grund, keine Anmutung einer offiziellen ESAIC-Anwendung.
- Formeln mit `$$ … $$` (KaTeX), Tabellen als GFM-Tabellen.

## 5. Abbildungen

Jeder Abschnitt soll mindestens eine Abbildung haben. Abbildungen sind **eigene Zeichnungen** als React-Komponenten mit
SVG im Abbildungsordner des eigenen Bereichs, gestaltet nach den Regeln in `content/STIL.md` (Farbcode, Linienstärken,
Beschriftung, Legende). Vorlage ist der Striebel-Stil; Abbildungen werden nicht nachgezeichnet, sondern nach denselben
Konventionen neu entworfen.

**Registrierung geschieht automatisch.** Jede Datei `<Name>.tsx` mit Default-Export im Abbildungsordner des Bereichs ist
im MDX sofort als `<Name … />` verfügbar; `src/components/mdx.tsx` wird dafür nicht angefasst. Der Komponentenname muss
im ganzen Projekt eindeutig sein und mit einem Großbuchstaben beginnen; am einfachsten wird der Fachbegriff des
Abschnitts verwendet.

```tsx
import Figure, { type FigureProps } from '../components/Figure'

export default function MeineAbbildung(props: FigureProps) {
  return (
    <Figure title="Titel der Abbildung" {...props}>
      <svg viewBox="0 0 700 400" className="chart" role="img" aria-label="…">…</svg>
    </Figure>
  )
}
```

- Interaktive Abbildungen bekommen `interactive` am `<Figure>` und benutzen `src/widgets/Slider.tsx`, die Klassen
  `controls`, `row`, `btn`, `readout` und `meter`. Zahlen in der Oberfläche immer mit
  `toLocaleString('de-DE')` formatieren.
- Farben nur über die Variablen `--fig-art`, `--fig-ven`, `--fig-cond`, `--fig-tissue`, `--fig-muscle`, `--fig-line`,
  `--fig-fill`; keine festen Farbwerte, sonst bricht der Dunkelmodus.
- Rechenlogik gehört nicht in die Komponente, sondern in ein reines Modul unter `models/` im eigenen Abbildungsordner
  (zum Beispiel `src/widgets/physio/models/renal.ts`) **mit Tests** unter `src/__tests__/`. Jede Formel bekommt
  mindestens einen Test mit einem klinisch sinnvollen Wertepaar. Dateien in `models/` werden nicht als Abbildung
  registriert.
- Nummerierung je Kapitel: `nr="4.1"`, `nr="4.2"` und so weiter, in der Reihenfolge des Textes. Die Kapitelnummer ist die
  Position des Kapitels im Lehrplan; bei Unsicherheit wird die eigene Bereichsnummer verwendet und im Pull Request
  genannt.
- `source` nennt Buch und Kapitel zum Nachschlagen; die Bildunterschrift ergänzt automatisch „Eigene Darstellung nach …“.
- Gemeinsam genutzt wird nur `src/widgets/Slider.tsx`; Änderungen daran gehören zur App-Infrastruktur.

## 6. Gemeinsame Dateien ohne Konflikte

Der Aufbau ist so angelegt, dass ein neues Kapitel **keine** von mehreren Bereichen genutzte Datei ändern muss.

**Glossar.** `content/glossary.ts` enthält nur noch den Typ und die Zusammenführung der Bereiche und wird nicht mehr
bearbeitet. Jedes Kapitel legt seine Begriffe in einer eigenen Datei im Glossarordner seines Bereichs ab, zum Beispiel
`content/glossary-physio/niere-wasser-elektrolyte.ts`:

```ts
import type { GlossaryEntry } from '../glossary.ts'

const CHAPTER = 'niere-wasser-elektrolyte'

export const entries: GlossaryEntry[] = [
  {
    term: 'Fraktionelle Natriumexkretion',
    aliases: ['FENa'],
    chapter: CHAPTER,
    section: 'akute-nierenschädigung-und-perioperativer-nierenschutz',
    short: 'Anteil des filtrierten Natriums, der ausgeschieden wird; unter 1 % spricht für eine prärenale Ursache.',
  },
]
```

Jede Schreibweise darf im ganzen Projekt nur einmal vorkommen, Begriff und Alias zusammengerechnet; ein Test prüft das.
Erklärt ein anderes Kapitel denselben Begriff in anderer Bedeutung, bekommt der neue Eintrag die fachlich engere
Bezeichnung, etwa „Argipressin“ neben „Vasopressin“.

Die Datei wird einmal in der `index.ts` des eigenen Glossarordners angehängt (eine Zeile `import` und ein Eintrag in der
Liste). Nur der eigene Bereich berührt diese `index.ts`. Begriffe anderer Bereiche werden nie geändert oder verschoben.
`section` ist die Id der erklärenden `##`-Überschrift: Kleinschreibung, Leerzeichen zu Bindestrichen, Umlaute bleiben.

**Abbildungen.** Siehe Abschnitt 5: Dateien im eigenen Ordner werden automatisch registriert, `src/components/mdx.tsx`
bleibt unberührt.

**`content/syllabus.ts`** — Ids sind stabil und werden nie umbenannt. Neue Blätter nur innerhalb des eigenen Oberknotens
anfügen.

**`content/sources.ts`** — neue Quellen am Ende des Objekts anfügen, nie bestehende Einträge umformulieren.

Ein Inhaltsverzeichnis muss niemand pflegen: `src/content/registry.ts` liest alle Kapitelordner selbst ein, und
`plugins/content.ts` erzeugt Abschnittsliste und Suchindex beim Build.

## 7. Fragen und Karten

`questions.ts` folgt den Typen `MtfQuestion` und `SbaQuestion`. Pro Kapitel mindestens sechs Fragen, überwiegend MTF mit
fünf unabhängigen Aussagen, dazu zwei bis drei SBA. Jede Aussage und jede SBA bekommt eine Begründung, die auch die
falschen Antworten erklärt. Bei SBA heißt das Feld `answer` und enthält den **Index** der richtigen Option, nicht den
Text.

`cards.ts` folgt dem Typ `Flashcard`: `front` ist eine Frage, `back` eine knappe, geordnete Antwort; Zeilenumbrüche mit
`\n`. Pro Kapitel 15 bis 25 Karten. Die Ids innerhalb eines Kapitels sind sprechend und stabil, weil der Lernstand des
Wiederholungsalgorithmus an ihnen hängt.

## 8. Vor dem Pull Request

```bash
npm run build      # muss ohne Fehler durchlaufen
npm test           # alle Tests grün
npx tsc --noEmit   # keine Typfehler
npm run lint       # keine neuen Warnungen
```

Neue Abbildungen vor dem Pull Request einmal ansehen, am einfachsten mit `npm run dev` und einem Screenshot über
Playwright, und dabei auf Überlappungen von Beschriftungen und auf den Dunkelmodus achten.

## 9. Branches und Pull Requests

- Ein Sammel-Branch je Tag, Name `claude/sammel-<jjjj-mm-tt>`. Darauf landet pro Kapitel ein eigener Commit
  mit deutscher Commit-Nachricht, damit die Arbeit einzeln nachvollziehbar bleibt.
- Höchstens zwei bis drei Pull Requests pro Woche nach `main`, deutscher Titel, Beschreibung mit einem Abschnitt
  je Kapitel (Abschnitte, Abbildungen, Fragen, Karten). Grund: Jeder Merge nach `main` löst einen
  Production-Deploy aus und kostet 15 der 300 monatlichen Netlify-Credits. Deploy-Previews sind kostenlos.
- Nie auf `main` direkt arbeiten und nie einen Branch eines anderen Bereichs mit Gewalt überschreiben.
- Bei einem Konflikt in einer gemeinsamen Datei: `git fetch origin main && git merge origin/main`, Konflikt so auflösen,
  dass **beide** Blöcke erhalten bleiben, nichts löschen.
