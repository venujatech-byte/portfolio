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
import { useLenis } from "@/components/SmoothScrollProvider";

export default function Skills() {
  const { selectedSkill, setSelectedSkill } = useFilter();
  const { scrollTo } = useLenis();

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
    // Extract base keyword (e.g., "Rust (Systems & GUI)" -> "Rust", "Flask (Python)" -> "Python" or "Flask")
    let keyword = skillName;
    if (skillName.startsWith("Rust")) keyword = "Rust";
    else if (skillName.startsWith("Python")) keyword = "Python";
    else if (skillName.startsWith("React Native")) keyword = "React Native";
    else if (skillName.startsWith("React")) keyword = "React";
    else if (skillName.startsWith("Next.js")) keyword = "Next.js";
    else if (skillName.startsWith("ESP32")) keyword = "ESP32";
    else if (skillName.startsWith("Linux")) keyword = "Linux";
    else if (skillName.startsWith("Firebase")) keyword = "Firebase";
    else if (skillName.startsWith("Flask")) keyword = "Flask";
    else if (skillName.startsWith("Tauri")) keyword = "Tauri";
    else if (skillName.startsWith("MySQL")) keyword = "MySQL";
    else if (skillName.startsWith("AWS")) keyword = "AWS";

    if (selectedSkill === keyword) {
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

                    {/* Interactive Skill Chips */}
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => {
                        const isMatchActive =
                          selectedSkill &&
                          (skill.name.toLowerCase().includes(selectedSkill.toLowerCase()) ||
                            selectedSkill.toLowerCase().includes(skill.name.toLowerCase()));

                        return (
                          <motion.button
                            type="button"
                            key={skill.name}
                            onClick={() => handleSkillClick(skill.name)}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                            className={`chip cursor-pointer text-left transition-all ${
                              isMatchActive
                                ? "bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-600/30"
                                : skill.highlight
                                ? "border-blue-600/40 text-blue-300 hover:border-blue-500/70 hover:text-white"
                                : "hover:border-neutral-700 hover:text-neutral-200"
                            }`}
                            title={`Filter projects by ${skill.name}`}
                          >
                            <span>{skill.name}</span>
                            {isMatchActive && (
                              <span className="ml-1.5 text-[10px] font-mono opacity-80">
                                ✕
                              </span>
                            )}
                          </motion.button>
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
