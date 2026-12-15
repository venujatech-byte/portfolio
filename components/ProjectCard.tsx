"use client";

import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project, onSelect }: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  return (
    <article className="flex h-full min-w-0 flex-col rounded-2xl border border-[#202b40] bg-[#0b101b] p-5 sm:p-6">
      <p className="mb-2 font-mono text-[0.69rem] text-blue-300">{project.category}</p>
      <h4 className="text-base font-semibold tracking-tight text-white sm:text-lg">{project.title}</h4>
      <p className="mt-2 grow text-sm leading-relaxed text-slate-400">{project.shortDescription}</p>
      <ul aria-label="Core technologies" className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.slice(0, 3).map((tech) => <li key={tech} className="chip">{tech}</li>)}
      </ul>
      <button type="button" onClick={() => onSelect(project)} className="mt-3 flex min-h-10 w-fit items-center gap-1.5 rounded-lg px-1 text-sm font-medium text-blue-300 hover:text-white"
        aria-label={`Inspect ${project.title}`}>
        Inspect project <ArrowUpRight aria-hidden="true" className="size-3.5" />
      </button>
    </article>
  );
}
