"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillCategories } from "@/data/skills";
import {
  Layout,
  Code2,
  Server,
  Cpu,
  Terminal,
  Users,
  Sparkles,
  Filter,
  X,
  ChevronRight,
} from "lucide-react";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { useFilter } from "@/components/FilterContext";
import { useScrollEngine } from "@/components/motion/SmoothScrollEngine";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function normalizeSkillKeyword(skillName: string): string {
  if (skillName.startsWith("Rust")) return "Rust";
  if (skillName.startsWith("Python")) return "Python";
  if (skillName.startsWith("C++")) return "C++";
  if (skillName.startsWith("TypeScript")) return "TypeScript";
  if (skillName.startsWith("JavaScript")) return "JavaScript";
  if (skillName.startsWith("React Native")) return "React Native";
  if (skillName.startsWith("React")) return "React";
  if (skillName.startsWith("Next.js")) return "Next.js";
  if (skillName.startsWith("ESP32")) return "ESP32";
  if (skillName.startsWith("ESP8266")) return "ESP8266";
  if (skillName.startsWith("Arduino")) return "Arduino";
  if (skillName.startsWith("Linux")) return "Linux";
  if (skillName.startsWith("Firebase")) return "Firebase";
  if (skillName.startsWith("Flask")) return "Flask";
  if (skillName.startsWith("Tauri")) return "Tauri";
  if (skillName.startsWith("MySQL")) return "MySQL";
  if (skillName.startsWith("Amazon") || skillName.startsWith("AWS")) return "AWS";
  if (skillName.startsWith("Tailwind")) return "Tailwind";
  if (skillName.startsWith("HTML") || skillName.startsWith("CSS")) return "HTML";
  if (skillName.startsWith("Figma")) return "Figma";
  if (skillName.startsWith("Notion")) return "Notion";
  if (skillName.startsWith("Git")) return "Git";
  if (skillName.startsWith("ADB")) return "ADB";
  if (skillName.startsWith("Team Leadership")) return "Leadership";
  return skillName.replace(/\s*\([^)]*\)/g, "").trim();
}

