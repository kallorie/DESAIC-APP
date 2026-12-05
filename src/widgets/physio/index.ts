import type { ComponentType } from 'react'

/**
 * Abbildungen der Physiologie- und Physikkapitel (Paper A).
 *
 * Jede Datei `src/widgets/physio/<Name>.tsx` mit einem Default-Export wird
 * automatisch als MDX-Komponente `<Name nr="4.1" />` verfügbar. So müssen
 * parallel entstehende Kapitel keine gemeinsame Datei ändern. Namen müssen
 * daher im ganzen Projekt eindeutig sein und mit einem Großbuchstaben
 * beginnen. Die Rechenmodelle liegen in `models/` und werden getestet.
 */
const modules = import.meta.glob<{ default: ComponentType<Record<string, unknown>> }>('./*.tsx', { eager: true })

export const physioWidgets: Record<string, ComponentType<Record<string, unknown>>> = Object.fromEntries(
  Object.entries(modules).map(([p, m]) => [p.slice(2, -4), m.default]),
)
