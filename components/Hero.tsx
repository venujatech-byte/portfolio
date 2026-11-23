"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { motion, type Variants } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ArrowDown,
  Layers,
  Cpu,
  Smartphone,
  Terminal,
  Bot,
} from "lucide-react";
import { Github, Linkedin } from "@/components/BrandIcons";
import MaskedTextReveal from "@/components/motion/MaskedTextReveal";
import { useScrollEngine } from "@/components/motion/SmoothScrollEngine";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const containerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const { scrollTo } = useScrollEngine();
  const heroWrapperRef = useRef<HTMLElement>(null);
  const pinnedStageRef = useRef<HTMLDivElement>(null);
  const portraitContainerRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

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
          heroWrapperRef.current &&
          pinnedStageRef.current &&
          heroContentRef.current
        ) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: heroWrapperRef.current,
              start: "top top",
              end: "+=180%",
              pin: pinnedStageRef.current,
              pinSpacing: true,
              scrub: 1.4,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              snap: {
                snapTo: [0, 0.55, 1],
                duration: { min: 0.3, max: 0.65 },
                ease: "power2.out",
              },
              onToggle: (self) => {
                if (portraitContainerRef.current) {
                  portraitContainerRef.current.style.willChange = self.isActive
                    ? "transform, opacity"
                    : "auto";
                }
              },
            },
          });

          // 0% -> 35%: Hero headline + subtitle scale down and fade upward cleanly via autoAlpha
          if (scrollIndicatorRef.current) {
            tl.to(
              scrollIndicatorRef.current,
              { autoAlpha: 0, y: -10, duration: 0.2, ease: "power2.out" },
              0
            );
          }

          tl.to(
            heroContentRef.current,
            {
              y: -50,
              autoAlpha: 0,
              scale: 0.96,
              duration: 0.45,
              ease: "power2.inOut",
              pointerEvents: "none",
            },
            0
          );

          // 35% -> 75%: Portrait scales and shifts, revealing the Role & Domain Statement
          if (portraitContainerRef.current) {
            tl.to(
              portraitContainerRef.current,
              {
                scale: 1.08,
                duration: 0.5,
                ease: "power2.out",
              },
              0.35
            );
          }

          if (statementRef.current) {
            tl.fromTo(
              statementRef.current,
              { autoAlpha: 0, y: 40, scale: 0.98 },
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.45,
                ease: "power2.out",
                pointerEvents: "auto",
              },
              0.35
            );
          }

          // 75% -> 100%: Clean clip-path wipe transition releasing smoothly into 01 - About Me
          tl.to(
            pinnedStageRef.current,
            {
              clipPath: "inset(0% 0% 5% 0%)",
              opacity: 0.88,
              duration: 0.3,
              ease: "power2.inOut",
            },
            0.75
          );
        }
      }
    );

    return () => mm.revert();
  }, []);

  const domains = [
    { label: "Web Applications", icon: Layers, color: "text-blue-400" },
    { label: "Mobile Companion", icon: Smartphone, color: "text-blue-400" },
    { label: "IoT & Embedded C++", icon: Cpu, color: "text-emerald-400" },
    { label: "AI Integration", icon: Bot, color: "text-violet-400" },
    { label: "Developer Utilities", icon: Terminal, color: "text-amber-400" },
  ];

  return (
    <section
      ref={heroWrapperRef}
      id="hero"
      className="relative bg-black"
    >
      {/* Pinned Stage Container (Desktop pins here, mobile scrolls naturally) */}
      <div
        ref={pinnedStageRef}
        className="relative overflow-hidden w-full min-h-[100dvh] flex items-center justify-center bg-black"
      >
        {/* Single Responsive Hero Portrait with Dark Scrim on Mobile */}
        <div
          ref={portraitContainerRef}
          className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
        >
          <div className="relative w-full h-full">
            <Image
              src="/images/hero-portrait-v4.png"
              alt="Portrait of Venuja Silva"
              fill
              priority
              sizes="100vw"
              className="object-cover object-top sm:object-center lg:object-left opacity-35 sm:opacity-45 lg:opacity-100"
            />
            {/* Mobile dark bottom-to-top gradient scrim ensuring >= 4.5:1 text contrast */}
            <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black/40" />
            {/* Desktop Left-to-Right subtle vignette */}
            <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent w-1/3" />
          </div>
        </div>

        {/* Primary Hero Content Container */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 pt-20 sm:pt-24 pb-16 sm:pb-20 md:px-10 lg:py-32">
          <div
            ref={heroContentRef}
            className="lg:ml-[50%] lg:pl-6 xl:ml-[48%] xl:pl-10"
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Eyebrow */}
              <motion.div variants={itemVariants} className="flex items-center gap-3">
                <span className="w-8 h-[1px] bg-blue-600 inline-block" />
                <span className="eyebrow">Venuja Silva</span>
              </motion.div>

              {/* Masked Headline Reveal */}
              <div className="mt-4 sm:mt-6">
                <MaskedTextReveal delay={0.15}>
                  <h1 className="text-3xl sm:text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08]">
                    Hi, I&apos;m Venuja Silva.
                  </h1>
                </MaskedTextReveal>
              </div>

              {/* Masked Subtitle Reveal */}
              <div className="mt-4 sm:mt-6">
                <MaskedTextReveal delay={0.25}>
                  <p className="text-neutral-300 font-mono text-xs sm:text-sm tracking-wide leading-relaxed">
                    Team Leader &amp; Full-Stack Engineer @ Vendly.lk
                    <span className="text-blue-500 mx-2 hidden sm:inline">|</span>
                    <br className="sm:hidden" />
                    IoT &amp; Systems Developer
                  </p>
                </MaskedTextReveal>
              </div>

              {/* Bio text */}
              <motion.p
                variants={itemVariants}
                className="text-neutral-400 mt-4 sm:mt-6 max-w-xl text-xs sm:text-sm md:text-base leading-relaxed"
              >
                Building intelligent software, connected hardware systems, and practical digital solutions.
                Specialized in component-driven web platforms, low-level ESP32 firmware, and developer automation.
              </motion.p>

              {/* Pill CTA Buttons & Socials (Intercepted via Lenis smooth scroll) */}
              <motion.div
                variants={itemVariants}
                className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto"
              >
                <button
                  type="button"
                  onClick={() => scrollTo("#projects")}
                  className="min-h-[44px] w-full sm:w-auto justify-center bg-blue-600 hover:bg-blue-500 text-white rounded-full px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase group inline-flex items-center gap-2 transition-all duration-300 shadow-lg shadow-blue-600/25 cursor-pointer"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("#contact")}
                  className="min-h-[44px] w-full sm:w-auto justify-center border border-neutral-800 hover:border-blue-600 hover:bg-blue-600/10 text-neutral-200 hover:text-white rounded-full px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-2 transition-all duration-300 cursor-pointer"
                >
                  Let&apos;s Connect
                </button>

                {/* Social Icons */}
                <div className="flex items-center justify-center gap-2 pt-2 sm:pt-0 sm:pl-2">
                  <motion.a
                    whileHover={{ scale: 1.15, rotate: 6 }}
                    whileTap={{ scale: 0.92 }}
                    href="https://github.com/venujatech-byte"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center p-3 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-blue-600/50 transition-colors"
                    aria-label="Venuja Silva GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.15, rotate: -6 }}
                    whileTap={{ scale: 0.92 }}
                    href="https://www.linkedin.com/in/contact-venuja-silva"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center p-3 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-blue-600/50 transition-colors"
                    aria-label="Venuja Silva LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </motion.a>
                </div>
              </motion.div>

              {/* Technology Domains Chip Strip */}
              <motion.div
                variants={itemVariants}
                className="mt-8 sm:mt-10 flex flex-wrap items-center gap-2"
              >
                {domains.map((domain) => {
                  const IconComponent = domain.icon;
                  return (
                    <motion.span
                      key={domain.label}
                      whileHover={{ scale: 1.07, y: -2 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="chip gap-2 text-xs cursor-default min-h-[36px]"
                    >
                      <IconComponent className={`w-3.5 h-3.5 ${domain.color}`} />
                      <span>{domain.label}</span>
                    </motion.span>
                  );
                })}
              </motion.div>

              {/* Mobile Core Focus Statement Block (< 1024px) */}
              <motion.div
                variants={itemVariants}
                className="lg:hidden mt-8 p-5 sm:p-6 rounded-2xl border border-neutral-900 bg-neutral-950/80 backdrop-blur-sm"
              >
                <div className="inline-flex items-center gap-2.5 mb-2.5">
                  <span className="w-5 h-[1px] bg-blue-500" />
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-blue-400">
                    Core Focus &amp; Architecture
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                  Full-Stack Architecture <span className="text-blue-500">•</span> Rust Systems <span className="text-blue-500">•</span> Embedded IoT
                </h2>
                <p className="text-xs sm:text-sm font-mono text-neutral-400 leading-relaxed mt-2">
                  Bridging bare-metal firmware, high-performance network clients, and production-grade reactive interfaces.
                </p>
              </motion.div>

              {/* Scroll to explore (Lenis-intercepted) */}
              <div
                ref={scrollIndicatorRef}
                className="mt-8 sm:mt-12"
              >
                <button
                  type="button"
                  onClick={() => scrollTo("#about")}
                  className="text-neutral-500 hover:text-neutral-300 inline-flex items-center gap-2 text-[0.62rem] tracking-[0.22em] uppercase transition-colors group cursor-pointer min-h-[44px]"
                >
                  <span>Scroll to explore</span>
                  <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                  >
                    <ArrowDown className="w-3.5 h-3.5 text-blue-500 group-hover:text-blue-400" />
                  </motion.div>
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Choreographed Role & Domain Statement (reveals dynamically on desktop scroll) */}
        <div
          ref={statementRef}
          className="hidden lg:flex flex-col justify-center items-start absolute inset-0 z-20 pointer-events-none opacity-0"
        >
          <div className="max-w-7xl mx-auto w-full px-10">
            <div className="lg:ml-[50%] lg:pl-6 xl:ml-[48%] xl:pl-10 space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-[1px] bg-blue-500" />
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-blue-400">
                  Core Focus &amp; Architecture
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                Full-Stack Architecture <span className="text-blue-500">•</span><br />
                Rust Systems <span className="text-blue-500">•</span><br />
                Embedded IoT
              </h2>
              <p className="text-sm font-mono text-neutral-400 max-w-lg leading-relaxed pt-2">
                Bridging bare-metal firmware, high-performance network clients, and production-grade reactive interfaces.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
