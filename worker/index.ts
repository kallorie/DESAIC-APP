/**
 * Zugangssperre vor der App (Cloudflare Worker mit statischen Dateien).
 *
 * Ohne gültiges Zugangs-Cookie liefert der Worker nur eine Eingabemaske für den Zugangscode aus,
 * keine Datei der App. Der Code liegt als Secret ACCESS_CODE bei Cloudflare. Das Cookie enthält
 * nicht den Code selbst, sondern eine daraus abgeleitete Signatur; ändert sich der Code, werden
 * alle Cookies ungültig.
 */

export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
  ACCESS_CODE?: string
}

const COOKIE = 'edaic_zugang'
const LOGIN_PATH = '/__zugang'
/** Ohne Code erreichbar: was Browser für Symbol und Installation ohne Cookies abrufen. */
const PUBLIC = new Set(['/manifest.webmanifest', '/favicon.svg', '/apple-touch-icon.png', '/pwa-192.png', '/pwa-512.png', '/robots.txt'])
const NO_CACHE = new Set(['/', '/index.html', '/sw.js', '/manifest.webmanifest'])

const SECURITY_HEADERS: Record<string, string> = {
  'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
}

const enc = new TextEncoder()

function b64url(buf: ArrayBuffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

export async function tokenFor(code: string) {
  const key = await crypto.subtle.importKey('raw', enc.encode(code), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode('edaic-zugang-v1')))
}

/** Vergleich in konstanter Zeit, über SHA-256 auf gleiche Länge gebracht. */
async function safeEqual(a: string, b: string) {
  const [x, y] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))])
  const u = new Uint8Array(x)
  const v = new Uint8Array(y)
  let diff = 0
  for (let i = 0; i < u.length; i++) diff |= u[i] ^ v[i]
  return diff === 0
}

function readCookie(request: Request, name: string) {
  const header = request.headers.get('Cookie') ?? ''
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=')
    if (k === name) return v.join('=')
  }
  return null
}

function withHeaders(res: Response, path: string) {
  const out = new Response(res.body, res)
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) out.headers.set(k, v)
  if (NO_CACHE.has(path)) out.headers.set('Cache-Control', 'no-cache')
  return out
}

/** Nur relative Ziele innerhalb der Seite, damit niemand über den Link woandershin umleiten kann. */
function safeNext(next: string | null) {
  return next && next.startsWith('/') && !next.startsWith('//') ? next : '/'
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
}

export function gatePage(next: string, error = '') {
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>EDAIC Lern-App</title>
<link rel="icon" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<style>
  :root { color-scheme: light dark; --bg:#f3f6f7; --surface:#fff; --text:#0f2227; --muted:#51666c; --border:#d5e0e3; --accent:#3d4bd1; --bad:#b02a21; }
  @media (prefers-color-scheme: dark) { :root { --bg:#0b1417; --surface:#131f23; --text:#e4ebed; --muted:#9fb1b6; --border:#27383d; --accent:#8f9bff; --bad:#f28b82; } }
  * { box-sizing: border-box; }
  body { margin:0; min-height:100vh; display:grid; place-items:center; background:var(--bg); color:var(--text);
    font: 16px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, system-ui, sans-serif; padding:1.2rem; }
  main { width:100%; max-width:24rem; background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:1.6rem; }
  h1 { font-size:1.35rem; margin:0 0 .4rem; }
  p { color:var(--muted); margin:0 0 1.1rem; }
  label { display:block; font-weight:600; font-size:.92rem; margin-bottom:.35rem; }
  input { width:100%; font:inherit; color:var(--text); background:var(--bg); border:1px solid var(--border); border-radius:9px; padding:.6rem .7rem; min-height:44px; }
  button { margin-top:1rem; width:100%; min-height:44px; border:0; border-radius:9px; background:var(--accent); color:#fff; font:inherit; font-weight:600; cursor:pointer; }
  @media (prefers-color-scheme: dark) { button { color:#0b1417; } }
  .error { color:var(--bad); font-weight:600; margin:.8rem 0 0; }
</style>
</head>
<body>
<main>
  <h1>EDAIC Lern-App</h1>
  <p>Zugang nur mit Zugangscode. Du bekommst ihn von der Person, die dich eingeladen hat.</p>
  <form method="post" action="${LOGIN_PATH}" id="f">
    <input type="hidden" name="next" value="${escapeHtml(next)}">
    <label for="code">Zugangscode</label>
    <input id="code" name="code" type="password" autocomplete="current-password" required autofocus>
    <button type="submit">Öffnen</button>
    ${error ? `<p class="error" role="alert">${escapeHtml(error)}</p>` : ''}
  </form>
</main>
<script>
  // Der Code wird auch für die Anmeldung zum Abgleich des Lernstands vorausgefüllt.
  document.getElementById('f').addEventListener('submit', function () {
    // Der Teil nach # (Kapitel, Abschnitt) erreicht den Server nicht, deshalb hier anhängen.
    var next = this.elements.next;
    if (location.hash && next.value.indexOf('#') < 0) next.value += location.hash;
    try { localStorage.setItem('edaic-zugangscode', document.getElementById('code').value.trim()) } catch (e) {}
  })
</script>
</body>
</html>`
}

/**
 * Ersatz-Service-Worker für Browser ohne Zugang. Ein Service Worker aus der Zeit vor der Sperre
 * würde die App sonst weiter aus seinem Zwischenspeicher ausliefern. Dieser hier löscht den
 * Zwischenspeicher, meldet sich ab und lädt offene Fenster neu, die dann die Eingabemaske zeigen.
 */
export const KILL_SW = `self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
  })());
});
`

function html(body: string, status: number, extra: Record<string, string> = {}) {
  return new Response(body, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', ...SECURITY_HEADERS, ...extra },
  })
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const path = url.pathname
    const code = env.ACCESS_CODE?.trim()

    if (PUBLIC.has(path)) return withHeaders(await env.ASSETS.fetch(request), path)

    // Ohne hinterlegten Code bleibt die Seite gesperrt, statt offen zu stehen.
    if (!code) return html('<p>Die Seite ist noch nicht eingerichtet: Secret ACCESS_CODE fehlt.</p>', 503)
    const token = await tokenFor(code)

    if (path === LOGIN_PATH && request.method === 'POST') {
      const form = await request.formData().catch(() => null)
      const given = String(form?.get('code') ?? '').trim()
      const next = safeNext(String(form?.get('next') ?? '/'))
      if (given && (await safeEqual(given, code))) {
        return new Response(null, {
          status: 303,
          headers: {
            Location: next,
            'Set-Cookie': `${COOKIE}=${token}; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax`,
            'Cache-Control': 'no-store',
          },
        })
      }
      await new Promise((r) => setTimeout(r, 800)) // bremst das Durchprobieren
      return html(gatePage(next, 'Zugangscode falsch.'), 401)
    }

    const cookie = readCookie(request, COOKIE)
    if (cookie && (await safeEqual(cookie, token))) return withHeaders(await env.ASSETS.fetch(request), path)

    if (path === '/sw.js') {
      return new Response(KILL_SW, {
        headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache', ...SECURITY_HEADERS },
      })
    }

    return html(gatePage(safeNext(path + url.search)), 401)
  },
}
