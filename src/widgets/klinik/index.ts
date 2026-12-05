import type { ComponentType } from 'react'

/**
 * Abbildungen der klinischen Kapitel (Paper B).
 *
 * Jede Datei `src/widgets/klinik/<Name>.tsx` mit einem Default-Export wird
 * automatisch als MDX-Komponente `<Name />` verfügbar. So müssen parallel
 * entstehende Kapitel keine gemeinsame Datei ändern. Namen müssen daher im
 * ganzen Projekt eindeutig sein und mit einem Großbuchstaben beginnen.
 */
const modules = import.meta.glob<{ default: ComponentType<Record<string, unknown>> }>('./*.tsx', { eager: true })

export const klinikWidgets: Record<string, ComponentType<Record<string, unknown>>> = Object.fromEntries(
  Object.entries(modules).map(([p, m]) => [p.slice(2, -4), m.default]),
)
