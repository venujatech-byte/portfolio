"use client";

import { useState, useEffect, useCallback } from "react";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Compass,
  FolderGit2,
  Copy,
  Check,
  ExternalLink,
  X,
} from "lucide-react";
import { Github, Linkedin } from "@/components/BrandIcons";
import { useScrollEngine } from "@/components/motion/SmoothScrollEngine";

interface CommandPaletteProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function CommandPalette({
  open: controlledOpen,
  onOpenChange,
}: CommandPaletteProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { scrollToSection } = useScrollEngine();

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setIsOpen = useCallback(
    (value: boolean) => {
      if (onOpenChange) onOpenChange(value);
      else setInternalOpen(value);
    },
    [onOpenChange]
  );

  // Toggle on Cmd+K or Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  const handleSelect = (callback: () => void) => {
    callback();
    setIsOpen(false);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("venujatech@gmail.com");
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setIsOpen(false);
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 sm:pt-28">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-neutral-800 bg-[#0a0a0a] shadow-2xl shadow-black/80"
          >
            <Command
              className="w-full flex flex-col"
              label="Navigation & Command Palette"
            >
              {/* Search Bar Input */}
              <div className="flex items-center gap-3 border-b border-neutral-800/80 px-4 py-3.5">
                <Search className="w-4 h-4 text-neutral-400 shrink-0" />
                <Command.Input
                  placeholder="Type a command or search sections & projects..."
                  className="w-full bg-transparent text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none font-sans"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-md p-1 text-neutral-500 hover:text-white transition-colors"
                  aria-label="Close command palette"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* List items */}
              <Command.List className="max-h-[380px] overflow-y-auto p-2 scrollbar-none">
                <Command.Empty className="py-8 text-center text-xs text-neutral-500">
                  No matching results found.
                </Command.Empty>

                {/* Quick Actions */}
                <Command.Group
                  heading="Actions"
                  className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 px-2 py-1.5"
                >
                  <Command.Item
                    onSelect={handleCopyEmail}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-xs text-neutral-300 data-[selected=true]:bg-blue-600/15 data-[selected=true]:text-blue-400 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      {copied ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-blue-400" />
                      )}
                      <span>
                        {copied ? "Copied to clipboard!" : "Copy Email Address (venujatech@gmail.com)"}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-neutral-600">action</span>
                  </Command.Item>

                  <Command.Item
                    onSelect={() =>
                      handleSelect(() =>
                        window.open("https://github.com/venujatech-byte", "_blank")
                      )
                    }
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-xs text-neutral-300 data-[selected=true]:bg-blue-600/15 data-[selected=true]:text-blue-400 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Github className="w-4 h-4 text-neutral-400" />
                      <span>Open GitHub Profile</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-600" />
                  </Command.Item>

                  <Command.Item
                    onSelect={() =>
                      handleSelect(() =>
                        window.open(
                          "https://www.linkedin.com/in/contact-venuja-silva",
                          "_blank"
                        )
                      )
                    }
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-xs text-neutral-300 data-[selected=true]:bg-blue-600/15 data-[selected=true]:text-blue-400 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Linkedin className="w-4 h-4 text-blue-400" />
                      <span>Open LinkedIn Profile</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-600" />
                  </Command.Item>
                </Command.Group>

                {/* Section Navigation */}
                <Command.Group
                  heading="Navigation"
                  className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 px-2 py-1.5 mt-2"
                >
                  {[
                    { id: "#hero", label: "Top / Hero" },
                    { id: "#about", label: "01 — About Me & Philosophy" },
                    { id: "#skills", label: "02 — Technical Skills & Tooling" },
                    { id: "#projects", label: "03 — Selected Projects & Systems" },
                    { id: "#experience", label: "04 — Engineering Experience" },
                    { id: "#education", label: "05 — Academic Milestones" },
                    { id: "#workflow", label: "06 — Engineering Methodology" },
                    { id: "#contact", label: "08 — Contact & Inquiry" },
                  ].map((sec) => (
                    <Command.Item
                      key={sec.id}
                      onSelect={() => handleSelect(() => scrollToSection(sec.id))}
                      className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-xs text-neutral-300 data-[selected=true]:bg-blue-600/15 data-[selected=true]:text-blue-400 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <Compass className="w-4 h-4 text-neutral-400" />
                        <span>{sec.label}</span>
                      </div>
                      <span className="text-[10px] font-mono text-neutral-600">jump</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                {/* Featured Projects */}
                <Command.Group
                  heading="Featured Projects"
                  className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 px-2 py-1.5 mt-2"
                >
                  {[
                    {
                      name: "Vendly.lk",
                      desc: "Flagship SME business management platform",
                    },
                    {
                      name: "Netray",
                      desc: "High-performance Rust VPN & Xray client",
                    },
                    {
                      name: "FEDORA-THEME-TAILOR",
                      desc: "Tauri v2 GNOME/GTK customizer for Fedora",
                    },
                    {
                      name: "droidm",
                      desc: "Fast Rust Android device manager with ADB",
                    },
                    {
                      name: "Droidpc",
                      desc: "Zero-copy Android container & input engine",
                    },
                    {
                      name: "orderflow-project",
                      desc: "Python & MySQL automated self-order engine",
                    },
                  ].map((proj) => (
                    <Command.Item
                      key={proj.name}
                      onSelect={() => handleSelect(() => scrollToSection("#projects"))}
                      className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-xs text-neutral-300 data-[selected=true]:bg-blue-600/15 data-[selected=true]:text-blue-400 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <FolderGit2 className="w-4 h-4 text-blue-400 shrink-0" />
                        <span className="font-semibold">{proj.name}</span>
                        <span className="text-neutral-500 text-[11px] truncate hidden sm:inline">
                          — {proj.desc}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-neutral-600 shrink-0">project</span>
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>

              {/* Footer hint */}
              <div className="flex items-center justify-between border-t border-neutral-800/80 px-4 py-2.5 text-[11px] text-neutral-500 font-mono">
                <span>Navigate with ↑ ↓ and Enter</span>
                <span>ESC to close</span>
              </div>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
