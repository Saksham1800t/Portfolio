"use client";

import { useEffect, useRef } from "react";
import { projects } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionNumeral } from "@/components/SectionNumeral";

const CARD_TINTS = [
  "oklch(0.45 0.18 27 / 45%)",
  "oklch(0.4 0.14 250 / 35%)",
  "oklch(0.42 0.16 150 / 32%)",
  "oklch(0.44 0.17 60 / 38%)",
];

export function ProjectRow() {
  const trackRef = useRef<HTMLDivElement>(null);
  const bgRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let ticking = false;
    const update = () => {
      const scrollLeft = track.scrollLeft;
      bgRefs.current.forEach((el, i) => {
        if (!el) return;
        // alternate rate slightly per card so the row doesn't feel mechanically uniform
        const rate = 0.14 + (i % 2) * 0.06;
        el.style.transform = `translateX(${scrollLeft * -rate}px)`;
      });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="work" className="relative overflow-hidden py-28">
      <SectionNumeral n="01" />
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Featured Work
          </span>
          <h2 className="font-display mt-3 text-4xl tracking-tight sm:text-5xl">
            Selected projects
          </h2>
        </Reveal>
      </div>

      <Reveal delay={0.15} className="mt-14">
        <div
          ref={trackRef}
          className="scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 sm:px-[calc((100vw-72rem)/2+1.5rem)]"
        >
          {projects.map((p, i) => (
            <article
              key={p.name}
              className="group relative flex h-[22rem] w-[19rem] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-sm border border-border bg-gradient-to-br from-white/[0.06] to-transparent p-7 transition-transform duration-300 hover:-translate-y-2 hover:border-accent/40 sm:w-[22rem]"
            >
              <div
                ref={(el) => {
                  bgRefs.current[i] = el;
                }}
                aria-hidden
                className="absolute inset-y-0 -z-10 opacity-70 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  left: "-20%",
                  width: "140%",
                  backgroundImage: `radial-gradient(60% 60% at 30% 20%, ${CARD_TINTS[i % CARD_TINTS.length]}, transparent 70%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                }}
              />
              <span className="text-[11px] uppercase tracking-[0.15em] text-muted">
                {p.period}
              </span>
              <h3 className="font-display mt-2 text-2xl leading-tight">{p.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.impact}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-sm border border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
