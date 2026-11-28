import { Dancing_Script } from "next/font/google";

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

export default function Home() {
  return (
    <section className="home-sky" aria-labelledby="home-title">
      <div className="home-sky-hero">
        <Cloud id="cloud-a" seed={7} className="sky-cloud-a" />
        <Cloud id="cloud-b" seed={23} className="sky-cloud-b" />
        <h1 id="home-title" className={script.className}>Starts but<br />doesn&apos;t ends.</h1>
      </div>
    </section>
  );
}
