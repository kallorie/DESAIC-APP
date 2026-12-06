# Die App ins Netz stellen

Nach dieser Anleitung läuft die App unter einer eigenen Adresse, die du auf Mac, iPad, iPhone und
auch vom Arbeitsrechner aus öffnen kannst. Du brauchst dafür keine Programmierkenntnisse und musst
nichts installieren. Es ist kostenlos.

Wir benutzen **Netlify**. Der Dienst holt sich den Code selbst aus GitHub und baut die App. Jedes Mal,
wenn später etwas Neues dazukommt, aktualisiert sich die Seite von allein.

## Einmalig einrichten, etwa fünf Minuten

1. Öffne **https://app.netlify.com/signup** und melde dich mit **„Sign up with GitHub“** an. Klicke
   dich durch die Zustimmungsseite von GitHub.
2. Klicke auf **„Add new site“** und dann auf **„Import an existing project“**.
3. Wähle **„Deploy with GitHub“**. Netlify fragt nach Zugriff auf deine Repositories: Wähle
   **„Only select repositories“** und dort **DESAIC-APP** aus, dann **„Install“**.
4. In der Liste erscheint **kallorie/DESAIC-APP**. Klicke darauf.
5. Auf der nächsten Seite ist schon alles richtig ausgefüllt, weil die Einstellungen im Repository
   liegen. Build command `npm run build`, Publish directory `dist`. Klicke unten auf
   **„Deploy DESAIC-APP“**.
6. Warte ein bis zwei Minuten. Wenn oben **„Published“** steht, ist die App online. Die Adresse sieht
   aus wie `https://zufallsname-12345.netlify.app`.

**Adresse schöner machen (optional):** Unter **Site configuration → Site details → Change site name**
kannst du zum Beispiel `edaic-atakan` eintragen. Die App ist dann unter
`https://edaic-atakan.netlify.app` erreichbar.

## Auf dem Gerät installieren

Danach startet die App wie eine normale App, auch ohne Internet.

- **iPhone und iPad:** Adresse in **Safari** öffnen, unten auf das Teilen-Symbol, dann
  **„Zum Home-Bildschirm“**.
- **Mac, Safari:** Adresse öffnen, Menü **Ablage → Zum Dock hinzufügen**.
- **Mac, Chrome oder Edge:** Adresse öffnen, rechts in der Adressleiste auf das Installieren-Symbol.
- **Arbeitsrechner:** Die Adresse im Browser öffnen genügt. Falls dort Installieren gesperrt ist,
  lege ein Lesezeichen an.

## Wer kann die Seite sehen?

Die Adresse ist nicht öffentlich verzeichnet, und die App sagt Suchmaschinen ausdrücklich, dass sie
sie nicht aufnehmen sollen (`robots.txt` und `noindex`). Wer die Adresse kennt, kann sie aber
aufrufen. Ein echtes Passwort bietet Netlify erst im kostenpflichtigen Tarif an. Gib die Adresse
deshalb einfach nicht weiter, und wenn du später doch ein Passwort möchtest, sag Bescheid: Das lässt
sich auch anders lösen.

## Was passiert bei Änderungen?

Sobald neue Inhalte in GitHub auf `main` landen, baut Netlify die Seite automatisch neu. Du musst
nichts tun. Beim nächsten Öffnen der App erscheint oben ein kleiner Hinweis **„Neue Inhalte
verfügbar“** mit einem Knopf zum Aktualisieren.

## Netlify-Credits schonen

Netlify rechnet im kostenlosen Tarif mit **300 Credits pro Monat**, und zwar nach diesen Sätzen:

| Was | Kosten |
| --- | --- |
| Erfolgreicher Production-Deploy, also jeder Merge nach `main` | 15 Credits |
| Deploy-Preview und Branch-Deploy | 0 Credits |
| Bandbreite | 20 Credits je GB |
| Web-Requests | 2 Credits je 10 000 |

Damit sind die Merges nach `main` der teuerste Posten: 300 Credits reichen für etwa **20 Production-
Deploys im Monat**, wenn sonst nichts verbraucht wird. Vorschauen zu Pull Requests sind dagegen
kostenlos und bleiben eingeschaltet. Sind die Credits aufgebraucht, pausiert Netlify alle Projekte
des Kontos bis zum nächsten Abrechnungszeitraum; nachkaufen ist im kostenlosen Tarif nicht möglich.

Deshalb gilt für dieses Projekt:

- Alle Änderungen werden auf einem Sammel-Branch gebündelt und **höchstens zwei bis drei Mal pro
  Woche** mit einem einzigen Pull Request nach `main` gebracht. Es gibt nicht mehr einen Pull
  Request pro Kapitel.
- Zwischenstände schaust du dir in der kostenlosen Vorschau des Pull Requests an, Link im Pull
  Request unter **„Deploy Preview“**.
- Die App ist eine PWA mit Service Worker, lädt also nach dem ersten Besuch fast alles aus dem
  Cache. Bandbreite und Requests fallen bei einem einzigen Nutzer kaum ins Gewicht.

## Dein Lernstand

Der Lernstand wird im Browser des jeweiligen Geräts gespeichert, noch nicht über Geräte hinweg
synchronisiert. In den Einstellungen der App kannst du ihn als Datei exportieren und auf einem
anderen Gerät importieren. Wichtig: Wenn du die Website-Daten im Browser löschst, ist auch der
Lernstand weg. Die richtige Synchronisation bauen wir später ein.
