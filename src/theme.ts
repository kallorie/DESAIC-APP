export type Theme = 'system' | 'light' | 'dark'

const KEY = 'edaic-theme'

export function isTheme(value: unknown): value is Theme {
  return value === 'system' || value === 'light' || value === 'dark'
}

export function readTheme(): Theme {
  try {
    const stored = localStorage.getItem(KEY)
    return isTheme(stored) ? stored : 'system'
  } catch {
    return 'system'
  }
}

/**
 * Setzt das Farbschema.
 *
 * Die Wahl liegt in localStorage, damit sie schon beim ersten Zeichnen feststeht und die Seite
 * nicht kurz in der falschen Helligkeit aufblitzt. 'system' folgt der Einstellung des Geräts.
 */
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (meta) {
    const dark = theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)
    meta.content = dark ? '#11151b' : '#1f4e79'
  }
}

export function storeTheme(theme: Theme) {
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    // Privater Modus ohne Speicher: dann gilt die Wahl nur für diese Sitzung.
  }
  applyTheme(theme)
}
