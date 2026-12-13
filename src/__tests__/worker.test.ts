import { describe, expect, it } from 'vitest'
import worker, { gatePage, tokenFor, type Env } from '../../worker/index'

const env: Env = {
  ACCESS_CODE: 'drei bunte Wörter',
  ASSETS: { fetch: async (req: Request) => new Response(`Datei ${new URL(req.url).pathname}`, { status: 200 }) },
}
const get = (path: string, headers: Record<string, string> = {}) => worker.fetch(new Request(`https://app.test${path}`, { headers }), env)

async function enter(code: string, next = '/') {
  const body = new URLSearchParams({ code, next })
  return worker.fetch(new Request('https://app.test/__zugang', { method: 'POST', body }), env)
}

describe('Zugangssperre', () => {
  it('liefert ohne Cookie nur die Eingabemaske', async () => {
    for (const path of ['/', '/index.html', '/assets/index.js']) {
      const res = await get(path)
      expect(res.status).toBe(401)
      const text = await res.text()
      expect(text).toContain('Zugangscode')
      expect(text).not.toContain('Datei')
    }
  })

  it('ersetzt ohne Zugang einen alten Service Worker durch einen, der sich selbst entfernt', async () => {
    const res = await get('/sw.js')
    expect(res.status).toBe(200)
    const text = await res.text()
    expect(text).toContain('unregister')
    expect(text).not.toContain('Datei')
  })

  it('lässt Symbol und Manifest ohne Code durch', async () => {
    expect((await get('/manifest.webmanifest')).status).toBe(200)
    expect((await get('/pwa-192.png')).status).toBe(200)
  })

  it('setzt bei richtigem Code ein Cookie, das danach Zugang gibt', async () => {
    const res = await enter('drei bunte Wörter', '/#/kapitel/x')
    expect(res.status).toBe(303)
    expect(res.headers.get('Location')).toBe('/#/kapitel/x')
    const cookie = res.headers.get('Set-Cookie')!
    expect(cookie).toContain('HttpOnly')
    expect(cookie).not.toContain('bunte')
    const token = cookie.split(';')[0]
    const page = await get('/', { Cookie: `andere=1; ${token}` })
    expect(page.status).toBe(200)
    expect(await page.text()).toBe('Datei /')
    expect(page.headers.get('X-Robots-Tag')).toContain('noindex')
  })

  it('lehnt falsche Codes und gefälschte Cookies ab', async () => {
    expect((await enter('falsch')).status).toBe(401)
    expect((await get('/', { Cookie: `edaic_zugang=${await tokenFor('falsch')}` })).status).toBe(401)
  })

  it('leitet nach dem Eintragen nicht auf fremde Seiten um', async () => {
    const res = await enter('drei bunte Wörter', '//boese.example')
    expect(res.headers.get('Location')).toBe('/')
  })

  it('bleibt gesperrt, solange kein Code hinterlegt ist', async () => {
    const res = await worker.fetch(new Request('https://app.test/'), { ...env, ACCESS_CODE: undefined })
    expect(res.status).toBe(503)
  })

  it('maskiert das Rücksprungziel in der Eingabemaske', () => {
    expect(gatePage('/"><script>')).not.toContain('"><script>')
  })
})
