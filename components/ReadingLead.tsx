import type { ReactNode } from "react";

export default function ReadingLead({ id, eyebrow, title, children }: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="reading-lead gap-5 lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-end">
      <div>
        <p className="eyebrow flex items-center gap-3"><span className="rule-accent" />{eyebrow}</p>
        <h2 id={id} className="mt-3 text-[clamp(2.25rem,5.4vw,4.65rem)] font-semibold leading-[.98] tracking-[-.058em] text-white">
          {title}
        </h2>
      </div>
      <div className="mt-4 max-w-md min-w-0 text-sm leading-relaxed text-neutral-400 lg:mt-0">
        {children}
      </div>
    </div>
  );
}
