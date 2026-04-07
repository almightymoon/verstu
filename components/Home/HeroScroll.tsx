"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HeroScroll() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const translateY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.4, 1], [1, 1, 0]);

  return (
    <section
      ref={sectionRef}
      className="flex h-screen flex-col items-center justify-center gap-6 text-center"
    >
      <motion.h1
        style={{ y: translateY, opacity }}
        className="text-balance text-6xl font-bold uppercase tracking-tight sm:text-7xl md:text-8xl"
      >
        Crafting Experiences
      </motion.h1>
      <motion.p
        style={{ y: translateY, opacity }}
        className="max-w-2xl text-pretty text-lg text-neutral-600 sm:text-xl"
      >
        Scroll to explore how motion design, thoughtful storytelling, and a
        touch of whimsy come together to bring this aquatic world to life.
      </motion.p>
    </section>
  );
}

