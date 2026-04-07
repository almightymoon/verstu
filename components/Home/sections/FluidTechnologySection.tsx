'use client';
import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const MechanicalShark = dynamic(() => import("../../Fish/MechanicalShark"), { ssr: false });

const tags = ["WebGL", "Creative Dev", "Innovation"];

interface FluidTechnologySectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

export default function FluidTechnologySection({ sectionRef }: FluidTechnologySectionProps) {
  const sharkRef = useRef<HTMLDivElement | null>(null);

  // Shark floating animation
  useEffect(() => {
    const shark = sharkRef.current;
    if (!shark) return;
    gsap.to(shark, {
      y: 20,
      rotationZ: 5,
      rotationY: -5,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      duration: 4,
    });
  }, []);

  return (
    <section
      id="labs"
      ref={sectionRef}
      className="flex min-h-screen w-full items-center justify-center bg-transparent px-6 py-0 sm:px-12"
    >
      <div className="fluid-content relative flex w-full max-w-6xl flex-col gap-16 lg:flex-row lg:items-center">
        <div className="fluid-text flex-1 text-[#433e3e]">
          <div className="mb-8 flex flex-wrap gap-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#433e3e]/20 px-4 py-1 text-[0.7rem] uppercase tracking-[0.35em] text-[#433e3e]/80 sm:text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
          <h2
            className="text-balance text-4xl font-black uppercase leading-tight tracking-tight sm:text-6xl md:text-7xl"
            style={{ fontFamily: "var(--font-orbitron), system-ui, sans-serif" }}
          >
            Fluid Technology
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-base text-[#433e3e]/80 sm:text-lg">
            Fusing creativity and computation, Versutu designs digital ecosystems that breathe. Every interaction is
            engineered with a fluid sensibility that blurs the lines between art direction and cutting-edge technology.
          </p>
        </div>

        <div
          ref={sharkRef}
          className="relative flex min-h-[min(90vw,480px)] w-full flex-1 shrink-0 items-center justify-center lg:min-h-0"
        >
          <div className="absolute inset-0 -translate-y-8 blur-[140px]">
            <div className="fluid-shape fluid-shape--1 absolute left-1/4 top-0 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[rgba(134,176,255,0.35)]" />
            <div className="fluid-shape fluid-shape--2 absolute right-12 top-12 h-[280px] w-[280px] rounded-[46%] bg-[rgba(255,142,220,0.32)]" />
            <div className="fluid-shape fluid-shape--3 absolute bottom-4 left-16 h-[240px] w-[240px] rounded-[40%] bg-[rgba(114,242,255,0.28)]" />
          </div>

          <div className="relative aspect-square w-full max-w-[480px] min-h-[280px] bg-transparent">
            <MechanicalShark />
          </div>
        </div>
      </div>
    </section>
  );
}

