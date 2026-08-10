"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLenis } from "@/lib/lenis-context";

const ITEMS = [
  "REACT",
  "NEXT.JS",
  "NODE.JS",
  "TYPESCRIPT",
  "MONGODB",
  "AVAILABLE FOR HIRE",
];

export function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 26,
      ease: "none",
      repeat: -1,
      paused: reduced,
    });
    tweenRef.current = tween;

    return () => {
      tween.kill();
    };
  }, []);

  useEffect(() => {
    if (!lenis) return;

    const onScroll = ({ velocity }: { velocity: number }) => {
      const tween = tweenRef.current;
      if (!tween) return;
      const target = 1 + gsap.utils.clamp(-8, 8, velocity * 0.5);
      gsap.to(tween, { timeScale: target, duration: 0.4, overwrite: true, ease: "power2.out" });
    };

    lenis.on("scroll", onScroll);
    return () => {
      lenis.off("scroll", onScroll);
    };
  }, [lenis]);

  return (
    <div className="relative overflow-hidden border-y border-border py-7">
      <div ref={trackRef} className="flex w-max whitespace-nowrap will-change-transform">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex shrink-0 items-center gap-10 pr-10"
          >
            {ITEMS.map((item) => (
              <span
                key={item}
                className="font-display flex items-center gap-10 text-2xl tracking-tight text-muted/70 sm:text-3xl"
              >
                {item}
                <span className="text-accent" aria-hidden>
                  ✳
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
