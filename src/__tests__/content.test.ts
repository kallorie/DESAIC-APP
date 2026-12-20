import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { splitSections, stripMdx } from '../../plugins/content'
import { SOURCES } from '../../content/sources'

const CHAPTERS = path.resolve(import.meta.dirname, '../../content/chapters')
const ids = fs.readdirSync(CHAPTERS).filter((d) => fs.existsSync(path.join(CHAPTERS, d, 'content.mdx')))

describe('Inhaltsindex', () => {
  it('findet Kapitel', () => {
    expect(ids.length).toBeGreaterThan(0)
  })

  it.each(ids)('%s: Abschnitte haben eindeutige, nicht leere Ids', (id) => {
    const src = fs.readFileSync(path.join(CHAPTERS, id, 'content.mdx'), 'utf8')
    const { sections, docs } = splitSections(id, src)
    expect(sections.length).toBeGreaterThan(0)
    expect(new Set(sections.map((s) => s.id)).size).toBe(sections.length)
    for (const s of sections) expect(s.id).toMatch(/^[a-z0-9]/)
    for (const d of docs) expect(d.text.length).toBeGreaterThan(20)
  })

  it.each(ids)('%s: jeder Abschnitt hat eine Kurzfassung und einen Langtext', (id) => {
    const src = fs.readFileSync(path.join(CHAPTERS, id, 'content.mdx'), 'utf8')
    // Abschnittsweise aufteilen und je Abschnitt beide Blöcke verlangen
    const parts = src.split(/^## /m).slice(1)
    expect(parts.length).toBeGreaterThan(0)
    for (const part of parts) {
      const title = part.split('\n')[0]
      expect(`${title}: <Kurz>`, title).toContain(part.includes('<Kurz>') ? '<Kurz>' : 'fehlt')
      expect(part, title).toMatch(/<Kurz>[\s\S]*<\/Kurz>/)
      expect(part, title).toMatch(/<Lang>[\s\S]*<\/Lang>/)
    }
  })

  it('entfernt JSX, Imports und Formelsyntax aus dem Suchtext', () => {
    const out = stripMdx('import x from "y"\n\n<O2Curve />\n\n<Merke>Wichtig</Merke>\n\n$$a = b$$\n\n**fett**')
    expect(out).not.toMatch(/import|O2Curve|Merke|\$\$|\*\*/)
    expect(out).toContain('Wichtig')
  })
})

describe('Kapitel-Metadaten', () => {
  it.each(ids)('%s: meta, questions und cards sind konsistent', async (id) => {
    const meta = (await import(/* @vite-ignore */ path.join(CHAPTERS, id, 'meta.ts'))).default
    expect(meta.id).toBe(id)
    expect(meta.title).toBeTruthy()
    expect(meta.syllabus.length).toBeGreaterThan(0)
    expect(meta.sources.length).toBeGreaterThan(0)
    for (const src of meta.sources) {
      expect(SOURCES[src.book], `unbekannte Quelle ${src.book}`).toBeTruthy()
      expect(src.chapter).toBeTruthy()
      if (SOURCES[src.book].url) {
        // Webquellen werden mit Link auf den genutzten Artikel zitiert, nicht mit Seitenzahlen.
        expect(src.url, `${src.book} ohne url`).toMatch(/^https:\/\//)
        expect(src.pages).toBeUndefined()
      }
    }

    const questions = (await import(/* @vite-ignore */ path.join(CHAPTERS, id, 'questions.ts'))).default
    expect(new Set(questions.map((q: { id: string }) => q.id)).size).toBe(questions.length)
    for (const q of questions) {
      if (q.type === 'mtf') {
        expect(q.items.length).toBeGreaterThanOrEqual(3)
        for (const it of q.items) expect(it.explanation.length).toBeGreaterThan(10)
      } else {
        expect(q.options.length).toBeGreaterThanOrEqual(4)
        expect(q.answer).toBeGreaterThanOrEqual(0)
        expect(q.answer).toBeLessThan(q.options.length)
        expect(q.explanation.length).toBeGreaterThan(10)
      }
    }

    const cards = (await import(/* @vite-ignore */ path.join(CHAPTERS, id, 'cards.ts'))).default
    expect(new Set(cards.map((c: { id: string }) => c.id)).size).toBe(cards.length)
    for (const c of cards) expect(c.back.length).toBeGreaterThan(10)
  })
})

describe('Syllabus', () => {
  it('verweist nur auf existierende Syllabus-Knoten', async () => {
    const { SYLLABUS } = await import('../../content/syllabus')
    const flat = (nodes: { id: string; children?: unknown[] }[]): string[] =>
      nodes.flatMap((n) => [n.id, ...flat((n.children ?? []) as { id: string }[])])
    const known = new Set(flat(SYLLABUS))
    for (const id of ids) {
      const meta = (await import(/* @vite-ignore */ path.join(CHAPTERS, id, 'meta.ts'))).default
      for (const s of meta.syllabus) expect(known).toContain(s)
    }
  })
})

describe('Abbildungsnummern', () => {
  it('kommen im ganzen Projekt nur einmal vor', () => {
    const seen = new Map<string, string>()
    for (const id of ids) {
      const mdx = fs.readFileSync(path.join(CHAPTERS, id, 'content.mdx'), 'utf8')
      for (const m of mdx.matchAll(/nr="(\d+\.\d+)"/g)) {
        const nr = m[1]
        expect(seen.has(nr), `Abb. ${nr} in ${id} und ${seen.get(nr)}`).toBe(false)
        seen.set(nr, id)
      }
    }
  })

  it('laufen in jedem Kapitel aufsteigend und lückenlos', () => {
    for (const id of ids) {
      const mdx = fs.readFileSync(path.join(CHAPTERS, id, 'content.mdx'), 'utf8')
      const nrs = [...mdx.matchAll(/nr="(\d+)\.(\d+)"/g)].map((m) => [m[1], Number(m[2])] as const)
      if (!nrs.length) continue
      expect(new Set(nrs.map(([p]) => p)).size, `${id} mischt Präfixe`).toBe(1)
      const first = nrs[0][1]
      nrs.forEach(([, n], i) => expect(n, `${id}: Abb. ${n} an Position ${i + 1}`).toBe(first + i))
    }
  })
})

describe('Geschätzte Lernzeit', () => {
  // Die Angaben im Kapitelkopf sollen mitwachsen, wenn ein Kapitel vertieft wird.
  // Lesezeit: 130 Wörter je Minute für den Text und eine Minute je Abbildung.
  // Übungszeit, getrennt ausgewiesen: anderthalb Minuten je Frage und 24 Sekunden je Karteikarte.
  it.each(ids)('%s: minutes und practiceMinutes passen zum Umfang des Kapitels', async (id) => {
    const mdx = fs.readFileSync(path.join(CHAPTERS, id, 'content.mdx'), 'utf8')
    const words = mdx.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length
    const figures = [...mdx.matchAll(/nr="/g)].length
    const meta = (await import(/* @vite-ignore */ path.join(CHAPTERS, id, 'meta.ts'))).default
    const questions = (await import(/* @vite-ignore */ path.join(CHAPTERS, id, 'questions.ts'))).default
    const cards = (await import(/* @vite-ignore */ path.join(CHAPTERS, id, 'cards.ts'))).default

    const reading = words / 130 + figures
    expect(meta.minutes, `${id}: Lesezeit geschätzt ${Math.round(reading)} min, eingetragen ${meta.minutes} min`).toBeGreaterThanOrEqual(
      Math.round(reading * 0.75),
    )
    expect(meta.minutes, `${id}: Lesezeit geschätzt ${Math.round(reading)} min, eingetragen ${meta.minutes} min`).toBeLessThanOrEqual(
      Math.round(reading * 1.25),
    )

    const practice = questions.length * 1.5 + cards.length * 0.4
    expect(
      meta.practiceMinutes,
      `${id}: Übungszeit geschätzt ${Math.round(practice)} min, eingetragen ${meta.practiceMinutes} min`,
    ).toBeGreaterThanOrEqual(Math.round(practice * 0.75))
    expect(
      meta.practiceMinutes,
      `${id}: Übungszeit geschätzt ${Math.round(practice)} min, eingetragen ${meta.practiceMinutes} min`,
    ).toBeLessThanOrEqual(Math.round(practice * 1.25))
  })
})
