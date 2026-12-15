"use client";

import { useCallback, useState } from "react";
import { ChevronDown, Layers, X } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { useFilter } from "@/components/FilterContext";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import ProjectShowcase from "./ProjectShowcase";

const filterOptions = ["All", "Web", "Mobile", "AI", "IoT", "Developer Tools"] as const;
const flagshipIds = ["vendly-lk", "netray", "fedora-theme-tailor", "droidm", "droidpc", "orderflow-project"];
const flagships = flagshipIds.flatMap((id) => projects.filter((project) => project.id === id));

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<(typeof filterOptions)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showCatalog, setShowCatalog] = useState(false);
  const { selectedSkill, clearSkillFilter } = useFilter();
  const closeProject = useCallback(() => setSelectedProject(null), []);
  const query = selectedSkill?.toLowerCase();
  const filtered = projects.filter((project) =>
    (activeFilter === "All" || project.filterCategories.includes(activeFilter)) &&
    (!query || [project.title, project.shortDescription, ...project.technologies]
      .some((text) => text.toLowerCase().includes(query))),
  );
  const showcase = query || activeFilter !== "All" ? filtered : flagships;

  function resetFilters() {
    setActiveFilter("All");
    clearSkillFilter();
  }

  return (
    <section id="projects" className="relative scroll-mt-20 bg-black pt-10 pb-16 md:pt-14 md:pb-20 lg:scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7">
          <p className="eyebrow mb-4 flex items-center gap-3"><span className="rule-accent" />03 — Featured Work</p>
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Selected Projects &amp; <span className="text-blue-400">Systems</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            Real software and hardware projects spanning full-stack web platforms,
            embedded microcontrollers, desktop productivity tools, and cloud alerting pipelines.
          </p>
        </div>

        <div className="mb-4 flex min-w-0 flex-wrap items-center justify-between gap-2">
          <div className="project-choices min-w-0" role="group" aria-label="Filter projects by category">
            {filterOptions.map((category) => (
              <button key={category} type="button" aria-pressed={activeFilter === category}
                onClick={() => setActiveFilter(category)} className="project-select">
                {category}
              </button>
            ))}
          </div>
          {selectedSkill && (
            <button type="button" onClick={clearSkillFilter} className="project-link" aria-label={`Clear ${selectedSkill} filter`}>
              {selectedSkill} <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>

        {showcase.length > 0 ? (
          <ProjectShowcase key={`${activeFilter}:${selectedSkill ?? ""}`} projects={showcase} onInspect={setSelectedProject} />
        ) : (
          <div className="project-showcase grid justify-items-center gap-3 py-10 text-center">
            <Layers aria-hidden="true" className="size-7 text-blue-300" />
            <p className="text-sm text-slate-300">No projects match the current filter.</p>
            <button type="button" className="project-link" onClick={resetFilters}>Reset all filters</button>
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-white">All Engineering Systems &amp; Projects</h3>
            <p className="mt-1 text-sm text-slate-400">{filtered.length} of {projects.length} projects</p>
          </div>
          <button type="button" onClick={() => setShowCatalog(!showCatalog)} aria-controls="project-catalog"
            aria-expanded={showCatalog} className="project-link">
            {showCatalog ? "Collapse grid" : "Browse all projects"}
            <ChevronDown aria-hidden="true" className={`size-4 motion-safe:transition-transform ${showCatalog ? "rotate-180" : ""}`} />
          </button>
        </div>
        <div id="project-catalog" hidden={!showCatalog}>
          {filtered.length > 0 && <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />)}
          </div>}
        </div>
      </div>
      <ProjectModal project={selectedProject} onClose={closeProject} />
    </section>
  );
}
