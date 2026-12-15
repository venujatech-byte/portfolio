import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Github, Linkedin } from "@/components/BrandIcons";

export default function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="hero-shell bg-black">
      <div className="hero-layout mx-auto max-w-[91rem] px-4 sm:px-8 lg:px-10">
        <figure className="hero-portrait">
          <Image
            src="/images/hero-portrait-v4.png"
            alt="Venuja Silva speaking into a microphone"
            fill
            preload
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover object-left"
          />
          <figcaption className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-2 px-4 py-4 text-[10px] uppercase tracking-[.2em] text-neutral-300 sm:px-6">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-blue-400" />
            Venuja Silva · Software engineer
          </figcaption>
        </figure>
        <div className="hero-copy">
          <p className="eyebrow flex items-center gap-3"><span className="rule-accent" /> Web · Systems · Embedded</p>
          <h1 id="hero-title" className="hero-title mt-5 max-w-[11ch] text-[clamp(3.2rem,7.6vw,7.25rem)] font-semibold leading-[.91] tracking-[-.075em] text-white">
            Venuja <span className="text-blue-400">Silva.</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-base font-semibold leading-relaxed text-neutral-200 sm:text-lg">
            Team Leader &amp; Full-Stack Engineer at Vendly.lk
          </p>
          <p className="mt-3 max-w-[32rem] text-sm leading-relaxed text-neutral-400 sm:text-base">
            I build web applications, Rust tools, and connected devices. My work spans mobile companions,
            AI-assisted workflows, and ESP32 firmware.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a href="#projects" className="project-inspect">Explore My Work <ArrowUpRight aria-hidden="true" className="size-4" /></a>
            <a href="#contact" className="project-link">Let&apos;s Connect</a>
            <a href="https://github.com/venujatech-byte" target="_blank" rel="noopener noreferrer" className="project-step" aria-label="Venuja Silva GitHub"><Github className="size-4" /></a>
            <a href="https://www.linkedin.com/in/contact-venuja-silva" target="_blank" rel="noopener noreferrer" className="project-step" aria-label="Venuja Silva LinkedIn"><Linkedin className="size-4" /></a>
          </div>
          <a href="#about" className="mt-6 inline-flex min-h-11 items-center gap-2 text-xs font-medium text-neutral-400 hover:text-white">
            About me <ArrowDown aria-hidden="true" className="size-3.5 text-blue-400" />
          </a>
        </div>
      </div>
    </section>
  );
}
