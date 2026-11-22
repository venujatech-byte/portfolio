"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Users,
  Info,
  Terminal,
  Activity,
  Palette,
  Check,
} from "lucide-react";
import { Github } from "@/components/BrandIcons";
import { Project } from "@/data/projects";
import SpotlightCard from "@/components/motion/SpotlightCard";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const isFeatured = project.featured;

  // State for Fedora Theme Tailor interactive preview
  const [fedoraAccent, setFedoraAccent] = useState<"blue" | "emerald" | "amber">("blue");
  const [fedoraDark, setFedoraDark] = useState(true);

  // State for Netray terminal hover
  const [netrayHovered, setNetrayHovered] = useState(false);

  if (isFeatured) {
    const visibleTech = project.technologies.slice(0, 5);
    const remainingTechCount = project.technologies.length - visibleTech.length;

    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        whileHover={{ y: -4, transition: { duration: 0.25 } }}
        transition={{ duration: 0.45 }}
        className="w-full mb-12"
      >
        <SpotlightCard
          className="rounded-3xl p-5 sm:p-8 md:p-12 hover:border-blue-600/30 transition-all duration-300 group"
          spotlightColor="rgba(37, 99, 235, 0.16)"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Details & Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="chip border-blue-600/30 text-blue-400">
                    ★ Featured Flagship Platform
                  </span>
                  <span className="chip">{project.category}</span>
                  {project.role && (
                    <span className="chip border-emerald-500/30 text-emerald-400 gap-1.5">
                      <Users className="w-3 h-3" />
                      {project.role}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-300 text-xs sm:text-sm md:text-base leading-relaxed mb-6">
                  {project.shortDescription}
                </p>

                {/* Role Responsibilities Highlight */}
                <div className="p-3.5 sm:p-4 rounded-xl mb-6 text-xs text-neutral-300 space-y-1.5 bg-neutral-950 border border-neutral-900">
                  <div className="font-semibold text-blue-400 flex items-center gap-1.5 mb-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Key Responsibilities as Team Leader
                  </div>
                  <p className="text-neutral-400 leading-relaxed">
                    Led UI/UX design in Figma, structured modular frontend development in React,
                    coordinated team milestones using Notion &amp; GitHub, and integrated Flask APIs with Firebase.
                  </p>
                </div>

                {/* Decluttered Core Technology Badges + N more indicator */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-6 sm:mb-8">
                  {visibleTech.map((tech) => (
                    <span key={tech} className="chip text-xs">
                      {tech}
                    </span>
                  ))}
                  {remainingTechCount > 0 && (
                    <button
                      type="button"
                      onClick={() => onSelect(project)}
                      className="chip text-xs border-blue-600/30 text-blue-400 hover:text-white hover:border-blue-500 transition-colors cursor-pointer"
                    >
                      +{remainingTechCount} more in architecture
                    </button>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
                <a
                  href="https://vendly-lk.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5 shadow-md shadow-blue-600/25"
                >
                  <span>Live Web App</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="https://github.com/venujatech-byte/Vendly.lk.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chip gap-2 text-neutral-200 hover:text-white"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Web GitHub</span>
                </a>
                <a
                  href="https://github.com/venujatech-byte/Vendly.lk-app.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chip gap-2 text-neutral-200 hover:text-white"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Mobile GitHub</span>
                </a>
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors w-full sm:w-auto sm:ml-auto justify-center sm:justify-start py-2 cursor-pointer"
                >
                  Architecture &amp; Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Column: Visual Preview with Shared Element Click */}
            <div className="lg:col-span-6">
              <div
                onClick={() => onSelect(project)}
                className="cursor-pointer relative w-full rounded-2xl overflow-hidden group/img border border-neutral-900 bg-neutral-950 aspect-video"
              >
                <Image
                  src={project.image}
                  alt="Vendly.lk Platform Showcase"
                  fill
                  className="object-contain group-hover/img:scale-[1.03] transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 620px"
                  priority
                />
                <div className="absolute bottom-3 left-3">
                  <span className="chip text-[11px] gap-1.5 bg-black/90 backdrop-blur-md text-blue-400 border-neutral-800">
                    <Info className="w-3.5 h-3.5" />
                    Click to inspect full architecture
                  </span>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    );
  }

  // Standard Project Card with Micro-Interactive Previews
  const isNetray = project.id === "netray";
  const isFedoraThemeTailor = project.id === "fedora-theme-tailor";
  const visibleTech = project.technologies.slice(0, 4);
  const remainingTechCount = project.technologies.length - visibleTech.length;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      transition={{ duration: 0.35 }}
      className="h-full"
    >
      <SpotlightCard
        className="rounded-2xl h-full flex flex-col justify-between group hover:border-blue-600/30 transition-all duration-300"
        spotlightColor="rgba(37, 99, 235, 0.14)"
      >
        <div>
          {/* Project Visual Container with Micro-Interactions */}
          <div
            className="relative w-full h-48 overflow-hidden bg-neutral-950 border-b border-neutral-900"
            onMouseEnter={() => isNetray && setNetrayHovered(true)}
            onMouseLeave={() => isNetray && setNetrayHovered(false)}
          >
            {/* Fedora Theme Tailor Live Mini-Switcher Preview */}
            {isFedoraThemeTailor ? (
              <div
                className={`w-full h-full p-4 flex flex-col justify-between transition-colors duration-300 ${
                  fedoraDark ? "bg-[#0d0f12]" : "bg-[#f5f6f8]"
                }`}
              >
                {/* Mock Window Top Bar */}
                <div className="flex items-center justify-between border-b border-neutral-800/40 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span
                    className={`text-[10px] font-mono ${
                      fedoraDark ? "text-neutral-400" : "text-neutral-700"
                    }`}
                  >
                    Fedora Theme Tailor (GTK4 Live)
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFedoraDark(!fedoraDark);
                    }}
                    className="text-[9px] font-mono px-1.5 py-0.5 rounded border border-neutral-700 text-neutral-300 hover:text-white"
                  >
                    {fedoraDark ? "Dark" : "Light"}
                  </button>
                </div>

                {/* Center Color Accent Tester */}
                <div className="flex flex-col items-center justify-center py-2">
                  <div
                    className={`px-3 py-1 rounded-lg text-xs font-semibold mb-2 transition-all ${
                      fedoraAccent === "blue"
                        ? "bg-blue-600 text-white"
                        : fedoraAccent === "emerald"
                        ? "bg-emerald-600 text-white"
                        : "bg-amber-600 text-white"
                    }`}
                  >
                    Active Accent: {fedoraAccent}
                  </div>
                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    {(["blue", "emerald", "amber"] as const).map((color) => (
                      <button
                        type="button"
                        key={color}
                        onClick={() => setFedoraAccent(color)}
                        className={`w-5 h-5 rounded-full transition-transform ${
                          color === "blue"
                            ? "bg-blue-500"
                            : color === "emerald"
                            ? "bg-emerald-500"
                            : "bg-amber-500"
                        } ${fedoraAccent === color ? "scale-125 ring-2 ring-white" : "opacity-70 hover:opacity-100"}`}
                        title={`Select ${color} accent`}
                      />
                    ))}
                  </div>
                </div>

                <div className="text-[10px] text-neutral-500 font-mono text-center">
                  Live GTK Preview • Click palette to test
                </div>
              </div>
            ) : isNetray ? (
              // Netray Faux-Terminal Connection Overlay
              <div
                onClick={() => onSelect(project)}
                className="relative w-full h-full cursor-pointer"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className={`object-contain p-4 transition-all duration-300 ${
                    netrayHovered ? "opacity-20 scale-95 blur-xs" : "opacity-100 scale-100"
                  }`}
                  sizes="(max-width: 768px) 100vw, 400px"
                />

                {/* Animated Faux Terminal Overlay */}
                <div
                  className={`absolute inset-0 p-3 bg-black/90 font-mono text-[10px] flex flex-col justify-between transition-opacity duration-300 ${
                    netrayHovered ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-blue-400 font-bold border-b border-neutral-800 pb-1">
                      <span className="flex items-center gap-1.5">
                        <Terminal className="w-3 h-3" /> netray-core::vless
                      </span>
                      <span className="flex items-center gap-1 text-emerald-400">
                        <Activity className="w-2.5 h-2.5 animate-pulse" /> 18ms
                      </span>
                    </div>
                    <div className="text-neutral-400">[tun0] UP | 10.0.0.2/24</div>
                    <div className="text-emerald-400">[xray] VLESS-XTLS handshake OK</div>
                    <div className="text-neutral-500">[route] 0.0.0.0/0 -&gt; tun0</div>
                  </div>
                  <div className="text-blue-400 font-semibold text-[9px]">
                    ● TUN ROUTING ACTIVE (Zero-Copy Rust)
                  </div>
                </div>
              </div>
            ) : (
              // Default Image Preview
              <div
                onClick={() => onSelect(project)}
                className="relative w-full h-full cursor-pointer"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-contain p-4 group-hover:scale-[1.04] transition-transform duration-400"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              </div>
            )}

            {/* Category badge */}
            <div className="absolute top-3 left-3 pointer-events-none">
              <span className="chip py-0.5 px-2.5 text-[10px] bg-black/90 border-neutral-800 text-blue-400">
                {project.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5 sm:p-6">
            {/* Title */}
            <h3
              onClick={() => onSelect(project)}
              className="text-base sm:text-lg font-bold text-white tracking-tight mb-2 cursor-pointer group-hover:text-blue-400 transition-colors"
            >
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-5 line-clamp-3">
              {project.shortDescription}
            </p>

            {/* Decluttered Technology Chips: 4 core + N more */}
            <div className="flex flex-wrap items-center gap-1.5 mb-6">
              {visibleTech.map((tech) => (
                <span key={tech} className="chip py-0 px-2 text-[10px]">
                  {tech}
                </span>
              ))}
              {remainingTechCount > 0 && (
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  className="chip py-0 px-2 text-[10px] text-blue-400 hover:text-white border-blue-600/30 cursor-pointer"
                >
                  +{remainingTechCount} more
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="p-5 sm:p-6 pt-0 flex items-center justify-between gap-2 border-t border-neutral-900/60 mt-auto">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors pt-4 cursor-pointer"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-2 pt-4">
            {project.links
              .filter((l) => l.type !== "details")
              .map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 transition-colors"
                  title={link.label}
                  aria-label={link.label}
                >
                  {link.type === "live" ? (
                    <ArrowUpRight className="w-3.5 h-3.5 text-blue-400" />
                  ) : (
                    <Github className="w-3.5 h-3.5" />
                  )}
                </a>
              ))}
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
