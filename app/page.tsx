import Link from "next/link";
import { Dancing_Script } from "next/font/google";
import { HudCluster, HudSide, HudWatermark } from "@/components/HudShowcase";
import ClickGui from "@/components/clickgui/ClickGui";
import { getCurrentUser } from "@/lib/auth";

const script = Dancing_Script({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });

// Realistic clouds: blurred shapes warped by fractal noise (SVG turbulence + displacement).
function Cloud({ id, seed, className }: { id: string; seed: number; className: string }) {
  return (
    <div className={`sky-cloud ${className}`} aria-hidden="true">
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id={`${id}-back`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed={seed} />
          <feDisplacementMap in="SourceGraphic" scale="170" />
        </filter>
        <filter id={`${id}-mid`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed={seed} />
          <feDisplacementMap in="SourceGraphic" scale="150" />
        </filter>
        <filter id={`${id}-front`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed={seed} />
          <feDisplacementMap in="SourceGraphic" scale="100" />
        </filter>
      </svg>
      <div className="sky-cloud-layer sky-cloud-back" style={{ filter: `url(#${id}-back)` }} />
      <div className="sky-cloud-layer sky-cloud-mid" style={{ filter: `url(#${id}-mid)` }} />
      <div className="sky-cloud-layer sky-cloud-front" style={{ filter: `url(#${id}-front)` }} />
    </div>
  );
}

export default async function Home() {
  const user = await getCurrentUser();
  return (
    <section className="home-sky" aria-labelledby="home-title">
      <Cloud id="cloud-a" seed={7} className="sky-cloud-a" />
      <Cloud id="cloud-b" seed={23} className="sky-cloud-b" />
      <Cloud id="cloud-c" seed={41} className="sky-cloud-c" />
      <div className="home-wrap">
        <div className="home-top">
          <div className="home-copy">
            <HudWatermark />
            <h1 id="home-title">
              <span className="sky-line">Starts but</span>
              <span className="sky-line">doesn&apos;t <em className={script.className}>ends.</em></span>
            </h1>
            <div className="home-sky-actions">
              <Link href="/purchase" className="sky-btn sky-btn-solid">Купить клиент</Link>
              <a href="#menu" className="sky-btn sky-btn-glass">Смотреть меню</a>
            </div>
          </div>
          <HudCluster />
        </div>
        <div className="home-bottom">
          <div id="menu" className="home-gui">
            <ClickGui username={user?.name ?? "Player"} />
          </div>
          <HudSide />
        </div>
      </div>
    </section>
  );
}
