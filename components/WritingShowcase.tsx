"use client";

import { WRITING, type WritingPiece } from "@/lib/data";
import SectionLabel from "./SectionLabel";
import TextReveal, { FadeIn } from "./TextReveal";

export default function WritingShowcase() {
  return (
    <section id="writing" className="relative w-full bg-bg py-24 md:py-32">
      <div className="container-edge">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <SectionLabel index="03" title="Writing" />
            <h2 className="mt-6 font-serif text-display-md leading-[1.05] text-fg">
              <TextReveal mode="word">
                {"Recent dispatches — essays, profiles, and reportage."}
              </TextReveal>
            </h2>
          </div>
          <FadeIn delay={0.15} className="md:col-span-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              Request the full index →
            </a>
          </FadeIn>
        </div>

        <ol className="mt-14 border-t border-fg/10 md:mt-20">
          {WRITING.map((piece, i) => (
            <WritingRow key={piece.id} item={piece} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function WritingRow({ item, index }: { item: WritingPiece; index: number }) {
  return (
    <FadeIn>
      <li className="border-b border-fg/10">
        <a
          href={item.href}
          className="group grid grid-cols-12 items-start gap-4 py-7 transition-colors md:py-9"
        >
          <span className="col-span-2 mt-1 text-xs uppercase tracking-[0.2em] text-fg/45 md:col-span-1">
            <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
          </span>

          <div className="col-span-10 md:col-span-6">
            <div className="mb-2 text-xs uppercase tracking-[0.2em] text-fg/50">
              {item.kicker}
            </div>
            <h3 className="font-serif text-xl leading-snug text-fg transition-colors group-hover:text-accent md:text-2xl">
              {item.title}
            </h3>
            <p className="mt-3 hidden max-w-lg text-sm leading-relaxed text-fg/60 md:block">
              {item.excerpt}
            </p>
          </div>

          <div className="col-span-12 mt-2 flex items-baseline gap-3 text-xs uppercase tracking-[0.18em] text-fg/55 md:col-span-4 md:mt-1 md:justify-end md:text-right">
            <span>{item.outlet}</span>
            <span className="text-fg/30">·</span>
            <span>{item.date}</span>
          </div>

          <span
            aria-hidden
            className="col-span-1 mt-2 hidden text-right text-fg/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent md:block"
          >
            ↗
          </span>
        </a>
      </li>
    </FadeIn>
  );
}
