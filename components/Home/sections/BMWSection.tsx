'use client';
import dynamic from "next/dynamic";
import { useRef } from "react";

const BMWDeconstruction = dynamic(() => import("../../BMW/BMWDeconstruction"), { ssr: false });

interface BMWSectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

export default function BMWSection({ sectionRef }: BMWSectionProps) {
  const bmwRef = useRef<HTMLDivElement>(null);

  return (
    <section id="work" ref={sectionRef} className="relative min-h-screen w-full bg-transparent">
      {/* Page 1: Text Content (lower z-index) */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <div className="w-full max-w-6xl px-6 pt-12 pb-12">
          <div className="mb-8 flex flex-wrap gap-4">
            <span className="rounded-full border border-[#433e3e]/20 px-4 py-1 text-[0.7rem] uppercase tracking-[0.35em] text-[#433e3e]/80 sm:text-xs">
              Automotive
            </span>
            <span className="rounded-full border border-[#433e3e]/20 px-4 py-1 text-[0.7rem] uppercase tracking-[0.35em] text-[#433e3e]/80 sm:text-xs">
              3D / Three.js
            </span>
            <span className="rounded-full border border-[#433e3e]/20 px-4 py-1 text-[0.7rem] uppercase tracking-[0.35em] text-[#433e3e]/80 sm:text-xs">
              Interactive
            </span>
          </div>
          
          <h2
            className="text-balance text-4xl font-black uppercase leading-tight tracking-tight text-[#433e3e] sm:text-7xl md:text-8xl lg:text-9xl"
            style={{ fontFamily: "var(--font-orbitron), system-ui, sans-serif" }}
          >
            Interactive
          </h2>
          
          <div className="mt-12 max-w-md text-right ml-auto">
            <h3 className="text-2xl font-bold text-[#433e3e] mb-3">interactive website</h3>
            <p className="text-base text-[#433e3e]/80 sm:text-lg">
              Experience the precision engineering of BMW&apos;s M4 Competition through an immersive 3D deconstruction. 
              Every component reveals the artistry behind automotive excellence.
            </p>
          </div>
        </div>
      </div>

      {/* Page 2: BMW 3D Model (higher z-index) */}
      <div ref={bmwRef} className="relative z-20 w-full h-screen">
        <BMWDeconstruction bmwRef={bmwRef} sectionRef={sectionRef} />
      </div>
    </section>
  );
}

