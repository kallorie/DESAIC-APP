export type Tone = 'art' | 'ven' | 'cond' | 'tissue' | 'neutral'

export const TONE: Record<Tone, { stroke: string; fill: string }> = {
  art: { stroke: 'var(--fig-art)', fill: 'color-mix(in srgb, var(--fig-art) 10%, var(--surface))' },
  ven: { stroke: 'var(--fig-ven)', fill: 'color-mix(in srgb, var(--fig-ven) 10%, var(--surface))' },
  cond: { stroke: 'var(--fig-cond)', fill: 'color-mix(in srgb, var(--fig-cond) 14%, var(--surface))' },
  tissue: { stroke: 'var(--fig-line)', fill: 'var(--fig-tissue)' },
  neutral: { stroke: 'var(--fig-line)', fill: 'var(--fig-fill)' },
}


/** Zerlegt Text in Zeilen mit höchstens `max` Zeichen; `\n` erzwingt einen Umbruch. */
export function wrap(text: string, max: number): string[] {
  const out: string[] = []
  for (const para of text.split('\n')) {
    let line = ''
    for (const word of para.split(/\s+/).filter(Boolean)) {
      if (line && (line + ' ' + word).length > max) {
        out.push(line)
        line = word
      } else line = line ? line + ' ' + word : word
    }
    out.push(line)
  }
  return out
}

