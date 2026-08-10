import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const socials = [
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "GitHub", href: profile.links.github },
  { label: "LeetCode", href: profile.links.leetcode },
  { label: "CodeChef", href: profile.links.codechef },
  { label: "Codeforces", href: profile.links.codeforces },
];

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Contact
          </span>
          <h2 className="font-display mt-4 text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] tracking-tight">
            Let&apos;s build
            <br />
            something.
          </h2>

          <div className="mt-10 flex flex-col items-center gap-2 text-sm text-muted">
            <a href={`mailto:${profile.email}`} className="hover:text-accent">
              {profile.email}
            </a>
            <a href={`tel:${profile.phone}`} className="hover:text-accent">
              {profile.phone}
            </a>
            <span>
              {profile.location}
            </span>
          </div>

          <a
            href={profile.resumeUrl}
            download
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-transform hover:scale-105"
          >
            Download Resume →
          </a>

          <div className="mt-14 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.15em] text-muted">
            {socials.map((s) => (
              <a key={s.label} href={s.href} className="transition-colors hover:text-foreground">
                {s.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <p className="mt-20 text-center text-xs text-muted/60">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
