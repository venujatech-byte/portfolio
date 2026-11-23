"use client";

import { useState, useRef, useEffect } from "react";
import {
  GraduationCap,
  Calendar,
  Award,
  ChevronDown,
  ChevronUp,
  Bot,
  FlaskConical,
  Lightbulb,
  TreePine,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SpotlightCard from "@/components/motion/SpotlightCard";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Education() {
  const [showAllOL, setShowAllOL] = useState(false);
  const [activeNodes, setActiveNodes] = useState<number[]>([]);

  const roadmapContainerRef = useRef<HTMLDivElement>(null);
  const spineLineRef = useRef<HTMLDivElement>(null);
  const cardElementsRef = useRef<(HTMLDivElement | null)[]>([]);

  const alResults = [
    { subject: "Chemistry", grade: "A", highlight: true },
    { subject: "Physics", grade: "B", highlight: false },
    { subject: "Biology", grade: "C", highlight: false },
    { subject: "General English", grade: "A", highlight: true },
  ];

  const olResults = [
    { subject: "English Language", grade: "A", highlight: true },
    { subject: "Mathematics", grade: "A", highlight: true },
    { subject: "Science", grade: "A", highlight: true },
    { subject: "I.C.T", grade: "A", highlight: true },
    { subject: "Business Studies", grade: "A", highlight: true },
    { subject: "History", grade: "A", highlight: true },
    { subject: "Buddhism", grade: "A", highlight: true },
    { subject: "Sinhala Language", grade: "A", highlight: true },
    { subject: "English Literature", grade: "B", highlight: false },
  ];

  const extracurriculars = [
    { title: "Robotics Society", role: "Active Member", icon: Bot },
    { title: "Science Society", role: "Active Member", icon: FlaskConical },
    { title: "New Invention Society", role: "Active Member", icon: Lightbulb },
    { title: "Environmental Society", role: "Active Member", icon: TreePine },
    { title: "Taekwondo", role: "Athlete & Competitor", icon: ShieldCheck },
  ];

  const milestones = [
    {
      id: "bsc-degree",
      period: "Upcoming Jan 2027",
      status: "Upcoming",
      statusType: "accent",
      title: "BSc (Hons) in Computer Science",
      institution:
        "University of Westminster, UK & Informatics Institute of Technology (IIT), Sri Lanka",
      description:
        "Undergraduate curriculum covering data structures, algorithms, object-oriented design, distributed systems, cloud computing, and advanced software engineering principles.",
      highlight: "Full Degree Program • Affiliated UK Campus",
      meta: "4-Year Honors Degree",
      icon: GraduationCap,
    },
    {
      id: "infoschol",
      period: "July 2026 – Sept 2026",
      status: "9-Week Intensive",
      statusType: "highlight",
      title: "InfoSchol Induction Program",
      institution: "Informatics Institute of Technology (IIT), Sri Lanka",
      description:
        "Hands-on project-based engineering program emphasizing programming fundamentals, collaborative agile leadership, and rapid prototyping. Culminated in the end-to-end architecture and Demo Day presentation of Vendly.lk.",
      highlight: "Demo Day Project Lead (Vendly.lk)",
      meta: "Student ID: 20260631",
      icon: Award,
    },
    {
      id: "al-levels",
      period: "Jan 2024",
      status: "Completed",
      statusType: "muted",
      title: "GCE Advanced Level (2023 A/L)",
      institution: "Nalanda College, Colombo",
      description:
        "Rigorous analytical preparation in natural sciences, developing critical deduction, empirical modeling, and mathematical problem-solving skills.",
      highlight: "Biological Science Stream • Index: 6057985",
      meta: "Jan 2024 Examination",
      icon: GraduationCap,
      type: "al",
    },
    {
      id: "ol-levels",
      period: "March 2021",
      status: "8 As, 1 B",
      statusType: "muted",
      title: "GCE Ordinary Level (2020 O/L)",
      institution: "Nalanda College, Colombo",
      description:
        "Secondary academic foundation across mathematics, sciences, information communication technology, business studies, and languages.",
      highlight: "Sinhala Medium • Index: 60107448",
      meta: "March 2021 Examination",
      icon: GraduationCap,
      type: "ol",
    },
    {
      id: "extracurricular",
      period: "2018 – 2024",
      status: "Extracurricular & Athletics",
      statusType: "muted",
      title: "Societies Leadership & Taekwondo",
      institution: "Nalanda College Colombo & Martial Arts Athletics",
      description:
        "Active member across academic and technology societies with competitive martial arts athletic training fostering discipline, stamina, and resilience.",
      highlight: "Robotics, Inventions & Martial Arts",
      meta: "5 Student Societies",
      icon: Bot,
      type: "extracurricular",
    },
  ];

  // GSAP ScrollTrigger for Drawing Spine Line and Node Sequential Illuminations
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isMobileOrReduced: "(max-width: 1023px), (prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop } = (context.conditions ?? {}) as { isDesktop?: boolean };

        if (spineLineRef.current && roadmapContainerRef.current) {
          // Animate central spine line drawing down with silky weighted scrub
          gsap.fromTo(
            spineLineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: roadmapContainerRef.current,
                start: "top 75%",
                end: "bottom 85%",
                scrub: 1.2,
              },
            }
          );
        }

        // Sequential card entrance and node illumination with gentle easing
        cardElementsRef.current.forEach((card, idx) => {
          if (!card) return;

          const xOffset = isDesktop ? (idx % 2 === 0 ? -30 : 30) : 20;

          gsap.fromTo(
            card,
            {
              opacity: 0,
              x: xOffset,
              willChange: "transform, opacity",
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.75,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
                toggleActions: "play none none reverse",
                onEnter: () => {
                  setActiveNodes((prev) => [...new Set([...prev, idx])]);
                },
                onLeaveBack: () => {
                  setActiveNodes((prev) => prev.filter((n) => n !== idx));
                },
              },
            }
          );
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="education"
      className="py-24 md:py-32 relative bg-black scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Proper Scroll Margin to Prevent Clipping */}
        <div className="mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-blue-600 inline-block" />
            <span className="eyebrow">05 — Education &amp; Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05]">
            Academic Milestones &amp; <span className="text-blue-500">Qualifications</span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl mt-4 leading-relaxed">
            Formal computer science degree, project-based induction program, secondary education
            at Nalanda College Colombo, and extracurricular leadership.
          </p>
        </div>

        {/* Scroll-Driven Interactive Chronological Roadmap */}
        <div ref={roadmapContainerRef} className="relative">
          {/* ============================================================== */}
          {/* VERTICAL SPINES (Desktop: Center spine; Mobile: Left spine)   */}
          {/* ============================================================== */}
          {/* Desktop Center Spine */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-6 bottom-6 w-0.5 bg-neutral-900 pointer-events-none">
            <div
              ref={spineLineRef}
              className="w-full h-full bg-gradient-to-b from-blue-600 via-blue-500 to-sky-400 origin-top shadow-[0_0_12px_rgba(37,99,235,0.6)]"
              style={{ transform: "scaleY(0)", transformOrigin: "top center" }}
            />
          </div>

          {/* Mobile Left-Aligned Spine */}
          <div className="block lg:hidden absolute left-5 top-6 bottom-6 w-0.5 bg-neutral-900 pointer-events-none">
            <div
              className="w-full h-full bg-gradient-to-b from-blue-600 to-blue-400 origin-top"
              style={{
                transform: `scaleY(${Math.min(1, (activeNodes.length / milestones.length) * 1.1)})`,
                transformOrigin: "top center",
                transition: "transform 0.4s ease-out",
              }}
            />
          </div>

          {/* Roadmap Milestones List */}
          <div className="space-y-12 sm:space-y-16">
            {milestones.map((m, idx) => {
              const isEven = idx % 2 === 0;
              const isNodeActive = activeNodes.includes(idx);
              const IconComp = m.icon;

              return (
                <div
                  key={m.id}
                  className={`relative flex items-center ${
                    isEven ? "lg:flex-row-reverse" : "lg:flex-row"
                  } flex-row`}
                >
                  {/* Empty Spacer Column for Desktop Alternating Layout */}
                  <div className="hidden lg:block lg:w-1/2" />

                  {/* ============================================================== */}
                  {/* MILESTONE NODE ON SPINDLE                                      */}
                  {/* ============================================================== */}
                  <div className="absolute left-5 lg:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                    <div
                      className={`w-9 h-9 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                        isNodeActive
                          ? "border-blue-400 bg-blue-600 text-white shadow-[0_0_16px_rgba(37,99,235,0.7)] ring-4 ring-blue-500/20 scale-110"
                          : "border-neutral-800 bg-neutral-950 text-neutral-500"
                      }`}
                    >
                      <IconComp className="w-4 h-4" />
                    </div>
                  </div>

                  {/* ============================================================== */}
                  {/* MILESTONE CARD CONTENT                                         */}
                  {/* ============================================================== */}
                  <div
                    ref={(el) => {
                      cardElementsRef.current[idx] = el;
                    }}
                    className="w-full pl-14 sm:pl-16 lg:pl-0 lg:w-1/2"
                  >
                    <div
                      className={`${
                        isEven ? "lg:mr-10 xl:mr-14" : "lg:ml-10 xl:ml-14"
                      }`}
                    >
                      <SpotlightCard
                        className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
                          isNodeActive
                            ? "border-blue-500/30 bg-neutral-950/90 shadow-xl shadow-black/80 ring-1 ring-blue-500/10"
                            : "border-neutral-900 bg-neutral-950/60"
                        }`}
                        spotlightColor="rgba(37, 99, 235, 0.16)"
                      >
                        {/* Card Header: Date & Status Badges */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="font-mono text-xs text-neutral-400 flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-blue-500" />
                            {m.period}
                          </span>

                          <span
                            className={`chip py-0.5 px-2.5 text-[10px] font-semibold ${
                              m.statusType === "accent"
                                ? "bg-blue-600/10 border-blue-500/30 text-blue-400"
                                : m.statusType === "highlight"
                                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                : "bg-neutral-900 border-neutral-800 text-neutral-300"
                            }`}
                          >
                            {m.status}
                          </span>
                        </div>

                        {/* Title & Institution */}
                        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1">
                          {m.title}
                        </h3>

                        <p className="text-xs sm:text-sm font-semibold text-neutral-300 mb-4">
                          {m.institution}
                        </p>

                        {/* Description */}
                        <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-6">
                          {m.description}
                        </p>

                        {/* Special Content for AL Results */}
                        {m.type === "al" && (
                          <div className="grid grid-cols-2 gap-2 mb-6">
                            {alResults.map((res) => (
                              <div
                                key={res.subject}
                                className="p-2.5 rounded-lg bg-neutral-900/60 border border-neutral-800/80 flex items-center justify-between"
                              >
                                <span className="text-xs text-neutral-300 truncate mr-2">
                                  {res.subject}
                                </span>
                                <span
                                  className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                                    res.grade === "A"
                                      ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                                      : "bg-neutral-800 text-neutral-300 border border-neutral-700"
                                  }`}
                                >
                                  {res.grade}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Special Content for OL Results */}
                        {m.type === "ol" && (
                          <div className="mb-6">
                            <div className="grid grid-cols-2 gap-2">
                              {(showAllOL ? olResults : olResults.slice(0, 4)).map((res) => (
                                <div
                                  key={res.subject}
                                  className="p-2.5 rounded-lg bg-neutral-900/60 border border-neutral-800/80 flex items-center justify-between"
                                >
                                  <span className="text-xs text-neutral-300 truncate mr-2">
                                    {res.subject}
                                  </span>
                                  <span
                                    className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                                      res.grade === "A"
                                        ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                                        : "bg-neutral-800 text-neutral-300 border border-neutral-700"
                                    }`}
                                  >
                                    {res.grade}
                                  </span>
                                </div>
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={() => setShowAllOL(!showAllOL)}
                              className="mt-3 w-full py-2 px-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-medium text-neutral-300 hover:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <span>
                                {showAllOL
                                  ? "Show Less"
                                  : "View All 9 Subject Results (8 As, 1 B)"}
                              </span>
                              {showAllOL ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        )}

                        {/* Special Content for Extracurriculars */}
                        {m.type === "extracurricular" && (
                          <div className="flex flex-wrap gap-2 mb-6">
                            {extracurriculars.map((act) => {
                              const ActIcon = act.icon;
                              return (
                                <span
                                  key={act.title}
                                  className="chip text-[11px] py-1 px-3 bg-neutral-900 border-neutral-800 text-neutral-300 flex items-center gap-2"
                                >
                                  <ActIcon className="w-3.5 h-3.5 text-blue-400" />
                                  <span>{act.title}</span>
                                </span>
                              );
                            })}
                          </div>
                        )}

                        {/* Card Footer: Accurate Key Highlight & Meta ID */}
                        <div className="pt-4 border-t border-neutral-900 flex items-center justify-between text-xs font-mono text-neutral-400">
                          <div className="flex items-center gap-2 truncate mr-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                            <span className="truncate">{m.highlight}</span>
                          </div>
                          <span className="text-[11px] text-neutral-500 shrink-0">
                            {m.meta}
                          </span>
                        </div>
                      </SpotlightCard>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
