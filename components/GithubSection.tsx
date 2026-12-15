import {
  FolderGit2,
  ArrowUpRight,
} from "lucide-react";
import { Github } from "@/components/BrandIcons";
import ReadingLead from "./ReadingLead";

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
    <section id="github" aria-labelledby="github-title" className="relative bg-black py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ReadingLead id="github-title" eyebrow="07 · Open Source Repositories"
          title={<>Verified Code on <span className="text-blue-400">GitHub</span></>}>
          <p>
            Inspect public repositories spanning responsive web platforms, native Rust desktop utilities, Linux container runtimes, and embedded IoT firmware on{" "}
            <span className="break-words font-mono font-medium text-blue-400">github.com/venujatech-byte</span>.
          </p>
          <a href="https://github.com/venujatech-byte" target="_blank" rel="noopener noreferrer"
            className="project-inspect mt-3">
            <Github className="size-4" /> Explore My GitHub <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </ReadingLead>

        <ul className="reading-list grid grid-cols-1 gap-3 md:grid-cols-2" aria-label="Verified GitHub repositories">
          {verifiedRepositories.map((repo) => (
            <li key={repo.name} className="reading-reveal min-w-0">
              <a href={repo.url} target="_blank" rel="noopener noreferrer"
                className="repo-card group flex h-full flex-col justify-between rounded-2xl p-4 sm:p-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5 font-mono text-sm font-semibold text-white group-hover:text-blue-400 transition-colors min-w-0 break-words">
                      <FolderGit2 className="w-4 h-4 text-blue-400 shrink-0" />
                      <span className="min-w-0 break-all">{repo.name}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-neutral-600 group-hover:text-blue-400 transition-colors" />
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-5">
                    {repo.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400 font-mono">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${repo.langColor}`} />
                    <span>{repo.language}</span>
                  </div>
                  <span className="chip py-0 px-2 text-[10px]">
                    {repo.tag}
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}