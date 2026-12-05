import type { ComponentType } from 'react'

/**
 * Abbildungen der Pharmakologie-Kapitel.
 *
 * Jede Datei `src/widgets/pharm/<Name>.tsx` mit einem Default-Export wird
 * automatisch unter ihrem Dateinamen als MDX-Komponente bereitgestellt
 * (`<Name nr="11.1" />`). So müssen parallel entstehende Kapitel keine
 * gemeinsame Datei ändern. Die Rechenmodelle liegen in `models/`.
 */
const modules = import.meta.glob<{ default: ComponentType<never> }>('./*.tsx', { eager: true })

export const pharmWidgets: Record<string, ComponentType<never>> = Object.fromEntries(
  Object.entries(modules).map(([p, m]) => [p.slice(2, -4), m.default]),
)
