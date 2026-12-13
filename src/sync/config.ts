/**
 * Verbindung zum Supabase-Projekt für Konto und Synchronisation.
 *
 * Beide Werte sind öffentlich und dürfen im Quelltext stehen: Der Schlüssel erlaubt nur den
 * Aufruf der Funktionen edaic_*, und jede davon prüft den Zugangscode serverseitig
 * (siehe supabase/schema.sql). Der Zugangscode selbst gehört nie hierher.
 *
 * Solange die Werte leer sind, blendet die App Anmeldung und Synchronisation aus.
 */
export const SUPABASE_URL: string = import.meta.env.VITE_SUPABASE_URL || 'https://wmyltdwkrnghdzkqvuew.supabase.co'
export const SUPABASE_KEY: string = import.meta.env.VITE_SUPABASE_KEY || 'sb_publishable_1nWKu37Szsllb4LfwM2lyw_EA5Jcxzi'

export const syncAvailable = () => Boolean(SUPABASE_URL && SUPABASE_KEY)
