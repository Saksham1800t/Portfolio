import { experience } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionNumeral } from "@/components/SectionNumeral";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="relative overflow-hidden bg-white/[0.02] py-28">
      <SectionNumeral n="02" />
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Experience
          </span>
          <h2 className="font-display mt-3 text-4xl tracking-tight sm:text-5xl">
            Shipping since 2024
          </h2>
        </Reveal>

        <div className="mt-16 border-l border-border">
          {experience.map((e, i) => (
            <Reveal key={e.company} delay={i * 0.08}>
              <div className="relative pb-14 pl-8 last:pb-0">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
                <span className="text-[11px] uppercase tracking-[0.15em] text-muted">
                  {e.period}
                </span>
                <h3 className="font-display mt-1 text-xl sm:text-2xl">{e.role}</h3>
                <p className="mt-0.5 text-sm text-accent">{e.company}</p>
                <p className="mt-0.5 text-xs text-muted">{e.location}</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  {e.impact}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
