"use client";

const items = [
  "Immersive 3D",
  "Real-time WebGL",
  "Editorial motion",
  "Interactive storytelling",
  "Brand worlds",
  "Product launches",
];

export default function MarqueeSection() {
  const loop = [...items, ...items];

  return (
    <div
      className="relative w-full overflow-hidden border-y border-[#433e3e]/10 bg-[#433e3e]/[0.04] py-4 backdrop-blur-sm"
      aria-hidden
    >
      <div className="agency-marquee flex w-max gap-12 pr-12">
        {loop.map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="shrink-0 text-[0.65rem] font-semibold uppercase tracking-[0.45em] text-[#433e3e]/70"
            style={{ fontFamily: "var(--font-orbitron), system-ui, sans-serif" }}
          >
            {label}
            <span className="mx-12 inline-block h-1 w-1 rounded-full bg-[#433e3e]/35 align-middle" />
          </span>
        ))}
      </div>
    </div>
  );
}
