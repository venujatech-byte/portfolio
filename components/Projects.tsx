"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import {
  Layers,
  X,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Users,
  Terminal,
  Activity,
  ChevronDown,
  Cpu,
} from "lucide-react";
import { Github } from "@/components/BrandIcons";
import { useFilter } from "@/components/FilterContext";
import { useScrollEngine } from "@/components/motion/SmoothScrollEngine";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type FilterCategory = "All" | "Web" | "Mobile" | "AI" | "IoT" | "Developer Tools";

const filterOptions: FilterCategory[] = [
  "All",
  "Web",
  "Mobile",
  "AI",
  "IoT",
  "Developer Tools",
];

// 6 Core Flagship Projects for the Default Pinned Scroll-Choreographed Showcase
const FLAGSHIP_IDS = [
  "vendly-lk",
  "netray",
  "fedora-theme-tailor",
  "droidm",
  "droidpc",
  "orderflow-project",
];

export function getProjectAppUrl(id: string, slug: string): string {
  switch (id) {
    case "vendly-lk":
      return "vendly-lk.vercel.app";
    case "netray":
      return "netray://tun0";
    case "fedora-theme-tailor":
      return "fedora-tailor.local";
    case "droidm":
      return "droidm://adb";
    case "droidpc":
      return "droidpc://wayland";
    case "orderflow-project":
      return "orderflow.app";
    default:
      return `${slug}.local`;
  }
}

