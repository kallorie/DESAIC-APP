import { useState } from "react";
import Figure, { type FigureProps } from "../../components/Figure";
import Slider from "../Slider";
import { de } from "../physio/lib/scale";
import { strokeDecision } from "./models/neurointensiv";

/**
 * Akuter ischämischer Schlaganfall: Zeitfenster für systemische Lyse und
 * mechanische Thrombektomie sowie Blutdruckgrenzen. Vereinfachte
 * Entscheidungshilfe, die Indikation stellt das Stroke-Team.
 */

const W = 720;
const x = (h: number) => 30 + (Math.min(h, 24) / 24) * (W - 60);

export default function NiStroke(props: FigureProps) {
  const [hours, setHours] = useState(3);
  const [sbp, setSbp] = useState(190);
  const [dbp, setDbp] = useState(100);
  const [lvo, setLvo] = useState(true);
  const [mismatch, setMismatch] = useState(false);
  const [anticoag, setAnticoag] = useState(false);
  const [bleed, setBleed] = useState(false);
  const d = strokeDecision({ hours, sbp, dbp, lvo, mismatch, anticoag, bleed });
  const color = (v: string) =>
    v === "ja"
      ? "var(--brand)"
      : v === "nein"
        ? "var(--bad)"
        : "var(--fig-cond)";
  const chips: [string, boolean, (b: boolean) => void][] = [
    ["Großgefäßverschluss", lvo, setLvo],
    ["Mismatch in der Bildgebung", mismatch, setMismatch],
    ["wirksame Antikoagulation", anticoag, setAnticoag],
    ["Blutung im CT", bleed, setBleed],
  ];
  return (
    <Figure
      title="Schlaganfall: Zeitfenster der Rekanalisation"
      interactive
      {...props}
    >
      <div className="chips row">
        {chips.map(([label, on, set]) => (
          <button
            key={label}
            type="button"
            className={`chip ${on ? "on" : ""}`}
            onClick={() => set(!on)}
          >
            {label}
          </button>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} 250`}
        className="chart"
        role="img"
        aria-label={`${de(hours, 1)} h: Lyse ${d.lysis}, Thrombektomie ${d.mt}`}
      >
        <text x={30} y={22} className="fig-note">
          Lyse (Alteplase oder Tenecteplase)
        </text>
        <rect
          x={x(0)}
          y={28}
          width={x(4.5) - x(0)}
          height={18}
          rx={4}
          fill="var(--brand)"
          opacity={0.75}
        />
        <rect
          x={x(4.5)}
          y={28}
          width={x(9) - x(4.5)}
          height={18}
          rx={4}
          fill="var(--brand)"
          opacity={0.25}
        />
        <text
          x={x(4.5) + 6}
          y={41}
          className="fig-note"
          style={{ fontSize: 10.5 }}
        >
          nur mit Mismatch
        </text>
        <text x={30} y={70} className="fig-note">
          Thrombektomie bei Großgefäßverschluss
        </text>
        <rect
          x={x(0)}
          y={76}
          width={x(6) - x(0)}
          height={18}
          rx={4}
          fill="var(--fig-ven)"
          opacity={0.75}
        />
        <rect
          x={x(6)}
          y={76}
          width={x(24) - x(6)}
          height={18}
          rx={4}
          fill="var(--fig-ven)"
          opacity={0.25}
        />
        <text
          x={x(6) + 6}
          y={89}
          className="fig-note"
          style={{ fontSize: 10.5 }}
        >
          6–24 h mit Mismatch
        </text>
        {[0, 4.5, 6, 9, 12, 24].map((t) => (
          <text
            key={t}
            x={x(t)}
            y={112}
            textAnchor="middle"
            className="fig-note"
          >
            {de(t, t % 1 ? 1 : 0)} h
          </text>
        ))}
        {[24, 72].map((y0) => (
          <line
            key={y0}
            x1={x(hours)}
            x2={x(hours)}
            y1={y0}
            y2={y0 + 26}
            stroke="var(--text)"
            strokeWidth={2.5}
          />
        ))}
        <g transform="translate(30 140)">
          <text x={0} y={0} className="fig-note">
            Lyse
          </text>
          <text
            x={0}
            y={22}
            className="fig-value"
            style={{ fontSize: 17, fill: color(d.lysis) }}
          >
            {d.lysis}
          </text>
          <text x={0} y={42} className="fig-note">
            {d.lysisWhy}
          </text>
          <text x={340} y={0} className="fig-note">
            Thrombektomie
          </text>
          <text
            x={340}
            y={22}
            className="fig-value"
            style={{ fontSize: 17, fill: color(d.mt) }}
          >
            {d.mt}
          </text>
          <text x={340} y={42} className="fig-note">
            {d.mtWhy}
          </text>
          <text x={0} y={80} className="fig-label">
            Blutdruck: {d.bpTarget}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider
          label="Zeit seit Symptombeginn"
          min={0.5}
          max={24}
          step={0.5}
          value={hours}
          onChange={setHours}
          format={(v) => `${de(v, 1)} h`}
        />
        <Slider
          label="Blutdruck systolisch"
          min={110}
          max={240}
          step={5}
          value={sbp}
          onChange={setSbp}
          format={(v) => `${v} mmHg`}
        />
        <Slider
          label="Blutdruck diastolisch"
          min={60}
          max={140}
          step={5}
          value={dbp}
          onChange={setDbp}
          format={(v) => `${v} mmHg`}
        />
        <p className="muted small">
          „Time is brain“: Die Thrombektomie wird für Zugänge oder Monitoring
          nicht verzögert. Bei unbekanntem Beginn zählt der Zeitpunkt, zu dem
          der Patient zuletzt gesund gesehen wurde. Vereinfachte Darstellung
          ohne alle Kontraindikationen.
        </p>
      </div>
    </Figure>
  );
}
