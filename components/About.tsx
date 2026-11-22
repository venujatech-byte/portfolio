"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Smartphone,
  Cpu,
  Users,
  CheckCircle2,
  FolderGit2,
  Terminal,
} from "lucide-react";
import SpotlightCard from "@/components/motion/SpotlightCard";

export default function About() {
  const throughLineRef = useRef<HTMLDivElement>(null);
  const [activePillarIndex, setActivePillarIndex] = useState(0);

  const throughLine = [
    {
      num: "01",
      title: "Frontend & Web Architecture",
      summary:
        "Modular component engineering, responsive state management, and real-time cloud data pipelines with React, Next.js, and Firebase.",
      tag: "Component-Driven Web",
      icon: Smartphone,
    },
    {
      num: "02",
      title: "Embedded Systems & IoT",
      summary:
        "Designing firmware in Embedded C++, interfacing physical sensors, Wi-Fi connectivity, and cloud alerting with ESP32 and Arduino.",
      tag: "Firmware & Edge Computing",
      icon: Cpu,
    },
    {
      num: "03",
      title: "Backend & Systems Logic",
      summary:
        "Building robust REST endpoints with Flask, asynchronous sockets, and Python subprocess pipelines to manage developer services.",
      tag: "Microservices & APIs",
      icon: Terminal,
    },
    {
      num: "04",
      title: "Product Delivery & Leadership",
      summary:
        "Leading technical delivery on Vendly.lk, architecting UI/UX wireframes in Figma, coordinating team tasks, and managing GitHub reviews.",
      tag: "Team Leadership & Agile",
      icon: Users,
    },
    {
      num: "05",
      title: "Developer Productivity Tools",
      summary:
        "Crafting multithreaded desktop applications with Python Tkinter to monitor developer servers, capture logs, and manage process ports.",
      tag: "Native Desktop Utilities",
      icon: FolderGit2,
    },
  ];

  const focusChips = [
    "React & Next.js",
    "Embedded C/C++",
    "ESP32 & Arduino",
    "Flask & REST APIs",
    "Firebase Firestore",
    "Python Desktop Utilities",
    "Figma UI/UX Systems",
    "Git & GitHub Workflows",
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="rule-accent" />
            <span className="eyebrow">01 — About Me</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05]">
            Turning Technical Concepts Into <br className="hidden sm:inline" />
            <span className="text-blue-500">Dependable Solutions</span>
          </h2>
        </motion.div>

        {/* Narrative & Focus Chips Block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="surface-card p-6 sm:p-10 md:p-12 mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <p className="text-xl sm:text-2xl text-neutral-200 font-semibold leading-relaxed tracking-tight mb-6">
                I am a software engineer focused on building practical, resilient systems
                across web, hardware, and desktop environments.
              </p>
              <div className="space-y-4 text-neutral-400 text-sm sm:text-base leading-relaxed">
                <p>
                  My work spans the full engineering spectrum. As the{" "}
                  <span className="text-white font-medium">Team Leader &amp; Full-Stack Engineer on Vendly.lk</span>,
                  I spearheaded our team&apos;s product development: architecting user flows and wireframes in
                  Figma, structuring modular React frontend and Flask backend services, integrating Firebase databases,
                  and maintaining our GitHub development roadmap.
                </p>
                <p>
                  Beyond the browser, I build autonomous IoT solutions using ESP32 and Arduino,
                  developing low-level C++ firmware that reads real-time environmental sensors and dispatches
                  encrypted cloud alerts via Telegram.
                </p>
                <p>
                  Whether deploying a distributed web app or optimizing embedded firmware loops,
                  my philosophy is simple: write clean code, eliminate friction, and build things that work reliably.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 lg:pl-6 lg:border-l lg:border-neutral-900">
              <p className="eyebrow mb-4">Core Focus Areas</p>
              <div className="flex flex-wrap gap-2">
                {focusChips.map((chip) => (
                  <motion.span
                    key={chip}
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="chip cursor-default"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 mr-2 shrink-0" />
                    {chip}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sticky Desktop Split Layout: The Through-Line (Five Pillars) */}
        <div ref={throughLineRef} className="relative pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Sticky Pin on Desktop */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="rule-accent" />
                <span className="eyebrow">The Through-Line</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-snug mb-4">
                Five Pillars Anchoring <br className="hidden sm:inline" />
                <span className="text-blue-500">My Engineering Practice</span>
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-md mb-8">
                A disciplined through-line bridging high-level interface design, distributed cloud APIs,
                low-level edge silicon, and developer velocity.
              </p>

              {/* Vertical Progress Bar Tracker */}
              <div className="hidden lg:flex items-center gap-4">
                <div className="w-1 h-32 rounded-full bg-neutral-900 overflow-hidden relative">
                  <motion.div
                    className="w-full bg-blue-600 rounded-full transition-all duration-300"
                    style={{
                      height: `${((activePillarIndex + 1) / throughLine.length) * 100}%`,
                    }}
                  />
                </div>
                <div className="text-xs font-mono text-neutral-500 space-y-1">
                  <div>
                    Pillar <span className="text-blue-400 font-bold">0{activePillarIndex + 1}</span> of 0{throughLine.length}
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    {throughLine[activePillarIndex]?.tag}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Five Pillars Cards */}
            <div className="lg:col-span-7 space-y-4">
              {throughLine.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <motion.div
                    key={item.num}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    onViewportEnter={() => setActivePillarIndex(idx)}
                  >
                    <SpotlightCard
                      className="p-6 sm:p-7 group hover:border-blue-600/30 transition-all duration-300"
                      spotlightColor="rgba(37, 99, 235, 0.16)"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs font-bold text-blue-500 tracking-wider">
                              {item.num}
                            </span>
                            <span className="chip py-0 px-2 text-[10px] text-neutral-400">
                              {item.tag}
                            </span>
                          </div>
                          <div className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-blue-400 group-hover:scale-110 group-hover:border-blue-600/40 transition-all">
                            <IconComp className="w-4 h-4" />
                          </div>
                        </div>

                        <h4 className="text-base sm:text-lg font-bold text-white tracking-tight mb-2 group-hover:text-blue-400 transition-colors">
                          {item.title}
                        </h4>

                        <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
