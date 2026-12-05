import './intensiv.css'

/**
 * Gemeinsame Zeichenhilfen für die Schemata für die klinischen Kapitel (Intensiv-, Notfall-,
 * Schmerzmedizin): Ablaufschema, Eskalationstreppe, Kategorienskala und
 * Vergleichsspalten. Inhalt kommt als Daten aus dem MDX, das Zeichnen bleibt
 * hier, damit alle Schemata einheitlich im Striebel-Farbcode erscheinen.
 *
 * In MDX-Props kein „>“ verwenden (stört die Textextraktion für die Suche):
 * stattdessen „über“, „≥“ oder „→“.
 */

export function Lines({ x, y, lines, cls, anchor = 'start', lh = 15 }: { x: number; y: number; lines: string[]; cls: string; anchor?: 'start' | 'middle' | 'end'; lh?: number }) {
  return (
    <text x={x} y={y} className={cls} textAnchor={anchor}>
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : lh}>
          {l}
        </tspan>
      ))}
    </text>
  )
}

export function Arrow({ x1, y1, x2, y2, dashed }: { x1: number; y1: number; x2: number; y2: number; dashed?: boolean }) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const s = 6
  const p1 = `${x2 - s * Math.cos(a - 0.45)},${y2 - s * Math.sin(a - 0.45)}`
  const p2 = `${x2 - s * Math.cos(a + 0.45)},${y2 - s * Math.sin(a + 0.45)}`
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} className={dashed ? 'fig-dash' : 'fig-line'} />
      <polygon points={`${x2},${y2} ${p1} ${p2}`} fill="var(--fig-line)" />
    </g>
  )
}

