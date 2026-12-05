import { useEffect, useRef, useState } from 'react'

/**
 * Schwebendes Erklärfenster für verlinkte Fachbegriffe.
 *
 * Wird einmal im Layout eingehängt und arbeitet über Event-Delegation auf
 * `a.term-link`. Die Kurzerklärung steht als `data-short` am Link, sodass das
 * Glossar zur Laufzeit nicht geladen werden muss.
 *
 * Maus: erscheint beim Überfahren, verschwindet kurz nach dem Verlassen.
 * Tastatur: erscheint beim Fokussieren, Escape schließt.
 * Touch: erste Berührung öffnet das Fenster, der Link wird erst beim Tippen
 * auf "Zum Abschnitt" gefolgt.
 */

interface PopoverState {
  term: string
  short: string
  href: string
  /** Position des Links im Viewport. */
  rect: DOMRect
}

const WIDTH = 320
const GAP = 10
const MARGIN = 12

export default function TermPopover() {
  const [state, setState] = useState<PopoverState | null>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    const hasHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    const read = (el: HTMLAnchorElement): PopoverState | null => {
      const term = el.dataset.term
      const short = el.dataset.short
      if (!term || !short) return null
      return { term, short, href: el.getAttribute('href') ?? '', rect: el.getBoundingClientRect() }
    }

    const cancelClose = () => window.clearTimeout(closeTimer.current)
    const scheduleClose = () => {
      cancelClose()
      closeTimer.current = window.setTimeout(() => setState(null), 180)
    }

    const link = (target: EventTarget | null) =>
      (target as HTMLElement | null)?.closest?.('a.term-link') as HTMLAnchorElement | null

    const onOver = (e: Event) => {
      if (!hasHover) return
      const el = link(e.target)
      if (!el) return
      cancelClose()
      const next = read(el)
      if (next) setState(next)
    }

    const onOut = (e: Event) => {
      if (!hasHover) return
      if (!link(e.target)) return
      scheduleClose()
    }

    const onFocus = (e: Event) => {
      const el = link(e.target)
      if (!el) return
      cancelClose()
      const next = read(el)
      if (next) setState(next)
    }

    const onBlur = (e: Event) => {
      if (link(e.target)) scheduleClose()
    }

    // Ohne Mauszeiger öffnet die Berührung zuerst das Fenster, statt zu springen.
    const onClick = (e: MouseEvent) => {
      const el = link(e.target)
      if (el) {
        if (hasHover) return
        const next = read(el)
        if (!next) return
        e.preventDefault()
        cancelClose()
        setState((prev) => (prev?.term === next.term ? null : next))
        return
      }
      if (!(e.target as HTMLElement | null)?.closest?.('.term-popover')) setState(null)
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setState(null)
    }

    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    document.addEventListener('focusin', onFocus)
    document.addEventListener('focusout', onBlur)
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    window.addEventListener('scroll', () => setState(null), { passive: true, capture: true })
    return () => {
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      document.removeEventListener('focusin', onFocus)
      document.removeEventListener('focusout', onBlur)
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
      cancelClose()
    }
  }, [])

  useEffect(() => {
    if (state && boxRef.current) setHeight(boxRef.current.offsetHeight)
  }, [state])

  if (!state) return null

  const { rect } = state
  const width = Math.min(WIDTH, window.innerWidth - 2 * MARGIN)
  let left = rect.left + rect.width / 2 - width / 2
  left = Math.max(MARGIN, Math.min(left, window.innerWidth - width - MARGIN))
  const above = rect.top > height + GAP + MARGIN || rect.top > window.innerHeight / 2
  const top = above ? rect.top - height - GAP : rect.bottom + GAP

  return (
    <div
      ref={boxRef}
      className="term-popover"
      role="tooltip"
      style={{ left, top, width, opacity: height ? 1 : 0 }}
      onMouseEnter={() => window.clearTimeout(closeTimer.current)}
      onMouseLeave={() => setState(null)}
    >
      <strong className="term-popover-title">{state.term}</strong>
      <p>{state.short}</p>
      <a className="term-popover-link" href={state.href} onClick={() => setState(null)}>
        Zum Abschnitt
      </a>
    </div>
  )
}
