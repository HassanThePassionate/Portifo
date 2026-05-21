"use client";

import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/data";

export default function Footer() {
  const [year] = useState(() => new Date().getFullYear());
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "America/New_York",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="relative w-full border-t border-fg/10 bg-bg text-fg">
      <div className="container-edge py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <a
              href="#top"
              className="font-serif text-3xl tracking-tight text-fg hover:text-accent md:text-4xl"
            >
              {SITE.name}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg/60">
              {SITE.role}. Available for select editorial, communications,
              and consulting engagements.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-5 inline-block text-sm text-fg/80 underline decoration-fg/20 underline-offset-4 hover:text-accent"
            >
              {SITE.email}
            </a>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] text-fg/45">Index</div>
            <ul className="mt-4 flex flex-col gap-2">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-sm text-fg/75 hover:text-accent"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] text-fg/45">Elsewhere</div>
            <ul className="mt-4 flex flex-col gap-2">
              {SITE.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-sm text-fg/75 hover:text-accent"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-fg/10 pt-6 text-xs text-fg/45 md:flex-row md:items-center">
          <span>© {year} {SITE.name}. All rights reserved.</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            New York · {time}
          </span>
        </div>
      </div>
    </footer>
  );
}
