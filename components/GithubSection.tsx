"use client";

import { motion } from "motion/react";
import {
  FolderGit2,
  ArrowUpRight,
} from "lucide-react";
import { Github } from "@/components/BrandIcons";

export default function GithubSection() {
  const verifiedRepositories = [
    {
      num: "01",
      name: "Vendly.lk",
      description: "Centralized SME business management system with AI chatbot order automation, multi-channel inventory, and billing.",
      language: "React / Flask / Firebase",
      langColor: "bg-yellow-400",
      url: "https://github.com/venujatech-byte/Vendly.lk.git",
      tag: "Web Platform",
    },
    {
      num: "02",
      name: "Netray",
      description: "Modern, ultra-fast VPN, V2Ray/Xray, and SSH tunneling client in Rust with Iced GUI, Linux TUN routing, and GNOME proxy control.",
      language: "Rust",
      langColor: "bg-orange-500",
      url: "https://github.com/venujatech-byte/Netray.git",
      tag: "Rust Network Tool",
    },
    {
      num: "03",
      name: "FEDORA-THEME-TAILOR",
      description: "GTK 3, GTK 4 (Libadwaita), and GNOME Shell appearance customizer for Fedora Linux with live previews and snapshot backups.",
      language: "Tauri v2 / TypeScript / Rust",
      langColor: "bg-blue-400",
      url: "https://github.com/venujatech-byte/FEDORA-THEME-TAILOR.git",
      tag: "Desktop App",
    },
    {
      num: "04",
      name: "droidm",
      description: "Fast Android device manager GUI for Linux built in Rust with egui/eframe, integrating ADB, wireless pairing, and scrcpy.",
      language: "Rust / ADB",
      langColor: "bg-emerald-400",
      url: "https://github.com/venujatech-byte/droidm.git",
      tag: "Android Utility",
    },
    {
      num: "05",
      name: "Droidpc",
      description: "Zero-copy Android container runtime and low-latency gaming input engine in Rust for Linux Wayland with LineageOS user-space.",
      language: "Rust / Linux Containers",
      langColor: "bg-purple-400",
      url: "https://github.com/venujatech-byte/Droidpc.git",
      tag: "Systems Engine",
    },
    {
      num: "06",
      name: "orderflow-project",
      description: "Automated self-order and customer commerce engine with Python backend, MySQL relational storage, and Cloudflare integration.",
      language: "Python / MySQL",
      langColor: "bg-sky-400",
      url: "https://github.com/venujatech-byte/orderflow-project.git",
      tag: "Automation Bot",
    },
    {
      num: "07",
      name: "Server_Launcher",
      description: "Lightweight dev server launcher GUI in Rust (egui) and Python (Tkinter) with port monitoring and one-click process termination.",
      language: "Rust / Python",
      langColor: "bg-amber-400",
      url: "https://github.com/venujatech-byte/Server_Launcher.git",
      tag: "Developer Tool",
    },
    {
      num: "08",
      name: "ESP_Weather_BOT",
      description: "Hyper-local ESP32 weather monitoring station correlating physical rain sensors with forecast APIs to dispatch Telegram alerts.",
      language: "C++ / Embedded",
      langColor: "bg-cyan-400",
      url: "https://github.com/venujatech-byte/ESP_Weather_BOT.git",
      tag: "IoT & Firmware",
    },
  ];

  return (
    <section id="github" className="py-20 sm:py-24 md:py-32 relative bg-black scroll-mt-20 lg:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="surface-card p-5 sm:p-10 md:p-16 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="rule-accent" />
                <span className="eyebrow">07 — Open Source Repositories</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.05]">
                Verified Code on <span className="text-blue-500">GitHub</span>
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mt-4 max-w-2xl">
                Inspect public repositories spanning responsive web platforms, native Rust desktop utilities, Linux container runtimes, and embedded IoT firmware on{" "}
                <span className="text-blue-400 font-mono font-medium">github.com/venujatech-byte</span>.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="https://github.com/venujatech-byte"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto justify-center group inline-flex items-center gap-2 rounded-full px-7 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl shadow-blue-600/25"
              >
                <Github className="w-4 h-4" />
                Explore My GitHub
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Featured Repository Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {verifiedRepositories.map((repo, idx) => (
              <motion.a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, transition: { duration: 0.25 } }}
                transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="p-4 sm:p-6 rounded-2xl bg-neutral-950/80 hover:bg-neutral-900 border border-neutral-900 hover:border-blue-600/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5 font-mono text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                      <FolderGit2 className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>{repo.name}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-neutral-600 group-hover:text-blue-400 transition-colors" />
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-5">
                    {repo.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-neutral-900 text-xs text-neutral-400 font-mono">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${repo.langColor}`} />
                    <span>{repo.language}</span>
                  </div>
                  <span className="chip py-0 px-2 text-[10px]">
                    {repo.tag}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}