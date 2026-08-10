import { skills } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionNumeral } from "@/components/SectionNumeral";

export function SkillGrid() {
  return (
    <section id="skills" className="relative overflow-hidden py-28">
      <SectionNumeral n="03" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 md:grid-cols-[minmax(0,20rem)_1fr]">
        <div className="md:sticky md:top-32 md:self-start">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              Skills
            </span>
            <h2 className="font-display mt-3 text-4xl tracking-tight sm:text-5xl">
              By discipline
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Full-stack, end to end — from pixel-level frontend work to the
              backend and infra that keeps it running.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col gap-6">
          {skills.map((group, i) => (
            <Reveal key={group.discipline} delay={i * 0.08}>
              <div className="border-b border-border pb-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  {group.discipline}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-sm border border-border px-3 py-1.5 text-sm text-foreground/90 transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
