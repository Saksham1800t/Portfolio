"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { useLenis } from "@/lib/lenis-context";

const links = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [solid, setSolid] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    setSolid(window.scrollY > 40);

    if (!lenis) return;
    const onScroll = ({ scroll }: { scroll: number }) => setSolid(scroll > 40);
    lenis.on("scroll", onScroll);
    return () => {
      lenis.off("scroll", onScroll);
    };
  }, [lenis]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid ? "backdrop-blur-md border-border" : "border-transparent"
      }`}
      style={{ backgroundColor: solid ? "var(--nav-bg-solid)" : "transparent" }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-baseline gap-2">
          <span className="font-display text-lg tracking-wide text-accent">
            DEEKSHA
          </span>
          <span className="text-[10px] tracking-[0.2em] text-muted uppercase">
            Portfolio
          </span>
        </a>

        <ul className="hidden gap-8 text-xs uppercase tracking-[0.15em] text-muted md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-foreground">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={profile.resumeUrl}
          download
          className="rounded-sm bg-accent px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-transform hover:scale-105"
        >
          Download Resume
        </a>
      </nav>
    </header>
  );
}
