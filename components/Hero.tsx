"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type Variants } from "motion/react";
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

const containerVariants: Variants = {
  hidden: { opacity: 0 },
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
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollY, scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Parallax shift on hero portrait as user scrolls
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  // Fade out "Scroll to explore" indicator past 80px scroll
  const scrollIndicatorOpacity = useTransform(scrollY, [0, 80], [1, 0]);

  const domains = [
    { label: "Web Applications", icon: Layers, color: "text-blue-400" },
    { label: "Mobile Companion", icon: Smartphone, color: "text-blue-400" },
    { label: "IoT & Embedded C++", icon: Cpu, color: "text-emerald-400" },
    { label: "AI Integration", icon: Bot, color: "text-violet-400" },
    { label: "Developer Utilities", icon: Terminal, color: "text-amber-400" },
  ];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative overflow-hidden bg-black lg:flex lg:min-h-[100svh] lg:items-center"
    >
      {/* Background / Left Side Hero Portrait with Parallax and Scale */}
      <motion.div
        style={{ y: portraitY, scale: portraitScale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full pt-20 lg:absolute lg:inset-0 lg:pt-0 pointer-events-none will-change-transform"
      >
        {/* Desktop View: Full-bleed image across background, left-aligned, right side pure black */}
        <div className="hidden lg:block relative w-full h-full">
          <Image
            src="/images/hero-portrait-v4.png"
            alt="Portrait of Venuja Silva"
            fill
            priority
            className="object-cover object-left"
            sizes="(min-width: 1024px) 100vw, 0px"
          />
        </div>

        {/* Mobile View: 16:9 aspect image showing Venuja clearly on top */}
        <div className="block lg:hidden relative w-full aspect-video">
          <Image
            src="/images/hero-portrait-v4.png"
            alt="Portrait of Venuja Silva"
            fill
            priority
            className="object-cover object-[20%_center]"
            sizes="(max-width: 1023px) 100vw, 0px"
          />
        </div>
      </motion.div>

      {/* Hero Content Container with Staggered Entrance */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 pt-6 sm:pt-10 pb-16 sm:pb-20 md:px-10 lg:py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:ml-[50%] lg:pl-6 xl:ml-[48%] xl:pl-10"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: "2rem" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rule-accent"
            />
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

          {/* Pill CTA Buttons & Socials */}
          <motion.div
            variants={itemVariants}
            className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3"
          >
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="w-full sm:w-auto justify-center bg-blue-600 hover:bg-blue-500 text-white rounded-full px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase group inline-flex items-center gap-2 transition-all duration-300 shadow-lg shadow-blue-600/25"
            >
              Explore My Work
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="w-full sm:w-auto justify-center border border-neutral-800 hover:border-blue-600 hover:bg-blue-600/10 text-neutral-200 hover:text-white rounded-full px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-2 transition-all duration-300"
            >
              Let&apos;s Connect
            </motion.a>

            {/* Social Icons */}
            <div className="flex items-center justify-center w-full sm:w-auto gap-2 pt-1 sm:pt-0 sm:pl-2">
              <motion.a
                whileHover={{ scale: 1.15, rotate: 6 }}
                whileTap={{ scale: 0.92 }}
                href="https://github.com/venujatech-byte"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-blue-600/50 transition-colors"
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
                className="p-3 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-blue-600/50 transition-colors"
                aria-label="Venuja Silva LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Technology Domains Chip Strip with Individual Stagger & Hover Bounce */}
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
                  className="chip gap-2 text-xs cursor-default"
                >
                  <IconComponent className={`w-3.5 h-3.5 ${domain.color}`} />
                  <span>{domain.label}</span>
                </motion.span>
              );
            })}
          </motion.div>

          {/* Scroll to explore (Fades out past 80px scroll) */}
          <motion.div
            variants={itemVariants}
            style={{ opacity: scrollIndicatorOpacity }}
            className="mt-10 sm:mt-12"
          >
            <a
              href="#about"
              className="text-neutral-500 hover:text-neutral-300 inline-flex items-center gap-2 text-[0.62rem] tracking-[0.22em] uppercase transition-colors group"
            >
              <span>Scroll to explore</span>
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              >
                <ArrowDown className="w-3.5 h-3.5 text-blue-500 group-hover:text-blue-400" />
              </motion.div>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
