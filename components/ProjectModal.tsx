"use client";

import { useEffect, useRef } from "react";
import ProjectVisual, { projectVisualLabel } from "./ProjectVisual";
import Link from "next/link";
import {
  X,
  ExternalLink,
  CheckCircle2,
  Users,
  Cpu,
  Layers,
  Sparkles,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import { Github } from "@/components/BrandIcons";
import { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project || !dialog) return;
    const opener = document.activeElement;
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      if (dialog.open) dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, [project]);

  if (!project) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-project-title"
      className="project-dialog"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div data-lenis-prevent
        className="project-swap relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-t-3xl border border-[#253450] bg-[#0b101b] p-5 text-slate-100 shadow-2xl sm:rounded-3xl sm:p-7 md:p-9">
          {/* Sticky Mobile Header with Easy-to-Tap ✕ Close Button */}
          <div className="sticky top-0 z-30 -mt-2 -mx-2 px-2 pt-1 pb-3 mb-3 bg-[#0b101b]/95 backdrop-blur-md flex items-center justify-between border-b border-neutral-900 sm:border-0 sm:static sm:bg-transparent sm:p-0 sm:m-0 sm:mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip py-0.5 px-3 text-xs bg-blue-500/10 border-blue-500/30 text-blue-400">
                {project.category}
              </span>
              {project.badge && (
                <span className="chip py-0.5 px-3 text-xs bg-blue-500/10 border-blue-500/30 text-blue-400">
                  {project.badge}
                </span>
              )}
              {project.role && (
                <span className="chip py-0.5 px-3 text-xs bg-emerald-500/10 border-emerald-500/30 text-emerald-400 gap-1.5">
                  <Users className="w-3 h-3" />
                  Role: {project.role}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] min-w-[44px] p-2 rounded-xl text-neutral-400 hover:text-white transition-colors bg-neutral-900 border border-neutral-800 cursor-pointer flex items-center justify-center shrink-0 ml-2"
              ref={closeRef}
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <h3
            id="modal-project-title"
            className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight mb-4 sm:mb-5 relative z-10"
          >
            {project.title}
          </h3>

          <figure className="relative z-10 mb-6 rounded-2xl border border-blue-200/10 bg-[#080c15] p-3">
            <figcaption className="mb-2 px-1 font-mono text-[0.68rem] text-slate-400">{projectVisualLabel(project)}</figcaption>
            <ProjectVisual project={project} sizes="(max-width: 768px) 92vw, 800px" />
          </figure>

          {/* Action Links Bar */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pb-6 mb-6 relative z-10 border-b border-neutral-900">
            {project.links.map((link) => {
              if (link.type === "details") return null;
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all hover:scale-105 active:scale-95 ${
                    link.primary
                      ? "text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-600/20"
                      : "text-neutral-300 hover:text-white bg-neutral-900 border border-neutral-800"
                  }`}
                >
                  {link.type === "live" ? (
                    <ExternalLink className="w-4 h-4" />
                  ) : (
                    <Github className="w-4 h-4" />
                  )}
                  {link.label}
                </a>
              );
            })}
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors w-full sm:w-auto sm:ml-auto justify-center bg-blue-600/10 border border-blue-500/20"
            >
              Open dedicated page
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Content Sections */}
          <div className="space-y-6 text-neutral-300 text-sm sm:text-base relative z-10">
            <div>
              <h4 className="text-xs uppercase tracking-wider font-bold text-neutral-500 mb-2 font-mono">
                Project Architecture &amp; Overview
              </h4>
              <p className="leading-relaxed text-neutral-300 text-xs sm:text-sm">
                {project.detailedDescription}
              </p>
            </div>

            {/* Problem & Solution */}
            {(project.problem || project.solution) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.problem && (
                  <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20">
                    <h5 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 font-mono flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5" /> The Engineering Challenge
                    </h5>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {project.problem}
                    </p>
                  </div>
                )}
                {project.solution && (
                  <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/20">
                    <h5 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2 font-mono flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> The Solution
                    </h5>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Role & Responsibilities */}
            {project.responsibilities && project.responsibilities.length > 0 && (
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-neutral-500 mb-3 flex items-center gap-2 font-mono">
                  <Users className="w-3.5 h-3.5 text-blue-400" />
                  Key Responsibilities ({project.role || "Developer"})
                </h4>
                <div className="space-y-2">
                  {project.responsibilities.map((resp, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-400">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Features */}
            {project.features && project.features.length > 0 && (
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-neutral-500 mb-3 flex items-center gap-2 font-mono">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  Key Architectural Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-xs text-neutral-400 p-3 rounded-xl bg-neutral-950 border border-neutral-900"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Development Process */}
            {project.process && project.process.length > 0 && (
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-neutral-500 mb-3 flex items-center gap-2 font-mono">
                  <Layers className="w-3.5 h-3.5 text-blue-400" />
                  Development Process &amp; Milestones
                </h4>
                <div className="space-y-2.5 p-4 rounded-2xl bg-neutral-950 border border-neutral-900">
                  {project.process.map((step, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs">
                      <span className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 font-mono text-xs flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-neutral-400 mt-0.5">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Complete Technology Stack Badges */}
            <div>
              <h4 className="text-xs uppercase tracking-wider font-bold text-neutral-500 mb-3 flex items-center gap-2 font-mono">
                <Cpu className="w-3.5 h-3.5 text-blue-400" />
                Full Technology Stack ({project.technologies.length} Technologies)
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono text-blue-300 bg-blue-600/10 border border-blue-500/25"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
      </div>
    </dialog>
  );
}
