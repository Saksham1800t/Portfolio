"use client";

import { useEffect, useRef } from "react";

export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;
    let curBoost = 0;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("pointermove", onMove);

    const tick = () => {
      curX += (mouseX - curX) * 0.12;
      curY += (mouseY - curY) * 0.12;

      const footer = document.getElementById("contact");
      let targetBoost = 0;
      if (footer) {
        const r = footer.getBoundingClientRect();
        if (mouseY >= r.top && mouseY <= r.bottom) targetBoost = 1;
      }
      curBoost += (targetBoost - curBoost) * 0.08;

      el.style.setProperty("--spot-x", `${curX}px`);
      el.style.setProperty("--spot-y", `${curY}px`);
      el.style.setProperty("--spot-opacity", String(0.05 + curBoost * 0.22));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40"
      style={{
        background:
          "radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), oklch(0.55 0.22 27 / var(--spot-opacity, 0.05)), transparent 70%)",
      }}
    />
  );
}
