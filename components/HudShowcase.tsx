"use client";

import { useEffect, useState, type ReactNode } from "react";

// Web mock of the client's classic HUD (ui/hud, Ocean preset):
// HudList.drawClassicHeader + panelFill, KeyBinds/Effects/Nearby rows,
// the watermark island and the inline Player/World elements.

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

function useTick(ms = 1000) {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((n) => n + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return t;
}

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
  file: "M6 2h9l5 5v15H6zM14 3v5h5",
  cloud: "M7 18a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 8a5 5 0 0 1-1 10z",
  heart: "M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z",
  keyboard: "M2 6h20v12H2zm3 3v2h2V9zm4 0v2h2V9zm4 0v2h2V9zm4 0v2h2V9zM6 13v2h12v-2z",
  alert: "M10.5 3h3l-.5 12h-2zm0 15h3v3h-3z",
  toggle: "M7 7h10a5 5 0 0 1 0 10H7A5 5 0 0 1 7 7zm10 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  sword: "M19 3h2v2l-9 9 2 2-2 2-2-2-3 3-2-2 3-3-2-2 2-2 2 2z",
  run: "M13 4a2 2 0 1 1 4 0 2 2 0 0 1-4 0zM9 8l4-1 3 3 3 1-1 2-4-1-1 3 3 3v5h-2v-4l-3-2-2 4H6l3-6z",
  eye: "M12 5c5 0 9 4 10 7-1 3-5 7-10 7S3 15 2 12c1-3 5-7 10-7zm0 3.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z",
  potion: "M9 2h6v2h-1v4.5l4.5 7A4 4 0 0 1 15 22H9a4 4 0 0 1-3.5-6.5L10 8.5V4H9z",
};

/** HudList classic: centered header pill over one rounded body. */
function Panel({ icon, title, children, className = "" }: { icon: string; title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`hud-panel ${className}`}>
      <div className="hud-head">
        <span className="hud-badge"><Icon d={icon} size={13} /></span>
        <span>{title}</span>
      </div>
      <div className="hud-body">{children}</div>
    </div>
  );
}

const BINDS = [
  { n: "Aura", k: "R", ic: I.sword, on: true },
  { n: "Velocity", k: "V", ic: I.run, on: true },
  { n: "Hitboxes", k: "H", ic: I.sword, on: true },
  { n: "Elytra Helper", k: "G", ic: I.run, on: false },
  { n: "ESP", k: "J", ic: I.eye, on: true },
];
const EFFECTS = [
  { n: "Speed", lvl: "II", c: "#7cc6ff", t: 94 },
  { n: "Absorption", lvl: "IV", c: "#f7c948", t: 34 },
  { n: "Fire Resistance", lvl: "", c: "#ff8a3d", t: 214 },
  { n: "Resistance", lvl: "", c: "#b8c2d6", t: 180 },
];
const NOTES = ["Module <<Hitboxes>> enabled", "Module <<Aura>> enabled", "Module <<ESP>> disabled"];

export default function HudShowcase() {
  const t = useTick();
  const fps = 360 + ((t * 13) % 25);
  const bps = (4.1 + ((t * 7) % 6) / 10).toFixed(2);
  const note = Math.floor(t / 3) % NOTES.length;

  return (
    <div className="hud-stage" aria-hidden="true">
      {/* Watermark island: logo, player, fps, server */}
      <div className="hud-island">
        <span className="hud-ink"><Icon d={I.logo} size={15} /></span>
        <span><Icon d={I.user} size={11} /> player</span>
        <span><Icon d={I.file} size={11} /> {fps}</span>
        <span><Icon d={I.cloud} size={11} /> Single Player</span>
      </div>

      {/* Inline Player / World elements: value + dim label, no background */}
      <div className="hud-inline hud-inline-a">
        <span><b>{fps}</b> FPS</span>
        <span><b>{bps}</b> BPS</span>
      </div>
      <div className="hud-inline hud-inline-b">
        <span><b>-418 64 1403</b> XYZ</span>
        <span><b>20</b> TPS</span>
      </div>

      <Panel icon={I.keyboard} title="Hotkeys" className="hud-binds">
        {BINDS.map((b) => (
          <div key={b.n} className={`hud-row${b.on ? "" : " off"}`}>
            <span className="hud-rbadge"><Icon d={b.ic} size={9} /></span>
            <span className="hud-name">{b.n}</span>
            <span className="hud-bind">{b.k}</span>
          </div>
        ))}
      </Panel>

      <Panel icon={I.heart} title="Effects" className="hud-effects">
        {EFFECTS.map((e) => {
          const left = Math.max(0, e.t - (t % (e.t + 1)));
          return (
            <div key={e.n} className="hud-row">
              <span className="hud-sprite" style={{ color: e.c }}><Icon d={I.potion} size={14} /></span>
              <span className="hud-name">{e.n}{e.lvl && <em> {e.lvl}</em>}</span>
              <span className="hud-timer">{fmt(left)}</span>
            </div>
          );
        })}
      </Panel>

      <Panel icon={I.alert} title="Nearby" className="hud-nearby">
        <div className="hud-row">
          <span className="hud-face" />
          <span className="hud-name">steve_pvp</span>
          <span className="hud-bind">18m</span>
        </div>
        <div className="hud-row">
          <span className="hud-face hud-face-b" />
          <span className="hud-name">alex2009</span>
          <span className="hud-bind">7m</span>
        </div>
      </Panel>

      <div className="hud-toast" key={note}>
        <span className="hud-ink"><Icon d={I.toggle} size={13} /></span>
        {NOTES[note]}
      </div>
    </div>
  );
}
