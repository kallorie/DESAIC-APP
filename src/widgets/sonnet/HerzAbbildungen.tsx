import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { couple, coronaryPerfusionPressure, diastoleSeconds, edpvr, edvAtPressure, laplaceTension, systoleSeconds, V0 } from './herz'

/**
 * Abbildungen des Kapitels „Herzfunktion (Sonnet-Version)“.
 * Alle Kurven sind Näherungen: Sie geben Form und Größenordnung wieder, keine Messwerte.
 */

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

/** Glatter Pfad (Catmull-Rom) durch Stützpunkte in Bildschirmkoordinaten. */
function smooth(pts: [number, number][]) {
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(pts.length - 1, i + 2)]
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  return d
}

/* ------------------------------------------------------------------ */
/* Abb. 1.1 Herzzyklus                                                 */
/* ------------------------------------------------------------------ */

const ZW = 680
const ZH = 470
const ZP = { l: 58, r: 118, t: 14, b: 30 }
const T0 = -0.05
const T1 = 0.75

export function SonZyklus(props: FigureProps) {
  const x = (t: number) => ZP.l + ((t - T0) / (T1 - T0)) * (ZW - ZP.l - ZP.r)
  const press = { top: 22, h: 200, max: 130 }
  const vol = { top: 244, h: 90, max: 130 }
  const ecg = { top: 356, h: 66 }
  const pY = (p: number) => press.top + press.h - (p / press.max) * press.h
  const vY = (v: number) => vol.top + vol.h - (v / vol.max) * vol.h
  const line = (pts: [number, number][], f: (v: number) => number) => smooth(pts.map(([t, v]) => [x(t), f(v)]))

  const lv: [number, number][] = [[-0.05, 10], [0, 10], [0.03, 42], [0.05, 82], [0.1, 114], [0.17, 122], [0.25, 110], [0.295, 98], [0.33, 42], [0.37, 8], [0.45, 4], [0.6, 6], [0.68, 7], [0.72, 10], [0.75, 10]]
  const ao: [number, number][] = [[-0.05, 80], [0, 80], [0.05, 82], [0.1, 112], [0.17, 120], [0.25, 108], [0.295, 98], [0.31, 91], [0.33, 97], [0.45, 92], [0.6, 86], [0.75, 80]]
  const la: [number, number][] = [[-0.05, 9], [0, 9], [0.04, 12], [0.1, 3], [0.2, 6], [0.3, 11], [0.36, 13], [0.42, 4], [0.55, 6], [0.64, 7], [0.71, 12], [0.75, 9]]
  const lvv: [number, number][] = [[-0.05, 120], [0, 120], [0.05, 120], [0.12, 95], [0.22, 62], [0.3, 50], [0.37, 50], [0.43, 88], [0.55, 102], [0.66, 106], [0.72, 114], [0.75, 120]]

  const phases = [
    { a: 0, b: 0.05, label: 'IVK' },
    { a: 0.05, b: 0.3, label: 'Austreibung' },
    { a: 0.3, b: 0.37, label: 'IVR' },
    { a: 0.37, b: 0.75, label: 'Füllung' },
  ]
  const events = [
    { t: 0, label: 'MK zu' },
    { t: 0.05, label: 'AK auf' },
    { t: 0.3, label: 'AK zu' },
    { t: 0.37, label: 'MK auf' },
  ]
  const ecgY = (v: number) => ecg.top + ecg.h / 2 - v * (ecg.h / 2)
  const ecgPts: [number, number][] = [
    [-0.05, 0], [0.6, 0], [0.64, 0.12], [0.67, 0.14], [0.7, 0.1], [0.72, 0], // P (Rest des Vorzyklus)
  ]
  void ecgPts
  // EKG: P-Welle (0,60–0,70), QRS (−0,02–0,02), T-Welle (0,18–0,32)
  const ecgPath = smooth(
    [
      [-0.05, 0], [0.01, 0], [0.012, -0.12], [0.016, 0.95], [0.024, -0.3], [0.03, 0],
      [0.1, 0], [0.18, 0.12], [0.25, 0.3], [0.31, 0.12], [0.36, 0], [0.58, 0], [0.62, 0.1], [0.66, 0.2], [0.7, 0.1], [0.73, 0], [0.75, 0],
    ].map(([t, v]) => [x(t), ecgY(v)] as [number, number]),
  )

  return (
    <Figure title="Herzzyklus des linken Herzens" {...props}>
      <svg viewBox={`0 0 ${ZW} ${ZH}`} className="chart" role="img" aria-label="Drücke in Aorta, linkem Ventrikel und linkem Vorhof, linksventrikuläres Volumen und EKG über einen Herzzyklus">
        {phases.map((p, i) => (
          <g key={p.label}>
            <rect x={x(p.a)} y={press.top - 8} width={x(p.b) - x(p.a)} height={ecg.top + ecg.h - press.top + 14} fill="var(--fig-tissue)" opacity={i % 2 === 0 ? 0.35 : 0.12} />
            <text x={(x(p.a) + x(p.b)) / 2} y={press.top - 12} textAnchor="middle" className="fig-note">{p.label}</text>
          </g>
        ))}
        {[0, 40, 80, 120].map((p) => (
          <g key={p}>
            <line x1={ZP.l} x2={ZW - ZP.r} y1={pY(p)} y2={pY(p)} className="grid" />
            <text x={ZP.l - 8} y={pY(p) + 4} textAnchor="end" className="tick">{p}</text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${press.top + press.h / 2}) rotate(-90)`} textAnchor="middle">Druck [mmHg]</text>
        {[0, 40, 80, 120].map((v) => (
          <g key={v}>
            <line x1={ZP.l} x2={ZW - ZP.r} y1={vY(v)} y2={vY(v)} className="grid" />
            <text x={ZP.l - 8} y={vY(v) + 4} textAnchor="end" className="tick">{v}</text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${vol.top + vol.h / 2}) rotate(-90)`} textAnchor="middle">Volumen [ml]</text>

        {events.map((e) => (
          <g key={e.label}>
            <line x1={x(e.t)} x2={x(e.t)} y1={press.top} y2={ecg.top + ecg.h} className="fig-dash" />
          </g>
        ))}

        <path d={line(la, pY)} fill="none" stroke="var(--fig-cond)" strokeWidth="2.2" />
        <path d={line(lv, pY)} fill="none" stroke="var(--fig-ven)" strokeWidth="2.4" />
        <path d={line(ao, pY)} fill="none" stroke="var(--fig-art)" strokeWidth="2.4" />
        <path d={line(lvv, vY)} fill="none" stroke="var(--fig-line)" strokeWidth="2.2" />
        <path d={ecgPath} fill="none" stroke="var(--fig-line)" strokeWidth="1.6" />

        <text x={ZW - ZP.r + 8} y={pY(112) + 4} className="fig-label" fill="var(--fig-art)" style={{ fill: 'var(--fig-art)' }}>Aorta</text>
        <text x={ZW - ZP.r + 8} y={pY(10) - 22} className="fig-label" style={{ fill: 'var(--fig-ven)' }}>linker</text>
        <text x={ZW - ZP.r + 8} y={pY(10) - 9} className="fig-label" style={{ fill: 'var(--fig-ven)' }}>Ventrikel</text>
        <text x={ZW - ZP.r + 8} y={pY(10) + 6} className="fig-label" style={{ fill: 'var(--fig-cond)' }}>linker Vorhof</text>
        <text x={ZW - ZP.r + 8} y={vY(86)} className="fig-label">LV-Volumen</text>
        <text x={ZW - ZP.r + 8} y={ecgY(0) + 4} className="fig-label">EKG</text>

        {/* Vorhofwellen */}
        <text x={x(0.71)} y={pY(12) - 18} textAnchor="middle" className="fig-note">a</text>
        <text x={x(0.04)} y={pY(12) - 18} textAnchor="middle" className="fig-note">c</text>
        <text x={x(0.36)} y={pY(13) - 22} textAnchor="middle" className="fig-note">v</text>
        <text x={x(0.12)} y={pY(3) + 20} textAnchor="middle" className="fig-note">x</text>
        <text x={x(0.45)} y={pY(4) + 20} textAnchor="middle" className="fig-note">y</text>
        <text x={x(0.31) + 6} y={pY(88) + 14} className="fig-note">Inzisur</text>
        <text x={x(0.66)} y={vY(92) + 14} textAnchor="middle" className="fig-note">Vorhofkontraktion</text>

        {/* EKG-Beschriftung */}
        <text x={x(0.66)} y={ecgY(0.2) - 6} textAnchor="middle" className="fig-note">P</text>
        <text x={x(0.016)} y={ecgY(0.95) - 5} textAnchor="middle" className="fig-note">QRS</text>
        <text x={x(0.25)} y={ecgY(0.3) - 5} textAnchor="middle" className="fig-note">T</text>

        {/* Klappenereignisse */}
        {events.map((e, i) => (
          <text key={e.label} x={x(e.t) + (i === 0 ? -3 : i === 1 ? 3 : i === 2 ? -3 : 3)} y={ecg.top + ecg.h + 14} textAnchor={i % 2 === 0 ? 'end' : 'start'} className="fig-note">{e.label}</text>
        ))}

        {[0, 0.2, 0.4, 0.6].map((t) => (
          <text key={t} x={x(t)} y={ZH - 4} textAnchor="middle" className="tick">{de(t, 1)}</text>
        ))}
        <text x={(ZP.l + ZW - ZP.r) / 2} y={ZH + 12} textAnchor="middle" className="axis-label">Zeit [s] ab Beginn der Ventrikelkontraktion, Herzfrequenz 75/min</text>
      </svg>
    </Figure>
  )
}

/* ------------------------------------------------------------------ */
/* Abb. 3.1 Frank-Starling                                             */
/* ------------------------------------------------------------------ */

const SW = 600
const SH = 360
const SP = { l: 56, r: 150, t: 18, b: 48 }

/** Schlagvolumen als Sättigungsfunktion des EDV. gain: Anstieg, plateau: maximales SV. */
const svCurve = (edv: number, gain: number, plateau: number) => plateau * (1 - Math.exp(-gain * Math.max(0, edv - 30)))

export function SonStarling(props: FigureProps) {
  const [edv, setEdv] = useState(110)
  const x = (v: number) => SP.l + (v / 220) * (SW - SP.l - SP.r)
  const y = (s: number) => SH - SP.b - (s / 120) * (SH - SP.t - SP.b)
  const curves = [
    { name: 'gesunder Ventrikel', gain: 0.021, plateau: 105, color: 'var(--fig-art)' },
    { name: 'Herzinsuffizienz', gain: 0.011, plateau: 52, color: 'var(--fig-ven)' },
  ]
  const path = (g: number, p: number) => {
    let d = ''
    for (let v = 30; v <= 220; v += 2) d += `${v === 30 ? 'M' : 'L'}${x(v).toFixed(1)},${y(svCurve(v, g, p)).toFixed(1)}`
    return d
  }
  const [a, b] = curves.map((c) => svCurve(edv, c.gain, c.plateau))
  const step = 20
  const [a2, b2] = curves.map((c) => svCurve(Math.min(220, edv + step), c.gain, c.plateau))
  return (
    <Figure title="Frank-Starling-Mechanismus" interactive {...props}>
      <svg viewBox={`0 0 ${SW} ${SH}`} className="chart" role="img" aria-label="Schlagvolumen in Abhängigkeit vom enddiastolischen Volumen für einen gesunden und einen insuffizienten Ventrikel">
        {[0, 30, 60, 90, 120].map((s) => (
          <g key={s}>
            <line x1={SP.l} x2={SW - SP.r} y1={y(s)} y2={y(s)} className="grid" />
            <text x={SP.l - 8} y={y(s) + 4} textAnchor="end" className="tick">{s}</text>
          </g>
        ))}
        {[50, 100, 150, 200].map((v) => (
          <text key={v} x={x(v)} y={SH - SP.b + 18} textAnchor="middle" className="tick">{v}</text>
        ))}
        <text x={(SP.l + SW - SP.r) / 2} y={SH - 10} textAnchor="middle" className="axis-label">enddiastolisches Volumen [ml]</text>
        <text className="axis-label" transform={`translate(14 ${(SP.t + SH - SP.b) / 2}) rotate(-90)`} textAnchor="middle">Schlagvolumen [ml]</text>
        <rect x={x(170)} y={SP.t} width={x(220) - x(170)} height={SH - SP.b - SP.t} fill="var(--fig-tissue)" opacity="0.3" />
        <text x={(x(170) + x(220)) / 2} y={SP.t + 14} textAnchor="middle" className="fig-note">Plateau</text>
        {curves.map((c) => (
          <path key={c.name} d={path(c.gain, c.plateau)} fill="none" stroke={c.color} strokeWidth="2.4" />
        ))}
        {[a, b].map((s, i) => (
          <g key={i}>
            <line x1={x(edv)} x2={x(edv)} y1={y(0)} y2={y(a)} className="fig-dash" />
            <line x1={SP.l} x2={x(edv)} y1={y(s)} y2={y(s)} className="fig-dash" />
            <circle cx={x(edv)} cy={y(s)} r="4.5" fill={curves[i].color} />
            <line x1={x(edv)} x2={x(Math.min(220, edv + step))} y1={y(s)} y2={y(i === 0 ? a2 : b2)} stroke={curves[i].color} strokeWidth="1.4" markerEnd="none" opacity="0.5" />
          </g>
        ))}
        {curves.map((c, i) => (
          <g key={c.name} transform={`translate(${SW - SP.r + 14} ${SP.t + 30 + i * 60})`}>
            <line x1="0" x2="22" y1="0" y2="0" stroke={c.color} strokeWidth="2.6" />
            <text x="28" y="4" className="fig-label">{c.name}</text>
            <text x="0" y="22" className="fig-note">{i === 0 ? 'steiler Anstieg,' : 'flacher Anstieg,'}</text>
            <text x="0" y="35" className="fig-note">{i === 0 ? 'hohes Plateau' : 'niedriges Plateau'}</text>
          </g>
        ))}
        <line x1={SP.l} x2={SW - SP.r} y1={y(0)} y2={y(0)} stroke="var(--fig-line)" strokeWidth="1.2" />
        <line x1={SP.l} x2={SP.l} y1={SP.t} y2={y(0)} stroke="var(--fig-line)" strokeWidth="1.2" />
      </svg>
      <div className="readout">
        <div>
          <span className="muted small">gesund: Schlagvolumen</span>
          <strong>{de(a)} ml</strong>
          <span className="muted small">+{de(a2 - a)} ml bei +{step} ml Vorlast</span>
        </div>
        <div>
          <span className="muted small">insuffizient: Schlagvolumen</span>
          <strong>{de(b)} ml</strong>
          <span className="muted small">+{de(b2 - b)} ml bei +{step} ml Vorlast</span>
        </div>
      </div>
      <div className="controls">
        <Slider label="enddiastolisches Volumen" value={edv} min={50} max={200} step={1} unit="ml" onChange={setEdv} />
      </div>
      <p className="muted small">Schematische Kurven. Der Gewinn an Schlagvolumen je Volumenzuwachs nimmt zum Plateau hin ab und ist im insuffizienten Ventrikel von vornherein klein.</p>
    </Figure>
  )
}

/* ------------------------------------------------------------------ */
/* Abb. 3.2 Ventrikelcompliance                                        */
/* ------------------------------------------------------------------ */

export function SonCompliance(props: FigureProps) {
  const [p, setP] = useState(12)
  const W = 560
  const H = 330
  const PAD = { l: 56, r: 150, t: 16, b: 46 }
  const x = (v: number) => PAD.l + (v / 200) * (W - PAD.l - PAD.r)
  const y = (pr: number) => H - PAD.b - (pr / 35) * (H - PAD.t - PAD.b)
  const stiff = 2.6
  const curve = (k: number) => {
    let d = ''
    for (let v = 5; v <= 200; v += 2) {
      const pr = edpvr(v, k)
      if (pr > 35) break
      d += `${d ? 'L' : 'M'}${x(v).toFixed(1)},${y(pr).toFixed(1)}`
    }
    return d
  }
  const vN = edvAtPressure(p, 1)
  const vS = edvAtPressure(p, stiff)
  return (
    <Figure title="Enddiastolische Druck-Volumen-Beziehung" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Enddiastolischer Druck über dem Volumen bei normaler und verminderter Compliance">
        {[0, 10, 20, 30].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">{v}</text>
          </g>
        ))}
        {[0, 50, 100, 150, 200].map((v) => (
          <text key={v} x={x(v)} y={H - PAD.b + 18} textAnchor="middle" className="tick">{v}</text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" className="axis-label">enddiastolisches Volumen [ml]</text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">enddiastolischer Druck [mmHg]</text>
        <path d={curve(1)} fill="none" stroke="var(--fig-art)" strokeWidth="2.4" />
        <path d={curve(stiff)} fill="none" stroke="var(--fig-ven)" strokeWidth="2.4" />
        <line x1={PAD.l} x2={W - PAD.r} y1={y(p)} y2={y(p)} className="fig-dash" />
        {[
          [vN, 'var(--fig-art)'],
          [vS, 'var(--fig-ven)'],
        ].map(([v, c], i) => (
          <g key={i}>
            <line x1={x(v as number)} x2={x(v as number)} y1={y(p)} y2={y(0)} className="fig-dash" />
            <circle cx={x(v as number)} cy={y(p)} r="4.5" fill={c as string} />
          </g>
        ))}
        <g transform={`translate(${W - PAD.r + 14} ${PAD.t + 28})`}>
          <line x1="0" x2="22" y1="0" y2="0" stroke="var(--fig-art)" strokeWidth="2.6" />
          <text x="28" y="4" className="fig-label">normale</text>
          <text x="28" y="18" className="fig-label">Compliance</text>
        </g>
        <g transform={`translate(${W - PAD.r + 14} ${PAD.t + 80})`}>
          <line x1="0" x2="22" y1="0" y2="0" stroke="var(--fig-ven)" strokeWidth="2.6" />
          <text x="28" y="4" className="fig-label">verminderte</text>
          <text x="28" y="18" className="fig-label">Compliance</text>
          <text x="0" y="38" className="fig-note">z. B. Hypertrophie,</text>
          <text x="0" y="51" className="fig-note">Fibrose, Ischämie</text>
        </g>
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke="var(--fig-line)" strokeWidth="1.2" />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={y(0)} stroke="var(--fig-line)" strokeWidth="1.2" />
      </svg>
      <div className="readout">
        <div>
          <span className="muted small">normale Compliance</span>
          <strong>{de(vN)} ml</strong>
          <span className="muted small">Volumen bei {de(p)} mmHg</span>
        </div>
        <div>
          <span className="muted small">verminderte Compliance</span>
          <strong className="left">{de(vS)} ml</strong>
          <span className="muted small">gleicher Druck, {de(((vN - vS) / vN) * 100)} % weniger Vorlast</span>
        </div>
      </div>
      <div className="controls">
        <Slider label="enddiastolischer Druck (LVEDP)" value={p} min={2} max={30} step={1} unit="mmHg" onChange={setP} />
      </div>
    </Figure>
  )
}

/* ------------------------------------------------------------------ */
/* Abb. 4.1 Laplace                                                    */
/* ------------------------------------------------------------------ */

export function SonNachlast(props: FigureProps) {
  const [pressure, setPressure] = useState(120) // mmHg
  const [r, setR] = useState(2.5) // cm
  const [h, setH] = useState(1.0) // cm
  const kPa = (mm: number) => mm / 7.5
  const t = laplaceTension(kPa(pressure), r, h)
  const t0 = laplaceTension(kPa(120), 2.5, 1.0)
  const rel = t / t0
  const W = 560
  const H = 250
  const s = 34 // px pro cm
  const cx = 150
  const cy = 125
  return (
    <Figure title="Wandspannung des Ventrikels nach Laplace" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Schematischer Ventrikelquerschnitt mit Wanddicke und Radius sowie Balken der relativen Wandspannung">
        <circle cx={cx} cy={cy} r={(r + h) * s} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.2" />
        <circle cx={cx} cy={cy} r={r * s} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.2" />
        <line x1={cx} x2={cx + r * s} y1={cy} y2={cy} stroke="var(--fig-line)" strokeWidth="1.4" />
        <text x={cx + (r * s) / 2} y={cy - 6} textAnchor="middle" className="fig-label">r</text>
        <line x1={cx + r * s} x2={cx + (r + h) * s} y1={cy + 12} y2={cy + 12} stroke="var(--fig-line)" strokeWidth="1.4" />
        <text x={cx + (r + h / 2) * s} y={cy + 28} textAnchor="middle" className="fig-label">h</text>
        <text x={cx} y={cy + 30} textAnchor="middle" className="fig-note">P = {de(pressure)} mmHg</text>
        {/* Balken der Wandspannung */}
        <g transform="translate(330 30)">
          <text x="0" y="0" className="fig-label">Wandspannung σ = P · r / (2 · h)</text>
          <rect x="0" y="14" width="200" height="22" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1" />
          <rect x="0" y="14" width={Math.min(200, rel * 100)} height="22" fill={rel > 1.02 ? 'var(--fig-art)' : rel < 0.98 ? 'var(--fig-ven)' : 'var(--fig-line)'} opacity="0.85" />
          <line x1="100" x2="100" y1="8" y2="42" className="fig-dash" />
          <text x="100" y="56" textAnchor="middle" className="fig-note">Ausgangswert</text>
          <text x="0" y="86" className="fig-value" style={{ fill: 'var(--fig-line)' }}>{de(t, 1)} kPa ({de(rel * 100)} % des Ausgangswerts)</text>
          <text x="0" y="112" className="fig-note">Ausgangswert: 120 mmHg (16 kPa),</text>
          <text x="0" y="125" className="fig-note">r 2,5 cm, h 1,0 cm: σ = 20 kPa</text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="intraventrikulärer Druck" value={pressure} min={60} max={220} step={5} unit="mmHg" onChange={setPressure} />
        <Slider label="Kavitätsradius r" value={r} min={1.8} max={4} step={0.1} unit="cm" format={(v) => de(v, 1)} onChange={setR} />
        <Slider label="Wanddicke h" value={h} min={0.6} max={1.8} step={0.1} unit="cm" format={(v) => de(v, 1)} onChange={setH} />
      </div>
      <p className="muted small">Kugelmodell. Der reale Ventrikel ist ellipsoid; die Richtung der Abhängigkeiten bleibt gültig, die absoluten Werte nicht.</p>
    </Figure>
  )
}

/* ------------------------------------------------------------------ */
/* Abb. 5.1 Druck-Volumen-Schleife                                     */
/* ------------------------------------------------------------------ */

interface Loop { edv: number; ees: number; ea: number }
const NORMAL: Loop = { edv: 120, ees: 2.5, ea: 1.6 }

export function SonPvSchleife(props: FigureProps) {
  const [st, setSt] = useState<Loop>(NORMAL)
  const W = 560
  const H = 360
  const PAD = { l: 54, r: 16, t: 14, b: 46 }
  const x = (v: number) => PAD.l + (v / 200) * (W - PAD.l - PAD.r)
  const y = (p: number) => H - PAD.b - (p / 170) * (H - PAD.t - PAD.b)

  const outline = (l: Loop) => {
    const c = couple(l.edv, l.ees, l.ea, 75)
    const pEd = edpvr(l.edv)
    const open = Math.min(c.pes * 0.8, 80) // Aortenklappe öffnet etwa beim diastolischen Aortendruck
    const pFloor = edpvr(c.esv)
    let d = `M${x(l.edv)},${y(pEd)}L${x(l.edv)},${y(open)}`
    d += `L${x(l.edv - c.sv * 0.4)},${y(c.pes * 1.05)}L${x(c.esv)},${y(c.pes)}L${x(c.esv)},${y(pFloor)}`
    for (let v = c.esv; v <= l.edv; v += 2) d += `L${x(v)},${y(edpvr(v))}`
    return { d: d + 'Z', c, pEd, open, pFloor }
  }
  const cur = outline(st)
  const ref = outline(NORMAL)
  const espvrEnd = Math.min(200, V0 + 170 / st.ees)
  let edp = ''
  for (let v = 5; v <= 200; v += 3) {
    const pr = edpvr(v)
    if (pr > 170) break
    edp += `${edp ? 'L' : 'M'}${x(v)},${y(pr)}`
  }
  const set = (patch: Partial<Loop>) => setSt((s) => ({ ...s, ...patch }))
  const pts = [
    { n: '1', v: st.edv, p: cur.pEd, dx: 8, dy: 14 },
    { n: '2', v: st.edv, p: cur.open, dx: 8, dy: 4 },
    { n: '3', v: cur.c.esv, p: cur.c.pes, dx: -12, dy: -6 },
    { n: '4', v: cur.c.esv, p: cur.pFloor, dx: -12, dy: 14 },
  ]
  return (
    <Figure title="Druck-Volumen-Schleife des linken Ventrikels" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Druck-Volumen-Schleife mit endsystolischer und enddiastolischer Druck-Volumen-Beziehung">
        {[0, 40, 80, 120, 160].map((p) => (
          <g key={p}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(p)} y2={y(p)} className="grid" />
            <text x={PAD.l - 8} y={y(p) + 4} textAnchor="end" className="tick">{p}</text>
          </g>
        ))}
        {[0, 50, 100, 150, 200].map((v) => (
          <text key={v} x={x(v)} y={H - PAD.b + 18} textAnchor="middle" className="tick">{v}</text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" className="axis-label">Ventrikelvolumen [ml]</text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">Ventrikeldruck [mmHg]</text>

        <path d={edp} fill="none" stroke="var(--fig-ven)" strokeWidth="1.8" />
        <line x1={x(V0)} y1={y(0)} x2={x(espvrEnd)} y2={y(st.ees * (espvrEnd - V0))} stroke="var(--fig-art)" strokeWidth="1.8" strokeDasharray="6 4" />
        <line x1={x(st.edv)} y1={y(0)} x2={x(cur.c.esv)} y2={y(cur.c.pes)} className="fig-dash" />
        <path d={ref.d} fill="none" stroke="var(--fig-line)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
        <path d={cur.d} fill="var(--fig-art)" fillOpacity="0.14" stroke="var(--fig-art)" strokeWidth="2.4" />
        {pts.map((q) => (
          <g key={q.n}>
            <circle cx={x(q.v)} cy={y(q.p)} r="3.5" fill="var(--fig-line)" />
            <text x={x(q.v) + q.dx} y={y(q.p) + q.dy} className="fig-label">{q.n}</text>
          </g>
        ))}
        <text x={x(V0 + 100 / st.ees) + 8} y={y(100) + 4} className="fig-note">ESPVR (Steigung Ees)</text>
        <text x={x(150)} y={y(edpvr(150)) - 10} className="fig-note">EDPVR</text>
        <text x={x(st.edv) - 6} y={y(0) - 8} textAnchor="end" className="fig-note">Ea</text>
        <text x={x(130)} y={y(150)} className="fig-note">gestrichelt: Ausgangsschleife</text>
      </svg>
      <div className="readout">
        <div><span className="muted small">Schlagvolumen</span><strong>{de(cur.c.sv)} ml</strong><span className="muted small">normal ca. 70 ml</span></div>
        <div><span className="muted small">Auswurffraktion</span><strong className={cur.c.ef < 0.45 ? 'right' : ''}>{de(cur.c.ef * 100)} %</strong><span className="muted small">normal 0,67 ± 0,08</span></div>
        <div><span className="muted small">endsystolischer Druck</span><strong>{de(cur.c.pes)} mmHg</strong><span className="muted small">≈ systolischer Druck</span></div>
        <div><span className="muted small">HZV bei 75/min</span><strong>{de(cur.c.co, 1)} l/min</strong></div>
      </div>
      <div className="controls">
        <Slider label="Vorlast: enddiastolisches Volumen" value={st.edv} min={80} max={190} step={1} unit="ml" onChange={(v) => set({ edv: v })} />
        <Slider label="Nachlast: arterielle Elastance Ea" value={st.ea} min={0.8} max={3.4} step={0.1} unit="mmHg/ml" format={(v) => de(v, 1)} onChange={(v) => set({ ea: v })} />
        <Slider label="Kontraktilität: Ees" value={st.ees} min={0.8} max={4.5} step={0.1} unit="mmHg/ml" format={(v) => de(v, 1)} onChange={(v) => set({ ees: v })} />
        <div className="row">
          <button className="btn small secondary" onClick={() => setSt(NORMAL)}>Ausgangswerte</button>
        </div>
      </div>
      <p className="muted small">Punkte: 1 Mitralklappenschluss, 2 Aortenklappenöffnung, 3 Aortenklappenschluss, 4 Mitralklappenöffnung. Vereinfachtes Modell, Ees und Ea in mmHg/ml.</p>
    </Figure>
  )
}

/* ------------------------------------------------------------------ */
/* Abb. 6.1 Koronarfluss im Herzzyklus (schematisch)                   */
/* ------------------------------------------------------------------ */

export function SonKoronarFluss(props: FigureProps) {
  const W = 620
  const H = 400
  const PAD = { l: 50, r: 120, t: 18, b: 34 }
  const x = (t: number) => PAD.l + ((t - T0) / (T1 - T0)) * (W - PAD.l - PAD.r)
  const pTop = 24
  const pH = 150
  const pY = (p: number) => pTop + pH - (p / 130) * pH
  const fTop = 214
  const fH = 70
  const fY = (v: number, base: number) => base + fH - v * fH
  const ao: [number, number][] = [[-0.05, 80], [0, 80], [0.05, 82], [0.1, 112], [0.17, 120], [0.25, 108], [0.295, 98], [0.31, 91], [0.33, 97], [0.45, 92], [0.6, 86], [0.75, 80]]
  const lv: [number, number][] = [[-0.05, 10], [0, 10], [0.03, 42], [0.05, 82], [0.1, 114], [0.17, 122], [0.25, 110], [0.295, 98], [0.33, 42], [0.37, 8], [0.45, 4], [0.6, 6], [0.75, 10]]
  const lca: [number, number][] = [[-0.05, 0.55], [0, 0.45], [0.04, 0.12], [0.12, 0.08], [0.22, 0.14], [0.3, 0.22], [0.36, 0.65], [0.42, 0.95], [0.55, 0.8], [0.7, 0.62], [0.75, 0.55]]
  const rca: [number, number][] = [[-0.05, 0.4], [0, 0.4], [0.06, 0.55], [0.15, 0.72], [0.22, 0.62], [0.3, 0.5], [0.4, 0.6], [0.5, 0.52], [0.7, 0.42], [0.75, 0.4]]
  const sm = (pts: [number, number][], f: (v: number) => number) => smooth(pts.map(([t, v]) => [x(t), f(v)]))
  const dia0 = x(0.37)
  const dia1 = x(0.75)
  return (
    <Figure title="Koronarer Blutfluss im Herzzyklus" {...props}>
      <svg viewBox={`0 0 ${W} ${H + 20}`} className="chart" role="img" aria-label="Schematischer Verlauf von Aortendruck, Ventrikeldruck und Fluss in linker und rechter Koronararterie über einen Herzzyklus">
        <rect x={x(0)} y={pTop - 6} width={x(0.3) - x(0)} height={fTop + fH * 2 + 40 - pTop} fill="var(--fig-tissue)" opacity="0.3" />
        <text x={(x(0) + x(0.3)) / 2} y={pTop - 10} textAnchor="middle" className="fig-note">Systole</text>
        <text x={(x(0.3) + x(0.75)) / 2} y={pTop - 10} textAnchor="middle" className="fig-note">Diastole</text>
        <path d={`${sm(ao, pY)}L${x(0.75)},${pY(0)}L${x(-0.05)},${pY(0)}Z`} fill="none" />
        <path d={sm(ao, pY)} fill="none" stroke="var(--fig-art)" strokeWidth="2.4" />
        <path d={sm(lv, pY)} fill="none" stroke="var(--fig-ven)" strokeWidth="2.4" />
        <text x={W - PAD.r + 8} y={pY(112) + 4} className="fig-label" style={{ fill: 'var(--fig-art)' }}>Aorta</text>
        <text x={W - PAD.r + 8} y={pY(8)} className="fig-label" style={{ fill: 'var(--fig-ven)' }}>linker Ventrikel</text>
        <text x={dia0 + 4} y={pY(60)} className="fig-note">Perfusionsdruck =</text>
        <text x={dia0 + 4} y={pY(60) + 12} className="fig-note">Aorta − Ventrikel</text>
        <text className="axis-label" transform={`translate(14 ${pTop + pH / 2}) rotate(-90)`} textAnchor="middle">Druck [mmHg]</text>
        {[0, 60, 120].map((p) => (
          <g key={p}>
            <line x1={PAD.l} x2={W - PAD.r} y1={pY(p)} y2={pY(p)} className="grid" />
            <text x={PAD.l - 8} y={pY(p) + 4} textAnchor="end" className="tick">{p}</text>
          </g>
        ))}
        {/* Flüsse */}
        <line x1={PAD.l} x2={W - PAD.r} y1={fY(0, fTop)} y2={fY(0, fTop)} stroke="var(--fig-line)" strokeWidth="1" />
        <path d={sm(lca, (v) => fY(v, fTop))} fill="none" stroke="var(--fig-art)" strokeWidth="2.4" />
        <text x={W - PAD.r + 8} y={fY(0.5, fTop)} className="fig-label">linke Koronar-</text>
        <text x={W - PAD.r + 8} y={fY(0.5, fTop) + 13} className="fig-label">arterie</text>
        <text x={x(0.15)} y={fTop + fH + 16} textAnchor="middle" className="fig-note">Fluss in der Systole fast aufgehoben</text>
        <line x1={PAD.l} x2={W - PAD.r} y1={fY(0, fTop + fH + 30)} y2={fY(0, fTop + fH + 30)} stroke="var(--fig-line)" strokeWidth="1" />
        <path d={sm(rca, (v) => fY(v, fTop + fH + 30))} fill="none" stroke="var(--fig-ven)" strokeWidth="2.4" />
        <text x={W - PAD.r + 8} y={fY(0.5, fTop + fH + 30)} className="fig-label">rechte Koronar-</text>
        <text x={W - PAD.r + 8} y={fY(0.5, fTop + fH + 30) + 13} className="fig-label">arterie</text>
        <text x={x(0.15)} y={fY(0.72, fTop + fH + 30) - 8} textAnchor="middle" className="fig-note">auch systolischer Fluss</text>
        <line x1={x(0.3)} x2={x(0.3)} y1={pTop - 6} y2={H - 30} className="fig-dash" />
        <text x={(PAD.l + W - PAD.r) / 2} y={H + 8} textAnchor="middle" className="axis-label">Herzzyklus (schematisch, Flüsse in relativen Einheiten)</text>
        <rect x={dia0} y={pY(0)} width={0} height={0} />
        <line x1={dia1} x2={dia1} y1={pY(0)} y2={pY(0)} />
      </svg>
    </Figure>
  )
}

/* ------------------------------------------------------------------ */
/* Abb. 6.2 Diastolendauer und Herzfrequenz                            */
/* ------------------------------------------------------------------ */

export function SonDiastole(props: FigureProps) {
  const [hr, setHr] = useState(75)
  const [aoD, setAoD] = useState(70)
  const [lvedp, setLvedp] = useState(10)
  const W = 580
  const H = 300
  const PAD = { l: 52, r: 120, t: 16, b: 44 }
  const x = (v: number) => PAD.l + ((v - 40) / 140) * (W - PAD.l - PAD.r)
  const y = (s: number) => H - PAD.b - (s / 1.1) * (H - PAD.t - PAD.b)
  const path = (f: (h: number) => number) => {
    let d = ''
    for (let h = 40; h <= 180; h += 2) d += `${d ? 'L' : 'M'}${x(h).toFixed(1)},${y(f(h)).toFixed(1)}`
    return d
  }
  const sys = systoleSeconds(hr)
  const dia = diastoleSeconds(hr)
  const cpp = coronaryPerfusionPressure(aoD, lvedp)
  return (
    <Figure title="Diastolendauer und Herzfrequenz" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Dauer von Systole und Diastole pro Herzschlag in Abhängigkeit von der Herzfrequenz">
        {[0, 0.25, 0.5, 0.75, 1].map((s) => (
          <g key={s}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(s)} y2={y(s)} className="grid" />
            <text x={PAD.l - 8} y={y(s) + 4} textAnchor="end" className="tick">{de(s, 2)}</text>
          </g>
        ))}
        {[40, 60, 80, 100, 120, 140, 160, 180].map((h) => (
          <text key={h} x={x(h)} y={H - PAD.b + 18} textAnchor="middle" className="tick">{h}</text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" className="axis-label">Herzfrequenz [/min]</text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">Dauer pro Herzschlag [s]</text>
        <path d={path(diastoleSeconds)} fill="none" stroke="var(--fig-art)" strokeWidth="2.4" />
        <path d={path(systoleSeconds)} fill="none" stroke="var(--fig-ven)" strokeWidth="2.4" />
        <text x={W - PAD.r + 8} y={y(diastoleSeconds(180)) + 16} className="fig-label" style={{ fill: 'var(--fig-art)' }}>Diastole</text>
        <text x={W - PAD.r + 8} y={y(systoleSeconds(180)) - 8} className="fig-label" style={{ fill: 'var(--fig-ven)' }}>Systole</text>
        <line x1={x(hr)} x2={x(hr)} y1={y(0)} y2={PAD.t} className="fig-dash" />
        <circle cx={x(hr)} cy={y(dia)} r="4.5" fill="var(--fig-art)" />
        <circle cx={x(hr)} cy={y(sys)} r="4.5" fill="var(--fig-ven)" />
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke="var(--fig-line)" strokeWidth="1.2" />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={y(0)} stroke="var(--fig-line)" strokeWidth="1.2" />
      </svg>
      <div className="readout">
        <div><span className="muted small">Diastole je Schlag</span><strong>{de(dia, 2)} s</strong><span className="muted small">{de((dia / (60 / hr)) * 100)} % des Zyklus</span></div>
        <div><span className="muted small">Systole je Schlag</span><strong>{de(sys, 2)} s</strong></div>
        <div><span className="muted small">koronarer Perfusionsdruck (links)</span><strong className={cpp < 45 ? 'right' : ''}>{de(cpp)} mmHg</strong><span className="muted small">{de(aoD)} − {de(lvedp)} mmHg</span></div>
      </div>
      <div className="controls">
        <Slider label="Herzfrequenz" value={hr} min={40} max={180} step={1} unit="/min" onChange={setHr} />
        <Slider label="diastolischer Aortendruck" value={aoD} min={30} max={100} step={1} unit="mmHg" onChange={setAoD} />
        <Slider label="LVEDP" value={lvedp} min={2} max={30} step={1} unit="mmHg" onChange={setLvedp} />
      </div>
      <p className="muted small">Systolendauer linear genähert (0,42 s − 0,0014 s·min · Herzfrequenz). Die Näherung gilt für Frequenzen im üblichen klinischen Bereich.</p>
    </Figure>
  )
}

/* ------------------------------------------------------------------ */
/* Abb. 7.1 Myokardiale Sauerstoffbilanz                               */
/* ------------------------------------------------------------------ */

export function SonBilanz(props: FigureProps) {
  const W = 640
  const H = 330
  const supply = ['Perfusionsdruck (diast. Aortendruck − LVEDP)', 'Diastolendauer (Herzfrequenz)', 'arterieller O₂-Gehalt (Hb, SaO₂)', 'Koronarwiderstand (Stenose, Tonus)']
  const demand = ['Herzfrequenz', 'Wandspannung (Vorlast, Nachlast)', 'Kontraktilität', 'Basalstoffwechsel, elektrische Aktivität']
  const parts = [
    { l: 'Druckarbeit', v: 64, c: 'var(--fig-art)' },
    { l: 'Volumenarbeit', v: 15, c: 'var(--fig-muscle)' },
    { l: 'Basalbedarf', v: 20, c: 'var(--fig-tissue)' },
    { l: 'Elektr.', v: 1, c: 'var(--fig-cond)' },
  ]
  let acc = 0
  const bar = { x: 30, w: 580 }
  return (
    <Figure title="Sauerstoffangebot und -bedarf des Myokards" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Einflussgrößen auf Sauerstoffangebot und Sauerstoffbedarf des Myokards und Aufteilung des Bedarfs">
        <text x="150" y="20" textAnchor="middle" className="fig-label">Angebot</text>
        <text x="490" y="20" textAnchor="middle" className="fig-label">Bedarf</text>
        {supply.map((s, i) => (
          <g key={s} transform={`translate(20 ${32 + i * 38})`}>
            <rect width="260" height="30" rx="4" fill="var(--fig-fill)" stroke={i === 1 ? 'var(--fig-cond)' : 'var(--fig-ven)'} strokeWidth={i === 1 ? 2.2 : 1.4} />
            <text x="8" y="19" className="fig-note" style={{ fontSize: '11px' }}>{s}</text>
          </g>
        ))}
        {demand.map((s, i) => (
          <g key={s} transform={`translate(360 ${32 + i * 38})`}>
            <rect width="260" height="30" rx="4" fill="var(--fig-fill)" stroke={i === 0 ? 'var(--fig-cond)' : 'var(--fig-art)'} strokeWidth={i === 0 ? 2.2 : 1.4} />
            <text x="8" y="19" className="fig-note" style={{ fontSize: '11px' }}>{s}</text>
          </g>
        ))}
        <text x={W / 2} y="98" textAnchor="middle" className="fig-label">=</text>
        <text x={bar.x} y="214" className="fig-label">Aufteilung des myokardialen O₂-Bedarfs [%]</text>
        {parts.map((p) => {
          const x0 = bar.x + (acc / 100) * bar.w
          const w = (p.v / 100) * bar.w
          acc += p.v
          return (
            <g key={p.l}>
              <rect x={x0} y="224" width={w} height="34" fill={p.c} stroke="var(--fig-line)" strokeWidth="1" />
              {p.v > 5 ? (
                <text x={x0 + w / 2} y="246" textAnchor="middle" className="fig-label">{p.v} %</text>
              ) : null}
            </g>
          )
        })}
        {parts.map((p, i) => (
          <text key={p.l} x={bar.x + i * 140} y="282" className="fig-note">{p.l} ({p.v} %)</text>
        ))}
        <text x={bar.x} y="310" className="fig-note">O₂-Extraktion des Myokards schon in Ruhe 65–70 %: Mehrbedarf nur über mehr Durchblutung zu decken.</text>
      </svg>
    </Figure>
  )
}
