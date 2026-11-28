"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Roboto_Flex } from "next/font/google";

// Web mock of the client's panel HUD (ui/hud, "Transparent" background):
// Watermark, KeyBinds, Effects and Position. Sizes follow the client's
// constants (PAD_X 8, PAD_TOP 7, HEADER 9, ROW 14/15.5, PILL 10/10.5) at 1u = 2px.

const flex = Roboto_Flex({ subsets: ["latin"], axes: ["wdth"], display: "swap" });

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function useTick(ms = 1000) {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((n) => n + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return t;
}

function Icon({ d, size = 12, stroke = false }: { d: string; size?: number; stroke?: boolean }) {
  return stroke ? (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  ) : (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const I = {
  logo: "M3 17 9 6l4 7 3-5 5 9h-4l-1-2-3 5-4-7-2 4z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 8c0-3.3 3.6-6 8-6s8 2.7 8 6v1H4z",
  tv: "M3 6h18v11H3zM8 20h8M12 17v3",
  ping: "M4 18v-3M9 18v-6M14 18V9M19 18V5",
  keyboard: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10",
  flask: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  pin: "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  potion: "M9 2h6v2h-1v4.5l4.5 7A4 4 0 0 1 15 22H9a4 4 0 0 1-3.5-6.5L10 8.5V4H9z",
};

function Panel({ title, icon, children, className = "" }: { title: string; icon?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`hud-panel ${className}`}>
      <div className="hud-head">
        <span>{title}</span>
        {icon && <span className="hud-head-ic"><Icon d={icon} size={14} stroke /></span>}
      </div>
      <div className="hud-rows">{children}</div>
    </div>
  );
}

const BINDS = [
  { n: "Aura", k: "R" },
  { n: "Velocity", k: "V" },
  { n: "Elytra Helper", k: "G" },
  { n: "ESP", k: "J" },
];
const EFFECTS = [
  { n: "Speed II", c: "#7cc6ff", t: 94, bad: false },
  { n: "Regeneration", c: "#ff6fa8", t: 50, bad: false },
  { n: "Fire Resistance", c: "#ff8a3d", t: 214, bad: false },
  { n: "Poison", c: "#6fbf3c", t: 21, bad: true },
];

export default function HudShowcase() {
  const t = useTick();
  const fps = 360 + ((t * 13) % 25);
  const ping = 28 + ((t * 7) % 9);
  const bps = (4.1 + ((t * 7) % 6) / 10).toFixed(2);
  const z = 1403 + (t % 40);

  return (
    <div className={`hud-stage ${flex.className}`} aria-hidden="true">
      {/* Watermark: gradient logo + name, then rank / fps / ping split by dividers */}
      <div className="hud-wm">
        <span className="hud-wm-brand"><Icon d={I.logo} size={15} /><b>unreal</b></span>
        <i className="hud-wm-div" />
        <span><Icon d={I.user} size={12} /><b>Player</b></span>
        <i className="hud-wm-div" />
        <span><Icon d={I.tv} size={12} stroke />{fps} fps</span>
        <i className="hud-wm-div" />
        <span><Icon d={I.ping} size={12} stroke />{ping}</span>
      </div>

      <Panel title="Keybinds" icon={I.keyboard} className="hud-binds">
        {BINDS.map((b) => (
          <div key={b.n} className="hud-row">
            <span className="hud-name">{b.n}</span>
            <span className="hud-pill">{b.k}</span>
          </div>
        ))}
        <div className="hud-row hud-row-cap">
          <span className="hud-name"><small>AURA</small>Range</span>
          <span className="hud-pill">X</span>
        </div>
      </Panel>

      <Panel title="Effects" icon={I.flask} className="hud-effects">
        {EFFECTS.map((e) => {
          const left = Math.max(0, e.t - (t % (e.t + 1)));
          return (
            <div key={e.n} className="hud-row hud-row-tall">
              <span className="hud-name"><span className="hud-sprite" style={{ color: e.c }}><Icon d={I.potion} size={15} /></span>{e.n}</span>
              <span className={`hud-pill${e.bad ? " bad" : ""}`}><Icon d={I.clock} size={10} stroke />{fmt(left)}</span>
            </div>
          );
        })}
      </Panel>

      <Panel title="Position" icon={I.pin} className="hud-pos">
        <div className="hud-row hud-row-tall"><span className="hud-name">XYZ</span><span className="hud-pill hud-pill-val">-418, 64, {z}</span></div>
        <div className="hud-row hud-row-tall"><span className="hud-name">Nether</span><span className="hud-pill hud-pill-val">-52, {Math.round(z / 8)}</span></div>
        <div className="hud-row hud-row-tall"><span className="hud-name">BPS</span><span className="hud-pill hud-pill-val">{bps}</span></div>
      </Panel>
    </div>
  );
}