export function getProjectArchitectureHighlight(proj: Project): string {
  if (proj.id === "vendly-lk") return "React • Flask • Firebase • AWS";
  if (proj.id === "netray") return "Rust • Iced GUI • Linux TUN • Xray";
  if (proj.id === "fedora-theme-tailor") return "Tauri v2 • Rust • React • GTK4";
  if (proj.id === "droidm") return "Rust • egui • ADB • Scrcpy";
  if (proj.id === "droidpc") return "Rust • LXC Containers • Wayland • DMA-BUF";
  if (proj.id === "orderflow-project") return "Python • MySQL • Webhooks • REST";
  return proj.technologies.slice(0, 4).join(" • ");
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [showAllGrid, setShowAllGrid] = useState(false);
  const { selectedSkill, clearSkillFilter } = useFilter();
  const { scrollTo } = useScrollEngine();

  // Interactive state for Fedora Theme Tailor inside pinned preview
  const [fedoraAccent, setFedoraAccent] = useState<"blue" | "emerald" | "amber">("blue");
  const [fedoraDark, setFedoraDark] = useState(true);

  const stageWrapperRef = useRef<HTMLDivElement>(null);
  const pinnedStageRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerInstanceRef = useRef<ScrollTrigger | null>(null);

  // Filtered list matching category + skill search
  const filteredProjects = useMemo(() => {
    let result = projects;

    if (activeFilter !== "All") {
      result = result.filter((project) =>
        project.filterCategories.includes(
          activeFilter as "Web" | "Mobile" | "AI" | "IoT" | "Developer Tools"
        )
      );
    }

    if (selectedSkill) {
      const q = selectedSkill.toLowerCase();
      result = result.filter(
        (project) =>
          project.technologies.some((tech) => tech.toLowerCase().includes(q)) ||
          project.title.toLowerCase().includes(q) ||
          project.shortDescription.toLowerCase().includes(q)
      );
    }

    return result;
  }, [activeFilter, selectedSkill]);

  // Dynamic list for the pinned stage: uses filtered subset when a filter is active
  const showcasedProjects = useMemo(() => {
    if (selectedSkill || activeFilter !== "All") {
      return filteredProjects;
    }
    return FLAGSHIP_IDS.map((id) => projects.find((p) => p.id === id)).filter(
      Boolean
    ) as Project[];
  }, [selectedSkill, activeFilter, filteredProjects]);

  // Reset active index during render whenever filter criteria changes
  const [prevFilterKey, setPrevFilterKey] = useState<string>(
    `${activeFilter}-${selectedSkill || ""}`
  );
  const currentFilterKey = `${activeFilter}-${selectedSkill || ""}`;
  if (prevFilterKey !== currentFilterKey) {
    setPrevFilterKey(currentFilterKey);
    setActiveProjectIndex(0);
  }

  // GSAP ScrollTrigger Pinned Stage 3 with dynamic filter sync & snap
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

        const count = showcasedProjects.length;

        if (
          isDesktop &&
          stageWrapperRef.current &&
          pinnedStageRef.current &&
          count > 1
        ) {
          // Initialize slide positions with GPU acceleration: slide 0 visible, subsequent slides clipped from bottom
          slidesRef.current.forEach((slide, i) => {
            if (!slide) return;
            if (i === 0) {
              gsap.set(slide, {
                clipPath: "inset(0% 0% 0% 0%)",
                autoAlpha: 1,
                zIndex: 1,
                willChange: "clip-path, transform",
                backfaceVisibility: "hidden",
              });
            } else {
              gsap.set(slide, {
                clipPath: "inset(100% 0% 0% 0%)",
                autoAlpha: 1,
                zIndex: i + 1,
                willChange: "clip-path, transform",
                backfaceVisibility: "hidden",
              });
            }
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stageWrapperRef.current,
              start: "top 8%",
              end: `+=${count * 140}%`,
              pin: pinnedStageRef.current,
              pinSpacing: true,
              scrub: 1.4,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              snap: {
                snapTo: 1 / (count - 1),
                duration: { min: 0.3, max: 0.7 },
                ease: "power2.out",
              },
              onUpdate: (self) => {
                const idx = Math.min(
                  count - 1,
                  Math.max(0, Math.round(self.progress * (count - 1)))
                );
                setActiveProjectIndex(idx);
              },
            },
          });

          scrollTriggerInstanceRef.current = tl.scrollTrigger ?? null;

          // Non-overlapping curtain wipes with dwell window per project
          const slotSize = 1 / (count - 1);
          for (let i = 1; i < count; i++) {
            const slide = slidesRef.current[i];
            if (slide) {
              const wipeStart = (i - 1) * slotSize + slotSize * 0.4;
              const wipeDuration = slotSize * 0.6;

              tl.to(
                slide,
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  ease: "power2.inOut",
                  duration: wipeDuration,
                },
                wipeStart
              );
            }
          }

          ScrollTrigger.refresh();
        } else if (count <= 1 && pinnedStageRef.current) {
          // If only 1 project matches, ensure full visibility without pin-spacer
          if (slidesRef.current[0]) {
            gsap.set(slidesRef.current[0], { clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1, zIndex: 1 });
          }
          ScrollTrigger.refresh();
        }
      }
    );

    return () => {
      scrollTriggerInstanceRef.current = null;
      mm.revert();
    };
  }, [showcasedProjects]);

  // Jump smoothly via Lenis to a specific project in the pinned timeline
  const handleJumpToProject = (index: number) => {
    setActiveProjectIndex(index);
    if (scrollTriggerInstanceRef.current && showcasedProjects.length > 1) {
      const st = scrollTriggerInstanceRef.current;
      const count = showcasedProjects.length;
      const progressTarget = index / (count - 1);
      const targetScroll = st.start + progressTarget * (st.end - st.start) + 2;
      scrollTo(targetScroll);
    }
  };

  const activeProject = showcasedProjects[activeProjectIndex] || showcasedProjects[0];
  const activeVisibleTech = activeProject ? activeProject.technologies.slice(0, 5) : [];
  const activeRemainingTech = activeProject ? activeProject.technologies.length - activeVisibleTech.length : 0;

  return (
    <section id="projects" className="py-20 md:py-28 relative bg-black scroll-mt-20 lg:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 md:mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-blue-600 inline-block" />
            <span className="eyebrow">03 — Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05]">
            Selected Projects &amp; <span className="text-blue-500">Systems</span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl mt-4 leading-relaxed">
            Real software and hardware projects spanning full-stack web platforms,
            embedded microcontrollers, desktop productivity tools, and cloud alerting pipelines.
          </p>
        </motion.div>

        {/* Prominent Active Skill Filter Banner */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-start sm:justify-center mb-8"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-blue-600/10 border border-blue-500/30 text-xs font-mono text-blue-300 shadow-sm shadow-blue-500/10">
                <span>Filtered by:</span>
                <span className="font-bold text-white bg-blue-600 px-2.5 py-0.5 rounded-full text-[11px]">
                  {selectedSkill}
                </span>
                <span className="text-neutral-500">•</span>
                <span className="text-neutral-400">
                  {showcasedProjects.length} {showcasedProjects.length === 1 ? "project" : "projects"} found
                </span>
                <button
                  type="button"
                  onClick={clearSkillFilter}
                  className="inline-flex items-center gap-1 ml-2 text-neutral-400 hover:text-white transition-colors cursor-pointer bg-neutral-900 px-2 py-0.5 rounded-full border border-neutral-800"
                  title="Clear technology filter"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear Filter</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================================================== */}
        {/* DESKTOP PINNED STAGE: Pinned Single-Viewport Flagship Showcase */}
        {/* ============================================================== */}
        {activeProject ? (
          <div ref={stageWrapperRef} className="hidden lg:block relative pt-2 pb-12">
            <div
              ref={pinnedStageRef}
              className="w-full rounded-3xl border border-neutral-800 bg-neutral-950/90 shadow-2xl shadow-black/90 p-8 xl:p-10 flex flex-col justify-between min-h-[580px] xl:min-h-[620px]"
            >
              {/* Top Stage Layout: Left Panel Info + Right Panel Visual Stage */}
              <div className="grid grid-cols-12 gap-10 items-center">
                {/* Left Panel: Dynamic Project Info & Meta */}
                <div className="col-span-5 flex flex-col justify-between space-y-6">
                  <div>
                    {/* Fixed Non-Wrapping Step Badge & Distinct Category Pills */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="whitespace-nowrap shrink-0 font-mono text-xs font-bold text-blue-400 px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-500/25">
                        0{activeProjectIndex + 1} / 0{showcasedProjects.length}
                      </span>
                      <span className="whitespace-nowrap shrink-0 chip py-0.5 px-2.5 text-[11px] bg-neutral-900 border-neutral-800 text-neutral-300">
                        {activeProject.category}
                      </span>
                      {activeProject.badge && (
                        <span className="whitespace-nowrap shrink-0 chip py-0.5 px-2.5 text-[10px] bg-blue-600/10 border-blue-500/30 text-blue-300 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                          {activeProject.badge}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl xl:text-3xl font-bold text-white tracking-tight leading-tight mb-3">
                      {activeProject.title}
                    </h3>

                    {/* Role highlight */}
                    {activeProject.role && (
                      <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 mb-4 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                        <Users className="w-3.5 h-3.5" />
                        <span>{activeProject.role}</span>
                      </div>
                    )}

                    {/* Description */}
                    <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed mb-6">
                      {activeProject.shortDescription}
                    </p>

                    {/* Capped 4-5 Core Tech Badges + N more */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-6">
                      {activeVisibleTech.map((tech) => (
                        <span key={tech} className="chip text-xs">
                          {tech}
                        </span>
                      ))}
                      {activeRemainingTech > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(activeProject)}
                          className="chip text-xs border-blue-600/30 text-blue-400 hover:text-white hover:border-blue-500 transition-colors cursor-pointer"
                        >
                          +{activeRemainingTech} more in architecture
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Clean Action Hierarchy: Prominent CTA + Compact Ghost Buttons */}
                  <div className="flex flex-col gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(activeProject)}
                      className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs tracking-wider uppercase transition-all shadow-md shadow-blue-600/25 cursor-pointer w-full sm:w-auto self-start hover:-translate-y-0.5"
                    >
                      <span>Inspect Architecture</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      {activeProject.links
                        .filter((l) => l.type !== "details")
                        .map((link) => (
                          <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono text-neutral-300 hover:text-white bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-800 transition-colors"
                          >
                            {link.type === "live" ? (
                              <ArrowUpRight className="w-3 h-3 text-blue-400" />
                            ) : (
                              <Github className="w-3 h-3 text-neutral-400" />
                            )}
                            <span>{link.label}</span>
                          </a>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Right Panel: Sleek Precision-Engineered Window Frame */}
                <div className="col-span-7">
                  <div className="relative w-full rounded-2xl overflow-hidden border border-neutral-800 bg-[#070707] shadow-2xl shadow-black/90 flex flex-col">
                    {/* Top App / Browser Chrome Bar */}
                    <div className="h-9 px-4 border-b border-neutral-800/80 bg-neutral-900/60 flex items-center justify-between text-xs font-mono text-neutral-400 select-none">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-neutral-700/80 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-neutral-700/80 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-neutral-700/80 inline-block" />
                      </div>

                      <div className="px-3 py-0.5 rounded-md bg-neutral-950/80 border border-neutral-800/80 text-[10px] text-neutral-400 flex items-center gap-1.5 font-mono">
                        <span className="text-blue-500">https://</span>
                        <span>{getProjectAppUrl(activeProject.id, activeProject.slug)}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(activeProject)}
                        className="text-[10px] text-neutral-400 hover:text-blue-400 transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <span>Inspect</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Center Preview Stage */}
                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#060606]">
                      {showcasedProjects.map((proj, idx) => {
                        const isVendly = proj.id === "vendly-lk";
                        const isNetray = proj.id === "netray";
                        const isFedora = proj.id === "fedora-theme-tailor";
                        const isDroidm = proj.id === "droidm";
                        const isDroidpc = proj.id === "droidpc";
                        const isOrderflow = proj.id === "orderflow-project";

                        return (
                          <div
                            key={proj.id}
                            ref={(el) => {
                              slidesRef.current[idx] = el;
                            }}
                            className="absolute inset-0 w-full h-full bg-[#060606] cursor-pointer"
                            onClick={() => setSelectedProject(proj)}
                          >
                            {/* Slide: Vendly.lk */}
                            {isVendly && (
                              <div className="relative w-full h-full p-4 flex flex-col justify-between">
                                <div className="relative w-full h-full rounded-xl overflow-hidden">
                                  <Image
                                    src={proj.image}
                                    alt={proj.title}
                                    fill
                                    className="object-contain p-2"
                                    sizes="600px"
                                    priority
                                  />
                                  {/* Subtle Bottom Vignette Gradient Mask to integrate bright screenshots */}
                                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#060606] via-[#060606]/40 to-transparent pointer-events-none" />
                                </div>
                                <div className="absolute top-4 left-4 flex items-center gap-2">
                                  <span className="chip text-[11px] bg-black/90 text-blue-400 border-neutral-800">
                                    ★ SME Commerce Platform
                                  </span>
                                </div>
                              </div>
                            )}

                            {/* Slide: Netray Terminal HUD */}
                            {isNetray && (
                              <div className="relative w-full h-full p-6 flex flex-col justify-between bg-black/95 font-mono">
                                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                                  <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
                                    <Terminal className="w-4 h-4" />
                                    <span>netray-daemon :: vless-xtls</span>
                                  </div>
                                  <div className="flex items-center gap-1.5 text-emerald-400 text-xs">
                                    <Activity className="w-3.5 h-3.5 animate-pulse" />
                                    <span>28ms latency • 0% drop</span>
                                  </div>
                                </div>
                                <div className="space-y-2 py-4 text-xs text-neutral-300">
                                  <div className="text-neutral-400">[tun0] State: UP | mtu: 1500 | ipv4: 10.0.0.2/24</div>
                                  <div className="text-blue-400">[core] Xray-core daemon spawned PID 4192 (zero-copy Rust)</div>
                                  <div className="text-emerald-400">[handshake] VLESS XTLS-Reality verification completed</div>
                                  <div className="text-neutral-400">[gnome-proxy] gsettings set org.gnome.system.proxy mode &apos;manual&apos;</div>
                                  <div className="text-neutral-500">[stats] RX: 42.8 MB/s | TX: 12.1 MB/s | CPU: 0.1%</div>
                                </div>
                                <div className="flex items-center justify-between pt-3 border-t border-neutral-900 text-[11px] text-neutral-400">
                                  <span className="text-blue-400 font-semibold">Native Linux TUN • Rust Systems</span>
                                  <span className="text-neutral-500">Iced GUI Toolkit</span>
                                </div>
                              </div>
                            )}

                            {/* Slide: Fedora Theme Tailor Interactive Switcher */}
                            {isFedora && (
                              <div
                                className={`relative w-full h-full p-6 flex flex-col justify-between transition-colors duration-300 ${
                                  fedoraDark ? "bg-[#0c0e12]" : "bg-[#f4f5f8]"
                                }`}
                              >
                                <div className="flex items-center justify-between border-b border-neutral-800/60 pb-3">
                                  <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                                    <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                                    <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                                    <span
                                      className={`text-xs font-mono ml-2 ${
                                        fedoraDark ? "text-neutral-300" : "text-neutral-800"
                                      }`}
                                    >
                                      Fedora Theme Tailor (Tauri v2 + GTK4 Preview)
                                    </span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setFedoraDark(!fedoraDark);
                                    }}
                                    className="text-xs font-mono px-2 py-1 rounded border border-neutral-700 text-neutral-300 hover:text-white cursor-pointer"
                                  >
                                    {fedoraDark ? "Dark Mode" : "Light Mode"}
                                  </button>
                                </div>

                                <div className="flex flex-col items-center justify-center py-6">
                                  <div
                                    className={`px-4 py-2 rounded-xl text-sm font-semibold mb-3 transition-all ${
                                      fedoraAccent === "blue"
                                        ? "bg-blue-600 text-white"
                                        : fedoraAccent === "emerald"
                                        ? "bg-emerald-600 text-white"
                                        : "bg-amber-600 text-white"
                                    }`}
                                  >
                                    Applied GTK Accent: {fedoraAccent}
                                  </div>
                                  <div
                                    className="flex items-center gap-3"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    {(["blue", "emerald", "amber"] as const).map((color) => (
                                      <button
                                        type="button"
                                        key={color}
                                        onClick={() => setFedoraAccent(color)}
                                        className={`w-7 h-7 rounded-full transition-transform cursor-pointer ${
                                          color === "blue"
                                            ? "bg-blue-500"
                                            : color === "emerald"
                                            ? "bg-emerald-500"
                                            : "bg-amber-500"
                                        } ${
                                          fedoraAccent === color
                                            ? "scale-125 ring-2 ring-white"
                                            : "opacity-70 hover:opacity-100"
                                        }`}
                                        title={`Select ${color} accent`}
                                      />
                                    ))}
                                  </div>
                                </div>

                                <div className="text-center text-xs font-mono text-neutral-500">
                                  Live GTK Preview • Real-time theme generator
                                </div>
                              </div>
                            )}

                            {/* Slide: droidm Scrcpy Mirroring HUD */}
                            {isDroidm && (
                              <div className="relative w-full h-full p-6 flex flex-col justify-between bg-black/95 font-mono">
                                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                                  <span className="text-emerald-400 font-bold text-xs flex items-center gap-2">
                                    <Cpu className="w-4 h-4" /> droidm :: adb-bridge
                                  </span>
                                  <span className="chip py-0 px-2 text-[10px] bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                                    Connected: Pixel 8 [USB-3]
                                  </span>
                                </div>
                                <div className="space-y-2 py-4 text-xs text-neutral-300">
                                  <div className="text-neutral-400">[scrcpy] Zero-copy video pipeline initialized @ 1080x2400</div>
                                  <div className="text-emerald-400">[wireless] mDNS pairing service listening on port 5555</div>
                                  <div className="text-blue-400">[logcat] Ring buffer active: 0 packet drops</div>
                                  <div className="text-neutral-400">[memory] egui GUI heap usage: 14.8 MB</div>
                                </div>
                                <div className="flex items-center justify-between pt-3 border-t border-neutral-900 text-[11px] text-neutral-400">
                                  <span className="text-emerald-400 font-semibold">Immediate Mode GUI (Rust egui)</span>
                                  <span className="text-neutral-500">Fast Subprocess Supervision</span>
                                </div>
                              </div>
                            )}

                            {/* Slide: Droidpc Zero-Copy Runtime Diagram */}
                            {isDroidpc && (
                              <div className="relative w-full h-full p-6 flex flex-col justify-between bg-black/95 font-mono">
                                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                                  <span className="text-purple-400 font-bold text-xs flex items-center gap-2">
                                    <Layers className="w-4 h-4" /> Droidpc :: Wayland Container
                                  </span>
                                  <span className="chip py-0 px-2 text-[10px] bg-purple-500/10 text-purple-400 border-purple-500/20">
                                    Latency: 1.8ms (evdev)
                                  </span>
                                </div>
                                <div className="space-y-2 py-4 text-xs text-neutral-300">
                                  <div className="text-purple-400">[container] LineageOS user-space mounted via mount namespaces</div>
                                  <div className="text-neutral-400">[graphics] DMA-BUF hardware frame pass-through to Wayland</div>
                                  <div className="text-emerald-400">[kernel] Shared host Linux kernel (zero VM virtualization overhead)</div>
                                  <div className="text-neutral-400">[input] Virtual uinput device injected for native gaming mapping</div>
                                </div>
                                <div className="flex items-center justify-between pt-3 border-t border-neutral-900 text-[11px] text-neutral-400">
                                  <span className="text-purple-400 font-semibold">Rust Container Systems Architecture</span>
                                  <span className="text-neutral-500">Wayland DMA-BUF</span>
                                </div>
                              </div>
                            )}

                            {/* Slide: Orderflow Self-Order Bot Flow */}
                            {isOrderflow && (
                              <div className="relative w-full h-full p-6 flex flex-col justify-between bg-black/95 font-mono">
                                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                                  <span className="text-blue-400 font-bold text-xs flex items-center gap-2">
                                    <Sparkles className="w-4 h-4" /> Orderflow :: Automation Pipeline
                                  </span>
                                  <span className="chip py-0 px-2 text-[10px] bg-blue-500/10 text-blue-400 border-blue-500/20">
                                    Webhook Status: Active
                                  </span>
                                </div>
                              </div>
                            )}

                            {/* Slide: Standard Image Showcase for any other filtered project */}
                            {!isVendly && !isNetray && !isFedora && !isDroidm && !isDroidpc && !isOrderflow && (
                              <div className="relative w-full h-full p-4 flex flex-col justify-between">
                                <div className="relative w-full h-full rounded-xl overflow-hidden">
                                  <Image
                                    src={proj.image}
                                    alt={proj.title}
                                    fill
                                    className="object-contain p-2"
                                    sizes="600px"
                                  />
                                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#060606] via-[#060606]/40 to-transparent pointer-events-none" />
                                </div>
                                <div className="absolute top-4 left-4 flex items-center gap-2">
                                  <span className="chip text-[11px] bg-black/90 text-blue-400 border-neutral-800">
                                    {proj.category}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Tight Clean Footer Bar with Project-Specific Tagline */}
                    <div className="h-10 px-4 border-t border-neutral-800/80 bg-neutral-950 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2 text-neutral-400 text-[11px] truncate mr-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block shrink-0" />
                        <span className="text-neutral-300 font-semibold truncate">
                          {getProjectArchitectureHighlight(activeProject)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(activeProject)}
                        className="text-[11px] text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 shrink-0 cursor-pointer group"
                      >
                        <span className="hidden sm:inline">Click to inspect</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Navigation Rail: Clickable Project Tabs & Offset Jumper */}
              {showcasedProjects.length > 1 && (
                <div className="mt-8 pt-6 border-t border-neutral-900 flex items-center justify-between gap-2 overflow-x-auto scrollbar-none">
                  <div className="flex items-center gap-2">
                    {showcasedProjects.map((p, idx) => {
                      const isActive = activeProjectIndex === idx;
                      const shortName = p.title.split("–")[0].split("-")[0].trim();

                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => handleJumpToProject(idx)}
                          className={`group flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                            isActive
                              ? "bg-blue-600 text-white shadow-sm shadow-blue-500/30"
                              : "bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 border border-neutral-800"
                          }`}
                        >
                          <span className={isActive ? "text-white" : "text-blue-500"}>
                            0{idx + 1}
                          </span>
                          <span className="font-sans font-medium">{shortName}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="text-xs font-mono text-neutral-500 shrink-0 hidden sm:block">
                    Scroll to scrub curtain wipes or click tabs
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : null}

        {/* ============================================================== */}
        {/* MOBILE & ALL-PROJECTS VIEW (Responsive Grid & Filtering)       */}
        {/* ============================================================== */}
        <div className="mt-8 lg:mt-12">
          {/* Header & Toggle for Complete Engineering Portfolio */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pt-6 border-t border-neutral-900">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                All Engineering Systems &amp; Projects
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                Explore all 11 projects across Web, Mobile, IoT hardware, and Developer Tools.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAllGrid(!showAllGrid)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-800 bg-neutral-950 text-xs font-semibold text-neutral-300 hover:text-white hover:border-neutral-700 transition-colors w-fit cursor-pointer"
            >
              <span>{showAllGrid ? "Collapse Grid" : "Browse All Projects"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  showAllGrid ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {/* Visible on Mobile by default, or on Desktop when toggled */}
          <div className={`${showAllGrid ? "block" : "block lg:hidden"}`}>
            {/* Filter Navigation Bar */}
            <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex items-center justify-start sm:justify-center mb-6 overflow-x-auto pb-2 scrollbar-none">
              <div className="flex items-center gap-1.5 p-1 rounded-full border border-neutral-900 bg-neutral-950/80">
                {filterOptions.map((category) => {
                  const isActive = activeFilter === category;
                  return (
                    <button
                      key={category}
                      onClick={() => setActiveFilter(category)}
                      className={`relative px-4 py-2 text-xs font-semibold rounded-full transition-all duration-200 whitespace-nowrap cursor-pointer ${
                        isActive
                          ? "text-white"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeFilterPill"
                          className="absolute inset-0 bg-blue-600 rounded-full"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={(p) => setSelectedProject(p)}
                />
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-16 glass-panel rounded-2xl p-8">
                <Layers className="w-8 h-8 text-neutral-500 mx-auto mb-3" />
                <p className="text-neutral-300 font-medium">
                  No projects match the current filter
                </p>
                <button
                  onClick={() => {
                    setActiveFilter("All");
                    clearSkillFilter();
                  }}
                  className="mt-3 text-xs text-blue-400 hover:underline cursor-pointer"
                >
                  Reset all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Slide-Over / Full Inspection Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
