"use client";

import { SITE } from "@/lib/data";
import SectionLabel from "./SectionLabel";
import TextReveal, { FadeIn } from "./TextReveal";

export default function Contact() {
  return (
    <section id="contact" className="relative w-full bg-bg py-24 md:py-32">
      <div className="container-edge">
        <SectionLabel index="07" title="Contact" />

        <div className="mt-10 grid grid-cols-1 gap-10 md:mt-14 md:grid-cols-12 md:gap-12">
          <h2 className="md:col-span-8 font-serif text-display-md leading-[1.05] text-fg">
            <TextReveal mode="word">
              {"Have a story worth chasing? Let's talk."}
            </TextReveal>
          </h2>

          <FadeIn delay={0.15} className="md:col-span-4 md:pt-3">
            <p className="text-pretty text-base leading-relaxed text-fg/65">
              Send a few sentences about who you are, what you're building, and what you'd
              like to make. Replies inside 48 hours.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-6 inline-flex items-center gap-3 rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-accent"
            >
              Email Jackie →
            </a>
          </FadeIn>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-fg/10 pt-10 md:grid-cols-3">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-fg/45">Direct</div>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-3 inline-block font-serif text-xl text-fg underline decoration-fg/20 underline-offset-4 hover:text-accent md:text-2xl"
            >
              {SITE.email}
            </a>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-fg/45">Studio</div>
            <p className="mt-3 font-serif text-xl text-fg md:text-2xl">
              {SITE.location}
              <br />
              <span className="text-fg/55">By appointment.</span>
            </p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-fg/45">Elsewhere</div>
            <ul className="mt-3 flex flex-col gap-2">
              {SITE.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="font-serif text-xl text-fg hover:text-accent md:text-2xl"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
