"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects, Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { Layers, X } from "lucide-react";
import { useFilter } from "@/components/FilterContext";

type FilterCategory = "All" | "Web" | "Mobile" | "AI" | "IoT" | "Developer Tools";

const filterOptions: FilterCategory[] = [
  "All",
  "Web",
  "Mobile",
  "AI",
  "IoT",
  "Developer Tools",
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { selectedSkill, clearSkillFilter } = useFilter();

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

  const featuredProject = filteredProjects.find((p) => p.featured);
  const regularProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 md:py-28 relative bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="rule-accent" />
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

        {/* Filter Navigation Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="-mx-4 px-4 sm:mx-0 sm:px-0 flex items-center justify-start sm:justify-center mb-6 overflow-x-auto pb-2 scrollbar-none"
        >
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
        </motion.div>

        {/* Active Skill Filter Indicator Pill */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center mb-8"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-500/30 text-xs font-mono text-blue-300 shadow-sm shadow-blue-500/10">
                <span>Filtered by technology:</span>
                <span className="font-bold text-white bg-blue-600 px-2.5 py-0.5 rounded-full text-[11px]">
                  {selectedSkill}
                </span>
                <button
                  type="button"
                  onClick={clearSkillFilter}
                  className="inline-flex items-center gap-1 ml-1 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  title="Clear technology filter"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Projects Grid with AnimatePresence & layout transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeFilter}-${selectedSkill || "none"}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {/* Primary Featured Project (Vendly) if visible under current filter */}
            {featuredProject && (
              <ProjectCard
                project={featuredProject}
                onSelect={(p) => setSelectedProject(p)}
              />
            )}

            {/* Regular Project Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={(p) => setSelectedProject(p)}
                />
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-16 glass-panel rounded-2xl p-8">
                <Layers className="w-8 h-8 text-slate-500 mx-auto mb-3" />
                <p className="text-slate-300 font-medium">No projects match the current filter</p>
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
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
