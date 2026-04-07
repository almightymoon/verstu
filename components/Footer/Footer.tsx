"use client";

import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="connect"
      className="relative w-full scroll-mt-20 overflow-hidden border-t border-[#433e3e]/10 bg-[#0c0b0b] text-[#f4f1ea] sm:scroll-mt-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,140,255,0.12),transparent)]" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-20 sm:px-10 sm:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-[0.65rem] uppercase tracking-[0.4em] text-[#f4f1ea]/45">
              Start a project
            </p>
            <h2
              className="max-w-xl text-balance text-4xl font-semibold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl"
              style={{ fontFamily: "var(--font-orbitron), system-ui, sans-serif" }}
            >
              Let&apos;s shape something unforgettable.
            </h2>
          </div>
          <Link
            href="mailto:hello@versutu.studio"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#f4f1ea]/25 bg-[#f4f1ea]/5 px-6 py-3 text-sm font-medium uppercase tracking-[0.2em] text-[#f4f1ea] transition-colors hover:border-[#f4f1ea]/50 hover:bg-[#f4f1ea]/10"
          >
            hello@versutu.studio
            <span className="text-lg transition-transform group-hover:translate-x-0.5" aria-hidden>
              →
            </span>
          </Link>
        </div>

        <div className="grid gap-10 border-t border-[#f4f1ea]/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="mb-3 text-[0.65rem] uppercase tracking-[0.35em] text-[#f4f1ea]/40">Studio</p>
            <p className="text-sm leading-relaxed text-[#f4f1ea]/70" style={{ fontFamily: "var(--font-rajdhani), system-ui, sans-serif" }}>
              Immersive web, real-time 3D, and narrative-led interfaces — built for brands that want to be felt, not
              just seen.
            </p>
          </div>
          <div>
            <p className="mb-3 text-[0.65rem] uppercase tracking-[0.35em] text-[#f4f1ea]/40">Capabilities</p>
            <ul className="space-y-2 text-sm text-[#f4f1ea]/70">
              {["WebGL & Three.js", "Creative development", "3D storytelling", "Design systems"].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-[0.65rem] uppercase tracking-[0.35em] text-[#f4f1ea]/40">Navigate</p>
            <ul className="space-y-2 text-sm">
              {[
                ["Work", "#work"],
                ["Story", "#story"],
                ["Labs", "#labs"],
                ["Insights", "#insights"],
                ["Motion", "#motion"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-[#f4f1ea]/70 transition-colors hover:text-[#f4f1ea]"
                    onClick={(e) => {
                      e.preventDefault();
                      const id = href.slice(1);
                      const el = document.getElementById(id);
                      if (el && window.lenis) {
                        window.lenis.scrollTo(el, { offset: -80, duration: 1.2 });
                      } else if (el) {
                        el.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-[0.65rem] uppercase tracking-[0.35em] text-[#f4f1ea]/40">Social</p>
            <ul className="space-y-2 text-sm">
              {[
                ["Awwwards", "https://www.awwwards.com"],
                ["Dribbble", "https://dribbble.com"],
                ["LinkedIn", "https://www.linkedin.com"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#f4f1ea]/70 transition-colors hover:text-[#f4f1ea]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#f4f1ea]/10 pt-8 text-xs uppercase tracking-[0.25em] text-[#f4f1ea]/35 sm:flex-row sm:items-center">
          <span>© {year} Versutu</span>
          <span className="text-[#f4f1ea]/25">Crafted with intention · Los Angeles & remote</span>
        </div>
      </div>
    </footer>
  );
}
