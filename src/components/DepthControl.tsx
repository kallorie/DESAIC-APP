import { DEPTH_HINT, DEPTH_LABEL, DEPTHS, type Depth } from '../depth'

/**
 * Dreistufiger Umschalter für die Lerntiefe.
 *
 * `own` zeigt an, ob für dieses Kapitel eine eigene Stufe gilt; über
 * "Voreinstellung" lässt sie sich wieder aufheben.
 */

interface Props {
  value: Depth
  onChange: (d: Depth) => void
  own?: boolean
  onReset?: () => void
  label?: string
}

export default function DepthControl({ value, onChange, own, onReset, label = 'Lerntiefe' }: Props) {
  return (
    <div className="depth">
      <div className="depth-head">
        <span className="depth-label">{label}</span>
        {own && onReset && (
          <button className="depth-reset" onClick={onReset}>
            Voreinstellung nutzen
          </button>
        )}
      </div>
      <div className="segmented depth-seg" role="group" aria-label={label}>
        {DEPTHS.map((d) => (
          <button key={d} className={value === d ? 'is-active' : ''} aria-pressed={value === d} onClick={() => onChange(d)} title={DEPTH_HINT[d]}>
            {DEPTH_LABEL[d]}
          </button>
        ))}
      </div>
      <p className="depth-hint muted small">{DEPTH_HINT[value]}</p>
    </div>
  )
}
