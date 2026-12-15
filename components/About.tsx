"use client";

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

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 md:py-32 relative bg-black scroll-mt-20 lg:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-blue-600 inline-block" />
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
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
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

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-start lg:gap-12 xl:gap-20">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow mb-4 flex items-center gap-3"><span className="rule-accent" />The Through-Line</p>
            <h3 className="max-w-[15ch] text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl xl:text-5xl">
              Five Pillars Anchoring <span className="text-blue-400">My Engineering Practice</span>
            </h3>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-400">
              A disciplined through-line bridging high-level interface design, distributed cloud APIs,
              low-level edge silicon, and developer velocity.
            </p>
            <ol className="mt-7 hidden gap-1 border-l border-blue-500/20 pl-4 lg:grid" aria-label="Pillar index">
              {throughLine.map((pillar) => (
                <li key={pillar.num}>
                  <a href={`#pillar-${pillar.num}`} className="group flex items-center gap-3 rounded-lg px-2 py-2 text-xs text-neutral-400 motion-safe:transition-colors hover:bg-blue-500/10 hover:text-white">
                    <span className="font-mono text-blue-400">{pillar.num}</span>
                    {pillar.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <ol className="grid gap-3 sm:gap-4">
            {throughLine.map(({ num, title, summary, tag, icon: Icon }) => (
              <li key={num} id={`pillar-${num}`} className="scroll-mt-28">
                <SpotlightCard className="pillar-card">
                  <div className="grid grid-cols-[auto_1fr] items-start gap-3.5 sm:gap-5">
                    <div className="grid size-10 place-content-center rounded-xl bg-blue-400/10 text-blue-300 sm:size-12">
                      <Icon aria-hidden="true" className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="mb-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.68rem] font-mono uppercase tracking-wide">
                        <span className="text-blue-300">{num} / 05</span>
                        <span className="text-neutral-500">{tag}</span>
                      </div>
                      <h4 className="text-base font-semibold tracking-tight text-white sm:text-lg">{title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">{summary}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
