"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Roboto_Flex } from "next/font/google";

// Web mock of the client's HUD (ui/hud + Watermark), drawn as glass panels over the sky.
// Panel constants follow the client: PAD_X 8, PAD_TOP 7, HEADER 9, ROW 14/15.5, PILL 10/10.5 (1u = --u).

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
  keyboard: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10",
  flask: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  hourglass: "M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9",
  headphones: "M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H4zM17 15h3v5h-3z",
  box: "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",
  potion: "M9 2h6v2h-1v4.5l4.5 7A4 4 0 0 1 15 22H9a4 4 0 0 1-3.5-6.5L10 8.5V4H9z",
};

/** Tiny item glyphs standing in for Minecraft item sprites. */
const ITEM: Record<string, ReactNode> = {
  sword: <path d="M19 3h2v2l-9 9 2 2-2 2-2-2-3 3-2-2 3-3-2-2 2-2 2 2z" fill="#9ee8ff" />,
  apple: <><circle cx="12" cy="14" r="7" fill="#f7c948" /><path d="M12 7c0-2 1-3 3-4" stroke="#7a5a2b" strokeWidth="2" fill="none" /></>,
  pearl: <circle cx="12" cy="12" r="7" fill="#2fb59a" />,
  totem: <><rect x="7" y="3" width="10" height="8" rx="1" fill="#f2c94c" /><rect x="5" y="11" width="14" height="10" rx="1" fill="#d9a635" /><rect x="9" y="6" width="2" height="2" fill="#2d6a4f" /><rect x="13" y="6" width="2" height="2" fill="#2d6a4f" /></>,
  helmet: <path d="M4 14a8 8 0 0 1 16 0v4h-4v-3H8v3H4z" fill="#9a93ad" />,
  chest: <path d="M4 5l4-2h8l4 2v6h-3v10H7V11H4z" fill="#9a93ad" />,
  legs: <path d="M6 3h12v7l-2 11h-3l-1-9-1 9H8L6 10z" fill="#9a93ad" />,
  boots: <path d="M4 8h6v8h4v5H4zM14 8h6v13h-5v-5h-1z" fill="#9a93ad" />,
  pick: <><path d="M4 7c5-4 11-4 16 0l-2 1c-4-2-8-2-12 0z" fill="#9ee8ff" /><path d="M11 7h2l-1 14h-1z" fill="#8a5a2b" /></>,
  block: <><rect x="4" y="4" width="16" height="16" fill="#8b8b8b" /><rect x="7" y="7" width="4" height="4" fill="#a6a6a6" /><rect x="13" y="12" width="4" height="4" fill="#737373" /></>,
  bow: <path d="M6 3c8 2 12 8 12 18M6 3l12 18" stroke="#8a5a2b" strokeWidth="2.5" fill="none" />,
  arrow: <path d="M4 20 18 6M14 6h4v4M4 20l2-5M4 20l5-2" stroke="#d6d6d6" strokeWidth="2" fill="none" />,
  steak: <ellipse cx="12" cy="13" rx="8" ry="6" fill="#a0522d" />,
  web: <path d="M3 3l18 18M21 3 3 21M12 3v18M3 12h18" stroke="#e6e6e6" strokeWidth="1.5" fill="none" />,
};
function Item({ k, size }: { k: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {ITEM[k]}
    </svg>
  );
}

/** 8x8 pixel face, like drawHead. */
const FACE = [
  "hhhhhhhh",
  "hhhhhhhh",
  "hsssssss",
  "ssssssss",
  "swbsswbs",
  "ssssssss",
  "ssmmmmss",
  "ssssssss",
];
const FACE_C: Record<string, string> = { h: "#3b2414", s: "#c58f6b", w: "#ffffff", b: "#3d4dbd", m: "#8a4b33" };
function Head({ size }: { size: number }) {
  return (
    <svg className="hud-head-img" width={size} height={size} viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden="true">
      {FACE.flatMap((row, y) => [...row].map((c, x) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={FACE_C[c] ?? FACE_C.s} />))}
    </svg>
  );
}

function Panel({ title, icon, right, children, className = "" }: { title: string; icon?: string; right?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`hud-panel ${className}`}>
      <div className="hud-head">
        <span>{title}</span>
        {right ?? (icon && <span className="hud-head-ic"><Icon d={icon} size={12} stroke /></span>)}
      </div>
      <div className="hud-rows">{children}</div>
    </div>
  );
}

