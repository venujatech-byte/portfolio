"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, X, ArrowUpRight, Search } from "lucide-react";
import { Github, Linkedin } from "@/components/BrandIcons";
import { useScrollEngine } from "@/components/motion/SmoothScrollEngine";
import CommandPalette from "@/components/CommandPalette";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const navLinks = [
  { name: "About", href: "#about", id: "about" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Education", href: "#education", id: "education" },
  { name: "Workflow", href: "#workflow", id: "workflow" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const { scrollToSection } = useScrollEngine();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 180) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP ScrollTrigger to track active section across normal and pinned sections accurately
  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    navLinks.forEach((link) => {
      const el = document.getElementById(link.id);
      if (!el) return;

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top center",
        end: "bottom center",
        onToggle: (self) => {
          if (self.isActive && window.scrollY >= 180) {
            setActiveSection(link.id);
          }
        },
      });

      triggers.push(st);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id: string
  ) => {
    e.preventDefault();
    setActiveSection(id);
    scrollToSection(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass-nav py-3.5 shadow-lg shadow-black/40 border-b border-neutral-900/60"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo / Brand */}
            <Link
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setActiveSection("");
                scrollToSection("#hero");
              }}
              className="flex items-center gap-2 group focus:outline-none"
              aria-label="Venuja Silva Homepage"
            >
              <span className="font-bold text-sm sm:text-base tracking-[0.18em] uppercase text-white">
                Venuja<span className="text-blue-600">.</span>
              </span>
            </Link>

            {/* Desktop Navigation Links with Gliding Active Line Indicator */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.id)}
                    className={`relative py-1 text-[0.72rem] font-medium tracking-[0.16em] uppercase transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-line"
                        className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-blue-600 rounded-full shadow-sm shadow-blue-500/50"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Action Icons & Visible Cmd+K Command Palette Trigger */}
            <div className="hidden md:flex items-center gap-3">
              {/* Cmd+K Palette Trigger Hint */}
              <button
                type="button"
                onClick={() => setCommandPaletteOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-800 bg-neutral-950/80 hover:bg-neutral-900 hover:border-neutral-700 text-xs text-neutral-400 hover:text-white transition-all cursor-pointer"
                aria-label="Search and command palette (Cmd+K)"
              >
                <Search className="w-3.5 h-3.5 text-neutral-500" />
                <span className="text-[11px] font-sans">Search</span>
                <kbd className="px-1.5 py-0.5 rounded border border-neutral-800 bg-neutral-900 text-[10px] font-mono text-neutral-400">
                  ⌘K
                </kbd>
              </button>

              <a
                href="https://github.com/venujatech-byte"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-neutral-400 hover:text-white rounded-full hover:bg-neutral-900 border border-transparent hover:border-neutral-800 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/contact-venuja-silva"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-neutral-400 hover:text-white rounded-full hover:bg-neutral-900 border border-transparent hover:border-neutral-800 transition-colors"
                aria-label="LinkedIn Profile"
                title="Venuja Silva LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setActiveSection("contact");
                  scrollToSection("#contact");
                }}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-[0.72rem] font-semibold tracking-[0.14em] uppercase bg-blue-600 hover:bg-blue-500 text-white transition-all duration-300 hover:-translate-y-0.5 shadow-md shadow-blue-600/20 cursor-pointer"
              >
                Let&apos;s Connect
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mobile Menu & Palette Buttons */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setCommandPaletteOpen(true)}
                className="p-2 text-neutral-400 hover:text-white rounded-lg bg-neutral-900 border border-neutral-800"
                aria-label="Search and command palette"
              >
                <Search className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveSection("contact");
                  scrollToSection("#contact");
                }}
                className="px-3.5 py-1.5 rounded-full text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-white bg-blue-600 cursor-pointer"
              >
                Connect
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-300 hover:text-white rounded-lg transition-colors bg-neutral-900 border border-neutral-800"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden glass-nav px-4 py-5 border-b border-neutral-900"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      setActiveSection(link.id);
                      scrollToSection(link.href);
                    }}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeSection === link.id
                        ? "text-blue-400 bg-blue-600/10"
                        : "text-slate-200 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-3 mt-2 flex items-center gap-4">
                  <a
                    href="https://github.com/venujatech-byte"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs text-slate-300 hover:text-white"
                  >
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/contact-venuja-silva"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs text-slate-300 hover:text-white"
                  >
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Render Command Palette */}
      <CommandPalette
        open={commandPaletteOpen}
        onOpenChange={setCommandPaletteOpen}
      />
    </>
  );
}
