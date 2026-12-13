-- Konto und Synchronisation des Lernstands für die EDAIC-Lern-App.
--
-- Einmal im Supabase-Dashboard unter "SQL Editor" einfügen und ausführen.
-- Danach den Zugangscode setzen (siehe ganz unten). Das Skript lässt sich gefahrlos
-- erneut ausführen; vorhandene Konten und Fortschritte bleiben erhalten.
--
-- Prinzip:
-- * Die Tabellen sind von außen nicht lesbar (RLS ohne Policies). Die App spricht
--   ausschließlich die Funktionen edaic_* an, und jede prüft zuerst den Zugangscode.
-- * Der Zugangscode liegt nur als bcrypt-Hash in der Datenbank, nie im Quelltext der App.
-- * Gespeichert werden nur Benutzername und Lernstand, keine E-Mail, keine IP.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.edaic_config (
  key   text primary key,
  value text not null
);

create table if not exists public.edaic_users (
  id         uuid primary key default gen_random_uuid(),
  username   text not null unique,
  created_at timestamptz not null default now()
);

-- Ein Datensatz des Lernstands (gelesener Abschnitt, Karte, Antwort, ...).
-- seq steigt bei jeder Änderung und dient den Geräten als Merker "bis hierhin abgeholt".
create sequence if not exists public.edaic_progress_seq;
create table if not exists public.edaic_progress (
  user_id    uuid   not null references public.edaic_users(id) on delete cascade,
  tbl        text   not null,
  rec_id     text   not null,
  data       jsonb  not null,
  updated_at bigint not null,
  seq        bigint not null default nextval('public.edaic_progress_seq'),
  primary key (user_id, tbl, rec_id)
);
create index if not exists edaic_progress_user_seq on public.edaic_progress (user_id, seq);

alter table public.edaic_config   enable row level security;
alter table public.edaic_users    enable row level security;
alter table public.edaic_progress enable row level security;
revoke all on public.edaic_config, public.edaic_users, public.edaic_progress from anon, authenticated;

-- ---------- interne Hilfsfunktionen ----------

create or replace function public.edaic_norm(p_username text)
returns text language sql immutable as $$
  select lower(trim(coalesce(p_username, '')))
$$;

-- Prüft den Zugangscode und liefert die Konto-ID (oder null, wenn es den Namen nicht gibt).
create or replace function public.edaic_auth(p_code text, p_username text)
returns uuid
language plpgsql security definer set search_path = public, extensions as $$
declare
  v_hash text;
  v_id uuid;
begin
  select value into v_hash from edaic_config where key = 'access_code';
  if v_hash is null or p_code is null or crypt(p_code, v_hash) <> v_hash then
    perform pg_sleep(1); -- bremst das Durchprobieren von Codes
    raise exception 'Zugangscode ungültig' using errcode = '28000';
  end if;
  select id into v_id from edaic_users where username = edaic_norm(p_username);
  return v_id;
end $$;

-- ---------- Funktionen für die App ----------

-- Anmelden (p_create = false) oder registrieren (p_create = true).
create or replace function public.edaic_login(p_code text, p_username text, p_create boolean default false)
returns text
language plpgsql security definer set search_path = public, extensions as $$
declare
  v_name text := edaic_norm(p_username);
  v_id uuid := edaic_auth(p_code, p_username);
begin
  if p_create then
    if v_id is not null then
      raise exception 'Benutzername bereits vergeben' using errcode = 'P0001';
    end if;
    if v_name !~ '^[a-z0-9äöüß._-]{3,32}$' then
      raise exception 'Benutzername: 3 bis 32 Zeichen, nur Buchstaben, Ziffern, Punkt, Binde- und Unterstrich' using errcode = 'P0001';
    end if;
    insert into edaic_users (username) values (v_name);
  elsif v_id is null then
    raise exception 'Benutzername unbekannt' using errcode = 'P0001';
  end if;
  return v_name;
end $$;

