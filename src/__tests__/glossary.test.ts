import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { GLOSSARY } from '../../content/glossary'
import { GLOSSARY_SONNET } from '../../content/glossary-sonnet'
import { splitSections } from '../../plugins/content'
import { buildMatcher, hrefFor } from '../../plugins/glossary'

const CHAPTERS = path.resolve(import.meta.dirname, '../../content/chapters')

describe('Glossar', () => {
  it('verweist nur auf vorhandene Kapitel und Abschnitte', () => {
    for (const entry of GLOSSARY) {
      const file = path.join(CHAPTERS, entry.chapter, 'content.mdx')
      expect(fs.existsSync(file), `Kapitel ${entry.chapter} fehlt`).toBe(true)
      const { sections } = splitSections(entry.chapter, fs.readFileSync(file, 'utf8'))
      expect(
        sections.map((s) => s.id),
        `Abschnitt ${entry.section} fehlt in ${entry.chapter}`,
      ).toContain(entry.section)
    }
  })

  it('vergibt jede Schreibweise nur einmal', () => {
    const seen = new Set<string>()
    for (const entry of GLOSSARY) {
      for (const surface of [entry.term, ...(entry.aliases ?? [])]) {
        const key = surface.toLowerCase()
        expect(seen.has(key), `Schreibweise "${surface}" ist doppelt vergeben`).toBe(false)
        seen.add(key)
      }
    }
  })

  it('baut Links auf die Kapitelseite mit Abschnitt', () => {
    expect(hrefFor(GLOSSARY[0])).toMatch(/^#\/kapitel\/[\w-]+\?s=.+/)
  })
})

describe('Glossar der Vergleichsversion', () => {
  it('verweist nur auf vorhandene Abschnitte und vergibt jede Schreibweise einmal', () => {
    const seen = new Set<string>()
    for (const entry of GLOSSARY_SONNET) {
      const file = path.join(CHAPTERS, entry.chapter, 'content.mdx')
      const { sections } = splitSections(entry.chapter, fs.readFileSync(file, 'utf8'))
      expect(sections.map((s) => s.id), `Abschnitt ${entry.section} fehlt`).toContain(entry.section)
      for (const surface of [entry.term, ...(entry.aliases ?? [])]) {
        expect(seen.has(surface.toLowerCase()), `"${surface}" doppelt`).toBe(false)
        seen.add(surface.toLowerCase())
      }
    }
  })
})

describe('Begriffserkennung', () => {
  const matcher = buildMatcher([
    { term: 'Shunt', aliases: ['Shunts'], chapter: 'k', section: 'a', short: 'x' },
    { term: 'P50', chapter: 'k', section: 'b', short: 'y' },
    { term: 'Bohr-Effekt', chapter: 'k', section: 'c', short: 'z' },
  ])

  it('findet Begriffe im Satz', () => {
    const hits = matcher.find('Der Bohr-Effekt verschiebt den P50.')
    expect(hits.map((h) => h.match.entry.term)).toEqual(['Bohr-Effekt', 'P50'])
  })

  it('erkennt Begriffe unabhängig von der Groß- und Kleinschreibung', () => {
    expect(matcher.find('ein shunt')).toHaveLength(1)
  })

  it('ignoriert Treffer mitten im Wort', () => {
    expect(matcher.find('Shuntvolumen und Pulmonalshunt')).toHaveLength(0)
    expect(matcher.find('P500')).toHaveLength(0)
  })

  it('erkennt Beugungsformen nur als ausdrücklichen Alias', () => {
    expect(matcher.find('mehrere Shunts')).toHaveLength(1)
    expect(matcher.find('mehrere Shuntes')).toHaveLength(0)
  })

  it('bevorzugt den längeren Begriff bei Überschneidung', () => {
    const m = buildMatcher([
      { term: 'Closing Capacity', chapter: 'k', section: 'a', short: 'x' },
      { term: 'Capacity', chapter: 'k', section: 'b', short: 'y' },
    ])
    const hits = m.find('Die Closing Capacity steigt.')
    expect(hits[0].match.entry.term).toBe('Closing Capacity')
    expect(hits[0].start).toBe(4)
  })
})
