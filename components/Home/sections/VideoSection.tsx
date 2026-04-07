"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface VideoSectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  youtubeId?: string;
}

function embedUrl(youtubeId: string) {
  const p = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    loop: "1",
    playlist: youtubeId,
    controls: "1",
    modestbranding: "1",
    rel: "0",
    playsinline: "1",
  });
  return `https://www.youtube.com/embed/${youtubeId}?${p.toString()}`;
}

export default function VideoSection({
  sectionRef,
  youtubeId = "LXb3EKWsInQ",
}: VideoSectionProps) {
  const videoContainerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const iframeSrc = embedUrl(youtubeId);

  useEffect(() => {
    const section = sectionRef.current;
    const videoContainer = videoContainerRef.current;
    if (!section || !videoContainer) return;

    const ctx = gsap.context(() => {
      const vh = window.innerHeight;

      gsap.set(videoContainer, {
        opacity: 0.65,
        scale: 0.42,
        y: vh * 0.1,
        x: 0,
        force3D: true,
        transformOrigin: "center center",
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=185%",
            scrub: 0.85,
            pin: true,
            pinSpacing: true,
            anticipatePin: 0,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
          },
        })
        .to(videoContainer, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          force3D: true,
        });
    }, section);

    let rafOuter = 0;
    let rafInner = 0;
    rafOuter = requestAnimationFrame(() => {
      rafInner = requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => {
      if (rafOuter) cancelAnimationFrame(rafOuter);
      if (rafInner) cancelAnimationFrame(rafInner);
      ctx.revert();
    };
  }, [sectionRef]);

  return (
    <section id="motion" ref={sectionRef} className="relative w-full bg-transparent py-0">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/3 h-[28rem] w-[28rem] rounded-full bg-purple-500/10 blur-[140px]" />
        <div className="absolute bottom-1/3 right-1/4 h-[28rem] w-[28rem] rounded-full bg-purple-500/10 blur-[140px]" />
      </div>

      {/* Top-align so headline + full 16:9 player fit in the pinned viewport (avoid justify-center clipping) */}
      <div className="relative mx-auto flex min-h-[100dvh] max-w-7xl flex-col items-center justify-start px-4 pb-10 pt-20 sm:px-6 sm:pb-12 sm:pt-24 md:px-8 md:pt-28">
        <div className="mb-4 max-w-2xl shrink-0 text-center sm:mb-5">
          <p
            className="mb-1.5 text-[0.65rem] uppercase tracking-[0.45em] text-[#433e3e]/50 sm:mb-2"
            style={{ fontFamily: "var(--font-orbitron), system-ui, sans-serif" }}
          >
            Motion
          </p>
          <h2
            className="text-balance text-2xl font-semibold uppercase tracking-tight text-[#433e3e] sm:text-3xl md:text-4xl"
            style={{ fontFamily: "var(--font-orbitron), system-ui, sans-serif" }}
          >
            Cinematic pacing, built for the scroll
          </h2>
          <p
            className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#433e3e]/70 sm:mt-3 sm:text-base"
            style={{ fontFamily: "var(--font-rajdhani), system-ui, sans-serif" }}
          >
            A showreel moment — swap in your own cut when you&apos;re ready. We treat motion as part of the story, not
            decoration.
          </p>
        </div>

        <div className="relative w-full max-w-[min(100%,72rem)] shrink-0">
          <div
            ref={videoContainerRef}
            className="relative mx-auto w-full overflow-hidden rounded-3xl bg-black shadow-[0_25px_70px_-10px_rgba(0,0,0,0.5)]"
            style={{
              willChange: "transform, opacity",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d",
              transformOrigin: "center center",
            }}
          >
            <div
              className="pointer-events-none absolute -inset-[3px] rounded-3xl bg-gradient-to-r from-purple-600/50 via-blue-600/50 to-purple-600/50 blur-2xl transition-opacity duration-700"
              style={{ opacity: isLoaded ? 0.8 : 0 }}
            />

            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                ref={iframeRef}
                className="absolute inset-0 h-full w-full rounded-3xl"
                src={iframeSrc}
                title="Showreel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                onLoad={() => setIsLoaded(true)}
                style={{
                  opacity: 1,
                  transition: "opacity 0.8s ease-out",
                  zIndex: 1,
                }}
              />

              {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-neutral-950">
                  <div className="relative">
                    <div className="h-16 w-16 rounded-full border-4 border-white/10" />
                    <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-white/40" />
                    <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-white/30" />
                  </div>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

              <div className="absolute right-4 top-4 h-2 w-2 rounded-full bg-white/40 blur-[2px]" />
              <div className="absolute bottom-4 left-4 h-2 w-2 rounded-full bg-white/40 blur-[2px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
