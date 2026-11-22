"use client";

import { motion } from "motion/react";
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
} from "lucide-react";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { useFilter } from "@/components/FilterContext";
import { useScrollEngine } from "@/components/motion/SmoothScrollEngine";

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
  const { selectedSkill, setSelectedSkill } = useFilter();
  const { scrollTo } = useScrollEngine();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Code2":
        return <Code2 className="w-5 h-5 text-blue-500" />;
      case "Layout":
        return <Layout className="w-5 h-5 text-blue-500" />;
      case "Server":
        return <Server className="w-5 h-5 text-blue-500" />;
      case "Cpu":
        return <Cpu className="w-5 h-5 text-blue-500" />;
      case "Terminal":
        return <Terminal className="w-5 h-5 text-blue-500" />;
      case "Users":
        return <Users className="w-5 h-5 text-blue-500" />;
      default:
        return <Sparkles className="w-5 h-5 text-blue-500" />;
    }
  };

  // Asymmetric Bento Grid span mapping for 6 categories
  const getBentoColSpan = (id: string) => {
    switch (id) {
      case "programming":
        return "md:col-span-12 lg:col-span-7";
      case "web-mobile":
        return "md:col-span-12 lg:col-span-5";
      case "iot-embedded":
        return "md:col-span-12 lg:col-span-5";
      case "systems-devops":
        return "md:col-span-12 lg:col-span-7";
      case "backend-cloud":
        return "md:col-span-12 lg:col-span-6";
      case "leadership-management":
        return "md:col-span-12 lg:col-span-6";
      default:
        return "md:col-span-6";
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

  return (
    <section id="skills" className="py-24 md:py-32 relative bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="rule-accent" />
            <span className="eyebrow">02 — Skills &amp; Stack</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05]">
                Technical Stack &amp; <span className="text-blue-500">Core Tooling</span>
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base max-w-2xl mt-4 leading-relaxed">
                Proficiencies across software engineering, embedded microcontrollers,
                cloud backends, systems tooling, and collaborative team leadership.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono bg-neutral-950 border border-neutral-900 px-3.5 py-2 rounded-full shrink-0">
              <Filter className="w-3.5 h-3.5 text-blue-400" />
              <span>Click any skill to cross-filter projects</span>
            </div>
          </div>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {skillCategories.map((category, index) => {
            const spanClass = getBentoColSpan(category.id);
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className={spanClass}
              >
                <SpotlightCard
                  className="p-6 sm:p-8 h-full flex flex-col justify-between group hover:border-blue-600/30 transition-all duration-300"
                  spotlightColor="rgba(37, 99, 235, 0.16)"
                >
                  <div>
                    {/* Category Header */}
                    <div className="flex items-center gap-3.5 mb-3.5">
                      <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 group-hover:border-blue-600/40 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
                        {getIcon(category.icon)}
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                          {category.name}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs text-neutral-400 mb-6 leading-relaxed">
                      {category.description}
                    </p>

                    {/* Interactive Skill Chips rendered as reliable, accessible buttons */}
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
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer ${
                              isMatchActive
                                ? "bg-blue-600 text-white border border-blue-500 shadow-md shadow-blue-600/30 font-semibold"
                                : skill.highlight
                                ? "bg-neutral-900/90 text-blue-300 border border-blue-500/30 hover:border-blue-400 hover:text-white hover:bg-neutral-800"
                                : "bg-neutral-900/60 text-neutral-300 border border-neutral-800 hover:border-neutral-700 hover:text-white hover:bg-neutral-800"
                            }`}
                            title={`Filter projects by ${skill.name}`}
                          >
                            <span>{skill.name}</span>
                            {isMatchActive && (
                              <span
                                className="ml-1 text-[10px] font-mono opacity-90"
                                aria-hidden="true"
                              >
                                ✕
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-neutral-900/60 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                    <span>{category.skills.length} competencies</span>
                    <span className="text-neutral-400">click to filter</span>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
