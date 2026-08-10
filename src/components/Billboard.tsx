"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { billboardSlides } from "@/data/portfolio";
import { AmbientGradient } from "@/components/AmbientGradient";

gsap.registerPlugin(ScrollTrigger);

const AUTO_ADVANCE_MS = 5500;

export function Billboard() {
  const [index, setIndex] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % billboardSlides.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 25,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(ghostRef.current, {
        yPercent: 55,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(titleRef.current, {
        yPercent: -35,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(scrimRef.current, {
        opacity: 0.9,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = heroRef.current;
    if (reduced || !el) return;

    const xTo = gsap.quickTo(titleRef.current, "x", { duration: 0.7, ease: "power3.out" });
    const yTo = gsap.quickTo(titleRef.current, "y", { duration: 0.7, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(nx * 24);
      yTo(ny * 14);
    };

    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  const slide = billboardSlides[index];

  return (
    <section ref={heroRef} className="relative h-screen overflow-hidden">
      <div ref={bgRef} className="absolute inset-0">
        <AmbientGradient />
      </div>

      <div
        ref={ghostRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
      >
        <span
          key={slide.kicker}
          className="font-display text-[26vw] leading-none text-transparent opacity-[0.06]"
          style={{ WebkitTextStroke: "1.5px oklch(0.96 0 0)" }}
        >
          {slide.kicker}
        </span>
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div ref={titleRef} key={index}>
          <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            {slide.kicker}
          </span>
          <h1 className="font-display whitespace-pre-line text-[clamp(2.5rem,7vw,6rem)] leading-[1.02] tracking-tight">
            {slide.title}
          </h1>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted">
            {slide.blurb}
          </p>
          <a
            href={slide.href}
            className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors hover:text-accent"
          >
            {slide.cta} <span aria-hidden>→</span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {billboardSlides.map((s, i) => (
          <button
            key={s.kicker}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === index ? "w-8 bg-accent" : "w-4 bg-white/25"
            }`}
          />
        ))}
      </div>

      <button
        onClick={() => setIndex((i) => (i - 1 + billboardSlides.length) % billboardSlides.length)}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-2xl text-white/40 transition-colors hover:text-white"
      >
        ❮
      </button>
      <button
        onClick={() => setIndex((i) => (i + 1) % billboardSlides.length)}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-2xl text-white/40 transition-colors hover:text-white"
      >
        ❯
      </button>

      <div
        ref={scrimRef}
        className="pointer-events-none absolute inset-0 z-[5] opacity-0"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, var(--background) 100%)",
        }}
      />
    </section>
  );
}
