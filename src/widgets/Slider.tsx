export default function Slider(props: {
  label: string
  value: number
  min: number
  max: number
  step: number
  unit?: string
  format?: (v: number) => string
  onChange: (v: number) => void
}) {
  const { label, value, min, max, step, unit, format, onChange } = props
  return (
    <label className="slider">
      <span className="slider-label">
        {label}
        <output>
          {format ? format(value) : value.toLocaleString('de-DE')}
          {unit ? ` ${unit}` : ''}
        </output>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  )
}
