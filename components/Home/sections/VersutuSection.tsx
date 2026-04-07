'use client';
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Versutu animation constants
const VERSUTU_ANIMATION = {
  INIT_DELAY: 200,
  BG_STAGGER: 0.15,
  BG_MULTIPLIER: 1.5,
  OPACITY_MULTIPLIER: 1.5,
} as const;

interface VersutuSectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

export default function VersutuSection({ sectionRef }: VersutuSectionProps) {
  // Versutu Scroll Unroll Animation
  useEffect(() => {
    const versutuSection = sectionRef.current;
    if (!versutuSection) {
      console.warn('Versutu section ref not found');
      return;
    }

    const scrollTriggers: ScrollTrigger[] = [];
    let isInitialized = false;

    // Helper function to safely kill ScrollTrigger
    const safeKillTrigger = (trigger: ScrollTrigger | null | undefined) => {
      if (!trigger) return;
      try {
        if (trigger.vars || trigger.trigger) {
          trigger.kill();
        }
      } catch (error) {
        if (process.env.NODE_ENV === 'development') {
          console.debug('ScrollTrigger already cleaned up:', error);
        }
      }
    };

    // Wait for DOM to be ready and ScrollTrigger to be initialized
    const initAnimation = () => {
      scrollTriggers.forEach(safeKillTrigger);
      scrollTriggers.length = 0;
      isInitialized = false;

      const scrollContainer = versutuSection.querySelector('.versutu-scroll') as HTMLElement;
      const scrollContent = versutuSection.querySelector('.versutu-scroll-content') as HTMLElement;
      const scrollTop = versutuSection.querySelector('.versutu-scroll-top') as HTMLElement;
      const scrollBottom = versutuSection.querySelector('.versutu-scroll-bottom') as HTMLElement;
      const bgScrolls = versutuSection.querySelectorAll('.versutu-bg-scroll') as NodeListOf<HTMLElement>;

      if (!scrollContainer || !scrollContent) {
        console.warn('Scroll elements not found');
        return;
      }

      isInitialized = true;

      // Set initial state - scroll is rolled up
      gsap.set(scrollContainer, {
        height: 0,
        overflow: 'hidden',
      });
      gsap.set(scrollContent, {
        opacity: 0,
        y: -50,
      });
      gsap.set(scrollTop, {
        opacity: 0,
        scaleY: 0,
      });
      gsap.set(scrollBottom, {
        opacity: 0,
        scaleY: 0,
      });
      
      bgScrolls.forEach((scroll, index) => {
        gsap.set(scroll, {
          opacity: 0,
          scale: 0.8,
          rotation: index % 2 === 0 ? -8 : 12,
        });
      });

      const naturalHeight = scrollContent.scrollHeight;

      // Create scroll unroll animation
      const scrollUnrollTL = gsap.timeline({
        scrollTrigger: {
          trigger: versutuSection,
          start: "top 80%",
          end: "top 20%",
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            
            gsap.set(scrollContainer, {
              height: naturalHeight * progress,
            });
            
            gsap.set(scrollTop, {
              opacity: progress > 0.1 ? 1 : 0,
              scaleY: progress > 0.1 ? 1 : 0,
            });
            gsap.set(scrollBottom, {
              opacity: progress > 0.9 ? 1 : 0,
              scaleY: progress > 0.9 ? 1 : 0,
            });
            
            bgScrolls.forEach((scroll, index) => {
              const bgProgress = Math.max(0, Math.min(1, (progress - index * VERSUTU_ANIMATION.BG_STAGGER) * VERSUTU_ANIMATION.BG_MULTIPLIER));
              gsap.set(scroll, {
                opacity: bgProgress * (index === 0 ? 0.3 : index === 1 ? 0.25 : 0.2),
                scale: 0.8 + bgProgress * 0.2,
              });
            });
            
            gsap.set(scrollContent, {
              opacity: Math.min(1, progress * VERSUTU_ANIMATION.OPACITY_MULTIPLIER),
              y: -50 * (1 - progress),
            });
          },
        },
      });

      scrollTriggers.push(scrollUnrollTL.scrollTrigger!);
    };

    const timeoutId = setTimeout(initAnimation, VERSUTU_ANIMATION.INIT_DELAY);
    
    const refreshHandler = () => {
      if (isInitialized) {
        initAnimation();
      }
    };
    ScrollTrigger.addEventListener("refresh", refreshHandler);

    return () => {
      clearTimeout(timeoutId);
      ScrollTrigger.removeEventListener("refresh", refreshHandler);
      scrollTriggers.forEach(safeKillTrigger);
      scrollTriggers.length = 0;
      isInitialized = false;
    };
  }, [sectionRef]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative flex min-h-[100vh] w-full items-start justify-center overflow-visible bg-transparent px-4 py-0 sm:px-10"
    >
      {/* Background Scrolls - Aged parchment with text */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Background Scroll 1 - Left side */}
        <div className="absolute top-[10%] left-[5%] w-64 h-80 versutu-bg-scroll versutu-scroll-1 opacity-30 rotate-[-8deg]">
          <div className="versutu-bg-scroll-content p-6 h-full overflow-y-auto">
            <p className="text-xs text-[#433e3e]/60 leading-relaxed" style={{ fontFamily: 'var(--font-rajdhani)' }}>
              We build digital experiences that are engineered to captivate. By blending creative technology, immersive storytelling, and interactive design, we help brands communicate with clarity and emotion. Every project is crafted to feel alive — responsive, intuitive, and unforgettable.
            </p>
          </div>
        </div>
        
        {/* Background Scroll 2 - Right side */}
        <div className="absolute top-[20%] right-[8%] w-56 h-72 versutu-bg-scroll versutu-scroll-2 opacity-25 rotate-12">
          <div className="versutu-bg-scroll-content p-5 h-full overflow-y-auto">
            <p className="text-xs text-[#433e3e]/50 leading-relaxed" style={{ fontFamily: 'var(--font-rajdhani)' }}>
              Our process is rooted in precision and experimentation. Using WebGL, AI-driven systems, and cinematic 3D environments, we sculpt interfaces that move with purpose. From subtle micro-interactions to large-scale visual choreography, we design moments that create impact and deepen connection.
            </p>
          </div>
        </div>
        
        {/* Background Scroll 3 - Bottom left */}
        {/* <div className="absolute top-[30%] left-[5%] w-60 h-80 versutu-bg-scroll versutu-scroll-3 opacity-70 rotate-(-5deg)">
          <div className="versutu-bg-scroll-content p-6 h-full overflow-y-auto">
            <p className="text-xs text-[#433e3e]/40 leading-relaxed" style={{ fontFamily: 'var(--font-rajdhani)' }}>
              Versutu pushes the boundaries of what a website can be. We craft interactive worlds, real-time narratives, and intelligent experiences built for a new era of the web — fluid, responsive, and visually daring. With every detail shaped by craft, we transform ideas into digital experiences that people remember.
            </p>
          </div>
        </div> */}
      </div>
      
      <div className="w-full max-w-4xl relative z-10 pt-16 pb-8">
        {/* Main Scroll Paper - Aged parchment with burnt edges */}
        <div className="versutu-scroll relative w-full overflow-hidden">
          {/* Scroll Top Edge (burnt/curved) */}
          <div className="versutu-scroll-top absolute top-0 left-0 right-0 h-12 z-20 versutu-burnt-edge-top" />
          
          {/* Scroll Content */}
          <div className="versutu-scroll-content relative bg-white px-8 sm:px-12 md:px-16 py-12 sm:py-16 md:py-20 shadow-[0_0_40px_rgba(67,62,62,0.15),inset_0_0_60px_rgba(67,62,62,0.05)]">
            {/* Aged texture overlay */}
            <div className="absolute inset-0 versutu-aged-texture opacity-30 pointer-events-none" />
            
            {/* Decorative lines on scroll */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#433e3e]/15 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#433e3e]/15 to-transparent" />
            
            <div className="versutu-text-content space-y-16 text-[#433e3e] relative z-10">
              <p className="versutu-line-1 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight" style={{ fontFamily: 'var(--font-orbitron)' }}>
                At Versutu, we craft digital experiences where technology and emotion meet.
              </p>
              
              <p className="versutu-line-2 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed tracking-wide" style={{ fontFamily: 'var(--font-rajdhani)', color: '#433e3e' }}>
                We blend creative engineering, real-time interaction, and strong visual storytelling to help brands express who they are in a way that feels unforgettable.
              </p>
              
              <p className="versutu-line-3 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed tracking-wide" style={{ fontFamily: 'var(--font-rajdhani)', color: '#433e3e' }}>
                Our team combines WebGL, AI, immersive 3D, and experimental design to build experiences that aren&apos;t just seen — they&apos;re felt. Every detail is shaped with precision, intention, and a deep respect for craft.
              </p>
              
              <p className="versutu-line-4 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed tracking-wide" style={{ fontFamily: 'var(--font-rajdhani)', color: '#433e3e' }}>
                Versutu creates interactive websites, cinematic WebGL journeys, and AI-powered digital experiences built for the next generation of the web — fast, fluid, and creatively fearless.
              </p>
            </div>
          </div>
          
          {/* Scroll Bottom Edge (burnt/curved) */}
          <div className="versutu-scroll-bottom absolute bottom-0 left-0 right-0 h-12 z-20 versutu-burnt-edge-bottom" />
        </div>
      </div>
    </section>
  );
}

