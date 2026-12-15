"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Palette, Users } from "lucide-react";
import { Github } from "@/components/BrandIcons";
import type { Project } from "@/data/projects";
import ProjectVisual, { projectVisualLabel } from "./ProjectVisual";
import { useScrollEngine } from "./motion/SmoothScrollEngine";
import { useScrollChapters } from "./motion/useScrollChapters";

const accents = { blue: "#2563eb", emerald: "#047857", amber: "#92400e" };

function FedoraPreview() {
  const [accent, setAccent] = useState<keyof typeof accents>("blue");
  const [dark, setDark] = useState(true);
  return (
    <div className={`rounded-xl p-4 motion-safe:transition-colors ${dark ? "bg-[#10182a] text-white" : "bg-slate-100 text-slate-900"}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="flex gap-2 text-xs font-semibold"><Palette aria-hidden="true" className="size-4" />GTK theme sample</span>
        <button type="button" aria-pressed={dark} onClick={() => setDark(!dark)}
          className="min-h-9 rounded-lg bg-white/10 px-2.5 text-xs font-semibold">Dark mode</button>
      </div>
      <div className="mb-3 rounded-lg p-3 text-sm font-semibold text-white" style={{ backgroundColor: accents[accent] }}>
        GTK accent: {accent}
      </div>
      <div role="group" aria-label="GTK accent color" className="flex flex-wrap gap-2">
        {(Object.keys(accents) as (keyof typeof accents)[]).map((color) => (
          <button key={color} type="button" aria-pressed={color === accent} onClick={() => setAccent(color)}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-white/10 px-2.5 text-xs capitalize ${color === accent ? "font-semibold bg-white/20" : ""}`}>
            <span aria-hidden="true" className="size-2.5 rounded-full" style={{ backgroundColor: accents[color] }} />
            {color}
          </button>
        ))}
      </div>
    </div>
  );
}

const counter = (index: number) => String(index).padStart(2, "0");

export default function ProjectShowcase({ projects, onInspect, paused }: {
  projects: Project[];
  onInspect: (project: Project) => void;
  paused: boolean;
}) {
  const [index, setIndex] = useState(0);
  const choices = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const { scrollTo } = useScrollEngine();
  const positionFor = useScrollChapters(track, panel, projects.length, paused, setIndex);

  function select(next: number) {
    setIndex(next);
    const y = positionFor.current(next);
    if (y !== null) scrollTo(y, { immediate: true, offset: 0 });
  }
  const active = projects[index] ?? projects[0];
  const position = projects[index] ? index : 0;
  useEffect(() => {
    const rail = choices.current;
    const selected = rail?.querySelector('[aria-pressed="true"]');
    if (!rail || !selected || rail.scrollWidth <= rail.clientWidth) return;
    const bounds = rail.getBoundingClientRect();
    const current = selected.getBoundingClientRect();
    if (current.left < bounds.left) rail.scrollLeft += current.left - bounds.left - 4;
    else if (current.right > bounds.right) rail.scrollLeft += current.right - bounds.right + 4;
  }, [position]);
  if (!active) return null;
  const visibleTech = active.technologies.slice(0, 4);
  const remainingTech = active.technologies.length - visibleTech.length;
  const fedora = active.id === "fedora-theme-tailor";

  return (
    <div ref={track} className="case-study-track"
      style={{ "--case-study-steps": projects.length - 1 } as CSSProperties}>
    <div ref={panel} className="project-showcase case-study-panel">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1">
          <span className="eyebrow text-blue-300">Case study index</span>
          <span className="case-study-hint text-xs text-neutral-400">Scroll to browse, or choose a project.</span>
          <a href="#catalog-title" className="case-study-hint rounded text-xs text-blue-300 hover:text-white">Skip to catalog</a>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="mr-1 font-mono text-[0.7rem] text-neutral-400">{counter(position + 1)} / {counter(projects.length)}</span>
          {projects.length > 1 && (
            <>
              <button type="button" aria-label="Previous project" className="project-step"
                onClick={() => select((position + projects.length - 1) % projects.length)}><ArrowLeft aria-hidden="true" className="size-4" /></button>
              <button type="button" aria-label="Next project" className="project-step"
                onClick={() => select((position + 1) % projects.length)}><ArrowRight aria-hidden="true" className="size-4" /></button>
            </>
          )}
        </div>
      </div>
      <div className={projects.length > 1 ? "workbench" : "workbench workbench-single"}>
      {projects.length > 1 && (
        <div ref={choices} role="group" aria-label="Choose a project" className="project-choices project-index">
          {projects.map((project, i) => (
            <button key={project.id} type="button" aria-pressed={i === position}
              aria-controls="project-stage" onClick={() => select(i)}
              className="project-select project-index-entry">
              <span aria-hidden="true" className="mr-1.5 font-mono text-[0.65rem] opacity-70">{counter(i + 1)}</span>
              {project.title.split(" – ")[0]}
            </button>
          ))}
        </div>
      )}
      <p role="status" className="sr-only">{active.title}, project {position + 1} of {projects.length}</p>
      <article id="project-stage" aria-labelledby="project-stage-title" key={active.id}
        className="project-swap project-stage grid min-w-0 items-start gap-5">
        <div className="case-study-copy min-w-0">
          <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1 text-[0.69rem] font-mono text-blue-300">
            <span>{active.category}</span>
            {active.badge && <span className="text-slate-400">{active.badge}</span>}
          </div>
          <h3 id="project-stage-title" className="text-2xl font-semibold leading-[1.12] tracking-tight text-white sm:text-3xl xl:text-4xl">{active.title}</h3>
          {active.role && <p className="mt-3 flex items-start gap-2 text-xs font-medium text-blue-200"><Users aria-hidden="true" className="size-4 shrink-0" />{active.role}</p>}
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{active.shortDescription}</p>
          <ul aria-label="Core technologies" className="mt-4 flex flex-wrap gap-1.5">
            {visibleTech.map((tech) => <li key={tech} className="chip bg-[#111a2b]">{tech}</li>)}
            {remainingTech > 0 && <li><button type="button" onClick={() => onInspect(active)} className="chip text-blue-300">+{remainingTech} more</button></li>}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => onInspect(active)}
              className="project-inspect">
              Inspect Architecture <ArrowRight aria-hidden="true" className="size-4" />
            </button>
            {active.links.filter((link) => link.type !== "details").map((link) => (
              <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer"
                className="project-link">
                {link.type === "live" ? <ArrowUpRight aria-hidden="true" className="size-4 text-blue-300" /> : <Github className="size-4 shrink-0" />}
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="project-preview min-w-0 rounded-2xl bg-[#080c15] p-2.5 sm:p-3">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1 text-[0.67rem] font-mono text-slate-400">
            <span className="text-blue-200">{fedora ? "Interactive preview" : projectVisualLabel(active)}</span>

          </div>
          {fedora ? <FedoraPreview /> : (
            <button type="button" aria-label={`Inspect ${active.title}`} onClick={() => onInspect(active)}
              className="block w-full cursor-pointer rounded-xl text-left motion-safe:transition-colors hover:bg-white/5">
              <ProjectVisual project={active} sizes="(max-width: 1023px) 92vw, 520px" />
            </button>
          )}
        </div>
      </article>
      </div>
    </div>
    <div className="case-study-travel" aria-hidden="true" />
    </div>
  );
}
