'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProductivitySectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

export default function ProductivitySection({ sectionRef }: ProductivitySectionProps) {
  const cardRefs = useRef<HTMLDivElement[]>([]);
  const headingRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Mouse parallax handler
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const heading = headingRef.current;
    if (heading) {
      gsap.fromTo(
        Array.from(heading.children),
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: heading,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // Scroll-based parallax and 3D effects
    cardRefs.current.forEach((card, i) => {
      if (!card) return;

      // Initial fade-in animation
      gsap.fromTo(
        card,
        { opacity: 0, y: 40, rotationX: -15, z: -50 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          z: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: i * 0.1,
          immediateRender: false,
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );

      // Scroll parallax - cards move at different speeds
      const parallaxSpeed = [0.3, 0.5, 0.4, 0.6][i] || 0.3;
      
      gsap.to(card, {
        y: () => 100 * parallaxSpeed,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // 3D rotation on scroll
      gsap.to(card, {
        rotationY: () => (i % 2 === 0 ? 2 : -2),
        rotationX: () => (i < 2 ? 1 : -1),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 50);
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.clearTimeout(t);
      ScrollTrigger.getAll().forEach((trigger) => {
        const t = trigger.vars?.trigger;
        if (t === section || t === heading) {
          trigger.kill();
        }
      });
      cardRefs.current.forEach((card) => {
        if (!card) return;
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.vars?.trigger === card) {
            trigger.kill();
          }
        });
      });
    };
  }, [sectionRef]);

  // Mouse-based 3D tilt effect
  useEffect(() => {
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      
      const tiltIntensity = [8, 12, 10, 8][i] || 8;
      const rotateX = mousePosition.y * tiltIntensity;
      const rotateY = mousePosition.x * tiltIntensity;
      
      gsap.to(card, {
        rotationX: rotateX,
        rotationY: rotateY,
        transformPerspective: 1000,
        duration: 0.3,
        ease: "power2.out",
      });
    });
  }, [mousePosition]);

  return (
    <section
      id="insights"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center px-4 py-0 sm:px-10"
      style={{ perspective: '1000px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="w-full max-w-7xl">
      {/* Heading */}
      <div ref={headingRef} className="text-center mb-4 sm:mb-6">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase leading-tight tracking-tight mb-2 sm:mb-3 text-[#433e3e]">
          Unmatched Productivity
        </h2>
        <p className="max-w-xl text-xs sm:text-sm text-[#433e3e]/80 mx-auto">
          Tools designed to boost clarity, speed, and collaboration — all in one place.
        </p>
      </div>

      {/* FIRST ROW */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
        {/* Keyboard Shortcuts Card */}
        <div
          ref={(el) => { if (el) cardRefs.current[0] = el; }}
          className="bg-neutral-900 dark:bg-neutral-950 rounded-xl w-full sm:w-[320px] h-[220px] sm:h-[240px] overflow-hidden p-3 sm:p-4 flex flex-col transform-gpu transition-shadow duration-300 hover:shadow-2xl hover:shadow-purple-500/20"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="mb-2 sm:mb-3">
            <h3 className="text-white dark:text-gray-100 text-sm sm:text-base font-semibold mb-0.5">Keyboard shortcuts.</h3>
            <p className="text-gray-400 dark:text-gray-300 text-xs">Work efficiently with instant access to common actions.</p>
          </div>
          <div className="flex-1 bg-neutral-800 dark:bg-neutral-900 rounded-lg p-2 sm:p-3 flex flex-col overflow-hidden">
            <div className="bg-neutral-700 dark:bg-neutral-800 rounded px-2 py-1.5 mb-2 flex items-center gap-2 shrink-0">
              <span className="text-gray-400 dark:text-gray-500 text-xs">Q</span>
              <span className="text-gray-300 dark:text-gray-200 text-xs">Run command...</span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-1.5">
              <div className="text-gray-500 dark:text-gray-400 text-[10px] uppercase mb-1">Actions</div>
              <div className="bg-neutral-900 dark:bg-neutral-800 rounded px-2 py-1.5 text-white dark:text-gray-200 text-xs">Mark Task as Done</div>
              <div className="bg-neutral-900 dark:bg-neutral-800 rounded px-2 py-1.5 text-white dark:text-gray-200 text-xs">Open To Do List</div>
              <div className="bg-neutral-900 dark:bg-neutral-800 rounded px-2 py-1.5 text-white dark:text-gray-200 text-xs">Switch to Timeline View</div>
              <div className="bg-neutral-900 dark:bg-neutral-800 rounded px-2 py-1.5 text-white dark:text-gray-200 text-xs">Create New Project</div>
              <div className="bg-neutral-900 dark:bg-neutral-800 rounded px-2 py-1.5 text-white dark:text-gray-200 text-xs">Archive Completed Tasks</div>
              <div className="bg-neutral-900 dark:bg-neutral-800 rounded px-2 py-1.5 text-white dark:text-gray-200 text-xs">Filter by Priority</div>
            </div>
          </div>
        </div>

        {/* Team Planner Card */}
        <div
          ref={(el) => { if (el) cardRefs.current[1] = el; }}
          className="bg-white dark:bg-neutral-800 rounded-xl w-full sm:w-[480px] h-[220px] sm:h-[240px] overflow-hidden p-3 sm:p-4 flex flex-col shadow-lg transform-gpu transition-shadow duration-300 hover:shadow-2xl hover:shadow-blue-500/20"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="mb-2 sm:mb-3">
            <h3 className="text-black dark:text-white text-sm sm:text-base font-semibold mb-0.5">Team Planner.</h3>
            <p className="text-gray-600 dark:text-gray-300 text-xs">Keep track of the bigger picture by viewing all individual tasks in one centralized team calendar.</p>
          </div>
          <div className="flex-1 flex flex-col sm:flex-row gap-2 sm:gap-3 overflow-hidden">
            <div className="flex-1 space-y-2 min-w-0 overflow-y-auto">
              <div className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 sticky top-0 bg-white dark:bg-neutral-800 pb-1 z-10">Today</div>
              <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 dark:border-red-400 rounded p-2">
                <div className="text-[10px] text-red-600 dark:text-red-400 font-medium mb-0.5">High</div>
                <div className="text-xs text-gray-800 dark:text-gray-200 mb-0.5">Implement new features according to project requirements</div>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] text-gray-500 dark:text-gray-400 mt-1 flex-wrap">
                  <span>Apr 9</span>
                  <span>2 comments</span>
                  <span className="flex items-center gap-1">
                    <span className="w-4 h-4 bg-blue-500 rounded-full"></span>
                    1
                  </span>
                </div>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/30 border-l-4 border-yellow-500 dark:border-yellow-400 rounded p-2">
                <div className="text-[10px] text-yellow-600 dark:text-yellow-400 font-medium mb-0.5">Medium</div>
                <div className="text-xs text-gray-800 dark:text-gray-200 mb-0.5">Code Review & MVP Testing</div>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] text-gray-500 dark:text-gray-400 mt-1 flex-wrap">
                  <span>Apr 10</span>
                  <span>12 comments</span>
                  <span className="flex items-center gap-1">
                    <span className="w-4 h-4 bg-blue-500 rounded-full"></span>
                    1
                  </span>
                </div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/30 border-l-4 border-green-500 dark:border-green-400 rounded p-2">
                <div className="text-[10px] text-green-600 dark:text-green-400 font-medium mb-0.5">Low</div>
                <div className="text-xs text-gray-800 dark:text-gray-200 mb-0.5">Create microinteraction flow</div>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] text-gray-500 dark:text-gray-400 mt-1 flex-wrap">
                  <span>Apr 11</span>
                  <span>0 comments</span>
                  <span className="flex items-center gap-1">
                    <span className="w-4 h-4 bg-blue-500 rounded-full"></span>
                    1
                  </span>
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-500 dark:border-blue-400 rounded p-2">
                <div className="text-[10px] text-blue-600 dark:text-blue-400 font-medium mb-0.5">High</div>
                <div className="text-xs text-gray-800 dark:text-gray-200 mb-0.5">Update documentation for API endpoints</div>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] text-gray-500 dark:text-gray-400 mt-1 flex-wrap">
                  <span>Apr 12</span>
                  <span>5 comments</span>
                  <span className="flex items-center gap-1">
                    <span className="w-4 h-4 bg-blue-500 rounded-full"></span>
                    2
                  </span>
                </div>
              </div>
            </div>
            <div className="w-full sm:w-40 bg-gray-50 dark:bg-neutral-700 rounded-lg p-2 sm:p-3 shrink-0 flex flex-col">
              <div className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">Create New Task</div>
              <input 
                type="text" 
                placeholder="What is the task?" 
                className="w-full px-2 py-1.5 border border-gray-300 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white rounded text-xs mb-1.5"
              />
              <div className="flex gap-1.5 flex-wrap">
                <span className="px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded text-[10px]">UI Design</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECOND ROW */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-3 sm:mt-4">
        {/* Time-blocking Card */}
        <div
          ref={(el) => { if (el) cardRefs.current[2] = el; }}
          className="bg-white dark:bg-neutral-800 rounded-xl w-full sm:w-[480px] h-[220px] sm:h-[240px] overflow-hidden p-3 sm:p-4 flex flex-col shadow-lg transform-gpu transition-shadow duration-300 hover:shadow-2xl hover:shadow-green-500/20"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="mb-2 sm:mb-3">
            <h3 className="text-black dark:text-white text-sm sm:text-base font-semibold mb-0.5">Time-blocking.</h3>
            <p className="text-gray-600 dark:text-gray-300 text-xs">Transform daily tasks into structured time blocks for focused productivity.</p>
          </div>
          <div className="flex-1 bg-gray-50 dark:bg-neutral-700 rounded-lg p-2 sm:p-3 overflow-y-auto">
            <div className="space-y-1.5">
              <div className="text-[10px] text-gray-500 dark:text-gray-400">9:00 AM</div>
              <div className="text-[10px] text-gray-500 dark:text-gray-400">10:00 AM</div>
              <div className="text-[10px] text-gray-500 dark:text-gray-400">11:00 AM</div>
              <div className="bg-blue-100 dark:bg-blue-900/30 border-l-4 border-blue-500 dark:border-blue-400 rounded p-2 mb-1.5">
                <div className="text-xs font-medium text-gray-800 dark:text-gray-200 mb-0.5">Design meeting</div>
                <div className="text-[10px] text-gray-600 dark:text-gray-300 mb-1">03:00 - 04:00 pm • Weekly on Monday</div>
                <div className="text-[10px] text-gray-700 dark:text-gray-300 mb-1">Weekly review and refinement of project prototypes.</div>
                <div className="flex items-center gap-1.5 sm:gap-2 mt-1.5 flex-wrap">
                  <button className="px-2 py-0.5 bg-blue-500 dark:bg-blue-600 text-white text-[10px] rounded whitespace-nowrap">+ Join Meeting</button>
                  <span className="text-[10px] text-gray-600 dark:text-gray-400 whitespace-nowrap">10 min before</span>
                  <span className="text-[10px] text-gray-600 dark:text-gray-400 whitespace-nowrap">8 guests</span>
                </div>
                <div className="flex gap-1.5 mt-1.5 flex-wrap">
                  <span className="text-[10px] text-gray-600 dark:text-gray-400">Going?</span>
                  <button className="px-1.5 py-0.5 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 text-[10px] rounded">Yes</button>
                  <button className="px-1.5 py-0.5 bg-gray-200 dark:bg-neutral-600 text-gray-600 dark:text-gray-300 text-[10px] rounded">No</button>
                  <button className="px-1.5 py-0.5 bg-gray-200 dark:bg-neutral-600 text-gray-600 dark:text-gray-300 text-[10px] rounded">Maybe</button>
                </div>
              </div>
              <div className="text-[10px] text-gray-500 dark:text-gray-400">12:00 PM</div>
              <div className="bg-purple-100 dark:bg-purple-900/30 border-l-4 border-purple-500 dark:border-purple-400 rounded p-2">
                <div className="text-xs font-medium text-gray-800 dark:text-gray-200 mb-0.5">Discuss detailed project plans</div>
                <div className="text-[10px] text-gray-600 dark:text-gray-300">11:30 - 01:00 pm</div>
              </div>
              <div className="text-[10px] text-gray-500 dark:text-gray-400">1:00 PM</div>
              <div className="bg-green-100 dark:bg-green-900/30 border-l-4 border-green-500 dark:border-green-400 rounded p-2">
                <div className="text-xs font-medium text-gray-800 dark:text-gray-200 mb-0.5">Lunch break</div>
                <div className="text-[10px] text-gray-600 dark:text-gray-300">01:00 - 02:00 pm</div>
              </div>
              <div className="text-[10px] text-gray-500 dark:text-gray-400">2:00 PM</div>
              <div className="bg-orange-100 dark:bg-orange-900/30 border-l-4 border-orange-500 dark:border-orange-400 rounded p-2">
                <div className="text-xs font-medium text-gray-800 dark:text-gray-200 mb-0.5">Client presentation</div>
                <div className="text-[10px] text-gray-600 dark:text-gray-300">02:00 - 03:00 pm</div>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Card */}
        <div
          ref={(el) => { if (el) cardRefs.current[3] = el; }}
          className="bg-white dark:bg-neutral-800 rounded-xl w-full sm:w-[320px] h-[220px] sm:h-[240px] overflow-hidden p-3 sm:p-4 flex flex-col items-center justify-center shadow-lg relative transform-gpu transition-shadow duration-300 hover:shadow-2xl hover:shadow-orange-500/20"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="text-center mb-2 sm:mb-3">
            <h3 className="text-black dark:text-white text-sm sm:text-base font-semibold mb-0.5">Notifications.</h3>
            <p className="text-gray-600 dark:text-gray-300 text-xs">Keep up to date with any changes by receiving instant notifications.</p>
          </div>
          <div className="relative">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 dark:bg-neutral-700 rounded-full flex items-center justify-center relative">
              <svg className="w-8 h-8 sm:w-10 sm:h-10 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <div className="absolute -top-1 -right-1 w-6 h-6 sm:w-7 sm:h-7 bg-red-500 dark:bg-red-600 rounded-full flex items-center justify-center text-white text-xs sm:text-sm font-bold">
                26
              </div>
            </div>
            {/* Animated rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 border-2 border-blue-400 dark:border-blue-500 rounded-full opacity-30 dark:opacity-40 animate-pulse"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 sm:w-40 sm:h-40 border-2 border-purple-400 dark:border-purple-500 rounded-full opacity-20 dark:opacity-30 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-40 h-40 sm:w-48 sm:h-48 border-2 border-orange-400 dark:border-orange-500 rounded-full opacity-10 dark:opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
