"use client";

import { SERVICES } from "@/lib/data";
import SectionLabel from "./SectionLabel";
import TextReveal, { FadeIn } from "./TextReveal";

export default function Services() {
  return (
    <section id="services" className="relative w-full bg-surface py-24 md:py-32">
      <div className="container-edge">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <SectionLabel index="04" title="Services" />
            <h2 className="mt-6 font-serif text-display-md leading-[1.05] text-fg">
              <TextReveal mode="word">
                {"What I take on when the brief is right."}
              </TextReveal>
            </h2>
          </div>
          <FadeIn delay={0.15} className="md:col-span-4">
            <p className="text-pretty text-base leading-relaxed text-fg/65">
              A short list, on purpose. Every engagement gets the attention it deserves.
            </p>
          </FadeIn>
        </div>

        <ul className="mt-14 border-t border-fg/10 md:mt-20">
          {SERVICES.map((s, i) => (
            <FadeIn key={s.id} delay={i * 0.05}>
              <li className="grid grid-cols-12 items-start gap-4 border-b border-fg/10 py-8 md:py-10">
                <span className="col-span-2 mt-2 text-xs uppercase tracking-[0.2em] text-accent md:col-span-1">
                  {s.number}
                </span>
                <div className="col-span-10 md:col-span-5">
                  <h3 className="font-serif text-2xl leading-tight text-fg md:text-3xl">
                    {s.title}
                  </h3>
                </div>
                <p className="col-span-12 max-w-md text-sm leading-relaxed text-fg/65 md:col-span-4">
                  {s.blurb}
                </p>
                <ul className="col-span-12 flex flex-wrap gap-2 md:col-span-2 md:justify-end">
                  {s.deliverables.map((d) => (
                    <li
                      key={d}
                      className="rounded-full border border-fg/15 px-3 py-1 text-[11px] uppercase tracking-[0.15em] text-fg/60"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </li>
            </FadeIn>
          ))}
        </ul>

        <FadeIn className="mt-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <p className="text-base text-fg/70">
            Currently booking <span className="text-fg">Q3 — Q4 2026</span>.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent"
          >
            Start a conversation →
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