-- Liefert alle Datensätze, die seit p_since (seq) geändert wurden, höchstens p_limit.
create or replace function public.edaic_pull(p_code text, p_username text, p_since bigint default 0, p_limit int default 2000)
returns table (tbl text, rec_id text, data jsonb, updated_at bigint, seq bigint)
language plpgsql security definer set search_path = public, extensions as $$
declare
  v_id uuid := edaic_auth(p_code, p_username);
begin
  if v_id is null then
    raise exception 'Benutzername unbekannt' using errcode = 'P0001';
  end if;
  return query
    select p.tbl, p.rec_id, p.data, p.updated_at, p.seq
    from edaic_progress p
    where p.user_id = v_id and p.seq > coalesce(p_since, 0)
    order by p.seq
    limit least(greatest(coalesce(p_limit, 2000), 1), 5000);
end $$;

-- Nimmt geänderte Datensätze entgegen: [{ "tbl", "id", "data", "updatedAt" }, ...].
-- Pro Datensatz gewinnt der neuere Stand (updatedAt). Liefert die Zahl übernommener Einträge.
create or replace function public.edaic_push(p_code text, p_username text, p_rows jsonb)
returns int
language plpgsql security definer set search_path = public, extensions as $$
declare
  v_id uuid := edaic_auth(p_code, p_username);
  v_count int;
begin
  if v_id is null then
    raise exception 'Benutzername unbekannt' using errcode = 'P0001';
  end if;
  if jsonb_typeof(p_rows) <> 'array' or jsonb_array_length(p_rows) > 2000 then
    raise exception 'Ungültige Daten' using errcode = 'P0001';
  end if;
  insert into edaic_progress as p (user_id, tbl, rec_id, data, updated_at)
  select v_id, r->>'tbl', r->>'id', r->'data', (r->>'updatedAt')::bigint
  from jsonb_array_elements(p_rows) r
  where r->>'tbl' in ('sections', 'visits', 'attempts', 'cards', 'reviews', 'settings')
    and r->>'id' is not null
    and length(r->>'id') <= 300
    and jsonb_typeof(r->'data') = 'object'
    and length((r->'data')::text) <= 10000
  on conflict (user_id, tbl, rec_id) do update
    set data = excluded.data, updated_at = excluded.updated_at, seq = nextval('public.edaic_progress_seq')
    where p.updated_at < excluded.updated_at;
  get diagnostics v_count = row_count;
  return v_count;
end $$;

-- Löscht das eigene Konto samt gespeichertem Lernstand.
create or replace function public.edaic_delete_account(p_code text, p_username text)
returns boolean
language plpgsql security definer set search_path = public, extensions as $$
declare
  v_id uuid := edaic_auth(p_code, p_username);
begin
  if v_id is null then
    return false;
  end if;
  delete from edaic_users where id = v_id;
  return true;
end $$;

-- Nur die vier App-Funktionen sind von außen aufrufbar.
revoke all on function public.edaic_norm(text), public.edaic_auth(text, text) from public, anon, authenticated;
revoke all on function public.edaic_login(text, text, boolean), public.edaic_pull(text, text, bigint, int),
  public.edaic_push(text, text, jsonb), public.edaic_delete_account(text, text) from public;
grant execute on function public.edaic_login(text, text, boolean), public.edaic_pull(text, text, bigint, int),
  public.edaic_push(text, text, jsonb), public.edaic_delete_account(text, text) to anon, authenticated;

-- ---------- Zugangscode setzen oder ändern ----------
-- Die folgende Zeile mit dem eigenen Code (statt DEIN-ZUGANGSCODE) einzeln ausführen.
-- Ein Wechsel des Codes meldet alle Geräte ab, bis dort der neue Code eingegeben wird.
--
-- insert into public.edaic_config (key, value) values ('access_code', extensions.crypt('DEIN-ZUGANGSCODE', extensions.gen_salt('bf')))
--   on conflict (key) do update set value = excluded.value;
