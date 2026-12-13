# Die App ins Netz stellen

Die App liegt bei **Cloudflare** (kostenloser Tarif). Cloudflare holt den Code selbst aus GitHub,
baut die App bei jedem Push nach `main` neu und liefert sie nur an Besucher mit **Zugangscode** aus.
Ohne Code sieht man ausschließlich eine Eingabemaske, keine Kapitel und keine Dateien der App.

Die Sperre steckt in `worker/index.ts`, die Einstellungen in `wrangler.jsonc`. Der Zugangscode selbst
steht nirgends im Repository, sondern nur als Secret bei Cloudflare.

## Einmalig einrichten, etwa zehn Minuten

1. Im Cloudflare-Dashboard links **Compute (Workers) → Workers & Pages** öffnen und
   **Create application** klicken.
2. **Import a repository** bzw. **Continue with GitHub** wählen. GitHub fragt nach Zugriff: **Only
   select repositories**, dort **DESAIC-APP**, dann **Install & Authorize**.
3. **kallorie/DESAIC-APP** auswählen. Auf der Einstellungsseite:
   - **Project name:** `desaic-app` (muss zu `name` in `wrangler.jsonc` passen)
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy` (steht meist schon da)
   - Dann **Deploy**.
4. Nach ein bis zwei Minuten ist die Seite unter `https://desaic-app.<dein-konto>.workers.dev`
   erreichbar und zeigt zunächst „noch nicht eingerichtet“. Das ist Absicht: Ohne Code bleibt sie zu.
5. Im neuen Worker **Settings → Variables and Secrets → Add**: Typ **Secret**, Name `ACCESS_CODE`,
   Wert = euer Zugangscode. **Deploy** klicken. Ab jetzt fragt die Seite nach dem Code.

Den Code ändern: denselben Eintrag bearbeiten und speichern. Alle Geräte müssen ihn danach neu
eingeben.

## Auf dem Gerät installieren

- **iPhone und iPad:** Adresse in **Safari** öffnen, Code eingeben, unten auf das Teilen-Symbol,
  dann **„Zum Home-Bildschirm“**. Die installierte App fragt beim ersten Start noch einmal nach dem
  Code, weil iOS ihr einen eigenen Speicher gibt.
- **Mac, Safari:** Adresse öffnen, Menü **Ablage → Zum Dock hinzufügen**.
- **Mac, Chrome oder Edge:** Adresse öffnen, rechts in der Adressleiste auf das Installieren-Symbol.

Nach dem ersten Laden funktioniert die App auch offline. Der Code wird auf dem Gerät gemerkt (Cookie,
gut ein Jahr gültig).

## Nach dem Umzug: GitHub Pages abschalten

Solange die alte Seite auf GitHub Pages läuft, ist sie ohne Code erreichbar.

1. Im Repository **Settings → Pages → Unpublish site** (bzw. die Quelle auf „None“ stellen).
2. **Settings → General → Danger Zone → Change repository visibility → Make private.** Damit ist
   auch der Quelltext mit den Kapiteln nicht mehr öffentlich. Cloudflare baut weiter, weil die
   GitHub-Verbindung aus Schritt 2 bestehen bleibt.

GitHub prüft jede Änderung weiterhin mit Lint, Tests und Build (`.github/workflows/ci.yml`),
veröffentlicht aber nichts mehr.

## Lernstand und Konto

Ohne Konto liegt der Lernstand im Browser des jeweiligen Geräts. Mit einem Konto (Einstellungen →
Konto und Synchronisation) wird er über Supabase zwischen Geräten abgeglichen; die Einrichtung
beschreibt [supabase/EINRICHTUNG.md](supabase/EINRICHTUNG.md). Nimmst du in Supabase denselben
Zugangscode wie bei Cloudflare, ist er beim Anmelden schon vorausgefüllt.

## Wichtig: Cloudflare baut `main`

Cloudflare baut den Branch, der bei Cloudflare als **Production branch** eingetragen ist. Er muss
`main` sein: im Worker unter **Settings → Build → Branch control**. Am einfachsten stellt man auch in
GitHub unter **Settings → General → Default branch** `main` ein.
