"use client";
import dynamic from "next/dynamic";

const FishLayer = dynamic(() => import("../../Fish/FishLayer"), { ssr: false });

const PARALLAX_SWAY = {
  DEFAULT: 12,
  MEDIUM: 6,
  LIGHT: 4,
} as const;

const lines = [
  { text: "Crafting", sway: PARALLAX_SWAY.LIGHT },
  { text: "digital worlds", sway: PARALLAX_SWAY.MEDIUM },
  { text: "that move people", sway: PARALLAX_SWAY.DEFAULT },
];

interface HeroSectionProps {
  mouseOffset: number;
  onMouseMove: (event: React.MouseEvent<HTMLDivElement>) => void;
  onMouseLeave: () => void;
  sectionRef: React.RefObject<HTMLElement | null>;
}

export default function HeroSection({
  mouseOffset,
  onMouseMove,
  onMouseLeave,
  sectionRef,
}: HeroSectionProps) {
  const scrollToLabs = () => {
    const el = document.getElementById("labs");
    if (el && window.lenis) {
      window.lenis.scrollTo(el, { offset: -80, duration: 1.2 });
    } else if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center bg-transparent px-6 pb-0 pt-24 sm:pt-28"
    >
      <FishLayer />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center">
        <p
          className="mb-6 text-[0.65rem] uppercase tracking-[0.5em] text-[#433e3e]/55 sm:text-xs"
          style={{ fontFamily: "var(--font-orbitron), system-ui, sans-serif" }}
        >
          Immersive · Interactive · Bespoke
        </p>

        <div
          className="parallax-container text-center"
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
        >
          {lines.map((line) => (
            <span
              key={line.text}
              className="parallax-line block text-[clamp(2.5rem,11vw,5.5rem)] font-black uppercase leading-[0.92] text-[#433e3e]"
              style={{
                transform: `translate3d(${mouseOffset * line.sway}px, 0, 0)`,
              }}
            >
              {line.text}
            </span>
          ))}
        </div>

        <p
          className="mx-auto mt-10 max-w-lg text-pretty text-sm leading-relaxed text-[#433e3e]/75 sm:text-base"
          style={{ fontFamily: "var(--font-rajdhani), system-ui, sans-serif" }}
        >
          We blend real-time 3D, motion, and narrative design so your brand isn&apos;t just seen — it&apos;s felt in the
          browser.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={scrollToLabs}
            className="rounded-full bg-[#433e3e] px-7 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
            style={{ fontFamily: "var(--font-orbitron), system-ui, sans-serif" }}
          >
            View capabilities
          </button>
          <a
            href="#connect"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("connect");
              if (el && window.lenis) window.lenis.scrollTo(el, { offset: -80, duration: 1.2 });
              else el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="rounded-full border border-[#433e3e]/25 px-7 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[#433e3e] transition-colors hover:border-[#433e3e]/45 hover:bg-[#433e3e]/5"
            style={{ fontFamily: "var(--font-orbitron), system-ui, sans-serif" }}
          >
            Start a project
          </a>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToLabs}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#433e3e]/50 transition-colors hover:text-[#433e3e]/80"
        aria-label="Scroll to next section"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.4em]">Scroll</span>
        <span className="flex h-12 w-px overflow-hidden bg-[#433e3e]/20">
          <span className="hero-scroll-cue h-4 w-full bg-[#433e3e]/60" />
        </span>
      </button>
    </section>
  );
}
