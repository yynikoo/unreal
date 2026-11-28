"use client";

import { useEffect, useState, type ReactNode } from "react";

// Web mock of the client's in-game HUD elements (ui/hud): DynamicIsland, KeyBinds,
// Effects, Nearby, notifications and the inline Player/World stats.

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

function useTick(ms = 1000) {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((n) => n + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return t;
}

const Dot = ({ c }: { c: string }) => <span className="hud-dot" style={{ background: c }} aria-hidden="true" />;

function Icon({ d, size = 12 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const I = {
  logo: "M3 17 9 6l4 7 3-5 5 9h-4l-1-2-3 5-4-7-2 4z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 8c0-3.3 3.6-6 8-6s8 2.7 8 6v1H4z",
  fps: "M6 2h9l5 5v15H6zM14 3v5h5",
  cloud: "M7 18a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 8a5 5 0 0 1-1 10z",
  heart: "M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z",
  key: "M3 7h18v10H3zM6 10h2v2H6zm4 0h2v2h-2zm4 0h2v2h-2zM7 14h10v1H7z",
  alert: "M11 3h2v12h-2zm0 15h2v3h-2z",
  toggle: "M7 7h10a5 5 0 0 1 0 10H7A5 5 0 0 1 7 7zm10 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  pin: "M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
  note: "M9 3v11.5A3.5 3.5 0 1 0 11 18V8h8V3z",
};

function Panel({ icon, title, children, className = "" }: { icon: string; title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`hud-panel ${className}`}>
      <div className="hud-head">
        <span className="hud-accent"><Icon d={icon} /></span>
        {title}
      </div>
      <div className="hud-rows">{children}</div>
    </div>
  );
}

const EFFECTS = [
  { n: "Speed", lvl: "2", c: "#7cc6ff", t: 94 },
  { n: "Absorption", lvl: "4", c: "#f7c948", t: 34 },
  { n: "Fire Resistance", lvl: "", c: "#ff8a3d", t: 214 },
  { n: "Resistance", lvl: "", c: "#b8c2d6", t: 180 },
];
const BINDS = [
  { n: "Aura", k: "R", on: true },
  { n: "Velocity", k: "V", on: true },
  { n: "Elytra Helper", k: "G", on: false },
  { n: "Hitboxes", k: "H", on: true },
];
const NOTES = ["Module <<Hitboxes>> enabled", "Module <<Aura>> enabled", "Config <<pvp>> loaded"];

export default function HudShowcase() {
  const t = useTick();
  const ping = 28 + ((t * 7) % 9);
  const fps = 360 + ((t * 13) % 25);
  const song = 92 + (t % 120);

  return (
    <div className="hud-stage" aria-hidden="true">
      {/* DynamicIsland: music status */}
      <div className="hud-island">
        <span className="hud-island-art"><Icon d={I.note} size={14} /></span>
        <div className="hud-island-text">
          <b>Night Drive</b>
          <span>Unreal Radio</span>
        </div>
        <div className="hud-island-bar"><i style={{ width: `${(song / 212) * 100}%` }} /></div>
        <span className="hud-island-time">{fmt(song)}</span>
      </div>

      <div className="hud-pillbar">
        <span className="hud-accent"><Icon d={I.logo} size={14} /></span>
        <span><Icon d={I.user} size={11} /> player</span>
        <span><Icon d={I.fps} size={11} /> {fps}</span>
        <span><Icon d={I.cloud} size={11} /> {ping}ms</span>
      </div>

      <Panel icon={I.key} title="Hotkeys" className="hud-binds">
        {BINDS.map((b) => (
          <div key={b.n} className={`hud-row${b.on ? "" : " off"}`}>
            <span className="hud-pill"><span className="hud-check"><Icon d={I.toggle} size={10} /></span>{b.n}</span>
            <span className="hud-pill hud-key">{b.k}</span>
          </div>
        ))}
      </Panel>

      <Panel icon={I.heart} title="Effects" className="hud-effects">
        {EFFECTS.map((e) => {
          const left = Math.max(0, e.t - (t % (e.t + 1)));
          return (
            <div key={e.n} className="hud-row">
              <span className="hud-pill"><Dot c={e.c} />{e.n}{e.lvl && <em>{e.lvl}</em>}</span>
              <span className="hud-pill hud-key">{fmt(left)}</span>
            </div>
          );
        })}
      </Panel>

      <Panel icon={I.alert} title="Nearby" className="hud-nearby">
        <div className="hud-row">
          <span className="hud-pill"><span className="hud-face" />steve_pvp</span>
          <span className="hud-pill hud-key">18</span>
        </div>
        <div className="hud-row">
          <span className="hud-pill"><span className="hud-face hud-face-b" />alex2009</span>
          <span className="hud-pill hud-key">7</span>
        </div>
      </Panel>

      <div className="hud-coords">
        <span className="hud-accent"><Icon d={I.pin} size={11} /></span>
        <span><i>X</i>-418</span><span><i>Y</i>64</span><span><i>Z</i>1403</span>
      </div>

      <div className="hud-toast" key={t % 9 < 3 ? 0 : t % 9 < 6 ? 1 : 2}>
        <span className="hud-accent"><Icon d={I.toggle} size={12} /></span>
        {NOTES[t % 9 < 3 ? 0 : t % 9 < 6 ? 1 : 2]}
      </div>
    </div>
  );
}