export default function Skills() {
  const { selectedSkill, setSelectedSkill, clearSkillFilter } = useFilter();
  const { scrollTo } = useScrollEngine();
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const getIcon = (iconName: string, isActive: boolean) => {
    const iconClass = `w-5 h-5 transition-colors duration-300 ${
      isActive ? "text-blue-400" : "text-blue-500/70"
    }`;
    switch (iconName) {
      case "Code2":
        return <Code2 className={iconClass} />;
      case "Layout":
        return <Layout className={iconClass} />;
      case "Server":
        return <Server className={iconClass} />;
      case "Cpu":
        return <Cpu className={iconClass} />;
      case "Terminal":
        return <Terminal className={iconClass} />;
      case "Users":
        return <Users className={iconClass} />;
      default:
        return <Sparkles className={iconClass} />;
    }
  };

  const handleSkillClick = (skillName: string) => {
    const keyword = normalizeSkillKeyword(skillName);
    if (selectedSkill?.toLowerCase() === keyword.toLowerCase()) {
      setSelectedSkill(null);
    } else {
      setSelectedSkill(keyword);
      scrollTo("#projects");
    }
  };

  // Scroll-linked active highlight tracker for desktop split layout
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isMobileOrReduced: "(max-width: 1023px), (prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop } = (context.conditions ?? {}) as { isDesktop?: boolean };
        if (!isDesktop) return;

        cardRefs.current.forEach((card, idx) => {
          if (!card) return;
          ScrollTrigger.create({
            trigger: card,
            start: "top center",
            end: "bottom center",
            onToggle: (self) => {
              if (self.isActive) {
                setActiveCategoryIndex(idx);
              }
            },
          });
        });
      }
    );

    return () => mm.revert();
  }, []);

  const activeCategory = skillCategories[activeCategoryIndex] || skillCategories[0];

  return (
    <section id="skills" className="py-20 sm:py-24 md:py-32 relative bg-black scroll-mt-20 lg:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Split Layout: Sticky Left Header + Scrolling Right Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* ============================================================ */}
          {/* LEFT COLUMN: Pinned / Sticky Header (~40% desktop width)      */}
          {/* ============================================================ */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-blue-600 inline-block" />
              <span className="eyebrow">02 — Skills &amp; Stack</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-5xl font-bold text-white tracking-tight leading-[1.08] mb-4">
              Technical Stack &amp; <br className="hidden sm:inline" />
              <span className="text-blue-500">Core Tooling</span>
            </h2>

            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-8 max-w-md">
              Proficiencies spanning low-level systems in Rust, component-driven web platforms,
              embedded microcontroller firmware, and collaborative team engineering.
            </p>

            {/* Live Category Counter & Vertical Progress Rail (Desktop) */}
            <div className="hidden lg:flex items-center gap-5 p-5 rounded-2xl border border-neutral-900 bg-neutral-950/80 mb-6">
              <div className="w-1 h-28 rounded-full bg-neutral-900 overflow-hidden relative">
                <div
                  className="w-full bg-blue-600 rounded-full transition-all duration-500 ease-out origin-top"
                  style={{
                    height: `${((activeCategoryIndex + 1) / skillCategories.length) * 100}%`,
                  }}
                />
              </div>

              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="text-xs font-mono text-neutral-400 flex items-center justify-between">
                  <span>
                    Category{" "}
                    <span className="text-blue-400 font-bold text-sm">
                      0{activeCategoryIndex + 1}
                    </span>{" "}
                    <span className="text-neutral-600">/</span> 0
                    {skillCategories.length}
                  </span>
                  <span className="text-[10px] text-neutral-500">
                    {activeCategory.skills.length} skills
                  </span>
                </div>

                <div className="text-sm font-semibold text-white tracking-tight truncate">
                  {activeCategory.name}
                </div>

                <p className="text-[11px] text-neutral-400 leading-snug line-clamp-2">
                  {activeCategory.description}
                </p>
              </div>
            </div>

            {/* Cross-Filtering Instruction Hint */}
            <div className="p-4 rounded-xl border border-neutral-900 bg-neutral-950 text-xs font-mono text-neutral-400 flex items-start gap-3">
              <Filter className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-neutral-200 font-medium">Interactive Cross-Filter</div>
                <div className="text-[11px] text-neutral-500 leading-relaxed">
                  Click any skill chip on the right to instantly filter matching systems in Section 03.
                </div>
              </div>
            </div>

            {/* Active Skill Filter Chip (if selected) */}
            <AnimatePresence>
              {selectedSkill && (
                <motion.div
                  initial={{ opacity: 0, y: -6, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -6, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/10 border border-blue-500/30 text-xs font-mono text-blue-300">
                    <span>Active filter:</span>
                    <span className="font-bold text-white bg-blue-600 px-2 py-0.5 rounded-full text-[10px]">
                      {selectedSkill}
                    </span>
                    <button
                      type="button"
                      onClick={clearSkillFilter}
                      className="inline-flex items-center gap-0.5 ml-1 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                      title="Clear filter"
                    >
                      <X className="w-3 h-3" />
                      <span className="text-[10px]">Clear</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ============================================================ */}
          {/* RIGHT COLUMN: Scrolling Stack of 6 Category Cards (~60%)      */}
          {/* ============================================================ */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            {skillCategories.map((category, index) => {
              const isActive = activeCategoryIndex === index;

              return (
                <div
                  key={category.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`transition-all duration-500 ease-out ${
                    isActive
                      ? "opacity-100 scale-[1.01]"
                      : "opacity-100 lg:opacity-65 hover:opacity-100"
                  }`}
                >
                  <SpotlightCard
                    className={`p-6 sm:p-8 rounded-2xl transition-all duration-500 ease-out ${
                      isActive
                        ? "border-blue-500/40 bg-neutral-950/90 shadow-xl shadow-blue-950/10 ring-1 ring-blue-500/20"
                        : "border-neutral-900 bg-neutral-950/50 hover:border-neutral-800"
                    }`}
                    spotlightColor={
                      isActive
                        ? "rgba(37, 99, 235, 0.22)"
                        : "rgba(37, 99, 235, 0.12)"
                    }
                  >
                    <div>
                      {/* Category Card Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`p-2.5 rounded-xl border transition-all duration-500 ease-out ${
                              isActive
                                ? "bg-blue-600/10 border-blue-500/40 shadow-sm shadow-blue-500/20"
                                : "bg-neutral-900 border-neutral-800"
                            }`}
                          >
                            {getIcon(category.icon, isActive)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-blue-500">
                                0{index + 1}
                              </span>
                              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                                {category.name}
                              </h3>
                            </div>
                          </div>
                        </div>

                        <span className="text-[11px] font-mono text-neutral-500">
                          {category.skills.length} skills
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-neutral-400 mb-6 leading-relaxed">
                        {category.description}
                      </p>

                      {/* Interactive Skill Chips */}
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => {
                          const keyword = normalizeSkillKeyword(skill.name);
                          const isMatchActive =
                            selectedSkill?.toLowerCase() === keyword.toLowerCase();

                          return (
                            <button
                              type="button"
                              key={skill.name}
                              onClick={() => handleSkillClick(skill.name)}
                              aria-pressed={isMatchActive}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer min-h-[40px] ${
                                isMatchActive
                                  ? "bg-blue-600 text-white border border-blue-500 shadow-md shadow-blue-600/30 font-semibold"
                                  : skill.highlight
                                  ? "bg-neutral-900/90 text-blue-300 border border-blue-500/30 hover:border-blue-400 hover:text-white hover:bg-neutral-800"
                                  : "bg-neutral-900/60 text-neutral-300 border border-neutral-800 hover:border-neutral-700 hover:text-white hover:bg-neutral-800"
                              }`}
                              title={`Filter projects by ${skill.name}`}
                            >
                              <span>{skill.name}</span>
                              {isMatchActive ? (
                                <span
                                  className="ml-1 text-[10px] font-mono opacity-90"
                                  aria-hidden="true"
                                >
                                  ✕
                                </span>
                              ) : (
                                <ChevronRight className="w-2.5 h-2.5 text-neutral-600 group-hover:text-blue-400" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-6 pt-3 border-t border-neutral-900/60 flex items-center justify-between text-[11px] font-mono text-neutral-500">
                      <span>Click skill to filter Section 03</span>
                      <span className="text-blue-500/80">
                        {isActive ? "● Active Focus" : ""}
                      </span>
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
