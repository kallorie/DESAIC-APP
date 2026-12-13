# Konto und Synchronisation einrichten (Supabase)

Die App funktioniert ohne Konto wie bisher, der Lernstand liegt dann nur auf dem Gerät. Mit Konto wird er
zwischen Geräten abgeglichen. Dafür braucht es einmalig ein kostenloses Supabase-Projekt.

## 1. Projekt anlegen

1. Auf <https://supabase.com> registrieren (GitHub-Login genügt) und **New project** wählen.
2. Name zum Beispiel `edaic-lernapp`, ein beliebiges Datenbank-Passwort (wird für die App nicht gebraucht),
   **Region: Central EU (Frankfurt)**, Plan **Free**.
3. Warten, bis das Projekt bereit ist (etwa eine Minute).

## 2. Datenbank vorbereiten

1. Links **SQL Editor** öffnen, **New query**.
2. Den gesamten Inhalt von [`schema.sql`](schema.sql) einfügen und **Run** drücken.
3. Eine neue Abfrage mit dieser Zeile ausführen, `DEIN-ZUGANGSCODE` durch den eigenen Code ersetzen
   (am besten mindestens 12 Zeichen, zum Beispiel drei zufällige Wörter):

   ```sql
   insert into public.edaic_config (key, value) values ('access_code', extensions.crypt('DEIN-ZUGANGSCODE', extensions.gen_salt('bf')))
     on conflict (key) do update set value = excluded.value;
   ```

   Der Code steht danach nur verschlüsselt in der Datenbank. Mit derselben Zeile lässt er sich später ändern;
   dann werden alle Geräte abgemeldet, bis dort der neue Code eingegeben wird.

## 3. App verbinden

Unter **Project Settings → API Keys** (bzw. **Data API**) stehen die **Project URL**
(`https://….supabase.co`) und der **Publishable key** (`sb_publishable_…`, bei älteren Projekten der
`anon`-Key). Beide sind öffentlich und kommen in [`src/sync/config.ts`](../src/sync/config.ts).
Den **Secret key** bzw. `service_role`-Key nie in die App oder ins Repository übernehmen.

## Hinweise

- Free-Projekte werden nach etwa einer Woche ohne Zugriff pausiert und lassen sich im Dashboard mit einem
  Klick wieder starten. Bei regelmäßiger Nutzung passiert das nicht.
- Konten einsehen oder löschen: **Table Editor → edaic_users**. Löschen entfernt den Lernstand mit.
