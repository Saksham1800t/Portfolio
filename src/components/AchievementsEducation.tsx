import { achievements, certifications, education } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionNumeral } from "@/components/SectionNumeral";

export function AchievementsEducation() {
  return (
    <section className="relative overflow-hidden bg-white/[0.02] py-28">
      <SectionNumeral n="04" />
      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-2">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Achievements &amp; Certifications
          </span>
          <h2 className="font-display mt-3 text-3xl tracking-tight sm:text-4xl">
            Beyond the day job
          </h2>
          <ul className="mt-8 space-y-4">
            {[...achievements, ...certifications].map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-relaxed text-muted"
              >
                <span className="mt-1 text-accent">✳</span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Education
          </span>
          <h2 className="font-display mt-3 text-3xl tracking-tight sm:text-4xl">
            Foundations
          </h2>
          <div className="mt-8 space-y-8">
            {education.map((e) => (
              <div key={e.school}>
                <h3 className="text-lg font-semibold">{e.school}</h3>
                <p className="mt-1 text-sm text-muted">{e.degree}</p>
                <p className="mt-1 text-sm text-accent">{e.detail}</p>
                <p className="mt-1 text-xs text-muted">
                  {e.period} · {e.location}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
