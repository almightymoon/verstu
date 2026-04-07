"use client";

import dynamic from "next/dynamic";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const MechanicalShark = dynamic(() => import("../Fish/MechanicalShark"), { ssr: false });
gsap.registerPlugin(ScrollTrigger);

const tags = ["WebGL", "Creative Dev", "Innovation"];
export default function FluidTechnology() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sharkRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const container = containerRef.current;
    if (!wrapper || !container) return;

    const shark = sharkRef.current;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(container.querySelectorAll(".inverse-section"));
      if (!sections.length) return;

      const getDistance = () => window.innerHeight * (sections.length - 1);

      const updateWrapperHeight = () => {
        gsap.set(wrapper, { height: window.innerHeight * sections.length });
      };

      updateWrapperHeight();

      const scrollTween = gsap.to(container, {
        yPercent: -100 * (sections.length - 1),
        ease: "none",
      });

      const trigger = ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: () => "+=" + getDistance(),
        scrub: true,
        pin: true,
        animation: scrollTween,
        invalidateOnRefresh: true,
        onRefreshInit: updateWrapperHeight,
      });

      const sharedScrollConfig = {
        trigger: wrapper,
        start: "top top",
        end: () => "+=" + getDistance(),
        scrub: true,
      } as const;

      const fluidShapeConfigs: Array<{
        selector: string;
        yPercent: number;
        rotate: number;
      }> = [
        { selector: ".fluid-shape--1", yPercent: 30, rotate: 15 },
        { selector: ".fluid-shape--2", yPercent: -25, rotate: -18 },
        { selector: ".fluid-shape--3", yPercent: 20, rotate: 10 },
      ];

      fluidShapeConfigs.forEach(({ selector, yPercent, rotate }) => {
        const element = container.querySelector(selector);
        if (!element) return;

        gsap.to(element, {
          yPercent,
          rotate,
          ease: "none",
          scrollTrigger: sharedScrollConfig,
        });
      });

      if (shark) {
        gsap.to(shark, {
          y: 20,
          rotationZ: 5,
          rotationY: -5,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          duration: 4,
        });
      }

      return () => {
        trigger.kill();
      };
    }, wrapper);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full overflow-hidden bg-transparent">
      <div ref={containerRef} className="flex w-full flex-col bg-transparent">
        <section className="inverse-section relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-transparent px-6 py-24 sm:px-12">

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
              <h2 className="text-balance text-4xl font-black uppercase leading-tight tracking-tight sm:text-6xl md:text-7xl">
                Fluid Technology
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-base text-[#433e3e]/80 sm:text-lg">
                Fusing creativity and computation, Versutu designs digital ecosystems that breathe. Every interaction is
                engineered with a fluid sensibility that blurs the lines between art direction and cutting-edge technology.
              </p>
            </div>

            <div ref={sharkRef} className="relative flex flex-1 items-center justify-center">
              <div className="absolute inset-0 -translate-y-8 blur-[140px]">
                <div className="fluid-shape fluid-shape--1 absolute left-1/4 top-0 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[rgba(134,176,255,0.35)]" />
                <div className="fluid-shape fluid-shape--2 absolute right-12 top-12 h-[280px] w-[280px] rounded-[46%] bg-[rgba(255,142,220,0.32)]" />
                <div className="fluid-shape fluid-shape--3 absolute bottom-4 left-16 h-[240px] w-[240px] rounded-[40%] bg-[rgba(114,242,255,0.28)]" />
              </div>

              <div className="relative aspect-square w-full max-w-[480px] bg-transparent">
                <MechanicalShark />
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
