"use client";

import { CAREER } from "@/lib/data";
import SectionLabel from "./SectionLabel";
import TextReveal, { FadeIn } from "./TextReveal";

export default function ExperienceTimeline() {
  return (
    <section id="career" className="relative w-full bg-bg py-24 md:py-32">
      <div className="container-edge">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <SectionLabel index="05" title="Career" />
            <h2 className="mt-6 font-serif text-display-md leading-[1.05] text-fg">
              <TextReveal mode="word">
                {"Fifteen years across newsrooms, magazines, and the desks in between."}
              </TextReveal>
            </h2>
          </div>
        </div>

        <ol className="mt-14 md:mt-20">
          {CAREER.map((c, i) => (
            <FadeIn key={c.id} delay={i * 0.05}>
              <li className="grid grid-cols-12 gap-4 border-t border-fg/10 py-8 md:py-10">
                <div className="col-span-12 md:col-span-3">
                  <div className="text-xs uppercase tracking-[0.2em] text-accent">
                    {c.year}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.2em] text-fg/45">
                    {c.location}
                  </div>
                </div>
                <div className="col-span-12 md:col-span-9">
                  <h3 className="font-serif text-2xl leading-tight text-fg md:text-3xl">
                    {c.role}
                    <span className="text-fg/35"> · </span>
                    <span className="italic text-fg/85">{c.org}</span>
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-fg/65">
                    {c.copy}
                  </p>
                </div>
              </li>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
