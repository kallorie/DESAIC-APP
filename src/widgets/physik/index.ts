import type { ComponentType } from 'react'

/**
 * Abbildungen der Kapitel zu Physik, Messtechnik und Statistik (Paper A).
 *
 * Jede Datei `src/widgets/physik/<Name>.tsx` mit einem Default-Export wird
 * automatisch als MDX-Komponente `<Name />` verfügbar. Namen müssen im ganzen
 * Projekt eindeutig sein und mit einem Großbuchstaben beginnen.
 */
const modules = import.meta.glob<{ default: ComponentType<Record<string, unknown>> }>('./*.tsx', { eager: true })

export const physikWidgets: Record<string, ComponentType<Record<string, unknown>>> = Object.fromEntries(
  Object.entries(modules).map(([p, m]) => [p.slice(2, -4), m.default]),
)
