"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const NAV: { label: string; hash: string }[] = [
  { label: "Work", hash: "work" },
  { label: "Our Story", hash: "story" },
  { label: "Labs", hash: "labs" },
  { label: "Insights", hash: "insights" },
  { label: "Motion", hash: "motion" },
];

function scrollToSection(hash: string) {
  const el = document.getElementById(hash);
  if (!el) return;
  if (window.lenis) {
    window.lenis.scrollTo(el, { offset: -80, duration: 1.15 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    scrollToSection(hash);
  }, []);

  return (
    <motion.header
      initial={{ y: -48, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 z-50 w-full px-5 py-4 sm:px-10 sm:py-5 ${
        scrolled
          ? "border-b border-[#433e3e]/10 bg-[#f8f6ff]/75 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.5)_inset]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 sm:gap-6">
        <Link
          href="/"
          className="shrink-0 text-base font-bold uppercase tracking-[0.18em] text-[#433e3e] sm:text-lg md:text-xl"
          style={{ fontFamily: "var(--font-orbitron), system-ui, sans-serif" }}
        >
          Versutu
        </Link>

        <nav className="flex min-w-0 flex-1 items-center justify-end gap-4 overflow-x-auto py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#433e3e]/90 sm:justify-center sm:gap-6 sm:text-[0.65rem] md:gap-8 md:text-[0.7rem] md:tracking-[0.2em] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {NAV.map(({ label, hash }) => (
            <a
              key={hash}
              href={`#${hash}`}
              onClick={(e) => onNavClick(e, hash)}
              className="group relative shrink-0 py-1"
            >
              <span className="transition-opacity duration-300 group-hover:opacity-55">{label}</span>
              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#433e3e] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#connect"
          onClick={(e) => onNavClick(e, "connect")}
          className="shrink-0 rounded-full border border-[#433e3e]/25 bg-[#433e3e]/[0.06] px-3 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[#433e3e] transition-all hover:border-[#433e3e]/40 hover:bg-[#433e3e]/10 sm:px-5 sm:text-[0.65rem] sm:tracking-[0.25em]"
        >
          Connect
        </a>
      </div>
    </motion.header>
  );
}
