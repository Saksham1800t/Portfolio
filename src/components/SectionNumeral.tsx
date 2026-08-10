"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SectionNumeral({ n }: { n: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const anim = gsap.to(el, {
      yPercent: -18,
      ease: "none",
      scrollTrigger: {
        trigger: el.closest("section") ?? el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden
      className="font-display pointer-events-none absolute -top-6 right-0 select-none text-[8rem] leading-none text-transparent opacity-[0.08] sm:text-[10rem]"
      style={{ WebkitTextStroke: "1.5px oklch(0.96 0 0)" }}
    >
      {n}
    </span>
  );
}
