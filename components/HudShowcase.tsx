"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Roboto_Flex } from "next/font/google";

// Web mock of the client's panel HUD (ui/hud): watermark stats, KeyBinds, Effects,
// Position, TargetHud and StaffList, drawn as glass panels over the sky.

const flex = Roboto_Flex({ subsets: ["latin"], axes: ["wdth"], display: "swap" });

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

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
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  keyboard: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10",
  flask: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  pin: "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  potion: "M9 2h6v2h-1v4.5l4.5 7A4 4 0 0 1 15 22H9a4 4 0 0 1-3.5-6.5L10 8.5V4H9z",
  target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3",
  headphones: "M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H4zM17 15h3v5h-3z",
  heart: "M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
};

function Panel({ title, icon, children, className = "" }: { title: string; icon?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`hud-panel ${className}`}>
      <div className="hud-head">
        <span>{title}</span>
        {icon && <span className="hud-head-ic"><Icon d={icon} size={13} stroke /></span>}
      </div>
      <div className="hud-rows">{children}</div>
    </div>
  );
}

function Spark({ seed, t }: { seed: number; t: number }) {
  const pts = Array.from({ length: 12 }, (_, i) => {
    const v = Math.sin((i + t) * 0.9 + seed) * 0.5 + Math.sin((i + t) * 2.3 + seed * 2) * 0.3;
    return `${i * 4},${8 - v * 5}`;
  }).join(" ");
  return (
    <svg className="hud-spark" width="44" height="16" viewBox="0 0 44 16" aria-hidden="true">
      <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

/** Watermark-style stats strip shown above the heading. */
export function HudStats() {
  const t = useTick();
  const fps = 360 + ((t * 13) % 25);
  const ping = 28 + ((t * 7) % 9);
  return (
    <div className={`hud-stats ${flex.className}`} aria-hidden="true">
      <span className="hud-stats-logo"><Icon d={I.logo} size={14} /></span>
      <div className="hud-stat"><small><Icon d={I.user} size={9} /> USER</small><b>player</b></div>
      <div className="hud-stat"><small><Icon d={I.ping} size={9} stroke /> PING</small><b>{ping}<em>ms</em></b></div>
      <Spark seed={1} t={t} />
      <div className="hud-stat"><small><Icon d={I.tv} size={9} stroke /> FPS</small><b>{fps}</b></div>
      <Spark seed={4} t={t} />
      <div className="hud-stat"><small><Icon d={I.server} size={9} stroke /> SERVER</small><b>Single Player</b></div>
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

/** Compact cluster in the top-right corner: Keybinds + Position, Effects. */
export function HudCluster() {
  const t = useTick();
  const z = 1403 + (t % 40);
  return (
    <div className={`hud-cluster ${flex.className}`} aria-hidden="true">
      <div className="hud-col">
        <Panel title="Keybinds" icon={I.keyboard}>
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
        <div className="hud-coords">
          <span className="hud-coords-ic"><Icon d={I.pin} size={11} stroke /></span>
          <span><i>X</i>-418</span><span><i>Y</i>64</span><span><i>Z</i>{z}</span>
        </div>
      </div>
      <div className="hud-col">
        <Panel title="Effects" icon={I.flask}>
          {EFFECTS.map((e) => {
            const left = Math.max(0, e.t - (t % (e.t + 1)));
            return (
              <div key={e.n} className="hud-row hud-row-tall">
                <span className="hud-name"><span className="hud-sprite" style={{ color: e.c }}><Icon d={I.potion} size={13} /></span>{e.n}</span>
                <span className={`hud-pill${e.bad ? " bad" : ""}`}><Icon d={I.clock} size={9} stroke />{fmt(left)}</span>
              </div>
            );
          })}
        </Panel>
        <div className="hud-hint"><span>MOVE · SETTING</span><span>LMB · RMB</span></div>
      </div>
    </div>
  );
}

/** Column next to the menu: TargetHud + StaffList. */
export function HudSide() {
  const t = useTick();
  const hp = 12 + Math.abs(((t * 3) % 16) - 8);
  return (
    <div className={`hud-side ${flex.className}`} aria-hidden="true">
      <Panel title="Target" icon={I.target}>
        <div className="hud-target">
          <span className="hud-face hud-face-lg" />
          <div className="hud-target-info">
            <b>steve_pvp</b>
            <span>{hp.toFixed(1)} HP · 3.1m</span>
            <div className="hud-bar"><i style={{ width: `${(hp / 20) * 100}%` }} /></div>
          </div>
        </div>
        <div className="hud-row">
          <span className="hud-name"><span className="hud-sprite hud-red"><Icon d={I.heart} size={11} /></span>Absorption</span>
          <span className="hud-pill">4.0</span>
        </div>
        <div className="hud-row">
          <span className="hud-name"><span className="hud-sprite"><Icon d={I.shield} size={11} /></span>Armor</span>
          <span className="hud-pill">Netherite</span>
        </div>
      </Panel>
      <Panel title="Staff" icon={I.headphones}>
        <div className="hud-row"><span className="hud-name"><span className="hud-dot on" />Moderator_01</span><span className="hud-pill">online</span></div>
        <div className="hud-row"><span className="hud-name"><span className="hud-dot vanish" />Helper_Kate</span><span className="hud-pill">vanish</span></div>
        <div className="hud-row"><span className="hud-name"><span className="hud-dot" />Admin</span><span className="hud-pill">offline</span></div>
      </Panel>
    </div>
  );
}