/** The client's Watermark: gradient logo + "unreal", then rank / fps / ping split by dividers. */
export function HudWatermark() {
  const t = useTick();
  const fps = 360 + ((t * 13) % 25);
  const ping = 28 + ((t * 7) % 9);
  return (
    <div className={`hud-wm ${flex.className}`} aria-hidden="true">
      <span className="hud-wm-brand"><Icon d={I.logo} size={15} /><b>unreal</b></span>
      <i className="hud-wm-div" />
      <span><Icon d={I.user} size={11} /><b>Player</b></span>
      <i className="hud-wm-div" />
      <span><Icon d={I.tv} size={11} stroke />{fps} fps</span>
      <i className="hud-wm-div" />
      <span><Icon d={I.ping} size={11} stroke />{ping}</span>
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
const COOLDOWNS = [
  { n: "Ender Pearl", i: "pearl", t: 14 },
  { n: "Golden Apple", i: "apple", t: 6 },
];

function Pill({ children, bad = false, clock = false }: { children: ReactNode; bad?: boolean; clock?: boolean }) {
  return <span className={`hud-pill${bad ? " bad" : ""}`}>{clock && <Icon d={I.clock} size={9} stroke />}{children}</span>;
}

/** Top-right cluster: Keybinds + WhereIsServer | Effects + Cooldowns. */
export function HudCluster() {
  const t = useTick();
  return (
    <div className={`hud-cluster ${flex.className}`} aria-hidden="true">
      <div className="hud-col">
        <Panel title="Keybinds" icon={I.keyboard}>
          {BINDS.map((b) => (
            <div key={b.n} className="hud-row">
              <span className="hud-name">{b.n}</span>
              <Pill>{b.k}</Pill>
            </div>
          ))}
          <div className="hud-row hud-row-cap">
            <span className="hud-name"><small>AURA</small>Range</span>
            <Pill>X</Pill>
          </div>
        </Panel>
        <div className="hud-panel hud-where">
          <span className="hud-flag" />
          <span className="hud-name">Europe<em> #3</em></span>
          <span className="hud-where-pills"><Pill>EU</Pill><Pill>{28 + ((t * 7) % 9)}ms</Pill></span>
        </div>
      </div>
      <div className="hud-col">
        <Panel title="Effects" icon={I.flask}>
          {EFFECTS.map((e) => {
            const left = Math.max(0, e.t - (t % (e.t + 1)));
            return (
              <div key={e.n} className="hud-row hud-row-tall">
                <span className="hud-name"><span className="hud-sprite" style={{ color: e.c }}><Icon d={I.potion} size={13} /></span>{e.n}</span>
                <Pill bad={e.bad} clock>{fmt(left)}</Pill>
              </div>
            );
          })}
        </Panel>
        <Panel title="Cooldowns" icon={I.hourglass}>
          {COOLDOWNS.map((c) => {
            const left = c.t - (t % (c.t + 1));
            return (
              <div key={c.n} className="hud-row hud-row-tall">
                <span className="hud-name"><Item k={c.i} size={16} />{c.n}</span>
                <Pill clock>{left}.0s</Pill>
              </div>
            );
          })}
        </Panel>
      </div>
    </div>
  );
}

/** Dotted health ring with the number inside; absorption continues the arc in gold. */
function Ring({ hp, absorb, max }: { hp: number; absorb: number; max: number }) {
  const total = Math.max(max, hp + absorb);
  const r = 18;
  const c = 2 * Math.PI * r;
  const h = (hp / total) * c;
  const g = (absorb / total) * c;
  return (
    <div className="hud-ring">
      <svg viewBox="0 0 44 44" width="100%" height="100%" aria-hidden="true">
        <circle cx="22" cy="22" r={r} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1.8" />
        <circle cx="22" cy="22" r={r} fill="none" stroke="var(--hud-accent)" strokeWidth="1.8" strokeDasharray={`${h} ${c}`} transform="rotate(-90 22 22)" strokeLinecap="round" style={{ transition: "stroke-dasharray .5s ease" }} />
        <circle cx="22" cy="22" r={r} fill="none" stroke="#ffc42e" strokeWidth="1.8" strokeDasharray={`0 ${h} ${g} ${c}`} transform="rotate(-90 22 22)" strokeLinecap="round" style={{ transition: "stroke-dasharray .5s ease" }} />
      </svg>
      <b>{Math.round(hp + absorb)}</b>
    </div>
  );
}

const INV = ["sword", "pick", "apple", "", "pearl", "block", "", "bow", "arrow", "steak", "", "web", "totem", "", "block", "", "", "pearl", "", "block", "", "apple", "", "", "steak", "", ""];
const COUNTS: Record<number, number> = { 2: 12, 4: 16, 5: 64, 8: 48, 9: 32, 11: 8, 14: 64, 17: 4, 19: 23, 21: 3, 24: 9 };

/** Column next to the menu: TargetHud card, Staff List, Inventory. */
export function HudSide() {
  const t = useTick();
  const hp = 10 + Math.abs(((t * 2) % 20) - 10);
  return (
    <div className={`hud-side ${flex.className}`} aria-hidden="true">
      <div className="hud-panel hud-target">
        <Head size={56} />
        <div className="hud-target-text">
          <small>MODERATOR</small>
          <b>steve_pvp</b>
          <span className="hud-target-items">
            {["sword", "totem", "helmet", "chest", "legs", "boots"].map((k) => <Item key={k} k={k} size={14} />)}
          </span>
        </div>
        <Ring hp={hp} absorb={4} max={20} />
      </div>

      <Panel title="Staff List" icon={I.headphones}>
        <div className="hud-row hud-row-tall"><span className="hud-name">Moderator_01</span><Pill>MOD</Pill></div>
        <div className="hud-row hud-row-tall"><span className="hud-name">Helper_Kate</span><Pill>HELPER</Pill></div>
        <div className="hud-row hud-row-tall"><span className="hud-name">Admin</span><Pill bad>VANISH</Pill></div>
      </Panel>

      <Panel title="Inventory" right={<span className="hud-free">{INV.filter((x) => !x).length} free</span>}>
        <div className="hud-inv">
          {INV.map((k, i) => (
            <span key={i} className="hud-cell">
              {k && <Item k={k} size={20} />}
              {COUNTS[i] && <i>{COUNTS[i]}</i>}
            </span>
          ))}
        </div>
      </Panel>
    </div>
  );
}
