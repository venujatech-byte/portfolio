"use client";

import { useState, useEffect, useRef, type MouseEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X, ArrowUpRight, Search } from "lucide-react";
import { Github, Linkedin } from "@/components/BrandIcons";
import CommandPalette from "@/components/CommandPalette";

const navLinks = [
  { num: "01", name: "About", href: "#about", id: "about" },
  { num: "02", name: "Projects", href: "#projects", id: "projects" },
  { num: "03", name: "Skills", href: "#skills", id: "skills" },
  { num: "04", name: "Experience", href: "#experience", id: "experience" },
  { num: "05", name: "Education", href: "#education", id: "education" },
  { num: "06", name: "Methodology", href: "#workflow", id: "workflow" },
  { num: "07", name: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const sections = navLinks.flatMap(({ id }) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    let frame = 0;

    function update() {
      frame = 0;
      const viewport = window.innerHeight;
      const scrollY = window.scrollY;
      // Read the painted document, not the last clicked target or timeline.
      const line = (headerRef.current?.offsetHeight ?? 72) + Math.min(viewport * 0.18, 125);
      let active: HTMLElement | undefined;
      for (const section of sections) {
        if (section.getBoundingClientRect().top > line) break;
        active = section;
      }
      const fitsViewport = document.documentElement.scrollHeight <= viewport + 2;
      const atEnd = !fitsViewport && scrollY + viewport >= document.documentElement.scrollHeight - 2;
      setActiveSection((atEnd ? sections[sections.length - 1] : active)?.id ?? "");
      setScrolled(scrollY > 20);
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    if (headerRef.current) resize.observe(headerRef.current);
    sections.forEach((section) => resize.observe(section));
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      resize.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMobileMenuOpen(false);
      menuButton.current?.focus();
    }
    const desktop = window.matchMedia("(min-width: 64rem)");
    function onDesktop(event: MediaQueryListEvent) {
      if (event.matches) setMobileMenuOpen(false);
    }
    window.addEventListener("keydown", escape);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [mobileMenuOpen]);

  function closeMenuOnNavigate(event: MouseEvent<HTMLAnchorElement>) {
    if (!event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
      setMobileMenuOpen(false);
    }
  }

  return (
    <>
      <header
        ref={headerRef}
        className={`portfolio-nav fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || mobileMenuOpen
            ? "glass-nav shadow-lg shadow-black/40"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[91rem] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="portfolio-nav-row flex items-center justify-between gap-3">
            {/* Logo / Brand */}
            <Link
              href="/#hero"
              onClick={closeMenuOnNavigate}
              className="flex items-center gap-2 group"
              aria-label="Venuja Silva Homepage"
            >
              <span className="font-semibold text-xl sm:text-2xl tracking-[-.035em] text-white">
                Venuja<span className="text-blue-600">.</span>
              </span>
            </Link>

            {/* The line belongs to the current link, including during fast scroll. */}
            <nav className="hidden lg:flex shrink-0 items-center gap-2 xl:gap-6" aria-label="Main navigation">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative flex min-h-11 items-center text-sm font-medium transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span aria-hidden="true" className="nav-active-line" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Right Action Icons & Visible Cmd+K Command Palette Trigger */}
            <div className="hidden lg:flex shrink-0 items-center gap-2">
              {/* Cmd+K Palette Trigger Hint */}
              <button
                type="button"
                onClick={() => setCommandPaletteOpen(true)}
                className="inline-flex items-center gap-2 min-h-11 px-3 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-xs text-neutral-400 hover:text-white transition-all cursor-pointer"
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
                className="hidden 2xl:block p-2 text-neutral-400 hover:text-white rounded-full hover:bg-neutral-900 border border-transparent hover:border-neutral-800 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/contact-venuja-silva"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden 2xl:block p-2 text-neutral-400 hover:text-white rounded-full hover:bg-neutral-900 border border-transparent hover:border-neutral-800 transition-colors"
                aria-label="LinkedIn Profile"
                title="Venuja Silva LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                onClick={closeMenuOnNavigate}
                className="inline-flex items-center gap-2 min-h-11 rounded-full px-4 text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all duration-300 hover:-translate-y-0.5 shadow-md shadow-blue-600/20 cursor-pointer"
              >
                Let&apos;s Connect
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile Header Actions (< 1024px) */}
            <div className="flex lg:hidden items-center gap-2.5">
              <a
                href="#contact"
                onClick={closeMenuOnNavigate}
                className="inline-flex min-h-10 items-center justify-center px-3.5 py-1.5 rounded-full text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-white bg-blue-600 hover:bg-blue-500 transition-colors cursor-pointer"
              >
                Connect
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                ref={menuButton}
                aria-controls="mobile-nav-drawer"
                aria-expanded={mobileMenuOpen}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-200 hover:text-white rounded-xl transition-colors bg-neutral-900 border border-neutral-800 cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-blue-400" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer Full-Screen Slide-Over (< 1024px) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden fixed inset-x-0 top-[var(--portfolio-nav-height)] bottom-0 z-40 bg-black/98 backdrop-blur-2xl flex flex-col justify-between p-5 sm:p-6 overflow-y-auto border-t border-neutral-900/90"
              id="mobile-nav-drawer"
            >
              <div className="flex flex-col gap-1.5">
                {/* Quick Search Button */}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCommandPaletteOpen(true);
                  }}
                  className="min-h-[44px] w-full flex items-center justify-between px-4 py-2.5 mb-3 rounded-xl border border-neutral-800 bg-neutral-900/80 text-xs text-neutral-300 hover:border-neutral-700 transition-colors cursor-pointer"
                  aria-label="Search and command palette (Cmd+K)"
                >
                  <div className="flex items-center gap-2.5">
                    <Search className="w-4 h-4 text-blue-400" />
                    <span className="font-medium text-neutral-200">Quick Search</span>
                  </div>
                  <kbd className="px-2 py-0.5 rounded border border-neutral-700 bg-neutral-800 text-[10px] font-mono text-neutral-400">
                    ⌘K
                  </kbd>
                </button>

                {/* Section Links */}
                <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={closeMenuOnNavigate}
                        aria-current={isActive ? "location" : undefined}
                        className={`min-h-[48px] px-4 py-3 rounded-xl flex items-center justify-between text-sm transition-colors ${
                          isActive
                            ? "text-white bg-blue-600/15 border border-blue-500/30 font-semibold"
                            : "text-neutral-300 hover:text-white hover:bg-neutral-900/60 border border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-blue-400/80">
                            {link.num}
                          </span>
                          <span className="tracking-wide uppercase text-xs">{link.name}</span>
                        </div>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-sm shadow-blue-500/80" />
                        )}
                      </a>
                    );
                  })}
                </nav>
              </div>

              {/* Drawer Footer: Socials & Direct Connect */}
              <div className="pt-5 mt-5 border-t border-neutral-900 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href="https://github.com/venujatech-byte"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-900 text-xs text-neutral-300 hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/contact-venuja-silva"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-900 text-xs text-neutral-300 hover:text-white transition-colors"
                  >
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </a>
                </div>

                <a
                  href="#contact"
                  onClick={closeMenuOnNavigate}
                  className="min-h-[48px] w-full flex items-center justify-center gap-2 rounded-xl text-xs font-semibold tracking-wider uppercase bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20 cursor-pointer"
                >
                  Let&apos;s Connect
                  <ArrowUpRight className="w-4 h-4" />
                </a>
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
