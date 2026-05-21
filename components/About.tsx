"use client";

import TextReveal, { FadeIn } from "./TextReveal";
import SectionLabel from "./SectionLabel";

const VALUES = [
  {
    title: "Clarity",
    body: "Plain language, sharp angles, no hiding behind cleverness.",
  },
  {
    title: "Restraint",
    body: "Cut the adverbs first. Then the adjectives. Then your favourite sentence.",
  },
  {
    title: "Care",
    body: "Every reader has somewhere else to be. Earn the second paragraph.",
  },
];

export default function About() {
  return (
    <section id="story" className="relative w-full bg-bg py-24 md:py-32">
      <div className="container-edge">
        <SectionLabel index="01" title="About" />

        <div className="mt-10 grid grid-cols-1 gap-10 md:mt-14 md:grid-cols-12 md:gap-12">
          <h2 className="md:col-span-7 font-serif text-display-md leading-[1.05] text-fg">
            <TextReveal mode="word">
              {"A writer for editors, executives, and the readers who still notice the last sentence."}
            </TextReveal>
          </h2>

          <FadeIn delay={0.15} className="md:col-span-5 md:pt-3">
            <p className="text-pretty text-base leading-relaxed text-fg/70 md:text-lg">
              For fifteen years Jackie has written for the people who read the second paragraph,
              keep the third, and remember the seventh. Her work appears across The Sporting News,
              Consumer Affairs, Travel + Leisure, and The U.S. Sun — syndicated to Yahoo News,
              MSN, Apple News, and Stacker.
            </p>
            <a
              href="#career"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              See full career →
            </a>
          </FadeIn>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px border border-fg/10 bg-fg/10 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <FadeIn
              key={v.title}
              delay={i * 0.08}
              className="bg-bg p-8 md:p-10"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-accent">
                0{i + 1}
              </div>
              <h3 className="mt-4 font-serif text-2xl text-fg md:text-3xl">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg/65">{v.body}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
