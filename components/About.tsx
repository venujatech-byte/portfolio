"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Smartphone,
  Cpu,
  Users,
  CheckCircle2,
  FolderGit2,
  Terminal,
} from "lucide-react";
import SpotlightCard from "@/components/motion/SpotlightCard";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const stageWrapperRef = useRef<HTMLDivElement>(null);
  const pinnedStageRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activePillarIndex, setActivePillarIndex] = useState(0);

  const throughLine = [
    {
      num: "01",
      title: "Frontend & Web Architecture",
      summary:
        "Modular component engineering, responsive state management, and real-time cloud data pipelines with React, Next.js, and Firebase.",
      tag: "Component-Driven Web",
      icon: Smartphone,
    },
    {
      num: "02",
      title: "Embedded Systems & IoT",
      summary:
        "Designing firmware in Embedded C++, interfacing physical sensors, Wi-Fi connectivity, and cloud alerting with ESP32 and Arduino.",
      tag: "Firmware & Edge Computing",
      icon: Cpu,
    },
    {
      num: "03",
      title: "Backend & Systems Logic",
      summary:
        "Building robust REST endpoints with Flask, asynchronous sockets, and Python subprocess pipelines to manage developer services.",
      tag: "Microservices & APIs",
      icon: Terminal,
    },
    {
      num: "04",
      title: "Product Delivery & Leadership",
      summary:
        "Leading technical delivery on Vendly.lk, architecting UI/UX wireframes in Figma, coordinating team tasks, and managing GitHub reviews.",
      tag: "Team Leadership & Agile",
      icon: Users,
    },
    {
      num: "05",
      title: "Developer Productivity Tools",
      summary:
        "Crafting multithreaded desktop applications with Python Tkinter to monitor developer servers, capture logs, and manage process ports.",
      tag: "Native Desktop Utilities",
      icon: FolderGit2,
    },
  ];

  const focusChips = [
    "React & Next.js",
    "Embedded C/C++",
    "ESP32 & Arduino",
    "Flask & REST APIs",
    "Firebase Firestore",
    "Python Desktop Utilities",
    "Figma UI/UX Systems",
    "Git & GitHub Workflows",
  ];

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isMobileOrReduced: "(max-width: 1023px), (prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop } = (context.conditions ?? {}) as {
          isDesktop?: boolean;
        };

        if (
          isDesktop &&
          stageWrapperRef.current &&
          pinnedStageRef.current
        ) {
          const count = throughLine.length;

          // Explicit initial & z-index states using autoAlpha and hardware acceleration
          cardsRef.current.forEach((card, i) => {
            if (!card) return;
            if (i === 0) {
              gsap.set(card, {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                zIndex: 2,
                pointerEvents: "auto",
                willChange: "transform, opacity",
                backfaceVisibility: "hidden",
              });
            } else {
              gsap.set(card, {
                autoAlpha: 0,
                y: 24,
                scale: 0.97,
                zIndex: 1,
                pointerEvents: "none",
                willChange: "transform, opacity",
                backfaceVisibility: "hidden",
              });
            }
          });

          // Pinned timeline with slower, weighted scroll distance and graceful animations
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stageWrapperRef.current,
              start: "top 12%",
              end: "+=520%",
              pin: pinnedStageRef.current,
              pinSpacing: true,
              scrub: 1.4,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              snap: {
                snapTo: 1 / (count - 1),
                duration: { min: 0.35, max: 0.75 },
                ease: "power2.out",
              },
              onUpdate: (self) => {
                // Advance active pillar index accurately during the transition window
                const currentSlot = self.progress * (count - 1);
                const slotBase = Math.floor(currentSlot);
                const slotFraction = currentSlot - slotBase;
                const activeIdx = Math.min(
                  count - 1,
                  slotFraction >= 0.68 ? slotBase + 1 : slotBase
                );
                setActivePillarIndex(activeIdx);
                if (progressFillRef.current) {
                  gsap.set(progressFillRef.current, {
                    scaleY: Math.max(1 / count, (self.progress * (count - 1) + 1) / count),
                  });
                }
              },
            },
          });

          // Build slower, non-overlapping dwell + transition steps
          // Total timeline length: (count - 1) * 1.0 unit
          for (let i = 0; i < count - 1; i++) {
            const currentCard = cardsRef.current[i];
            const nextCard = cardsRef.current[i + 1];

            if (currentCard && nextCard) {
              const slotStart = i * 1.0;
              const fadeOutStart = slotStart + 0.52; // generous dwell time for reading
              const fadeInStart = slotStart + 0.60;

              tl.to(
                currentCard,
                {
                  autoAlpha: 0,
                  y: -30,
                  scale: 0.94,
                  zIndex: 1,
                  pointerEvents: "none",
                  duration: 0.40,
                  ease: "power2.inOut",
                },
                fadeOutStart
              ).to(
                nextCard,
                {
                  autoAlpha: 1,
                  y: 0,
                  scale: 1,
                  zIndex: 2,
                  pointerEvents: "auto",
                  duration: 0.40,
                  ease: "power2.out",
                },
                fadeInStart
              );
            }
          }
        }
      }
    );

    return () => mm.revert();
  }, [throughLine.length]);

  return (
    <section id="about" className="py-20 sm:py-24 md:py-32 relative bg-black scroll-mt-20 lg:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-blue-600 inline-block" />
            <span className="eyebrow">01 — About Me</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05]">
            Turning Technical Concepts Into <br className="hidden sm:inline" />
            <span className="text-blue-500">Dependable Solutions</span>
          </h2>
        </motion.div>

        {/* Narrative & Focus Chips Block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card p-6 sm:p-10 md:p-12 mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <p className="text-xl sm:text-2xl text-neutral-200 font-semibold leading-relaxed tracking-tight mb-6">
                I am a software engineer focused on building practical, resilient systems
                across web, hardware, and desktop environments.
              </p>
              <div className="space-y-4 text-neutral-400 text-sm sm:text-base leading-relaxed">
                <p>
                  My work spans the full engineering spectrum. As the{" "}
                  <span className="text-white font-medium">Team Leader &amp; Full-Stack Engineer on Vendly.lk</span>,
                  I spearheaded our team&apos;s product development: architecting user flows and wireframes in
                  Figma, structuring modular React frontend and Flask backend services, integrating Firebase databases,
                  and maintaining our GitHub development roadmap.
                </p>
                <p>
                  Beyond the browser, I build autonomous IoT solutions using ESP32 and Arduino,
                  developing low-level C++ firmware that reads real-time environmental sensors and dispatches
                  encrypted cloud alerts via Telegram.
                </p>
                <p>
                  Whether deploying a distributed web app or optimizing embedded firmware loops,
                  my philosophy is simple: write clean code, eliminate friction, and build things that work reliably.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 lg:pl-6 lg:border-l lg:border-neutral-900">
              <p className="eyebrow mb-4">Core Focus Areas</p>
              <div className="flex flex-wrap gap-2">
                {focusChips.map((chip) => (
                  <motion.span
                    key={chip}
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="chip cursor-default"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 mr-2 shrink-0" />
                    {chip}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Pinned Split-Screen Stage: The Through-Line (Five Pillars) */}
        <div ref={stageWrapperRef} className="relative pt-6">
          <div
            ref={pinnedStageRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
          >
            {/* Left Column: Fixed / Pinned Stage Context */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-[1px] bg-blue-600 inline-block" />
                <span className="eyebrow">The Through-Line</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-snug mb-4">
                Five Pillars Anchoring <br className="hidden sm:inline" />
                <span className="text-blue-500">My Engineering Practice</span>
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-md mb-8">
                A disciplined through-line bridging high-level interface design, distributed cloud APIs,
                low-level edge silicon, and developer velocity.
              </p>

              {/* 5-Step Vertical Progress Rail */}
              <div className="hidden lg:flex items-center gap-5">
                <div className="w-1 h-36 rounded-full bg-neutral-900 overflow-hidden relative">
                  <div
                    ref={progressFillRef}
                    className="w-full h-full bg-blue-600 rounded-full origin-top transition-transform duration-300"
                    style={{ transform: "scaleY(0.2)", transformOrigin: "50% 0%" }}
                  />
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-mono text-neutral-400">
                    Pillar <span className="text-blue-400 font-bold text-sm">0{activePillarIndex + 1}</span>{" "}
                    <span className="text-neutral-600">/</span> 0{throughLine.length}
                  </div>
                  <div className="text-xs font-semibold text-white tracking-wide">
                    {throughLine[activePillarIndex]?.title}
                  </div>
                  <div className="inline-block px-2 py-0.5 rounded border border-blue-900/60 bg-blue-950/40 text-[10px] font-mono text-blue-400">
                    {throughLine[activePillarIndex]?.tag}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Pinned Desktop Cross-Fade Deck / Mobile Vertical Stack */}
            <div className="lg:col-span-7 relative">
              {/* Desktop Container for Stacked Overlapping Cards */}
              <div className="hidden lg:block relative min-h-[380px] w-full">
                {throughLine.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <div
                      key={item.num}
                      ref={(el) => {
                        cardsRef.current[idx] = el;
                      }}
                      className="absolute inset-0 w-full"
                    >
                      <SpotlightCard
                        className="p-8 group border-neutral-800 bg-neutral-950/90 shadow-2xl shadow-black/80"
                        spotlightColor="rgba(37, 99, 235, 0.2)"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-xs font-bold text-blue-500 tracking-wider">
                                {item.num}
                              </span>
                              <span className="chip py-0.5 px-2.5 text-[11px] text-neutral-300 bg-neutral-900 border-neutral-800">
                                {item.tag}
                              </span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-blue-400">
                              <IconComp className="w-5 h-5" />
                            </div>
                          </div>

                          <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                            {item.title}
                          </h4>

                          <p className="text-sm text-neutral-400 leading-relaxed">
                            {item.summary}
                          </p>

                          <div className="mt-8 pt-6 border-t border-neutral-900 flex items-center justify-between text-xs font-mono text-neutral-500">
                            <span>Precision &amp; Modularity</span>
                            <span className="text-blue-500">Pillar 0{idx + 1} of 05</span>
                          </div>
                        </div>
                      </SpotlightCard>
                    </div>
                  );
                })}
              </div>

              {/* Mobile View: Clean Natural Stacked Cards with Fade-Up Reveals */}
              <div className="block lg:hidden space-y-4">
                {throughLine.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <motion.div
                      key={item.num}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ duration: 0.45, delay: idx * 0.05 }}
                    >
                      <SpotlightCard
                        className="p-5 sm:p-6 group hover:border-blue-600/30 transition-all duration-300"
                        spotlightColor="rgba(37, 99, 235, 0.16)"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2.5">
                              <span className="font-mono text-xs font-bold text-blue-400 tracking-wider">
                                {item.num}
                              </span>
                              <span className="chip py-0.5 px-2.5 text-[10px] text-neutral-300 bg-neutral-900 border-neutral-800">
                                {item.tag}
                              </span>
                            </div>
                            <div className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-blue-400">
                              <IconComp className="w-4 h-4" />
                            </div>
                          </div>

                          <h4 className="text-base sm:text-lg font-bold text-white tracking-tight mb-2">
                            {item.title}
                          </h4>

                          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                            {item.summary}
                          </p>

                          <div className="mt-4 pt-4 border-t border-neutral-900 flex items-center justify-between text-[11px] font-mono text-neutral-500">
                            <span>Pillar {item.num} of 05</span>
                            <span className="text-blue-500 font-medium">Core Architecture</span>
                          </div>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
