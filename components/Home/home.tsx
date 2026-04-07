'use client';
import Header from "../Header/header";
import Footer from "../Footer/Footer";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroSection from "./sections/HeroSection";
import MarqueeSection from "./sections/MarqueeSection";
import FluidTechnologySection from "./sections/FluidTechnologySection";
import BMWSection from "./sections/BMWSection";
import VersutuSection from "./sections/VersutuSection";
import ProductivitySection from "./sections/ProductivitySection";
import VideoSection from "./sections/VideoSection";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [mouseOffset, setMouseOffset] = useState(0);
  const pendingMouseFrame = useRef<number | null>(null);
  const targetMouse = useRef(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const fluidSectionRef = useRef<HTMLElement | null>(null);
  const bmwSectionRef = useRef<HTMLElement | null>(null);
  const versutuSectionRef = useRef<HTMLElement | null>(null);
  const productivitySectionRef = useRef<HTMLElement | null>(null);
  const videoSectionRef = useRef<HTMLElement | null>(null);

  // -------------------------------
  // 🐭 Mouse Movement Parallax
  // -------------------------------
  const onMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const { innerWidth } = window;
    const normalized = innerWidth ? (event.clientX / innerWidth - 0.5) * 2 : 0;
    targetMouse.current = normalized;
    if (pendingMouseFrame.current === null) {
      pendingMouseFrame.current = window.requestAnimationFrame(() => {
        setMouseOffset(targetMouse.current);
        pendingMouseFrame.current = null;
      });
    }
  };

  const onMouseLeave = () => {
    targetMouse.current = 0;
    if (pendingMouseFrame.current === null) {
      pendingMouseFrame.current = window.requestAnimationFrame(() => {
        setMouseOffset(0);
        pendingMouseFrame.current = null;
      });
    }
  };

  // -------------------------------
  // 📌 Section Pinning - Make sections stay a bit when scrolling
  // -------------------------------
  useEffect(() => {
    const fluidSection = fluidSectionRef.current;
    if (!fluidSection) return;

    // Pin Fluid Technology Section
    const fluidTrigger = ScrollTrigger.create({
      trigger: fluidSection,
      start: "top top",
      end: "+=100%",
      pin: true,
      pinSpacing: true,
      scrub: 1,
    });

    // BMW section pin + scrub is owned by BMWDeconstruction’s timeline (single ScrollTrigger = reliable with Lenis)

    return () => {
      fluidTrigger.kill();
    };
  }, []);



  // -------------------------------
  // 🧱 Layout Structure
  // -------------------------------
  return (
    <div ref={containerRef} className="relative isolate w-full bg-transparent">
      {/* Behind all page content so WebGL canvases (R3F) are not covered */}
      <div className="grain-noise pointer-events-none fixed inset-0 z-0 opacity-[0.045] mix-blend-overlay" aria-hidden />

      <div className="relative z-10">
        <Header />

        <div className="flex flex-col gap-[var(--page-section-gap)]">
          <HeroSection
            mouseOffset={mouseOffset}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            sectionRef={heroSectionRef}
          />

          <MarqueeSection />

          <FluidTechnologySection sectionRef={fluidSectionRef} />

          <BMWSection sectionRef={bmwSectionRef} />

          <ProductivitySection sectionRef={productivitySectionRef} />

          <VersutuSection sectionRef={versutuSectionRef} />

          <VideoSection sectionRef={videoSectionRef} />

          <Footer />
        </div>
      </div>
    </div>
  );
}
