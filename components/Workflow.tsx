import { ArrowDownRight, ArrowUpRight, CircuitBoard, Code2 } from "lucide-react";

const phases = [
  {
    title: "Define the problem",
    web: "Map the user journey and sketch the smallest useful flow in Figma.",
    embedded: "Read the hardware specs, map pins, and check voltage and power constraints.",
  },
  {
    title: "Build the core",
    web: "Build responsive React and Next.js interfaces, then connect the Flask APIs and Firebase data.",
    embedded: "Bring up the sensors over I²C or SPI and build the ESP32 firmware in C++.",
  },
  {
    title: "Check weak spots",
    web: "Validate inputs and real data states, review changes on GitHub, and test the preview build.",
    embedded: "Check timing, interrupts and debouncing, then make sure the device reconnects after Wi-Fi drops.",
  },
  {
    title: "Ship the system",
    web: "Deploy the site to Vercel and verify it against the live API and data.",
    embedded: "Send readings over HTTP or webhooks and route useful alerts through Telegram.",
  },
] as const;

export default function Workflow() {
  return (
    <section id="workflow" aria-labelledby="workflow-title" className="bg-black py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="method-intro gap-6 lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow flex items-center gap-3"><span className="rule-accent" />06 · Engineering Methodology</p>
            <h2 id="workflow-title" className="mt-4 text-[clamp(2.6rem,6vw,6rem)] font-semibold leading-[.94] tracking-[-.065em] text-white">
              From idea<br className="hidden sm:block" /> to <span className="text-blue-400">working system.</span>
            </h2>
          </div>
          <p className="mt-5 max-w-md pb-1 text-base leading-relaxed text-neutral-400 lg:mt-0">
            Web apps and embedded devices need different tools. I follow the same process for both:
            define what success looks like, build the core, test failure cases, then deploy.
          </p>
        </div>

        <ol className="method-board mt-9 sm:mt-12" aria-label="Four phases of engineering">
          {phases.map((phase, index) => (
            <li key={phase.title} className="method-phase">
              <div className="min-w-0">
                <p className="mb-2 flex items-center gap-2 font-mono text-[11px] text-blue-300">
                  0{index + 1} / 04 <ArrowDownRight aria-hidden="true" className="size-3.5" />
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{phase.title}</h3>
              </div>
              <div className="method-track">
                <p className="method-track-label text-blue-300"><Code2 aria-hidden="true" className="size-4" /> Web applications</p>
                <p>{phase.web}</p>
              </div>
              <div className="method-track">
                <p className="method-track-label text-emerald-300"><CircuitBoard aria-hidden="true" className="size-4" /> Embedded systems</p>
                <p>{phase.embedded}</p>
              </div>
            </li>
          ))}
        </ol>
        <a href="#projects" className="project-link mt-6">
          See the projects <ArrowUpRight aria-hidden="true" className="size-4 text-blue-300" />
        </a>
      </div>
    </section>
  );
}
