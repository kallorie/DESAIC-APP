import { describe, expect, it } from 'vitest'
import { buildIndex, excerpt, normalize } from '../search'

const docs = [
  { id: 's:1', kind: 'section' as const, chapterId: 'kap', title: 'Sauerstoffbindungskurve', text: 'Der P50 beträgt beim Erwachsenen etwa 3,5 kPa. Azidose führt zur Rechtsverschiebung.', sectionId: 'kurve' },
  { id: 's:2', kind: 'section' as const, chapterId: 'kap', title: 'Lungenödem und Compliance', text: 'Die Compliance sinkt beim interstitiellen Ödem.', sectionId: 'oedem' },
]

describe('Suche', () => {
  const index = buildIndex(docs)

  it('faltet Umlaute', () => {
    expect(normalize('Lungenödem')).toBe('lungenoedem')
    expect(normalize('Lungenoedem')).toBe('lungenoedem')
    expect(normalize('Größe')).toBe('groesse')
  })

  it('findet Treffer unabhängig von der Umlautschreibweise', () => {
    expect(index.search('Lungenoedem')[0]?.id).toBe('s:2')
    expect(index.search('lungenödem')[0]?.id).toBe('s:2')
  })

  it('findet Begriffe im Text und per Präfix', () => {
    expect(index.search('Rechtsverschiebung')[0]?.id).toBe('s:1')
    expect(index.search('Sauerstoffbind')[0]?.id).toBe('s:1')
  })

  it('gewichtet den Titel höher als den Text', () => {
    expect(index.search('Compliance')[0]?.id).toBe('s:2')
  })

  it('bildet einen Ausschnitt um den Suchbegriff', () => {
    const out = excerpt(docs[0].text, 'Azidose')
    expect(out).toContain('Azidose')
    expect(out.length).toBeLessThanOrEqual(190)
  })
})
