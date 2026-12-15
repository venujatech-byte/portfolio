import Image from "next/image";
import { ArrowDownRight, ArrowRight, Layers3 } from "lucide-react";
import type { Project } from "@/data/projects";

// These are architecture labels from the project descriptions, not telemetry.
const diagrams: Record<string, readonly string[]> = {
  netray: ["Linux TUN", "Rust service", "Xray core"],
  droidm: ["Android device", "ADB bridge", "Scrcpy · egui"],
  droidpc: ["Android userspace", "LXC · Linux kernel", "DMA-BUF · Wayland"],
  "orderflow-project": ["Incoming webhook", "Python · REST", "MySQL order records"],
};

export function projectVisualLabel(project: Project) {
  if (diagrams[project.id]) return "Architecture overview";
  return project.image.endsWith(".svg") ? "Illustrative preview" : "Project screenshot";
}

export default function ProjectVisual({ project, sizes }: { project: Project; sizes: string }) {
  const steps = diagrams[project.id];
  if (!steps) {
    return (
      <div className="relative aspect-[16/10] min-h-0 overflow-hidden rounded-xl bg-[#080c15]">
        <Image src={project.image} alt={`${project.title}: ${projectVisualLabel(project).toLowerCase()}`}
          fill sizes={sizes} className="object-contain p-2 sm:p-3" />
      </div>
    );
  }

  return (
    <div className="project-diagram">
      <div className="mb-4 flex items-center gap-2 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-blue-300">
        <Layers3 aria-hidden="true" className="size-3.5" /> Architecture overview
      </div>
      <ol className="grid gap-2 min-[860px]:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step} className="relative flex min-w-0 items-center gap-3 rounded-xl border border-blue-400/10 bg-[#10182a] px-3 py-2.5 text-xs font-medium text-slate-200 min-[860px]:block">
            <span className="shrink-0 font-mono text-[0.65rem] text-blue-300 min-[860px]:mb-1.5 min-[860px]:block">0{i + 1}</span>
            <span>{step}</span>
            {i < steps.length - 1 && (
              <>
                <ArrowDownRight aria-hidden="true" className="absolute right-3 size-3 text-blue-400 min-[860px]:hidden" />
                <ArrowRight aria-hidden="true" className="absolute -right-2.5 top-3 hidden size-3 text-blue-400 min-[860px]:block" />
              </>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
